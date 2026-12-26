const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Realistic-BJu7NWji.js","./index-qT7wH4Ls.js","./index-CcpT00lE.css","./wildArt-BirE4yb8.js"])))=>i.map(i=>d[i]);
var mc=Object.defineProperty;var gc=(s,t,e)=>t in s?mc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var I=(s,t,e)=>gc(s,typeof t!="symbol"?t+"":t,e);import{l as Mo,W as Ys,h as _c,c as vc,T as yo,a as lh,s as So,b as xc,d as Mc,e as wo,f as yc,S as Sc,g as wc,i as bc,P as re,B as Ee,j as Cr,k as hh,M as Ec,L as Tc,m as Ac,r as Rc,t as Cc,G as bo,n as Pc,o as Lc,p as Dc,q as Ic,u as Uc,R as Nc,v as Fc,w as Eo,x as Oc,_ as kc}from"./index-qT7wH4Ls.js";import{r as Bc,G as zc,m as rn,T as Gc,h as Hc,e as Vc,s as Wc,A as Xc,l as qc,c as Yc,g as $c,a as Kc,p as on,f as To,b as Zc,F as Jc,d as Qc,i as jc,j as td,P as ed,t as id,k as nd,n as Ao,o as sd,B as Ro,q as $s,u as ad,v as rd,W as od,H as ld,w as hd,x as Co,y as Po,z as Lo,C as Do,D as Io,E as cd,I as dd,J as fd}from"./wildArt-BirE4yb8.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pr="188",ud=0,Uo=1,pd=2,wn=1,md=2,Mn=3,_i=0,Ve=1,Ge=2,$i=0,bn=1,Fa=2,No=3,Fo=4,Lr=5,Wi=100,gd=101,_d=102,vd=103,xd=104,Md=200,Dr=201,yd=202,Sd=203,ch=204,zs=205,wd=206,bd=207,Ed=208,Td=209,Ad=210,Rd=211,Cd=212,Pd=213,Ld=214,Oa=0,ka=1,Ba=2,An=3,za=4,Ga=5,Ha=6,Va=7,Ir=0,Dd=1,Id=2,V0=0,dh=1,fh=2,uh=3,Ur=4,ph=5,mh=6,gh=7,_h=300,ni=301,vi=302,fs=303,us=304,bs=1e3,z0=1001,Wa=1002,ge=1003,Ks=1004,Oo=1005,Ue=1006,Ud=1007,xi=1008,Ke=1009,vh=1010,xh=1011,Rn=1012,Nr=1013,T0=1014,i0=1015,A0=1016,Fr=1017,Or=1018,Zi=1020,Mh=35902,yh=35899,Sh=1021,wh=1022,w0=1023,q0=1026,F0=1027,kr=1028,Br=1029,Mi=1030,zr=1031,Gr=1033,ps=33776,ms=33777,gs=33778,_s=33779,Xa=35840,qa=35841,Ya=35842,$a=35843,Ka=36196,Za=37492,Ja=37496,Qa=37488,ja=37489,Es=37490,tr=37491,er=37808,ir=37809,nr=37810,sr=37811,ar=37812,rr=37813,or=37814,lr=37815,hr=37816,cr=37817,dr=37818,fr=37819,ur=37820,pr=37821,mr=36492,gr=36494,_r=36495,vr=36283,xr=36284,Ts=36285,Mr=36286,Nd=3200,As=0,Fd=1,O0="",Pe="srgb",Rs="srgb-linear",Cs="linear",ne="srgb",Zs=7680,Od=519,kd=512,Bd=513,zd=514,bh=515,Gd=516,Hd=517,Eh=518,Th=519,Vd=35044,ii=35048,ko="300 es",g0=2e3,Cn=2001;function Wd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){const s=Ps("canvas");return s.style.display="block",s}const Bo={};function zo(...s){const t="THREE."+s.shift();console.log(t,...s)}function Ah(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=Ah(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Ah(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function G0(...s){const t=s.join(" ");t in Bo||(Bo[t]=!0,It(...s))}function qd(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const Yd={[Oa]:Oa,[Ba]:Ha,[za]:za,[An]:Ga,[ka]:ka,[Ha]:Ba,[Va]:Va,[Ga]:An};class wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Go=1234567;const En=Math.PI/180,Pn=180/Math.PI;function ji(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Ht(s,t,e){return Math.max(t,Math.min(e,s))}function Hr(s,t){return(s%t+t)%t}function $d(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Kd(s,t,e){return s!==t?(e-s)/(t-s):0}function Tn(s,t,e){return(1-e)*s+e*t}function Zd(s,t,e,i){return Tn(s,t,1-Math.exp(-e*i))}function Jd(s,t=1){return t-Math.abs(Hr(s,t*2)-t)}function Qd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function jd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function tf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ef(s,t){return s+Math.random()*(t-s)}function nf(s){return s*(.5-Math.random())}function sf(s){s!==void 0&&(Go=s);let t=Go+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function af(s){return s*En}function rf(s){return s*Pn}function of(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function lf(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ls(s){return Math.pow(2,Math.floor(Math.log2(s)))}function hf(s,t,e,i,n){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),h=a((t+i)/2),c=r((t+i)/2),f=a((t-i)/2),d=r((t-i)/2),u=a((i-t)/2),m=r((i-t)/2);switch(n){case"XYX":s.set(o*c,l*f,l*d,o*h);break;case"YZY":s.set(l*d,o*c,l*f,o*h);break;case"ZXZ":s.set(l*f,l*d,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*u,o*h);break;case"YXY":s.set(l*u,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*u,o*c,o*h);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Vr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Vr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ch(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Vr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const cf={DEG2RAD:En,RAD2DEG:Pn,generateUUID:ji,clamp:Ht,euclideanModulo:Hr,mapLinear:$d,inverseLerp:Kd,lerp:Tn,damp:Zd,pingpong:Jd,smoothstep:Qd,smootherstep:jd,randInt:tf,randFloat:ef,randFloatSpread:nf,seededRandom:sf,degToRad:af,radToDeg:rf,isPowerOfTwo:of,ceilPowerOfTwo:lf,floorPowerOfTwo:Ls,setQuaternionFromProperEuler:hf,normalize:Ch,denormalize:Rh},so=class so{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};so.prototype.isVector2=!0;let Lt=so;class bi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],h=i[n+1],c=i[n+2],f=i[n+3],d=a[r+0],u=a[r+1],m=a[r+2],v=a[r+3];if(f!==v||l!==d||h!==u||c!==m){let p=l*d+h*u+c*m+f*v;p<0&&(d=-d,u=-u,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){const M=Math.acos(p),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+d*o,h=h*g+u*o,c=c*g+m*o,f=f*g+v*o}else{l=l*g+d*o,h=h*g+u*o,c=c*g+m*o,f=f*g+v*o;const M=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=M,h*=M,c*=M,f*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],f=a[r],d=a[r+1],u=a[r+2],m=a[r+3];return t[e]=o*m+c*f+l*u-h*d,t[e+1]=l*m+c*d+h*f-o*u,t[e+2]=h*m+c*u+o*d-l*f,t[e+3]=c*m-o*f-l*d-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),f=o(a/2),d=l(i/2),u=l(n/2),m=l(a/2);switch(r){case"XYZ":this._x=d*c*f+h*u*m,this._y=h*u*f-d*c*m,this._z=h*c*m+d*u*f,this._w=h*c*f-d*u*m;break;case"YXZ":this._x=d*c*f+h*u*m,this._y=h*u*f-d*c*m,this._z=h*c*m-d*u*f,this._w=h*c*f+d*u*m;break;case"ZXY":this._x=d*c*f-h*u*m,this._y=h*u*f+d*c*m,this._z=h*c*m+d*u*f,this._w=h*c*f-d*u*m;break;case"ZYX":this._x=d*c*f-h*u*m,this._y=h*u*f+d*c*m,this._z=h*c*m-d*u*f,this._w=h*c*f+d*u*m;break;case"YZX":this._x=d*c*f+h*u*m,this._y=h*u*f+d*c*m,this._z=h*c*m-d*u*f,this._w=h*c*f-d*u*m;break;case"XZY":this._x=d*c*f-h*u*m,this._y=h*u*f-d*c*m,this._z=h*c*m+d*u*f,this._w=h*c*f+d*u*m;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],d=i+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-l)*u,this._y=(a-h)*u,this._z=(r-n)*u}else if(i>o&&i>f){const u=2*Math.sqrt(1+i-o-f);this._w=(c-l)/u,this._x=.25*u,this._y=(n+r)/u,this._z=(a+h)/u}else if(o>f){const u=2*Math.sqrt(1+o-i-f);this._w=(a-h)/u,this._x=(n+r)/u,this._y=.25*u,this._z=(l+c)/u}else{const u=2*Math.sqrt(1+f-i-o);this._w=(r-n)/u,this._x=(a+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+n*h-a*l,this._y=n*c+r*l+a*o-i*h,this._z=a*c+r*h+i*l-n*o,this._w=r*c-i*o-n*l-a*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ao=class ao{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ho.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ho.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*n-o*i),c=2*(o*e-a*n),f=2*(a*i-r*e);return this.x=e+l*h+r*f-o*c,this.y=i+l*c+o*h-a*f,this.z=n+l*f+a*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Js.copy(this).projectOnVector(t),this.sub(Js)}reflect(t){return this.sub(Js.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ao.prototype.isVector3=!0;let k=ao;const Js=new k,Ho=new bi,ro=class ro{constructor(t,e,i,n,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h)}set(t,e,i,n,a,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=a,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],f=i[7],d=i[2],u=i[5],m=i[8],v=n[0],p=n[3],g=n[6],M=n[1],T=n[4],x=n[7],A=n[2],S=n[5],_=n[8];return a[0]=r*v+o*M+l*A,a[3]=r*p+o*T+l*S,a[6]=r*g+o*x+l*_,a[1]=h*v+c*M+f*A,a[4]=h*p+c*T+f*S,a[7]=h*g+c*x+f*_,a[2]=d*v+u*M+m*A,a[5]=d*p+u*T+m*S,a[8]=d*g+u*x+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*a*c+i*o*l+n*a*h-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*r-o*h,d=o*l-c*a,u=h*a-r*l,m=e*f+i*d+n*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=f*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*r)*v,t[3]=d*v,t[4]=(c*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=u*v,t[7]=(i*l-h*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-n*h,n*l,-n*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return G0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qs.makeScale(t,e)),this}rotate(t){return G0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qs.makeRotation(-t)),this}translate(t,e){return G0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ro.prototype.isMatrix3=!0;let Ut=ro;const Qs=new Ut,Vo=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wo=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){const s={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ne&&(n.r=W0(n.r),n.g=W0(n.g),n.b=W0(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ne&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===O0?Cs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Rs]:{primaries:t,whitePoint:i,transfer:Cs,toXYZ:Vo,fromXYZ:Wo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:Vo,fromXYZ:Wo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),s}const $t=df();function W0(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ei;class ff{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ei===void 0&&(Ei=Ps("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ei}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ps("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=W0(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(W0(e[i]/255)*255):e[i]=W0(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uf=0;class Wr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(js(n[r].image)):a.push(js(n[r]))}else a=js(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function js(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ff.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let pf=0;const ta=new k;class Te extends wi{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,i=z0,n=z0,a=Ue,r=xi,o=w0,l=Ke,h=Te.DEFAULT_ANISOTROPY,c=O0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ji(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ta).x}get height(){return this.source.getSize(ta).y}get depth(){return this.source.getSize(ta).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case z0:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case z0:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=_h;Te.DEFAULT_ANISOTROPY=1;const oo=class oo{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Ht(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,h=l[0],c=l[4],f=l[8],d=l[1],u=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(h+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(h+1)/2,x=(u+1)/2,A=(g+1)/2,S=(c+d)/4,_=(f+v)/4,w=(m+p)/4;return T>x&&T>A?T<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(T),n=S/i,a=_/i):x>A?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=S/n,a=w/n):A<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(A),i=_/a,n=w/a),this.set(i,n,a,e),this}let M=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-v)/M,this.z=(d-c)/M,this.w=Math.acos((h+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oo.prototype.isVector4=!0;let le=oo;class mf extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new Te({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class b0 extends mf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xr extends Te{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ge,this.minFilter=ge,this.wrapR=z0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gf extends Te{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ge,this.minFilter=ge,this.wrapR=z0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Bs=class Bs{constructor(t,e,i,n,a,r,o,l,h,c,f,d,u,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h,c,f,d,u,m,v,p)}set(t,e,i,n,a,r,o,l,h,c,f,d,u,m,v,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bs().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Ti.setFromMatrixColumn(t,0).length(),a=1/Ti.setFromMatrixColumn(t,1).length(),r=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const d=r*c,u=r*f,m=o*c,v=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=u+m*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=m+u*h,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,u=l*f,m=h*c,v=h*f;e[0]=d+v*o,e[4]=m*o-u,e[8]=r*h,e[1]=r*f,e[5]=r*c,e[9]=-o,e[2]=u*o-m,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,u=l*f,m=h*c,v=h*f;e[0]=d-v*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*c,e[9]=v-d*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,u=r*f,m=o*c,v=o*f;e[0]=l*c,e[4]=m*h-u,e[8]=d*h+v,e[1]=l*f,e[5]=v*h+d,e[9]=u*h-m,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,u=r*h,m=o*l,v=o*h;e[0]=l*c,e[4]=v-d*f,e[8]=m*f+u,e[1]=f,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=u*f+m,e[10]=d-v*f}else if(t.order==="XZY"){const d=r*l,u=r*h,m=o*l,v=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=d*f+v,e[5]=r*c,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*c,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_f,t,vf)}lookAt(t,e,i){const n=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),$0.crossVectors(i,Ye),$0.lengthSq()===0&&(Math.abs(i.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),$0.crossVectors(i,Ye)),$0.normalize(),Fn.crossVectors(Ye,$0),n[0]=$0.x,n[4]=Fn.x,n[8]=Ye.x,n[1]=$0.y,n[5]=Fn.y,n[9]=Ye.y,n[2]=$0.z,n[6]=Fn.z,n[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],f=i[5],d=i[9],u=i[13],m=i[2],v=i[6],p=i[10],g=i[14],M=i[3],T=i[7],x=i[11],A=i[15],S=n[0],_=n[4],w=n[8],L=n[12],E=n[1],C=n[5],D=n[9],U=n[13],F=n[2],V=n[6],q=n[10],B=n[14],$=n[3],W=n[7],Q=n[11],rt=n[15];return a[0]=r*S+o*E+l*F+h*$,a[4]=r*_+o*C+l*V+h*W,a[8]=r*w+o*D+l*q+h*Q,a[12]=r*L+o*U+l*B+h*rt,a[1]=c*S+f*E+d*F+u*$,a[5]=c*_+f*C+d*V+u*W,a[9]=c*w+f*D+d*q+u*Q,a[13]=c*L+f*U+d*B+u*rt,a[2]=m*S+v*E+p*F+g*$,a[6]=m*_+v*C+p*V+g*W,a[10]=m*w+v*D+p*q+g*Q,a[14]=m*L+v*U+p*B+g*rt,a[3]=M*S+T*E+x*F+A*$,a[7]=M*_+T*C+x*V+A*W,a[11]=M*w+T*D+x*q+A*Q,a[15]=M*L+T*U+x*B+A*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],d=t[10],u=t[14],m=t[3],v=t[7],p=t[11],g=t[15],M=l*u-h*d,T=o*u-h*f,x=o*d-l*f,A=r*u-h*c,S=r*d-l*c,_=r*f-o*c;return e*(v*M-p*T+g*x)-i*(m*M-p*A+g*S)+n*(m*T-v*A+g*_)-a*(m*x-v*S+p*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(r*c-o*h)-i*(a*c-o*l)+n*(a*h-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],d=t[10],u=t[11],m=t[12],v=t[13],p=t[14],g=t[15],M=e*o-i*r,T=e*l-n*r,x=e*h-a*r,A=i*l-n*o,S=i*h-a*o,_=n*h-a*l,w=c*v-f*m,L=c*p-d*m,E=c*g-u*m,C=f*p-d*v,D=f*g-u*v,U=d*g-u*p,F=M*U-T*D+x*C+A*E-S*L+_*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/F;return t[0]=(o*U-l*D+h*C)*V,t[1]=(n*D-i*U-a*C)*V,t[2]=(v*_-p*S+g*A)*V,t[3]=(d*S-f*_-u*A)*V,t[4]=(l*E-r*U-h*L)*V,t[5]=(e*U-n*E+a*L)*V,t[6]=(p*x-m*_-g*T)*V,t[7]=(c*_-d*x+u*T)*V,t[8]=(r*D-o*E+h*w)*V,t[9]=(i*E-e*D-a*w)*V,t[10]=(m*S-v*x+g*M)*V,t[11]=(f*x-c*S-u*M)*V,t[12]=(o*L-r*C-l*w)*V,t[13]=(e*C-i*L+n*w)*V,t[14]=(v*T-m*A-p*M)*V,t[15]=(c*A-f*T+d*M)*V,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,h=a*r,c=a*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*r,0,h*l-n*o,c*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,h=a+a,c=r+r,f=o+o,d=a*h,u=a*c,m=a*f,v=r*c,p=r*f,g=o*f,M=l*h,T=l*c,x=l*f,A=i.x,S=i.y,_=i.z;return n[0]=(1-(v+g))*A,n[1]=(u+x)*A,n[2]=(m-T)*A,n[3]=0,n[4]=(u-x)*S,n[5]=(1-(d+g))*S,n[6]=(p+M)*S,n[7]=0,n[8]=(m+T)*_,n[9]=(p-M)*_,n[10]=(1-(d+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=Ti.set(n[0],n[1],n[2]).length();const o=Ti.set(n[4],n[5],n[6]).length(),l=Ti.set(n[8],n[9],n[10]).length();a<0&&(r=-r),h0.copy(this);const h=1/r,c=1/o,f=1/l;return h0.elements[0]*=h,h0.elements[1]*=h,h0.elements[2]*=h,h0.elements[4]*=c,h0.elements[5]*=c,h0.elements[6]*=c,h0.elements[8]*=f,h0.elements[9]*=f,h0.elements[10]*=f,e.setFromRotationMatrix(h0),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,a,r,o=g0,l=!1){const h=this.elements,c=2*a/(e-t),f=2*a/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let m,v;if(l)m=a/(r-a),v=r*a/(r-a);else if(o===g0)m=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Cn)m=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=g0,l=!1){const h=this.elements,c=2/(e-t),f=2/(i-n),d=-(e+t)/(e-t),u=-(i+n)/(i-n);let m,v;if(l)m=1/(r-a),v=r/(r-a);else if(o===g0)m=-2/(r-a),v=-(r+a)/(r-a);else if(o===Cn)m=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Bs.prototype.isMatrix4=!0;let jt=Bs;const Ti=new k,h0=new jt,_f=new k(0,0,0),vf=new k(1,1,1),$0=new k,Fn=new k,Ye=new k,Xo=new jt,qo=new bi;class R0{constructor(t=0,e=0,i=0,n=R0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],h=n[5],c=n[9],f=n[2],d=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ht(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,u),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qo.setFromEuler(this),this.setFromQuaternion(qo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}R0.DEFAULT_ORDER="XYZ";class qr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xf=0;const Yo=new k,Ai=new bi,C0=new jt,On=new k,ln=new k,Mf=new k,yf=new bi,$o=new k(1,0,0),Ko=new k(0,1,0),Zo=new k(0,0,1),Jo={type:"added"},Sf={type:"removed"},Ri={type:"childadded",child:null},ea={type:"childremoved",child:null};let ia=!0,na=!0;class Xe extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new k,e=new R0,i=new bi,n=new k(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ut}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=ia,this.matrixWorldAutoUpdate=na,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis($o,t)}rotateY(t){return this.rotateOnAxis(Ko,t)}rotateZ(t){return this.rotateOnAxis(Zo,t)}translateOnAxis(t,e){return Yo.copy(t).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($o,t)}translateY(t){return this.translateOnAxis(Ko,t)}translateZ(t){return this.translateOnAxis(Zo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(C0.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?On.copy(t):On.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?C0.lookAt(ln,On,this.up):C0.lookAt(On,ln,this.up),this.quaternion.setFromRotationMatrix(C0),n&&(C0.extractRotation(n.matrixWorld),Ai.setFromRotationMatrix(C0),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jo),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sf),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),C0.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),C0.multiply(t.parent.matrixWorld)),t.applyMatrix4(C0),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jo),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=n,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return G0('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ia}static set DEFAULT_MATRIX_AUTO_UPDATE(t){G0('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ia=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return G0('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),na}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){G0('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),na=t}}Xe.DEFAULT_UP=new k(0,1,0);class s0 extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wf={type:"move"};class sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new s0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new s0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new s0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),g=this._getHandJoint(h,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=c.position.distanceTo(f.position),u=.02,m=.005;h.inputState.pinching&&d>u+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=u-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new s0;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},c0={h:0,s:0,l:0},li={h:0,s:0,l:0};function aa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=$t.workingColorSpace){if(t=Hr(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=aa(r,a,t+1/3),this.g=aa(r,a,t),this.b=aa(r,a,t-1/3)}return $t.colorSpaceToWorking(this,n),this}setStyle(t,e=Pe){function i(a){a!==void 0&&parseFloat(a)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=Ph[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=W0(t.r),this.g=W0(t.g),this.b=W0(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return $t.workingToColorSpace(ke.copy(this),t),Math.round(Ht(ke.r*255,0,255))*65536+Math.round(Ht(ke.g*255,0,255))*256+Math.round(Ht(ke.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(ke.copy(this),e);const i=ke.r,n=ke.g,a=ke.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const f=r-o;switch(h=c<=.5?f/(r+o):f/(2-r-o),r){case i:l=(n-a)/f+(n<a?6:0);break;case n:l=(a-i)/f+2;break;case a:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Pe){$t.workingToColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,n=ke.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(c0),this.setHSL(c0.h+t,c0.s+e,c0.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(c0),t.getHSL(li),c0.s===0&&(c0.h=li.h),li.s===0&&(li.h=c0.h);const i=Tn(c0.h,li.h,e),n=Tn(c0.s,li.s,e),a=Tn(c0.l,li.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Ft;Ft.NAMES=Ph;class bf extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new R0,this.environmentIntensity=1,this.environmentRotation=new R0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const d0=new k,P0=new k,ra=new k,L0=new k,Ci=new k,Pi=new k,Qo=new k,oa=new k,la=new k,ha=new k,ca=new le,da=new le,fa=new le;class ti{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),d0.subVectors(t,e),n.cross(d0);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){d0.subVectors(n,e),P0.subVectors(i,e),ra.subVectors(t,e);const r=d0.dot(d0),o=d0.dot(P0),l=d0.dot(ra),h=P0.dot(P0),c=P0.dot(ra),f=r*h-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,u=(h*l-o*c)*d,m=(r*c-o*l)*d;return a.set(1-u-m,m,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,L0)===null?!1:L0.x>=0&&L0.y>=0&&L0.x+L0.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,L0)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,L0.x),l.addScaledVector(r,L0.y),l.addScaledVector(o,L0.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return ca.setScalar(0),da.setScalar(0),fa.setScalar(0),ca.fromBufferAttribute(t,e),da.fromBufferAttribute(t,i),fa.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(ca,a.x),r.addScaledVector(da,a.y),r.addScaledVector(fa,a.z),r}static isFrontFacing(t,e,i,n){return d0.subVectors(i,e),P0.subVectors(t,e),d0.cross(P0).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return d0.subVectors(this.c,this.b),P0.subVectors(this.a,this.b),d0.cross(P0).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Ci.subVectors(n,i),Pi.subVectors(a,i),oa.subVectors(t,i);const l=Ci.dot(oa),h=Pi.dot(oa);if(l<=0&&h<=0)return e.copy(i);la.subVectors(t,n);const c=Ci.dot(la),f=Pi.dot(la);if(c>=0&&f<=c)return e.copy(n);const d=l*f-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),e.copy(i).addScaledVector(Ci,r);ha.subVectors(t,a);const u=Ci.dot(ha),m=Pi.dot(ha);if(m>=0&&u<=m)return e.copy(a);const v=u*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(Pi,o);const p=c*m-u*f;if(p<=0&&f-c>=0&&u-m>=0)return Qo.subVectors(a,n),o=(f-c)/(f-c+(u-m)),e.copy(n).addScaledVector(Qo,o);const g=1/(p+v+d);return r=v*g,o=d*g,e.copy(i).addScaledVector(Ci,r).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class si{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(f0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(f0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=f0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,f0):f0.fromBufferAttribute(a,r),f0.applyMatrix4(t.matrixWorld),this.expandByPoint(f0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kn.copy(i.boundingBox)),kn.applyMatrix4(t.matrixWorld),this.union(kn)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,f0),f0.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hn),Bn.subVectors(this.max,hn),Li.subVectors(t.a,hn),Di.subVectors(t.b,hn),Ii.subVectors(t.c,hn),!ua(Ef,Li,Di,Ii,Bn)))return!1;K0.subVectors(Di,Li),Z0.subVectors(Ii,Di),hi.subVectors(Li,Ii);let e=[0,-K0.z,K0.y,0,-Z0.z,Z0.y,0,-hi.z,hi.y,K0.z,0,-K0.x,Z0.z,0,-Z0.x,hi.z,0,-hi.x,-K0.y,K0.x,0,-Z0.y,Z0.x,0,-hi.y,hi.x,0];return ua(e,Li,Di,Ii,Bn)?(zn.crossVectors(K0,Z0),e=[zn.x,zn.y,zn.z],ua(e,Li,Di,Ii,Bn)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,f0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(f0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(D0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),D0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),D0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),D0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),D0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),D0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),D0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),D0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(D0),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const D0=[new k,new k,new k,new k,new k,new k,new k,new k],f0=new k,kn=new si,Li=new k,Di=new k,Ii=new k,K0=new k,Z0=new k,hi=new k,hn=new k,Bn=new k,zn=new k,ci=new k,Ef=[1,0,0,0,1,0,0,0,1];function ua(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){ci.fromArray(s,a);const o=n.x*Math.abs(ci.x)+n.y*Math.abs(ci.y)+n.z*Math.abs(ci.z),l=t.dot(ci),h=e.dot(ci),c=i.dot(ci);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Me=new k,Gn=new Lt;let Tf=0;class ye extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vd,this.updateRanges=[],this.gpuType=i0,this.version=0,this._normalizationScale=t!==void 0?Vr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXY(e,Gn.x,Gn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ch(t,this.array)}}class Lh extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Dh extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ee extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Af=new si,cn=new k,pa=new k;class Dn{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Af.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cn.subVectors(t,this.center);const e=cn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(cn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cn.copy(t.center).add(pa)),this.expandByPoint(cn.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Rf=0;const t0=new jt,ma=new Xe,Ui=new k,$e=new si,dn=new si,v0=new k,Hn=new k,Vn=new k;class _e extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?Dh:Lh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ut().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return t0.makeRotationFromQuaternion(t),this.applyMatrix4(t0),this}rotateX(t){return t0.makeRotationX(t),this.applyMatrix4(t0),this}rotateY(t){return t0.makeRotationY(t),this.applyMatrix4(t0),this}rotateZ(t){return t0.makeRotationZ(t),this.applyMatrix4(t0),this}translate(t,e,i){return t0.makeTranslation(t,e,i),this.applyMatrix4(t0),this}scale(t,e,i){return t0.makeScale(t,e,i),this.applyMatrix4(t0),this}lookAt(t){return ma.lookAt(t),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];$e.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,$e.min),Vn.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Hn),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(Hn.addVectors($e.min,dn.min),Vn.addVectors($e.max,dn.max),$e.expandByPoint(Hn),$e.expandByPoint(Vn)):($e.expandByPoint(dn.min),$e.expandByPoint(dn.max))}$e.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)v0.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(v0));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)v0.fromBufferAttribute(o,h),l&&(Ui.fromBufferAttribute(t,h),v0.add(Ui)),n=Math.max(n,i.distanceToSquared(v0))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],h=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new k,l[L]=new k;const c=new k,f=new k,d=new k,u=new Lt,m=new Lt,v=new Lt,p=new k,g=new k;function M(L,E,C){h[L]=h[E]=h[C]=1,c.fromBufferAttribute(i,L),f.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),u.fromBufferAttribute(a,L),m.fromBufferAttribute(a,E),v.fromBufferAttribute(a,C),f.sub(c),d.sub(c),m.sub(u),v.sub(u);const D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(D),o[L].add(p),o[E].add(p),o[C].add(p),l[L].add(g),l[E].add(g),l[C].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,E=T.length;L<E;++L){const C=T[L],D=C.start,U=C.count;for(let F=D,V=Math.min(t.count,D+U);F<V;F+=3)M(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new k,A=new k,S=new k,_=new k;function w(L){S.fromBufferAttribute(n,L),_.copy(S);const E=o[L];x.copy(E),x.sub(S.multiplyScalar(S.dot(E))).normalize(),x.lengthSq()===0&&(Math.abs(_.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(_,x).normalize()),A.crossVectors(_,E);const D=A.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,E=i.count;L<E;++L)h[L]&&w(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const n=new k,a=new k,r=new k,o=new k,l=new k,h=new k,c=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),c.subVectors(r,a),f.subVectors(n,a),c.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,u=e.count;d<u;d+=3)n.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,a),f.subVectors(n,a),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)v0.fromBufferAttribute(t,e),v0.normalize(),t.setXYZ(e,v0.x,v0.y,v0.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,f=o.normalized,d=new h.constructor(l.length*c);let u=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*c;for(let g=0;g<c;g++)d[m++]=h[u++]}return new ye(d,c,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let c=0,f=h.length;c<f;c++){const d=h[c],u=t(d,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,d=h.length;f<d;f++){const u=h[f];c.push(u.toJSON(t.data))}c.length>0&&(n[l]=c,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(e))}const a=t.morphAttributes;for(const h in a){const c=[],f=a[h];for(let d=0,u=f.length;d<u;d++)c.push(f[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const f=r[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ga=new k,Cf=new k,Pf=new Ut;class Q0{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ga.subVectors(i,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(ga),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pf.getNormalMatrix(t),n=this.coplanarPoint(ga).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Lf=0;class tn extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=bn,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=zs,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=An,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Q0().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const I0=new k,_a=new k,Wn=new k,Xn=new k;class Ih{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,I0)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=I0.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(I0.copy(this.origin).addScaledVector(this.direction,e),I0.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_a.copy(t).add(e).multiplyScalar(.5),Wn.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(_a);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Wn),o=Xn.dot(this.direction),l=-Xn.dot(Wn),h=Xn.lengthSq(),c=Math.abs(1-r*r);let f,d,u,m;if(c>0)if(f=r*l-o,d=r*o-l,m=a*c,f>=0)if(d>=-m)if(d<=m){const v=1/c;f*=v,d*=v,u=f*(f+r*d+2*o)+d*(r*f+d+2*l)+h}else d=a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+h;else d=-a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+h;else d<=-m?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+h):d<=m?(f=0,d=Math.min(Math.max(-a,-l),a),u=d*(d+2*l)+h):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+h);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(_a).addScaledVector(Wn,d),u}intersectSphere(t,e){if(t.radius<0)return null;I0.subVectors(t.center,this.origin);const i=I0.dot(this.direction),n=I0.dot(I0)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(a=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,I0)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,m=e.x-r.x,v=e.y-r.y,p=e.z-r.z,g=i.x-r.x,M=i.y-r.y,T=i.z-r.z,x=Math.abs(l),A=Math.abs(h),S=Math.abs(c);let _,w,L,E,C,D,U,F,V,q,B,$;if(x>=A&&x>=S?(L=l,D=f,V=m,$=g,l>=0?(_=h,w=c,E=d,C=u,U=v,F=p,q=M,B=T):(_=c,w=h,E=u,C=d,U=p,F=v,q=T,B=M)):A>=S?(L=h,D=d,V=v,$=M,h>=0?(_=c,w=l,E=u,C=f,U=p,F=m,q=T,B=g):(_=l,w=c,E=f,C=u,U=m,F=p,q=g,B=T)):(L=c,D=u,V=p,$=T,c>=0?(_=l,w=h,E=f,C=d,U=m,F=v,q=g,B=M):(_=h,w=l,E=d,C=f,U=v,F=m,q=M,B=g)),L===0)return null;const W=_/L,Q=w/L,rt=1/L,vt=E-W*D,Bt=C-Q*D,J=U-W*V,mt=F-Q*V,yt=q-W*$,At=B-Q*$,gt=yt*mt-At*J,Ot=vt*At-Bt*yt,ve=J*Bt-mt*vt;if(n){if(gt<0||Ot<0||ve<0)return null}else if((gt<0||Ot<0||ve<0)&&(gt>0||Ot>0||ve>0))return null;const Rt=gt+Ot+ve;if(Rt===0)return null;const ie=rt*(gt*D+Ot*V+ve*$);return(Rt>0?ie<0:ie>0)?null:this.at(ie/Rt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yr extends tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R0,this.combine=Ir,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const jo=new jt,di=new Ih,qn=new Dn,tl=new k,Yn=new k,$n=new k,Kn=new k,el=new k,il=new k,nl=new k,Zn=new Lt,Jn=new Lt,Qn=new Lt,va=new le,jn=new le,sl=new k,ts=new k;class Se extends Xe{constructor(t=new _e,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,a=n.attributes[t],r=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){jn.setScalar(0);for(let h=0,c=r.length;h<c;h++){const f=l[h];f!==0&&(va.fromBufferAttribute(r[h],e),o?jn.addScaledVector(va,f):jn.addScaledVector(va.sub(i),f))}i.add(jn)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qn.copy(i.boundingSphere),qn.applyMatrix4(a),di.copy(t.ray).recast(t.near),!(qn.containsPoint(di.origin)===!1&&(di.intersectSphere(qn,tl)===null||di.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(jo.copy(a).invert(),di.copy(t.ray).applyMatrix4(jo),!(i.boundingBox!==null&&di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,f=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=r[p.materialIndex],M=Math.max(p.start,u.start),T=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,A=T;x<A;x+=3){const S=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);n=es(this,g,t,i,h,c,f,S,_,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let p=m,g=v;p<g;p+=3){const M=o.getX(p),T=o.getX(p+1),x=o.getX(p+2);n=es(this,r,t,i,h,c,f,M,T,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=r[p.materialIndex],M=Math.max(p.start,u.start),T=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,A=T;x<A;x+=3){const S=x,_=x+1,w=x+2;n=es(this,g,t,i,h,c,f,S,_,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let p=m,g=v;p<g;p+=3){const M=p,T=p+1,x=p+2;n=es(this,r,t,i,h,c,f,M,T,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}}function Df(s,t,e,i,n,a,r,o){let l;if(t.side===Ve?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===_i,o),l===null)return null;ts.copy(o),ts.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ts);return h<e.near||h>e.far?null:{distance:h,point:ts.clone(),object:s}}function es(s,t,e,i,n,a,r,o,l,h){s.getVertexAttribute("position",o,Yn),s.getVertexAttribute("position",l,$n),s.getVertexAttribute("position",h,Kn);const c=Df(s,t,e,i,Yn,$n,Kn,sl);if(c){const f=new k;ti.getBarycoord(sl,Yn,$n,Kn,f),n&&(s.getVertexAttribute("uv",o,Zn),s.getVertexAttribute("uv",l,Jn),s.getVertexAttribute("uv",h,Qn),c.uv=new Lt().addScaledVector(Zn,f.x).addScaledVector(Jn,f.y).addScaledVector(Qn,f.z)),a&&(s.getVertexAttribute("uv1",o,Zn),s.getVertexAttribute("uv1",l,Jn),s.getVertexAttribute("uv1",h,Qn),c.uv1=new Lt().addScaledVector(Zn,f.x).addScaledVector(Jn,f.y).addScaledVector(Qn,f.z)),r&&(s.getVertexAttribute("normal",o,el),s.getVertexAttribute("normal",l,il),s.getVertexAttribute("normal",h,nl),c.normal=new k().addScaledVector(el,f.x).addScaledVector(il,f.y).addScaledVector(nl,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new k,materialIndex:0};ti.getNormal(Yn,$n,Kn,d.normal),c.face=d,c.barycoord=f}return c}class Gs extends Te{constructor(t=null,e=1,i=1,n,a,r,o,l,h=ge,c=ge,f,d){super(null,r,o,l,h,c,n,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class E0 extends ye{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ni=new jt,al=new jt,is=[],rl=new si,If=new jt,fn=new Se,un=new Dn;class Ds extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new E0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,If)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ni),rl.copy(t.boundingBox).applyMatrix4(Ni),this.boundingBox.union(rl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ni),un.copy(t.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(un)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(fn.geometry=this.geometry,fn.material=this.material,fn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),un.copy(this.boundingSphere),un.applyMatrix4(i),t.ray.intersectsSphere(un)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Ni),al.multiplyMatrices(i,Ni),fn.matrixWorld=al,fn.raycast(t,is);for(let r=0,o=is.length;r<o;r++){const l=is[r];l.instanceId=a,l.object=this,e.push(l)}is.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new E0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(n*this.count),n,this.count,kr,i0));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const fi=new Dn,Uf=new Lt(.5,.5),ns=new k;class Ln{constructor(t=new Q0,e=new Q0,i=new Q0,n=new Q0,a=new Q0,r=new Q0){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=g0,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],h=a[3],c=a[4],f=a[5],d=a[6],u=a[7],m=a[8],v=a[9],p=a[10],g=a[11],M=a[12],T=a[13],x=a[14],A=a[15];if(n[0].setComponents(h-r,u-c,g-m,A-M).normalize(),n[1].setComponents(h+r,u+c,g+m,A+M).normalize(),n[2].setComponents(h+o,u+f,g+v,A+T).normalize(),n[3].setComponents(h-o,u-f,g-v,A-T).normalize(),i)n[4].setComponents(l,d,p,x).normalize(),n[5].setComponents(h-l,u-d,g-p,A-x).normalize();else if(n[4].setComponents(h-l,u-d,g-p,A-x).normalize(),e===g0)n[5].setComponents(h+l,u+d,g+p,A+x).normalize();else if(e===Cn)n[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);const e=Uf.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ns.x=n.normal.x>0?t.max.x:t.min.x,ns.y=n.normal.y>0?t.max.y:t.min.y,ns.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ns)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ol=new jt;class $r{constructor(){this.coordinateSystem=g0,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];ol.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ln),i[n].setFromProjectionMatrix(ol,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ln),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new $r().copy(this)}}class Uh extends Te{constructor(t=[],e=ni,i,n,a,r,o,l,h,c){super(t,e,i,n,a,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yi extends Te{constructor(t,e,i,n,a,r,o,l,h){super(t,e,i,n,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ji extends Te{constructor(t,e,i=T0,n,a,r,o=ge,l=ge,h,c=q0,f=1){if(c!==q0&&c!==F0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,n,a,r,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Nh extends Ji{constructor(t,e=T0,i=ni,n,a,r=ge,o=ge,l,h=q0){const c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,i,n,a,r,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Fh extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class en extends _e{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],c=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,i,e,t,r,a,0),m("z","y","x",1,-1,i,e,-t,r,a,1),m("x","z","y",1,1,t,i,e,n,r,2),m("x","z","y",1,-1,t,i,-e,n,r,3),m("x","y","z",1,-1,t,e,i,n,a,4),m("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(f,2));function m(v,p,g,M,T,x,A,S,_,w,L){const E=x/_,C=A/w,D=x/2,U=A/2,F=S/2,V=_+1,q=w+1;let B=0,$=0;const W=new k;for(let Q=0;Q<q;Q++){const rt=Q*C-U;for(let vt=0;vt<V;vt++){const Bt=vt*E-D;W[v]=Bt*M,W[p]=rt*T,W[g]=F,h.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[g]=S>0?1:-1,c.push(W.x,W.y,W.z),f.push(vt/_),f.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let rt=0;rt<_;rt++){const vt=d+rt+V*Q,Bt=d+rt+V*(Q+1),J=d+(rt+1)+V*(Q+1),mt=d+(rt+1)+V*Q;l.push(vt,Bt,mt),l.push(Bt,J,mt),$+=6}o.addGroup(u,$,L),u+=$,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Kr extends _e{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),a=Math.floor(a);const c=[],f=[],d=[],u=[];let m=0;const v=[],p=i/2;let g=0;M(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(c),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function M(){const x=new k,A=new k;let S=0;const _=(e-t)/i;for(let w=0;w<=a;w++){const L=[],E=w/a,C=E*(e-t)+t;for(let D=0;D<=n;D++){const U=D/n,F=U*l+o,V=Math.sin(F),q=Math.cos(F);A.x=C*V,A.y=-E*i+p,A.z=C*q,f.push(A.x,A.y,A.z),x.set(V,_,q).normalize(),d.push(x.x,x.y,x.z),u.push(U,1-E),L.push(m++)}v.push(L)}for(let w=0;w<n;w++)for(let L=0;L<a;L++){const E=v[L][w],C=v[L+1][w],D=v[L+1][w+1],U=v[L][w+1];(t>0||L!==0)&&(c.push(E,C,U),S+=3),(e>0||L!==a-1)&&(c.push(C,D,U),S+=3)}h.addGroup(g,S,0),g+=S}function T(x){const A=m,S=new Lt,_=new k;let w=0;const L=x===!0?t:e,E=x===!0?1:-1;for(let D=1;D<=n;D++)f.push(0,p*E,0),d.push(0,E,0),u.push(.5,.5),m++;const C=m;for(let D=0;D<=n;D++){const F=D/n*l+o,V=Math.cos(F),q=Math.sin(F);_.x=L*q,_.y=p*E,_.z=L*V,f.push(_.x,_.y,_.z),d.push(0,E,0),S.x=V*.5+.5,S.y=q*.5*E+.5,u.push(S.x,S.y),m++}for(let D=0;D<n;D++){const U=A+D,F=C+D;x===!0?c.push(F,F+1,U):c.push(F+1,F,U),w+=3}h.addGroup(g,w,x===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zr extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),h(i),c(),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(a.slice(),3)),this.setAttribute("uv",new ee(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const T=new k,x=new k,A=new k;for(let S=0;S<e.length;S+=3)u(e[S+0],T),u(e[S+1],x),u(e[S+2],A),l(T,x,A,M)}function l(M,T,x,A){const S=A+1,_=[];for(let w=0;w<=S;w++){_[w]=[];const L=M.clone().lerp(x,w/S),E=T.clone().lerp(x,w/S),C=S-w;for(let D=0;D<=C;D++)D===0&&w===S?_[w][D]=L:_[w][D]=L.clone().lerp(E,D/C)}for(let w=0;w<S;w++)for(let L=0;L<2*(S-w)-1;L++){const E=Math.floor(L/2);L%2===0?(d(_[w][E+1]),d(_[w+1][E]),d(_[w][E])):(d(_[w][E+1]),d(_[w+1][E+1]),d(_[w+1][E]))}}function h(M){const T=new k;for(let x=0;x<a.length;x+=3)T.x=a[x+0],T.y=a[x+1],T.z=a[x+2],T.normalize().multiplyScalar(M),a[x+0]=T.x,a[x+1]=T.y,a[x+2]=T.z}function c(){const M=new k;for(let T=0;T<a.length;T+=3){M.x=a[T+0],M.y=a[T+1],M.z=a[T+2];const x=p(M)/2/Math.PI+.5,A=g(M)/Math.PI+.5;r.push(x,1-A)}m(),f()}function f(){for(let M=0;M<r.length;M+=6){const T=r[M+0],x=r[M+2],A=r[M+4],S=Math.max(T,x,A),_=Math.min(T,x,A);S>.9&&_<.1&&(T<.2&&(r[M+0]+=1),x<.2&&(r[M+2]+=1),A<.2&&(r[M+4]+=1))}}function d(M){a.push(M.x,M.y,M.z)}function u(M,T){const x=M*3;T.x=t[x+0],T.y=t[x+1],T.z=t[x+2]}function m(){const M=new k,T=new k,x=new k,A=new k,S=new Lt,_=new Lt,w=new Lt;for(let L=0,E=0;L<a.length;L+=9,E+=6){M.set(a[L+0],a[L+1],a[L+2]),T.set(a[L+3],a[L+4],a[L+5]),x.set(a[L+6],a[L+7],a[L+8]),S.set(r[E+0],r[E+1]),_.set(r[E+2],r[E+3]),w.set(r[E+4],r[E+5]),A.copy(M).add(T).add(x).divideScalar(3);const C=p(A);v(S,E+0,M,C),v(_,E+2,T,C),v(w,E+4,x,C)}}function v(M,T,x,A){A<0&&M.x===1&&(r[T]=M.x-1),x.x===0&&x.z===0&&(r[T]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.vertices,t.indices,t.radius,t.detail)}}class Jr extends Zr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jr(t.radius,t.detail)}}class Qr extends _e{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ht(n,0,Math.PI*2);const a=[],r=[],o=[],l=[],h=[],c=1/e,f=new k,d=new Lt,u=new k,m=new k,v=new k;let p=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,u.x=g*1,u.y=-p,u.z=g*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let M=0;M<=e;M++){const T=i+M*c*n,x=Math.sin(T),A=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*x,f.y=t[S].y,f.z=t[S].x*A,r.push(f.x,f.y,f.z),d.x=M/e,d.y=S/(t.length-1),o.push(d.x,d.y);const _=l[3*S+0]*x,w=l[3*S+1],L=l[3*S+0]*A;h.push(_,w,L)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){const x=T+M*t.length,A=x,S=x+t.length,_=x+t.length+1,w=x+1;a.push(A,S,w),a.push(_,w,S)}this.setIndex(a),this.setAttribute("position",new ee(r,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.points,t.segments,t.phiStart,t.phiLength)}}class a0 extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,f=t/o,d=e/l,u=[],m=[],v=[],p=[];for(let g=0;g<c;g++){const M=g*d-r;for(let T=0;T<h;T++){const x=T*f-a;m.push(x,-M,0),v.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const T=M+h*g,x=M+h*(g+1),A=M+1+h*(g+1),S=M+1+h*g;u.push(T,x,S),u.push(x,A,S)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new a0(t.width,t.height,t.widthSegments,t.heightSegments)}}class Oh extends _e{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],f=new k,d=new k,u=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){const M=[],T=g/i,x=r+T*o,A=t*Math.cos(x),S=Math.sqrt(t*t-A*A);let _=0;g===0&&r===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const L=w/e,E=n+L*a;f.x=-S*Math.cos(E),f.y=A,f.z=S*Math.sin(E),m.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(L+_,1-T),M.push(h++)}c.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){const T=c[g][M+1],x=c[g][M],A=c[g+1][M],S=c[g+1][M+1];(g!==0||r>0)&&u.push(T,x,S),(g!==i-1||l<Math.PI)&&u.push(x,A,S)}this.setIndex(u),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Qi(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(ll(n))n.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ll(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ze(s){const t={};for(let e=0;e<s.length;e++){const i=Qi(s[e]);for(const n in i)t[n]=i[n]}return t}function ll(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Nf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Ff={clone:Qi,merge:ze};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new Lt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Bf extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $7 extends tn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R0,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hs extends tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new R0,this.combine=Ir,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jr extends tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zf extends tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bh extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Gf extends Bh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const xa=new jt,hl=new k,cl=new k;class Hf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ln,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(hl),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xa,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,l=n?n.x/a.x:0,h=n?n.y/a.y:0;t.coordinateSystem===Cn||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ss=new k,as=new bi,x0=new k;class zh extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=g0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ss,as,x0),x0.x===1&&x0.y===1&&x0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,as,x0.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ss,as,x0),x0.x===1&&x0.y===1&&x0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,as,x0.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const J0=new k,dl=new Lt,fl=new Lt;class p0 extends zh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(En*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pn*2*Math.atan(Math.tan(En*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){J0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(J0.x,J0.y).multiplyScalar(-t/J0.z),J0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(J0.x,J0.y).multiplyScalar(-t/J0.z)}getViewSize(t,e){return this.getViewBounds(t,dl,fl),e.subVectors(fl,dl)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(En*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Gh extends zh{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vf extends Hf{constructor(){super(new Gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wf extends Bh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Vf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Si extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Fi=-90,Oi=1;class to extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new p0(Fi,Oi,t,e);n.layers=this.layers,this.add(n);const a=new p0(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const r=new p0(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new p0(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const l=new p0(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const h=new p0(Fi,Oi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const h of e)this.remove(h);if(t===g0)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,c]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Xf extends p0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const ul=new jt;class qf{constructor(t,e,i=0,n=1/0){this.ray=new Ih(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ul.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ul),this}intersectObject(t,e=!0,i=[]){return yr(t,this,i,e),i.sort(pl),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)yr(t[n],this,i,e);return i.sort(pl),i}}function pl(s,t){return s.distance-t.distance}function yr(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)yr(a[r],t,e,!0)}}const k0=Yf();function Yf(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,a[l]=h|c}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:r,offsetTable:o}}function $f(s){Math.abs(s)>65504&&It("DataUtils.toHalfFloat(): Value out of range."),s=Ht(s,-65504,65504),k0.floatView[0]=s;const t=k0.uint32View[0],e=t>>23&511;return k0.baseTable[e]+((t&8388607)>>k0.shiftTable[e])}function Kf(s){const t=s>>10;return k0.uint32View[0]=k0.mantissaTable[k0.offsetTable[t]+(s&1023)]+k0.exponentTable[t],k0.floatView[0]}class K7{static toHalfFloat(t){return $f(t)}static fromHalfFloat(t){return Kf(t)}}function ml(s,t,e,i){const n=Zf(i);switch(e){case Sh:return s*t;case kr:return s*t/n.components*n.byteLength;case Br:return s*t/n.components*n.byteLength;case Mi:return s*t*2/n.components*n.byteLength;case zr:return s*t*2/n.components*n.byteLength;case wh:return s*t*3/n.components*n.byteLength;case w0:return s*t*4/n.components*n.byteLength;case Gr:return s*t*4/n.components*n.byteLength;case ps:case ms:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case gs:case _s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:case $a:return Math.max(s,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(s,8)*Math.max(t,8)/2;case Ka:case Za:case Qa:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Es:case tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ir:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case sr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ar:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case rr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case or:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case lr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case cr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case dr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ur:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case pr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case mr:case gr:case _r:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vr:case xr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ts:case Mr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zf(s){switch(s){case Ke:case vh:return{byteLength:1,components:1};case Rn:case xh:case A0:return{byteLength:2,components:1};case Fr:case Or:return{byteLength:2,components:4};case T0:case Nr:case i0:return{byteLength:4,components:1};case Mh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pr}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pr);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hh(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Jf(s){const t=new WeakMap;function e(l,h){const c=l.array,f=l.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(h,u),s.bufferData(h,c,f),l.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,c){const f=h.array,d=h.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,f);else{d.sort(n);let u=0;for(let m=1;m<d.length;m++){const v=d[u],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++u,d[u]=p)}d.length=u+1;for(let m=0,v=d.length;m<v;m++){const p=d[m];s.bufferSubData(c,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:a,remove:r,update:o}}var Qf=`#ifdef USE_ALPHAHASH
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
#endif`,tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,su=`#ifdef USE_AOMAP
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
#endif`,au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ru=`#ifdef USE_BATCHING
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
#endif`,ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,du=`#ifdef USE_IRIDESCENCE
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
#endif`,fu=`#ifdef USE_BUMPMAP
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yu=`#define PI 3.141592653589793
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
} // validated`,Su=`vec3 transformedNormal = objectNormal;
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
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Au="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ru=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ou=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vu=`#ifdef USE_ANISOTROPY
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
#endif`,Wu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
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
#endif`,Ku=`uniform sampler2D dfgLUT;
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
}`,Zu=`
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
#endif`,Ju=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,l1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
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
#endif`,f1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,B1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const J1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform float backgroundBlurriness;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,a2=`#define DISTANCE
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
}`,r2=`#define DISTANCE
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`uniform float scale;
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
}`,c2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,f2=`uniform vec3 diffuse;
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
}`,u2=`#define LAMBERT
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define MATCAP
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
}`,g2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,v2=`#define NORMAL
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
}`,x2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,S2=`#define STANDARD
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
}`,w2=`#define TOON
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
}`,b2=`#define TOON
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
}`,E2=`uniform float size;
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
}`,T2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,R2=`uniform vec3 color;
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
}`,C2=`uniform float rotation;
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
}`,P2=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Qf,alphahash_pars_fragment:jf,alphamap_fragment:tu,alphamap_pars_fragment:eu,alphatest_fragment:iu,alphatest_pars_fragment:nu,aomap_fragment:su,aomap_pars_fragment:au,batching_pars_vertex:ru,batching_vertex:ou,begin_vertex:lu,beginnormal_vertex:hu,bsdfs:cu,iridescence_fragment:du,bumpmap_pars_fragment:fu,clipping_planes_fragment:uu,clipping_planes_pars_fragment:pu,clipping_planes_pars_vertex:mu,clipping_planes_vertex:gu,color_fragment:_u,color_pars_fragment:vu,color_pars_vertex:xu,color_vertex:Mu,common:yu,defaultnormal_vertex:Su,displacementmap_pars_vertex:wu,displacementmap_vertex:bu,emissivemap_fragment:Eu,emissivemap_pars_fragment:Tu,colorspace_fragment:Au,colorspace_pars_fragment:Ru,envmap_fragment:Cu,envmap_common_pars_fragment:Pu,envmap_pars_fragment:Lu,envmap_pars_vertex:Du,envmap_physical_pars_fragment:Vu,envmap_vertex:Iu,fog_vertex:Uu,fog_pars_vertex:Nu,fog_fragment:Fu,fog_pars_fragment:Ou,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Bu,lights_lambert_fragment:zu,lights_lambert_pars_fragment:Gu,lights_pars_begin:Hu,lights_toon_fragment:Wu,lights_toon_pars_fragment:Xu,lights_phong_fragment:qu,lights_phong_pars_fragment:Yu,lights_physical_fragment:$u,lights_physical_pars_fragment:Ku,lights_fragment_begin:Zu,lights_fragment_maps:Ju,lights_fragment_end:Qu,lightprobes_pars_fragment:ju,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:n1,map_fragment:s1,map_pars_fragment:a1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:l1,metalnessmap_pars_fragment:h1,morphinstance_vertex:c1,morphcolor_vertex:d1,morphnormal_vertex:f1,morphtarget_pars_vertex:u1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:_1,normal_pars_vertex:v1,normal_vertex:x1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:b1,opaque_fragment:E1,packing:T1,premultiplied_alpha_fragment:A1,project_vertex:R1,dithering_fragment:C1,dithering_pars_fragment:P1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:U1,shadowmap_vertex:N1,shadowmask_pars_fragment:F1,skinbase_vertex:O1,skinning_pars_vertex:k1,skinning_vertex:B1,skinnormal_vertex:z1,specularmap_fragment:G1,specularmap_pars_fragment:H1,tonemapping_fragment:V1,tonemapping_pars_fragment:W1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:$1,uv_vertex:K1,worldpos_vertex:Z1,background_vert:J1,background_frag:Q1,backgroundCube_vert:j1,backgroundCube_frag:t2,cube_vert:e2,cube_frag:i2,depth_vert:n2,depth_frag:s2,distance_vert:a2,distance_frag:r2,equirect_vert:o2,equirect_frag:l2,linedashed_vert:h2,linedashed_frag:c2,meshbasic_vert:d2,meshbasic_frag:f2,meshlambert_vert:u2,meshlambert_frag:p2,meshmatcap_vert:m2,meshmatcap_frag:g2,meshnormal_vert:_2,meshnormal_frag:v2,meshphong_vert:x2,meshphong_frag:M2,meshphysical_vert:y2,meshphysical_frag:S2,meshtoon_vert:w2,meshtoon_frag:b2,points_vert:E2,points_frag:T2,shadow_vert:A2,shadow_frag:R2,sprite_vert:C2,sprite_frag:P2};class eo extends b0{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Uh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new en(5,5,5),a=new We({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:$i});a.uniforms.tEquirect.value=e;const r=new Se(n,a),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=Ue),new to(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class Vh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new to(1,10,null),this._boxMesh=new Se(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ni||t.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Is(s,t,e){return new eo(s,{minFilter:xi,generateMipmaps:t,type:A0,colorSpace:Rs,depthBuffer:e})}function nn(s,t,e){return new We({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Ve,blending:$i,depthTest:!1,depthWrite:!1})}function gl(s){return nn(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _l(s){return nn(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const L2=256,vl=256,D2=512;class I2{constructor(t){this._cubeMapGenerator=new Vh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,a=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,r=Math.min(Math.max(Ls(6/a),16),L2),o=Math.min(2*r,vl),l=2/o,h=2/r,c=Math.max(Math.sqrt(Math.max(a*a-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Is(r,!1,!1),i.texture.minFilter=Ue);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=U2());const d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===ni||t.mapping===vi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Ls(n),vl),D2);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Is(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function U2(){return nn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},S0={basic:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ze([pt.points,pt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ze([pt.common,pt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ze([pt.sprite,pt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ze([pt.common,pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ze([pt.lights,pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};S0.physical={uniforms:ze([S0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const rs={r:0,b:0,g:0},N2=new jt,Wh=new Ut;Wh.set(-1,0,0,0,1,0,0,0,1);function F2(s,t,e,i,n,a){const r=new Ft(0);let o=n===!0?0:1,l,h,c=null,f=0,d=null,u=new WeakMap,m=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){const _=S.mapping;(_===ni||_===vi||_===fs||_===us)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=t.get(S)}return S}function p(A){const S=A.background;let _=u.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(A,_));const w=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){const L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new I2(s)),_.renderTarget=m.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(A){let S=!1;const _=v(A);_===null?T(r,o):_&&_.isColor&&(T(_,1),S=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(A,S){const _=v(S);_&&_.isCubeTexture?(h===void 0&&(h=new Se(new en(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Qi(S0.backgroundCube.uniforms),vertexShader:S0.backgroundCube.vertexShader,fragmentShader:S0.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N2.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wh),h.material.toneMapped=$t.getTransfer(_.colorSpace)!==ne,(c!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new a0(2,2),new We({name:"BackgroundMaterial",uniforms:Qi(S0.background.uniforms),vertexShader:S0.background.vertexShader,fragmentShader:S0.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=$t.getTransfer(_.colorSpace)!==ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(rs,kh(s)),e.buffers.color.setClear(rs.r,rs.g,rs.b,S,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(A,S=1){r.set(A),o=S,T(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(r,o)},render:g,addToRenderList:M,dispose:x}}function O2(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,r=!1;function o(C,D,U,F,V){let q=!1;const B=f(C,F,U,D);a!==B&&(a=B,h(a.object)),q=u(C,F,U,V),q&&m(C,F,U,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(C,D,U,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function h(C){return s.bindVertexArray(C)}function c(C){return s.deleteVertexArray(C)}function f(C,D,U,F){const V=F.wireframe===!0;let q=i[D.id];q===void 0&&(q={},i[D.id]=q);const B=C.isInstancedMesh===!0?C.id:0;let $=q[B];$===void 0&&($={},q[B]=$);let W=$[U.id];W===void 0&&(W={},$[U.id]=W);let Q=W[V];return Q===void 0&&(Q=d(l()),W[V]=Q),Q}function d(C){const D=[],U=[],F=[];for(let V=0;V<e;V++)D[V]=0,U[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:F,object:C,attributes:{},index:null}}function u(C,D,U,F){const V=a.attributes,q=D.attributes;let B=0;const $=U.getAttributes();for(const W in $)if($[W].location>=0){const rt=V[W];let vt=q[W];if(vt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;B++}return a.attributesNum!==B||a.index!==F}function m(C,D,U,F){const V={},q=D.attributes;let B=0;const $=U.getAttributes();for(const W in $)if($[W].location>=0){let rt=q[W];rt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor));const vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),V[W]=vt,B++}a.attributes=V,a.attributesNum=B,a.index=F}function v(){const C=a.newAttributes;for(let D=0,U=C.length;D<U;D++)C[D]=0}function p(C){g(C,0)}function g(C,D){const U=a.newAttributes,F=a.enabledAttributes,V=a.attributeDivisors;U[C]=1,F[C]===0&&(s.enableVertexAttribArray(C),F[C]=1),V[C]!==D&&(s.vertexAttribDivisor(C,D),V[C]=D)}function M(){const C=a.newAttributes,D=a.enabledAttributes;for(let U=0,F=D.length;U<F;U++)D[U]!==C[U]&&(s.disableVertexAttribArray(U),D[U]=0)}function T(C,D,U,F,V,q,B){B===!0?s.vertexAttribIPointer(C,D,U,V,q):s.vertexAttribPointer(C,D,U,F,V,q)}function x(C,D,U,F){v();const V=F.attributes,q=U.getAttributes(),B=D.defaultAttributeValues;for(const $ in q){const W=q[$];if(W.location>=0){let Q=V[$];if(Q===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){const rt=Q.normalized,vt=Q.itemSize,Bt=t.get(Q);if(Bt===void 0)continue;const J=Bt.buffer,mt=Bt.type,yt=Bt.bytesPerElement,At=mt===s.INT||mt===s.UNSIGNED_INT||Q.gpuType===Nr;if(Q.isInterleavedBufferAttribute){const gt=Q.data,Ot=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,ve=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt,gt.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)p(W.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Rt=0;Rt<W.locationSize;Rt++)T(W.location+Rt,vt/W.locationSize,mt,rt,Ot*yt,(ve+vt/W.locationSize*Rt)*yt,At)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let gt=0;gt<W.locationSize;gt++)T(W.location+gt,vt/W.locationSize,mt,rt,vt*yt,vt/W.locationSize*gt*yt,At)}}else if(B!==void 0){const rt=B[$];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(W.location,rt);break;case 3:s.vertexAttrib3fv(W.location,rt);break;case 4:s.vertexAttrib4fv(W.location,rt);break;default:s.vertexAttrib1fv(W.location,rt)}}}}M()}function A(){L();for(const C in i){const D=i[C];for(const U in D){const F=D[U];for(const V in F){const q=F[V];for(const B in q)c(q[B].object),delete q[B];delete F[V]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const U in D){const F=D[U];for(const V in F){const q=F[V];for(const B in q)c(q[B].object),delete q[B];delete F[V]}}delete i[C.id]}function _(C){for(const D in i){const U=i[D];for(const F in U){const V=U[F];if(V[C.id]===void 0)continue;const q=V[C.id];for(const B in q)c(q[B].object),delete q[B];delete V[C.id]}}}function w(C){for(const D in i){const U=i[D],F=C.isInstancedMesh===!0?C.id:0,V=U[F];if(V!==void 0){for(const q in V){const B=V[q];for(const $ in B)c(B[$].object),delete B[$];delete V[q]}delete U[F],Object.keys(U).length===0&&delete i[D]}}}function L(){E(),r=!0,a!==n&&(a=n,h(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function k2(s,t,e){let i;function n(l){i=l}function a(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];e.update(d,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function B2(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(_){return!(_!==w0&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===A0&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ke&&_!==i0&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(It("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,maxSamples:A,samples:S}}function z2(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new Q0,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||n;return n=d,i=f.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=c(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!n||m===null||m.length===0||a&&!p)a?c(null):h();else{const M=a?0:i,T=M*4;let x=g.clippingState||null;l.value=x,x=c(m,d,T,u);for(let A=0;A!==T;++A)x[A]=e[A];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,d,u,m){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=u+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,x=u;T!==v;++T,x+=4)r.copy(f[T]).applyMatrix4(M,o),r.normal.toArray(p,x),p[x+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}const xl=256,G2=3,H2=20,Xh=256,qh=16,V2=3,W2=new k,X2=new Ft;class Us{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=W2}=a,l=this._renderer;this._setSize(r);const h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(X2));const p=new to(i,n,c);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xl,Ls(t))}_fromTexture(t,e){t.mapping===ni||t.mapping===vi?this._setSize(t.image.length===0?xl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Is(t,!1,!1),i=Math.log2(t)-G2;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Is(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q2(),this._integrationMaterial=Y2());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/qh);for(let r=0;r<=i;r++){const o=Us.lodToRoughness(r,i);if(r>i-V2)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Xh*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$2());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}}function q2(){return nn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xh}u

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
	`)}function Y2(){return nn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qh}},`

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
	`)}function $2(){return nn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H2}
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
	`)}function K2(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,u=!1){return d==null?null:u?r(d):a(d)}function a(d){if(d&&d.isTexture){const u=d.mapping;if(u===fs||u===us)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new eo(m.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,m=u===fs||u===us,v=u===ni||u===vi;if(m||v){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Us(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Us(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",c),p.texture):null}}}return d}function o(d,u){return u===fs?d.mapping=ni:u===us&&(d.mapping=vi),d}function l(d){let u=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&u++;return u===m}function h(d){const u=d.target;u.removeEventListener("dispose",h);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function c(d){const u=d.target;u.removeEventListener("dispose",c);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Z2(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&G0("WebGLRenderer: "+i+" extension not supported."),n}}}function J2(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],r.unregister(m);const v=a.get(m);v&&(t.remove(v),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function c(m){const v=m.attributes;for(const p in v)t.update(v[p],s.ARRAY_BUFFER)}function f(m){const v=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const M=v!==null?v.count:p.count-1,T=p.count>=65535?Dh:Lh,x=new T(Math.ceil(M/3)*6,1),A=x.array;if(v!==null){const _=v.array;g=v.version;for(let w=0,L=0;w<M;w+=3){const E=_[w+0],C=_[w+1],D=_[w+2];A[L++]=E,A[L++]=C,A[L++]=C,A[L++]=D,A[L++]=D,A[L++]=E}}else{g=p.version;for(let _=0,w=0;_<M;_+=3){const L=_+0,E=_+1,C=_+2;A[w++]=L,A[w++]=E,A[w++]=E,A[w++]=C,A[w++]=C,A[w++]=L}}x.version=g;const S=a.get(m);S&&t.remove(S),a.set(m,x)}function d(m){const v=a.get(m);if(v){const p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return a.get(m)}function u(){for(const m in n){const v=n[m].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:u}}function Q2(s,t,e){let i;function n(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){s.drawElements(i,d,a,f*r),e.update(d,i,1)}function h(f,d,u){u!==0&&(s.drawElementsInstanced(i,d,a,f*r,u),e.update(d,i,u))}function c(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,u);let v=0;for(let p=0;p<u;p++)v+=d[p];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function j2(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:Qt("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function t5(s,t,e){const i=new WeakMap,n=new le;function a(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let T=0;u===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let x=o.attributes.position.count*T,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const S=new Float32Array(x*A*4*f),_=new Xr(S,x,A,f);_.type=i0,_.needsUpdate=!0;const w=T*4;for(let E=0;E<f;E++){const C=p[E],D=g[E],U=M[E],F=x*A*4*E;for(let V=0;V<C.count;V++){const q=V*w;u===!0&&(n.fromBufferAttribute(C,V),S[F+q+0]=n.x,S[F+q+1]=n.y,S[F+q+2]=n.z,S[F+q+3]=0),m===!0&&(n.fromBufferAttribute(D,V),S[F+q+4]=n.x,S[F+q+5]=n.y,S[F+q+6]=n.z,S[F+q+7]=0),v===!0&&(n.fromBufferAttribute(U,V),S[F+q+8]=n.x,S[F+q+9]=n.y,S[F+q+10]=n.z,S[F+q+11]=U.itemSize===4?n.w:1)}}d={count:f,texture:_,size:new Lt(x,A)},i.set(o,d),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let u=0;for(let v=0;v<h.length;v++)u+=h[v];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function e5(s,t,e,i,n){let a=new WeakMap;function r(h){const c=n.render.frame,f=h.geometry,d=t.get(h,f);if(a.get(d)!==c&&(t.update(d),a.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,c))),h.isSkinnedMesh){const u=h.skeleton;a.get(u)!==c&&(u.update(),a.set(u,c))}return d}function o(){a=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const i5={[dh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[Ur]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function n5(s,t,e,i,n,a){const r=new b0(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const c=new _e;c.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ee([0,2,0,0,2,0],2));const f=new Bf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(c,f),u=new Gh(-1,1,1,-1,0,1);let m=null,v=null,p=!1,g,M=null,T=[],x=!1,A=performance.now();this.setSize=function(S,_){r.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let w=0;w<T.length;w++){const L=T[w];L.setSize&&L.setSize(S,_)}},this.setEffects=function(S){T=S,x=T.length>0&&T[0].isRenderPass===!0;const _=r.width,w=r.height;T.length>0&&o===null&&(o=new b0(_,w,{type:A0,depthBuffer:!1,stencilBuffer:!1}),l=new b0(_,w,{type:A0,depthBuffer:!1,stencilBuffer:!1}));const L=n===!0&&T.some(E=>E.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&h===null&&(h=new Ji(_,w),a===!0&&(h.format=F0,h.type=Zi)),r.dispose(),r.depthTexture=L?h:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let E=0;E<T.length;E++){const C=T[E];C.setSize&&C.setSize(_,w),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(S,_){if(p||S.toneMapping===V0&&T.length===0)return!1;if(M=_,_!==null){const w=_.width,L=_.height;(r.width!==w||r.height!==L)&&this.setSize(w,L)}return x===!1&&S.setRenderTarget(r),g=S.toneMapping,S.toneMapping=V0,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=g,p=!0;const _=performance.now(),w=(_-A)/1e3;A=_;let L=r,E=o;for(let C=0;C<T.length;C++){const D=T[C];D.enabled!==!1&&(D.render(S,E,L,w),D.needsSwap!==!1&&(L=E,E=E===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,f.defines={},$t.getTransfer(m)===ne&&(f.defines.SRGB_TRANSFER="");const C=i5[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(M),S.render(d,u),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}const Yh=new Te,$h=new Ji(1,1),Kh=new Nh(1),Zh=new Xr,Jh=new gf,Qh=new Uh,Ml=[],yl=[],Sl=new Float32Array(16),wl=new Float32Array(9),bl=new Float32Array(4);function sn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Ml[n];if(a===void 0&&(a=new Float32Array(n),Ml[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Vs(s,t){let e=yl[t];e===void 0&&(e=new Int32Array(t),yl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function s5(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function a5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function r5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function o5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function l5(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;bl.set(i),s.uniformMatrix2fv(this.addr,!1,bl),Re(e,i)}}function h5(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;wl.set(i),s.uniformMatrix3fv(this.addr,!1,wl),Re(e,i)}}function c5(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Sl.set(i),s.uniformMatrix4fv(this.addr,!1,Sl),Re(e,i)}}function d5(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function f5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function u5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function p5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function m5(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function g5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function _5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function v5(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Ws(s){return s.version===0&&(s.compareFunction=Th,s.needsUpdate=!0),s}function x5(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=Ws($h):a=Yh,e.setTexture2D(t||a,n)}function M5(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Jh,n)}function y5(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ws(Kh):a=Qh,e.setTextureCube(t||a,n)}function S5(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zh,n)}function w5(s){switch(s){case 5126:return s5;case 35664:return a5;case 35665:return r5;case 35666:return o5;case 35674:return l5;case 35675:return h5;case 35676:return c5;case 5124:case 35670:return d5;case 35667:case 35671:return f5;case 35668:case 35672:return u5;case 35669:case 35673:return p5;case 5125:return m5;case 36294:return g5;case 36295:return _5;case 36296:return v5;case 35678:case 36198:case 36298:case 36306:case 35682:return x5;case 35679:case 36299:case 36307:return M5;case 35680:case 36300:case 36308:case 36293:return y5;case 36289:case 36303:case 36311:case 36292:return S5}}function b5(s,t){s.uniform1fv(this.addr,t)}function E5(s,t){const e=sn(t,this.size,2);s.uniform2fv(this.addr,e)}function T5(s,t){const e=sn(t,this.size,3);s.uniform3fv(this.addr,e)}function A5(s,t){const e=sn(t,this.size,4);s.uniform4fv(this.addr,e)}function R5(s,t){const e=sn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function C5(s,t){const e=sn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function P5(s,t){const e=sn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function L5(s,t){s.uniform1iv(this.addr,t)}function D5(s,t){s.uniform2iv(this.addr,t)}function I5(s,t){s.uniform3iv(this.addr,t)}function U5(s,t){s.uniform4iv(this.addr,t)}function N5(s,t){s.uniform1uiv(this.addr,t)}function F5(s,t){s.uniform2uiv(this.addr,t)}function O5(s,t){s.uniform3uiv(this.addr,t)}function k5(s,t){s.uniform4uiv(this.addr,t)}function B5(s,t,e){const i=this.cache,n=t.length,a=Vs(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Re(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Ws($h):r=Yh;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function z5(s,t,e){const i=this.cache,n=t.length,a=Vs(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Re(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Jh,a[r])}function G5(s,t,e){const i=this.cache,n=t.length,a=Vs(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Re(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ws(Kh):r=Qh;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function H5(s,t,e){const i=this.cache,n=t.length,a=Vs(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Re(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Zh,a[r])}function V5(s){switch(s){case 5126:return b5;case 35664:return E5;case 35665:return T5;case 35666:return A5;case 35674:return R5;case 35675:return C5;case 35676:return P5;case 5124:case 35670:return L5;case 35667:case 35671:return D5;case 35668:case 35672:return I5;case 35669:case 35673:return U5;case 5125:return N5;case 36294:return F5;case 36295:return O5;case 36296:return k5;case 35678:case 36198:case 36298:case 36306:case 35682:return B5;case 35679:case 36299:case 36307:return z5;case 35680:case 36300:case 36308:case 36293:return G5;case 36289:case 36303:case 36311:case 36292:return H5}}class W5{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w5(e.type)}}class X5{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V5(e.type)}}class q5{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function El(s,t){s.seq.push(t),s.map[t.id]=t}function Y5(s,t,e){const i=s.name,n=i.length;for(Ma.lastIndex=0;;){const a=Ma.exec(i),r=Ma.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){El(e,h===void 0?new W5(o,s,t):new X5(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new q5(o),El(e,f)),e=f}}}class vs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);Y5(o,l,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Tl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const $5=37297;let K5=0;function Z5(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Al=new Ut;function J5(s){$t._getMatrix(Al,$t.workingColorSpace,s);const t=`mat3( ${Al.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case Cs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rl(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Z5(s.getShaderSource(t),o)}else return a}function Q5(s,t){const e=J5(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j5={[dh]:"Linear",[fh]:"Reinhard",[uh]:"Cineon",[Ur]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function t3(s,t){const e=j5[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const os=new k;function e3(){$t.getLuminanceCoefficients(os);const s=os.x.toFixed(4),t=os.y.toFixed(4),e=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yn).join(`
`)}function n3(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s3(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function yn(s){return s!==""}function Cl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sr(s){return s.replace(a3,r3)}function r3(s,t){const e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sr(e)}const o3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ll(s){return s.replace(o3,l3)}function l3(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Dl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const h3={[wn]:"SHADOWMAP_TYPE_PCF",[Mn]:"SHADOWMAP_TYPE_VSM"};function c3(s){return h3[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const d3={[vi]:"ENVMAP_MODE_REFRACTION"};function f3(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":d3[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const u3={[Ir]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function p3(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":u3[s.combine]||"ENVMAP_BLENDING_NONE"}function m3(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=c3(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=f3(e),f=p3(e),d=i3(e),u=n3(a),m=n.createProgram();let v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yn).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yn).join(`
`),p.length>0&&(p+=`
`)):(v=[Dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yn).join(`
`),p=[Dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==V0?"#define TONE_MAPPING":"",e.toneMapping!==V0?Gt.tonemapping_pars_fragment:"",e.toneMapping!==V0?t3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Q5("linearToOutputTexel",e.outputColorSpace),e3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yn).join(`
`)),r=Sr(r),r=Cl(r,e),r=Pl(r,e),o=Sr(o),o=Cl(o,e),o=Pl(o,e),r=Ll(r),o=Ll(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=g+v+r,T=g+p+o,x=Tl(n,n.VERTEX_SHADER,M),A=Tl(n,n.FRAGMENT_SHADER,T);n.attachShader(m,x),n.attachShader(m,A),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(E){if(s.debug.checkShaderErrors){const C=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(x)||"",U=n.getShaderInfoLog(A)||"",F=C.trim(),V=D.trim(),q=U.trim();let B=!0,$=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,x,A);else{const W=Rl(n,x,"vertex"),Q=Rl(n,A,"fragment");Qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+W+`
`+Q)}else F!==""?It("WebGLProgram: Program Info Log:",F):(V===""||q==="")&&($=!1);$&&(E.diagnostics={runnable:B,programLog:F,vertexShader:{log:V,prefix:v},fragmentShader:{log:q,prefix:p}})}n.deleteShader(x),n.deleteShader(A),_=new vs(n,m),w=s3(n,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(m,$5)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K5++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=A,this}let g3=0;class _3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new v3(t),e.set(t,i)),i}}class v3{constructor(t){this.id=g3++,this.code=t,this.usedTimes=0}}function x3(s){return s===Mi||s===Es||s===Ts}function M3(s,t,e,i,n,a){const r=new qr,o=new _3,l=new Set,h=[],c=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,L,E,C,D){const U=E.fog,F=C.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||V,q),$=d[_.type];let W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&It("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,rt=Q!==void 0?Q.length:0;let vt=0;F.morphAttributes.position!==void 0&&(vt=1),F.morphAttributes.normal!==void 0&&(vt=2),F.morphAttributes.color!==void 0&&(vt=3);let Bt,J,mt,yt;if($){const ut=S0[$];Bt=ut.vertexShader,J=ut.fragmentShader}else{Bt=_.vertexShader,J=_.fragmentShader;const ut=o.getVertexShaderStage(_),zt=o.getFragmentShaderStage(_);o.update(_,ut,zt),mt=ut.id,yt=zt.id}const At=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Ot=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,Rt=!!_.map,ie=!!_.matcap,he=!!B,Wt=he&&B.isPMREMTexture===!0,De=!!_.aoMap,ue=!!_.lightMap,Ze=!!_.bumpMap&&_.wireframe===!1,ce=!!_.normalMap,r0=!!_.displacementMap,Ie=!!_.emissiveMap,qe=!!_.metalnessMap,Je=!!_.roughnessMap,Qe=_.anisotropy>0,O=_.clearcoat>0,je=_.diffuseRoughness>0,de=_.dispersion>0,fe=_.retroreflectivity>0,ot=_.iridescence>0,we=_.sheen>0,Ct=_.transmission>0,Nt=Qe&&!!_.anisotropyMap,R=O&&!!_.clearcoatMap,y=O&&!!_.clearcoatNormalMap,z=O&&!!_.clearcoatRoughnessMap,tt=je&&!!_.diffuseRoughnessMap,j=ot&&!!_.iridescenceMap,st=ot&&!!_.iridescenceThicknessMap,lt=we&&!!_.sheenColorMap,K=we&&!!_.sheenRoughnessMap,Z=!!_.specularMap,at=!!_.specularColorMap,xt=!!_.specularIntensityMap,P=Ct&&!!_.transmissionMap,Y=Ct&&!!_.thicknessMap,et=!!_.gradientMap,nt=!!_.alphaMap,dt=_.alphaTest>0,ft=!!_.alphaHash,Pt=!!_.extensions;let it=V0;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=s.toneMapping);const kt=Wt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Et={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:J,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&C.instanceColor!==null,instancingMorph:Ot&&C.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Rt,matcap:ie,envMap:he,envMapMode:he&&B.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?kt.length-1:null,envMapSize:Wt?kt[0].width:null,aoMap:De,lightMap:ue,bumpMap:Ze,normalMap:ce,displacementMap:r0,emissiveMap:Ie,normalMapObjectSpace:ce&&_.normalMapType===Fd,normalMapTangentSpace:ce&&_.normalMapType===As,packedNormalMap:ce&&_.normalMapType===As&&x3(_.normalMap.format),metalnessMap:qe,roughnessMap:Je,anisotropy:Qe,anisotropyMap:Nt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:je,diffuseRoughnessMap:tt,dispersion:de,retroreflection:fe,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:st,sheen:we,sheenColorMap:lt,sheenRoughnessMap:K,specularMap:Z,specularColorMap:at,specularIntensityMap:xt,transmission:Ct,transmissionMap:P,thicknessMap:Y,gradientMap:et,opaque:_.transparent===!1&&_.blending===bn&&_.alphaToCoverage===!1,alphaMap:nt,alphaTest:dt,alphaHash:ft,combine:_.combine,mapUv:Rt&&u(_.map.channel),aoMapUv:De&&u(_.aoMap.channel),lightMapUv:ue&&u(_.lightMap.channel),bumpMapUv:Ze&&u(_.bumpMap.channel),normalMapUv:ce&&u(_.normalMap.channel),displacementMapUv:r0&&u(_.displacementMap.channel),emissiveMapUv:Ie&&u(_.emissiveMap.channel),metalnessMapUv:qe&&u(_.metalnessMap.channel),roughnessMapUv:Je&&u(_.roughnessMap.channel),anisotropyMapUv:Nt&&u(_.anisotropyMap.channel),clearcoatMapUv:R&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(_.sheenRoughnessMap.channel),specularMapUv:Z&&u(_.specularMap.channel),specularColorMapUv:at&&u(_.specularColorMap.channel),specularIntensityMapUv:xt&&u(_.specularIntensityMap.channel),transmissionMapUv:P&&u(_.transmissionMap.channel),thicknessMapUv:Y&&u(_.thicknessMap.channel),alphaMapUv:nt&&u(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ce||Qe),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Rt||nt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ut=>ut.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ge,flipSided:_.side===Ve,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)w.push(L),w.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function M(_){const w=d[_.type];let L;if(w){const E=S0[w];L=Ff.clone(E.uniforms)}else L=_.uniforms;return L}function T(_,w){let L=c.get(w);return L!==void 0?++L.usedTimes:(L=new m3(s,w,_,n),h.push(L),c.set(w,L)),L}function x(_){if(--_.usedTimes===0){const w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:x,releaseShaderCache:A,programs:h,dispose:S}}function y3(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function S3(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Il(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ul(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,v,p,g){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:m,materialVariant:r(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},s[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=m,M.materialVariant=r(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=p,M.group=g),t++,M}function l(d,u,m,v,p,g,M){M.reversedDepth===!0&&(p=-p);const T=o(d,u,m,v,p,g);m.transmission>0?i.push(T):m.transparent===!0?n.push(T):e.push(T)}function h(d,u,m,v,p,g){const M=o(d,u,m,v,p,g);m.transmission>0?i.unshift(M):m.transparent===!0?n.unshift(M):e.unshift(M)}function c(d,u){e.length>1&&e.sort(d||S3),i.length>1&&i.sort(u||Il),n.length>1&&n.sort(u||Il)}function f(){for(let d=t,u=s.length;d<u;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:l,unshift:h,finish:f,sort:c}}function w3(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Ul,s.set(i,[r])):n>=a.length?(r=new Ul,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function b3(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ft};break;case"SpotLight":e={position:new k,direction:new k,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function E3(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let T3=0;function A3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function R3(s){const t=new b3,e=E3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new k,a=new jt,r=new jt;function o(h){let c=0,f=0,d=0,u=0,m=0,v=0,p=0,g=0,M=0,T=0,x=0,A=0,S=0,_=0,w=0,L=0;h.sort(A3);for(let C=0,D=h.length;C<D;C++){const U=h[C],F=U.color,V=U.intensity,q=U.distance;let B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Mi?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=F.r*V,f+=F.g*V,d+=F.b*V;else if(U.isSunLight){const $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const W=U.shadow,Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=B;const rt=W.getViewportCount();for(let vt=0;vt<rt;vt++)i.sunShadowMatrix[v+vt]=W.getMatrix(vt),i.sunShadowCascade[v+vt]=W._cascadeData[vt];v+=rt,m++}i.sun[u]=$,u++}else if(U.isDirectionalLight){const $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const W=U.shadow,Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=U.shadow.matrix,A++}i.directional[p]=$,p++}else if(U.isSpotLight){const $=t.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(F).multiplyScalar(V),$.distance=q,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,i.spot[M]=$;const W=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,W.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[M]=W.matrix,U.castShadow){const Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=B,_++}M++}else if(U.isRectAreaLight){const $=t.get(U);$.color.copy(F).multiplyScalar(V),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),i.rectArea[T]=$,T++}else if(U.isPointLight){const $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){const W=U.shadow,Q=e.get(U);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=U.shadow.matrix,S++}i.point[g]=$,g++}else if(U.isHemisphereLight){const $=t.get(U);$.skyColor.copy(U.color).multiplyScalar(V),$.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[x]=$,x++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const E=i.hash;(E.sunLength!==u||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==M||E.rectAreaLength!==T||E.hemiLength!==x||E.numSunShadows!==m||E.numDirectionalShadows!==A||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==w)&&(i.sun.length=u,i.directional.length=p,i.spot.length=M,i.rectArea.length=T,i.point.length=g,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,E.sunLength=u,E.directionalLength=p,E.pointLength=g,E.spotLength=M,E.rectAreaLength=T,E.hemiLength=x,E.numSunShadows=m,E.numDirectionalShadows=A,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=w,i.version=T3++)}function l(h,c){let f=0,d=0,u=0,m=0,v=0,p=0;const g=c.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){const x=h[M];if(x.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(g),f++}else if(x.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),d++}else if(x.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),m++}else if(x.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),r.identity(),a.copy(x.matrixWorld),a.premultiply(g),r.extractRotation(a),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){const A=i.point[u];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Nl(s){const t=new R3(s),e=[],i=[],n=[];function a(f){c.camera=f,e.length=0,i.length=0,n.length=0}function r(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function h(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function C3(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Nl(s),t.set(n,[o])):a>=r.length?(o=new Nl(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const P3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L3=`uniform sampler2D shadow_pass;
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
}`,D3=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],I3=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Fl=new jt,pn=new k,ya=new k;function U3(s,t,e){let i=new Ln;const n=new Lt,a=new Lt,r=new le,o=new jr,l=new zf,h={},c=e.maxTextureSize,f={[_i]:Ve,[Ve]:_i,[Ge]:Ge},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:P3,fragmentShader:L3}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Se(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wn;let g=this.type;this.render=function(S,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===md&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wn);const L=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending($i),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=g!==this.type;U&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){const q=S[F],B=q.shadow;if(B===void 0){It("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const $=B.getFrameExtents();n.multiply($),a.copy(B.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/$.x),n.x=a.x*$.x,B.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/$.y),n.y=a.y*$.y,B.mapSize.y=a.y));const W=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||U===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Mn){if(q.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new b0(n.x,n.y,{format:Mi,type:A0,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new Ji(n.x,n.y,i0),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=q0,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ge,B.map.depthTexture.magFilter=ge}else q.isPointLight?(B.map=new eo(n.x),B.map.depthTexture=new Nh(n.x,T0)):(B.map=new b0(n.x,n.y),B.map.depthTexture=new Ji(n.x,n.y,T0)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=q0,this.type===wn?(B.map.depthTexture.compareFunction=W?Eh:bh,B.map.depthTexture.minFilter=Ue,B.map.depthTexture.magFilter=Ue):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ge,B.map.depthTexture.magFilter=ge);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,w);const rt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let vt=0;vt<Q;vt++){const Bt=B.getCamera(vt);if(q.isPointLight){const J=B.camera,mt=B.matrix,yt=q.distance||J.far;yt!==J.far&&(J.far=yt,J.updateProjectionMatrix()),pn.setFromMatrixPosition(q.matrixWorld),J.position.copy(pn),ya.copy(J.position),ya.add(D3[vt]),J.up.copy(I3[vt]),J.lookAt(ya),J.updateMatrixWorld(),mt.makeTranslation(-pn.x,-pn.y,-pn.z),Fl.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Fl,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(B.map),s.clear());const J=B.getViewport(vt);r.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),D.viewport(r)}i=B.getFrustum(vt),x(_,w,Bt,q,rt,this.type)}B.isPointLightShadow!==!0&&this.type===Mn&&M(B,w),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(L,E,C)};function M(S,_){const w=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new b0(n.x,n.y,{format:Mi,type:A0}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,w,d,v,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,w,u,v,null)}function T(S,_,w,L){let E=null;const C=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const D=E.uuid,U=_.uuid;let F=h[D];F===void 0&&(F={},h[D]=F);let V=F[U];V===void 0&&(V=E.clone(),F[U]=V,_.addEventListener("dispose",A)),E=V}if(E.visible=_.visible,E.wireframe=_.wireframe,L===Mn?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const D=s.properties.get(E);D.light=w}return E}function x(S,_,w,L,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Mn)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const F=t.update(S),V=S.material;if(Array.isArray(V)){const q=F.groups;for(let B=0,$=q.length;B<$;B++){const W=q[B],Q=V[W.materialIndex];if(Q&&Q.visible){const rt=T(S,Q,L,C);S.onBeforeShadow(s,S,_,w,F,rt,W),s.renderBufferDirect(w,null,F,rt,S,W),S.onAfterShadow(s,S,_,w,F,rt,W)}}}else if(V.visible){const q=T(S,V,L,C);S.onBeforeShadow(s,S,_,w,F,q,null),s.renderBufferDirect(w,null,F,q,S,null),S.onAfterShadow(s,S,_,w,F,q,null)}}const U=S.children;for(let F=0,V=U.length;F<V;F++)x(U[F],_,w,L,E,C)}function A(S){S.target.removeEventListener("dispose",A);for(const w in h){const L=h[w],E=S.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function N3(s,t){function e(){let P=!1;const Y=new le;let et=null;const nt=new le(0,0,0,0);return{setMask:function(dt){et!==dt&&!P&&(s.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){P=dt},setClear:function(dt,ft,Pt,it,kt){kt===!0&&(dt*=it,ft*=it,Pt*=it),Y.set(dt,ft,Pt,it),nt.equals(Y)===!1&&(s.clearColor(dt,ft,Pt,it),nt.copy(Y))},reset:function(){P=!1,et=null,nt.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,et=null,nt=null,dt=null;return{setReversed:function(ft){if(Y!==ft){const Pt=t.get("EXT_clip_control");ft?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Y=ft;const it=dt;dt=null,this.setClear(it)}},getReversed:function(){return Y},setTest:function(ft){ft?gt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(ft){et!==ft&&!P&&(s.depthMask(ft),et=ft)},setFunc:function(ft){if(Y&&(ft=Yd[ft]),nt!==ft){switch(ft){case Oa:s.depthFunc(s.NEVER);break;case ka:s.depthFunc(s.ALWAYS);break;case Ba:s.depthFunc(s.LESS);break;case An:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case Ha:s.depthFunc(s.GREATER);break;case Va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=ft}},setLocked:function(ft){P=ft},setClear:function(ft){dt!==ft&&(dt=ft,Y&&(ft=1-ft),s.clearDepth(ft))},reset:function(){P=!1,et=null,nt=null,dt=null,Y=!1}}}function n(){let P=!1,Y=null,et=null,nt=null,dt=null,ft=null,Pt=null,it=null,kt=null;return{setTest:function(Et){P||(Et?gt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Et){Y!==Et&&!P&&(s.stencilMask(Et),Y=Et)},setFunc:function(Et,ut,zt){(et!==Et||nt!==ut||dt!==zt)&&(s.stencilFunc(Et,ut,zt),et=Et,nt=ut,dt=zt)},setOp:function(Et,ut,zt){(ft!==Et||Pt!==ut||it!==zt)&&(s.stencilOp(Et,ut,zt),ft=Et,Pt=ut,it=zt)},setLocked:function(Et){P=Et},setClear:function(Et){kt!==Et&&(s.clearStencil(Et),kt=Et)},reset:function(){P=!1,Y=null,et=null,nt=null,dt=null,ft=null,Pt=null,it=null,kt=null}}}const a=new e,r=new i,o=new n;let l={};const h=new WeakMap;let c={},f={},d={},u=new WeakMap,m=[],v=null,p=!1,g=null,M=null,T=null,x=null,A=null,S=null,_=null,w=new Ft(0,0,0),L=0,E=!1,C=null,D=null,U=null,F=null,V=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=$>=2);let Q=null,rt={};const vt=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),J=new le().fromArray(vt),mt=new le().fromArray(Bt);function yt(P,Y,et,nt){const dt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(P,ft),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<et;Pt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(Y+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ft}const At={};At[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),r.setFunc(An),ce(!1),r0(Uo),gt(s.CULL_FACE),ue($i);function gt(P){c[P]!==!0&&(s.enable(P),c[P]=!0)}function Ot(P){c[P]!==!1&&(s.disable(P),c[P]=!1)}function ve(P,Y){return P===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[P]===Y?!1:(s.bindFramebuffer(P,Y),d[P]=Y,!0)}function Rt(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),d[P]||null}function ie(P,Y){let et=m,nt=!1;if(P){et=u.get(Y),et===void 0&&(et=[],u.set(Y,et));const dt=P.textures;if(et.length!==dt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Pt=dt.length;ft<Pt;ft++)et[ft]=s.COLOR_ATTACHMENT0+ft;et.length=dt.length,nt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,nt=!0);nt&&s.drawBuffers(et)}function he(P){return v!==P?(s.useProgram(P),v=P,!0):!1}const Wt={[Wi]:s.FUNC_ADD,[gd]:s.FUNC_SUBTRACT,[_d]:s.FUNC_REVERSE_SUBTRACT};Wt[vd]=s.MIN,Wt[xd]=s.MAX;const De={[Md]:s.ZERO,[Dr]:s.ONE,[yd]:s.SRC_COLOR,[ch]:s.SRC_ALPHA,[Ad]:s.SRC_ALPHA_SATURATE,[Ed]:s.DST_COLOR,[wd]:s.DST_ALPHA,[Sd]:s.ONE_MINUS_SRC_COLOR,[zs]:s.ONE_MINUS_SRC_ALPHA,[Td]:s.ONE_MINUS_DST_COLOR,[bd]:s.ONE_MINUS_DST_ALPHA,[Rd]:s.CONSTANT_COLOR,[Cd]:s.ONE_MINUS_CONSTANT_COLOR,[Pd]:s.CONSTANT_ALPHA,[Ld]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(P,Y,et,nt,dt,ft,Pt,it,kt,Et){if(P===$i){p===!0&&(Ot(s.BLEND),p=!1);return}if(p===!1&&(gt(s.BLEND),p=!0),P!==Lr){if(P!==g||Et!==E){if((M!==Wi||A!==Wi)&&(s.blendEquation(s.FUNC_ADD),M=Wi,A=Wi),Et)switch(P){case bn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fa:s.blendFunc(s.ONE,s.ONE);break;case No:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fo:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",P);break}else switch(P){case bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case No:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fo:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",P);break}T=null,x=null,S=null,_=null,w.set(0,0,0),L=0,g=P,E=Et}return}dt=dt||Y,ft=ft||et,Pt=Pt||nt,(Y!==M||dt!==A)&&(s.blendEquationSeparate(Wt[Y],Wt[dt]),M=Y,A=dt),(et!==T||nt!==x||ft!==S||Pt!==_)&&(s.blendFuncSeparate(De[et],De[nt],De[ft],De[Pt]),T=et,x=nt,S=ft,_=Pt),(it.equals(w)===!1||kt!==L)&&(s.blendColor(it.r,it.g,it.b,kt),w.copy(it),L=kt),g=P,E=!1}function Ze(P,Y){P.side===Ge?Ot(s.CULL_FACE):gt(s.CULL_FACE);let et=P.side===Ve;Y&&(et=!et),ce(et),P.blending===bn&&P.transparent===!1?ue($i):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);const nt=P.stencilWrite;o.setTest(nt),nt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),qe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(P){C!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),C=P)}function r0(P){P!==ud?(gt(s.CULL_FACE),P!==D&&(P===Uo?s.cullFace(s.BACK):P===pd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),D=P}function Ie(P){P!==U&&(B&&s.lineWidth(P),U=P)}function qe(P,Y,et){P?(gt(s.POLYGON_OFFSET_FILL),(F!==Y||V!==et)&&(F=Y,V=et,r.getReversed()&&(Y=-Y,et=-et),s.polygonOffset(Y,et))):Ot(s.POLYGON_OFFSET_FILL)}function Je(P){P?gt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function Qe(P){P===void 0&&(P=s.TEXTURE0+q-1),Q!==P&&(s.activeTexture(P),Q=P)}function O(P,Y,et){et===void 0&&(Q===null?et=s.TEXTURE0+q-1:et=Q);let nt=rt[et];nt===void 0&&(nt={type:void 0,texture:void 0},rt[et]=nt),(nt.type!==P||nt.texture!==Y)&&(Q!==et&&(s.activeTexture(et),Q=et),s.bindTexture(P,Y||At[P]),nt.type=P,nt.texture=Y)}function je(){const P=rt[Q];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function de(){try{s.compressedTexImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function ot(){try{s.texSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function we(){try{s.texSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function R(){try{s.texStorage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function y(){try{s.texStorage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function z(){try{s.texImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function tt(){try{s.texImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function j(P){return f[P]!==void 0?f[P]:s.getParameter(P)}function st(P,Y){f[P]!==Y&&(s.pixelStorei(P,Y),f[P]=Y)}function lt(P){J.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function K(P){mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function Z(P,Y){let et=h.get(Y);et===void 0&&(et=new WeakMap,h.set(Y,et));let nt=et.get(P);nt===void 0&&(nt=s.getUniformBlockIndex(Y,P.name),s.uniformBlockBinding(Y,nt,nt),et.set(P,nt))}function at(P,Y,et){const dt=h.get(Y).get(P);l[dt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,et),l[dt]=et)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},f={},Q=null,rt={},d={},l={},u=new WeakMap,m=[],v=null,p=!1,g=null,M=null,T=null,x=null,A=null,S=null,_=null,w=new Ft(0,0,0),L=0,E=!1,C=null,D=null,U=null,F=null,V=null,J.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:gt,disable:Ot,bindFramebuffer:ve,getBoundFramebuffer:Rt,drawBuffers:ie,useProgram:he,setBlending:ue,setMaterial:Ze,setFlipSided:ce,setCullFace:r0,setLineWidth:Ie,setPolygonOffset:qe,setScissorTest:Je,activeTexture:Qe,bindTexture:O,unbindTexture:je,compressedTexImage2D:de,compressedTexImage3D:fe,texImage2D:z,texImage3D:tt,pixelStorei:st,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:R,texStorage3D:y,texSubImage2D:ot,texSubImage3D:we,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Nt,scissor:lt,viewport:K,reset:xt}}function F3(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Lt,c=new WeakMap,f=new Set;let d;const u=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return p?new OffscreenCanvas(R,y):Ps("canvas")}function M(R,y,z){let tt=1;const j=Nt(R);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const st=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);d===void 0&&(d=g(st,lt));const K=y?g(st,lt):d;return K.width=st,K.height=lt,K.getContext("2d").drawImage(R,0,0,st,lt),It("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+lt+")."),K}else return"data"in R&&It("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function T(R){return R.type===i0&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,y,z,tt,j,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===s.RED&&(z===s.FLOAT&&(K=s.R32F),z===s.HALF_FLOAT&&(K=s.R16F),z===s.UNSIGNED_BYTE&&(K=s.R8),z===s.UNSIGNED_SHORT&&lt&&(K=lt.R16_EXT),z===s.SHORT&&lt&&(K=lt.R16_SNORM_EXT)),y===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.R8UI),z===s.UNSIGNED_SHORT&&(K=s.R16UI),z===s.UNSIGNED_INT&&(K=s.R32UI),z===s.BYTE&&(K=s.R8I),z===s.SHORT&&(K=s.R16I),z===s.INT&&(K=s.R32I)),y===s.RG&&(z===s.FLOAT&&(K=s.RG32F),z===s.HALF_FLOAT&&(K=s.RG16F),z===s.UNSIGNED_BYTE&&(K=s.RG8),z===s.UNSIGNED_SHORT&&lt&&(K=lt.RG16_EXT),z===s.SHORT&&lt&&(K=lt.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RG8UI),z===s.UNSIGNED_SHORT&&(K=s.RG16UI),z===s.UNSIGNED_INT&&(K=s.RG32UI),z===s.BYTE&&(K=s.RG8I),z===s.SHORT&&(K=s.RG16I),z===s.INT&&(K=s.RG32I)),y===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGB8UI),z===s.UNSIGNED_SHORT&&(K=s.RGB16UI),z===s.UNSIGNED_INT&&(K=s.RGB32UI),z===s.BYTE&&(K=s.RGB8I),z===s.SHORT&&(K=s.RGB16I),z===s.INT&&(K=s.RGB32I)),y===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),z===s.UNSIGNED_INT&&(K=s.RGBA32UI),z===s.BYTE&&(K=s.RGBA8I),z===s.SHORT&&(K=s.RGBA16I),z===s.INT&&(K=s.RGBA32I)),y===s.RGB&&(z===s.UNSIGNED_SHORT&&lt&&(K=lt.RGB16_EXT),z===s.SHORT&&lt&&(K=lt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),y===s.RGBA){const Z=st?Cs:$t.getTransfer(j);z===s.FLOAT&&(K=s.RGBA32F),z===s.HALF_FLOAT&&(K=s.RGBA16F),z===s.UNSIGNED_BYTE&&(K=Z===ne?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&lt&&(K=lt.RGBA16_EXT),z===s.SHORT&&lt&&(K=lt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,y){let z;return R?y===null||y===T0||y===Zi?z=s.DEPTH24_STENCIL8:y===i0?z=s.DEPTH32F_STENCIL8:y===Rn&&(z=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===T0||y===Zi?z=s.DEPTH_COMPONENT24:y===i0?z=s.DEPTH_COMPONENT32F:y===Rn&&(z=s.DEPTH_COMPONENT16),z}function w(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==ge&&R.minFilter!==Ue?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function L(R){const y=new WeakRef(R);i.get(R).__ref=y,m.add(y),v.register(R,y,y)}function E(R){const y=i.get(R).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function C(R){U(R.target)}function D(R){F(R.target)}function U(R){R.removeEventListener("dispose",C),E(R),q(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",D),E(R),$(R)}function V(){for(const R of m){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):U(y))}m.clear(),f.clear()}function q(R){const y=i.get(R);if(y.__webglInit===void 0)return;const z=R.source,tt=u.get(z);if(tt){const j=tt[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(R),Object.keys(tt).length===0&&u.delete(z)}i.remove(R)}function B(R){const y=i.get(R);s.deleteTexture(y.__webglTexture);const z=R.source,tt=u.get(z);delete tt[y.__cacheKey],r.memory.textures--}function $(R){const y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const z=R.depthTexture;if(z&&z.renderTarget===R&&U(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let st=0;st<y.__webglFramebuffer[j].length;st++)s.deleteFramebuffer(y.__webglFramebuffer[j][st]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const tt=R.textures;for(let j=0,st=tt.length;j<st;j++){const lt=i.get(tt[j]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),r.memory.textures--),i.remove(tt[j])}i.remove(R)}let W=0;function Q(){W=0}function rt(){return W}function vt(R){W=R}function Bt(){const R=W;return R>=n.maxTextures&&It("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,R}function J(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function mt(R,y){const z=i.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const tt=R.image;if(tt===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(z,R,y);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+y)}function yt(R,y){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ue(z,R,y);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+y)}function At(R,y){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ue(z,R,y);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+y)}function gt(R,y){const z=i.get(R);if(R.version>0&&z.__version!==R.version){Ze(z,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+y)}const Ot={[bs]:s.REPEAT,[z0]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},ve={[ge]:s.NEAREST,[Ks]:s.NEAREST_MIPMAP_NEAREST,[Oo]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[Ud]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},Rt={[kd]:s.NEVER,[Th]:s.ALWAYS,[Bd]:s.LESS,[bh]:s.LEQUAL,[zd]:s.EQUAL,[Eh]:s.GEQUAL,[Gd]:s.GREATER,[Hd]:s.NOTEQUAL};function ie(R,y){let z=y.magFilter,tt=y.minFilter;if(y.type===i0&&y.format!==q0&&y.format!==F0&&t.has("OES_texture_float_linear")===!1&&((z!==ge||tt!==ge&&tt!==Ks)&&G0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ge,tt=tt!==ge&&tt!==Ue&&y.mipmaps.length>0?Ks:ge),s.texParameteri(R,s.TEXTURE_WRAP_S,Ot[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ot[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ot[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ve[z]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ve[tt]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Rt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ge||y.minFilter!==Oo&&y.minFilter!==xi||y.type===i0&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function he(R,y){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",C),L(y));const tt=y.source;let j=u.get(tt);j===void 0&&(j={},u.set(tt,j));const st=J(y);if(st!==R.__cacheKey){j[st]===void 0&&(j[st]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,z=!0),j[st].usedTimes++;const lt=j[R.__cacheKey];lt!==void 0&&(j[R.__cacheKey].usedTimes--,lt.usedTimes===0&&B(y)),R.__cacheKey=st,R.__webglTexture=j[st].texture}return z}function Wt(R,y,z){return Math.floor(Math.floor(R/z)/y)}function De(R,y,z,tt){const st=R.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,z,tt,y.data);else{st.sort((xt,P)=>xt.start-P.start);let lt=0;for(let xt=1;xt<st.length;xt++){const P=st[lt],Y=st[xt],et=P.start+P.count,nt=Wt(Y.start,y.width,4),dt=Wt(P.start,y.width,4);Y.start<=et+1&&nt===dt&&Wt(Y.start+Y.count-1,y.width,4)===nt?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++lt,st[lt]=Y)}st.length=lt+1;const K=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let xt=0,P=st.length;xt<P;xt++){const Y=st[xt],et=Math.floor(Y.start/4),nt=Math.ceil(Y.count/4),dt=et%y.width,ft=Math.floor(et/y.width),Pt=nt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(s.TEXTURE_2D,0,dt,ft,Pt,it,z,tt,y.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function ue(R,y,z){let tt=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=s.TEXTURE_3D);const j=he(R,y),st=y.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+z);const lt=i.get(st);if(st.version!==lt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const it=$t.getPrimaries($t.workingColorSpace),kt=y.colorSpace===O0?null:$t.getPrimaries(y.colorSpace),Et=y.colorSpace===O0||it===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=M(y.image,!1,n.maxTextureSize);Z=Ct(y,Z);const at=a.convert(y.format,y.colorSpace),xt=a.convert(y.type);let P=S(y.internalFormat,at,xt,y.normalized,y.colorSpace,y.isVideoTexture);ie(tt,y);let Y;const et=y.mipmaps,nt=y.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,ft=st.dataReady,Pt=w(y,Z);if(y.isDepthTexture)P=_(y.format===F0,y.type),dt&&(nt?e.texStorage2D(s.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,P,Z.width,Z.height,0,at,xt,null));else if(y.isDataTexture)if(et.length>0){nt&&dt&&e.texStorage2D(s.TEXTURE_2D,Pt,P,et[0].width,et[0].height);for(let it=0,kt=et.length;it<kt;it++)Y=et[it],nt?ft&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,at,xt,Y.data):e.texImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,at,xt,Y.data);y.generateMipmaps=!1}else nt?(dt&&e.texStorage2D(s.TEXTURE_2D,Pt,P,Z.width,Z.height),ft&&De(y,Z,at,xt)):e.texImage2D(s.TEXTURE_2D,0,P,Z.width,Z.height,0,at,xt,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){nt&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,P,et[0].width,et[0].height,Z.depth);for(let it=0,kt=et.length;it<kt;it++)if(Y=et[it],y.format!==w0)if(at!==null)if(nt){if(ft)if(y.layerUpdates.size>0){const Et=ml(Y.width,Y.height,y.format,y.type);for(const ut of y.layerUpdates){const zt=Y.data.subarray(ut*Et/Y.data.BYTES_PER_ELEMENT,(ut+1)*Et/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,ut,Y.width,Y.height,1,at,zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,Z.depth,at,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,P,Y.width,Y.height,Z.depth,0,Y.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,Z.depth,at,xt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,P,Y.width,Y.height,Z.depth,0,at,xt,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{nt&&dt&&e.texStorage2D(s.TEXTURE_2D,Pt,P,et[0].width,et[0].height);for(let it=0,kt=et.length;it<kt;it++)Y=et[it],y.format!==w0?at!==null?nt?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,Y.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ft&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,at,xt,Y.data):e.texImage2D(s.TEXTURE_2D,it,P,Y.width,Y.height,0,at,xt,Y.data)}else if(y.isDataArrayTexture)if(nt){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,P,Z.width,Z.height,Z.depth),ft)if(y.layerUpdates.size>0){const it=ml(Z.width,Z.height,y.format,y.type);for(const kt of y.layerUpdates){const Et=Z.data.subarray(kt*it/Z.data.BYTES_PER_ELEMENT,(kt+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,Z.width,Z.height,1,at,xt,Et)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,xt,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,at,xt,Z.data);else if(y.isData3DTexture)nt?(dt&&e.texStorage3D(s.TEXTURE_3D,Pt,P,Z.width,Z.height,Z.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,xt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,at,xt,Z.data);else if(y.isFramebufferTexture){if(dt)if(nt)e.texStorage2D(s.TEXTURE_2D,Pt,P,Z.width,Z.height);else{let it=Z.width,kt=Z.height;for(let Et=0;Et<Pt;Et++)e.texImage2D(s.TEXTURE_2D,Et,P,it,kt,0,at,xt,null),it>>=1,kt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),f.add(y),it.onpaint=zt=>{const xe=zt.changedElements;for(const o0 of f)xe.includes(o0.image)&&(o0.needsUpdate=!0)},it.requestPaint();return}let kt;try{kt=it.getElementImageDefaultSize(Z)}catch(zt){if(zt.name!=="InvalidStateError")throw zt;it.requestPaint();return}const Et=Math.ceil(kt.width),ut=Math.ceil(kt.height);if(Et===0||ut===0)return;(dt||R.__width!==Et||R.__height!==ut)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Et,ut,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Et,R.__height=ut),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Et,height:ut}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(nt&&dt){const it=Nt(et[0]);e.texStorage2D(s.TEXTURE_2D,Pt,P,it.width,it.height)}for(let it=0,kt=et.length;it<kt;it++)Y=et[it],nt?ft&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,at,xt,Y):e.texImage2D(s.TEXTURE_2D,it,P,at,xt,Y);y.generateMipmaps=!1}else if(nt){if(dt){const it=Nt(Z);e.texStorage2D(s.TEXTURE_2D,Pt,P,it.width,it.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,xt,Z)}else e.texImage2D(s.TEXTURE_2D,0,P,at,xt,Z);T(y)&&y.mipmapsAutoUpdate===!0&&x(tt),lt.__version=st.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ze(R,y,z){if(y.image.length!==6)return;const tt=he(R,y),j=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const st=i.get(j);if(j.version!==st.__version||tt===!0){e.activeTexture(s.TEXTURE0+z);const lt=$t.getPrimaries($t.workingColorSpace),K=y.colorSpace===O0?null:$t.getPrimaries(y.colorSpace),Z=y.colorSpace===O0||lt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const at=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,P=[];for(let ut=0;ut<6;ut++)!at&&!xt?P[ut]=M(y.image[ut],!0,n.maxCubemapSize):P[ut]=xt?y.image[ut].image:y.image[ut],P[ut]=Ct(y,P[ut]);const Y=P[0],et=a.convert(y.format,y.colorSpace),nt=a.convert(y.type);let dt=S(y.internalFormat,et,nt,y.normalized,y.colorSpace);const ft=y.isVideoTexture!==!0,Pt=st.__version===void 0||tt===!0,it=j.dataReady;let kt=w(y,Y);ie(s.TEXTURE_CUBE_MAP,y);let Et;if(y.isDepthTexture){if(dt=_(y.format===F0,y.type),Pt)if(ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,Y.width,Y.height);else for(let ut=0;ut<6;ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,dt,Y.width,Y.height,0,et,nt,null)}else if(at){ft&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,dt,Y.width,Y.height);for(let ut=0;ut<6;ut++){Et=P[ut].mipmaps;for(let zt=0;zt<Et.length;zt++){const xe=Et[zt];y.format!==w0?et!==null?ft?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,0,0,xe.width,xe.height,et,xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,dt,xe.width,xe.height,0,xe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,0,0,xe.width,xe.height,et,nt,xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt,dt,xe.width,xe.height,0,et,nt,xe.data)}}}else{if(Et=y.mipmaps,ft&&Pt){Et.length>0&&kt++;const ut=Nt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,dt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,P[ut].width,P[ut].height,et,nt,P[ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,dt,P[ut].width,P[ut].height,0,et,nt,P[ut].data);for(let zt=0;zt<Et.length;zt++){const o0=Et[zt].image[ut].image;ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,0,0,o0.width,o0.height,et,nt,o0.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,dt,o0.width,o0.height,0,et,nt,o0.data)}}else{ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,et,nt,P[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,dt,et,nt,P[ut]);for(let zt=0;zt<Et.length;zt++){const xe=Et[zt];ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,0,0,et,nt,xe.image[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,zt+1,dt,et,nt,xe.image[ut])}}}T(y)&&y.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),st.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ce(R,y,z,tt,j,st){const lt=a.convert(z.format,z.colorSpace),K=a.convert(z.type),Z=S(z.internalFormat,lt,K,z.normalized,z.colorSpace),at=i.get(y),xt=i.get(z);if(xt.__renderTarget=y,!at.__hasExternalTextures){const P=Math.max(1,y.width>>st),Y=Math.max(1,y.height>>st);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,st,Z,P,Y,y.depth,0,lt,K,null):e.texImage2D(j,st,Z,P,Y,0,lt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ot(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,xt.__webglTexture,0,fe(y)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,xt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function r0(R,y,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const tt=y.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,st=_(y.stencilBuffer,j),lt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(y),st,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(y),st,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,st,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,R)}else{const tt=y.textures;for(let j=0;j<tt.length;j++){const st=tt[j],lt=a.convert(st.format,st.colorSpace),K=a.convert(st.type),Z=S(st.internalFormat,lt,K,st.normalized,st.colorSpace);ot(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(y),Z,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(y),Z,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Z,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(R,y,z){const tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(y.depthTexture);j.__renderTarget=y;const st=tt?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||st.width!==y.width||st.height!==y.height)&&(st.width=y.width,st.height=y.height,y.depthTexture.needsUpdate=!0),tt?gt(y.depthTexture,0):mt(y.depthTexture,0);const lt=j.__webglTexture,K=fe(y),Z=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,at=y.depthTexture.format===F0?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===q0)ot(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Z,lt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,at,Z,lt,0);else if(y.depthTexture.format===F0)ot(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Z,lt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(R){const y=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=tt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Ie(y.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?Ie(y.__webglFramebuffer[0],R,0):Ie(y.__webglFramebuffer,R,0);else if(z){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=s.createRenderbuffer(),r0(y.__webglDepthbuffer[tt],R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,st)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),r0(y.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(R,y,z){const tt=i.get(R);y!==void 0&&ce(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&qe(R)}function Qe(R){const y=R.texture,z=i.get(R),tt=i.get(y);R.addEventListener("dispose",D),L(R);const j=R.textures,st=R.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=y.version,r.memory.textures++),st){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Z=0;Z<y.mipmaps.length;Z++)z.__webglFramebuffer[K][Z]=s.createFramebuffer()}else z.__webglFramebuffer[K]=s.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[K]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(lt)for(let K=0,Z=j.length;K<Z;K++){const at=i.get(j[K]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&ot(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const Z=j[K];z.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[K]);const at=a.convert(Z.format,Z.colorSpace),xt=a.convert(Z.type),P=S(Z.internalFormat,at,xt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=fe(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,P,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,z.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),r0(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),ie(s.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)ce(z.__webglFramebuffer[K][Z],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else ce(z.__webglFramebuffer[K],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(y)?x(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let K=0,Z=j.length;K<Z;K++){const at=j[K],xt=i.get(at);let P=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,xt.__webglTexture),ie(P,at),ce(z.__webglFramebuffer,R,at,s.COLOR_ATTACHMENT0+K,P,0),T(at)&&x(P)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),ie(K,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)ce(z.__webglFramebuffer[Z],R,y,s.COLOR_ATTACHMENT0,K,Z);else ce(z.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,K,0);T(y)?x(K):y.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&qe(R)}function O(R){const y=R.textures;for(let z=0,tt=y.length;z<tt;z++){const j=y[z];if(T(j)&&j.mipmapsAutoUpdate===!0){const st=A(R),lt=i.get(j).__webglTexture;e.bindTexture(st,lt),x(st),e.unbindTexture()}}}const je=[];function de(R){if(R.samples>0){if(ot(R)===!1){const y=R.textures,z=R.width,tt=R.height;let j=s.COLOR_BUFFER_BIT;const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(R),K=y.length>1;if(K)for(let at=0;at<y.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<y.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);const xt=i.get(y[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,s.NEAREST),l===!0&&(je.length=0,je.push(s.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&je.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let at=0;at<y.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);const xt=i.get(y[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function fe(R){return Math.min(n.maxSamples,R.samples)}function ot(R){const y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(R){const y=r.render.frame;c.get(R)!==y&&(c.set(R,y),R.update())}function Ct(R,y){const z=R.colorSpace,tt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Rs&&z!==O0&&($t.getTransfer(z)===ne?(tt!==w0||j!==Ke)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",z)),y}function Nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Bt,this.resetTextureUnits=Q,this.getTextureUnits=rt,this.setTextureUnits=vt,this.setTexture2D=mt,this.setTexture2DArray=yt,this.setTexture3D=At,this.setTextureCube=gt,this.rebindTextures=Je,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ot,this.dispose=V}function O3(s,t){function e(i,n=O0){let a;const r=$t.getTransfer(n);if(i===Ke)return s.UNSIGNED_BYTE;if(i===Fr)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Or)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return s.BYTE;if(i===xh)return s.SHORT;if(i===Rn)return s.UNSIGNED_SHORT;if(i===Nr)return s.INT;if(i===T0)return s.UNSIGNED_INT;if(i===i0)return s.FLOAT;if(i===A0)return s.HALF_FLOAT;if(i===Sh)return s.ALPHA;if(i===wh)return s.RGB;if(i===w0)return s.RGBA;if(i===q0)return s.DEPTH_COMPONENT;if(i===F0)return s.DEPTH_STENCIL;if(i===kr)return s.RED;if(i===Br)return s.RED_INTEGER;if(i===Mi)return s.RG;if(i===zr)return s.RG_INTEGER;if(i===Gr)return s.RGBA_INTEGER;if(i===ps||i===ms||i===gs||i===_s)if(r===ne)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ps)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ms)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ps)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ms)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_s)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===$a)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Xa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$a)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===Za||i===Ja||i===Qa||i===ja||i===Es||i===tr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ka||i===Za)return r===ne?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ja)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qa)return a.COMPRESSED_R11_EAC;if(i===ja)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Es)return a.COMPRESSED_RG11_EAC;if(i===tr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===er||i===ir||i===nr||i===sr||i===ar||i===rr||i===or||i===lr||i===hr||i===cr||i===dr||i===fr||i===ur||i===pr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===er)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ir)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ar)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===or)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ur)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pr)return r===ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mr||i===gr||i===_r)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===mr)return r===ne?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_r)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vr||i===xr||i===Ts||i===Mr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===vr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===xr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ts)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zi?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const k3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B3=`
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

}`;class z3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Fh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new We({vertexShader:k3,fragmentShader:B3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new a0(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G3 extends wi{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,h=null,c=null,f=null,d=null,u=null,m=null;const v=typeof XRWebGLBinding<"u",p=new z3,g={},M=e.getContextAttributes();let T=null,x=null;const A=[],S=[],_=new Lt;let w=null,L=null;const E=new p0;E.viewport=new le;const C=new p0;C.viewport=new le;const D=[E,C],U=new Xf;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=A[J];return mt===void 0&&(mt=new sa,A[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=A[J];return mt===void 0&&(mt=new sa,A[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=A[J];return mt===void 0&&(mt=new sa,A[J]=mt),mt.getHandSpace()};function q(J){const mt=S.indexOf(J.inputSource);if(mt===-1)return;const yt=A[mt];yt!==void 0&&(yt.update(J.inputSource,J.frame,h||r),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",$);for(let J=0;J<A.length;J++){const mt=S[J];mt!==null&&(S[J]=null,A[J].disconnect(mt))}F=null,V=null,p.reset();for(const J in g)delete g[J];if(t.setRenderTarget(T),u=null,d=null,f=null,n=null,x=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),L!==null){const J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",B),n.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,At=null,gt=null;M.depth&&(gt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?F0:q0,At=M.stencil?Zi:T0);const Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Ot),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new b0(d.textureWidth,d.textureHeight,{format:w0,type:Ke,depthTexture:new Ji(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new b0(u.framebufferWidth,u.framebufferHeight,{format:w0,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),Bt.setContext(n),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(J){for(let mt=0;mt<J.removed.length;mt++){const yt=J.removed[mt],At=S.indexOf(yt);At>=0&&(S[At]=null,A[At].disconnect(yt))}for(let mt=0;mt<J.added.length;mt++){const yt=J.added[mt];let At=S.indexOf(yt);if(At===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=S.length){S.push(yt),At=Ot;break}else if(S[Ot]===null){S[Ot]=yt,At=Ot;break}if(At===-1)break}const gt=A[At];gt&&gt.connect(yt)}}function W(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let mt=J.near,yt=J.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),U.near=C.near=E.near=mt,U.far=C.far=E.far=yt,(F!==U.near||V!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,V=U.far),U.layers.mask=J.layers.mask|6,E.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;const At=J.parent,gt=U.cameras;W(U,At);for(let Ot=0;Ot<gt.length;Ot++)W(gt[Ot],At);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,U,At)};function Q(J,mt,yt){yt===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Pn*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(J){return g[J]};let rt=null;function vt(J,mt){if(c=mt.getViewerPose(h||r),m=mt,c!==null){const yt=c.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let At=!1;yt.length!==U.cameras.length&&(U.cameras.length=0,At=!0);for(let Rt=0;Rt<yt.length;Rt++){const ie=yt[Rt];let he=null;if(u!==null)he=u.getViewport(ie);else{const De=f.getViewSubImage(d,ie);he=De.viewport,Rt===0&&(t.setRenderTargetTextures(x,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(x))}let Wt=D[Rt];Wt===void 0&&(Wt=new p0,Wt.layers.enable(Rt),Wt.viewport=new le,D[Rt]=Wt),Wt.matrix.fromArray(ie.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(ie.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),Rt===0&&(U.matrix.copy(Wt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),At===!0&&U.cameras.push(Wt)}const gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Rt=f.getDepthInformation(yt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,n.renderState)}if(gt&&gt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Rt=0;Rt<yt.length;Rt++){const ie=yt[Rt].camera;if(ie){let he=g[ie];he||(he=new Fh,g[ie]=he);const Wt=f.getCameraImage(ie);he.sourceTexture=Wt}}}}for(let yt=0;yt<A.length;yt++){const At=S[yt],gt=A[yt];At!==null&&gt!==void 0&&gt.update(At,mt,h||r)}rt&&rt(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}const Bt=new Hh;Bt.setAnimationLoop(vt),this.setAnimationLoop=function(J){rt=J},this.dispose=function(){}}}const H3=new jt,jh=new Ut;jh.set(-1,0,0,0,1,0,0,0,1);function V3(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,kh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,M,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),f(p,g)):g.isMeshPhongMaterial?(a(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,x)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),v(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,M,T):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ve&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ve&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g),T=M.envMap,x=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(H3.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function W3(s,t,e,i){let n={},a={};function r(M,T){const x=T.program;i.uniformBlockBinding(M,x,n[M.id])}function o(M,T){let x=n[M.id];x===void 0&&(m(M),x=l(M),n[M.id]=x,M.addEventListener("dispose",p));const A=T.program;i.updateUBOMapping(M,A);const S=t.render.frame;a[M.id]!==S&&(h(M),a[M.id]=S)}function l(M){const T=s.createBuffer(),x=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,x,A),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function h(M){const T=n[M.id],x=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let S=0,_=x.length;S<_;S++){const w=x[S];if(Array.isArray(w))for(let L=0,E=w.length;L<E;L++)c(w[L],S,L,A);else c(w,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(M,T,x,A){if(d(M,T,x,A)===!0){const S=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let L=0;L<_.length;L++){const E=_[L],C=v(E,!0);f(E,M.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,M.__data)}}function f(M,T,x){typeof M=="number"||typeof M=="boolean"?T[x]=M:M.isMatrix3?(T[x]=M.elements[0],T[x+1]=M.elements[1],T[x+2]=M.elements[2],T[x+3]=0,T[x+4]=M.elements[3],T[x+5]=M.elements[4],T[x+6]=M.elements[5],T[x+7]=0,T[x+8]=M.elements[6],T[x+9]=M.elements[7],T[x+10]=M.elements[8],T[x+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-x),x):M.toArray(T,x)}function d(M,T,x,A){const S=M.value,_=T+"_"+x;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);const w=A[_];let L=!1;for(let E=0;E<S.length;E++)u(S[E],w,E)===!0&&(L=!0);return L}return u(S,A,_)}function u(M,T,x){if(T[x]===void 0)return typeof M=="number"||typeof M=="boolean"?T[x]=M:ArrayBuffer.isView(M)?T[x]=M.slice():T[x]=M.clone(),!0;{const A=T[x];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function m(M){const T=M.uniforms;let x=0;const A=16;for(let _=0,w=T.length;_<w;_++){const L=Array.isArray(T[_])?T[_]:[T[_]];for(let E=0,C=L.length;E<C;E++){const D=L[E],U=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(T[_])||Array.isArray(D.value);let V=x;for(let B=0,$=U.length;B<$;B++){const W=U[B],Q=v(W,F),rt=x%A,vt=rt%Q.boundary,Bt=rt+vt;x+=vt,Bt!==0&&A-Bt<Q.storage&&(x+=A-Bt),B===0&&(V=x),x+=Q.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((x-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}const S=x%A;return S>0&&(x+=A-S),M.__size=x,M.__cache={},this}function v(M,T){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):It("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){const T=M.target;T.removeEventListener("dispose",p),s.deleteBuffer(n[T.id]),delete n[T.id],delete a[T.id]}function g(){for(const M in n)s.deleteBuffer(n[M]);n={},a={}}return{bind:r,update:o,dispose:g}}const X3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let M0=null;function q3(){return M0===null&&(M0=new Gs(X3,16,16,Mi,A0),M0.name="DFG_LUT",M0.minFilter=Ue,M0.magFilter=Ue,M0.wrapS=z0,M0.wrapT=z0,M0.generateMipmaps=!1,M0.needsUpdate=!0),M0}class Y3{constructor(t={}){const{canvas:e=Xd(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ke}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=u,p=new Set([Gr,zr,Br]),g=new Set([Ke,T0,Rn,Zi,Fr,Or]),M=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,S=null;const _=[],w=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=V0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,D=null,U=null,F=null,V=null;this._outputColorSpace=Pe;let q=0,B=0,$=null,W=-1,Q=null;const rt=new le,vt=new le;let Bt=null;const J=new Ft(0);let mt=0,yt=e.width,At=e.height,gt=1,Ot=null,ve=null;const Rt=new le(0,0,yt,At),ie=new le(0,0,yt,At);let he=!1;const Wt=new Ln,De=new $r;let ue=!1,Ze=!1;const ce=new jt,r0=new k,Ie=new le,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Qe(){return $===null?gt:1}let O=i;function je(b,N){return e.getContext(b,N)}let de,fe,ot,we,Ct,Nt,R,y,z,tt,j,st,lt,K,Z,at,xt,P,Y,et,nt,dt,ft;try{const b={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pr}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ut,!1),O===null){const N="webgl2";if(O=je(N,b),O===null)throw je(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(b){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Qt("WebGLRenderer: "+b.message),b}function Pt(){de=new Z2(O),de.init(),nt=new O3(O,de),fe=new B2(O,de,t,nt),ot=new N3(O,de),fe.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),U=O.createFramebuffer(),F=O.createFramebuffer(),V=O.createFramebuffer(),we=new j2(O),Ct=new y3,Nt=new F3(O,de,ot,Ct,fe,nt,we),R=new K2(E),y=new Jf(O),dt=new O2(O,y),z=new J2(O,y,we,dt),tt=new e5(O,z,y,dt,we),P=new t5(O,fe,Nt),Z=new z2(Ct),j=new M3(E,R,de,fe,dt,Z),st=new V3(E,Ct),lt=new w3,K=new C3(de),xt=new F2(E,R,ot,tt,m,l),at=new U3(E,tt,fe),ft=new W3(O,we,fe,ot),Y=new k2(O,de,we),et=new Q2(O,de,we),we.programs=j.programs,E.capabilities=fe,E.extensions=de,E.properties=Ct,E.renderLists=lt,E.shadowMap=at,E.state=ot,E.info=we}v!==Ke&&(L=new n5(v,e.width,e.height,o,n,a));const it=new G3(E,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=de.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=de.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(b){b===void 0||b===gt||(gt=b,this.setSize(yt,At,!1))},this.getSize=function(b){return b.set(yt,At)},this.setSize=function(b,N,X=!0){if(it.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=b,At=N,e.width=Math.floor(b*gt),e.height=Math.floor(N*gt),X===!0&&(e.style.width=b+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(yt*gt,At*gt).floor()},this.setDrawingBufferSize=function(b,N,X){yt=b,At=N,gt=X,e.width=Math.floor(b*X),e.height=Math.floor(N*X),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(v===Ke){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(rt)},this.getViewport=function(b){return b.copy(Rt)},this.setViewport=function(b,N,X,G){b.isVector4?Rt.set(b.x,b.y,b.z,b.w):Rt.set(b,N,X,G),ot.viewport(rt.copy(Rt).multiplyScalar(Qe()).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,N,X,G){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,N,X,G),ot.scissor(vt.copy(ie).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){ot.setScissorTest(he=b)},this.setOpaqueSort=function(b){Ot=b},this.setTransparentSort=function(b){ve=b},this.getClearColor=function(b){return b.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let G=0;if(b){let H=!1;if($!==null){const ht=$.texture.format;H=p.has(ht)}if(H){const ht=$.texture.type,St=g.has(ht),ct=xt.getClearColor(),_t=xt.getClearAlpha(),Tt=ct.r,Dt=ct.g,Xt=ct.b;St?(M[0]=Tt,M[1]=Dt,M[2]=Xt,M[3]=_t,O.clearBufferuiv(O.COLOR,0,M)):(T[0]=Tt,T[1]=Dt,T[2]=Xt,T[3]=_t,O.clearBufferiv(O.COLOR,0,T))}else G|=O.COLOR_BUFFER_BIT}N&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),L!==null&&L.dispose(),xt.dispose(),lt.dispose(),K.dispose(),Nt.dispose(),Ct.dispose(),R.dispose(),tt.dispose(),z.dispose(),dt.dispose(),ft.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",ho),it.removeEventListener("sessionend",co),ai.stop()};function kt(b){b.preventDefault(),zo("WebGLRenderer: Context Lost."),C=!0}function Et(){zo("WebGLRenderer: Context Restored."),C=!1;const b=we.autoReset,N=at.enabled,X=at.autoUpdate,G=at.needsUpdate,H=at.type;Pt(),we.autoReset=b,at.enabled=N,at.autoUpdate=X,at.needsUpdate=G,at.type=H}function ut(b){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zt(b){const N=b.target;N.removeEventListener("dispose",zt),xe(N)}function xe(b){o0(b),Ct.remove(b)}function o0(b){const N=Ct.get(b).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,G,H,ht){N===null&&(N=qe);const St=H.isMesh&&H.matrixWorld.determinantAffine()<0,ct=fc(b,N,X,G,H);ot.setMaterial(G,St);let _t=X.index,Tt=1;if(G.wireframe===!0){if(_t=z.getWireframeAttribute(X),_t===void 0)return;Tt=2}const Dt=X.drawRange,Xt=X.attributes.position;let bt=Dt.start*Tt,Vt=(Dt.start+Dt.count)*Tt;ht!==null&&(bt=Math.max(bt,ht.start*Tt),Vt=Math.min(Vt,(ht.start+ht.count)*Tt)),_t!==null?(bt=Math.max(bt,0),Vt=Math.min(Vt,_t.count)):Xt!=null&&(bt=Math.max(bt,0),Vt=Math.min(Vt,Xt.count));const pe=Vt-bt;if(pe<0||pe===1/0)return;dt.setup(H,G,ct,X,_t);let ae,se=Y;if(_t!==null&&(ae=y.get(_t),se=et,se.setIndex(ae)),H.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*Qe()),se.setMode(O.LINES)):se.setMode(O.TRIANGLES);else if(H.isLine){let Ne=G.linewidth;Ne===void 0&&(Ne=1),ot.setLineWidth(Ne*Qe()),H.isLineSegments?se.setMode(O.LINES):H.isLineLoop?se.setMode(O.LINE_LOOP):se.setMode(O.LINE_STRIP)}else H.isPoints?se.setMode(O.POINTS):H.isSprite&&se.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(de.get("WEBGL_multi_draw"))se.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,wt=H._multiDrawCounts,Be=H._multiDrawCount,te=_t?y.get(_t).bytesPerElement:1,ri=Ct.get(G).currentProgram.getUniforms();for(let Fe=0;Fe<Be;Fe++)ri.setValue(O,"_gl_DrawID",Fe),se.render(Ne[Fe]/te,wt[Fe])}else if(H.isInstancedMesh)se.renderInstances(bt,pe,H.count);else if(X.isInstancedBufferGeometry){const Ne=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,Ne);se.renderInstances(bt,pe,wt)}else se.render(bt,pe)};function lo(b,N,X,G){D!==null&&b.isNodeMaterial&&D.setObject(G,b),ue===!0&&Z.setState(b,X,!1),b.transparent===!0&&b.side===Ge&&b.forceSinglePass===!1?(b.side=Ve,b.needsUpdate=!0,an(b,N,G),b.side=_i,b.needsUpdate=!0,an(b,N,G),b.side=Ge):an(b,N,G)}this.compile=function(b,N,X=null){X===null&&(X=b),D!==null&&D.renderStart(b,N,X),S=K.get(X),S.init(N),w.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),b!==X&&b.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Ze=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Ze),ue===!0&&Z.setGlobalState(this.clippingPlanes,N),D!==null&&at.render(S.state.shadowsArray,X,N);const G=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ht=H.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){const ct=ht[St];lo(ct,X,N,H),G.add(ct)}else lo(ht,X,N,H),G.add(ht)}),S=w.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(b,N,X=null){const G=this.compile(b,N,X);return new Promise(H=>{function ht(){if(G.forEach(function(St){const _t=Ct.get(St).currentProgram;(_t===void 0||_t.isReady())&&G.delete(St)}),G.size===0){H(b);return}setTimeout(ht,10)}de.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Xs=null;function cc(b){Xs&&Xs(b)}function ho(){ai.stop()}function co(){ai.start()}const ai=new Hh;ai.setAnimationLoop(cc),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(b){Xs=b,it.setAnimationLoop(b),b===null?ai.stop():ai.start()},it.addEventListener("sessionstart",ho),it.addEventListener("sessionend",co),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(b,N);const X=it.enabled===!0&&it.isPresenting===!0,G=L!==null&&($===null||X)&&L.begin(E,$);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,N,$),S=K.get(b,w.length),S.init(N),S.state.textureUnits=Nt.getTextureUnits(),w.push(S),ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?De.setFromArrayCamera(N):Wt.setFromProjectionMatrix(ce,g0,N.reversedDepth),Ze=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Ze),A=lt.get(b,_.length),A.init(),_.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const St=E.xr.getDepthSensingMesh();St!==null&&qs(St,N,-1/0,E.sortObjects)}qs(b,N,0,E.sortObjects),A.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&A.sort(Ot,ve),Je=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Je&&xt.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Z.beginShadows();const H=S.state.shadowsArray;if(at.render(H,b,N),ue===!0&&Z.endShadows(),(G&&L.hasRenderPass())===!1){const St=A.opaque,ct=A.transmissive;if(S.setupLights(),N.isArrayCamera){const _t=N.cameras;if(ct.length>0)for(let Tt=0,Dt=_t.length;Tt<Dt;Tt++){const Xt=_t[Tt];uo(St,ct,b,Xt)}Je&&xt.render(b);for(let Tt=0,Dt=_t.length;Tt<Dt;Tt++){const Xt=_t[Tt];fo(A,b,Xt,Xt.viewport)}}else ct.length>0&&uo(St,ct,b,N),Je&&xt.render(b),fo(A,b,N)}$!==null&&B===0&&(Nt.updateMultisampleRenderTarget($),Nt.updateRenderTargetMipmap($)),G&&L.end(E),b.isScene===!0&&b.onAfterRender(E,b,N),dt.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],Nt.setTextureUnits(S.state.textureUnits),ue===!0&&Z.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,D!==null&&D.renderEnd()};function qs(b,N,X,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){const St=N.isArrayCamera?De:Wt;if(!b.frustumCulled||b.intersectsFrustum(St)){G&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ce);const ct=tt.update(b),_t=b.material;_t.visible&&A.push(b,ct,_t,X,Ie.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const St=N.isArrayCamera?De:Wt;if(!b.frustumCulled||b.intersectsFrustum(St)){const ct=tt.update(b),_t=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ie.copy(ct.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4(ce)),Array.isArray(_t)){const Tt=ct.groups;for(let Dt=0,Xt=Tt.length;Dt<Xt;Dt++){const bt=Tt[Dt],Vt=_t[bt.materialIndex];Vt&&Vt.visible&&A.push(b,ct,Vt,X,Ie.z,bt,N)}}else _t.visible&&A.push(b,ct,_t,X,Ie.z,null,N)}}}const ht=b.children;for(let St=0,ct=ht.length;St<ct;St++)qs(ht[St],N,X,G)}function fo(b,N,X,G){const{opaque:H,transmissive:ht,transparent:St}=b;S.setupLightsView(X),ue===!0&&Z.setGlobalState(E.clippingPlanes,X),G&&ot.viewport(rt.copy(G)),H.length>0&&Un(H,N,X),ht.length>0&&Un(ht,N,X),St.length>0&&Un(St,N,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function uo(b,N,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){const bt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new b0(1,1,{generateMipmaps:!0,type:bt?A0:Ke,minFilter:xi,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}const ht=S.state.transmissionRenderTarget[G.id],St=G.viewport||rt;ht.setSize(St.z*E.transmissionResolutionScale,St.w*E.transmissionResolutionScale);const ct=E.getRenderTarget(),_t=E.getActiveCubeFace(),Tt=E.getActiveMipmapLevel();E.setRenderTarget(ht),E.getClearColor(J),mt=E.getClearAlpha(),mt<1&&E.setClearColor(16777215,.5),E.clear(),Je&&xt.render(X);const Dt=E.toneMapping;E.toneMapping=V0;const Xt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ue===!0&&Z.setGlobalState(E.clippingPlanes,G),Un(b,X,G),Nt.updateMultisampleRenderTarget(ht),Nt.updateRenderTargetMipmap(ht),de.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Vt=0,pe=N.length;Vt<pe;Vt++){const ae=N[Vt],{object:se,geometry:Ne,material:wt,group:Be}=ae;if(wt.side===Ge&&se.layers.test(G.layers)){const te=wt.side;wt.side=Ve,wt.needsUpdate=!0,po(se,X,G,Ne,wt,Be),wt.side=te,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Nt.updateMultisampleRenderTarget(ht),Nt.updateRenderTargetMipmap(ht))}E.setRenderTarget(ct,_t,Tt),E.setClearColor(J,mt),Xt!==void 0&&(G.viewport=Xt),E.toneMapping=Dt}function Un(b,N,X){const G=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ht=b.length;H<ht;H++){const St=b[H],{object:ct,geometry:_t,group:Tt}=St;let Dt=St.material;Dt.allowOverride===!0&&G!==null&&(Dt=G),ct.layers.test(X.layers)&&po(ct,N,X,_t,Dt,Tt)}}function po(b,N,X,G,H,ht){D!==null&&H.isNodeMaterial&&D.setObject(b,H),b.onBeforeRender(E,N,X,G,H,ht),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(E,N,X,G,b,ht),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=Ve,H.needsUpdate=!0,E.renderBufferDirect(X,N,G,H,b,ht),H.side=_i,H.needsUpdate=!0,E.renderBufferDirect(X,N,G,H,b,ht),H.side=Ge):E.renderBufferDirect(X,N,G,H,b,ht),b.onAfterRender(E,N,X,G,H,ht)}function mo(b){let N=0;for(const X of b)X.texture!==null&&N++;return N}function an(b,N,X){N.isScene!==!0&&(N=qe);const G=Ct.get(b),H=S.state.lights,ht=S.state.shadowsArray,St=H.state.version,ct=j.getParameters(b,H.state,ht,N,X,S.state.lightProbeGridArray),_t=j.getProgramCacheKey(ct);let Tt=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;const Dt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=R.get(b.envMap||G.environment,Dt),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Tt===void 0&&(b.addEventListener("dispose",zt),Tt=new Map,G.programs=Tt,G.programVariants=new Map);let Xt=Tt.get(_t);if(Xt!==void 0){if(G.currentProgram===Xt&&G.lightsStateVersion===St)return _o(b,ct),Xt}else ct.uniforms=j.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,X,ct),b.onBeforeCompile(ct,E),Xt=j.acquireProgram(ct,_t),Tt.set(_t,Xt),G.uniforms=ct.uniforms;const bt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=Z.uniform),_o(b,ct),G.needsLights=pc(b),G.lightsStateVersion=St,G.needsLights&&(bt.ambientLightColor.value=H.state.ambient,bt.sunLights.value=H.state.sun,bt.sunLightShadows.value=H.state.sunShadow,bt.directionalLights.value=H.state.directional,bt.directionalLightShadows.value=H.state.directionalShadow,bt.spotLights.value=H.state.spot,bt.spotLightShadows.value=H.state.spotShadow,bt.rectAreaLights.value=H.state.rectArea,bt.ltc_1.value=H.state.rectAreaLTC1,bt.ltc_2.value=H.state.rectAreaLTC2,bt.pointLights.value=H.state.point,bt.pointLightShadows.value=H.state.pointShadow,bt.hemisphereLights.value=H.state.hemi,bt.sunShadowMatrix.value=H.state.sunShadowMatrix,bt.sunShadowCascade.value=H.state.sunShadowCascade,bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,bt.spotLightMatrix.value=H.state.spotLightMatrix,bt.spotLightMap.value=H.state.spotLightMap,bt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=mo(S.state.lightProbeGridArray),G.currentProgram=Xt,G.uniformsList=null,Xt}function dc(b,N,X,G,H){const ht=Ct.get(b),St=ht.currentProgram.id+","+G+","+H;let ct=ht.programVariants.get(St);return ct===void 0?(ct=an(b,N,X),ht.programVariants.set(St,ct)):(ht.currentProgram=ct,ht.uniformsList=null,ht.outputColorSpace=G,ht.toneMapping=H),ct}function go(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=vs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function _o(b,N){const X=Ct.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function fc(b,N,X,G,H){N.isScene!==!0&&(N=qe),Nt.resetTextureUnits();const ht=N.fog,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ct=$===null?E.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:$t.workingColorSpace,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Tt=R.get(G.envMap||St,_t),Dt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),bt=!!X.morphAttributes.position,Vt=!!X.morphAttributes.normal,pe=!!X.morphAttributes.color;let ae=V0;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ae=E.toneMapping);const se=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ne=se!==void 0?se.length:0,wt=Ct.get(G),Be=S.state.lights;if(ue===!0&&(Ze===!0||b!==Q)){const oe=b===Q&&G.id===W;Z.setState(G,b,oe)}let te=!1,ri=!1;G.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Be.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==Tt||G.fog===!0&&wt.fog!==ht||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Z.numPlanes||wt.numIntersection!==Z.numIntersection)||wt.vertexAlphas!==Dt||wt.vertexTangents!==Xt||wt.morphTargets!==bt||wt.morphNormals!==Vt||wt.morphColors!==pe||wt.morphTargetsCount!==Ne||wt.numLightProbeGrids!==mo(S.state.lightProbeGridArray)?te=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==ae)&&(ri=!0):(te=!0,wt.__version=G.version);let Fe=wt.currentProgram;(te===!0||ri===!0)&&(Fe=ri===!0?dc(G,N,H,ct,ae):an(G,N,H),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Fe,wt));let Nn=!1,Y0=!1,oi=!1;const Kt=Fe.getUniforms(),Ce=wt.uniforms;if(ot.useProgram(Fe.program)&&(Nn=!0,Y0=!0,oi=!0),G.id!==W&&(W=G.id,Y0=!0),Nn||Q!==b){ot.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Kt.setValue(O,"projectionMatrix",b.projectionMatrix),Kt.setValue(O,"viewMatrix",b.matrixWorldInverse);const be=Kt.map.cameraPosition;be!==void 0&&be.setValue(O,r0.setFromMatrixPosition(b.matrixWorld)),fe.logarithmicDepthBuffer&&Kt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Kt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,Y0=!0,oi=!0)}if(wt.needsLights&&(Be.state.sunShadowMap.length>0&&Kt.setValue(O,"sunShadowMap",Be.state.sunShadowMap,Nt),Be.state.directionalShadowMap.length>0&&Kt.setValue(O,"directionalShadowMap",Be.state.directionalShadowMap,Nt),Be.state.spotShadowMap.length>0&&Kt.setValue(O,"spotShadowMap",Be.state.spotShadowMap,Nt),Be.state.pointShadowMap.length>0&&Kt.setValue(O,"pointShadowMap",Be.state.pointShadowMap,Nt)),H.isSkinnedMesh){Kt.setOptional(O,H,"bindMatrix"),Kt.setOptional(O,H,"bindMatrixInverse");const oe=H.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),Kt.setValue(O,"boneTexture",oe.boneTexture,Nt))}H.isBatchedMesh&&(Kt.setOptional(O,H,"batchingTexture"),Kt.setValue(O,"batchingTexture",H._matricesTexture,Nt),Kt.setOptional(O,H,"batchingIdTexture"),Kt.setValue(O,"batchingIdTexture",H._indirectTexture,Nt),Kt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Kt.setValue(O,"batchingColorTexture",H._colorsTexture,Nt));const l0=X.morphAttributes;if((l0.position!==void 0||l0.normal!==void 0||l0.color!==void 0)&&P.update(H,X,Fe),(Y0||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,Kt.setValue(O,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(Ce.envMapIntensity.value=N.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=q3()),Y0){if(Kt.setValue(O,"toneMappingExposure",E.toneMappingExposure),wt.needsLights&&uc(Ce,oi),ht&&G.fog===!0&&st.refreshFogUniforms(Ce,ht),st.refreshMaterialUniforms(Ce,G,gt,At,S.state.transmissionRenderTarget[b.id]),wt.needsLights&&wt.numLightProbeGrids>0){const oe=x;let be=0;for(const _0 of S.state.lightProbeGridArray)_0.texture!==null&&(oe.textures[be]=_0.texture,oe.min[be]=_0.boundingBox.min,oe.max[be]=_0.boundingBox.max,oe.resolution[be]=_0.resolution,oe.intensity[be]=_0.intensity,be++);for(const _0 in oe)oe[_0].length=be;Ce.probesSH.value=oe.textures,Ce.probesMin.value=oe.min,Ce.probesMax.value=oe.max,Ce.probesResolution.value=oe.resolution,Ce.probesIntensity.value=oe.intensity}vs.upload(O,go(wt),Ce,Nt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(vs.upload(O,go(wt),Ce,Nt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Kt.setValue(O,"center",H.center),Kt.setValue(O,"modelViewMatrix",H.modelViewMatrix),Kt.setValue(O,"normalMatrix",H.normalMatrix),Kt.setValue(O,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){const oe=G.uniformsGroups;for(let be=0,_0=oe.length;be<_0;be++){const xo=oe[be];ft.update(xo,Fe),ft.bind(xo,Fe)}}return Fe}function uc(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function pc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(b,N,X){const G=Ct.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ct.get(b.texture).__webglTexture=N,Ct.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const X=Ct.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){$=b,q=N,B=X;let G=null,H=!1,ht=!1;if(b){const ct=Ct.get(b);if(ct.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ct.__webglFramebuffer),rt.copy(b.viewport),vt.copy(b.scissor),Bt=b.scissorTest,ot.viewport(rt),ot.scissor(vt),ot.setScissorTest(Bt),W=-1;return}else if(ct.__webglFramebuffer===void 0)Nt.setupRenderTarget(b);else if(ct.__hasExternalTextures)Nt.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Dt=b.depthTexture;if(ct.__boundDepthTexture!==Dt){if(Dt!==null&&Ct.has(Dt)&&(b.width!==Dt.image.width||b.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(b)}}const _t=b.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ht=!0);const Tt=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Tt[N])?G=Tt[N][X]:G=Tt[N],H=!0):b.samples>0&&Nt.useMultisampledRTT(b)===!1?G=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(Tt)?G=Tt[X]:G=Tt,rt.copy(b.viewport),vt.copy(b.scissor),Bt=b.scissorTest}else rt.copy(Rt).multiplyScalar(gt).round(),vt.copy(ie).multiplyScalar(gt).round(),Bt=he;if(X!==0&&(G=U),ot.bindFramebuffer(O.FRAMEBUFFER,G)&&ot.drawBuffers(b,G),ot.viewport(rt),ot.scissor(vt),ot.setScissorTest(Bt),H){const ct=Ct.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,X)}else if(ht){const ct=N;for(let _t=0;_t<b.textures.length;_t++){const Tt=Ct.get(b.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,Tt.__webglTexture,X,ct)}}else if(b!==null&&X!==0){const ct=Ct.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,X)}W=-1};function vo(b){const N=Ct.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=fe.textureFormatReadable(b.format),N.__typeReadable=fe.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,G,H,ht,St,ct=0){if(!(b&&b.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){const Tt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,_t);try{const Dt=b.textures[ct],Xt=Dt.format,bt=Dt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);const Vt=vo(Dt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&X>=0&&X<=b.height-H&&O.readPixels(N,X,G,H,nt.convert(Xt),nt.convert(bt),ht)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,G,H,ht,St,ct=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(N>=0&&N<=b.width-G&&X>=0&&X<=b.height-H){const Tt=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,_t);const Dt=b.textures[ct],Xt=Dt.format,bt=Dt.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);const Vt=vo(Dt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.bufferData(O.PIXEL_PACK_BUFFER,ht.byteLength,O.STREAM_READ),O.readPixels(N,X,G,H,nt.convert(Xt),nt.convert(bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);const ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qd(O,ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ht),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(pe),O.deleteSync(ae),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){const G=Math.pow(2,-X),H=Math.floor(b.image.width*G),ht=Math.floor(b.image.height*G),St=N!==null?N.x:0,ct=N!==null?N.y:0;Nt.setTexture2D(b,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,St,ct,H,ht),ot.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,G=null,H=0,ht=0){let St,ct,_t,Tt,Dt,Xt,bt,Vt,pe;const ae=b.isCompressedTexture?b.mipmaps[ht]:b.image;if(X!==null)St=X.max.x-X.min.x,ct=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,Dt=X.min.y,Xt=X.isBox3?X.min.z:0;else{const Kt=Math.pow(2,-H);St=Math.floor(b.width*Kt),ct=Math.floor(b.height*Kt),b.isDataArrayTexture?_t=ae.depth:b.isData3DTexture?_t=Math.floor(ae.depth*Kt):_t=1,Tt=0,Dt=0,Xt=0}G!==null?(bt=G.x,Vt=G.y,pe=G.z):(bt=0,Vt=0,pe=0);const se=nt.convert(N.format),Ne=nt.convert(N.type);let wt;N.isData3DTexture?(Nt.setTexture3D(N,0),wt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Nt.setTexture2DArray(N,0),wt=O.TEXTURE_2D_ARRAY):(Nt.setTexture2D(N,0),wt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const Be=ot.getParameter(O.UNPACK_ROW_LENGTH),te=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),ri=ot.getParameter(O.UNPACK_SKIP_PIXELS),Fe=ot.getParameter(O.UNPACK_SKIP_ROWS),Nn=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,ae.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Tt),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Dt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const Y0=b.isDataArrayTexture||b.isData3DTexture,oi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Kt=Ct.get(b),Ce=Ct.get(N),l0=Ct.get(Kt.__renderTarget),oe=Ct.get(Ce.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,l0.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let be=0;be<_t;be++)Y0&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,H,Xt+be),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.get(N).__webglTexture,ht,pe+be)),O.blitFramebuffer(Tt,Dt,Tt+St,Dt+ct,bt,Vt,bt+St,Vt+ct,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ct.has(b)){const Kt=Ct.get(b),Ce=Ct.get(N);ot.bindFramebuffer(O.READ_FRAMEBUFFER,F),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let l0=0;l0<_t;l0++)Y0?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,H,Xt+l0):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,H),oi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,ht,pe+l0):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,ht),H!==0?O.blitFramebuffer(Tt,Dt,Tt+St,Dt+ct,bt,Vt,bt+St,Vt+ct,O.COLOR_BUFFER_BIT,O.NEAREST):oi?O.copyTexSubImage3D(wt,ht,bt,Vt,pe+l0,Tt,Dt,St,ct):O.copyTexSubImage2D(wt,ht,bt,Vt,Tt,Dt,St,ct);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else oi?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(wt,ht,bt,Vt,pe,St,ct,_t,se,Ne,ae.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,ht,bt,Vt,pe,ae.width,ae.height,_t,se,ae.data):O.texSubImage3D(wt,ht,bt,Vt,pe,St,ct,_t,se,Ne,ae):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ht,bt,Vt,St,ct,se,Ne,ae.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ht,bt,Vt,ae.width,ae.height,se,ae.data):O.texSubImage2D(O.TEXTURE_2D,ht,bt,Vt,St,ct,se,Ne,ae);ot.pixelStorei(O.UNPACK_ROW_LENGTH,Be),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,te),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,ri),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Fe),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,Nn),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&Nt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Nt.setTextureCube(b,0):b.isData3DTexture?Nt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Nt.setTexture2DArray(b,0):Nt.setTexture2D(b,0),ot.unbindTexture()},this.resetState=function(){q=0,B=0,$=null,ot.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return g0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Ol="islandColony.showSigns",$3=3e4,Sa=()=>Math.floor(Math.random()*2**31);class K3{constructor(t){I(this,"world");I(this,"modeV",{kind:"select"});I(this,"speedV",1);I(this,"sel",null);I(this,"pend",null);I(this,"roadDrag",null);I(this,"cover",null);I(this,"touch",!1);I(this,"showSigns",Bc(Ol,!0));I(this,"photoHour",null);I(this,"hud");I(this,"audio",new zc);I(this,"acc",0);I(this,"turned",null);I(this,"fixing",!1);I(this,"played");I(this,"session");I(this,"hiddenAt",0);I(this,"sinceSave",0);const e=Mo(t);this.world=e??Ys.newGame(Sa(),t),this.played=!!e,this.session=rn(this.world)}canReal(){return _c(this.world.s.themeId)}isReal(){return!1}setReal(t){this.save(),vc(t)}get theme(){return Gc[this.world.s.themeId]}mode(){return this.modeV}setMode(t){this.modeV=t,this.pend=null,this.fixing=!1,this.roadDrag=null,t.kind!=="select"&&(this.cover=null,this.sel=null),this.hud.refresh()}speed(){return this.speedV}setSpeed(t){this.speedV=t,this.hud.refresh()}selected(){return this.sel}select(t){var e;((e=this.pend)==null?void 0:e.kind)==="settle"&&!((t==null?void 0:t.kind)==="ship"&&t.id===this.pend.ship)&&(this.pend=null),this.sel=t,this.hud.refresh()}coverage(){return this.cover}setCoverage(t){t&&(this.sel=null,this.modeV.kind!=="select"&&this.setMode({kind:"select"})),this.cover=t,this.stale(),this.hud.refresh()}signsOn(){return this.showSigns}setSigns(t){this.showSigns=t;try{localStorage.setItem(Ol,t?"1":"0")}catch{}this.stale()}sfx(t){this.audio.sfx(t)}audioLevel(t){return this.audio.settings[t]}setAudioLevel(t,e){this.audio.unlock(),this.audio.setLevel(t,e)}setPhoto(t){this.photoHour=t?this.hour():null,t&&(this.select(null),this.setCoverage(null)),this.stale()}photoAt(){return this.photoHour??0}setPhotoHour(t){this.photoHour=t}hour(){return this.photoHour??Hc((this.world.s.tick+this.acc*yo/1e3)/lh)}canTilt(){return!1}tilted(){return!1}toggleTilt(){}run(t){var n;let e=0;const i=this.world;if(this.speedV>0&&!this.hud.waiting&&!i.s.gameOver&&!((n=i.s.campaign)!=null&&n.dialogue)){this.acc+=t*this.speedV;const a=1e3/yo;let r=0;for(;this.acc>=a&&r<40;)i.tick(),this.acc-=a,r++;r>=40&&(this.acc=0),e=Math.min(.25,t/1e3)*this.speedV}if(i.events.length){for(const a of i.events){this.hud.onEvent(a);const r=Vc(a);r&&this.audio.sfx(r)}i.events=[]}return this.sinceSave+=t,this.sinceSave>$3&&this.save(),e}save(){if(this.played){So(this.world.s.themeId,this.world);const t=rn(this.world);t.tick>this.session.tick&&Wc(this.world.s.themeId,{from:this.session,to:t,at:Date.now(),news:this.hud.newsTexts()})}this.sinceSave=0}watchPage(t){window.addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){this.save(),this.hiddenAt=Date.now();return}t();const e=this.played&&this.hiddenAt&&Date.now()-this.hiddenAt>Xc&&!this.hud.titleOpen?qc(this.world.s.themeId):null;e&&(this.hud.showRecap(e),this.session=rn(this.world)),this.hiddenAt=0})}progress(t){return t!==this.world.s.themeId?xc(t):this.played?{day:this.world.day(),population:this.world.population()}:null}newGame(t,e=this.world.s.themeId){e!==this.world.s.themeId&&this.save(),Mc(e),this.open(Ys.newGame(Sa(),e,t))}switchWorld(t){if(t===this.world.s.themeId){wo(t);return}this.save(),this.open(Mo(t)??Ys.newGame(Sa(),t))}loadSlot(t){const e=yc(this.world.s.themeId,t);return!e||e.s.themeId!==this.world.s.themeId?!1:(this.open(e),!0)}growIslands(){if(!Yc(this.world))return 0;const t=this.world.s.themeId,e=Array.from({length:Sc},(n,a)=>a+1).find(n=>!wc(t,n))??0,i=e&&bc(t,e,this.world)?e:0;return this.open($c(this.world)),i}open(t){if(this.world=t,this.played=!0,wo(t.s.themeId),!this.shows(t.s.themeId)){this.session=rn(t),So(t.s.themeId,t),this.played=!1,this.reopen();return}this.session=rn(t),this.cover=null,this.sel=null,this.acc=0,this.hud.worldChanged(),this.changed(),this.setMode({kind:"select"}),this.save()}currentIsland(){var r,o;const t=this.world;if(((r=this.sel)==null?void 0:r.kind)==="building"){const l=t.building(this.sel.id);if(l&&l.owner===re)return t.islandOf(l)}if(((o=this.sel)==null?void 0:o.kind)==="ship"){const l=t.ship(this.sel.id),h=l?t.dockedIsland(l):-1;if(h>=0)return h}const e=this.middle(),i=t.islandAt(Math.floor(e.x),Math.floor(e.y));if(i>=0&&t.colony(i))return i;let n=t.s.home,a=1/0;for(const l of t.s.colonies){const h=t.islandCentre(l.island),c=Math.hypot(h.x-e.x,h.y-e.y);c<a&&(a=c,n=l.island)}return n}doFix(t){const e=this.world;if(t.kind==="panel"||t.kind==="locked")return;const i=e.building(t.id);if(!i)return;const n=(r,o)=>{this.focus(r-1,o-1),this.hud.refresh()};if(t.kind==="select"){this.select({kind:"building",id:i.id}),this.focus(i.x,i.y);return}if(t.kind==="move"){this.setMode({kind:"move",id:i.id,type:i.type}),this.focus(i.x,i.y);return}if(t.kind==="road"){const r=e.roadToJoin(i.id);if(!r){this.focus(i.x,i.y),this.hud.toast(e.isConnected(i.id)?"It is joined now.":"A road can’t get there. Try moving the building.");return}this.setMode({kind:"build",type:"road"}),this.pend={kind:"road",...r},this.fixing=!0,n((r.from.x+r.to.x+1)/2,(r.from.y+r.to.y+1)/2);return}const a=Kc(e,t.type,e.islandOf(i),t.id);if(this.setMode({kind:"build",type:t.type}),!a){this.hud.toast("There is no good free spot for it here. Clear some room, or pick a place yourself."),this.focus(i.x,i.y);return}this.planAt(t.type,a.x,a.y),this.fixing=!0,n(a.x+Ee[t.type].w/2,a.y+Ee[t.type].h/2)}planAt(t,e,i,n){const a=n?this.world.building(n):void 0;this.pend={kind:"building",type:t,x:e,y:i,move:n,turn:a?a.facing??0:this.turned??this.facing(t,e,i)}}slidePlan(t){var i;if(((i=this.pend)==null?void 0:i.kind)!=="building")return;const e=this.world.anchorFor(this.pend.type,t.x,t.y);e.x===this.pend.x&&e.y===this.pend.y||(this.pend={...this.pend,x:e.x,y:e.y,turn:this.pend.move||this.turned!==null?this.pend.turn:this.facing(this.pend.type,e.x,e.y)},this.hud.refresh())}canTurn(){var i;const t=this.pend,e=((i=this.sel)==null?void 0:i.kind)==="building"?this.world.building(this.sel.id):void 0;return(t==null?void 0:t.kind)==="building"?this.turnable(t.type,t.move?this.world.building(t.move):void 0):!!e&&e.owner===re&&this.turnable(e.type,e)}turn(){var t;if(this.canTurn()){if(((t=this.pend)==null?void 0:t.kind)==="building")this.pend={...this.pend,turn:this.pend.turn+1},this.pend.move||(this.turned=this.pend.turn%4);else if(this.sel){const e=this.world.building(this.sel.id);e.facing=((e.facing??0)+1)%4}this.hud.refresh()}}undo(){const t=this.world.undoable();if(!t||!this.world.undo())return;const e=this.theme.buildings[t.type].name;this.sel=null,this.audio.sfx("demolish"),this.hud.toast(t.kind==="move"?`The ${e} is back where it was.`:`Took back the ${e}${t.n>1?` (${t.n})`:""}. You got the full price back.`),this.hud.refresh()}isRoadMode(){return this.modeV.kind==="build"&&this.modeV.type==="road"}cancelOrExit(){if(this.pend){this.cancelPending();return}this.setMode({kind:"select"}),this.select(null)}insidePending(t){const e=this.pend;if(!e||e.kind!=="building")return!1;const i=Ee[e.type],n=i.w===1?.6:.25;return t.x>=e.x-n&&t.x<e.x+i.w+n&&t.y>=e.y-n&&t.y<e.y+i.h+n}buildRoad(t,e){const i=this.world,n=i.roadRoute(t,e);if(!n)return this.hud.toast("A road can’t reach there."),this.audio.sfx("error"),0;let a=0;return i.asOneStep("road",t.x,t.y,()=>{var r;for(const o of n.tiles){if(((r=i.buildingAt(o.x,o.y))==null?void 0:r.type)==="road")continue;const l=i.place("road",o.x,o.y);if(l.ok)a++;else{this.hud.toast(on(this.theme,l.code,l.good)),this.audio.sfx("error");break}}}),a&&(this.audio.sfx("build"),this.hud.refresh()),a}pending(){const t=this.pend,e=this.world;if(!t)return null;if(t.kind==="settle"){const a=e.ship(t.ship);return a?{kind:"settle",ok:!0,island:t.island,ship:a.id}:null}if(t.kind==="road"){const a=e.roadRoute(t.from,t.to),r=((a==null?void 0:a.newTiles)??0)*(Ee.road.cost.gold??0);return{kind:"road",ok:!!a&&a.newTiles>0&&e.s.gold>=r,tiles:(a==null?void 0:a.newTiles)??0,cost:{gold:r},reason:a?e.s.gold<r?`Not enough ${this.theme.gold}.`:void 0:"A road can’t reach there."}}const i=t.move?e.building(t.move):void 0;if(t.move&&!i)return null;const n=i?e.canMove(i.id,t.x,t.y):e.canPlace(t.type,t.x,t.y);return{kind:"building",type:t.type,ok:n.ok,move:!!i,cost:i?{}:Ee[t.type].cost,reason:n.ok?void 0:on(this.theme,n.code,n.good),efficiency:e.estimateEfficiency(t.type,t.x,t.y,i),homes:Ee[t.type].serviceRadius?e.homesInReach(t.type,t.x,t.y,i==null?void 0:i.level).length:null,island:e.islandAt(t.x,t.y),warn:To(e,this.theme,t.type,t.x,t.y,t.move)}}confirmPending(){const t=this.pend,e=this.world;if(t){if(t.kind==="settle")this.pend=null,e.settle(t.ship,t.x,t.y)?this.hud.toast(`Setting sail for ${this.hud.islandLabel(t.island)}.`):(this.hud.toast("Your ship can’t land there any more."),this.audio.sfx("error"));else if(t.kind==="road"){if(this.pend=null,this.buildRoad(t.from,t.to),this.fixing){this.setMode({kind:"select"});return}}else if(t.move){const i=e.building(t.move),n=e.move(t.move,t.x,t.y);if(this.audio.sfx(n.ok?"build":"error"),!n.ok){this.hud.toast(on(this.theme,n.code,n.good));return}i&&(i.facing=t.turn%4),this.setMode({kind:"select"});return}else{const i=e.place(t.type,t.x,t.y);if(this.audio.sfx(i.ok?"build":"error"),!i.ok){this.hud.toast(on(this.theme,i.code,i.good));return}if(e.building(i.id).facing=t.turn%4,this.pend=null,t.type==="depot"||this.fixing){const n=this.fixing&&Ee[t.type].kind!=="shipyard"&&!e.isConnected(i.id);this.setMode({kind:"select"}),n&&e.roadToJoin(i.id)&&this.doFix({kind:"road",id:i.id});return}}this.hud.refresh()}}askSettle(t,e,i){const n=this.world.settleSpot(t,e,i);return n?(this.pend={kind:"settle",ship:t,x:n.x+.5,y:n.y+.5,island:n.island},this.hud.refresh(),!0):!1}cancelPending(){if(this.pend=null,this.fixing){this.setMode({kind:"select"});return}this.hud.refresh()}tap(t,e){var c,f,d,u,m;const i=this.world,n=this.modeV,a={x:Math.floor(t.x),y:Math.floor(t.y)};if(n.kind==="build"){if(n.type==="road"){if(!this.touch){this.buildRoad(a,a);return}const p=this.pend;this.pend=(p==null?void 0:p.kind)==="road"?{kind:"road",from:p.from,to:a}:{kind:"road",from:a,to:a},this.hud.refresh();return}const v=i.anchorFor(n.type,t.x,t.y);if(!this.touch&&!this.pend){const p=To(i,this.theme,n.type,v.x,v.y),g=this.turned??this.facing(n.type,v.x,v.y),M=i.place(n.type,v.x,v.y);this.audio.sfx(M.ok?"build":"error"),M.ok&&(i.building(M.id).facing=g),M.ok?p?this.hud.toast(p):n.type==="depot"&&this.setMode({kind:"select"}):this.hud.toast(on(this.theme,M.code,M.good)),this.hud.refresh();return}if(this.insidePending(t)){this.confirmPending();return}this.planAt(n.type,v.x,v.y),this.hud.refresh();return}if(n.kind==="move"){if(this.insidePending(t)){this.confirmPending();return}const v=i.anchorFor(n.type,t.x,t.y),p=((c=this.pend)==null?void 0:c.kind)==="building"?this.pend.turn:void 0;this.planAt(n.type,v.x,v.y,n.id),p!==void 0&&((f=this.pend)==null?void 0:f.kind)==="building"&&(this.pend.turn=p),this.hud.refresh();return}const r=e??(i.isSeen(a.x,a.y)?i.buildingAt(a.x,a.y):void 0);if(n.kind==="demolish"){if(!r||r.owner!==re)return;if(r.type==="depot"){this.hud.toast("The depot cannot be demolished.");return}const v=()=>{i.demolish(r.id)&&this.audio.sfx("demolish")};r.type==="road"?v():this.hud.askDemolish(r,v);return}const o=i.shipAt(t.x,t.y);if(o){const v=((d=this.sel)==null?void 0:d.kind)==="ship"?i.ship(this.sel.id):void 0;if((v==null?void 0:v.owner)===re&&v.type==="warship"&&(o.type==="raider"||o.type==="rivalWarship")&&i.moveShip(v.id,Math.round(o.x),Math.round(o.y))){this.hud.toast(o.type==="raider"&&((u=i.s.raider)==null?void 0:u.status)==="demand"?"Sailing up to them. The fight starts once you refuse to pay.":"Sailing in to fight."),this.hud.refresh();return}this.select({kind:"ship",id:o.id});return}const l=((m=this.sel)==null?void 0:m.kind)==="ship"?i.ship(this.sel.id):void 0;if(l&&i.battleOf(l)){this.hud.toast("Its soldiers are fighting ashore. Retreat first to sail away.");return}if(l&&l.owner===re){this.pend=null;const v=(p,g,M)=>i.moveShip(l.id,p,g)?(this.hud.toast(M),this.hud.refresh(),!0):!1;if((r==null?void 0:r.type)==="depot"&&r.owner===re){if(v(r.x,r.y,`Sailing to ${this.hud.islandLabel(i.islandOf(r))}.`))return}else if(!r||r.type==="road"){if(this.askSettle(l.id,t.x,t.y))return;const p=i.isSeen(a.x,a.y)?i.islandAt(a.x,a.y):-1,g=p>=0&&!i.colony(p)&&!i.rivalOn(p);if(v(t.x,t.y,g&&l.type!=="trader"?`Sailing there. Only a ${this.theme.ships.trader.name} can settle a new island.`:"Sailing there."))return;if(i.isSea(a.x,a.y)){this.hud.toast("Your ship can’t find a way there.");return}}}if(!r&&!this.sel){const v=Cr(i),p=(M,T)=>!!M&&Math.hypot(M.x+.5-t.x,M.y+.5-t.y)<T,g=p(v.mystery,1.6)?"Something is glowing under the water. Sail a ship there to find out what.":p(v.captain.hideout,1.8)?`The raiders’ hideout. Sail a ${this.theme.ships.warship.name} with soldiers next to it and attack.`:v.treasure&&v.treasure.clue>=3&&p(v.treasure,1.4)?"The treasure is buried here. Send any ship close by.":v.finds.some(M=>!M.done&&i.isSeen(M.x,M.y)&&p(M,1.5))?"There is something here. Sail any ship close to this shore to look.":"";if(g){this.hud.toast(g);return}}const h=!r&&!this.sel&&i.isSea(a.x,a.y)?this.nameAt(t):-1;if(h>=0){this.hud.askRename(h);return}this.select(r&&r.type!=="road"?{kind:"building",id:r.id}:null)}}let io=0,wr=0,tc=0,br=0,Ns=0,kl=0;function Bl(s,t,e=0){io=wr=0,br=s,Ns=t,tc=e}const zl=()=>{wr++,Ns&&hh(kl=Math.max(kl,Math.min(.99,br+(Ns-br)*(wr/Math.max(io,tc)))))};function Z3(s){return io++,s.then(zl,zl),s}function J3(){Ns=0,hh(1)}const Q3={v:7957,i:34221,box:1.5},j3={v:7503,i:40086,box:1.5},t4={v:3473,i:16803,box:1.5},e4={v:4056,i:18483,box:1.5},i4={fountain:Q3,garden:j3,lantern:t4,statue:e4},n4=""+new URL("decor-DORLDSMt.bin",import.meta.url).href,s4=""+new URL("kinds-coast-D2KnszJZ.bin",import.meta.url).href,a4={file:"coast_barracks_l1.c5dbf710",w:512,h:640,v:420,high:.75,small:[[-.398,.002,-.688,2,262,68,90,.5,.9009,.4972],[.062,.004,-.636,74,262,71,90,.5,.8969,.4972],[.203,0,.242,2,457,48,34,.5,.8082,.1878],[-.068,0,.619,2,415,59,38,.5,.9737,.2099],[-.488,0,.543,369,262,62,64,.5,.9844,.3536],[.367,0,.43,2,594,22,25,.5,.92,.1381],[.279,.003,-.451,482,561,20,28,.5,.8871,.1547],[.209,0,-.299,28,594,23,25,.5,.8592,.1381],[-.144,.001,-.294,162,356,42,52,.5,.8885,.2873],[.601,.003,.466,452,356,53,40,.5,.822,.221]]},r4={file:"coast_barracks_l2.6681144e",w:640,h:736,v:948,high:.914,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,65,473,48,34,.5,.8082,.1878],[-.068,0,.619,2,473,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,163,623,22,25,.5,.92,.1381],[.279,.003,-.451,108,623,20,28,.5,.8871,.1547],[.209,0,-.299,189,623,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,132,623,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.344,.855,-.063,337,333,38,46,.1053,.9783,.2541]]},o4={file:"coast_barracks_l3.0d8900c3",w:640,h:736,v:1062,high:1.097,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,2,471,48,34,.5,.8082,.1878],[-.068,0,.619,489,428,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,189,617,22,25,.5,.92,.1381],[.279,.003,-.451,559,581,20,28,.5,.8871,.1547],[.209,0,-.299,215,617,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,158,617,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.648,1.104,-.07,583,581,35,28,.1143,.9643,.1547]]},l4={file:"coast_bathhouse_l1.9908c04f",w:512,h:640,v:654,high:.804,small:[[-.023,.002,-.548,220,332,34,42,.5,.8848,.232],[-.162,.001,-.577,217,547,25,29,.5,.8703,.1602],[-.003,.003,-.404,246,547,20,23,.5,.8626,.1271],[.416,.001,-.53,434,506,49,34,.5,.8047,.1878]]},h4={file:"coast_bathhouse_l2.3d5aab55",w:576,h:672,v:756,high:1.029,small:[[-.159,.002,-.669,304,2,52,81,.5,.9136,.4475],[-.116,.002,-.454,73,597,18,23,.5,.873,.1271],[.377,.004,-.306,366,262,46,50,.5,.8744,.2762],[.641,.001,-.336,223,556,16,24,.5,.8883,.1326],[.767,.004,-.228,416,262,46,50,.5,.8744,.2762],[.588,.001,.095,526,597,25,19,.5,.8021,.105],[.81,0,.252,198,624,16,18,.5,.8511,.0994],[.506,.294,.779,481,597,41,20,.5,.716,.1105],[-.317,0,-.816,95,597,18,21,.5,.861,.116],[.91,.37,-.402,199,556,20,35,.5,.9429,.1933]]},c4={file:"coast_bathhouse_l3.daf6603c",w:640,h:672,v:864,high:1.033,small:[[-.822,0,-.596,132,580,23,26,.5,.8646,.1436],[-.803,.003,-.486,294,610,20,19,.5,.8337,.105],[-.807,.004,-.162,416,468,30,36,.5,.8789,.1989],[-.808,.002,.402,59,468,34,37,.5,.8692,.2044],[-.834,.004,.623,11,468,30,38,.5,.8853,.2099],[.05,.055,-.421,159,580,17,23,.5,.8783,.1271],[.098,.001,-.348,318,610,16,19,.5,.8589,.105],[.188,.002,-.306,568,580,18,21,.5,.861,.116],[.376,.003,.866,97,468,28,37,.5,.8886,.2044],[.508,.001,.859,575,468,24,35,.5,.896,.1933],[.675,.002,.837,82,510,27,31,.5,.871,.1713],[.025,.003,.842,180,580,20,23,.5,.8626,.1271],[.12,.003,.86,590,580,19,21,.5,.8552,.116],[-.55,.001,.863,449,262,42,52,.5,.8885,.2873],[-.226,0,.875,188,362,40,51,.5,.891,.2817],[.672,1.091,-.672,271,547,61,28,.0656,.9643,.1547]]},d4={file:"coast_clinic_l1.919e74f3",w:576,h:672,v:285,high:.887,small:[[-.818,0,-.201,80,568,23,23,.5,.847,.1271],[-.827,.002,-.102,174,568,18,17,.5,.8282,.0939],[-.684,.004,.29,491,512,29,39,.5,.8913,.2154],[.112,0,.002,57,568,19,24,.5,.8733,.1326],[.208,.003,.839,129,568,20,21,.5,.8495,.116],[.563,.002,.851,107,568,18,23,.5,.873,.1271],[-.586,.07,-.098,153,568,17,21,.5,.8667,.116],[-.649,.069,-.097,196,568,15,15,.5,.8293,.0829],[-.086,.069,-.023,354,512,42,40,.5,.855,.221],[-.035,.073,.578,298,450,71,55,.5,.8313,.3038],[.719,.804,-.438,2,568,51,31,.0784,.9677,.1713]]},f4={file:"coast_clinic_l2.451b36d0",w:640,h:736,v:537,high:1.161,small:[[-.826,0,-.193,249,617,23,23,.5,.847,.1271],[-.835,.002,-.095,223,649,18,17,.5,.8282,.0939],[-.688,0,.293,445,568,29,39,.5,.8913,.2154],[.104,0,.009,226,617,19,24,.5,.8733,.1326],[.201,.003,.846,178,649,20,21,.5,.8495,.116],[.556,.002,.859,276,617,18,23,.5,.873,.1271],[-.593,.07,-.09,202,649,17,21,.5,.8667,.116],[-.657,.069,-.089,245,649,15,15,.5,.8293,.0829],[-.094,.069,-.016,308,568,42,40,.5,.855,.221],[-.042,.073,.585,487,450,71,55,.5,.8313,.3038],[-.91,.001,-.387,50,568,58,42,.5,.8162,.232],[.711,.804,-.43,478,568,51,31,.0784,.9677,.1713]]},u4={file:"coast_clinic_l3.aa185f3d",w:640,h:768,v:801,high:1.161,small:[[-.811,0,-.209,527,617,23,23,.5,.847,.1271],[-.819,.002,-.11,574,658,18,17,.5,.8282,.0939],[-.672,0,.277,596,568,29,39,.5,.8913,.2154],[.119,0,-.006,504,617,19,24,.5,.8733,.1326],[.216,.003,.831,410,658,20,21,.5,.8495,.116],[.571,.002,.843,554,617,18,23,.5,.873,.1271],[-.078,.069,-.031,458,568,42,40,.5,.855,.221],[.063,0,.48,487,450,71,55,.5,.8313,.3038],[-.894,.001,-.403,137,568,58,42,.5,.8162,.232],[.727,.804,-.445,149,617,51,30,.0784,.9667,.1657]]},p4={file:"coast_depot_l2.929c0e25",w:640,h:640,v:534,high:1.107,small:[[-.483,.003,.116,312,511,28,31,.5,.8671,.1713],[-.306,.001,.138,124,463,41,42,.5,.8648,.232],[-.055,.004,.122,384,511,21,29,.5,.8869,.1602],[.059,.002,.144,154,511,26,32,.5,.8788,.1768],[.217,.004,.143,120,511,30,33,.5,.8679,.1823],[.437,.115,.141,12,549,18,22,.5,.8673,.1215],[.535,.113,.161,489,511,16,24,.5,.8883,.1326],[.428,.114,.337,509,511,24,24,.5,.8483,.1326],[.538,.115,.556,2,511,34,34,.5,.8576,.1878],[.689,.115,.534,398,463,27,40,.5,.9,.221],[.698,.116,.794,40,511,36,34,.5,.8506,.1878],[.463,.117,.826,184,511,44,32,.5,.8113,.1768],[-.381,.115,.623,537,511,26,24,.5,.8383,.1326],[-.148,.115,.636,334,2,67,103,.5,.9146,.569],[-.102,1.104,-.383,65,408,49,47,.0816,.9787,.2596]]},m4={file:"coast_depot_l3.c3b9e3fa",w:640,h:736,v:903,high:1.462,small:[[.784,.129,.732,262,2,82,117,.5,.9094,.6463],[-.696,.004,-.753,42,640,21,24,.5,.8633,.1326],[-.517,.001,-.792,67,640,17,24,.5,.8833,.1326],[-.733,.004,-.619,82,604,22,27,.5,.8741,.1492],[-.767,.003,-.058,154,640,19,22,.5,.8618,.1215],[-.682,.004,.104,88,640,22,24,.5,.8583,.1326],[-.559,.004,.149,110,553,29,42,.5,.899,.232],[-.549,.004,.268,142,604,22,26,.5,.8692,.1436],[-.498,.001,.369,168,604,25,26,.5,.8554,.1436],[-.158,0,.182,537,553,54,34,.5,.7871,.1878],[-.238,.129,.863,2,604,50,32,.5,.7888,.1768],[.392,.129,.901,263,553,49,40,.5,.834,.221],[.713,.133,.315,197,604,29,25,.5,.8304,.1381],[.703,.133,.508,108,604,30,27,.5,.8385,.1492],[.309,.133,.566,56,604,22,29,.5,.8828,.1602],[.199,1.422,-.441,316,553,39,39,.1026,.9744,.2154]]},g4={file:"coast_farm_l2.96a7da2f",w:640,h:736,v:732,high:1.21,small:[[-.539,.004,.199,82,578,39,40,.5,.864,.221],[-.722,.002,.191,193,624,34,28,.5,.8271,.1547],[.101,.004,.184,330,578,29,33,.5,.8715,.1823],[-.133,.003,.684,289,578,37,34,.5,.8471,.1878],[-.643,0,.701,396,517,71,44,.5,.9773,.2431],[.018,.002,.649,529,360,85,74,.5,.8519,.4088],[-.11,.002,.489,471,517,27,44,.5,.9091,.2431],[-.699,1.014,-.418,502,517,48,43,.9167,.9767,.2375]]},_4={file:"coast_farm_l3.79385731",w:640,h:768,v:870,high:1.238,small:[[-.539,.004,.199,196,542,39,40,.5,.864,.221],[-.758,0,.227,38,626,36,28,.5,.9643,.1547],[.093,.004,.192,391,542,29,34,.5,.8753,.1878],[-.129,0,.68,212,589,37,33,.5,.8424,.1823],[.011,.002,.657,189,461,85,74,.5,.8519,.4088],[-.103,.002,.481,602,461,27,44,.5,.9091,.2431],[.637,.982,-.41,2,542,46,43,.087,.9767,.2375]]},v4={file:"coast_fibreFarm_l2.c4482a58",w:576,h:704,v:522,high:1.171,small:[[-.84,.004,-.757,439,506,29,46,.5,.9078,.2541],[-.803,.003,-.611,499,559,28,32,.5,.8712,.1768],[-.793,.001,-.192,143,600,24,30,.5,.8787,.1657],[-.779,.001,-.085,109,635,17,20,.5,.86,.1105],[-.673,.003,.005,419,600,19,21,.5,.8552,.116],[-.874,.002,.601,443,439,60,52,.5,.8469,.2873],[-.59,.003,.618,45,559,37,36,.5,.8556,.1989],[-.848,.003,.86,528,506,37,39,.5,.8667,.2154],[-.166,.004,.01,365,600,22,24,.5,.8583,.1326],[-.14,.001,.429,391,600,24,23,.5,.8417,.1271],[.549,.001,.447,278,600,25,29,.5,.8703,.1602],[.059,.001,.863,307,600,24,28,.5,.87,.1547],[.204,.002,.866,335,600,26,28,.5,.8614,.1547],[.574,.004,.859,2,559,39,37,.5,.853,.2044],[.819,.003,.872,442,600,19,21,.5,.8552,.116],[-.554,.002,.015,86,559,18,36,.5,.9189,.1989],[-.511,.002,.901,472,506,52,42,.5,.8333,.232],[.058,.003,.22,242,506,69,49,.5,.8155,.2707],[.059,.001,.66,315,506,74,48,.5,.7992,.2652],[.54,.001,.64,393,506,42,47,.5,.8766,.2596]]},x4={file:"coast_fibreFarm_l3.56c067c5",w:640,h:704,v:732,high:1.253,small:[[-.802,.002,-.764,69,350,51,62,.5,.889,.3425],[-.849,.001,-.592,558,524,33,31,.5,.8477,.1713],[-.858,.004,-.4,595,524,30,31,.5,.8594,.1713],[-.836,0,-.203,484,524,32,33,.5,.8606,.1823],[-.656,0,-.508,440,524,40,34,.5,.8365,.1878],[-.616,.002,-.36,379,599,18,22,.5,.8673,.1215],[-.565,.004,-.107,322,599,22,23,.5,.8522,.1271],[-.418,0,-.051,319,420,48,44,.5,.8518,.2431],[-.205,0,-.057,401,599,23,22,.5,.84,.1215],[.148,.003,-.034,570,626,19,19,.5,.84,.105],[.156,.003,.192,329,565,37,25,.5,.792,.1381],[.147,.001,.592,247,524,49,36,.5,.8156,.1989],[.366,.002,.856,348,599,27,23,.5,.8261,.1271],[.527,.004,.875,352,524,39,35,.5,.8446,.1933],[.719,.002,.898,370,565,26,25,.5,.8448,.1381],[-.859,.002,.32,520,524,34,32,.5,.8488,.1768],[-.607,.002,.4,264,420,51,45,.5,.8471,.2486],[-.908,.001,.568,395,524,41,35,.5,.8377,.1933],[-.854,.004,.823,422,420,46,43,.5,.854,.2375],[-.653,.004,.852,371,420,47,44,.5,.8545,.2431],[-.465,.004,.743,2,350,63,66,.5,.8739,.3646],[-.258,0,.875,400,565,32,25,.5,.816,.1381],[.359,1.199,-.5,300,524,48,36,.0833,.9722,.1989]]},M4={file:"coast_fireStation_l1.0e86e874",w:576,h:608,v:486,high:1.533,small:[[.031,.714,-.313,350,432,56,46,.5,.9783,.2541],[-.582,.001,-.45,262,2,66,154,.5,.9436,.8507],[-.699,.004,.242,234,262,97,80,.5,.845,.4419],[-.603,.001,.56,477,432,33,41,.5,.8849,.2265],[-.436,0,-.311,179,500,33,40,.5,.975,.221],[-.426,.005,.703,464,500,31,34,.5,.8682,.1878],[-.225,.003,.718,424,500,36,35,.5,.8549,.1933],[.44,.002,.79,282,353,85,75,.5,.8539,.4143],[-.09,1.518,-.105,410,432,63,46,.0635,.9783,.2541]]},y4={file:"coast_fireStation_l2.b46d3bce",w:576,h:672,v:648,high:1.765,small:[[-.666,.005,-.318,262,2,56,184,.5,.9593,1.0165],[-.297,.005,.066,281,262,31,87,.5,.9485,.4806],[-.604,.003,-.146,340,262,36,84,.5,.9395,.464],[-.25,.004,.129,160,563,21,26,.5,.8738,.1436],[-.349,.001,.376,434,507,25,29,.5,.8703,.1602],[-.161,.079,.329,168,594,19,21,.5,.8552,.116],[-.325,.003,.493,191,594,19,21,.5,.8552,.116],[.485,.001,.507,137,440,66,60,.5,.8553,.3315],[.871,.004,.281,207,440,39,59,.5,.9078,.3259],[.499,.002,.833,56,359,85,74,.5,.8519,.4088],[.291,.542,-.209,551,563,19,23,.5,.9565,.1271],[.375,.542,-.188,318,507,22,34,.5,.9706,.1878],[.5,.542,-.156,408,507,22,31,.5,.9677,.1713],[.098,1.678,-.34,463,507,50,29,.08,.9655,.1602]]},S4={file:"coast_fireStation_l3.95d96c3f",w:640,h:672,v:900,high:1.607,small:[[-.844,.004,.176,2,451,47,43,.5,.8512,.2375],[-.881,.005,.561,540,397,56,44,.5,.83,.2431],[-.881,0,-.608,484,574,15,19,.5,.8653,.105],[-.894,.001,-.356,486,397,50,46,.5,.853,.2541],[.243,.001,.843,134,599,16,18,.5,.8511,.0994],[.326,0,.849,277,599,15,17,.5,.8494,.0939],[.539,.004,.856,315,599,13,16,.5,.855,.0884],[.642,.004,.85,332,599,14,15,.5,.8373,.0829],[-.345,.001,.865,441,536,41,27,.5,.7896,.1492],[-.48,0,-.105,438,574,20,20,.5,.95,.1105],[-.477,0,.023,462,574,18,20,.5,.95,.1105],[-.479,0,.146,290,574,19,21,.5,.9524,.116],[-.48,0,.27,313,574,20,21,.5,.9524,.116],[-.479,0,.381,154,599,19,18,.5,.9444,.0994],[-.169,.002,.29,20,536,59,34,.5,.7694,.1878],[.134,.004,-.049,486,536,30,26,.5,.8323,.1436],[.361,0,-.115,296,599,15,17,.5,.8494,.0939],[.414,.395,-.352,267,536,50,32,.5,.9688,.1768],[-.686,.395,-.592,529,536,21,23,.5,.9565,.1271],[-.563,.395,-.578,554,536,18,23,.5,.9565,.1271],[.541,.395,-.1,53,451,41,42,.5,.9286,.232],[.59,.395,.184,397,451,42,35,.5,.9143,.1933],[.203,.395,-.328,337,574,16,21,.5,.9524,.116],[-.529,.395,-.217,357,574,17,21,.5,.9524,.116],[-.211,1.601,-.414,98,451,49,42,.0816,.9762,.232]]},w4={file:"coast_fishery_l2.65549b09",w:576,h:640,v:594,high:.947,small:[[-.42,.001,-.381,182,403,49,51,.5,.8698,.2817],[-.854,.004,.01,222,459,46,48,.5,.8692,.2652],[-.735,.004,-.637,262,2,97,102,.5,.8784,.5635],[-.881,.004,-.377,432,511,38,29,.5,.8166,.1602],[-.293,.004,-.195,526,459,21,41,.5,.92,.2265],[.248,0,-.041,235,403,23,50,.5,.9296,.2762],[-.175,.003,-.028,514,511,36,28,.5,.8186,.1547],[-.303,.004,-.08,293,555,22,20,.5,.83,.1105],[.46,.003,.466,240,555,19,21,.5,.8552,.116],[.665,.002,.812,2,403,68,52,.5,.8285,.2873],[-.816,.001,.425,376,262,58,61,.5,.8734,.337],[-.865,.004,.623,2,511,64,40,.5,.789,.221],[-.733,.004,.772,72,555,22,24,.5,.8583,.1326],[-.859,.002,.804,263,555,26,21,.5,.8152,.116],[-.183,0,.746,438,341,90,54,.5,.7859,.2983],[.656,.906,-.531,474,511,36,29,.1111,.9655,.1602]]},b4={file:"coast_fishery_l3.b9c8f7f1",w:576,h:672,v:726,high:1.228,small:[[.785,.657,-.34,129,348,58,67,.5,.9104,.3701],[-.829,.002,-.714,492,262,51,75,.5,.9083,.4143],[-.539,.004,-.722,78,348,47,69,.5,.9072,.3812],[-.364,.002,-.686,2,423,35,55,.5,.9098,.3038],[-.756,.004,-.158,408,262,80,76,.5,.8637,.4198],[-.748,.004,.178,2,348,72,71,.5,.8676,.3922],[-.827,.002,.398,388,423,60,44,.5,.8191,.2431],[-.861,.001,.552,297,566,17,21,.5,.8667,.116],[-.799,.003,.768,452,423,62,44,.5,.8136,.2431],[-.522,.004,.78,191,348,80,65,.5,.8406,.3591],[-.099,.001,-.045,476,529,25,25,.5,.8496,.1381],[.06,.003,-.076,318,566,20,21,.5,.8495,.116],[-.079,.004,-.214,538,482,29,34,.5,.8753,.1878],[-.13,.001,-.358,140,423,17,50,.5,.944,.2762],[-.231,.003,-.663,182,566,19,24,.5,.8733,.1326],[.371,.001,-.059,269,566,24,23,.5,.8417,.1271],[.502,.001,-.022,228,529,33,31,.5,.8477,.1713],[.368,.002,.374,390,529,34,28,.5,.8271,.1547],[.545,.001,.396,345,529,41,30,.5,.8107,.1657],[.829,.003,.366,428,529,44,26,.5,.7677,.1436],[.841,.081,.8,275,348,38,62,.5,.9142,.3425],[.527,1.193,-.535,436,566,43,19,.093,.9474,.105]]},E4={file:"coast_grandTemple_l1.c96c1006",w:832,h:960,v:840,high:1.792,small:[[-.044,.002,-.632,558,2,27,150,.5,.9733,.8286],[.028,.002,.722,528,2,26,152,.5,.9745,.8397],[-.194,.003,-.236,94,844,28,29,.5,.8579,.1602],[-.185,.002,.274,126,844,27,29,.5,.8621,.1602],[-.403,.002,-1.116,9,844,27,30,.5,.8667,.1657],[-.253,.003,-1.107,714,801,28,35,.5,.8823,.1933],[-.528,.002,-.85,458,617,93,50,.5,.7616,.2762],[-.504,0,.902,637,617,48,48,.5,.9792,.2652]]},T4={file:"coast_grandTemple_l2.33055dd4",w:896,h:1056,v:834,high:1.968,small:[[-.379,.001,-.543,583,390,24,93,.5,.9609,.5138],[-.397,.003,.389,551,390,28,95,.5,.9566,.5248],[-.079,.129,-.46,546,879,32,41,.5,.8878,.2265],[.067,0,.215,618,879,32,39,.5,.8821,.2154],[.448,.001,.517,642,929,25,26,.5,.8554,.1436],[-1.031,0,.625,582,879,32,40,.5,.975,.221],[-1.006,0,.838,654,879,33,38,.5,.9737,.2099],[-.875,0,1.031,468,929,32,30,.5,.9667,.1657],[-.645,0,1.09,245,657,42,57,.5,.9825,.3149],[-.369,0,1.131,822,513,41,62,.5,.9839,.3425],[.379,1.276,-.465,671,929,54,24,.9259,.9583,.1326]]},A4={file:"coast_grandTemple_l3.457b087d",w:896,h:1120,v:1626,high:1.946,small:[[-1.292,.019,-.462,539,482,17,72,.5,.9611,.3977],[-1.291,.046,.295,132,482,17,73,.5,.9616,.4033],[.154,.004,-.529,634,853,14,42,.5,.9419,.232],[.074,.004,.266,671,853,13,41,.5,.9434,.2265],[-.392,0,.287,652,853,15,42,.5,.939,.232],[.411,.003,-1.021,188,1015,20,28,.5,.8871,.1547],[.468,.003,-.917,212,1015,19,27,.5,.8874,.1492],[.382,.004,.356,379,1015,21,26,.5,.8738,.1436],[.485,.218,-.524,440,1015,24,24,.5,.8483,.1326],[.533,.217,.322,666,1015,23,23,.5,.847,.1271],[.316,.004,-.523,424,853,29,45,.5,.9058,.2486],[.004,0,-.906,487,853,37,44,.5,.8818,.2431],[-.237,.004,-.951,120,946,22,32,.5,.8938,.1768],[.408,.004,.147,768,853,30,39,.5,.8882,.2154],[-.313,0,.656,152,853,38,49,.5,.9796,.2707],[0,0,.656,528,853,36,43,.5,.9767,.2375],[.977,1.952,-.195,654,906,60,34,.0667,.9706,.1878]]},R4={file:"coast_herbGarden_l1.6a4d8c3e",w:512,h:608,v:474,high:1.148,small:[[.258,.415,.258,135,446,22,47,.5,.9787,.2596],[.254,.491,.41,187,446,16,45,.5,.9778,.2486],[.414,.357,.852,161,446,22,46,.5,.9783,.2541],[.547,.319,.859,111,446,20,50,.5,.98,.2762],[.688,.344,.859,207,446,16,44,.5,.9773,.2431],[-.788,.002,-.329,418,446,26,32,.5,.8788,.1768],[-.382,.003,.077,57,535,28,30,.5,.8627,.1657],[-.093,.001,.195,33,446,74,79,.5,.878,.4364],[-.15,.002,.857,366,262,101,89,.5,.8553,.4917],[-.468,.003,.71,346,446,36,36,.5,.8589,.1989],[-.456,.003,.878,386,446,28,35,.5,.8823,.1933],[-.178,.003,.889,298,535,28,20,.5,.794,.1105],[.392,.004,.194,260,446,38,39,.5,.8636,.2154],[.629,0,.215,302,446,40,39,.5,.8574,.2154],[.38,.002,.87,2,535,26,31,.5,.8748,.1713],[.515,.004,.879,273,535,21,28,.5,.8829,.1547],[.609,.004,.707,32,535,21,31,.5,.8942,.1713],[.644,.004,.852,227,446,29,40,.5,.894,.221],[-.246,1.155,-.496,448,446,59,32,.0678,.9688,.1768]]},C4={file:"coast_herbGarden_l2.ead28512",w:576,h:640,v:327,high:1.089,small:[[-.762,.005,-.664,486,2,81,105,.5,.9002,.58],[-.924,.004,-.154,181,368,72,73,.5,.8712,.4033],[-.421,.001,-.383,342,518,42,35,.5,.8343,.1933],[-.374,.002,-.196,207,569,18,21,.5,.861,.116],[-.227,.004,-.003,480,518,29,28,.5,.8486,.1547],[-.06,.002,-.007,513,518,27,28,.5,.8571,.1547],[.096,0,-.006,544,518,23,28,.5,.8743,.1547],[.107,0,.412,2,569,23,27,.5,.8696,.1492],[.12,.003,.517,77,569,19,23,.5,.8678,.1271],[.273,.004,.559,29,569,21,25,.5,.8688,.1381],[.386,.004,.563,100,569,21,23,.5,.8574,.1271],[.237,.003,.79,229,569,19,21,.5,.8552,.116],[.323,.003,.86,252,569,19,21,.5,.8552,.116],[.506,.001,.873,286,456,49,55,.5,.8793,.3038],[-.841,.003,.587,2,368,95,84,.5,.8552,.464],[-.847,.003,.878,440,518,36,31,.5,.8361,.1713],[-.631,0,.791,54,569,19,24,.5,.9583,.1326],[.715,1.04,-.348,388,518,48,34,.0833,.9706,.1878]]},P4={file:"coast_herbGarden_l3.1703b715",w:704,h:800,v:1260,high:1.426,small:[[-.332,0,.652,2,418,64,59,.5,.9831,.3259],[-.325,.003,.102,536,481,53,34,.5,.7906,.1878],[-.623,0,.393,477,528,53,30,.5,.9667,.1657],[-.414,.079,-.226,47,683,14,21,.5,.8838,.116],[-.543,.004,-.132,474,709,21,16,.5,.795,.0884],[-.472,.002,.003,619,683,18,18,.5,.8378,.0994],[.381,.004,.088,606,654,30,24,.5,.8183,.1326],[.211,.035,.097,65,683,17,21,.5,.8667,.116],[.794,.003,.346,506,654,20,25,.5,.8736,.1381],[.314,.198,.862,418,528,27,31,.5,.871,.1713],[.661,0,.667,449,528,24,31,.5,.8826,.1713],[.619,.194,.849,441,563,24,27,.5,.8652,.1492],[.176,.001,.949,530,654,16,25,.5,.8928,.1381],[.27,.002,.948,86,683,18,21,.5,.861,.116],[-.398,.002,.937,641,683,18,18,.5,.8378,.0994],[-.312,.001,.945,2,683,16,22,.5,.8782,.1215],[-.784,.002,-.138,108,683,18,21,.5,.861,.116],[-.883,.196,-.656,666,654,20,23,.5,.8626,.1271],[-.903,.198,-.5,22,683,21,22,.5,.8509,.1215],[-.891,.196,-.39,535,683,16,20,.5,.866,.1105],[-.879,.196,-.281,499,709,23,16,.5,.78,.0884],[-.547,.004,-.464,130,683,21,21,.5,.8438,.116],[-.572,.004,-.256,640,654,22,24,.5,.8583,.1326],[.631,.005,.213,322,418,56,58,.5,.871,.3204],[.496,1.263,-.488,389,563,48,29,.0833,.9655,.1602]]},L4={file:"coast_house_t3.99bdfb5f",w:704,h:832,v:858,high:1.6,small:[[-.982,.287,-.475,187,741,23,23,.5,.847,.1271],[-.54,.002,-.753,182,569,27,39,.5,.8974,.2154],[.268,.352,.962,270,741,25,22,.5,.8291,.1215],[.46,.288,.919,2,741,25,29,.5,.8703,.1602],[.526,.287,.986,299,741,23,21,.5,.8324,.116]]},D4={file:"coast_house_t4.78262274",w:640,h:704,v:465,high:1.238,small:[[-.606,0,-.758,108,604,33,31,.5,.8477,.1713],[-.596,0,-.541,49,639,23,21,.5,.8324,.116],[.055,.002,-.079,424,566,26,33,.5,.8824,.1823],[.091,.002,.019,76,639,18,18,.5,.8378,.0994],[-.556,0,.415,413,604,26,25,.5,.8448,.1381],[-.338,0,.588,223,510,50,48,.5,.8592,.2652],[.03,0,.68,410,377,72,69,.5,.8638,.3812],[.449,1.18,.637,277,510,44,46,.0909,.9783,.2541]]},I4={file:"coast_house_t5.910a353d",w:704,h:832,v:870,high:1.582,small:[[-.849,.262,-.464,575,712,22,21,.5,.8381,.116],[-.848,.262,-.359,601,712,17,21,.5,.8667,.116],[.072,.003,-.033,504,712,20,27,.5,.883,.1492],[-.006,.004,-.064,366,750,14,14,.5,.8257,.0773],[.247,.07,-.094,211,750,17,20,.5,.86,.1105],[.078,0,.465,528,712,21,26,.5,.8738,.1436],[.126,.002,.694,553,712,18,23,.5,.873,.1271],[.5,1.588,-.5,551,554,64,45,.0625,.9778,.2486]]},U4={file:"coast_inn_l1.06f4b465",w:576,h:704,v:276,high:1.324,small:[[-.788,.002,-.704,335,594,26,29,.5,.8662,.1602],[-.498,.053,-.588,244,594,52,42,.5,.8333,.232],[-.408,0,-.369,110,594,73,48,.5,.8017,.2652],[-.581,.059,.437,187,594,53,44,.5,.8382,.2431],[-.053,.004,.827,440,502,54,60,.5,.8793,.3315],[.262,.005,.797,300,594,31,30,.5,.8507,.1657],[.471,.005,.818,498,502,56,60,.5,.8753,.3315]]},N4={file:"coast_inn_l2.6001af74",w:640,h:800,v:648,high:1.542,small:[[-.781,.002,-.712,505,666,26,29,.5,.8662,.1602],[-.49,.053,-.596,454,615,52,42,.5,.8333,.232],[-.4,0,-.377,513,560,73,48,.5,.8017,.2652],[-.573,.059,.429,397,615,53,44,.5,.8382,.2431],[-.045,.004,.819,226,470,54,60,.5,.8793,.3315],[.269,.005,.789,470,666,31,30,.5,.8507,.1657],[.478,.005,.811,284,470,56,60,.5,.8753,.3315]]},F4={file:"coast_inn_l3.e6583b07",w:704,h:800,v:828,high:1.765,small:[[-.781,.002,-.712,344,696,26,29,.5,.8662,.1602],[-.49,.053,-.596,170,649,52,42,.5,.8333,.232],[-.4,0,-.377,549,544,73,48,.5,.8017,.2652],[-.573,.059,.429,156,599,53,44,.5,.8382,.2431],[-.045,.004,.819,216,475,54,60,.5,.8793,.3315],[.269,.005,.789,309,696,31,30,.5,.8507,.1657],[.478,.005,.811,274,475,56,60,.5,.8753,.3315],[.145,1.754,-.137,374,696,56,29,.0714,.9655,.1602]]},O4={file:"coast_landmark_l0.9cb31889",w:960,h:1152,v:348,high:.217,small:[]},k4={file:"coast_landmark_l1.79ffe5f4",w:960,h:1120,v:228,high:.344,small:[]},B4={file:"coast_landmark_l2.7e593774",w:1024,h:1152,v:1332,high:.765,small:[]},z4={file:"coast_landmark_l3.996d6218",w:1088,h:1248,v:1410,high:1.084,small:[]},G4={file:"coast_landmark_l4.6e122e50",w:1152,h:1280,v:2064,high:1.684,small:[]},H4={file:"coast_landmark_l5.544e6aaf",w:1152,h:1312,v:2268,high:1.684,small:[[.5,1.659,0,1042,1018,54,64,.07407407407407407,1,.3536],[-1.08,1.129,-1.22,2,1097,54,64,.07407407407407407,1,.3536],[1.2,1.129,1.2,60,1097,54,64,.07407407407407407,1,.3536],[-1.14,1.129,1.16,118,1097,54,64,.07407407407407407,1,.3536]]},V4={file:"coast_market_l2.8dab18f1",w:768,h:960,v:1902,high:.651,small:[[.479,.002,-.889,687,510,59,39,.5,.799,.2154],[1.108,.001,-1.166,576,455,49,45,.5,.8524,.2486],[1.248,0,-1.104,359,820,23,24,.5,.8533,.1326],[1.085,.003,-1.05,217,848,19,21,.5,.8552,.116],[1.095,.002,-.946,240,848,18,21,.5,.861,.116],[.773,.004,-.91,416,820,21,23,.5,.8574,.1271],[.915,.002,-.485,170,557,60,37,.5,.7849,.2044],[.123,.001,-.869,611,557,49,36,.5,.8156,.1989],[-.195,.005,-.832,262,848,31,21,.5,.7867,.116],[-.459,.004,-.892,2,557,54,38,.5,.8095,.2099],[-.746,0,-1.281,158,705,37,27,.5,.8074,.1492],[-1.278,.194,-1.038,448,705,27,25,.5,.84,.1381],[-.92,0,-1.259,210,873,16,17,.5,.8424,.0939],[-1.386,.001,-.285,479,705,24,25,.5,.8544,.1381],[-1.369,.001,-.174,297,848,17,21,.5,.8667,.116],[-1.373,.004,.475,318,848,22,21,.5,.8381,.116],[.834,.004,-.256,703,848,22,20,.5,.83,.1105],[.823,.001,-.124,344,848,25,21,.5,.821,.116],[.927,.002,-.13,386,820,26,24,.5,.8383,.1326],[.87,.002,.142,373,848,35,21,.5,.7638,.116],[.812,.003,.317,729,848,19,20,.5,.848,.1105],[.902,0,.496,60,557,52,38,.5,.8158,.2099],[1.262,0,.785,711,599,40,31,.5,.8206,.1713],[1.031,.196,1.27,436,672,39,28,.5,.8057,.1547],[-.789,0,.898,597,820,22,22,.5,.9545,.1215],[-.764,0,1.018,230,873,25,17,.5,.9412,.0939],[-1.057,0,.912,412,848,23,21,.5,.9524,.116],[-.99,0,1.025,259,873,19,17,.5,.9412,.0939],[-.008,.651,.008,507,705,42,25,.0952,.96,.1381]]},W4={file:"coast_market_l3.ca116833",w:896,h:1024,v:2682,high:1.014,small:[[-.015,.137,-.219,462,816,40,28,.5,.8014,.1547],[-.038,.003,-.392,282,849,28,24,.5,.8283,.1326],[-.279,.001,-.272,632,816,25,27,.5,.8607,.1492],[-.324,.001,-.051,584,742,42,32,.5,.8187,.1768],[-.309,.004,.102,537,905,21,20,.5,.836,.1105],[.229,.138,-.026,133,878,26,23,.5,.8313,.1271],[.376,.003,-.009,661,816,28,27,.5,.8474,.1492],[.303,0,.139,314,849,23,24,.5,.8533,.1326],[.3,.004,.274,786,905,21,19,.5,.8274,.105],[-.111,.001,.271,61,905,25,21,.5,.821,.116],[.044,.001,.3,238,742,42,34,.5,.8294,.1878],[-.247,.002,-.741,90,905,27,21,.5,.8095,.116],[-.039,.004,-.738,121,905,21,21,.5,.8438,.116],[.085,.003,-.753,163,878,19,23,.5,.8678,.1271],[-.449,.004,-.867,538,781,39,30,.5,.8187,.1657],[.482,.004,-.748,186,878,22,23,.5,.8522,.1271],[.588,.001,-.749,811,905,17,19,.5,.8526,.105],[.74,.004,-.349,693,816,22,27,.5,.8741,.1492],[.755,.003,-.255,538,878,20,22,.5,.8564,.1215],[.773,.004,-.097,832,905,21,19,.5,.8274,.105],[.752,.004,.131,719,816,30,27,.5,.8385,.1492],[.275,.004,.983,146,905,22,21,.5,.8381,.116],[.264,.001,1.162,172,905,25,21,.5,.821,.116],[.273,.004,1.309,2,849,29,25,.5,.8304,.1381],[-1.11,.003,-.167,212,878,19,23,.5,.8678,.1271],[-.912,.213,1.291,235,878,21,23,.5,.8574,.1271],[-.895,0,1.059,201,905,42,21,.5,.9524,.116],[1.105,.95,-1.098,581,781,49,30,.0816,.9667,.1657]]},X4={file:"coast_mine_l1.4ca0e9a5",w:512,h:576,v:474,high:1.086,small:[[-.788,.003,-.564,424,472,36,38,.5,.8663,.2099],[-.798,.003,-.308,295,472,53,40,.5,.822,.221],[-.765,.001,.163,71,526,42,33,.5,.8242,.1823],[-.418,.004,.336,385,349,55,55,.5,.8662,.3038],[-.733,.003,.444,317,526,44,26,.5,.7677,.1436],[-.513,.002,.556,176,526,43,29,.5,.7959,.1602],[.047,.001,.351,365,526,24,21,.5,.8267,.116],[-.085,.002,.78,352,472,68,40,.5,.777,.221],[.482,.004,.502,115,472,130,50,.5,.6728,.2762],[.232,0,.74,112,414,73,52,.5,.8169,.2873],[.661,0,.042,148,526,24,31,.5,.8826,.1713],[.727,.001,.203,255,526,58,28,.5,.7243,.1547],[.073,.002,-.171,117,526,27,32,.5,.875,.1768],[-.527,.001,-.067,249,472,42,47,.5,.8766,.2596],[.621,.995,-.238,2,526,65,36,.0615,.9722,.1989]]},q4={file:"coast_mine_l2.324832ed",w:512,h:640,v:774,high:.906,small:[[-.668,.004,-.07,222,565,21,21,.5,.8438,.116],[-.541,0,-.08,80,565,23,28,.5,.8743,.1547],[-.811,.003,-.181,182,469,36,44,.5,.8845,.2431],[-.85,.003,-.595,190,565,28,22,.5,.8127,.1215],[-.732,.001,-.6,107,565,25,27,.5,.8607,.1492],[-.173,.001,.13,310,262,67,71,.5,.8761,.3922],[-.165,.003,.419,381,262,69,71,.5,.8727,.3922],[-.878,.003,.628,302,410,70,51,.5,.8204,.2817],[-.607,.001,.65,136,565,25,26,.5,.8554,.1436],[-.628,.002,.925,376,410,60,48,.5,.8342,.2652],[-.877,.004,.877,346,519,38,30,.5,.8227,.1657],[.203,.004,.551,165,565,21,23,.5,.8574,.1271],[.348,0,.59,228,519,40,31,.5,.8206,.1713],[.196,.001,.89,272,519,24,31,.5,.8826,.1713],[.031,.005,.879,388,519,31,30,.5,.8507,.1657],[.411,.001,.871,300,519,42,31,.5,.8129,.1713],[.68,.001,.796,182,519,42,32,.5,.8187,.1768],[-.637,.842,-.559,440,410,50,47,.08,.9787,.2596]]},Y4={file:"coast_mine_l3.6804c5d4",w:640,h:768,v:1350,high:1.249,small:[[.475,.593,.584,334,349,69,82,.5,.9268,.453],[.326,.593,-.08,429,349,31,57,.5,.9825,.3149],[-.829,.002,.489,346,2,101,132,.5,.9024,.7292],[-.797,0,.43,347,586,40,34,.5,.8365,.1878],[-.393,.004,.565,256,544,54,37,.5,.8043,.2044],[-.826,0,.853,494,494,57,39,.5,.8051,.2154],[-.489,.004,.907,519,435,63,47,.5,.823,.2596],[-.534,.003,-.185,519,625,20,24,.5,.8683,.1326],[-.781,0,-.211,424,494,40,44,.5,.8736,.2431],[-.869,.004,-.443,485,625,30,25,.5,.8256,.1381],[-.846,.004,-.654,314,544,38,37,.5,.8562,.2044],[.22,.003,.819,356,544,44,36,.5,.8322,.1989],[.472,.003,.821,58,625,45,32,.5,.8075,.1768],[.687,.003,.817,298,586,45,35,.5,.824,.1933],[.112,.002,.462,404,544,43,36,.5,.8356,.1989],[.185,.004,.596,468,494,22,41,.5,.9171,.2265],[.039,0,-.141,391,586,40,33,.5,.8315,.1823],[.072,.003,-.001,543,625,28,22,.5,.8127,.1215],[.402,1.199,-.395,107,625,46,29,.087,.9655,.1602]]},$4={file:"coast_pestControl_l1.c4b92a2d",w:576,h:640,v:1398,high:1.199,small:[[-.658,0,-.373,477,404,42,46,.5,.8739,.2541],[-.345,0,-.405,86,496,42,33,.5,.8242,.1823],[-.654,0,-.096,427,404,46,47,.5,.8664,.2596],[-.403,0,-.078,523,404,37,44,.5,.8818,.2431],[-.69,.004,.143,157,496,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,170,455,30,37,.5,.8822,.2044],[-.035,0,.426,241,496,32,29,.5,.8414,.1602],[.172,.001,-.149,406,533,24,27,.5,.8652,.1492],[.211,0,-.028,132,496,21,33,.5,.9006,.1823],[.492,0,.765,191,496,32,31,.5,.8516,.1713],[.652,.005,.719,277,496,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},K4={file:"coast_pestControl_l2.7fe9f001",w:576,h:704,v:1590,high:1.199,small:[[-.658,0,-.373,2,455,42,46,.5,.8739,.2541],[-.345,0,-.405,170,505,42,33,.5,.8242,.1823],[-.654,0,-.096,512,404,46,47,.5,.8664,.2596],[-.403,0,-.078,48,455,37,44,.5,.8818,.2431],[-.69,.004,.143,255,505,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,257,455,30,37,.5,.8822,.2044],[-.035,0,.426,429,505,32,29,.5,.8414,.1602],[.172,.001,-.149,22,573,24,27,.5,.8652,.1492],[.211,0,-.028,216,505,21,33,.5,.9006,.1823],[.492,0,.765,289,505,32,31,.5,.8516,.1713],[.652,.005,.719,465,505,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},Z4={file:"coast_pestControl_l3.96f62bf0",w:704,h:800,v:2820,high:1.352,small:[[-.666,0,-.366,120,457,42,46,.5,.8739,.2541],[-.353,0,-.397,547,508,42,33,.5,.8242,.1823],[-.662,0,-.088,70,457,46,47,.5,.8664,.2596],[-.411,0,-.07,180,457,37,44,.5,.8818,.2431],[-.698,.004,.151,20,550,30,31,.5,.8594,.1713],[-.567,.004,.266,262,2,55,115,.5,.936,.6353],[-.041,.004,.276,215,508,30,37,.5,.8822,.2044],[-.043,0,.433,557,550,32,29,.5,.8414,.1602],[.164,.001,-.141,128,617,24,27,.5,.8652,.1492],[.203,0,-.02,593,508,21,33,.5,.9006,.1823],[-.021,.001,.627,54,550,33,31,.5,.8477,.1713],[.11,.001,.773,91,550,24,31,.5,.8826,.1713],[.692,0,.808,133,550,32,30,.5,.8467,.1657],[.85,0,.732,593,550,23,29,.5,.8786,.1602],[-.678,.004,-.846,318,617,22,25,.5,.864,.1381],[-.773,.001,-.797,162,675,16,21,.5,.8724,.116],[-.774,.003,-.706,182,675,19,21,.5,.8552,.116],[-.642,0,-.729,344,617,23,25,.5,.8592,.1381],[.531,1.104,.438,218,585,43,28,.093,.9643,.1547]]},J4={file:"coast_plantation1_l1.d58e6fef",w:512,h:608,v:234,high:.935,small:[[-.799,.004,-.341,302,511,38,36,.5,.8522,.1989],[-.592,.004,-.384,344,511,30,33,.5,.8679,.1823],[-.274,.004,-.425,470,511,21,27,.5,.8785,.1492],[-.314,.001,.068,257,511,41,37,.5,.8465,.2044],[-.313,.004,.223,67,565,21,21,.5,.8438,.116],[-.142,.001,.318,2,565,33,26,.5,.8185,.1436],[.075,.001,.378,203,511,50,46,.5,.853,.2541],[-.571,.002,.872,74,440,85,61,.5,.8203,.337],[-.878,.002,.409,163,440,84,61,.5,.8223,.337],[-.74,0,-.514,2,262,123,92,.5,.8313,.5082],[.525,.004,.873,378,511,38,31,.5,.8284,.1713],[.703,.001,.883,39,565,24,25,.5,.8544,.1381],[.522,0,.389,443,511,23,29,.5,.8786,.1602],[.347,.003,.415,420,511,19,31,.5,.9019,.1713]]},Q4={file:"coast_plantation1_l2.2b160e45",w:576,h:704,v:312,high:1.091,small:[[-.799,.004,-.341,382,584,38,36,.5,.8522,.1989],[-.592,.004,-.384,424,584,30,33,.5,.8679,.1823],[-.274,.004,-.425,226,637,21,27,.5,.8785,.1492],[-.314,.001,.068,337,584,41,37,.5,.8465,.2044],[-.313,.004,.223,323,637,21,21,.5,.8438,.116],[-.142,.001,.318,286,637,33,26,.5,.8185,.1436],[.075,.001,.378,176,584,50,46,.5,.853,.2541],[-.571,.002,.872,448,454,85,61,.5,.8203,.337],[-.74,0,-.514,135,262,123,92,.5,.8313,.5082],[-.895,.005,-.609,251,637,31,27,.5,.8341,.1492],[-.899,.002,.435,359,454,85,63,.5,.826,.348],[-.872,.003,.712,458,584,37,31,.5,.8323,.1713],[.038,.003,.778,230,584,53,42,.5,.8305,.232],[.255,.004,.791,287,584,46,41,.5,.8468,.2265],[.525,.004,.873,527,584,38,29,.5,.8166,.1602],[.703,.001,.883,499,584,24,30,.5,.8787,.1657],[.66,.005,.523,200,524,81,52,.5,.7985,.2873]]},j4={file:"coast_plantation1_l3.b99a2386",w:576,h:704,v:426,high:1.182,small:[[-.791,.004,-.349,111,585,38,36,.5,.8522,.1989],[-.584,.004,-.392,207,585,30,33,.5,.8679,.1823],[-.266,.004,-.433,514,585,21,27,.5,.8785,.1492],[-.306,.001,.06,20,585,41,37,.5,.8465,.2044],[-.305,.004,.215,323,627,21,21,.5,.8438,.116],[-.134,.001,.31,44,627,33,26,.5,.8185,.1436],[.083,.001,.371,313,532,50,46,.5,.853,.2541],[-.564,.002,.864,412,387,85,61,.5,.8203,.337],[-.87,.002,.402,2,467,84,61,.5,.8223,.337],[-.74,0,-.514,262,2,123,127,.5,.8778,.7016],[-.886,.001,.73,65,585,42,37,.5,.8432,.2044],[-.859,.002,.898,81,627,34,26,.5,.8138,.1436],[.138,.003,.706,2,532,70,49,.5,.8131,.2707],[.075,.001,.878,468,585,42,28,.5,.7929,.1547],[.287,.001,.888,119,627,41,26,.5,.7815,.1436],[.533,.004,.866,2,627,38,27,.5,.803,.1492],[.711,.001,.875,241,585,24,31,.5,.8826,.1713],[.826,.004,.893,164,627,22,25,.5,.864,.1381],[.608,0,.631,476,467,65,54,.5,.8415,.2983],[.082,1.148,-.277,153,585,36,35,.1111,.9714,.1933]]},tp={file:"coast_plantation2_l1.65943b65",w:512,h:576,v:222,high:1.266,small:[[.169,.002,.128,81,437,84,57,.5,.8098,.3149],[-.607,.51,-.607,185,501,27,45,.5,.9778,.2486],[-.807,0,-.486,47,358,73,71,.5,.8659,.3922],[-.262,.004,-.554,216,501,47,44,.5,.8545,.2431],[-.697,.001,-.018,2,358,41,75,.5,.9243,.4143],[-.706,.004,.346,169,437,54,49,.5,.8522,.2707],[.374,.003,.567,227,437,53,48,.5,.8517,.2652],[.71,.002,.544,130,501,51,46,.5,.8504,.2541],[.418,0,.832,267,501,40,40,.5,.861,.221],[.638,.004,.83,311,501,38,40,.5,.867,.221],[-.34,0,.902,124,358,98,61,.5,.7948,.337]]},ep={file:"coast_plantation2_l2.f85273df",w:640,h:736,v:534,high:1.346,small:[[-.836,.004,-.801,442,572,39,43,.5,.8735,.2375],[-.882,.003,-.595,485,572,44,40,.5,.849,.221],[-.887,.003,-.382,235,630,37,33,.5,.8424,.1823],[-.653,.002,-.601,204,630,27,34,.5,.8824,.1878],[-.464,.003,-.505,428,630,28,30,.5,.8627,.1657],[-.292,.002,-.505,92,671,26,28,.5,.8614,.1547],[-.375,.001,-.617,87,353,74,84,.5,.8852,.464],[-.462,.001,.06,122,671,25,24,.5,.8433,.1326],[.281,.005,.473,2,353,81,85,.5,.8767,.4696],[.271,.003,.667,460,630,44,30,.5,.7987,.1657],[.586,.004,.918,237,442,89,58,.5,.8028,.3204],[-.53,.004,.709,165,353,80,82,.5,.8737,.453],[-.877,.004,.362,90,630,38,35,.5,.848,.1933],[-.645,.003,.407,508,630,37,29,.5,.8207,.1602],[-.875,.004,.582,276,630,39,32,.5,.83,.1768],[-.63,.002,.892,319,630,51,32,.5,.785,.1768],[-.355,.001,.886,374,630,50,32,.5,.7888,.1768]]},ip={file:"coast_plantation2_l3.2a69db30",w:640,h:736,v:660,high:1.295,small:[[.712,.231,.171,188,589,34,35,.5,.8617,.1933],[.72,.234,.412,226,540,38,44,.5,.8791,.2431],[.306,.002,.077,463,477,68,49,.5,.818,.2707],[.817,.001,.542,314,540,42,40,.5,.855,.221],[.688,.002,.898,330,408,84,62,.5,.8252,.3425],[.202,.001,.865,235,408,91,64,.5,.8175,.3536],[-.441,0,.879,109,262,82,69,.5,.8464,.3812],[-.628,.003,.659,70,631,36,29,.5,.8248,.1602],[-.704,.004,.895,110,631,29,29,.5,.8538,.1602],[-.872,.004,.868,143,631,29,29,.5,.8538,.1602],[-.868,.004,.7,360,540,29,40,.5,.894,.221],[-.108,.004,.209,24,477,64,53,.5,.8408,.2928],[-.642,0,.224,262,2,107,104,.5,.8692,.5745],[-.947,.004,-.506,527,2,72,75,.5,.8747,.4143],[-.897,.003,-.876,475,589,20,30,.5,.8947,.1657],[-.415,.009,-.452,268,540,42,42,.5,.8619,.232],[-.9,0,-.143,92,477,57,51,.5,.851,.2817],[.52,1.097,-.277,226,589,37,33,.1081,.9697,.1823]]},np={file:"coast_quarry_l1.209c148c",w:576,h:640,v:420,high:.785,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,246,262,42,67,.5,.9134,.3701],[.122,.001,.847,200,262,42,70,.5,.9171,.3867],[.071,.13,-.189,449,386,36,38,.5,.8663,.2099],[.43,.129,-.282,366,262,92,57,.5,.793,.3149],[.527,.132,.969,462,262,81,54,.5,.8059,.2983],[-.342,.001,.744,388,432,49,25,.5,.7344,.1381],[-.497,.004,.915,279,472,29,22,.5,.8073,.1215],[-.628,.003,.878,368,500,20,17,.5,.8141,.0939],[-.995,.11,-.603,293,432,29,29,.5,.8538,.1602],[-.996,.101,-.352,396,386,49,40,.5,.834,.221],[-.774,.13,-.112,110,432,27,34,.5,.8824,.1878],[-.23,.129,-.427,358,432,26,26,.5,.8508,.1436],[-.249,.131,-.259,326,432,28,28,.5,.8529,.1547],[-.137,.702,-.434,489,386,39,38,.1026,.9737,.2099]]},sp={file:"coast_quarry_l2.796b37ce",w:576,h:640,v:300,high:.78,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,80,386,42,67,.5,.9134,.3701],[.122,.001,.847,508,262,42,70,.5,.9171,.3867],[.071,.13,-.189,61,460,36,38,.5,.8663,.2099],[-.994,.108,.431,2,386,74,70,.5,.8623,.3867],[-.994,.073,.741,2,460,55,39,.5,.8113,.2154],[-.608,.002,.913,412,386,60,47,.5,.8306,.2596],[-.932,.132,-.287,232,503,22,21,.5,.8381,.116],[-.305,.131,-.128,316,503,21,20,.5,.836,.1105],[.334,.128,-.611,258,503,23,21,.5,.8324,.116],[.539,.128,.969,318,386,90,57,.5,.7972,.3149],[.274,.055,.987,285,503,27,21,.5,.8095,.116],[.408,.059,.987,199,503,29,23,.5,.8157,.1271],[-.993,.074,-.53,356,460,44,34,.5,.8224,.1878],[.43,.129,-.282,412,262,92,77,.5,.8468,.4254],[-.137,.702,-.434,101,460,39,38,.1026,.9737,.2099]]},ap={file:"coast_quarry_l3.b86b2aa9",w:576,h:672,v:426,high:1.008,small:[[.473,.128,.379,120,262,76,85,.5,.8118,.4696],[-.667,.001,.386,183,386,42,67,.5,.9134,.3701],[.114,.001,.855,59,386,42,70,.5,.9171,.3867],[-1.002,.108,.439,105,386,74,70,.5,.8623,.3867],[-1.002,.073,.748,251,463,55,39,.5,.8113,.2154],[-.616,.002,.921,2,463,60,47,.5,.8306,.2596],[-.94,.132,-.279,510,514,22,21,.5,.8381,.116],[-.313,.131,-.121,83,547,21,20,.5,.836,.1105],[.326,.128,-.604,536,514,23,21,.5,.8324,.116],[.531,.128,.976,318,386,90,57,.5,.7972,.3149],[.267,.055,.995,2,547,27,21,.5,.8095,.116],[.4,.059,.995,451,514,29,23,.5,.8157,.1271],[-1.001,.074,-.523,390,463,44,34,.5,.8224,.1878],[.248,.523,-.111,229,386,85,63,.5,.9841,.348],[.586,.132,.621,355,463,31,37,.5,.8789,.2044],[.029,.132,-.154,108,547,22,20,.5,.83,.1105],[-.434,.97,-.434,310,463,41,38,.0976,.9737,.2099]]},rp={file:"coast_shipyard_l2.afd7531b",w:512,h:576,v:666,high:.772,small:[[-.512,0,.215,363,2,90,65,.5,.8222,.3591],[.304,.003,.325,125,262,69,52,.5,.8262,.2873],[-.936,.003,.194,397,329,70,43,.5,.787,.2375],[.716,.003,.3,214,329,78,48,.5,.7892,.2652],[.773,.004,-.144,185,473,21,25,.5,.8688,.1381],[-.887,.004,-.742,210,473,21,25,.5,.8688,.1381],[-.866,.003,-.626,303,510,28,21,.5,.8038,.116],[-.894,.001,.519,235,473,24,25,.5,.8544,.1381],[-.863,.001,.644,335,510,24,21,.5,.8267,.116],[.211,.005,-.144,299,473,31,22,.5,.7964,.1215],[.424,0,-.209,471,510,15,18,.5,.8578,.0994],[-.69,.004,.846,110,384,54,42,.5,.8276,.232],[.52,.504,-.621,126,473,55,27,.0727,.963,.1492]]},op={file:"coast_shipyard_l3.7c4d5aee",w:576,h:640,v:876,high:.979,small:[[-.072,.005,.182,262,2,106,114,.5,.8818,.6298],[-.019,.002,.347,163,262,110,69,.5,.7977,.3812],[-.801,0,.394,277,262,98,64,.5,.8044,.3536],[-.537,0,.346,308,391,65,44,.5,.8055,.2431],[-.524,.004,.043,379,529,21,24,.5,.8633,.1326],[-.939,0,-.026,372,443,57,39,.5,.8051,.2154],[-.84,0,-.567,283,529,40,29,.5,.8083,.1602],[-.81,0,-.428,480,529,15,19,.5,.8653,.105],[-.652,.001,-.317,38,566,16,18,.5,.8511,.0994],[-.77,.003,-.843,437,529,19,23,.5,.8678,.1271],[-.363,.001,-.278,58,566,24,18,.5,.7978,.0994],[-.247,.004,-.242,404,529,29,24,.5,.8233,.1326],[-.918,.004,.43,86,566,21,18,.5,.8178,.0994],[-.163,.003,.421,111,566,20,18,.5,.8244,.0994],[.469,.001,.039,460,529,16,21,.5,.8724,.116],[.502,0,-.209,319,566,15,15,.5,.8293,.0829],[.406,.004,.348,2,529,47,33,.5,.8061,.1823],[.704,.003,.741,298,443,70,40,.5,.771,.221],[-.121,.012,-.352,226,487,15,38,.5,.9326,.2099],[-.328,.957,-.547,226,338,41,49,.0976,.9796,.2707]]},lp={file:"coast_shrine_l2.1070fdb3",w:576,h:704,v:588,high:1.269,small:[[-.215,.004,.774,533,262,21,73,.5,.9551,.4033],[.15,.004,.764,310,356,22,70,.5,.9514,.3867],[-.422,0,.078,129,431,14,54,.5,.9815,.2983],[-.203,0,.422,154,587,14,34,.5,.9706,.1878],[.529,.003,.065,50,491,12,46,.5,.9522,.2541],[.379,.001,.074,406,626,24,27,.5,.8652,.1492],[.374,.004,.254,434,626,29,21,.5,.7981,.116],[.378,.003,.399,22,659,19,15,.5,.7973,.0829],[-.232,.001,.009,467,626,17,21,.5,.8667,.116],[-.136,.002,.011,488,626,18,21,.5,.861,.116],[.539,.004,.262,78,431,47,56,.5,.8857,.3094]]},hp={file:"coast_shrine_l3.54920fb9",w:640,h:672,v:804,high:1.269,small:[[-.215,.004,.774,394,262,21,73,.5,.9551,.4033],[.15,.004,.764,156,345,22,70,.5,.9514,.3867],[-.422,0,.078,515,345,14,54,.5,.9815,.2983],[-.203,0,.422,554,520,14,34,.5,.9706,.1878],[.529,.003,.065,390,420,12,46,.5,.9522,.2541],[.379,.001,.074,485,596,24,27,.5,.8652,.1492],[.374,.004,.254,513,596,29,21,.5,.7981,.116],[.378,.003,.399,42,629,19,15,.5,.7973,.0829],[-.232,.001,.009,546,596,17,21,.5,.8667,.116],[-.136,.002,.011,567,596,18,21,.5,.861,.116],[.539,.004,.262,464,345,47,56,.5,.8857,.3094],[.191,1.263,-.496,144,596,29,29,.1379,.9655,.1602]]},cp={file:"coast_smithy_l1.44cd77ff",w:576,h:640,v:480,high:1.241,small:[[-.736,.001,-.338,2,444,75,61,.5,.84,.337],[-.67,.005,.287,513,262,56,76,.5,.9016,.4198],[-.45,.004,.68,481,371,79,63,.5,.8375,.348],[.032,.002,.679,407,262,102,85,.5,.8471,.4696],[.52,.001,-.129,236,562,58,36,.5,.7856,.1989],[.014,0,-.291,74,562,23,38,.5,.9074,.2099],[.637,.004,.656,2,262,89,105,.5,.891,.58]]},dp={file:"coast_smithy_l2.59a54d6b",w:576,h:704,v:690,high:1.403,small:[[-.843,.001,-.758,2,438,50,63,.5,.8927,.348],[-.58,.015,-.678,197,639,32,26,.5,.8231,.1436],[-.683,.001,-.52,524,602,42,30,.5,.8067,.1657],[-.791,.004,-.287,32,639,46,28,.5,.7757,.1547],[-.512,.004,-.132,334,505,63,50,.5,.8336,.2762],[-.895,.004,.485,425,362,79,66,.5,.8448,.3646],[-.393,.004,.393,56,438,46,62,.5,.8987,.3425],[.087,.002,.249,337,559,34,36,.5,.8656,.1989],[-.244,.001,.841,296,438,67,54,.5,.837,.2983],[.165,.003,.843,2,362,86,72,.5,.8461,.3977],[.721,0,.791,306,262,73,85,.5,.888,.4696],[.669,.002,.315,281,559,52,38,.5,.8158,.2099],[.39,.004,-.105,82,639,21,28,.5,.8829,.1547]]},fp={file:"coast_smithy_l3.e9588c29",w:640,h:800,v:972,high:1.99,small:[[-.843,.001,-.758,145,436,50,63,.5,.8927,.348],[-.58,.015,-.678,329,693,32,26,.5,.8231,.1436],[-.683,.001,-.52,34,693,42,30,.5,.8067,.1657],[-.791,.004,-.287,110,693,46,28,.5,.7757,.1547],[-.512,.004,-.132,2,562,63,50,.5,.8336,.2762],[-.895,.004,.485,2,436,79,66,.5,.8448,.3646],[-.393,.004,.393,199,436,46,62,.5,.8987,.3425],[.087,.002,.249,354,616,34,36,.5,.8656,.1989],[-.244,.001,.841,515,436,67,54,.5,.837,.2983],[.165,.003,.843,478,262,86,72,.5,.8461,.3977],[.721,0,.791,232,262,73,85,.5,.888,.4696],[.669,.002,.315,365,562,52,38,.5,.8158,.2099],[.39,.004,-.105,160,693,21,28,.5,.8829,.1547],[-.803,.004,.858,299,436,72,57,.5,.8351,.3149],[-.54,.004,.934,365,693,29,24,.5,.8233,.1326],[.394,.005,.305,392,616,31,36,.5,.8756,.1989],[.137,1.926,-.285,237,506,69,51,.058,.9804,.2817]]},up={file:"coast_theatre_l1.f8bd224a",w:768,h:960,v:774,high:1.274,small:[[.26,.001,-.764,546,493,33,57,.5,.9172,.3149],[.224,.003,-.583,612,793,28,39,.5,.8944,.2154],[.681,.004,.623,712,609,30,45,.5,.9031,.2486],[.86,0,.664,583,493,32,55,.5,.9164,.3038],[.337,.003,.249,264,836,28,33,.5,.8752,.1823],[.346,.001,.384,564,877,25,22,.5,.8291,.1215],[.561,0,.521,327,836,23,30,.5,.8827,.1657],[.508,.196,-.535,385,836,31,26,.5,.8277,.1436],[.769,.196,-.148,130,836,47,36,.5,.8222,.1989],[.519,.194,.259,354,836,27,28,.5,.8571,.1547],[-.958,.001,-1.202,161,877,25,24,.5,.8433,.1326],[-.837,.002,-1.175,296,836,27,33,.5,.8788,.1823],[-.648,.002,-.876,483,390,34,59,.5,.918,.3259],[-.474,.001,-.702,619,493,33,53,.5,.9109,.2928],[-.974,0,-.404,180,493,65,58,.5,.8524,.3204],[-.713,0,-.33,2,555,57,50,.5,.848,.2762],[-.879,.004,.485,611,609,97,46,.5,.7304,.2541],[-.616,.003,.358,644,793,78,38,.5,.7337,.2099],[-.258,.004,.715,181,836,79,36,.5,.7156,.1989],[-.413,.001,.937,2,662,92,41,.5,.7122,.2265],[.243,.002,.906,63,555,76,50,.5,.8024,.2762],[.623,.005,-1.092,364,390,56,69,.5,.8916,.3812],[1.176,.004,.821,424,390,55,67,.5,.8901,.3701]]},pp={file:"coast_theatre_l2.76011e02",w:832,h:928,v:1152,high:1.084,small:[[-.977,0,-1.164,573,2,80,92,.5,.9348,.5082],[-.859,0,.859,592,390,112,54,.5,.9815,.2983],[-.215,.001,-.379,451,786,24,29,.5,.8745,.1602],[-.083,.002,-.343,390,786,27,34,.5,.8824,.1878],[.033,.004,-.259,2,742,30,40,.5,.891,.221],[-.018,.003,.378,440,506,44,49,.5,.8767,.2707],[-.191,.005,.375,479,786,31,29,.5,.8455,.1602],[-.299,.003,.362,242,854,20,20,.5,.842,.1105],[-.382,.002,.296,360,824,18,23,.5,.873,.1271],[-.393,0,-.354,247,824,23,25,.5,.8592,.1381],[.403,.002,-.325,382,824,26,23,.5,.8313,.1271],[.401,.001,.22,274,824,25,24,.5,.8433,.1326],[.423,.002,.366,421,786,26,34,.5,.8859,.1878],[.9,.004,.639,303,824,22,24,.5,.8583,.1326],[.562,.002,-1.229,329,824,27,24,.5,.8333,.1326],[.581,.001,-1.1,769,824,25,21,.5,.821,.116],[.739,.168,-.364,377,854,18,16,.5,.8175,.0884],[.501,.145,.448,266,854,19,18,.5,.8311,.0994],[.812,.168,.442,412,824,19,22,.5,.8618,.1215],[.653,.168,.081,708,390,44,54,.5,.8881,.2983],[.018,.001,.009,708,697,49,41,.5,.838,.2265],[.424,.004,-.431,290,506,30,52,.5,.9162,.2873],[.918,1.065,.027,606,742,41,37,.0976,.973,.2044]]},mp={file:"coast_theatre_l3.9a763f35",w:896,h:1056,v:2274,high:.954,small:[[-.194,.004,-.33,596,717,22,32,.5,.8938,.1768],[.301,.001,-.364,846,717,24,31,.5,.8826,.1713],[.263,.004,.19,622,717,22,32,.5,.8938,.1768],[-.186,.004,.162,544,717,22,33,.5,.897,.1823],[.678,.09,-.424,808,883,15,23,.5,.8887,.1271],[.721,.094,-.26,346,789,22,28,.5,.8786,.1547],[.747,.091,-.059,178,883,34,24,.5,.7983,.1326],[.758,.09,.093,147,911,16,20,.5,.866,.1105],[.778,.091,.331,216,883,18,24,.5,.8783,.1326],[.69,.09,.322,344,937,15,18,.5,.8578,.0994],[.845,.002,-.977,238,883,18,24,.5,.8783,.1326],[.784,.003,-.851,475,911,19,19,.5,.84,.105],[.696,.002,-.72,167,911,18,20,.5,.854,.1105],[.071,.003,-.392,94,853,36,26,.5,.8046,.1436],[.013,.004,.237,372,789,38,28,.5,.81,.1547],[1.191,.874,-.059,642,671,41,37,.0976,.973,.2044]]},gp={file:"coast_watchtower_l1.76bb1037",w:320,h:384,v:276,high:1.525,small:[[-.293,1.014,.098,153,134,20,40,.5,.8,.221],[-.113,.002,.331,274,266,26,27,.5,.8563,.1492],[-.199,.001,.293,22,309,16,18,.5,.8511,.0994],[.254,.001,.23,42,309,16,18,.5,.8511,.0994],[-.234,.001,-.258,2,309,16,21,.5,.8724,.116],[-.287,0,.174,63,134,23,65,.5,.9458,.3591]]},_p={file:"coast_watchtower_l2.a010c7b7",w:384,h:384,v:564,high:1.525,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,272,258,26,27,.5,.8563,.1492],[-.199,.001,.293,106,296,16,18,.5,.8511,.0994],[.231,.02,.253,126,296,16,18,.5,.8511,.0994],[-.257,.02,-.235,60,296,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,80,296,22,19,.5,.8211,.105]]},vp={file:"coast_watchtower_l3.8b2b8eea",w:384,h:416,v:612,high:1.633,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,171,258,26,27,.5,.8563,.1492],[-.199,.001,.293,290,294,16,18,.5,.8511,.0994],[.231,.02,.253,310,294,16,18,.5,.8511,.0994],[-.257,.02,-.235,244,294,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,264,294,22,19,.5,.8211,.105]]},xp={file:"coast_weaver_l2.8a46741d",w:640,h:672,v:324,high:1.482,small:[[.613,.125,.664,372,2,113,111,.5,.871,.6132],[.071,.122,.375,142,592,24,36,.5,.8989,.1989],[.231,.123,.363,170,592,26,34,.5,.8859,.1878],[.427,.123,.323,366,592,26,28,.5,.8614,.1547],[.291,.125,.545,2,592,30,40,.5,.891,.221],[.069,.122,.732,60,592,33,38,.5,.8758,.2099],[.291,.125,.748,200,592,30,34,.5,.8718,.1878],[.413,.123,.794,482,592,17,20,.5,.86,.1105],[.188,.122,.789,462,636,16,16,.5,.8325,.0884],[.079,.124,.585,436,592,20,21,.5,.8495,.116],[-.128,.124,.706,396,592,36,28,.5,.8186,.1547],[-.085,.123,.28,460,592,18,21,.5,.861,.116],[-.322,.001,.466,97,592,41,37,.5,.8465,.2044],[-.333,.003,.735,402,531,45,42,.5,.8533,.232],[-.698,.002,-.458,263,365,110,77,.5,.8187,.4254],[-.339,.001,-.27,158,451,58,63,.5,.8775,.348],[.012,.002,-.403,328,592,34,30,.5,.8387,.1657],[.035,.031,-.164,503,592,15,20,.5,.872,.1105],[.457,1.34,.254,344,531,54,50,.0741,.98,.2762]]},Mp={file:"coast_weaver_l3.655984da",w:704,h:800,v:618,high:1.729,small:[[.648,.123,.633,262,2,112,159,.5,.9107,.8784],[.08,.121,.365,308,640,24,33,.5,.8897,.1823],[.225,.121,.368,429,640,26,32,.5,.8788,.1768],[.421,.121,.329,459,640,26,27,.5,.8563,.1492],[.308,.124,.528,617,592,30,39,.5,.8882,.2154],[.062,.122,.739,651,592,33,39,.5,.879,.2154],[.292,.124,.747,336,640,30,33,.5,.8679,.1823],[.406,.122,.801,182,711,17,20,.5,.86,.1105],[.181,.121,.796,318,735,16,16,.5,.8325,.0884],[.081,.123,.584,296,683,20,23,.5,.8626,.1271],[-.135,.124,.713,489,640,36,27,.5,.8119,.1492],[-.084,.122,.279,203,711,18,20,.5,.854,.1105],[-.322,.001,.466,75,640,41,36,.5,.8422,.1989],[-.309,.003,.712,2,640,45,39,.5,.8421,.2154],[-.698,.002,-.458,2,455,110,72,.5,.8061,.3977],[-.355,.001,-.223,544,531,66,53,.5,.8362,.2928],[.038,.056,-.406,225,711,28,20,.5,.794,.1105],[.035,.018,-.164,257,711,15,19,.5,.8653,.105],[.25,1.799,.016,370,640,55,33,.0727,.9697,.1823]]},yp={file:"coast_woodcutter_l2.e89b5670",w:576,h:640,v:510,high:1.218,small:[[.569,.002,.544,2,350,85,71,.5,.8456,.3922],[.649,.003,.874,368,350,94,59,.5,.7959,.3259],[.245,.003,.329,169,581,19,24,.5,.8733,.1326],[.198,.002,.595,108,581,27,28,.5,.8571,.1547],[.208,.002,.792,139,581,26,26,.5,.8508,.1436],[-.163,.003,.874,451,540,44,33,.5,.817,.1823],[.194,.002,.935,241,581,27,17,.5,.7647,.0939],[-.175,.001,.644,212,425,50,55,.5,.8771,.3038],[-.729,.004,.682,376,262,72,75,.5,.8747,.4143],[-.741,.003,.014,91,350,28,62,.5,.9335,.3425],[-.902,.001,-.364,123,350,74,62,.5,.8445,.3425],[-.431,0,.076,112,540,23,35,.5,.8994,.1933],[-.249,0,-.11,369,425,86,50,.5,.7784,.2762],[.327,.002,-.011,201,350,85,62,.5,.8232,.3425],[-.676,1.174,-.285,290,350,74,60,.0541,.9833,.3315]]},Sp={file:"coast_woodcutter_l3.31c775ee",w:640,h:640,v:792,high:1.544,small:[[.569,.002,.544,502,262,85,71,.5,.8456,.3922],[.649,.003,.874,169,354,94,59,.5,.7959,.3259],[.245,.003,.329,513,565,19,24,.5,.8733,.1326],[.198,.002,.595,102,565,27,28,.5,.8571,.1547],[.208,.002,.792,133,565,26,26,.5,.8508,.1436],[-.163,.003,.874,460,524,44,33,.5,.817,.1823],[.194,.002,.935,2,600,27,17,.5,.7647,.0939],[-.175,.001,.644,50,420,50,55,.5,.8771,.3038],[-.729,.004,.682,426,262,72,75,.5,.8747,.4143],[-.741,.003,.014,605,262,28,62,.5,.9335,.3425],[-.902,.001,-.364,2,354,74,62,.5,.8445,.3425],[-.431,0,.076,121,524,23,35,.5,.8994,.1933],[-.249,0,-.11,104,420,86,50,.5,.7784,.2762],[.327,.002,-.011,80,354,85,62,.5,.8232,.3425],[.875,0,.453,470,2,106,100,.5,.99,.5524],[-.016,1.531,-.234,57,524,60,36,.0667,.9722,.1989]]},wp={coast_barracks_l1:a4,coast_barracks_l2:r4,coast_barracks_l3:o4,coast_bathhouse_l1:l4,coast_bathhouse_l2:h4,coast_bathhouse_l3:c4,coast_clinic_l1:d4,coast_clinic_l2:f4,coast_clinic_l3:u4,coast_depot_l2:p4,coast_depot_l3:m4,coast_farm_l2:g4,coast_farm_l3:_4,coast_fibreFarm_l2:v4,coast_fibreFarm_l3:x4,coast_fireStation_l1:M4,coast_fireStation_l2:y4,coast_fireStation_l3:S4,coast_fishery_l2:w4,coast_fishery_l3:b4,coast_grandTemple_l1:E4,coast_grandTemple_l2:T4,coast_grandTemple_l3:A4,coast_herbGarden_l1:R4,coast_herbGarden_l2:C4,coast_herbGarden_l3:P4,coast_house_t3:L4,coast_house_t4:D4,coast_house_t5:I4,coast_inn_l1:U4,coast_inn_l2:N4,coast_inn_l3:F4,coast_landmark_l0:O4,coast_landmark_l1:k4,coast_landmark_l2:B4,coast_landmark_l3:z4,coast_landmark_l4:G4,coast_landmark_l5:H4,coast_market_l2:V4,coast_market_l3:W4,coast_mine_l1:X4,coast_mine_l2:q4,coast_mine_l3:Y4,coast_pestControl_l1:$4,coast_pestControl_l2:K4,coast_pestControl_l3:Z4,coast_plantation1_l1:J4,coast_plantation1_l2:Q4,coast_plantation1_l3:j4,coast_plantation2_l1:tp,coast_plantation2_l2:ep,coast_plantation2_l3:ip,coast_quarry_l1:np,coast_quarry_l2:sp,coast_quarry_l3:ap,coast_shipyard_l2:rp,coast_shipyard_l3:op,coast_shrine_l2:lp,coast_shrine_l3:hp,coast_smithy_l1:cp,coast_smithy_l2:dp,coast_smithy_l3:fp,coast_theatre_l1:up,coast_theatre_l2:pp,coast_theatre_l3:mp,coast_watchtower_l1:gp,coast_watchtower_l2:_p,coast_watchtower_l3:vp,coast_weaver_l2:xp,coast_weaver_l3:Mp,coast_woodcutter_l2:yp,coast_woodcutter_l3:Sp},bp=""+new URL("kinds-sail-kfMH5Oqh.bin",import.meta.url).href,Ep={file:"sail_barracks_l1.70e9a271",w:512,h:640,v:210,high:1.059,small:[[-.734,.005,-.652,139,262,81,92,.5,.8861,.5082],[-.776,.004,-.255,156,473,46,55,.5,.8858,.3038],[-.862,.003,.393,82,549,36,46,.5,.8896,.2541],[-.854,.003,.682,122,549,36,46,.5,.8896,.2541],[-.675,.003,.846,229,549,28,34,.5,.8788,.1878],[-.523,.002,.859,261,549,26,33,.5,.8824,.1823],[.58,.004,.522,162,549,30,37,.5,.8822,.2044],[.738,.004,.586,196,549,29,35,.5,.8789,.1933],[-.057,.004,.541,2,473,88,72,.5,.8428,.3977],[-.32,.848,-.195,94,473,58,70,.069,.9857,.3867]]},Tp={file:"sail_barracks_l2.90b58a01",w:576,h:640,v:618,high:1.295,small:[[.506,1.241,-.244,107,576,21,20,.5,.625,.1105],[-.808,.002,-.724,350,262,60,82,.5,.9029,.453],[-.433,.002,-.692,414,262,60,81,.5,.9017,.4475],[-.881,.004,-.377,436,479,30,45,.5,.9031,.2486],[-.662,.004,-.33,470,479,30,45,.5,.9031,.2486],[-.822,.001,.873,158,479,83,51,.5,.7898,.2817],[-.358,.003,.85,530,479,28,41,.5,.8995,.2265],[-.166,.004,.401,61,537,30,31,.5,.8594,.1713],[.007,.004,.403,124,537,21,28,.5,.8829,.1547],[.091,.002,.534,245,479,34,51,.5,.9051,.2817],[.198,.001,.673,95,537,25,29,.5,.8703,.1602],[.637,.002,.628,398,479,34,46,.5,.8948,.2541],[-.289,1.212,-.148,346,479,48,47,.0833,.9787,.2596]]},Ap={file:"sail_barracks_l3.8df84b4e",w:640,h:704,v:1059,high:1.582,small:[[-.879,.004,-.781,249,262,47,57,.5,.8877,.3149],[-.863,.001,-.45,512,262,50,54,.5,.8748,.2983],[-.64,.001,-.196,477,537,16,23,.5,.8835,.1271],[-.634,.001,-.096,497,537,17,23,.5,.8783,.1271],[.111,.003,.788,431,537,20,26,.5,.8785,.1436],[.208,.002,.808,455,537,18,25,.5,.8832,.1381],[.364,.002,.792,218,578,26,21,.5,.8152,.116],[.609,.004,.973,2,262,71,66,.5,.8594,.3646],[-.295,0,.635,608,492,15,38,.5,.9326,.2099],[-.37,.131,.893,160,537,16,32,.5,.9162,.1768],[-.322,.004,.463,43,537,22,37,.5,.9081,.2044],[-.623,0,.588,69,537,23,37,.5,.9049,.2044],[-.554,0,.769,244,537,13,31,.5,.9252,.1713],[-.769,0,.308,313,537,28,29,.5,.8579,.1602],[-.784,0,.542,345,537,28,27,.5,.8474,.1492],[-.813,0,.126,560,537,18,22,.5,.8673,.1215],[.219,1.569,-.219,377,537,50,27,.08,.963,.1492]]},Rp={file:"sail_bathhouse_l1.1e29915a",w:576,h:608,v:564,high:1.247,small:[[-.245,.004,.479,67,527,54,43,.5,.8316,.2375],[-.535,.005,.406,162,527,31,40,.5,.888,.221],[-.002,.001,.459,125,527,33,41,.5,.8849,.2265],[.17,.001,.599,197,527,25,29,.5,.8703,.1602],[-.578,1.167,-.281,194,463,59,53,.8983,.9811,.2928]]},Cp={file:"sail_bathhouse_l2.7c6923b1",w:576,h:672,v:801,high:1.422,small:[[-.506,.004,-.611,370,491,54,46,.5,.8426,.2541],[-.542,.002,-.848,336,549,34,31,.5,.8439,.1713],[-.504,.092,-.3,83,595,22,24,.5,.8583,.1326],[-.554,.003,.39,288,549,44,32,.5,.8112,.1768],[-.363,.002,.456,200,549,26,34,.5,.8859,.1878],[-.371,.001,.605,55,595,24,26,.5,.86,.1436],[.249,.002,.646,374,549,27,29,.5,.8621,.1602],[-.44,.091,.19,109,595,26,23,.5,.8313,.1271],[-.32,1.352,-.211,155,549,41,36,.122,.9722,.1989]]},Pp={file:"sail_bathhouse_l3.d8882a7c",w:704,h:768,v:1359,high:1.948,small:[[-.381,1.126,-.693,152,715,23,15,.5,.7,.0829],[.15,1.171,.463,264,686,21,18,.5,.8611,.0994],[-.681,.001,-.518,202,648,41,33,.5,.8279,.1823],[-.698,.002,-.739,186,686,18,19,.5,.8463,.105],[-.674,.004,-.326,160,686,22,20,.5,.83,.1105],[-.547,.004,.348,549,648,39,30,.5,.8187,.1657],[-.402,0,.543,158,648,40,34,.5,.8365,.1878],[-.041,.001,.779,247,648,41,33,.5,.8279,.1823],[.201,0,.771,678,648,23,26,.5,.8646,.1436],[.349,.004,.729,652,648,22,28,.5,.8786,.1547],[-.042,1.935,.042,292,648,45,32,.0889,.9688,.1768]]},Lp={file:"sail_clinic_l1.f4ffa686",w:576,h:544,v:300,high:1.175,small:[[.396,.004,.588,108,442,30,38,.5,.8853,.2099],[.532,.001,.633,179,442,24,26,.5,.86,.1436],[-.698,.004,.026,2,360,96,78,.5,.8426,.4309],[-.4,.001,.56,142,442,33,31,.5,.8477,.1713],[-.22,.002,.583,2,442,51,58,.5,.8814,.3204],[-.522,.676,-.227,57,442,47,58,.1745,.4638,.3204]]},Dp={file:"sail_clinic_l2.af41037c",w:576,h:544,v:414,high:1.175,small:[[.396,.004,.588,208,432,30,38,.5,.8853,.2099],[.532,.001,.633,502,432,24,26,.5,.86,.1436],[-.683,.001,-.161,115,432,58,43,.5,.8205,.2375],[-.675,.001,.144,53,432,58,44,.5,.8245,.2431],[-.495,.002,-.458,530,432,26,25,.5,.8448,.1381],[-.547,.004,.301,273,432,29,35,.5,.8789,.1933],[-.458,.002,.736,477,360,93,60,.5,.8013,.3315],[-.522,.676,-.227,2,432,47,58,.1745,.4638,.3204]]},Ip={file:"sail_clinic_l3.53fa2a34",w:640,h:704,v:744,high:1.896,small:[[-.535,.721,-.27,275,512,68,40,.5,.875,.221],[-.436,.004,.428,347,413,64,56,.5,.8493,.3094],[.014,.002,.458,382,512,51,38,.5,.8189,.2099],[-.393,.003,.847,249,413,94,60,.5,.7993,.3315],[.575,.003,.534,2,566,28,33,.5,.8752,.1823],[.838,.004,.545,196,512,30,49,.5,.911,.2707],[.633,.005,.699,347,512,31,39,.5,.8851,.2154],[-.248,1.18,-.418,230,512,41,41,.0902,.5402,.2265]]},Up={file:"sail_depot_l1.e7131049",w:512,h:544,v:300,high:1.037,small:[[-.674,.004,-.482,151,360,80,73,.5,.8581,.4033],[-.604,.004,.291,141,437,38,40,.5,.867,.221],[-.512,.004,.43,237,437,29,37,.5,.8854,.2044],[-.296,.003,.46,270,437,28,36,.5,.8856,.1989],[.852,.97,-.258,75,437,62,49,.0645,.9796,.2707]]},Np={file:"sail_depot_l2.ca54762d",w:640,h:800,v:483,high:1.636,small:[[-.887,.003,-.57,554,565,53,61,.5,.8833,.337],[-.867,0,-.328,81,698,40,34,.5,.8365,.1878],[-.402,.005,-.039,453,636,31,36,.5,.8756,.1989],[-.354,.004,.119,419,636,30,38,.5,.8853,.2099],[-.143,.004,.284,125,698,38,34,.5,.8435,.1878],[-.871,0,.84,108,488,82,71,.5,.8507,.3922],[-.308,.064,.917,2,636,74,58,.5,.8338,.3204],[.616,.003,.356,326,401,69,76,.5,.8811,.4198],[.699,.004,.844,262,2,121,160,.5,.9045,.8839],[.273,1.563,.195,218,636,47,55,.1064,.9818,.3038]]},Fp={file:"sail_depot_l3.3eebe72e",w:768,h:832,v:882,high:1.486,small:[[-.752,0,.1,730,658,23,32,.5,.89,.1768],[-.619,0,.107,254,711,23,29,.5,.8786,.1602],[-.524,.002,.216,223,711,27,30,.5,.8667,.1657],[-.196,.002,.185,409,711,27,25,.5,.84,.1381],[-.887,.004,-.039,2,711,39,32,.5,.83,.1768],[-.645,.003,.626,681,658,45,42,.5,.8533,.232],[-.865,.005,.576,621,658,56,44,.5,.83,.2431],[-.86,.003,-.636,337,598,53,56,.5,.8729,.3094],[-.069,.004,.326,512,711,22,24,.5,.8583,.1326],[.719,.001,.617,45,711,24,32,.5,.8863,.1768],[.302,.004,.932,262,2,138,165,.5,.895,.9115],[1.063,1.072,-.344,573,658,44,46,.1136,.9783,.2541]]},Op={file:"sail_farm_l1.003e389a",w:576,h:640,v:309,high:1.4,small:[[-.664,.001,-.532,490,480,24,35,.5,.896,.1933],[-.698,.002,-.38,518,480,26,35,.5,.8891,.1933],[-.551,.003,-.703,449,480,37,50,.5,.896,.2762],[-.03,.004,.788,461,374,96,72,.5,.8294,.3977],[.47,.002,.773,233,480,60,60,.5,.8673,.3315],[-.486,.001,.49,56,480,25,70,.5,.9463,.3867],[-.586,1.25,-.102,185,480,44,65,.0909,.9846,.3591]]},kp={file:"sail_farm_l2.eda85696",w:640,h:672,v:681,high:1.4,small:[[-.664,.001,-.532,240,556,24,35,.5,.896,.1933],[-.698,.002,-.38,268,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,564,480,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,605,480,18,49,.5,.9404,.2707],[.723,.002,.808,210,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},Bp={file:"sail_farm_l3.c0dcef7c",w:640,h:704,v:861,high:1.4,small:[[-.238,1.174,-.785,2,611,28,34,.5,.9706,.1878],[-.664,.001,-.532,271,556,24,35,.5,.896,.1933],[-.698,.002,-.38,299,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,166,556,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,207,556,18,49,.5,.9404,.2707],[.876,.003,.46,507,611,28,23,.5,.8209,.1271],[.723,.002,.808,241,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},zp={file:"sail_fibreFarm_l1.2f41c0a0",w:512,h:608,v:450,high:1.021,small:[[.001,.002,.116,194,431,60,54,.5,.8526,.2983],[.057,0,.724,384,431,46,35,.5,.8206,.1933],[.407,.002,.288,162,349,68,64,.5,.8606,.3536],[.67,.001,.521,304,431,33,41,.5,.8849,.2265],[.72,0,.666,341,431,39,36,.5,.8489,.1989],[-.289,.976,-.492,258,431,42,52,.0952,.9808,.2873]]},Gp={file:"sail_fibreFarm_l2.877ff34d",w:576,h:640,v:501,high:1.132,small:[[.248,.306,.061,249,516,39,32,.5,.9688,.1768],[-.318,.002,.126,386,447,59,42,.5,.8133,.232],[-.846,.003,-.497,106,447,62,60,.5,.8633,.3315],[-.695,0,-.047,67,516,40,36,.5,.8456,.1989],[-.736,.005,.689,146,356,106,70,.5,.8074,.3867],[-.429,0,.719,292,516,32,32,.5,.8562,.1768],[-.39,0,.867,376,516,32,30,.5,.8467,.1657],[.044,.004,.784,328,447,54,47,.5,.846,.2596],[-.574,1.091,-.402,280,447,44,50,.0909,.98,.2762]]},Hp={file:"sail_fibreFarm_l3.bd79a3df",w:640,h:704,v:1236,high:1.67,small:[[-.701,.472,-.154,80,560,31,27,.5,.963,.1492],[.266,.004,.473,508,262,89,83,.5,.8622,.4585],[.56,.004,.877,2,379,64,70,.5,.8794,.3867],[-.415,.002,-.175,419,453,51,42,.5,.8362,.232],[-.293,.004,-.023,467,515,21,29,.5,.8869,.1602],[.189,.004,.115,115,560,22,27,.5,.8741,.1492],[.353,1.667,-.361,83,515,44,37,.0909,.973,.2044]]},Vp={file:"sail_fireStation_l1.030dccbf",w:576,h:640,v:294,high:1.781,small:[[-.58,0,-.564,28,262,65,108,.5,.9444,.5966],[-.374,.001,-.243,428,394,100,82,.5,.8444,.453],[-.631,.004,.483,2,262,22,128,.5,.9734,.7071],[-.493,.004,.528,97,262,29,107,.5,.9604,.5911],[-.381,.004,.748,386,394,38,90,.5,.9409,.4972],[-.577,.002,.757,271,570,34,35,.5,.8617,.1933],[-.188,.005,.785,309,570,31,35,.5,.872,.1933],[-.786,.002,.423,400,497,43,38,.5,.8442,.2099],[.205,1.772,.357,346,497,50,53,.08,.9811,.2928]]},Wp={file:"sail_fireStation_l2.47097bd9",w:768,h:800,v:669,high:2.233,small:[[-.648,0,-.695,398,454,38,76,.5,.9474,.4198],[-.746,.001,-.52,2,371,100,79,.5,.8385,.4364],[-.629,.003,-.062,618,271,37,82,.5,.9366,.453],[-.698,.002,-.161,677,271,10,80,.5,.9755,.4419],[-.79,.002,.263,106,371,77,78,.5,.8718,.4309],[-.686,.004,.522,659,271,14,82,.5,.9702,.453],[-.28,.004,.756,664,454,54,68,.5,.8935,.3757],[-.505,.002,.72,128,665,27,33,.5,.8788,.1823],[.731,.001,.676,398,665,24,29,.5,.8745,.1602],[.834,.001,.779,159,665,25,33,.5,.8861,.1823],[.531,.004,.723,634,665,29,27,.5,.843,.1492],[-.007,.001,.75,511,710,16,22,.5,.8782,.1215],[.223,2.226,.191,2,665,42,41,.0952,.9756,.2265]]},Xp={file:"sail_fireStation_l3.4f288f86",w:704,h:864,v:840,high:2.137,small:[[-.761,.003,-.802,572,262,78,87,.5,.8837,.4806],[-.893,.004,-.638,106,729,46,41,.5,.8468,.2265],[-.766,.003,-.261,481,262,87,88,.5,.8727,.4861],[-.484,.005,-.543,268,366,31,80,.5,.944,.4419],[-.813,.004,.223,342,535,71,60,.5,.8453,.3315],[-.429,.002,-.141,304,535,34,70,.5,.9309,.3867],[-.517,.001,.333,303,366,17,76,.5,.9632,.4198],[-.289,0,.516,263,729,40,37,.5,.8497,.2044],[-.05,.002,.472,70,366,26,81,.5,.9521,.4475],[-.008,.001,.625,477,774,24,23,.5,.8417,.1271],[-.756,-.023,.994,388,262,89,89,.5,.8715,.4917],[-1,0,.68,408,672,56,49,.5,.8473,.2707],[-.248,-.004,.998,209,729,50,38,.5,.8221,.2099],[.598,.004,.633,518,672,39,44,.5,.8764,.2431],[.526,.001,.939,156,729,49,40,.5,.834,.221],[.779,.004,.893,2,366,64,87,.5,.903,.4806],[.531,2.131,.063,561,672,34,44,.1176,.9773,.2431]]},qp={file:"sail_fishery_l1.a0e7e925",w:512,h:640,v:510,high:.946,small:[[-.901,.003,-.443,2,262,86,116,.5,.9045,.6408],[-.846,.003,.128,314,382,70,73,.5,.8745,.4033],[-.284,.003,-.154,206,530,28,33,.5,.8752,.1823],[-.053,.003,.124,289,530,28,32,.5,.8712,.1768],[.118,.001,.187,160,530,42,34,.5,.8294,.1878],[.354,.002,.173,129,530,27,35,.5,.8857,.1933],[.73,.004,.329,238,530,29,33,.5,.8715,.1823],[-.397,.004,.748,183,462,72,55,.5,.8291,.3038],[.294,0,.757,132,462,47,59,.5,.8915,.3259],[-.199,.816,-.402,388,382,49,66,.0816,.9848,.3646]]},Yp={file:"sail_fishery_l2.5b0303d9",w:576,h:576,v:615,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,506,422,28,33,.5,.8752,.1823],[-.053,.003,.124,20,480,28,32,.5,.8712,.1768],[.118,.001,.187,460,422,42,34,.5,.8294,.1878],[.357,0,.17,429,422,27,35,.5,.8857,.1933],[.73,.004,.329,538,422,29,33,.5,.8715,.1823],[-.397,.004,.748,466,342,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},$p={file:"sail_fishery_l3.05497ee4",w:576,h:608,v:759,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,526,422,28,33,.5,.8752,.1823],[-.053,.003,.124,2,481,28,32,.5,.8712,.1768],[.118,.001,.187,480,422,42,34,.5,.8294,.1878],[.417,.002,.11,153,481,27,27,.5,.8519,.1492],[.794,.002,.472,34,481,34,32,.5,.8487,.1768],[.661,.001,.918,466,342,58,56,.5,.8621,.3094],[.373,0,.912,128,517,23,20,.5,.824,.1105],[-.909,.003,.097,304,481,36,23,.5,.7791,.1271],[.502,.004,.428,404,422,72,51,.5,.8157,.2817],[-.397,.004,.748,2,422,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},Kp={file:"sail_fountain_l1.1fe5d23d",w:512,h:576,v:678,high:1.001,small:[[0,1.001,0,330,416,22,31,.5,.8387,.1713],[-.81,.002,-.788,440,262,51,63,.5,.8908,.348],[.802,.002,.808,2,416,52,62,.5,.8871,.3425],[0,.153,0,2,262,200,150,.5,1,.8286],[0,.715,0,206,262,130,110,.5,1,.6077]]},Zp={file:"sail_garden_l1.aa99ba3a",w:320,h:320,v:246,high:.287,small:[[-.199,0,-.262,2,134,52,54,.5,.963,.2983],[-.127,0,.107,58,134,69,45,.5,.9778,.2486],[.252,0,.189,245,2,51,61,.5,.9508,.337],[.17,0,-.096,148,2,93,81,.5,.9877,.4475]]},Jp={file:"sail_grandTemple_l1.6ed9f636",w:768,h:928,v:300,high:2.731,small:[[-1.017,.002,-.401,512,822,59,49,.5,.84,.2707],[-1.026,.004,.51,454,822,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,729,33,89,.5,.947,.4917],[-1.004,0,.785,708,599,32,90,.5,.9489,.4972],[-.476,.002,.827,575,822,52,39,.5,.8205,.2154],[.106,.002,.815,631,822,52,39,.5,.8205,.2154],[.651,.002,.861,320,822,59,61,.5,.8715,.337],[-.482,2.725,-.01,383,822,67,59,.0597,.9831,.3259]]},Qp={file:"sail_grandTemple_l2.b9e08755",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,134,882,59,49,.5,.84,.2707],[-1.026,.004,.51,2,882,54,55,.5,.8684,.3038],[-1.087,.001,-.737,822,585,33,89,.5,.947,.4917],[-1.004,0,.785,786,585,32,90,.5,.9489,.4972],[-.476,.002,.827,223,882,52,39,.5,.8205,.2154],[.106,.002,.815,279,882,52,39,.5,.8205,.2154],[.651,.002,.861,348,807,59,61,.5,.8715,.337],[-.734,.935,-.742,64,807,24,67,.5,.9851,.3701],[-.734,.989,.641,102,807,24,66,.5,.9848,.3646],[-.172,1.001,.672,60,882,22,51,.5,.9804,.2817],[.391,1.206,.672,197,882,22,43,.5,.9767,.2375],[.992,1.062,.672,482,807,22,58,.5,.9828,.3204],[-.482,2.725,-.01,411,807,67,59,.0597,.9831,.3259]]},jp={file:"sail_grandTemple_l3.092a8141",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,132,883,59,49,.5,.84,.2707],[-1.026,.004,.51,2,883,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,715,33,89,.5,.947,.4917],[-1.004,0,.785,846,585,32,90,.5,.9489,.4972],[-.476,.002,.827,247,883,52,39,.5,.8205,.2154],[.106,.002,.815,303,883,52,39,.5,.8205,.2154],[.651,.002,.861,354,808,59,61,.5,.8715,.337],[-.734,.97,-.734,816,585,26,94,.5,.9894,.5193],[-.734,1.314,-.406,60,883,20,50,.5,.98,.2762],[-.734,1.001,.641,484,585,26,100,.5,.99,.5524],[-.164,1.1,.672,221,883,22,48,.5,.9792,.2652],[.391,1.218,.672,488,808,22,58,.5,.9828,.3204],[.969,1.199,.672,195,883,22,49,.5,.9796,.2707],[-.482,2.725,-.01,417,808,67,59,.0597,.9831,.3259]]},t8={file:"sail_herbGarden_l1.cfbaf4b5",w:512,h:608,v:228,high:1.175,small:[[-.24,.004,.608,150,509,72,61,.5,.8459,.337],[.212,.002,.624,78,509,68,66,.5,.8648,.3646],[.635,.001,.455,291,509,33,34,.5,.8612,.1878],[.544,.002,.675,328,509,26,28,.5,.8614,.1547],[-.522,.676,-.227,226,509,47,58,.1745,.4638,.3204]]},e8={file:"sail_herbGarden_l2.ca9362cb",w:576,h:576,v:363,high:1.175,small:[[-.24,.004,.608,2,436,72,61,.5,.8459,.337],[.212,.002,.624,432,360,68,66,.5,.8648,.3646],[.635,.001,.455,485,436,33,34,.5,.8612,.1878],[.544,.002,.675,136,501,26,28,.5,.8614,.1547],[-.602,.004,-.285,201,436,47,48,.5,.8667,.2652],[-.594,.004,.348,252,436,47,45,.5,.8578,.2486],[-.435,.002,-.757,58,501,35,29,.5,.829,.1602],[.194,.002,.778,97,501,35,29,.5,.829,.1602],[-.522,.676,-.227,78,436,47,58,.1745,.4638,.3204]]},i8={file:"sail_herbGarden_l3.42324edb",w:576,h:672,v:615,high:1.412,small:[[-.09,1.08,-.64,371,589,23,22,.5,.7045,.1215],[.346,1.196,-.717,449,589,21,21,.5,.7857,.116],[-.817,.004,-.578,400,465,79,55,.5,.8138,.3038],[-.902,.001,-.317,2,540,42,45,.5,.8711,.2486],[-.638,.003,.071,156,376,61,85,.5,.9049,.4696],[-.58,.004,.237,492,540,22,28,.5,.8786,.1547],[-.618,.004,.59,265,465,79,65,.5,.8425,.3591],[-.244,.001,.669,56,465,75,70,.5,.8606,.3867],[.695,.004,.778,135,465,63,70,.5,.8811,.3867],[.548,.002,.804,518,540,18,27,.5,.8919,.1492],[.246,1.18,.402,48,540,46,43,.087,.9767,.2375]]},n8={file:"sail_house_t1.f1163f90",w:512,h:544,v:240,high:1.238,small:[[.23,.003,.532,127,448,37,41,.5,.8732,.2265],[.489,.001,.542,73,448,50,45,.5,.8498,.2486],[-.859,0,-.844,180,355,63,75,.1746,.9867,.4143]]},s8={file:"sail_house_t2.ff29da40",w:640,h:704,v:579,high:1.751,small:[[-.581,.003,-.497,181,561,44,45,.5,.8658,.2486],[-.489,.002,-.218,440,561,27,31,.5,.871,.1713],[-.423,.002,-.104,409,561,27,32,.5,.875,.1768],[.188,1.595,.5,2,561,61,56,.082,.9821,.3094]]},a8={file:"sail_house_t3.926ebc91",w:640,h:768,v:594,high:1.805,small:[[-.746,.005,-.555,598,542,31,44,.5,.8982,.2431],[-.73,.002,-.27,534,542,60,50,.5,.8408,.2762],[-.829,.002,.896,313,542,35,74,.5,.933,.4088],[.758,.989,.32,510,713,42,6,.0952,.8333,.0331]]},r8={file:"sail_house_t4.ec34cbf5",w:704,h:768,v:903,high:1.852,small:[[-.437,1.821,-.063,329,702,28,22,.5,.4773,.1215],[.503,1.833,-.085,195,702,29,24,.5,.5417,.1326],[-.763,.002,.118,104,627,27,36,.5,.8889,.1989],[-.799,.004,.315,566,554,30,42,.5,.8962,.232],[-.613,.001,.504,135,627,24,36,.5,.8989,.1989],[-.857,.002,.931,625,262,35,94,.5,.9472,.5193],[.735,.002,.476,561,702,34,17,.5,.7153,.0939],[-.642,.002,-.683,597,627,27,30,.5,.8667,.1657],[.75,1.531,-.094,202,472,56,70,.1071,.9857,.3867]]},o8={file:"sail_house_t5.c0d9fb4f",w:640,h:800,v:1281,high:1.775,small:[[-.431,1.468,-.272,538,676,26,21,.5,.7143,.116],[.908,1.423,-.244,422,676,26,22,.5,.7386,.1215],[-.924,.23,-.221,567,480,19,37,.5,.8919,.2044],[.229,.23,.932,590,480,19,37,.5,.8919,.2044],[-.893,.176,-.626,568,676,23,21,.5,.8324,.116],[-.709,0,-.67,595,676,23,21,.5,.8324,.116],[-.563,.002,-.308,479,586,27,26,.5,.8462,.1436],[-.789,.176,.207,333,545,43,34,.5,.8259,.1878],[-.388,.002,.306,46,545,43,36,.5,.8356,.1989],[-.156,.001,.304,180,586,24,30,.5,.8787,.1657],[-.752,.181,.814,285,586,62,28,.5,.7071,.1547],[.807,0,.33,208,586,23,30,.5,.8827,.1657],[.758,0,.609,2,545,40,37,.5,.8497,.2044],[.654,.004,.315,510,586,30,26,.5,.8323,.1436],[.182,1.769,-.189,346,480,51,45,.0784,.9778,.2486]]},l8={file:"sail_inn_l1.491ae566",w:576,h:576,v:363,high:1.099,small:[[-.604,.002,-.255,257,446,52,42,.5,.8333,.232],[-.195,.001,.718,140,358,100,66,.5,.8067,.3646],[.21,.004,.512,435,446,29,35,.5,.8789,.1933],[.474,.004,.698,313,446,38,40,.5,.867,.221],[-.394,.002,-.684,468,446,18,35,.5,.9166,.1933],[-.514,.606,-.258,80,446,48,52,.1917,.3538,.2873]]},h8={file:"sail_inn_l2.c4165321",w:576,h:640,v:432,high:1.416,small:[[.451,1.397,-.283,83,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,531,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,124,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,90,555,30,31,.5,.8594,.1713],[-.414,0,.391,373,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,282,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,62,555,24,33,.5,.8897,.1823],[-.522,.003,.046,483,493,44,36,.5,.8322,.1989],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},c8={file:"sail_inn_l3.f17bf793",w:576,h:672,v:582,high:1.416,small:[[.451,1.397,-.283,327,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,547,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,218,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,184,555,30,31,.5,.8594,.1713],[-.414,0,.391,437,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,346,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,156,555,24,33,.5,.8897,.1823],[-.314,1.314,-.471,394,594,17,19,.5,.7368,.105],[-.515,.002,.163,126,555,26,34,.5,.8859,.1878],[-.89,.002,.335,282,493,60,52,.5,.8469,.2873],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},d8={file:"sail_landmark_l0.0e7b904d",w:960,h:1152,v:378,high:.23,small:[]},f8={file:"sail_landmark_l1.d0379d33",w:1024,h:1088,v:1650,high:.523,small:[]},u8={file:"sail_landmark_l2.ad83fd67",w:1024,h:1216,v:2340,high:.919,small:[]},p8={file:"sail_landmark_l3.def46265",w:1024,h:1280,v:2340,high:1.365,small:[]},m8={file:"sail_landmark_l4.21b14b5f",w:1088,h:1280,v:3048,high:2.124,small:[]},g8={file:"sail_landmark_l5.ffdc9cb1",w:1088,h:1312,v:3198,high:2.347,small:[[0,2.328,0,146,992,54,64,.07407407407407407,1,.3536],[-1.24,.816,-1.24,204,992,54,64,.07407407407407407,1,.3536],[1.24,.816,1.24,262,992,54,64,.07407407407407407,1,.3536]]},_8={file:"sail_lantern_l1.2f2664b8",w:256,h:256,v:162,high:.121,small:[[0,.089,0,2,2,84,184,.5,.9837,1.0165]]},v8={file:"sail_market_l1.80412910",w:832,h:992,v:738,high:2.268,small:[[-.764,.166,.729,644,390,81,103,.5,.8983,.569],[.902,.091,.731,729,390,78,101,.5,.8998,.558],[-1.096,.003,-.685,91,850,28,40,.5,.897,.221],[-1.309,.003,-.194,288,785,61,53,.5,.8475,.2928],[-1.265,0,.601,55,850,32,42,.5,.8905,.232],[-1.045,.001,.869,2,850,49,44,.5,.8491,.2431],[-.59,.004,1.024,555,710,79,67,.5,.8472,.3701],[.459,.001,.951,366,850,33,33,.5,.857,.1823],[.676,.001,1.011,483,785,58,50,.5,.8456,.2762],[1.008,.001,1.015,123,850,42,40,.5,.855,.221],[-.989,.003,-1.046,545,785,53,46,.5,.8452,.2541],[-1.144,.2,-.149,2,710,57,71,.5,.893,.3922],[-1.131,.214,.405,78,785,62,60,.5,.8633,.3315],[.232,.215,.721,2,785,72,61,.5,.8459,.337],[.709,.211,.342,313,850,49,35,.5,.8103,.1933],[.242,.95,.834,638,710,44,67,.7909,.4164,.3701]]},x8={file:"sail_market_l2.3bacb569",w:896,h:1088,v:891,high:2.597,small:[[-.764,.166,.729,2,513,81,103,.5,.8983,.569],[.902,.091,.731,87,513,78,101,.5,.8998,.558],[-1.096,.003,-.685,707,867,28,40,.5,.897,.221],[-1.309,.003,-.194,68,867,61,53,.5,.8475,.2928],[-1.265,0,.601,671,867,32,42,.5,.8905,.232],[-1.045,.001,.869,583,867,49,44,.5,.8491,.2431],[-.59,.004,1.024,156,794,79,67,.5,.8472,.3701],[.459,.001,.951,236,931,33,33,.5,.857,.1823],[.676,.001,1.011,133,867,58,50,.5,.8456,.2762],[1.008,.001,1.015,739,867,42,40,.5,.855,.221],[-.989,.003,-1.046,303,867,53,46,.5,.8452,.2541],[-1.144,.2,-.149,378,715,57,71,.5,.893,.3922],[-1.131,.214,.405,2,867,62,60,.5,.8633,.3315],[.232,.215,.721,627,794,72,61,.5,.8459,.337],[.709,.211,.342,183,931,49,35,.5,.8103,.1933],[.242,.95,.834,239,794,44,67,.7909,.4164,.3701]]},M8={file:"sail_market_l3.e127526a",w:896,h:1056,v:867,high:2.61,small:[[-.748,.166,.713,2,513,81,103,.5,.8983,.569],[.917,.091,.716,87,513,78,101,.5,.8998,.558],[-1.081,.003,-.7,421,865,28,40,.5,.897,.221],[-1.294,.003,-.21,760,794,61,53,.5,.8475,.2928],[-1.25,0,.586,243,865,32,42,.5,.8905,.232],[-1.029,.001,.853,190,865,49,44,.5,.8491,.2431],[-.575,.004,1.008,269,794,79,67,.5,.8472,.3701],[.475,.001,.935,210,915,33,33,.5,.857,.1823],[.692,.001,.996,825,794,58,50,.5,.8456,.2762],[1.024,.001,.999,453,865,42,40,.5,.855,.221],[-.973,.003,-1.062,2,865,53,46,.5,.8452,.2541],[-1.129,.2,-.164,172,715,57,71,.5,.893,.3922],[-1.116,.214,.389,550,794,62,60,.5,.8633,.3315],[.248,.215,.705,474,794,72,61,.5,.8459,.337],[.725,.211,.326,795,865,49,35,.5,.8103,.1933],[.172,1.148,.719,248,620,58,87,.069,.9885,.4806]]},y8={file:"sail_mine_l1.86e24c5e",w:512,h:640,v:294,high:.867,small:[[-.346,.004,.284,405,434,54,52,.5,.8608,.2873],[-.84,.001,.215,254,507,74,49,.5,.8033,.2707],[.084,.004,-.052,132,560,30,35,.5,.8754,.1933],[.242,0,.891,332,507,40,39,.5,.8574,.2154],[.036,.002,.62,283,560,26,25,.5,.8448,.1381],[.602,.001,.843,226,560,24,31,.5,.8826,.1713],[.764,.001,.849,254,560,25,31,.5,.8787,.1713],[.16,.81,.363,294,434,57,63,.0702,.9841,.348]]},S8={file:"sail_mine_l2.16f76984",w:640,h:704,v:459,high:1.308,small:[[-.188,0,-.406,262,2,146,206,.5,.9903,1.138],[-.566,.001,.113,214,535,50,46,.5,.853,.2541],[-.57,0,.437,268,535,48,45,.5,.8551,.2486],[-.162,.004,-.205,83,634,30,29,.5,.8497,.1602],[-.172,0,.023,501,589,40,38,.5,.8537,.2099],[-.754,.001,-.746,474,473,74,57,.5,.8309,.3149],[-.014,.004,.631,2,634,22,31,.5,.8903,.1713],[-.01,0,.764,590,589,23,32,.5,.89,.1768],[.873,0,.818,117,634,23,29,.5,.8786,.1602],[-.147,.004,.467,183,634,22,22,.5,.8455,.1215],[-.051,.925,.184,545,589,41,38,.0976,.9737,.2099]]},w8={file:"sail_mine_l3.6814c35c",w:576,h:640,v:453,high:1.18,small:[[.039,.395,-.414,262,2,110,147,.5,.966,.8121],[-.515,.001,.164,376,2,108,123,.5,.8885,.6795],[-.919,.002,-.132,141,552,35,32,.5,.845,.1768],[-.726,0,.094,180,552,32,32,.5,.8562,.1768],[-.721,.004,.283,274,552,30,30,.5,.8547,.1657],[-.417,.002,-.63,308,552,34,30,.5,.8387,.1657],[-.55,.002,-.309,52,552,34,33,.5,.8533,.1823],[-.42,.004,.819,242,453,80,50,.5,.7928,.2762],[.039,.001,.875,326,453,66,45,.5,.8071,.2486],[.476,.004,.903,90,552,47,33,.5,.8061,.1823],[-.764,.004,-.838,160,508,64,38,.5,.7779,.2099],[.256,.004,.604,420,552,30,27,.5,.8385,.1492],[.787,.004,.87,216,552,54,32,.5,.7737,.1768],[.52,1.174,.098,454,552,35,27,.1143,.963,.1492]]},b8={file:"sail_pestControl_l1.c4e52937",w:512,h:640,v:228,high:1.182,small:[[-.632,.002,.28,313,506,60,54,.5,.8526,.2983],[-.382,.002,.562,2,581,26,30,.5,.8707,.1657],[-.173,.001,.646,242,506,67,58,.5,.8483,.3204],[.419,.001,.691,286,412,92,85,.5,.8612,.4696],[-.5,0,-.664,440,506,32,45,.5,.8978,.2486],[-.617,0,-.438,32,581,32,24,.5,.8083,.1326],[-.496,1.072,-.105,377,506,59,48,.8983,.9792,.2652]]},E8={file:"sail_pestControl_l2.6d896d90",w:576,h:576,v:333,high:1.175,small:[[-.489,.003,.719,2,360,87,72,.5,.8444,.3977],[-.56,.001,.337,289,436,33,33,.5,.857,.1823],[-.617,.004,-.285,203,436,47,41,.5,.8439,.2265],[-.465,.005,-.555,254,436,31,37,.5,.8789,.2044],[.163,0,.634,397,360,76,64,.5,.8456,.3536],[.467,.004,.69,135,436,30,45,.5,.9031,.2486],[-.522,.676,-.227,84,436,47,58,.1745,.4638,.3204]]},T8={file:"sail_pestControl_l3.80d0aa3d",w:512,h:608,v:258,high:1.568,small:[[-.396,.472,-.396,154,429,55,56,.5,.9643,.3094],[-.645,.004,.297,262,490,39,53,.5,.8974,.2928],[-.465,.004,.493,355,490,29,46,.5,.9078,.2541],[-.151,.003,.417,437,262,62,85,.5,.9035,.4696],[.22,.004,.444,305,490,46,51,.5,.8769,.2817],[.473,0,.449,388,490,40,46,.5,.8791,.2541],[.503,.003,.79,2,262,95,96,.5,.8733,.5303],[-.444,.004,-.596,432,490,22,33,.5,.897,.1823],[.759,.003,.296,282,548,20,26,.5,.8785,.1436],[.166,1.562,-.166,306,548,46,25,.087,.96,.1381]]},A8={file:"sail_plantation1_l1.cc8834a1",w:576,h:608,v:282,high:1.326,small:[[-.659,.002,-.731,145,518,34,32,.5,.8487,.1768],[-.627,.004,-.513,521,452,38,39,.5,.8636,.2154],[-.577,.004,.147,69,518,38,37,.5,.8562,.2044],[-.524,.004,.34,308,518,29,26,.5,.8369,.1436],[-.421,.002,-.837,183,518,26,32,.5,.8788,.1768],[-.228,0,.42,2,452,73,62,.5,.8465,.3425],[.078,.004,.411,2,518,29,39,.5,.8913,.2154],[-.79,.002,.919,314,358,85,73,.5,.8499,.4033],[-.401,.004,.916,111,518,30,34,.5,.8718,.1878],[.834,.004,.791,35,518,30,39,.5,.8882,.2154],[.663,.002,.81,277,518,27,27,.5,.8519,.1492],[.505,.002,.527,192,358,118,80,.5,.8135,.4419],[-.418,1.059,-.324,383,452,48,56,.0833,.9821,.3094]]},R8={file:"sail_plantation1_l2.fe163c7a",w:512,h:640,v:321,high:1.462,small:[[-.591,.002,-.429,148,457,43,62,.5,.9045,.3425],[-.563,.004,-.292,471,526,29,27,.5,.843,.1492],[-.54,.002,.263,264,526,27,28,.5,.8571,.1547],[-.53,.003,.413,2,573,20,25,.5,.8736,.1381],[-.469,.003,.645,2,526,45,43,.5,.8567,.2375],[.121,0,.598,154,363,148,81,.5,.7714,.4475],[-.015,.001,.758,236,526,24,29,.5,.8745,.1602],[.247,.002,.753,136,573,26,22,.5,.8236,.1215],[.443,.004,.76,110,573,22,23,.5,.8522,.1271],[.65,.004,.733,82,526,22,30,.5,.8867,.1657],[-.53,.689,-.211,195,457,44,62,.1864,.4742,.3425]]},C8={file:"sail_plantation1_l3.34bcc01b",w:640,h:768,v:534,high:1.959,small:[[-.955,.005,-.701,64,576,56,49,.5,.8473,.2707],[-.765,.001,-.727,229,576,50,47,.5,.8562,.2596],[-.792,.002,-.458,330,669,26,21,.5,.8152,.116],[-.688,.004,.098,70,629,21,33,.5,.9006,.1823],[-.678,0,.221,95,629,23,33,.5,.8933,.1823],[-.947,.004,.713,555,509,64,60,.5,.8593,.3315],[-.8,.002,.941,450,629,26,27,.5,.8563,.1492],[-.984,.001,.992,584,629,24,25,.5,.8544,.1381],[-.409,.004,.924,505,418,88,64,.5,.8231,.3536],[.082,.004,.868,124,576,63,49,.5,.8302,.2707],[.609,.004,.973,300,418,71,72,.5,.8711,.3977],[.147,1.963,-.139,571,576,48,40,.0833,.975,.221]]},P8={file:"sail_plantation2_l1.ca144d78",w:576,h:608,v:420,high:1.139,small:[[-.726,.003,-.298,2,262,94,111,.5,.8915,.6132],[-.343,.002,.257,166,377,84,77,.5,.8592,.4254],[-.479,.004,.604,278,464,72,58,.5,.8379,.3204],[.396,.004,.573,527,464,30,33,.5,.8679,.1823],[.592,.001,.568,2,527,33,31,.5,.8477,.1713],[.413,.002,.716,170,527,27,25,.5,.84,.1381],[.764,.002,.552,466,377,43,64,.5,.9075,.3536],[-.808,.001,-.535,299,527,24,24,.5,.8483,.1326],[-.806,.001,-.237,39,527,25,26,.5,.8554,.1436],[-.644,.002,.019,418,464,52,37,.5,.8108,.2044],[.324,1.084,.449,354,464,60,38,.0667,.9737,.2099]]},L8={file:"sail_plantation2_l2.4ea9df27",w:576,h:608,v:414,high:1.175,small:[[-.79,.002,.013,2,360,101,91,.5,.8585,.5027],[-.789,.001,.687,118,455,74,59,.5,.8366,.3259],[-.268,.004,.643,411,360,72,67,.5,.8597,.3701],[-.334,.004,.826,94,519,30,26,.5,.8323,.1436],[-.086,.004,.778,383,455,29,30,.5,.8587,.1657],[.393,.066,.584,512,455,28,28,.5,.8529,.1547],[.564,.004,.678,306,455,38,33,.5,.8388,.1823],[.648,.005,.434,348,455,31,31,.5,.8555,.1713],[-.533,0,.35,128,519,23,25,.5,.8592,.1381],[-.522,.676,-.227,196,455,47,58,.1745,.4638,.3204]]},D8={file:"sail_plantation2_l3.7b9fd0f5",w:576,h:640,v:678,high:1.352,small:[[-.718,.003,-.306,2,262,94,111,.5,.8915,.6132],[-.335,.002,.249,166,377,84,77,.5,.8592,.4254],[-.471,.004,.596,278,464,72,58,.5,.8379,.3204],[.404,.004,.565,527,464,30,33,.5,.8679,.1823],[.6,.001,.56,2,527,33,31,.5,.8477,.1713],[.421,.002,.708,170,527,27,25,.5,.84,.1381],[.772,.002,.544,490,377,43,64,.5,.9075,.3536],[-.801,.001,-.543,355,527,24,24,.5,.8483,.1326],[-.798,.001,-.245,39,527,25,26,.5,.8554,.1436],[-.636,.002,.011,418,464,52,37,.5,.8108,.2044],[.332,1.084,.441,354,464,60,38,.0667,.9737,.2099]]},I8={file:"sail_quarry_l1.6c5dc7ea",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},U8={file:"sail_quarry_l2.35bc4ccc",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},N8={file:"sail_quarry_l3.25ffe9e1",w:576,h:608,v:513,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,120,339,92,67,.5,.8239,.3701],[-.825,.003,.743,216,339,95,65,.5,.8129,.3591],[-.321,.004,.918,280,410,71,47,.5,.8026,.2596],[-.042,.004,.495,393,410,54,44,.5,.8355,.2431],[-.111,.001,.13,138,410,75,54,.5,.8193,.2983],[-.094,0,-.211,443,475,32,35,.5,.8686,.1933],[.6,.001,.81,31,520,25,31,.5,.8787,.1713],[.749,.001,.802,60,520,25,31,.5,.8787,.1713],[.602,.434,.772,355,410,34,45,.8765,.4644,.2486]]},F8={file:"sail_shipyard_l1.2c6241b9",w:512,h:512,v:396,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,356,82,50,.5,.788,.2762],[.723,.001,-.192,435,356,66,47,.5,.8153,.2596],[-.585,.003,-.329,472,421,28,29,.5,.8579,.1602],[-.287,.005,-.111,286,421,56,42,.5,.8219,.232],[-.856,.004,.305,368,356,63,50,.5,.8336,.2762],[-.714,.003,.511,402,421,28,32,.5,.8712,.1768],[-.683,.002,-.63,434,421,34,31,.5,.8439,.1713],[-.014,0,.744,2,262,123,90,.5,.8276,.4972],[.543,.663,-.566,346,421,52,35,.0962,.9714,.1933]]},O8={file:"sail_shipyard_l2.8e147ce6",w:512,h:576,v:570,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,149,475,28,29,.5,.8579,.1602],[-.287,.005,-.111,334,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,91,475,28,32,.5,.8712,.1768],[-.784,.004,-.544,394,428,54,38,.5,.8095,.2099],[-.219,0,.844,340,2,150,100,.5,.98,.5524],[.543,.663,-.566,452,428,52,35,.0962,.9714,.1933]]},k8={file:"sail_shipyard_l3.82d79070",w:576,h:576,v:672,high:1.026,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,499,428,28,29,.5,.8579,.1602],[-.287,.005,-.111,233,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,441,428,28,32,.5,.8712,.1768],[-.784,.004,-.544,293,428,54,38,.5,.8095,.2099],[-.188,0,.938,340,2,186,111,.5,.982,.6132],[.543,.663,-.566,351,428,52,35,.0962,.9714,.1933]]},B8={file:"sail_shrine_l1.9dce47c8",w:512,h:640,v:588,high:1.602,small:[[-.323,1.135,-.059,442,524,22,27,.5,.8889,.1492],[-.625,.001,-.321,272,524,24,33,.5,.8897,.1823],[-.577,.002,.335,300,524,26,33,.5,.8824,.1823],[-.246,.004,.586,232,451,55,54,.5,.8637,.2983],[-.284,1.594,-.02,359,451,59,45,.0847,.9778,.2486]]},z8={file:"sail_shrine_l2.bd5e2100",w:576,h:640,v:699,high:1.624,small:[[-.33,1.187,-.049,193,558,21,27,.5,.6667,.1492],[-.718,.002,-.743,283,452,52,48,.5,.8542,.2652],[-.63,.002,-.327,436,516,27,32,.5,.875,.1768],[-.575,.002,.337,467,516,27,32,.5,.875,.1768],[-.262,.003,.587,158,452,53,50,.5,.8576,.2762],[-.297,1.627,-.015,339,452,55,45,.0727,.9778,.2486]]},G8={file:"sail_shrine_l3.b2c8dbd4",w:576,h:704,v:702,high:1.81,small:[[-.322,1.258,-.069,2,621,22,27,.5,.2222,.1492],[-.984,.153,-.375,140,621,18,22,.5,.8182,.1215],[-.986,.153,.514,162,621,17,22,.5,.8182,.1215],[-.702,.004,-.759,338,454,54,53,.5,.8634,.2928],[-.619,.001,-.331,428,581,25,32,.5,.8825,.1768],[-.567,.002,.329,457,581,27,32,.5,.875,.1768],[-.25,.004,.598,396,454,55,53,.5,.8611,.2928],[.581,.001,.603,488,581,25,32,.5,.8825,.1768],[-.279,1.794,-.026,517,581,47,31,.1064,.9677,.1713]]},H8={file:"sail_smithy_l1.09d288a2",w:576,h:640,v:360,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,521,454,38,48,.5,.8892,.2652],[.208,.003,.807,438,531,28,33,.5,.8752,.1823],[.446,.002,.905,282,454,52,62,.5,.8871,.3425],[.809,.001,.488,2,531,50,46,.5,.853,.2541],[.701,.004,.315,536,531,22,25,.5,.864,.1381],[.816,.004,.743,2,581,21,25,.5,.8688,.1381],[-.876,.003,-.667,338,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,214,531,26,37,.5,.8951,.2044],[-.531,0,-.68,56,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,470,531,44,33,.5,.817,.1823],[-.191,.001,.253,459,454,58,50,.5,.8456,.2762],[-.522,.689,-.563,411,454,44,54,.1636,.4333,.2983]]},V8={file:"sail_smithy_l2.8506abb8",w:576,h:672,v:417,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,106,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,354,454,52,62,.5,.8871,.3425],[.809,.001,.488,179,531,50,46,.5,.853,.2541],[.701,.004,.315,535,589,22,25,.5,.864,.1381],[.816,.004,.743,2,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,488,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,391,531,26,37,.5,.8951,.2044],[-.531,0,-.68,233,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,489,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,410,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,2,531,52,54,.5,.8704,.2983],[-.522,.689,-.563,58,531,44,54,.1636,.4333,.2983]]},W8={file:"sail_smithy_l3.6c9383e0",w:576,h:704,v:495,high:1.333,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,131,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,414,454,52,62,.5,.8871,.3425],[.809,.001,.488,204,531,50,46,.5,.853,.2541],[.701,.004,.315,80,627,22,25,.5,.864,.1381],[.816,.004,.743,106,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,2,531,69,54,.5,.8326,.2983],[-.558,.002,-.833,416,531,26,37,.5,.8951,.2044],[-.531,0,-.68,258,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,541,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,470,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,75,531,52,54,.5,.8704,.2983],[-.449,1.123,-.434,354,454,56,63,.0714,.9841,.348]]},X8={file:"sail_statue_l1.4df79f3e",w:320,h:352,v:144,high:.517,small:[[.006,.517,.1,2,2,115,164,.5,.9573,.906]]},q8={file:"sail_theatre_l1.70a1db8b",w:704,h:864,v:393,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,111,733,43,48,.1442,.425,.2652]]},Y8={file:"sail_theatre_l2.240a3020",w:704,h:864,v:411,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,57,733,43,48,.1442,.425,.2652]]},$8={file:"sail_theatre_l3.da64b9ac",w:768,h:800,v:651,high:1.027,small:[[-1.293,.004,.555,680,2,29,83,.5,.9489,.4585],[-1.28,.004,-.431,713,2,30,80,.5,.9455,.4419],[-1.366,.003,-.579,424,536,44,56,.5,.8921,.3094],[-.884,.002,-.987,395,655,51,49,.5,.8596,.2707],[.715,0,1.098,380,536,40,60,.5,.9073,.3315],[-.968,.003,.772,558,536,86,54,.5,.7948,.2983],[-.898,0,1.187,472,536,82,56,.5,.8107,.3094],[-1.12,.466,-.207,450,655,43,48,.1442,.425,.2652]]},K8={file:"sail_watchtower_l1.d8cc94fe",w:384,h:448,v:324,high:1.684,small:[[.203,.001,.304,230,328,24,33,.5,.8897,.1823],[-.006,0,.26,2,2,43,186,.5,.9839,1.0275],[.047,1.671,-.047,258,328,53,31,.0755,.9677,.1713]]},Z8={file:"sail_watchtower_l2.007db83b",w:384,h:352,v:324,high:1.684,small:[[.203,.001,.304,230,245,24,33,.5,.8897,.1823],[.058,.002,.282,315,245,27,30,.5,.8667,.1657],[.047,1.671,-.047,258,245,53,31,.0755,.9677,.1713]]},J8={file:"sail_watchtower_l3.9b9a8d39",w:384,h:352,v:294,high:1.684,small:[[.059,.002,.284,168,247,26,28,.5,.8614,.1547],[.203,.001,.304,140,247,24,31,.5,.8826,.1713],[.055,1.671,-.055,83,247,53,32,.0755,.9688,.1768]]},Q8={file:"sail_weaver_l1.b81461e4",w:576,h:608,v:288,high:1.193,small:[[.77,0,.785,359,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,41,527,30,33,.5,.8679,.1823],[-.317,.004,.188,266,452,55,64,.5,.885,.3536],[-.165,.002,.403,2,527,35,35,.5,.8583,.1933],[-.862,.004,.502,376,452,46,58,.5,.8917,.3204],[-.828,.004,.801,325,452,47,61,.5,.8951,.337],[-.556,.002,.857,501,452,43,40,.5,.852,.221],[.507,.003,.387,196,359,87,84,.5,.8667,.464],[-.5,1.123,-.406,426,452,51,46,.0784,.9783,.2541]]},j8={file:"sail_weaver_l2.3201e3c9",w:576,h:672,v:489,high:1.212,small:[[.77,0,.785,433,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,529,533,30,33,.5,.8679,.1823],[-.317,.004,.188,396,452,55,64,.5,.885,.3536],[-.165,.002,.403,490,533,35,35,.5,.8583,.1933],[-.862,.004,.502,506,452,46,58,.5,.8917,.3204],[-.828,.004,.801,455,452,47,61,.5,.8951,.337],[-.556,.002,.857,369,533,43,40,.5,.852,.221],[.507,.003,.387,270,359,87,84,.5,.8667,.464],[-.811,.003,-.79,196,359,70,85,.5,.8922,.4696],[-.162,.004,.873,2,533,72,58,.5,.8379,.3204],[-.5,1.123,-.406,160,533,51,46,.0784,.9783,.2541]]},tm={file:"sail_weaver_l3.2a42da26",w:640,h:672,v:753,high:1.492,small:[[.778,0,.777,433,359,44,79,.5,.9235,.4364],[-.635,.004,-.662,323,527,30,33,.5,.8679,.1823],[-.309,.004,.18,266,452,55,64,.5,.885,.3536],[-.157,.002,.396,284,527,35,35,.5,.8583,.1933],[-.854,.004,.495,376,452,46,58,.5,.8917,.3204],[-.821,.004,.793,325,452,47,61,.5,.8951,.337],[-.548,.002,.849,108,527,43,40,.5,.852,.221],[.515,.003,.379,270,359,87,84,.5,.8667,.464],[-.803,.003,-.798,196,359,70,85,.5,.8922,.4696],[-.154,.004,.865,426,452,72,58,.5,.8379,.3204],[.196,1.489,-.345,229,527,51,37,.098,.973,.2044]]},em={file:"sail_woodcutter_l1.8475f471",w:512,h:608,v:186,high:1.091,small:[[-.754,.004,-.531,356,357,105,74,.5,.8195,.4088],[-.18,0,.266,68,516,40,40,.5,.861,.221],[.031,.005,.254,112,516,31,38,.5,.8821,.2099],[-.759,.003,.559,42,444,69,66,.5,.863,.3646],[-.25,.004,.817,395,444,89,58,.5,.8028,.3204],[.407,.001,.585,260,357,92,76,.5,.8447,.4198],[-.328,.957,-.359,2,516,62,58,.0806,.9828,.3204]]},im={file:"sail_woodcutter_l2.b5c83d3d",w:576,h:640,v:381,high:1.091,small:[[-.818,.001,-.608,356,357,99,71,.5,.822,.3922],[-.546,.002,-.54,126,514,68,49,.5,.818,.2707],[-.318,.001,-.905,238,572,33,25,.5,.8112,.1381],[-.836,0,-.109,198,514,48,44,.5,.8518,.2431],[-.831,.004,.284,475,514,46,32,.5,.8038,.1768],[-.759,.003,.559,2,444,69,66,.5,.863,.3646],[-.23,0,.793,421,444,90,58,.5,.8007,.3204],[-.169,.003,.29,250,514,37,41,.5,.8732,.2265],[.035,.005,.258,384,514,31,39,.5,.8851,.2154],[.414,0,.203,291,514,48,41,.5,.841,.2265],[.415,.001,.593,260,357,92,72,.5,.8361,.3977],[.563,.002,.866,2,514,76,54,.5,.817,.2983],[-.328,.97,-.359,75,444,62,59,.0806,.9831,.3259]]},nm={file:"sail_woodcutter_l3.2ae291c3",w:576,h:640,v:507,high:1.088,small:[[-.849,.001,-.576,166,357,99,70,.5,.8194,.3867],[-.577,.002,-.509,2,507,68,46,.5,.8061,.2541],[-.334,.001,-.889,85,557,33,27,.5,.8252,.1492],[-.844,.004,-.105,114,507,47,42,.5,.8476,.232],[-.854,.004,.291,300,507,46,32,.5,.8038,.1768],[-.774,.003,.575,349,357,69,66,.5,.863,.3646],[-.246,0,.808,68,443,90,58,.5,.8007,.3204],[-.19,.004,.299,258,507,38,39,.5,.8636,.2154],[.018,.001,.275,221,507,33,40,.5,.882,.221],[.369,0,.53,422,357,116,66,.5,.7776,.3646],[.532,.002,.898,482,443,76,50,.5,.8024,.2762],[-.391,1.008,-.297,2,443,62,60,.0806,.9833,.3315]]},sm={sail_barracks_l1:Ep,sail_barracks_l2:Tp,sail_barracks_l3:Ap,sail_bathhouse_l1:Rp,sail_bathhouse_l2:Cp,sail_bathhouse_l3:Pp,sail_clinic_l1:Lp,sail_clinic_l2:Dp,sail_clinic_l3:Ip,sail_depot_l1:Up,sail_depot_l2:Np,sail_depot_l3:Fp,sail_farm_l1:Op,sail_farm_l2:kp,sail_farm_l3:Bp,sail_fibreFarm_l1:zp,sail_fibreFarm_l2:Gp,sail_fibreFarm_l3:Hp,sail_fireStation_l1:Vp,sail_fireStation_l2:Wp,sail_fireStation_l3:Xp,sail_fishery_l1:qp,sail_fishery_l2:Yp,sail_fishery_l3:$p,sail_fountain_l1:Kp,sail_garden_l1:Zp,sail_grandTemple_l1:Jp,sail_grandTemple_l2:Qp,sail_grandTemple_l3:jp,sail_herbGarden_l1:t8,sail_herbGarden_l2:e8,sail_herbGarden_l3:i8,sail_house_t1:n8,sail_house_t2:s8,sail_house_t3:a8,sail_house_t4:r8,sail_house_t5:o8,sail_inn_l1:l8,sail_inn_l2:h8,sail_inn_l3:c8,sail_landmark_l0:d8,sail_landmark_l1:f8,sail_landmark_l2:u8,sail_landmark_l3:p8,sail_landmark_l4:m8,sail_landmark_l5:g8,sail_lantern_l1:_8,sail_market_l1:v8,sail_market_l2:x8,sail_market_l3:M8,sail_mine_l1:y8,sail_mine_l2:S8,sail_mine_l3:w8,sail_pestControl_l1:b8,sail_pestControl_l2:E8,sail_pestControl_l3:T8,sail_plantation1_l1:A8,sail_plantation1_l2:R8,sail_plantation1_l3:C8,sail_plantation2_l1:P8,sail_plantation2_l2:L8,sail_plantation2_l3:D8,sail_quarry_l1:I8,sail_quarry_l2:U8,sail_quarry_l3:N8,sail_shipyard_l1:F8,sail_shipyard_l2:O8,sail_shipyard_l3:k8,sail_shrine_l1:B8,sail_shrine_l2:z8,sail_shrine_l3:G8,sail_smithy_l1:H8,sail_smithy_l2:V8,sail_smithy_l3:W8,sail_statue_l1:X8,sail_theatre_l1:q8,sail_theatre_l2:Y8,sail_theatre_l3:$8,sail_watchtower_l1:K8,sail_watchtower_l2:Z8,sail_watchtower_l3:J8,sail_weaver_l1:Q8,sail_weaver_l2:j8,sail_weaver_l3:tm,sail_woodcutter_l1:em,sail_woodcutter_l2:im,sail_woodcutter_l3:nm},am=""+new URL("kinds-sky-CTfXxGVE.bin",import.meta.url).href,rm={file:"sky_barracks_l1.f744845b",w:576,h:672,v:639,high:1.239,small:[[-.849,.001,-.53,2,568,49,40,.5,.834,.221],[-.84,.004,-.164,158,568,47,35,.5,.8171,.1933],[-.099,.001,.189,458,568,33,27,.5,.8252,.1492],[.157,.003,.179,113,509,44,46,.5,.8687,.2541],[.016,0,.711,314,369,48,72,.5,.9094,.3977],[.252,.004,.819,116,568,38,39,.5,.8636,.2154],[.574,.001,.879,238,568,24,29,.5,.8745,.1602],[.725,.001,.888,209,568,25,30,.5,.8747,.1657],[-.334,.882,.014,55,568,57,40,.0702,.975,.221]]},om={file:"sky_barracks_l2.bf999904",w:640,h:768,v:1392,high:1.564,small:[[.259,.003,.093,227,549,44,40,.5,.849,.221],[.029,0,.053,176,549,23,41,.5,.9141,.2265],[.523,.004,.168,275,549,29,40,.5,.894,.221],[.507,.002,.45,137,596,35,31,.5,.84,.1713],[.862,.001,.853,422,596,25,28,.5,.8657,.1547],[.661,.001,.792,47,596,50,34,.5,.8012,.1878],[-.277,0,.105,176,596,32,29,.5,.8414,.1602],[-.033,1.526,-.264,513,479,59,44,.0678,.9773,.2431]]},lm={file:"sky_barracks_l3.ecaac93f",w:704,h:832,v:1656,high:1.588,small:[[.188,1.371,-.609,2,699,18,21,.5,.9524,.116],[.408,1.371,-.389,22,670,15,24,.5,.9583,.1326],[-.675,.001,.347,536,582,42,39,.5,.8513,.2154],[.171,.001,.833,251,670,17,23,.5,.8783,.1271],[.285,.001,.84,24,699,24,21,.5,.8267,.116],[.435,.004,.862,420,496,30,52,.5,.9162,.2873],[.658,0,.838,114,699,23,20,.5,.824,.1105],[.76,.005,.826,272,670,24,23,.5,.8417,.1271],[.153,.244,.175,396,582,34,43,.5,.8874,.2375],[-.231,.197,.153,52,699,22,21,.5,.8381,.116],[-.533,.234,.424,78,699,14,21,.5,.8838,.116],[-.053,.234,.92,626,670,14,22,.5,.8891,.1215],[.097,.245,.524,670,633,27,27,.5,.8519,.1492],[.281,1.55,-.484,602,582,53,38,.0755,.9737,.2099]]},hm={file:"sky_bathhouse_l1.cfe653af",w:512,h:544,v:576,high:.954,small:[[-.648,0,-.797,238,430,48,49,.5,.8669,.2707],[-.807,.004,-.115,304,357,54,58,.5,.8752,.3204],[-.855,.001,.386,362,357,74,52,.5,.8146,.2873],[-.334,0,-.17,447,430,23,32,.5,.89,.1768],[-.101,.002,-.11,290,430,60,45,.5,.8231,.2486],[.302,.004,-.099,440,357,46,51,.5,.8769,.2817],[.681,.003,-.126,474,430,20,27,.5,.883,.1492],[.548,.003,.475,415,430,28,36,.5,.8856,.1989],[-.383,.887,-.617,354,430,57,42,.9298,.9762,.232]]},cm={file:"sky_bathhouse_l2.7bc2d7b8",w:512,h:608,v:729,high:.957,small:[[-.845,.002,.833,162,474,27,35,.5,.8857,.1933],[.829,.003,.663,193,474,28,35,.5,.8823,.1933],[.88,0,.081,225,474,20,32,.5,.9013,.1768],[-.648,0,-.797,288,419,48,49,.5,.8669,.2707],[-.807,.004,-.115,329,346,54,58,.5,.8752,.3204],[-.855,.001,.386,429,346,74,52,.5,.8146,.2873],[-.334,0,-.17,249,474,23,32,.5,.89,.1768],[-.101,.002,-.11,340,419,60,45,.5,.8231,.2486],[.302,.004,-.099,2,419,46,51,.5,.8769,.2817],[.681,.003,-.126,418,474,20,27,.5,.883,.1492],[.548,.003,.475,130,474,28,36,.5,.8856,.1989],[-.383,.887,-.617,69,474,57,42,.9298,.9762,.232]]},dm={file:"sky_bathhouse_l3.7bddd749",w:640,h:736,v:2115,high:1.308,small:[[.639,.976,.415,536,581,10,16,.5,.875,.0884],[.134,.003,.077,416,519,28,26,.5,.8415,.1436],[.123,.004,.877,588,417,30,44,.5,.9009,.2431],[-.849,.001,-.905,502,262,17,75,.5,.9627,.4143],[.903,.002,.878,480,262,18,76,.5,.9616,.4198],[-.549,.004,-.826,300,474,30,36,.5,.8789,.1989],[-.717,.004,-.806,212,519,30,29,.5,.8497,.1602],[-.342,0,-.162,561,417,23,45,.5,.9218,.2486],[-.102,.004,-.097,494,417,63,47,.5,.823,.2596],[-.807,.004,-.115,396,353,54,59,.5,.8773,.3259],[-.863,.001,.394,454,353,74,54,.5,.8215,.2983],[-.828,.005,.816,81,519,31,32,.5,.86,.1768],[.305,0,-.109,532,353,48,54,.5,.8793,.2983],[.652,.128,.855,380,519,32,27,.5,.963,.1492],[.172,1.308,-.57,584,519,46,24,.087,.9583,.1326]]},fm={file:"sky_clinic_l1.7d912521",w:576,h:640,v:288,high:1.356,small:[[.09,1.046,.465,131,573,30,24,.5,.9583,.1326],[.078,.459,.563,266,503,62,50,.5,.98,.2762],[-.147,.002,.53,152,503,52,66,.5,.8939,.3646],[.29,.003,.593,332,503,36,48,.5,.8942,.2652],[-.513,.001,.462,2,573,25,33,.5,.8861,.1823],[-.353,.001,.482,474,503,33,35,.5,.8651,.1933],[-.664,.004,.199,511,503,39,35,.5,.8446,.1933],[.641,.002,.679,101,573,26,31,.5,.8748,.1713],[.516,.005,.52,31,573,31,33,.5,.8642,.1823],[.676,.004,.539,431,503,39,40,.5,.864,.221],[-.668,.005,-.367,66,573,31,32,.5,.86,.1768],[-.57,1.32,-.133,208,503,54,60,.0741,.9833,.3315]]},um={file:"sky_clinic_l2.5c0bb675",w:576,h:704,v:459,high:1.372,small:[[.184,1.046,.371,438,615,30,24,.5,.4583,.1326],[.078,.459,.563,318,503,62,50,.5,.98,.2762],[-.147,.002,.53,152,503,52,66,.5,.8939,.3646],[.29,.003,.593,384,503,36,48,.5,.8942,.2652],[-.513,.001,.462,375,573,25,33,.5,.8861,.1823],[-.353,.001,.482,290,573,33,35,.5,.8651,.1933],[.641,.002,.679,37,615,26,31,.5,.8748,.1713],[.516,.005,.52,404,573,31,33,.5,.8642,.1823],[.676,.004,.539,533,503,39,40,.5,.864,.221],[-.668,.005,-.367,2,615,31,32,.5,.86,.1768],[-.668,.004,-.523,131,615,29,30,.5,.8587,.1657],[-.663,.003,.186,327,573,44,34,.5,.8224,.1878],[-.643,.004,.346,92,651,22,20,.5,.83,.1105],[.516,.002,.632,486,615,18,21,.5,.861,.116],[-.57,1.32,-.133,208,503,54,60,.0741,.9833,.3315]]},pm={file:"sky_clinic_l3.1972571d",w:576,h:704,v:861,high:1.658,small:[[.34,1.046,.215,291,614,30,24,.5,-.3333,.1326],[-.14,.002,.522,152,503,52,66,.5,.8939,.3646],[.298,.003,.585,314,503,36,48,.5,.8942,.2652],[-.505,.001,.455,321,573,25,33,.5,.8861,.1823],[-.345,.001,.474,111,573,33,35,.5,.8651,.1933],[-.656,.004,.192,148,573,39,35,.5,.8446,.1933],[.649,.002,.671,516,573,26,31,.5,.8748,.1713],[.523,.005,.512,350,573,31,33,.5,.8642,.1823],[.683,.004,.531,413,503,39,40,.5,.864,.221],[-.66,.005,-.375,385,573,31,32,.5,.86,.1768],[.032,1.626,-.032,456,503,50,39,.5,.9744,.2154],[-.566,.836,-.629,325,614,14,24,.5,.9583,.1326],[-.535,.861,.371,254,614,14,25,.5,.96,.1381],[.842,.804,.357,272,614,15,25,.5,.96,.1381],[-.652,.001,-.535,343,614,24,24,.5,.8483,.1326],[-.647,.004,.342,413,614,22,23,.5,.8522,.1271],[-.563,1.32,-.141,208,503,54,60,.0741,.9833,.3315]]},mm={file:"sky_depot_l1.f9a4c805",w:512,h:544,v:108,high:.971,small:[[.523,.765,-.227,115,262,58,85,.5,.9412,.4696],[-.812,.001,-.54,262,2,92,130,.5,.9092,.7182],[-.355,.002,-.552,280,466,26,37,.5,.8951,.2044],[-.16,.004,.5,186,466,47,38,.5,.8316,.2099],[.423,.002,.538,294,385,60,66,.5,.8794,.3646],[.683,.002,.548,374,466,27,34,.5,.8824,.1878],[-.852,.004,.684,237,466,39,38,.5,.8568,.2099],[-.831,.003,.846,310,466,28,35,.5,.8823,.1933],[-.682,.003,.854,342,466,28,35,.5,.8823,.1933],[-.586,.001,.953,425,466,16,29,.5,.9076,.1602],[-.359,.001,.961,405,466,16,30,.5,.9107,.1657],[.342,.004,.955,463,466,14,27,.5,.9096,.1492],[.576,.004,.955,445,466,14,29,.5,.9159,.1602],[-.281,.928,-.102,140,466,42,44,.0952,.9773,.2431]]},gm={file:"sky_depot_l2.0ff8b7be",w:512,h:640,v:558,high:1.556,small:[[-.508,.447,-.398,194,262,114,102,.5,.8922,.5635],[.059,1.556,-.02,53,453,44,52,.5,.9038,.2873],[.879,0,.082,446,262,40,82,.5,.9634,.453],[-.504,.001,.894,348,453,16,35,.5,.9234,.1933],[-.206,.002,.909,304,453,18,37,.5,.9211,.2044],[.157,.002,.913,326,453,18,36,.5,.9189,.1989],[.524,.001,.89,368,453,16,34,.5,.9212,.1878],[-.625,.001,-.586,27,510,24,25,.5,.8544,.1381],[-.618,.004,.231,2,510,21,26,.5,.8738,.1436],[-.424,.004,.268,101,453,46,52,.5,.8792,.2873],[-.088,.004,.276,55,510,22,25,.5,.864,.1381],[-.02,.005,.391,81,510,31,25,.5,.8208,.1381],[.301,.001,.34,116,510,24,21,.5,.8267,.116],[.39,.004,.364,424,453,29,30,.5,.8587,.1657],[.789,0,.312,457,453,32,29,.5,.8414,.1602],[.402,.919,-.02,2,453,47,53,.0851,.9811,.2928]]},_m={file:"sky_depot_l3.bc86cf31",w:576,h:640,v:1602,high:1.818,small:[[-.109,.293,-.453,153,424,58,38,.5,.9737,.2099],[-.475,.004,-.705,262,2,96,146,.5,.9159,.8065],[.631,0,.087,398,351,42,56,.5,.8964,.3094],[.792,.002,.267,444,351,9,52,.5,.9646,.2873],[-.824,.001,-.723,457,351,50,42,.5,.839,.232],[-.912,.001,-.624,422,534,17,18,.5,.8444,.0994],[-.893,.004,-.513,34,534,22,20,.5,.83,.1105],[-.928,0,-.373,160,534,15,19,.5,.8653,.105],[-.92,0,.244,443,534,15,18,.5,.8578,.0994],[-.908,0,.912,179,534,15,19,.5,.8653,.105],[.748,.004,.924,462,534,14,17,.5,.8565,.0939],[-.632,.001,-.344,431,504,16,22,.5,.8782,.1215],[-.908,.001,.459,456,466,33,30,.5,.8427,.1657],[-.894,0,.676,412,466,40,31,.5,.8206,.1713],[-.588,0,.185,60,534,15,20,.5,.872,.1105],[-.499,.003,.225,451,504,20,21,.5,.8495,.116],[.79,.002,.64,511,351,52,40,.5,.825,.221],[.718,0,.227,475,504,22,21,.5,.8381,.116],[-.316,.002,.941,289,504,34,23,.5,.7896,.1271],[-.601,0,.906,86,504,32,25,.5,.816,.1381],[.448,.002,.954,122,504,35,25,.5,.8016,.1381],[.021,.004,.979,499,534,14,15,.5,.8373,.0829],[.283,0,.978,480,534,15,16,.5,.84,.0884],[.406,.982,-.219,2,601,63,6,.0635,.8333,.0331]]},vm={file:"sky_farm_l1.a2d0f59d",w:512,h:608,v:1638,high:.989,small:[[-.456,.001,.175,228,262,42,74,.5,.9216,.4088],[-.147,.003,.796,131,346,44,62,.5,.9026,.3425],[.024,.003,.874,42,467,44,41,.5,.8527,.2265],[-.546,.003,-.712,2,467,36,42,.5,.879,.232],[-.789,0,-.703,172,417,48,46,.5,.8583,.2541],[.469,.173,.726,183,467,32,28,.5,.8357,.1547],[.333,.002,.855,145,467,34,32,.5,.8488,.1768],[.44,.834,-.44,90,467,51,40,.0784,.975,.221]]},xm={file:"sky_farm_l2.5db36e84",w:640,h:736,v:3660,high:1.158,small:[[-.411,.59,-.136,192,262,30,73,.5,.8767,.4033],[.734,.663,.719,2,558,38,16,.5,.9375,.0884],[-.074,.561,.566,157,521,32,32,.5,.9063,.1768],[.102,.002,.765,114,358,76,58,.5,.8297,.3204],[-.72,.002,-.808,94,521,27,33,.5,.8788,.1823],[-.82,.002,-.579,474,480,34,34,.5,.8576,.1878],[-.557,.003,.073,125,521,28,33,.5,.8752,.1823],[-.409,.002,.097,193,521,26,31,.5,.8748,.1713],[-.227,.003,.122,463,425,45,40,.5,.846,.221],[-.87,.003,.698,512,480,28,34,.5,.8788,.1878],[-.862,.004,.877,556,425,38,38,.5,.86,.2099],[-.672,0,.867,512,425,40,39,.5,.8574,.2154],[.864,1.093,-.755,223,521,45,17,.0889,.9412,.0939]]},Mm={file:"sky_farm_l3.08b67f79",w:640,h:768,v:4164,high:1.588,small:[[.043,1.512,-.488,79,530,36,25,.5,.96,.1381],[-.668,.447,-.371,58,434,72,48,.5,.9792,.2652],[.477,.836,-.211,268,262,74,88,.5,.9886,.4861],[.309,.74,.699,152,530,24,24,.5,.9583,.1326],[.637,.74,.652,130,488,40,34,.5,.9118,.1878],[-.176,.395,.152,2,434,52,50,.5,.98,.2762],[-.441,.089,.012,557,262,28,68,.5,.9559,.3757],[-.613,.005,.266,57,488,31,35,.5,.872,.1933],[-.469,0,.461,416,434,32,45,.5,.8978,.2486],[.566,0,.176,346,262,24,88,.5,.9545,.4861],[.436,.166,-.124,134,434,26,46,.5,.9157,.2541],[.607,.004,.096,366,530,22,18,.5,.8111,.0994],[.348,.002,.855,237,373,26,56,.5,.9307,.3094],[.769,.004,.852,267,373,21,54,.5,.9393,.2983],[-.751,.001,.037,383,488,25,31,.5,.8787,.1713],[-.603,0,.045,412,488,23,31,.5,.8865,.1713],[-.653,.004,.868,119,530,29,25,.5,.8304,.1381],[-.505,.002,.892,174,488,35,34,.5,.8541,.1878],[-.339,.002,.902,92,488,34,35,.5,.8617,.1933],[-.169,.001,.884,439,488,33,31,.5,.8477,.1713],[.457,1.183,-.535,2,488,51,38,.0784,.9737,.2099]]},ym={file:"sky_fibreFarm_l1.3fe3b50a",w:512,h:608,v:285,high:.982,small:[[-.34,0,-.817,403,502,32,39,.5,.8821,.2154],[-.754,.001,-.746,353,262,74,80,.5,.8795,.4419],[-.409,.003,.815,130,432,94,66,.5,.8176,.3646],[-.855,.191,-.059,439,502,38,30,.5,.8,.1657],[-.834,.191,.166,202,557,29,23,.5,.7391,.1271],[-.839,.001,.558,262,432,58,52,.5,.8515,.2873],[-.089,.003,-.083,355,502,44,40,.5,.849,.221],[-.319,.606,-.73,319,502,32,51,.1156,.5029,.2817]]},Sm={file:"sky_fibreFarm_l2.38fdf20a",w:576,h:608,v:372,high:.982,small:[[.549,.936,-.361,300,485,26,33,.5,.9697,.1823],[-.34,0,-.817,72,485,32,39,.5,.8821,.2154],[-.754,.001,-.746,258,262,74,80,.5,.8795,.4419],[-.409,.003,.815,408,353,94,66,.5,.8176,.3646],[-.895,.242,.559,506,353,52,52,.5,.75,.2873],[-.835,.003,.733,212,485,28,35,.5,.8823,.1933],[.601,.004,.918,145,485,29,37,.5,.8854,.2044],[.779,.004,.908,178,485,30,36,.5,.8789,.1989],[.248,.004,.908,44,540,30,31,.5,.8594,.1713],[.416,0,.924,273,485,23,34,.5,.8965,.1878],[.457,.708,.535,2,429,52,52,.5,.8846,.2873],[-.313,.191,-.922,38,485,30,50,.5,.82,.2762],[-.196,.003,-.081,330,485,37,33,.5,.8424,.1823],[.089,.002,-.233,371,485,35,33,.5,.8497,.1823],[-.039,0,.015,410,485,32,33,.5,.8606,.1823],[-.319,.606,-.73,2,485,32,51,.1156,.5029,.2817]]},wm={file:"sky_fibreFarm_l3.9cab2627",w:576,h:640,v:888,high:1.375,small:[[.547,1.064,-.363,435,485,27,29,.5,.931,.1602],[.307,.872,-.494,506,353,30,58,.5,.9138,.3204],[-.34,0,-.817,500,429,32,39,.5,.8821,.2154],[-.754,.001,-.746,258,262,74,80,.5,.8795,.4419],[-.409,.003,.815,408,353,94,66,.5,.8176,.3646],[-.895,.242,.559,2,429,52,52,.5,.75,.2873],[-.835,.003,.733,69,485,28,35,.5,.8823,.1933],[.601,.004,.918,2,485,29,37,.5,.8854,.2044],[.779,.004,.908,35,485,30,36,.5,.8789,.1989],[.248,.004,.908,401,485,30,31,.5,.8594,.1713],[.416,0,.924,130,485,23,34,.5,.8965,.1878],[.457,.708,.535,58,429,52,52,.5,.8846,.2873],[-.313,.191,-.922,394,429,30,50,.5,.82,.2762],[-.155,.002,-.087,336,262,52,80,.5,.9125,.4419],[-.015,0,-.008,157,485,32,33,.5,.8606,.1823],[-.312,.001,-.274,466,485,24,26,.5,.86,.1436],[-.319,.606,-.73,358,429,32,51,.1156,.5029,.2817],[-.039,1.362,-.484,193,485,46,33,.087,.9697,.1823]]},bm={file:"sky_fireStation_l1.e17191a2",w:576,h:672,v:837,high:1.175,small:[[-.007,.002,.827,2,262,76,120,.5,.9177,.6629],[.67,.004,.83,80,555,38,39,.5,.8636,.2154],[.52,.002,.808,404,555,34,29,.5,.8331,.1602],[.318,.004,.323,366,386,38,96,.5,.9446,.5303],[-.565,.004,.362,75,600,22,25,.5,.864,.1381],[-.428,.004,.326,101,600,22,25,.5,.864,.1381],[-.253,.001,.456,332,487,42,54,.5,.8926,.2983],[-.497,1.098,-.339,378,487,50,52,.08,.9808,.2873]]},Em={file:"sky_fireStation_l2.e0be4ba0",w:576,h:704,v:1017,high:1.446,small:[[.098,1.121,-.25,346,600,21,20,.5,.95,.1105],[.001,.002,.82,2,262,76,120,.5,.9177,.6629],[.677,.004,.823,124,555,38,39,.5,.8636,.2154],[.528,.002,.8,2,600,34,29,.5,.8331,.1602],[.326,.004,.315,366,386,38,96,.5,.9446,.5303],[-.557,.004,.354,186,600,22,25,.5,.864,.1381],[-.42,.004,.319,212,600,22,25,.5,.864,.1381],[-.246,.001,.449,238,487,42,56,.5,.8964,.3094],[.044,.001,.425,432,487,42,50,.5,.884,.2762],[-.489,1.098,-.347,378,487,50,52,.08,.9808,.2873]]},Tm={file:"sky_fireStation_l3.5561ab64",w:640,h:672,v:951,high:1.508,small:[[.062,1.154,-.222,310,565,25,23,.5,.9565,.1271],[-.007,.002,.827,522,2,76,120,.5,.9177,.6629],[.67,.004,.83,515,464,38,39,.5,.8636,.2154],[.52,.002,.808,420,527,34,29,.5,.8331,.1602],[.318,.004,.323,184,363,38,96,.5,.9446,.5303],[-.565,.004,.362,2,565,22,25,.5,.864,.1381],[-.428,.004,.326,28,565,22,25,.5,.864,.1381],[-.253,.001,.456,112,464,42,56,.5,.8964,.3094],[.036,.001,.433,252,464,42,50,.5,.884,.2762],[-.558,.001,.808,42,464,66,58,.5,.8503,.3204],[-.588,.004,-.802,226,363,46,66,.5,.9048,.3646],[-.71,.002,-.594,489,565,26,21,.5,.8152,.116],[.302,.002,.839,519,565,26,20,.5,.806,.1105],[.115,1.492,-.279,557,464,46,35,.087,.9714,.1933]]},Am={file:"sky_fishery_l1.e38bc348",w:512,h:640,v:180,high:1.033,small:[[-.457,0,-.598,262,2,130,180,.5,.8833,.9944],[-.805,0,-.672,350,393,90,74,.5,.8438,.4088],[-.839,.002,-.192,2,480,68,64,.5,.8606,.3536],[-.176,.004,-.374,76,548,29,41,.5,.8966,.2265],[-.145,.005,-.219,145,548,31,40,.5,.888,.221],[-.112,.003,.378,180,548,36,36,.5,.8589,.1989],[.172,0,.523,109,548,32,41,.5,.8878,.2265],[.36,0,.546,384,548,28,29,.5,.8579,.1602],[.538,.003,.575,262,548,37,34,.5,.8471,.1878],[-.854,.004,.229,220,548,38,36,.5,.8522,.1989],[-.885,.004,.666,422,262,88,90,.5,.8742,.4972],[-.651,.003,.948,460,548,44,25,.5,.7584,.1381],[.535,0,.949,416,548,40,29,.5,.8083,.1602],[-.233,-.014,.995,303,548,37,32,.5,.8375,.1768],[.237,-.008,.997,344,548,36,31,.5,.8361,.1713],[.458,.984,.385,2,548,70,54,.0571,.9815,.2983]]},Rm={file:"sky_fishery_l2.d3d0fd25",w:640,h:768,v:456,high:1.413,small:[[.189,1.348,-.354,250,670,30,27,.5,.963,.1492],[-.449,0,-.605,262,2,130,212,.5,.9009,1.1711],[-.046,.001,-.555,2,462,58,80,.5,.9035,.4419],[-.805,0,-.672,146,462,90,74,.5,.8438,.4088],[-.835,.003,-.204,64,462,78,76,.5,.8668,.4198],[-.176,.004,-.374,275,616,29,41,.5,.8966,.2265],[-.145,.005,-.219,308,616,31,40,.5,.888,.221],[-.651,.003,.948,284,670,44,25,.5,.7584,.1381],[.535,0,.949,2,670,40,29,.5,.8083,.1602],[-.233,-.014,.995,536,616,37,32,.5,.8375,.1768],[.237,-.008,.997,577,616,36,31,.5,.8361,.1713],[-.12,.003,.386,438,616,36,36,.5,.8589,.1989],[-.028,.002,.524,343,616,27,37,.5,.8919,.2044],[.154,.004,.565,210,703,22,20,.5,.83,.1105],[.349,.004,.713,102,546,80,64,.5,.8381,.3536],[.273,.05,.453,572,546,38,52,.5,.8977,.2873],[-.776,.004,.213,2,546,96,66,.5,.8139,.3646],[-.503,.003,.362,374,616,28,37,.5,.8886,.2044],[-.874,.003,.741,406,616,28,37,.5,.8886,.2044],[-.874,.002,.851,94,703,18,21,.5,.861,.116],[-.786,.004,.844,332,670,21,23,.5,.8574,.1271],[.221,1.367,.443,2,616,61,50,.0656,.98,.2762]]},Cm={file:"sky_fishery_l3.c4efe282",w:576,h:704,v:483,high:1.409,small:[[-.262,.37,-.871,179,262,96,126,.5,.9921,.6961],[-.582,.001,-.809,109,262,66,128,.5,.9322,.7071],[-.417,.863,-.177,2,599,26,32,.5,.8788,.1768],[-.88,.002,-.78,405,549,27,34,.5,.8824,.1878],[-.762,0,-.082,304,407,82,72,.5,.8528,.3977],[-.628,.002,.316,436,549,34,34,.5,.8576,.1878],[-.448,.003,.307,474,549,28,34,.5,.8788,.1878],[-.878,.003,.737,275,549,28,36,.5,.8856,.1989],[-.862,.004,.487,32,599,30,24,.5,.8183,.1326],[-.367,0,.808,101,599,17,23,.5,.8783,.1271],[.323,.003,.845,188,599,19,22,.5,.8618,.1215],[.822,0,.842,211,599,16,21,.5,.8724,.116],[-.76,0,.874,506,549,39,34,.5,.84,.1878],[-.89,.001,.851,249,599,16,20,.5,.866,.1105],[.384,.002,.515,121,485,76,58,.5,.8297,.3204],[.326,.004,.221,201,485,38,58,.5,.9083,.3204],[.094,.002,.32,307,549,26,36,.5,.8922,.1989],[.133,.001,.453,66,599,24,24,.5,.8483,.1326],[.665,0,.897,377,262,70,106,.5,.9136,.5856],[.513,1.304,.128,2,549,61,46,.0656,.9783,.2541]]},Pm={file:"sky_fountain_l1.16de4440",w:512,h:576,v:738,high:.625,small:[[-.711,.293,.289,432,504,14,22,.5,.9545,.1215],[-.289,.293,.711,450,504,14,22,.5,.9545,.1215],[-.734,.293,-.281,468,504,14,22,.5,.9545,.1215],[.281,.293,.734,486,504,14,22,.5,.9545,.1215],[-.258,.293,-.758,2,535,14,22,.5,.9545,.1215],[.758,.293,.258,20,535,14,22,.5,.9545,.1215],[.016,.625,-.016,2,262,118,155,.5,.8194,.8563],[-.816,.002,-.762,431,262,34,59,.5,.918,.3259],[.762,.002,.816,469,262,34,59,.5,.918,.3259],[.016,.166,-.016,124,262,230,150,.5,1,.8286]]},Lm={file:"sky_garden_l1.9271d9e3",w:320,h:320,v:222,high:.255,small:[[-.084,0,.072,62,134,59,70,.5,.9714,.3867],[-.098,0,-.223,214,2,56,84,.5,.9762,.464],[.23,0,.105,2,134,56,82,.5,.9756,.453],[.328,0,-.328,148,2,62,85,.5,.9765,.4696],[-.081,.002,-.028,41,220,18,22,.5,.8673,.1215],[.017,.003,.132,125,134,20,34,.5,.9071,.1878]]},Dm={file:"sky_grandTemple_l1.0b42dd32",w:896,h:1024,v:1839,high:2.08,small:[[-1.408,.159,-.377,666,806,21,41,.5,.9512,.2265],[-1.404,.159,.393,691,806,17,40,.5,.95,.221],[-.436,.159,1.377,430,806,27,44,.5,.9318,.2431],[-.492,.159,-1.242,780,750,26,48,.5,.9375,.2652],[-.934,.004,-.445,480,856,21,29,.5,.8869,.1602],[-.928,.004,.342,779,856,22,28,.5,.8786,.1547],[-1.029,.001,1.025,461,806,41,43,.5,.8679,.2375],[-.633,1.773,-.57,602,806,60,42,.0667,.9762,.232]]},Im={file:"sky_grandTemple_l2.ba80358f",w:960,h:1184,v:2241,high:2.577,small:[[-.668,2.641,.082,188,968,14,34,.5,.9412,.1878],[-.27,.606,.246,528,704,36,87,.5,.9885,.4806],[-.047,.606,.375,104,704,58,97,.5,.9897,.5359],[.078,.606,.594,568,704,36,87,.5,.9885,.4806],[.105,.606,.84,608,704,36,87,.5,.9885,.4806],[-.789,.077,.789,823,806,34,50,.5,.8,.2762],[-1.398,.153,-1.305,48,968,16,37,.5,.973,.2044],[-1.402,.153,-.777,68,968,16,37,.5,.973,.2044],[-1.402,.153,.191,88,968,16,37,.5,.973,.2044],[-1.391,.153,1.391,108,968,16,37,.5,.973,.2044],[-.184,.153,1.41,128,968,16,37,.5,.973,.2044],[.805,.153,1.398,148,968,16,37,.5,.973,.2044],[1.305,.153,1.398,168,968,16,37,.5,.973,.2044],[-1.01,.004,-.803,683,968,22,26,.5,.8692,.1436],[-.995,.003,.104,380,968,20,27,.5,.883,.1492],[-1.385,.153,.615,856,968,19,23,.5,.913,.1271],[-.605,.153,1.395,879,968,20,23,.5,.913,.1271],[.222,.004,.914,709,968,21,26,.5,.8738,.1436],[.997,.003,.956,274,968,20,28,.5,.8871,.1547],[-.078,.001,.398,206,968,24,30,.5,.8787,.1657],[-.69,.004,.409,404,968,38,27,.5,.803,.1492],[-.307,.004,.791,446,968,38,27,.5,.803,.1492],[-.68,2.552,-.836,861,806,68,50,.0588,.98,.2762]]},Um={file:"sky_grandTemple_l3.560c2921",w:1024,h:1248,v:2709,high:3.024,small:[[-.352,.689,.242,738,719,36,83,.5,.988,.4585],[-.129,.689,.246,898,719,36,77,.5,.987,.4254],[.105,.689,.324,420,719,58,89,.5,.9888,.4917],[.188,.689,.594,818,719,36,81,.5,.9877,.4475],[.18,.689,.867,778,719,36,83,.5,.988,.4585],[-.945,.089,.945,938,719,38,72,.5,.8333,.3977],[-1.512,.134,-1.402,110,943,22,46,.5,.9783,.2541],[-.762,.134,-1.371,136,943,22,46,.5,.9783,.2541],[-1.5,.134,-.766,162,943,22,46,.5,.9783,.2541],[-1.512,.134,.598,188,943,22,46,.5,.9783,.2541],[-1.496,.134,1.488,214,943,22,46,.5,.9783,.2541],[-.621,.134,1.52,240,943,22,46,.5,.9783,.2541],[.105,.134,1.496,266,943,22,46,.5,.9783,.2541],[.781,.134,1.484,292,943,22,46,.5,.9783,.2541],[1.395,.134,1.504,318,943,22,46,.5,.9783,.2541],[-1.023,.001,-.969,511,1040,16,24,.5,.8883,.1326],[-.973,0,.153,901,1040,18,23,.5,.873,.1271],[-1.075,.004,.414,831,993,21,28,.5,.8829,.1547],[-.096,.003,.534,782,993,20,29,.5,.891,.1602],[.191,.004,1.039,806,993,21,29,.5,.8869,.1602],[.933,.004,1.094,126,1040,21,27,.5,.8785,.1492],[-1.058,.002,-1.301,531,1040,34,24,.5,.7983,.1326],[-.253,.002,.503,123,1071,34,20,.5,.758,.1105],[-.108,.003,.772,367,1040,36,25,.5,.7968,.1381],[1.306,.003,1.061,569,1040,36,24,.5,.7883,.1326],[-.672,2.756,-.766,348,993,52,34,.0769,.9706,.1878]]},Nm={file:"sky_herbGarden_l1.b1f37448",w:576,h:704,v:375,high:1.15,small:[[.328,1.107,-.219,212,629,26,23,.5,.9565,.1271],[-.902,.102,-.465,2,522,84,57,.5,.8596,.3149],[-.786,.002,-.155,158,583,35,33,.5,.8497,.1823],[.172,.004,.801,281,583,39,29,.5,.8124,.1602],[.764,.001,.849,536,522,33,43,.5,.8902,.2375],[-.597,.003,.05,118,583,36,34,.5,.8506,.1878],[.026,.002,.095,79,583,35,35,.5,.8583,.1933],[-.043,.004,.524,2,448,71,70,.5,.8674,.3867],[.416,.004,.858,400,363,72,78,.5,.8795,.4309],[-.615,.077,.729,2,583,73,42,.5,.9286,.232],[-.873,.077,.721,131,448,75,62,.5,.9194,.3425],[-.618,1.094,-.499,282,522,58,49,.069,.9796,.2707]]},Fm={file:"sky_herbGarden_l2.a2386e7b",w:640,h:736,v:1044,high:1.15,small:[[.328,1.107,-.219,206,606,26,23,.5,.9565,.1271],[-.889,.003,-.806,485,519,28,39,.5,.8944,.2154],[.029,.003,.831,64,519,62,48,.5,.8292,.2652],[.613,.37,.863,437,519,44,41,.5,.9512,.2265],[-.597,.003,.05,556,519,36,34,.5,.8506,.1878],[.026,.002,.095,517,519,35,35,.5,.8583,.1933],[-.043,.004,.524,564,363,71,70,.5,.8674,.3867],[.416,.004,.858,400,363,72,78,.5,.8795,.4309],[-.615,.077,.729,360,519,73,42,.5,.9286,.232],[-.873,.077,.721,62,448,75,62,.5,.9194,.3425],[-.618,1.094,-.499,2,519,58,49,.069,.9796,.2707]]},Om={file:"sky_herbGarden_l3.25b25232",w:640,h:800,v:2148,high:1.557,small:[[.32,1.107,-.211,497,609,26,23,.5,.9565,.1271],[-.897,.003,-.798,532,519,28,39,.5,.8944,.2154],[.021,.003,.838,2,519,62,48,.5,.8292,.2652],[.605,.37,.871,421,519,44,41,.5,.9512,.2265],[-.381,.004,.873,199,571,30,30,.5,.8547,.1657],[-.604,.003,.057,2,571,36,34,.5,.8506,.1878],[.018,.002,.103,564,519,35,35,.5,.8583,.1933],[-.051,.004,.532,564,363,71,70,.5,.8674,.3867],[.408,.004,.865,400,363,72,78,.5,.8795,.4309],[-.623,.077,.736,298,519,73,42,.5,.9286,.232],[-.881,.077,.729,62,448,75,62,.5,.9194,.3425],[.797,.587,.422,375,519,42,42,.5,.9286,.232],[-.306,1.532,-.366,469,519,59,40,.0678,.975,.221]]},km={file:"sky_house_t1.e41878ed",w:512,h:608,v:330,high:1.291,small:[[.226,.003,.528,324,494,45,41,.5,.8498,.2265],[.482,.004,.612,373,494,38,29,.5,.8166,.1602],[-.39,.523,-.231,269,494,51,54,.5,.8726,.2983],[-.358,.003,-.915,415,494,20,22,.5,.8564,.1215],[.919,.003,.362,439,494,20,22,.5,.8564,.1215],[-.948,.003,-.333,463,494,20,22,.5,.8564,.1215],[.333,.003,.948,487,494,20,22,.5,.8564,.1215],[-.944,.003,.342,2,554,20,22,.5,.8564,.1215],[-.342,.003,.944,26,554,20,22,.5,.8564,.1215],[-.887,0,.879,296,397,54,61,.0741,.9836,.337]]},Bm={file:"sky_house_t2.29c84db8",w:640,h:704,v:1293,high:1.774,small:[[.525,1.217,-.072,565,262,58,48,.5,.6875,.2652],[-.41,1.207,-.063,360,262,75,67,.5,.9104,.3701],[.438,0,.554,46,362,32,40,.5,.885,.221],[.631,.001,.56,82,362,33,40,.5,.882,.221],[-.784,0,-.771,246,550,20,21,.5,.8495,.116],[.772,0,.787,270,550,19,21,.5,.8552,.116],[-.75,0,.75,439,262,68,65,.0588,.9846,.3591]]},zm={file:"sky_house_t3.c2eb5499",w:768,h:832,v:2118,high:1.997,small:[[-.197,1.525,-.229,473,453,105,55,.5,.9818,.3038],[.469,1.336,.055,161,453,70,64,.5,.9844,.3536],[-.798,.003,-.073,334,525,53,42,.5,.8305,.232],[-.66,.001,.675,643,525,50,30,.5,.7747,.1657],[-.293,.001,.324,697,525,24,28,.5,.87,.1547],[.481,.002,.581,725,525,26,27,.5,.8563,.1492],[.62,.001,.595,2,579,25,27,.5,.8607,.1492],[-.996,.587,-.387,583,525,20,33,.5,.9697,.1823],[-.125,.281,.547,391,525,22,38,.5,.9737,.2099],[.855,.255,.527,559,525,20,34,.5,.9706,.1878],[.464,0,-.792,471,579,30,23,.5,.8104,.1271]]},Gm={file:"sky_house_t4.f9fd64d7",w:768,h:800,v:2232,high:1.859,small:[[.656,1.167,-.188,503,262,70,62,.5,.9839,.3425],[-.021,.587,-.943,433,262,45,74,.5,.9865,.4088],[.893,.663,.174,362,262,43,98,.5,.898,.5414],[-.313,.447,-.703,577,262,54,62,.5,.9839,.3425],[-.038,1.188,-.575,666,458,15,31,.5,.9174,.1713],[.177,.903,.456,580,395,24,48,.5,.9242,.2652],[.806,.532,.405,610,458,36,35,.5,.8549,.1933],[-.824,.167,-.762,487,395,28,53,.5,.9223,.2928],[-.559,.004,-.679,685,458,29,31,.5,.8632,.1713],[-.419,.001,.275,594,506,25,29,.5,.8703,.1602],[-.263,.001,.337,718,458,25,31,.5,.8787,.1713],[-.436,0,.643,226,571,35,26,.5,.8092,.1436],[.514,0,.521,613,571,23,23,.5,.847,.1271],[.718,.004,.583,580,571,29,24,.5,.8233,.1326],[-.545,0,.103,396,678,15,18,.5,.8578,.0994],[-.9,.234,-.241,62,602,14,22,.5,.8891,.1215],[-.888,.234,.209,80,602,14,22,.5,.8891,.1215],[-.216,.234,.881,98,602,14,22,.5,.8891,.1215],[.244,.234,.904,116,602,14,22,.5,.8891,.1215],[-.515,1.355,-.079,134,602,14,22,.5,.8891,.1215],[.55,1.037,.02,152,602,14,22,.5,.8891,.1215],[.111,1.354,-.557,519,395,50,49,.08,.9796,.2707]]},Hm={file:"sky_house_t5.4188e7fa",w:768,h:864,v:2874,high:1.746,small:[[.051,1.11,-.668,130,262,98,82,.5,.9878,.453],[-.455,1.025,-.412,355,422,42,46,.5,.9783,.2541],[.174,1.092,.225,614,482,30,34,.5,.9706,.1878],[.672,1.186,-.078,449,422,42,44,.5,.9773,.2431],[-.581,.003,.018,131,563,20,25,.5,.8736,.1381],[-.34,.005,.195,688,527,31,28,.5,.84,.1547],[-.169,.002,.196,100,563,27,26,.5,.8462,.1436],[-.807,.17,.635,214,527,38,29,.5,.8166,.1602],[.748,.001,.474,155,563,33,25,.5,.8112,.1381],[.62,.168,.829,211,563,35,24,.5,.7933,.1326],[-.119,.166,.193,723,527,17,27,.5,.963,.1492],[-.492,.123,-.152,192,563,15,25,.5,.8976,.1381],[-.877,.221,-.873,230,643,14,20,.5,.878,.1105],[-.877,.221,.158,248,643,14,20,.5,.878,.1105],[-.877,.221,.877,266,643,14,20,.5,.878,.1105],[-.147,.221,.873,284,643,14,20,.5,.878,.1105],[.244,.221,.873,302,643,14,20,.5,.878,.1105],[.865,.221,.885,320,643,14,20,.5,.878,.1105],[.297,1.607,-.297,292,422,59,48,.0678,.9792,.2652]]},Vm={file:"sky_inn_l1.b57cda05",w:576,h:672,v:357,high:1.325,small:[[-.546,.003,.35,309,554,28,35,.5,.8823,.1933],[-.499,.002,.57,423,554,26,26,.5,.8508,.1436],[-.257,.002,.718,453,554,26,26,.5,.8508,.1436],[-.233,0,.53,173,554,62,40,.5,.795,.221],[-.296,.002,.335,476,476,52,54,.5,.8704,.2983],[.28,.001,.349,2,554,49,46,.5,.8557,.2541],[.274,.002,.64,55,554,60,46,.5,.827,.2541],[.122,.002,.597,513,554,26,25,.5,.8448,.1381],[.302,.002,.839,483,554,26,26,.5,.8508,.1436],[.518,.002,.634,363,476,59,58,.5,.8648,.3204],[.797,0,.445,387,554,32,27,.5,.8296,.1492],[.758,.001,.797,341,554,24,30,.5,.8787,.1657],[-.698,.816,-.379,426,476,46,56,.1565,.5429,.3094]]},Wm={file:"sky_inn_l2.86b93d1a",w:640,h:704,v:1209,high:1.571,small:[[-.449,.134,.504,413,478,44,44,.5,.8409,.2431],[-.521,.002,.251,59,550,27,36,.5,.8889,.1989],[-.389,.003,.757,207,550,28,34,.5,.8788,.1878],[-.1,.004,.451,90,550,64,36,.5,.7656,.1989],[-.219,.004,.661,270,593,21,21,.5,.8438,.116],[-.065,.004,.674,593,550,22,23,.5,.8522,.1271],[.33,0,.279,486,478,46,42,.5,.8505,.232],[.361,.004,.506,536,478,64,42,.5,.799,.232],[.655,.001,.271,428,550,25,29,.5,.8703,.1602],[.662,.004,.432,353,550,30,31,.5,.8594,.1713],[.742,.003,.653,387,550,37,31,.5,.8323,.1713],[.328,0,.773,220,478,48,48,.5,.8642,.2652],[.107,.004,.783,269,550,22,32,.5,.8938,.1768],[.625,.001,.804,295,550,24,32,.5,.8863,.1768],[.087,1.546,-.22,158,550,45,35,.0889,.9714,.1933]]},Xm={file:"sky_inn_l3.07a3e271",w:640,h:704,v:1203,high:1.571,small:[[-.25,1.177,-.398,363,619,22,16,.5,.8125,.0884],[-.457,.134,.512,413,478,44,44,.5,.8409,.2431],[-.528,.002,.259,59,550,27,36,.5,.8889,.1989],[-.397,.003,.764,207,550,28,34,.5,.8788,.1878],[-.108,.004,.459,90,550,64,36,.5,.7656,.1989],[-.227,.004,.668,257,593,21,21,.5,.8438,.116],[-.072,.004,.682,593,550,22,23,.5,.8522,.1271],[.322,0,.287,486,478,46,42,.5,.8505,.232],[.353,.004,.514,536,478,64,42,.5,.799,.232],[.647,.001,.279,428,550,25,29,.5,.8703,.1602],[.654,.004,.44,353,550,30,31,.5,.8594,.1713],[.734,.003,.661,387,550,37,31,.5,.8323,.1713],[.32,0,.781,220,478,48,48,.5,.8642,.2652],[.099,.004,.791,269,550,22,32,.5,.8938,.1768],[.617,.001,.812,295,550,24,32,.5,.8863,.1768],[.08,1.546,-.212,158,550,45,36,.0889,.9722,.1989]]},qm={file:"sky_landmark_l0.353afd54",w:1024,h:928,v:486,high:.23,small:[]},Ym={file:"sky_landmark_l1.bb3b991d",w:1024,h:1056,v:966,high:.651,small:[]},$m={file:"sky_landmark_l2.5a1b3591",w:1024,h:1184,v:2886,high:1.181,small:[]},Km={file:"sky_landmark_l3.714ea604",w:1024,h:1280,v:3276,high:1.773,small:[]},Zm={file:"sky_landmark_l4.71c568cb",w:1088,h:1344,v:5940,high:2.558,small:[]},Jm={file:"sky_landmark_l5.f26a48de",w:1216,h:1344,v:5454,high:2.207,small:[[0,2.143,0,600,518,252,210,.5,1,1.1601],[-1.34,1.057,-1.34,470,965,54,64,.07407407407407407,1,.3536],[1.34,1.057,1.34,528,965,54,64,.07407407407407407,1,.3536],[1.34,1.133,-1.34,586,965,54,64,.07407407407407407,1,.3536],[-1.34,.942,1.34,644,965,54,64,.07407407407407407,1,.3536]]},Qm={file:"sky_lantern_l1.b64929b3",w:256,h:256,v:102,high:.067,small:[[-.006,.064,.01,2,2,75,187,.5,.9198,1.033]]},jm={file:"sky_market_l1.0d292acd",w:704,h:832,v:597,high:1.31,small:[[-.844,.172,.516,185,607,54,52,.5,.9808,.2873],[-.92,.004,.084,117,607,64,59,.5,.8569,.3259],[-.428,.004,.905,250,518,96,74,.5,.8341,.4088],[.013,.003,.471,243,607,78,50,.5,.7976,.2762],[.314,.004,.162,458,681,38,33,.5,.8388,.1823],[.619,0,.592,416,607,50,46,.5,.853,.2541],[.05,.003,1.071,579,607,37,43,.5,.8791,.2375],[.328,0,1.086,470,607,48,46,.5,.8583,.2541],[.628,.002,1.072,325,607,51,49,.5,.8596,.2707],[.878,.003,1.087,620,607,37,43,.5,.8791,.2375],[-.19,.003,-1.044,661,607,36,43,.5,.8819,.2375],[-1.088,.262,-.947,28,607,85,69,.5,.9855,.3812],[-1.074,.262,-.824,79,518,82,78,.5,.9231,.4309],[-1.096,.262,-.643,522,607,53,44,.5,.8864,.2431],[-.801,.262,-.66,2,681,34,40,.5,.875,.221],[-.156,1.193,-.469,165,518,81,75,.0494,.9867,.4143]]},t6={file:"sky_market_l2.42872c9b",w:768,h:832,v:684,high:1.498,small:[[-.133,1.19,-.499,374,677,40,36,.5,.9444,.1989],[-.844,.172,.516,2,621,54,52,.5,.9808,.2873],[-.92,.004,.084,517,524,64,59,.5,.8569,.3259],[-.428,.004,.905,127,524,96,74,.5,.8341,.4088],[.013,.003,.471,60,621,78,50,.5,.7976,.2762],[.314,.004,.162,418,677,38,33,.5,.8388,.1823],[.619,0,.592,282,621,50,46,.5,.853,.2541],[.05,.003,1.071,445,621,37,43,.5,.8791,.2375],[.328,0,1.086,336,621,48,46,.5,.8583,.2541],[.628,.002,1.072,142,621,51,49,.5,.8596,.2707],[.878,.003,1.087,486,621,37,43,.5,.8791,.2375],[-.19,.003,-1.044,527,621,36,43,.5,.8819,.2375],[.477,.746,.68,390,2,122,158,.5,.9937,.8728],[.729,.97,.869,492,390,81,112,.5,.9911,.6187],[.434,.67,.84,567,621,72,42,.5,.881,.232],[-1.069,.004,-.83,35,524,88,84,.5,.8652,.464],[-1.087,.003,-.628,388,621,53,44,.5,.8382,.2431],[-.801,.003,-.624,643,621,37,42,.5,.8762,.232],[-.24,.001,-.827,494,677,33,29,.5,.8372,.1602],[-1.314,0,1.037,664,524,73,56,.5,.83,.3094],[-.716,.001,1.322,585,524,75,58,.5,.8317,.3204],[.298,1.466,-.439,197,621,81,49,.0494,.9796,.2707]]},e6={file:"sky_market_l3.f8b6acc5",w:896,h:1056,v:1617,high:2.337,small:[[-.435,1.538,-.62,273,835,40,36,.5,.9444,.1989],[-.883,.172,.555,2,779,54,52,.5,.9808,.2873],[-.959,.004,.123,496,701,64,59,.5,.8569,.3259],[-.467,.004,.944,2,701,96,74,.5,.8341,.4088],[-.026,.003,.511,196,779,78,50,.5,.7976,.2762],[.275,.004,.202,573,835,38,33,.5,.8388,.1823],[.488,1.199,.629,184,390,122,158,.5,.9937,.8728],[.693,1.422,.85,239,567,81,112,.5,.9911,.6187],[.871,.721,1.105,310,390,122,158,.5,.9937,.8728],[1.17,.855,1.232,324,567,81,112,.5,.9911,.6187],[.176,.395,1.035,700,390,64,135,.5,.9926,.7458],[.422,1.123,.797,120,835,66,40,.5,.875,.221],[-1.222,.003,-1.028,707,567,86,82,.5,.8649,.453],[-1.241,.002,-.829,413,779,52,43,.5,.8372,.2375],[-.975,.003,-.814,331,779,36,44,.5,.8845,.2431],[-.563,.003,-1.324,469,779,37,43,.5,.8791,.2375],[-.583,.003,-1.14,510,779,37,43,.5,.8791,.2375],[-.607,.001,-.928,30,879,33,28,.5,.8314,.1547],[-.006,.004,1.092,551,779,38,42,.5,.8733,.232],[.687,.004,1.238,593,779,47,42,.5,.8476,.232],[.967,.001,1.24,278,779,49,48,.5,.8617,.2652],[1.205,.004,1.256,371,779,38,44,.5,.8791,.2431],[-1.338,0,1.076,775,701,73,56,.5,.83,.3094],[-.748,.001,1.337,564,701,75,58,.5,.8317,.3204],[.325,2.26,-.606,190,835,79,38,.0506,.9737,.2099]]},i6={file:"sky_mine_l1.8db1d7bd",w:512,h:640,v:777,high:1.371,small:[[.447,.491,.182,455,503,23,31,.5,.9032,.1713],[.332,.001,.511,2,449,58,50,.5,.8456,.2762],[-.144,.001,.316,109,449,58,48,.5,.8392,.2652],[-.03,.088,.077,171,449,26,48,.5,.9192,.2652],[-.336,.001,.281,2,551,24,27,.5,.8652,.1492],[-.721,.004,-.669,148,503,46,44,.5,.8573,.2431],[-.491,.004,-.658,387,503,30,38,.5,.8853,.2099],[-.435,.002,.024,482,503,27,31,.5,.871,.1713],[-.83,0,.209,198,503,65,44,.5,.8055,.2431],[-.838,0,.545,275,449,65,46,.5,.8139,.2541],[-.331,.003,.831,201,449,70,48,.5,.8092,.2652],[.693,.004,.291,421,503,30,35,.5,.8754,.1933],[.681,.002,.796,390,367,60,54,.5,.8526,.2983],[-.397,.644,-.484,64,449,41,50,.1268,.548,.2762]]},n6={file:"sky_mine_l2.6f855934",w:640,h:704,v:852,high:1.563,small:[[.538,.841,-.042,550,392,19,63,.5,.9524,.348],[.348,.128,.363,94,465,36,58,.5,.9828,.3204],[.262,.001,.113,398,262,58,98,.5,.9212,.5414],[.621,.051,.418,573,392,56,62,.5,.8871,.3425],[.002,.005,.053,326,528,56,40,.5,.813,.221],[-.708,.003,-.828,34,578,37,37,.5,.8595,.2044],[-.883,0,-.813,110,578,32,30,.5,.8467,.1657],[-.632,.001,-.703,190,619,16,20,.5,.866,.1105],[-.363,.001,-.012,386,528,42,40,.5,.855,.221],[-.838,.003,.167,214,528,62,44,.5,.8136,.2431],[-.615,.001,.189,467,578,33,27,.5,.8252,.1492],[-.331,.004,.409,362,465,54,48,.5,.8492,.2652],[-.592,.004,.881,420,465,64,48,.5,.8242,.2652],[-.256,.005,.889,100,528,56,46,.5,.8374,.2541],[.09,.005,.75,75,578,31,32,.5,.86,.1768],[.364,.001,.933,280,528,42,44,.5,.8682,.2431],[.68,.001,.906,146,578,24,29,.5,.8745,.1602],[.824,.001,.91,174,578,24,29,.5,.8745,.1602],[-.103,1.239,-.553,160,528,50,46,.08,.9783,.2541]]},s6={file:"sky_mine_l3.a5772a96",w:640,h:736,v:2115,high:1.336,small:[[.211,.447,-.086,435,560,26,28,.5,.9643,.1547],[-.124,.002,-.009,374,409,52,72,.5,.9028,.3977],[-.929,.002,-.829,202,409,60,88,.5,.9095,.4861],[-.875,0,-.508,362,560,32,29,.5,.8414,.1602],[-.884,.001,-.268,398,560,33,29,.5,.8372,.1602],[-.865,.001,-.061,487,560,33,27,.5,.8252,.1492],[-.716,.001,-.772,380,601,25,20,.5,.812,.1105],[-.701,.004,-.494,409,601,22,20,.5,.83,.1105],[-.663,.003,-.017,170,560,36,34,.5,.8506,.1878],[-.428,.003,-.017,222,601,28,21,.5,.8038,.116],[-.627,.001,.271,524,560,33,27,.5,.8252,.1492],[-.441,0,.269,561,560,32,27,.5,.8296,.1492],[-.272,.003,.608,435,601,28,20,.5,.794,.1105],[-.284,.003,.815,169,601,28,22,.5,.8127,.1215],[-.07,.005,.902,134,601,31,25,.5,.8208,.1381],[.191,.003,.899,597,560,37,27,.5,.8074,.1492],[.497,.002,.925,254,601,18,21,.5,.861,.116],[.6,.001,.919,201,601,17,22,.5,.8727,.1215],[.696,.002,.905,276,601,18,21,.5,.861,.116],[-.532,.003,.536,234,512,53,44,.5,.8382,.2431],[-.864,.003,.579,291,512,53,44,.5,.8382,.2431],[-.571,.003,.872,348,512,53,44,.5,.8382,.2431],[-.856,.003,.868,405,512,53,44,.5,.8382,.2431],[.429,1.289,-.429,2,560,47,37,.0851,.973,.2044]]},a6={file:"sky_pestControl_l1.a6b5d2e2",w:640,h:672,v:1380,high:1.792,small:[[.309,1.186,.715,76,533,44,44,.5,.9773,.2431],[.375,0,.692,172,533,33,42,.5,.8876,.232],[.115,.004,.776,257,533,38,39,.5,.8636,.2154],[-.328,.001,.132,442,533,42,35,.5,.8343,.1933],[.637,.319,.73,2,533,28,50,.5,.98,.2762],[-.046,.003,.366,448,464,36,61,.5,.9167,.337],[-.069,.004,.561,34,533,38,48,.5,.8892,.2652],[-.101,.003,.14,209,533,44,42,.5,.8562,.232],[-.847,0,.66,280,377,82,74,.5,.8568,.4088],[-.597,.003,.831,124,533,44,44,.5,.8627,.2431],[-.429,1.058,-.493,548,464,66,52,.0606,.9808,.2873]]},r6={file:"sky_pestControl_l2.cf72f51d",w:640,h:736,v:1785,high:1.792,small:[[.309,1.186,.715,174,533,44,44,.5,.9773,.2431],[.531,1.091,.703,378,593,30,26,.5,.9615,.1436],[.644,.002,.821,146,262,27,96,.5,.9583,.5303],[-.326,.001,.119,532,533,49,37,.5,.8205,.2044],[.134,.003,.733,488,464,36,60,.5,.9153,.3315],[.373,.001,.693,270,533,33,42,.5,.8876,.232],[.34,1.512,.762,528,464,72,60,.5,.9167,.3315],[-.046,.003,.366,448,464,36,61,.5,.9167,.337],[-.069,.004,.561,132,533,38,48,.5,.8892,.2652],[-.101,.003,.14,307,533,44,42,.5,.8562,.232],[-.847,0,.66,250,377,82,74,.5,.8568,.4088],[-.597,.003,.831,222,533,44,44,.5,.8627,.2431],[-.429,1.058,-.493,62,533,66,52,.0606,.9808,.2873]]},o6={file:"sky_pestControl_l3.a72455a7",w:640,h:800,v:2454,high:1.792,small:[[.309,1.186,.715,363,533,44,44,.5,.9773,.2431],[.531,1.091,.703,251,643,30,26,.5,.9615,.1436],[.644,.002,.821,146,262,27,96,.5,.9583,.5303],[-.326,.001,.119,242,598,49,37,.5,.8205,.2044],[.134,.003,.733,42,533,36,60,.5,.9153,.3315],[.373,.001,.693,507,533,33,42,.5,.8876,.232],[.34,1.512,.762,82,533,72,60,.5,.9167,.3315],[-.046,.003,.366,2,533,36,61,.5,.9167,.337],[-.069,.004,.561,321,533,38,48,.5,.8892,.2652],[-.101,.003,.14,544,533,44,42,.5,.8562,.232],[-.847,0,.66,406,377,82,74,.5,.8568,.4088],[-.597,.003,.831,411,533,44,44,.5,.8627,.2431],[-.733,.004,-.666,465,262,72,86,.5,.8907,.4751],[-.261,.003,.854,459,533,44,44,.5,.8627,.2431],[-.845,.002,.208,258,533,59,54,.5,.8548,.2983],[-.299,.004,.424,89,643,38,27,.5,.803,.1492],[-.547,.001,-.086,285,643,24,25,.5,.8544,.1381],[.629,1.595,.473,158,533,36,59,.5,.9831,.3259],[.17,1.595,.045,64,598,31,39,.5,.9744,.2154],[.529,.004,.721,295,598,22,32,.5,.8938,.1768],[-.155,1.419,-.431,2,598,58,41,.069,.9756,.2265]]},l6={file:"sky_plantation1_l1.4c07d4a9",w:512,h:576,v:378,high:.869,small:[[-.879,.115,.559,298,341,64,58,.5,.7759,.3204],[-.559,.115,.879,442,341,64,56,.5,.8036,.3094],[-.895,.128,-.488,156,404,68,54,.5,.7963,.2983],[.441,.115,.848,228,404,60,54,.5,.7222,.2983],[-.412,.004,.373,366,341,72,58,.5,.8379,.3204],[.224,.003,.417,331,262,86,68,.5,.8371,.3757],[.244,.004,-.158,316,462,22,23,.5,.8522,.1271],[.372,.002,-.184,189,462,26,28,.5,.8614,.1547],[-.226,.001,-.172,161,462,24,29,.5,.8745,.1602],[-.52,.004,-.312,219,462,29,25,.5,.8304,.1381],[-.541,.004,-.662,50,462,38,39,.5,.8636,.2154],[-.527,.002,-.458,123,462,34,32,.5,.8487,.1768],[.395,.185,-.34,92,462,27,38,.1481,.9737,.2099]]},h6={file:"sky_plantation1_l2.9b9b3635",w:640,h:800,v:642,high:1.464,small:[[-.323,1.351,-.747,72,630,36,39,.5,.9231,.2154],[.059,.153,.637,88,564,80,60,.5,.9833,.3315],[.106,0,.441,172,564,82,58,.5,.8172,.3204],[-.246,0,.621,2,564,82,62,.5,.829,.3425],[.021,.003,.932,562,564,62,50,.5,.836,.2762],[-.158,.004,.877,246,630,30,31,.5,.8594,.1713],[.493,.002,.952,365,262,84,102,.5,.8937,.5635],[.048,.003,.053,182,630,28,33,.5,.8752,.1823],[-.514,.003,-.103,214,630,28,33,.5,.8752,.1823],[-.645,.004,-.265,598,630,29,25,.5,.8304,.1381],[-.265,.002,-.055,478,414,84,66,.5,.8358,.3646],[-.803,.004,.483,378,414,96,68,.5,.8194,.3757],[-.561,1.135,-.895,518,564,40,51,.1925,.4441,.2817]]},c6={file:"sky_plantation1_l3.3dad7fa8",w:640,h:800,v:1614,high:1.538,small:[[.122,.001,.16,566,262,58,74,.5,.8957,.4088],[.051,.002,.386,168,638,34,28,.5,.8271,.1547],[-.846,.004,-.81,211,484,46,48,.5,.8692,.2652],[-.749,.003,-.149,233,590,44,40,.5,.849,.221],[-.737,.004,-.373,348,638,22,25,.5,.864,.1381],[-.635,.004,.01,292,638,22,27,.5,.8741,.1492],[-.269,.001,.05,302,590,42,36,.5,.8389,.1989],[-.164,0,.297,443,590,48,32,.5,.7963,.1768],[-.144,.002,.472,482,638,18,20,.5,.854,.1105],[.056,.003,.514,458,638,20,21,.5,.8495,.116],[.157,.001,.554,46,673,16,18,.5,.8511,.0994],[.306,.003,.593,79,590,44,44,.5,.8627,.2431],[.353,.002,.937,261,484,52,48,.5,.8542,.2652],[.728,.002,.905,127,590,52,44,.5,.8409,.2431],[.106,.002,.863,318,638,26,27,.5,.8563,.1492],[-.883,.001,.218,430,638,24,22,.5,.8345,.1215],[-.917,.002,.386,90,638,34,31,.5,.8439,.1713],[-.906,0,.648,450,409,48,56,.5,.8836,.3094],[-.889,.003,.882,128,638,36,31,.5,.8361,.1713],[-.666,.004,.901,502,409,46,52,.5,.8792,.2873],[-.284,.004,.909,183,590,46,42,.5,.8505,.232],[.073,1.513,-.425,495,590,50,32,.08,.9688,.1768]]},d6={file:"sky_plantation2_l1.35b220ed",w:512,h:544,v:372,high:.871,small:[[-.562,.001,-.493,86,334,92,60,.5,.8033,.3315],[-.383,.004,-.129,152,401,39,34,.5,.84,.1878],[-.769,.002,.159,219,401,34,29,.5,.8331,.1602],[-.761,.002,.355,450,401,34,27,.5,.8207,.1492],[-.538,.002,.39,56,401,52,38,.5,.8158,.2099],[-.246,.005,.383,80,445,31,25,.5,.8208,.1381],[-.528,.002,.79,257,401,43,29,.5,.7959,.1602],[-.3,.002,.753,304,401,34,29,.5,.8331,.1602],[.798,.002,.226,342,401,34,29,.5,.8331,.1602],[.733,.077,.502,2,445,34,27,.5,.8207,.1492],[.466,.077,.518,2,401,50,40,.5,.831,.221],[.564,.003,-.009,195,401,20,31,.5,.8981,.1713],[-.741,.003,.749,40,445,36,27,.5,.8119,.1492],[.254,.683,.108,112,401,36,37,.9528,-.1446,.2044]]},f6={file:"sky_plantation2_l2.a75748df",w:576,h:576,v:633,high:.892,small:[[-.163,.003,.077,113,478,20,23,.5,.8626,.1271],[-.011,.002,.042,181,478,18,17,.5,.8282,.0939],[.407,.003,.116,505,442,36,27,.5,.8119,.1492],[.747,.002,.784,108,442,26,31,.5,.8748,.1713],[.795,.004,.908,155,478,22,20,.5,.83,.1105],[-.818,.005,.795,2,398,56,40,.5,.813,.221],[.419,.004,.815,62,398,54,40,.5,.819,.221],[-.562,.001,-.493,2,334,92,60,.5,.8033,.3315],[-.383,.004,-.129,420,398,39,34,.5,.84,.1878],[-.767,0,.158,162,442,34,29,.5,.8331,.1602],[-.759,0,.353,2,478,34,27,.5,.8207,.1492],[-.535,0,.387,324,398,52,38,.5,.8158,.2099],[-.24,0,.377,78,478,31,25,.5,.8208,.1381],[-.528,.002,.79,200,442,43,29,.5,.7959,.1602],[-.3,.002,.753,247,442,34,29,.5,.8331,.1602],[.798,.002,.226,285,442,34,29,.5,.8331,.1602],[.827,0,.407,40,478,34,27,.5,.8207,.1492],[.561,0,.424,120,398,50,40,.5,.831,.221],[.564,.003,-.009,138,442,20,31,.5,.8981,.1713],[.254,.683,.108,380,398,36,37,.9528,-.1446,.2044]]},u6={file:"sky_plantation2_l3.8641bf5f",w:576,h:608,v:813,high:1.119,small:[[-.1,.843,-.673,353,478,24,21,.5,.5833,.116],[-.155,.003,.069,329,478,20,23,.5,.8626,.1271],[-.003,.002,.034,452,478,18,17,.5,.8282,.0939],[.415,.003,.108,2,478,36,27,.5,.8119,.1492],[.755,.002,.777,168,442,26,31,.5,.8748,.1713],[.803,.004,.901,399,478,22,20,.5,.83,.1105],[-.811,.005,.787,2,398,56,40,.5,.813,.221],[.427,.004,.807,62,398,54,40,.5,.819,.221],[-.554,.001,-.501,2,334,92,60,.5,.8033,.3315],[-.375,.004,-.137,512,398,39,34,.5,.84,.1878],[-.759,0,.15,222,442,34,29,.5,.8331,.1602],[-.751,0,.345,42,478,34,27,.5,.8207,.1492],[-.527,0,.379,374,398,52,38,.5,.8158,.2099],[-.233,0,.369,260,478,31,25,.5,.8208,.1381],[-.521,.002,.782,260,442,43,29,.5,.7959,.1602],[-.292,.002,.745,307,442,34,29,.5,.8331,.1602],[.805,.002,.218,345,442,34,29,.5,.8331,.1602],[.835,0,.4,80,478,34,27,.5,.8207,.1492],[.568,0,.416,120,398,50,40,.5,.831,.221],[.572,.003,-.017,198,442,20,31,.5,.8981,.1713],[.082,1.132,-.285,295,478,30,25,.5,.96,.1381],[-.876,.004,-.808,430,398,29,37,.5,.8854,.2044],[-.901,.004,-.552,174,398,46,40,.5,.843,.221],[-.861,0,-.416,425,478,23,20,.5,.824,.1105],[.15,.844,.014,463,398,45,35,.0889,.9714,.1933]]},p6={file:"sky_quarry_l1.27475cc3",w:640,h:704,v:903,high:.934,small:[[-.07,.004,.309,262,2,89,180,.5,.9364,.9944],[.234,.261,.509,355,2,80,150,.5,.9309,.8286],[-.198,.004,-.349,2,326,54,46,.5,.8426,.2541],[-.604,.004,-.209,230,326,30,42,.5,.8962,.232],[-.868,.002,-.581,454,459,35,33,.5,.8497,.1823],[-.862,.004,-.42,28,567,22,26,.5,.8692,.1436],[-.828,.005,.348,439,2,81,62,.5,.831,.3425],[-.229,.003,.807,68,262,70,58,.5,.8421,.3204],[-.576,.005,.834,60,326,56,46,.5,.8374,.2541],[.326,.004,.846,147,326,46,44,.5,.8573,.2431],[.193,.004,.697,2,624,22,20,.5,.83,.1105],[.672,.001,.789,26,597,24,23,.5,.8417,.1271],[-.78,.666,-.462,168,419,48,36,.0833,.9722,.1989]]},m6={file:"sky_quarry_l2.d3b2e143",w:640,h:800,v:1020,high:1.04,small:[[-.07,.004,.309,262,2,89,180,.5,.9364,.9944],[.234,.261,.509,355,2,80,150,.5,.9309,.8286],[-.168,.383,-.012,2,344,68,52,.5,.8654,.2873],[-.198,.004,-.349,566,344,54,46,.5,.8426,.2541],[-.604,.004,-.209,465,400,30,42,.5,.8962,.232],[-.868,.002,-.581,550,535,35,33,.5,.8497,.1823],[-.862,.004,-.42,2,643,22,26,.5,.8692,.1436],[-.828,.005,.348,98,262,81,62,.5,.831,.3425],[-.229,.003,.807,183,262,70,58,.5,.8421,.3204],[-.576,.005,.834,2,400,56,46,.5,.8374,.2541],[.326,.004,.846,89,400,46,44,.5,.8573,.2431],[.193,.004,.697,616,673,22,20,.5,.83,.1105],[.672,.001,.789,2,673,24,23,.5,.8417,.1271],[.482,.234,.698,2,262,92,78,.5,.8487,.4309],[.138,.004,.846,2,700,30,20,.5,.782,.1105],[-.55,.002,.394,291,494,34,36,.5,.8656,.1989],[-.783,.996,-.467,139,400,49,44,.0816,.9773,.2431]]},g6={file:"sky_quarry_l3.4296d04e",w:704,h:768,v:1335,high:1.219,small:[[-.078,.004,.317,262,2,89,180,.5,.9364,.9944],[.267,.256,.522,355,2,92,152,.5,.9224,.8397],[.281,.756,-.172,91,262,122,91,.5,.8308,.5027],[-.711,.925,-.398,505,547,14,31,.5,.9677,.1713],[-.264,.925,-.357,32,547,13,33,.5,.9697,.1823],[-.197,.004,.057,217,262,14,78,.5,.9687,.4309],[-.881,0,.596,401,618,23,24,.5,.8533,.1326],[-.186,.003,-.165,629,618,20,23,.5,.8626,.1271],[-.132,.003,.936,429,647,28,21,.5,.8038,.116],[.844,0,.836,653,618,32,23,.5,.8,.1271],[-.924,.004,-.56,332,467,38,37,.5,.8562,.2044],[-.648,0,-.156,174,362,32,52,.5,.9115,.2873],[-.836,.005,.356,357,262,81,62,.5,.831,.3425],[-.237,.003,.815,442,262,70,58,.5,.8421,.3204],[-.584,.005,.842,561,362,56,46,.5,.8374,.2541],[.318,.004,.854,648,362,46,44,.5,.8573,.2431],[.185,.004,.705,628,647,22,20,.5,.83,.1105],[.664,.001,.797,2,647,24,23,.5,.8417,.1271],[.474,.234,.706,235,262,92,78,.5,.8487,.4309],[.131,.004,.854,654,647,30,20,.5,.782,.1105],[-.558,.002,.402,540,467,34,36,.5,.8656,.1989],[-.457,1.206,-.425,523,547,48,31,.0833,.9677,.1713]]},_6={file:"sky_shipyard_l1.bac03a34",w:576,h:640,v:1134,high:.785,small:[[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,342,418,34,29,.5,.8331,.1602],[.032,.001,.461,64,418,24,31,.5,.8826,.1713],[.431,.003,.467,92,418,20,31,.5,.8981,.1713],[-.905,.002,.335,342,357,60,42,.5,.8105,.232],[-.899,.004,.793,424,418,21,28,.5,.8829,.1547],[-.788,.003,.905,495,357,36,35,.5,.8549,.1933],[-.929,.001,.937,182,455,16,26,.5,.8969,.1436],[-.651,.003,.963,491,418,12,27,.5,.9185,.1492],[-.336,.001,.953,507,418,16,27,.5,.9007,.1492],[.256,.004,.963,527,418,14,27,.5,.9096,.1492],[.546,.003,.973,545,418,11,27,.5,.923,.1492],[.86,.001,.945,202,455,16,26,.5,.8969,.1436],[-.018,.004,.643,442,486,22,18,.5,.8111,.0994],[.15,.003,.764,523,455,28,23,.5,.8209,.1271],[.658,.003,.757,336,486,20,20,.5,.842,.1105],[.771,.004,.744,2,455,22,27,.5,.8741,.1492],[.904,.004,.549,555,455,14,23,.5,.8939,.1271],[.524,0,.687,116,418,32,31,.5,.8516,.1713],[.387,.002,-.481,152,418,34,31,.5,.8439,.1713],[-.139,.612,.225,28,455,24,27,.5,.8652,.1492],[-.085,.003,-.173,56,455,20,27,.5,.883,.1492],[-.177,-.011,.997,369,455,28,24,.5,.8283,.1326],[-.774,.004,-.285,222,455,29,26,.5,.8369,.1436],[-.914,0,.656,190,418,32,31,.5,.8516,.1713],[.099,.004,-.255,445,357,46,38,.5,.8347,.2099],[-.401,.704,-.224,535,357,38,34,.1053,.9706,.1878]]},v6={file:"sky_shipyard_l2.43b00422",w:576,h:672,v:1257,high:.785,small:[[-.42,.714,-.514,211,459,19,27,.5,.8889,.1492],[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,2,459,34,29,.5,.8331,.1602],[.032,.001,.461,300,418,24,31,.5,.8826,.1713],[.431,.003,.467,328,418,20,31,.5,.8981,.1713],[.578,0,.429,457,357,32,39,.5,.8821,.2154],[-.905,.002,.335,298,357,60,42,.5,.8105,.232],[-.899,.004,.793,144,459,21,28,.5,.8829,.1547],[-.788,.003,.905,66,418,36,35,.5,.8549,.1933],[-.929,.001,.937,550,459,16,26,.5,.8969,.1436],[-.651,.003,.963,234,459,12,27,.5,.9185,.1492],[-.336,.001,.953,250,459,16,27,.5,.9007,.1492],[.256,.004,.963,270,459,14,27,.5,.9096,.1492],[.546,.003,.973,288,459,11,27,.5,.923,.1492],[.86,.001,.945,2,492,16,26,.5,.8969,.1436],[-.018,.004,.643,480,522,22,18,.5,.8111,.0994],[.15,.003,.764,290,492,28,23,.5,.8209,.1271],[.658,.003,.757,270,522,20,20,.5,.842,.1105],[.771,.004,.744,303,459,22,27,.5,.8741,.1492],[.904,.004,.549,322,492,14,23,.5,.8939,.1271],[.524,0,.687,352,418,32,31,.5,.8516,.1713],[.389,0,-.483,388,418,34,31,.5,.8439,.1713],[-.139,.612,.225,329,459,24,27,.5,.8652,.1492],[-.085,.003,-.173,357,459,20,27,.5,.883,.1492],[-.177,-.011,.997,136,492,28,24,.5,.8283,.1326],[-.91,0,.004,381,459,32,27,.5,.8296,.1492],[-.671,.002,.366,401,357,52,40,.5,.825,.221],[-.932,.004,.651,40,459,30,29,.5,.8497,.1602],[-.866,.003,-.829,417,459,20,27,.5,.883,.1492],[-.401,.704,-.224,106,418,38,34,.1053,.9706,.1878]]},x6={file:"sky_shipyard_l3.4e8d10c3",w:576,h:704,v:1926,high:1.074,small:[[-.478,.649,-.764,546,357,16,39,.5,.9744,.2154],[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,84,461,34,29,.5,.8331,.1602],[.032,.001,.461,370,418,24,31,.5,.8826,.1713],[.431,.003,.467,398,418,20,31,.5,.8981,.1713],[.578,0,.429,2,418,32,39,.5,.8821,.2154],[-.905,.002,.335,387,357,60,42,.5,.8105,.232],[-.899,.004,.793,251,461,21,28,.5,.8829,.1547],[-.788,.003,.905,204,418,36,35,.5,.8549,.1933],[-.929,.001,.937,70,494,16,26,.5,.8969,.1436],[-.651,.003,.963,318,461,12,27,.5,.9185,.1492],[-.336,.001,.953,334,461,16,27,.5,.9007,.1492],[.256,.004,.963,354,461,14,27,.5,.9096,.1492],[.546,.003,.973,372,461,11,27,.5,.923,.1492],[.86,.001,.945,90,494,16,26,.5,.8969,.1436],[-.018,.004,.643,152,550,22,18,.5,.8111,.0994],[.15,.003,.764,421,494,28,23,.5,.8209,.1271],[.658,.003,.757,457,524,20,20,.5,.842,.1105],[.771,.004,.744,387,461,22,27,.5,.8741,.1492],[.904,.004,.549,453,494,14,23,.5,.8939,.1271],[.524,0,.687,422,418,32,31,.5,.8516,.1713],[.389,0,-.483,458,418,34,31,.5,.8439,.1713],[-.139,.612,.225,413,461,24,27,.5,.8652,.1492],[-.085,.003,-.173,441,461,20,27,.5,.883,.1492],[-.177,-.011,.997,267,494,28,24,.5,.8283,.1326],[-.91,0,.004,465,461,32,27,.5,.8296,.1492],[-.671,.002,.366,490,357,52,40,.5,.825,.221],[-.932,.004,.651,122,461,30,29,.5,.8497,.1602],[-.866,.003,-.829,501,461,20,27,.5,.883,.1492],[-.476,.003,.671,38,418,44,38,.5,.8411,.2099],[-.218,.001,.679,471,494,24,23,.5,.8417,.1271],[-.763,.003,-.226,212,524,19,21,.5,.8552,.116],[-.647,.003,-.111,481,524,20,20,.5,.842,.1105],[-.233,.003,-.103,235,524,20,21,.5,.8495,.116],[-.219,.004,.192,156,461,21,29,.5,.8869,.1602],[-.456,1.023,-.481,110,494,39,26,.1026,.9615,.1436]]},M6={file:"sky_shrine_l1.fd3919b5",w:512,h:576,v:270,high:1.836,small:[[.016,1.831,-.016,2,505,34,30,.5,.9333,.1657],[-.596,.004,.643,310,262,30,80,.5,.9455,.4419],[-.363,0,.613,351,441,48,36,.5,.8189,.1989],[.032,.003,.538,403,441,36,31,.5,.8361,.1713],[.572,1.057,.006,291,441,56,47,.0714,.9787,.2596]]},y6={file:"sky_shrine_l2.67c3f4eb",w:640,h:736,v:807,high:1.977,small:[[.059,1.952,-.051,316,624,36,24,.5,.9583,.1326],[-.767,.001,-.307,570,375,17,65,.5,.9569,.3591],[-.732,.001,.322,316,456,17,62,.5,.9548,.3425],[-.671,.003,.475,37,624,36,32,.5,.8413,.1768],[-.669,.001,.728,77,624,33,32,.5,.8525,.1768],[.715,1.004,-.028,114,624,42,32,.0952,.9688,.1768]]},S6={file:"sky_shrine_l3.d404a650",w:640,h:768,v:1218,high:2.449,small:[[-.357,.357,.408,280,472,59,58,.5,.9655,.3204],[-.624,.003,-.603,428,544,28,44,.5,.9064,.2431],[-.407,.004,.676,460,544,29,44,.5,.9036,.2431],[.474,.038,.67,493,544,31,44,.5,.8982,.2431],[-.784,.003,-.294,106,679,20,21,.5,.8495,.116],[-.743,.003,.372,68,679,19,23,.5,.8678,.1271],[-.643,.003,-.732,176,640,12,26,.5,.9154,.1436],[.271,.003,.745,354,640,12,24,.5,.9083,.1326],[.646,.003,.651,370,640,12,24,.5,.9083,.1326],[-.212,.003,.747,91,679,11,23,.5,.9096,.1271],[-.55,.002,.659,537,679,26,20,.5,.806,.1105],[-.412,.001,.814,130,679,25,21,.5,.821,.116],[.487,.001,.775,567,679,25,20,.5,.812,.1105],[.148,1.646,.117,194,706,29,13,.1379,.9231,.0718]]},w6={file:"sky_smithy_l1.9190c818",w:576,h:672,v:468,high:1.41,small:[[.238,0,.355,309,382,82,96,.5,.8896,.5303],[.102,0,.851,386,488,78,70,.5,.8554,.3867],[.603,.004,.748,2,488,72,88,.5,.8932,.4861],[-.26,.003,.807,2,580,62,44,.5,.8136,.2431],[-.479,.003,.854,145,580,36,34,.5,.8506,.1878],[-.356,.004,.195,68,580,39,39,.5,.8605,.2154],[-.17,.004,.209,111,580,30,39,.5,.8882,.2154],[-.587,.002,-.097,257,580,35,27,.5,.8163,.1492],[-.58,.957,-.613,468,488,45,54,.0933,.2389,.2983]]},b6={file:"sky_smithy_l2.d251e437",w:576,h:672,v:633,high:1.177,small:[[.224,.002,.386,2,452,102,68,.5,.8088,.3757],[.259,.002,.843,300,365,76,74,.5,.8665,.4088],[.782,.002,.413,261,524,52,32,.5,.7813,.1768],[-.221,.004,.752,447,452,38,48,.5,.8892,.2652],[-.361,.001,.256,98,524,41,39,.5,.8544,.2154],[-.152,0,.246,143,524,32,38,.5,.8789,.2099],[-.682,.004,-.74,179,524,38,37,.5,.8562,.2044],[-.655,.003,-.556,221,524,36,37,.5,.8627,.2044],[-.423,.001,-.854,86,570,17,28,.5,.9,.1547],[-.89,.002,.647,489,452,52,44,.5,.8409,.2431],[-.838,.004,.87,317,524,46,31,.5,.7974,.1713],[-.582,0,.894,46,524,48,40,.5,.837,.221],[.728,.003,.827,231,570,20,25,.5,.8736,.1381],[-.6,.734,-.422,108,452,43,59,.1674,.5322,.3259]]},E6={file:"sky_smithy_l3.76138690",w:640,h:672,v:1170,high:1.497,small:[[.449,1.158,-.465,523,508,34,32,.5,.9688,.1768],[.455,1.238,-.103,443,554,24,27,.5,.75,.1492],[.224,.002,.386,534,365,102,68,.5,.8088,.3757],[.259,.002,.843,300,365,76,74,.5,.8665,.4088],[.782,.002,.413,561,508,52,32,.5,.7813,.1768],[-.221,.004,.752,338,452,38,48,.5,.8892,.2652],[-.361,.001,.256,214,508,41,39,.5,.8544,.2154],[-.152,0,.246,259,508,32,38,.5,.8789,.2099],[-.682,.004,-.74,295,508,38,37,.5,.8562,.2044],[-.655,.003,-.556,337,508,36,37,.5,.8627,.2044],[-.423,.001,-.854,298,554,17,28,.5,.9,.1547],[-.89,.002,.647,418,452,52,44,.5,.8409,.2431],[-.838,.004,.87,2,554,46,31,.5,.7974,.1713],[-.582,0,.894,60,508,48,40,.5,.837,.221],[.728,.003,.827,2,589,20,25,.5,.8736,.1381],[-.87,.004,-.771,2,508,54,42,.5,.8276,.232],[-.359,0,.476,112,508,40,40,.5,.861,.221],[-.014,0,.885,100,589,23,20,.5,.824,.1105],[.82,0,.812,294,452,40,52,.5,.8931,.2873],[-.197,1.471,-.28,156,508,54,40,.9259,.975,.221]]},T6={file:"sky_statue_l1.d1b2a05c",w:256,h:320,v:342,high:.488,small:[[-.059,.485,-.027,2,2,112,136,.5,.9044,.7513]]},A6={file:"sky_theatre_l1.339fb8be",w:768,h:928,v:1836,high:1.024,small:[[.109,.14,-.109,681,486,42,63,.5,.8889,.348],[-1.373,.004,-.259,116,619,38,41,.5,.8702,.2265],[-1.192,.004,.688,127,390,29,81,.5,.9477,.4475],[1.239,.002,-.755,89,390,34,84,.5,.9424,.464],[-.972,.001,.894,559,741,66,25,.5,.6528,.1381],[.657,.003,1.335,68,619,44,42,.5,.8562,.232],[-1.306,.001,.544,507,706,33,31,.5,.8477,.1713],[-1.27,.004,.657,666,774,21,21,.5,.8438,.116],[-.505,.097,-1.034,367,666,36,33,.5,.8461,.1823],[-.455,.062,-.908,331,741,25,27,.5,.8607,.1492],[.946,0,-.797,205,666,32,34,.5,.8647,.1878],[1.079,.003,1.069,703,741,28,23,.5,.8209,.1271],[.199,1.024,-1.23,649,556,59,44,.0678,.9773,.2431]]},R6={file:"sky_theatre_l2.167952d9",w:896,h:1120,v:2232,high:1.818,small:[[.26,.089,-.256,2,536,89,110,.5,.9364,.6077],[-1.167,.002,-1.02,818,822,34,42,.5,.8848,.232],[-1.248,.024,-.834,822,881,21,29,.5,.8869,.1602],[-1.15,0,.764,847,881,23,29,.5,.8786,.1602],[-1.039,0,.953,724,822,48,51,.5,.8722,.2817],[-.837,.002,1.091,148,926,43,28,.5,.7886,.1547],[.963,0,1.189,277,926,23,27,.5,.8696,.1492],[.801,.005,1.273,2,926,31,29,.5,.8455,.1602],[1.48,1.767,-.332,2,881,58,41,.069,.9756,.2265]]},C6={file:"sky_theatre_l3.665bc7fd",w:960,h:1184,v:4791,high:2.743,small:[[.141,.166,-.141,738,2,94,136,.5,.9485,.7513],[-1.077,.003,-1.056,905,529,44,92,.5,.9343,.5082],[1.01,0,1.193,2,648,38,92,.5,.9422,.5082],[-.936,.005,.85,44,648,56,68,.5,.89,.3757],[-1.408,.004,-.607,456,744,14,46,.5,.947,.2541],[-1.346,.004,-.264,200,744,14,48,.5,.9492,.2652],[-1.318,0,.158,474,744,15,46,.5,.9443,.2541],[-1.324,0,.492,182,803,17,38,.5,.9263,.2099],[-.955,.004,.549,395,803,22,36,.5,.9056,.1989],[-.515,.001,1.133,421,803,24,35,.5,.896,.1933],[-.232,.001,1.087,172,909,33,26,.5,.8185,.1436],[-1.221,0,-1.22,449,803,35,35,.5,.8583,.1933],[-1.143,.004,1.143,488,803,38,35,.5,.848,.1933],[.696,.001,1,367,803,24,37,.5,.9016,.2044],[.423,.004,1.116,209,909,38,26,.5,.7954,.1436],[-.922,.001,-.789,427,878,16,27,.5,.9007,.1492],[-.398,.001,1.234,750,968,16,21,.5,.8724,.116],[.781,0,1.219,173,996,18,19,.5,.8463,.105],[.164,2.679,-.148,845,803,60,30,.0833,.9667,.1657]]},P6={file:"sky_watchtower_l1.a7093e66",w:384,h:384,v:342,high:1.442,small:[[-.07,1.346,-.039,2,134,66,90,.5,.9667,.4972],[.16,1.346,.004,72,134,36,90,.5,.9889,.4972],[-.276,.003,.339,299,273,28,28,.5,.8529,.1547],[-.151,.004,.354,273,273,22,29,.5,.8828,.1602],[.008,0,.328,167,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,139,310,18,21,.5,.8571,.116],[.17,.287,.311,161,310,15,21,.5,.8571,.116],[.188,1.346,.156,112,134,51,53,.0784,.9811,.2928]]},L6={file:"sky_watchtower_l2.2aacdb98",w:384,h:448,v:486,high:1.442,small:[[-.07,1.346,-.039,134,2,66,90,.5,.9667,.4972],[.16,1.346,.004,204,2,36,90,.5,.9889,.4972],[-.276,.003,.339,313,288,28,28,.5,.8529,.1547],[-.151,.004,.354,287,288,22,29,.5,.8828,.1602],[.008,0,.328,155,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,341,325,18,21,.5,.8571,.116],[.17,.287,.311,363,325,15,21,.5,.8571,.116],[-.289,.001,-.219,113,325,24,27,.5,.8652,.1492],[.188,1.346,.156,100,134,51,53,.0784,.9811,.2928]]},D6={file:"sky_watchtower_l3.97e3f3a1",w:384,h:448,v:534,high:1.442,small:[[-.086,1.346,-.055,134,2,82,119,.5,.9748,.6574],[.189,1.346,.033,220,2,29,78,.5,.9872,.4309],[-.186,1.129,-.186,150,325,27,27,.5,.963,.1492],[.188,1.129,.188,297,288,26,29,.5,.9655,.1602],[-.276,.003,.339,353,288,28,28,.5,.8529,.1547],[-.151,.004,.354,327,288,22,29,.5,.8828,.1602],[.008,0,.328,155,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,152,356,18,21,.5,.8571,.116],[.17,.287,.311,174,356,15,21,.5,.8571,.116],[-.289,.001,-.219,181,325,24,27,.5,.8652,.1492],[.188,1.346,.156,100,134,51,53,.0784,.9811,.2928]]},I6={file:"sky_weaver_l1.64413608",w:512,h:640,v:342,high:1.169,small:[[.506,1.123,-.689,65,587,19,20,.5,.95,.1105],[.207,.004,.039,339,531,47,46,.5,.8609,.2541],[-.432,.003,.854,204,463,78,58,.5,.8255,.3204],[.567,.002,.37,2,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,2,531,53,52,.5,.8631,.2873],[-.738,.001,-.45,215,531,50,49,.5,.862,.2707],[-.694,.003,-.235,390,531,44,40,.5,.849,.221],[-.83,.001,.599,438,531,49,40,.5,.834,.221],[-.85,.004,.311,286,463,80,56,.5,.815,.3094],[-.514,1.125,-.54,151,531,60,51,.0667,.9804,.2817]]},U6={file:"sky_weaver_l2.7afd834c",w:576,h:704,v:456,high:1.169,small:[[.506,1.123,-.689,214,587,19,27,.5,.963,.1492],[.789,0,.875,515,463,48,53,.5,.877,.2928],[.182,.001,.908,451,587,33,23,.5,.7948,.1271],[-.789,0,.812,516,531,40,31,.5,.8206,.1713],[-.423,.003,.442,352,463,69,55,.5,.8356,.3038],[-.398,.002,.89,204,463,60,64,.5,.8756,.3536],[.271,.003,.042,428,374,70,76,.5,.8795,.4198],[.567,.002,.37,2,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,2,531,53,52,.5,.8631,.2873],[-.738,.001,-.45,215,531,50,49,.5,.862,.2707],[-.694,.003,-.235,339,531,44,40,.5,.849,.221],[-.83,.001,.599,387,531,49,40,.5,.834,.221],[-.85,.004,.311,268,463,80,56,.5,.815,.3094],[-.514,1.125,-.54,151,531,60,51,.0667,.9804,.2817]]},N6={file:"sky_weaver_l3.6453c646",w:640,h:704,v:912,high:1.479,small:[[.789,0,.875,447,467,48,53,.5,.877,.2928],[.182,.001,.908,492,590,33,23,.5,.7948,.1271],[-.789,0,.812,2,590,40,31,.5,.8206,.1713],[-.423,.003,.442,284,467,69,55,.5,.8356,.3038],[-.398,.002,.89,136,467,60,64,.5,.8756,.3536],[.271,.003,.042,428,378,70,76,.5,.8795,.4198],[-.131,1.222,-.686,11,625,23,21,.5,.9524,.116],[.922,1.193,-.203,218,535,42,40,.5,.975,.221],[-.892,.002,-.823,583,535,27,33,.5,.8788,.1823],[.438,.002,.929,46,590,34,29,.5,.8331,.1602],[.721,.293,.486,2,262,95,112,.5,.9732,.6187],[.567,.002,.37,101,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,499,467,53,52,.5,.8631,.2873],[-.738,.001,-.45,94,535,50,49,.5,.862,.2707],[-.694,.003,-.235,264,535,44,40,.5,.849,.221],[-.83,.001,.599,312,535,49,40,.5,.834,.221],[-.85,.004,.311,200,467,80,56,.5,.815,.3094],[.18,1.454,-.462,365,535,58,40,.069,.975,.221]]},F6={file:"sky_woodcutter_l1.30687f3a",w:512,h:512,v:180,high:.882,small:[[.46,.806,.403,295,422,25,39,.5,.9231,.2154],[-.481,0,.012,2,262,122,84,.5,.8167,.464],[-.784,.003,-.2,304,350,94,64,.5,.8119,.3536],[-.221,.003,.753,173,422,70,44,.5,.7918,.2431],[.028,.003,-.122,421,422,36,33,.5,.8461,.1823],[.243,.003,.655,381,422,36,34,.5,.8506,.1878],[.524,.003,.671,247,422,44,42,.5,.8562,.232],[.399,.822,-.399,324,422,53,37,.0755,.973,.2044]]},O6={file:"sky_woodcutter_l2.d46b2857",w:640,h:672,v:537,high:1.433,small:[[.425,1.414,-.191,42,586,30,31,.5,.6452,.1713],[.619,1.242,.553,580,524,46,36,.5,.9167,.1989],[-.59,.153,-.418,354,458,124,60,.5,.85,.3315],[-.835,.003,-.345,76,586,36,31,.5,.8361,.1713],[-.418,0,.105,206,381,98,66,.5,.8103,.3646],[-.874,.002,.304,308,381,84,64,.5,.8306,.3536],[-.48,0,.84,396,381,90,64,.5,.8194,.3536],[-.878,.003,-.747,210,622,28,25,.5,.8352,.1381],[-.042,.002,-.13,328,586,26,27,.5,.8563,.1492],[.084,.004,.088,530,524,46,38,.5,.8347,.2099],[.144,.004,.571,242,622,21,21,.5,.8438,.116],[.22,.003,.741,2,586,36,32,.5,.8413,.1768],[.497,.003,.815,2,524,94,58,.5,.7924,.3204],[.762,1.148,.639,276,524,36,49,.8694,-.099,.2707]]},k6={file:"sky_woodcutter_l3.6dd4d612",w:640,h:736,v:972,high:1.727,small:[[.256,1.131,.119,563,537,26,42,.5,.9286,.232],[.445,1.346,.461,172,262,78,88,.5,.9886,.4861],[-.691,.37,-.66,2,593,96,42,.5,.9762,.232],[-.847,.001,-.59,418,406,50,64,.5,.8944,.3536],[-.768,.003,-.185,556,406,78,58,.5,.8255,.3204],[-.484,.001,.351,2,406,108,66,.5,.7921,.3646],[-.05,.002,.331,102,593,34,36,.5,.8656,.1989],[-.043,.004,.102,363,593,29,27,.5,.843,.1492],[-.773,.001,.062,456,593,24,25,.5,.8544,.1381],[-.866,.004,.498,472,406,80,60,.5,.8273,.3315],[-.428,.004,.889,278,537,72,52,.5,.8192,.2873],[.252,0,.619,56,639,15,21,.5,.8781,.116],[.694,.001,.654,75,639,25,21,.5,.821,.116],[.763,.004,.846,140,593,46,34,.5,.8153,.1878],[.92,.408,.514,242,593,21,32,.5,.9063,.1768],[.28,1.714,-.116,190,593,48,34,.0833,.9706,.1878]]},B6={sky_barracks_l1:rm,sky_barracks_l2:om,sky_barracks_l3:lm,sky_bathhouse_l1:hm,sky_bathhouse_l2:cm,sky_bathhouse_l3:dm,sky_clinic_l1:fm,sky_clinic_l2:um,sky_clinic_l3:pm,sky_depot_l1:mm,sky_depot_l2:gm,sky_depot_l3:_m,sky_farm_l1:vm,sky_farm_l2:xm,sky_farm_l3:Mm,sky_fibreFarm_l1:ym,sky_fibreFarm_l2:Sm,sky_fibreFarm_l3:wm,sky_fireStation_l1:bm,sky_fireStation_l2:Em,sky_fireStation_l3:Tm,sky_fishery_l1:Am,sky_fishery_l2:Rm,sky_fishery_l3:Cm,sky_fountain_l1:Pm,sky_garden_l1:Lm,sky_grandTemple_l1:Dm,sky_grandTemple_l2:Im,sky_grandTemple_l3:Um,sky_herbGarden_l1:Nm,sky_herbGarden_l2:Fm,sky_herbGarden_l3:Om,sky_house_t1:km,sky_house_t2:Bm,sky_house_t3:zm,sky_house_t4:Gm,sky_house_t5:Hm,sky_inn_l1:Vm,sky_inn_l2:Wm,sky_inn_l3:Xm,sky_landmark_l0:qm,sky_landmark_l1:Ym,sky_landmark_l2:$m,sky_landmark_l3:Km,sky_landmark_l4:Zm,sky_landmark_l5:Jm,sky_lantern_l1:Qm,sky_market_l1:jm,sky_market_l2:t6,sky_market_l3:e6,sky_mine_l1:i6,sky_mine_l2:n6,sky_mine_l3:s6,sky_pestControl_l1:a6,sky_pestControl_l2:r6,sky_pestControl_l3:o6,sky_plantation1_l1:l6,sky_plantation1_l2:h6,sky_plantation1_l3:c6,sky_plantation2_l1:d6,sky_plantation2_l2:f6,sky_plantation2_l3:u6,sky_quarry_l1:p6,sky_quarry_l2:m6,sky_quarry_l3:g6,sky_shipyard_l1:_6,sky_shipyard_l2:v6,sky_shipyard_l3:x6,sky_shrine_l1:M6,sky_shrine_l2:y6,sky_shrine_l3:S6,sky_smithy_l1:w6,sky_smithy_l2:b6,sky_smithy_l3:E6,sky_statue_l1:T6,sky_theatre_l1:A6,sky_theatre_l2:R6,sky_theatre_l3:C6,sky_watchtower_l1:P6,sky_watchtower_l2:L6,sky_watchtower_l3:D6,sky_weaver_l1:I6,sky_weaver_l2:U6,sky_weaver_l3:N6,sky_woodcutter_l1:F6,sky_woodcutter_l2:O6,sky_woodcutter_l3:k6},z6=2048,G6=2048,H6={traders:{v:342,small:[[.806,.004,.388],[.499,.258,.832],[-.367,.004,.013],[-.903,.243,.927]]},market:{v:630,small:[[-.342,.048,-.168],[.171,.054,.329],[.327,0,1.178],[-1.188,.004,-.308],[-1.031,.002,-.322],[-1.069,.322,1.373],[-.92,.003,.648],[-.076,.719,.076]]},fishers:{v:168,small:[[-.782,.001,-.385],[.068,.002,.246],[-.325,.002,.041],[-.206,.002,.206],[.872,.883,-.356]]},timber:{v:336,small:[[-.167,.004,.682],[-.641,1.12,-.32]]},shrine:{v:348,small:[[.102,.36,.732]]},compound:{v:156,small:[[-.644,0,.442],[-.605,.002,.604],[.724,.002,.823]]},farm:{v:138,small:[[.01,.003,.719],[-.604,.004,.26],[-.761,.004,.228],[-.184,.003,.728],[.062,.004,.222],[-.726,.994,-.368]]},weaving:{v:258,small:[[-.034,0,.551],[-.059,.002,.025],[.092,.001,.818],[-.15,.005,.822]]},wharf:{v:138,small:[[.56,.129,.707],[.168,.129,.534],[-.23,.13,.463],[-.751,.002,-.495],[-.593,.001,-.321],[-.573,.003,.15],[-.579,.002,.286],[-.444,1.029,-.204]]},canoes:{v:258,small:[[-.841,0,.058],[-.463,.004,-.739],[-.803,.001,-.499],[-.207,.005,-.829]]},cottonfarm:{v:276,small:[[-.678,.004,-.455],[-.659,.002,-.309],[-.652,.001,.34],[-.649,.002,.481],[-.42,.004,.647],[-.465,.1,.305],[-.317,.099,.454],[-.517,.097,-.233],[-.287,.096,-.076],[.346,.004,.678]]}},V6={traders0:[751,1867,22,29,.4932,.8865,.1602],traders1:[1611,1823,19,34,.4947,.9089,.1878],traders2:[949,1867,19,26,.5053,.8734,.1436],traders3:[499,1607,52,54,.0962,.9815,.2983],market0:[291,1867,25,31,.51,.8548,.1713],market1:[812,1867,24,28,.5,.8431,.1547],market2:[1032,1461,31,63,.5048,.927,.348],market3:[349,1541,35,59,.5,.9103,.3259],market4:[265,1867,20,32,.4925,.9061,.1768],market5:[799,1724,60,41,.4992,.8,.2265],market6:[1324,1777,68,40,.5015,.7726,.221],market7:[1068,1823,53,36,.0755,.9722,.1989],fishers0:[77,1724,59,46,.5017,.8327,.2541],fishers1:[865,1724,63,41,.4952,.7829,.2265],fishers2:[1162,1823,36,35,.4903,.8573,.1933],fishers3:[1194,1867,36,23,.5,.7823,.1271],fishers4:[3,1724,68,47,.0735,.9787,.2596],timber0:[142,1724,40,46,.4987,.863,.2541],timber1:[883,1461,73,66,.0685,.9848,.3646],shrine0:[453,1607,40,55,.4938,.8909,.3038],compound0:[931,1823,34,38,.5029,.8528,.2099],compound1:[1236,1867,24,20,.4937,.8048,.1105],compound2:[1113,1177,65,91,.0462,.989,.5027],farm0:[1110,1607,70,53,.5036,.8283,.2928],farm1:[297,1724,36,45,.5014,.88,.2486],farm2:[842,1867,36,28,.4958,.8071,.1547],farm3:[163,1867,36,33,.4903,.8425,.1823],farm4:[1029,1823,33,37,.4939,.8541,.2044],farm5:[1698,1668,51,48,.9216,.9792,.2652],weaving0:[1755,1668,40,48,.5037,.8833,.2652],weaving1:[188,1724,38,46,.4921,.8717,.2541],weaving2:[934,1724,37,41,.5,.8608,.2265],weaving3:[1204,1823,44,35,.5,.8145,.1933],wharf0:[1387,935,70,110,.5036,.91,.6077],wharf1:[629,1607,58,54,.4966,.8556,.2983],wharf2:[971,1823,52,38,.4981,.8131,.2099],wharf3:[1069,1461,71,63,.5,.8411,.348],wharf4:[322,1867,20,31,.5,.8777,.1713],wharf5:[205,1867,26,33,.4942,.8727,.1823],wharf6:[884,1867,25,28,.498,.8571,.1547],wharf7:[1186,1607,59,52,.0847,.9808,.2873],canoes0:[1251,1607,74,52,.4966,.8172,.2873],canoes1:[915,1867,28,28,.5036,.8464,.1547],canoes2:[348,1867,41,31,.4963,.813,.1713],canoes3:[232,1724,59,46,.4983,.8153,.2541],cottonfarm0:[237,1867,22,33,.5,.897,.1823],cottonfarm1:[425,1867,34,30,.5,.8387,.1657],cottonfarm2:[395,1867,24,31,.5,.8826,.1713],cottonfarm3:[779,1867,27,29,.5,.8621,.1602],cottonfarm4:[1254,1823,38,35,.5,.848,.1933],cottonfarm5:[1298,1823,31,35,.5,.872,.1933],cottonfarm6:[1127,1823,29,36,.5,.8822,.1989],cottonfarm7:[457,1541,44,59,.5,.8976,.3259],cottonfarm8:[1446,1461,57,63,.5,.8794,.348],cottonfarm9:[962,1461,64,65,.5,.8702,.3591]},ki={w:z6,h:G6,kinds:H6,frames:V6},B0=2048,wa=8,Fs="uniform highp sampler2DArray uSkins;",gi=(navigator.deviceMemory??8)<=4?.5:1,ei=s=>Math.ceil(s*gi),ec=s=>createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none",...gi<1?{resizeWidth:ei(s.width),resizeHeight:ei(s.height),resizeQuality:"high"}:{}});class W6{constructor(t){I(this,"map",{value:null});I(this,"rows",[]);I(this,"free",[]);I(this,"kept",new Map);this.renderer=t,t.domElement.addEventListener("webglcontextrestored",()=>{if(!this.map.value)return;if(this.map.value=this.stack(this.sheets),gi===1){this.fill([...this.kept.values()].map(n=>()=>this.lay(n.img,n.slot)));return}const e=[...this.kept.values()],i=this.map.value;Promise.all(e.map(n=>ec(n.img))).then(n=>{this.map.value===i&&this.fill(e.map((a,r)=>()=>this.lay(n[r],a.slot))),n.forEach(a=>a.close())})})}slot(t){var e;return(e=this.kept.get(t))==null?void 0:e.slot}get sheets(){var t;return((t=this.map.value)==null?void 0:t.image.depth)??0}add(t){const e=(o,l)=>l.img.height-o.img.height||l.img.width-o.img.width,i=t.filter(o=>!this.kept.has(o.name)).sort(e),n=this.map.value;if(!i.length)return!1;for(const{name:o,img:l}of i)this.kept.set(o,{img:l,slot:this.place(ei(l.width),ei(l.height))});if(n&&n.image.depth>=this.rows.length)return this.fill(i.map(o=>()=>this.lay(o.bits,this.slot(o.name)))),!1;const a=new Map([...this.kept].map(([o,l])=>[o,l.slot])),r=new Map(i.map(o=>[o.name,o.bits]));this.rows=[],this.free=[];for(const o of[...this.kept.values()].sort(e))o.slot=this.place(ei(o.img.width),ei(o.img.height));return this.map.value=this.stack(this.rows.length+1),this.fill([...this.kept].map(([o,l])=>()=>{const h=r.get(o),c=a.get(o);h?this.lay(h,l.slot):this.renderer.copyTextureToTexture(n,this.map.value,new si(new k(c.x,c.y,c.layer),new k(c.x+c.w,c.y+c.h,c.layer+1)),new k(l.slot.x,l.slot.y,l.slot.layer))})),n==null||n.dispose(),!0}drop(t){const e=this.kept.get(t);e&&(this.free.push(e.slot),this.kept.delete(t))}place(t,e){var n;const i=this.free.filter(a=>a.w>=t&&a.h>=e).sort((a,r)=>a.w*a.h-r.w*r.h)[0];if(i)return this.free.splice(this.free.indexOf(i),1),i;for(let a=0;;a++){const r=(n=this.rows)[a]??(n[a]=[]),o=r.find(c=>c.h>=e&&c.x+t<=B0);if(o){const c=o.x;return o.x+=t+wa,{x:c,y:o.y,w:t,h:e,layer:a}}const l=r.at(-1),h=l?l.y+l.h+wa:0;if(h+e<=B0)return r.push({y:h,h:e,x:t+wa}),{x:0,y:h,w:t,h:e,layer:a}}}stack(t){const e=new Xr(null,B0,B0,t);return e.source.dataReady=!1,e.colorSpace=Pe,e.flipY=!0,e.unpackAlignment=4,e.anisotropy=8,e.magFilter=Ue,e.minFilter=xi,e.generateMipmaps=!0,e.needsUpdate=!0,e}fill(t){const e=this.map.value;this.renderer.initTexture(e),t.forEach((i,n)=>{e.generateMipmaps=n===t.length-1,i()}),e.generateMipmaps=!0}lay(t,e){this.renderer.copyTextureToTexture(new Te(t),this.map.value,null,new k(e.x,e.y,e.layer))}}const X6=""+new URL("solid-Bh1Gps66.bin",import.meta.url).href,q6=""+new URL("solid-_RUwRSaq.webp",import.meta.url).href,me=(s,t,e)=>Math.max(t,Math.min(e,s)),qt=(s,t,e)=>s+(t-s)*e,u0=(s,t,e)=>{const i=me((s-t)/(e-t),0,1);return i*i*(3-2*i)},Sn=(s,t)=>{const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ba=(s,t)=>{const e=Math.floor(s),i=Math.floor(t),n=s-e,a=t-i,r=n*n*(3-2*n),o=a*a*(3-2*a);return qt(qt(Sn(e,i),Sn(e+1,i),r),qt(Sn(e,i+1),Sn(e+1,i+1),r),o)},Os=(s,t)=>ba(s,t)*.55+ba(s*2.1+5,t*2.1)*.3+ba(s*4.3,t*4.3+9)*.15,Yt=(s,t,e)=>Sn(s*1.31+e*7.7,t*1.73+e*3.1),Jt=4,Gl=.34,Er=-2.9;function Hl(s,t,e){const n=new Float32Array(t*e),a=Math.max(t,e),r=new Float32Array(a),o=new Int32Array(a),l=new Float32Array(a+1);for(let c=0;c<n.length;c++)n[c]=s[c]?0:1e9;const h=(c,f,d)=>{for(let m=0;m<d;m++)r[m]=n[c+m*f];let u=0;o[0]=0,l[0]=-1e9,l[1]=1e9;for(let m=1;m<d;m++){let v=(r[m]+m*m-r[o[u]]-o[u]*o[u])/(2*m-2*o[u]);for(;v<=l[u];)u--,v=(r[m]+m*m-r[o[u]]-o[u]*o[u])/(2*m-2*o[u]);u++,o[u]=m,l[u]=v,l[u+1]=1e9}u=0;for(let m=0;m<d;m++){for(;l[u+1]<m;)u++;const v=m-o[u];n[c+m*f]=v*v+r[o[u]]}};for(let c=0;c<t;c++)h(c,t,e);for(let c=0;c<e;c++)h(c*t,1,t);for(let c=0;c<n.length;c++)n[c]=Math.sqrt(n[c]);return n}function Vl(s,t,e){const i=t*Jt,n=e*Jt,a=new Uint8Array(i*n),r=new Uint8Array(i*n);for(let h=0;h<n;h++)for(let c=0;c<i;c++){const f=s((h>>2)*t+(c>>2));a[h*i+c]=f?1:0,r[h*i+c]=f?0:1}const o=Hl(a,i,n),l=Hl(r,i,n);for(let h=0;h<o.length;h++)o[h]=(a[h]?l[h]-.5:.5-o[h])/Jt;return o}function Wl(s,t,e,i){const n=new Float32Array(s.length),a=(r,o,l,h,c,f)=>{for(let d=0;d<c;d++){const u=d*f;let m=r[u]*(i+1);for(let v=0;v<i;v++)m+=r[u+Math.min(h-1,v)*l];for(let v=0;v<h;v++)m+=r[u+Math.min(h-1,v+i)*l]-r[u+Math.max(0,v-i-1)*l],o[u+v*l]=m/(2*i+1)}};for(let r=0;r<2;r++)a(s,n,1,t,e,t),a(n,s,t,e,t,1)}class Y6{constructor(t,e,i,n=!1){I(this,"W");I(this,"H");I(this,"raw");I(this,"table");this.w=e,this.h=i;const a=this.W=e*Jt,r=this.H=i*Jt,o=Vl(c=>t[c]!=="sea",e,i),l=Vl(c=>t[c]==="rock"||t[c]==="ore",e,i);Wl(o,a,r,1),Wl(l,a,r,1);const h=this.raw=new Float32Array(a*r);for(let c=0;c<r;c++)for(let f=0;f<a;f++){const d=c*a+f;let u=o[d];if(u<(n?-1.6:-9)){h[d]=n?Er:-2.65;continue}const m=f/Jt,v=c/Jt;u<1.4&&(u+=(Os(m*.7+20,v*.7)-.5)*.42);let p=n?qt(Er,Gl,u0(u,-.62,.02)*.93+.07*u0(u,-.1,.5)):Gl*u0(u,-.32,.8)-2.35*u0(-u,.22,6.5)-.3*u0(-u,-.05,.42);const g=l[d];g>-.35&&(p+=(.62*u0(g,-.3,.9)+.75*u0(g,.7,3))*(.55+Os(m*1.1,v*1.1)*.95)),h[d]=p}this.table=h.slice()}at(t,e){const i=me(t*Jt-.5,0,this.W-1.001),n=me(e*Jt-.5,0,this.H-1.001),a=Math.floor(i),r=Math.floor(n),o=i-a,l=n-r,h=r*this.W+a,c=this.table;return(c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+this.W]*(1-o)+c[h+this.W+1]*o)*l}level(t){let e=0,i=0;for(let n=Math.floor(t.y*Jt);n<(t.y+t.size)*Jt;n++)for(let a=Math.floor(t.x*Jt);a<(t.x+t.size)*Jt;a++)e+=this.raw[n*this.W+a]??0,i++;return me(e/Math.max(1,i),.24,.42)}lay(t,e={x0:0,y0:0,x1:this.W,y1:this.H}){const{W:i,raw:n,table:a}=this;for(let r=e.y0;r<e.y1;r++)a.set(n.subarray(r*i+e.x0,r*i+e.x1),r*i+e.x0);for(const r of t){const o=r.x+r.size,l=r.y+r.size,h=Math.max(e.x0,(r.x-1)*Jt),c=Math.min(e.x1,(o+1)*Jt),f=Math.max(e.y0,(r.y-1)*Jt),d=Math.min(e.y1,(l+1)*Jt);if(h>=c||f>=d)continue;const u=this.level(r);for(let m=f;m<d;m++)for(let v=h;v<c;v++){const p=(v+.5)/Jt,g=(m+.5)/Jt,M=Math.max(r.x-p,p-o,r.y-g,g-l),T=m*i+v,x=a[T];a[T]=qt(u,x,u0(M,.02,.6))}}}}class Ea{constructor(t,e){I(this,"d");I(this,"was",new Map);this.w=t,this.h=e,this.d=new Float32Array(t*Jt*e*Jt).fill(1)}mark(t){const e=this.w*Jt,i=this.h*Jt,n=new Map(t.map(l=>[(l.y*this.w+l.x)*16+l.size,l])),a=this.was,r={x0:e,y0:i,x1:0,y1:0},o=({x:l,y:h,size:c})=>{r.x0=Math.max(0,Math.min(r.x0,(l-1)*Jt)),r.y0=Math.max(0,Math.min(r.y0,(h-1)*Jt)),r.x1=Math.min(e,Math.max(r.x1,(l+c+1)*Jt)),r.y1=Math.min(i,Math.max(r.y1,(h+c+1)*Jt))};for(const[l,h]of n)a.has(l)||o(h);for(const[l,h]of a)n.has(l)||o(h);if(this.was=n,r.x0>=r.x1)return null;for(let l=r.y0;l<r.y1;l++)this.d.fill(1,l*e+r.x0,l*e+r.x1);for(const{x:l,y:h,size:c}of n.values())for(let f=Math.max(r.y0,(h-1)*Jt);f<Math.min(r.y1,(h+c+1)*Jt);f++)for(let d=Math.max(r.x0,(l-1)*Jt);d<Math.min(r.x1,(l+c+1)*Jt);d++){const u=(d+.5)/Jt,m=(f+.5)/Jt,v=Math.max(l-u,u-l-c,h-m,m-h-c),p=f*e+d;v<this.d[p]&&(this.d[p]=v)}return r}}const Mt={time:{value:0},night:{value:0},sun:{value:new k(0,1,0)},top:{value:new Ft},horizon:{value:new Ft},glow:{value:new Ft},noise:{value:null},tiles:{value:null},mapSize:{value:new Lt(1,1)},mist:{value:new Ft},trees:{value:1}};{const t=new Uint8Array(65536),e=new Uint8Array(256*256*4);let i=7;for(let a=0;a<256*256;a++)i=Math.imul(i,1103515245)+12345&2147483647,t[a]=i>>12&255;for(let a=0;a<256;a++)for(let r=0;r<256;r++)e.set([t[a*256+r],t[(a+17&255)*256+(r+37&255)],0,255],(a*256+r)*4);const n=new Gs(e,256,256);n.wrapS=n.wrapT=bs,n.minFilter=n.magFilter=Ue,n.needsUpdate=!0,Mt.noise.value=n}const Yi=`
uniform sampler2D uNoise;
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 t=texture2D(uNoise,((i.xy+vec2(37.,17.)*i.z)+f.xy+.5)/256.).rg; return mix(t.x,t.y,f.z); }`;function $6(){const s=new Hs({vertexColors:!0,side:Ge});return s.onBeforeCompile=t=>{t.uniforms.uTime=Mt.time,t.uniforms.uNight=Mt.night,t.uniforms.uNoise=Mt.noise,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLoc; attribute float aTex; varying vec3 vLoc, vWp; varying float vTex; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc = aLoc; vTex = aTex; vec4 wp0 = vec4(position,1.);
#ifdef USE_INSTANCING
wp0 = instanceMatrix*wp0;
#endif
vWp = (modelMatrix*wp0).xyz;
if (aTex > 4.5 && aTex < 5.5) { float k = position.y*position.y*.018; transformed.x += sin(uTime*1.3+vWp.x*.7+vWp.z*.5)*k + sin(uTime*3.7+vWp.x*5.)*.004; transformed.z += cos(uTime*1.1+vWp.z*.8)*k; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc, vWp; varying float vTex; uniform float uNight; ${Yi}`).replace("#include <color_fragment>",`#include <color_fragment>
int tx = int(vTex+.5); vec3 q = vLoc; vec3 dc = diffuseColor.rgb;
if (tx==1) dc *= .93 + vn(vWp*4.3)*.13 + (vn(vWp*31.)-.5)*.13;
else if (tx==2) { float g = vn(vec3(q.x*70.,q.y*6.,q.z*70.)); dc *= .95+(g-.5)*.42 - smoothstep(.64,.74,g)*.14; }
else if (tx==5) dc *= .9+vn(vWp*4.3)*.2;
diffuseColor.rgb = dc;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if (tx==5) normal = normalize(vNormal); // leaves are lit by the way they grow, not by which side shows`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (tx==5) totalEmissiveRadiance += diffuseColor.rgb*.16*(1.-uNight);`)},s}const mn=[[5,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85],[6.6,13,"#ffb27a",2.5,"#5f8fc0","#f3c6a0",.9,.95,.12],[9,38,"#ffe6c2",3.5,"#4b94cf","#cfe4e6",1.15,.92,0],[12.5,62,"#fff3df",3.8,"#3f8dcf","#c9e3ec",1.25,.88,0],[16,36,"#ffdcae",3.7,"#3f8fd6","#b9d8e6",1.15,.92,0],[18,14,"#ffb273",3.3,"#5f86b8","#f6c49a",1.25,1,.18],[19,9,"#e58a78",1.2,"#3a4f8a","#cf8b9a",1.15,1.02,.65],[20.2,40,"#86a6ff",1.5,"#182a58","#3d5b96",1.35,1.12,1],[22,50,"#86a6ff",1.6,"#142450","#38548c",1.4,1.12,1],[28,40,"#86a6ff",1.5,"#162754","#3a5690",1.35,1.12,1],[29,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85]],K6=new Ft,ls=new Ft,Ta=2048;class Z6{constructor(t,e){I(this,"sun",new Wf("#fff",3));I(this,"fill",new Gf("#fff","#a57a55",1));this.scene=t,this.renderer=e,t.add(this.sun,this.sun.target,this.fill),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Ta,Ta),this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=2.2}set(t,e){let i=t<5?t+24:t,n=0;for(i=Math.min(i,29);n<mn.length-2&&mn[n+1][0]<i;)n++;const a=mn[n],r=mn[n+1],o=me((i-a[0])/(r[0]-a[0]),0,1),l=mn[3],h=qt(a[8],r[8],o);e*=h;const c=m=>qt(qt(a[m],r[m],o),l[m],e),f=(m,v)=>m.copy(K6.set(a[v])).lerp(ls.set(r[v]),o).lerp(ls.set(l[v]),e),d=c(1)*Math.PI/180,u=i>28?qt(2.5,-.59,i-28):i>19.6?2.5:qt(-.35,2.75,(i-6)/13);Mt.sun.value.set(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)*.75+.16).normalize(),f(this.sun.color,2),f(Mt.top.value,4),f(Mt.horizon.value,5),this.sun.intensity=c(3),Mt.night.value=c(8),this.fill.color.copy(Mt.top.value).lerp(Mt.horizon.value,.55).lerp(ls.set("#ffffff"),.35),this.fill.groundColor.set("#a57a55").lerp(ls.set("#1d2c55"),Mt.night.value),this.fill.intensity=c(6)*1.25,this.renderer.toneMappingExposure=c(7),Mt.glow.value.copy(this.sun.color)}aim(t,e,i){const n=this.sun.shadow.camera,a=i*2/Ta,r=60+i*2;n.right!==i&&(n.left=n.bottom=-i,n.right=n.top=i,n.near=1,n.far=r*2,n.updateProjectionMatrix()),this.sun.target.position.set(Math.round(t/a)*a,0,Math.round(e/a)*a),this.sun.position.copy(this.sun.target.position).addScaledVector(Mt.sun.value,r),this.sun.shadow.normalBias=a*1.6}}const ic="vec3 normal = normalize((viewMatrix*vec4(normalize(uSunDir*vec3(.6,0.,.6)+vec3(0.,1.,0.)),0.)).xyz); vec3 nonPerturbedNormal = normal;",Xl=`
uniform vec3 uSunDir; attribute vec4 aAt; attribute vec4 aRect; attribute vec4 aSize; attribute vec4 aLook; attribute vec4 aSpin; varying vec2 vCard; varying float vSheet; varying vec4 vLook; uniform float uFade; // aSize: width, height, foot x, foot y. aLook: tint, then how solid. aSpin: turn, tiles towards the viewer, shift
vec2 cardOff() { vec2 o = vec2((uv.x-aSize.z)*aSize.x, (uv.y-1.+aSize.w)*aSize.y)*abs(aAt.w); float c = cos(aSpin.x), s = sin(aSpin.x); return vec2(o.x*c+o.y*s, o.y*c-o.x*s)+aSpin.zw; }
void cardUv() { vSheet = aSpin.w; vCard = aRect.xy+vec2(aAt.w<0. ? 1.-uv.x : uv.x,uv.y)*aRect.zw; vLook = vec4(aLook.rgb,aLook.a*uFade); }`,nc="float cl = max(0.,min(diffuseColor.r,diffuseColor.b)-diffuseColor.g); diffuseColor.rgb += (vCloth-vec3(1.,0.,1.))*cl;",sc="vec3 clothOf(float c) { vec3 s = vec3(floor(c/65536.),floor(mod(c,65536.)/256.),mod(c,256.))/255.; return s*s*(s*.31+.69); }",hs=new a0(1,1),ql=["aAt","aRect","aSize","aLook","aSpin"];function J6(s,t,e){const i=!!e,n=i?"texture(uSkins, vec3(vCard, vSheet))":"texture2D(map, vCard)",a=l=>i?l.replace("+aSpin.zw; }","; }"):l,r=new Hs({map:s,alphaTest:.45,alphaToCoverage:!0});r.onBeforeCompile=l=>{l.uniforms.uSunDir=Mt.sun,l.uniforms.uFade=t,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${a(Xl)}${i?`varying vec3 vCloth; ${sc}`:""}`).replace("#include <project_vertex>",`cardUv(); ${i?"vCloth = clothOf(aSpin.z);":""} vec4 foot = viewMatrix*vec4(aAt.xyz,1.); vec2 off = cardOff(); vec4 mvPosition = foot+vec4(off,0.,0.); gl_Position = projectionMatrix*mvPosition;
vec3 up = (viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 dq = projectionMatrix*vec4(mvPosition.xy, foot.z+up.z*max(off.y,0.)/max(up.y,.25)+max(-off.y,0.)*up.y/max(up.z,.2)+.04+aSpin.y, 1.); gl_Position.z = dq.z/dq.w*gl_Position.w;`).replace("#include <worldpos_vertex>","vec4 worldPosition = vec4(aAt.xyz+vec3(0.,max(off.y,0.),0.)+uSunDir*.3,1.); // a little towards the sun, out of its own shadow"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; uniform vec3 uSunDir;${i?` varying vec3 vCloth; varying float vSheet; ${Fs}`:""}`).replace("#include <map_fragment>",`diffuseColor *= ${n}; ${i?nc:""} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a; // the screen mixes in as much of what is behind`).replace("#include <normal_fragment_begin>",ic)};const o=new jr({map:s,alphaTest:.45,side:Ge});return o.onBeforeCompile=l=>{l.uniforms.uFade=t,l.uniforms.uSunDir=Mt.sun,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${a(Xl)}`).replace("#include <project_vertex>","cardUv(); vec2 off = cardOff(); vec3 rt = normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); vec4 mvPosition = viewMatrix*vec4(aAt.xyz+rt*off.x+vec3(0.,off.y*1.1,0.),1.); gl_Position = projectionMatrix*mvPosition;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; ${i?`varying float vSheet; ${Fs}`:""}`).replace("#include <map_fragment>",`if (vLook.a < .5) discard; diffuseColor *= ${n};`)},r.customProgramCacheKey=()=>`card${i}`,o.customProgramCacheKey=()=>`card shade${i}`,{face:r,shade:o}}class m0{constructor(t,e,i={}){I(this,"mesh");I(this,"n",0);I(this,"room",0);I(this,"at");I(this,"rect");I(this,"size");I(this,"look");I(this,"spin");I(this,"mats");this.sheet=t,this.opts=i,this.mats=J6(t.map,i.fade??{value:1},i.skins),this.mesh=new Se(new Si,this.mats.face),this.mesh.customDepthMaterial=this.mats.shade,this.mesh.castShadow=i.cast??!0,this.mesh.receiveShadow=i.shaded??!0,this.mesh.frustumCulled=!1,this.grow(e)}get count(){return this.n}has(t){return t in this.sheet.frames}grow(t){const e=this.mesh.geometry,i=new Si,n=[this.at,this.rect,this.size,this.look,this.spin];i.index=hs.index,i.setAttribute("position",hs.attributes.position),i.setAttribute("uv",hs.attributes.uv),i.setAttribute("normal",hs.attributes.normal);const a=ql.map((r,o)=>{const l=new Float32Array(t*4);return n[o]&&l.set(n[o]),i.setAttribute(r,new E0(l,4).setUsage(ii)),l});[this.at,this.rect,this.size,this.look,this.spin]=a,i.instanceCount=0,this.mesh.geometry=i,this.room=t,e==null||e.dispose()}begin(){return this.n=0,this}add(t,e,i,n,a={}){const r=this.sheet.frames[t];if(!r)return!1;this.n>=this.room&&this.grow(this.room*2);const o=this.n++*4,{w:l,h}=this.sheet,c=a.part??1,f=r[3]*c,d=r[6]*c,u=a.tint??16777215,m=v=>{const p=(u>>v&255)/255;return p*p*(p*.31+.69)};return this.at[o]=e,this.at[o+1]=i,this.at[o+2]=n,this.at[o+3]=(a.scale??1)*(a.flip?-1:1),this.rect[o]=r[0]/l,this.rect[o+1]=1-(r[1]+r[3])/h,this.rect[o+2]=r[2]/l,this.rect[o+3]=f/h,this.size[o]=r[6]*r[2]/r[3],this.size[o+1]=d,this.size[o+2]=a.flip?1-r[4]:r[4],this.size[o+3]=1-(1-r[5])/c,this.look[o]=m(16),this.look[o+1]=m(8),this.look[o+2]=m(0),this.look[o+3]=a.fade??1,this.spin[o]=a.angle??0,this.spin[o+1]=a.near??0,this.spin[o+2]=this.opts.skins?a.cloth??0:a.dx??0,this.spin[o+3]=this.opts.skins?a.sheet??0:a.dy??0,!0}end(){const t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(const e of ql){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*4),i.needsUpdate=!0}}dispose(){this.mesh.geometry.dispose(),this.mats.face.dispose(),this.mats.shade.dispose()}}function j0(s,t,e){return{back:s*Math.sin(e)+t*Math.cos(e)<-.01,left:s*Math.cos(e)-t*Math.sin(e)<-.01}}const Zt=(s,t,e)=>new k(s,t,e),Yl={none:0,earth:1,wood:2,thatch:3,cloth:4,leaf:5,lit:6,weave:7},ac=Math.PI*2;let xs=11;const Q6=s=>{xs=s},X0=()=>(xs=xs*1103515245+12345&2147483647,xs/2147483647),n0=s=>(X0()-.5)*2*s,In={wall:["#bd6a49","earth"],wallLight:["#cc8b66","earth"],wallDark:["#8f4c36","earth"],relief:["#e0a97c","earth"],yard:["#c07a50","earth"],wood:["#80553a","wood"],woodDark:["#5c3b28","wood"],woodLight:["#a87a50","wood"],mat:["#c7a263","weave"],basket:["#b98d4f","weave"],clay:["#b3603a","earth"],clayDark:["#7d4229","earth"],sack:["#d3c19a","cloth"],dark:["#2c1c15","none"],lit:["#4a3020","lit"],indigo:["#34479b","cloth"],ochre:["#e0a530","cloth"],cream:["#efe3c8","cloth"],crimson:["#b5342f","cloth"],teal:["#2f8a83","cloth"],team:["#2f7fe0","cloth"],stone:["#a79684","earth"],leaf:["#6f9f3f","leaf"],leafDark:["#4f8236","leaf"],leafGold:["#8fa445","leaf"],palm:["#7aa845","leaf"],trunk:["#8d7359","wood"],skin:["#6b4029","none"],skinDark:["#4e2d1e","none"],fish:["#aab7bd","none"],yam:["#8a5a38","earth"],soil:["#7c482e","earth"]};class j6{constructor(){I(this,"pos",[]);I(this,"nor",[]);I(this,"col",[]);I(this,"loc",[]);I(this,"tex",[]);I(this,"stack",[new jt])}at(t,e,i,n,a){this.stack.push(this.stack.at(-1).clone().multiply(new jt().makeRotationY(n).setPosition(t,e,i))),a(),this.stack.pop()}put(t,e,{m:i,vary:n=.06,smooth:a=!1,tint:r}={}){const[o,l]=In[e],h=t.index?t.toNonIndexed():t;a||h.computeVertexNormals();const c=new Ft(r??o),f=1+n0(n),d=Yl[l],u=this.stack.at(-1).clone();i&&u.multiply(i);const m=new Ut().getNormalMatrix(u),v=h.attributes.position,p=h.attributes.normal,g=h.attributes.loc,M=Zt(),T=Zt();h.computeBoundingBox();const x=h.boundingBox.getSize(Zt()),A=x.x>=x.y&&x.x>=x.z?0:x.z>=x.y?2:1,S=X0()*9;for(let _=0;_<v.count;_++){if(M.fromBufferAttribute(v,_),T.fromBufferAttribute(p,_).applyMatrix3(m).normalize(),g)this.loc.push(g.getX(_),g.getY(_),g.getZ(_));else{const L=[M.x,M.y,M.z];this.loc.push(L[(A+1)%3]+S,L[A],L[(A+2)%3]+S)}M.applyMatrix4(u);const w=d===Yl.leaf?1:.7+.3*cf.smoothstep(M.y,-.02,.22);this.pos.push(M.x,M.y,M.z),this.nor.push(T.x,T.y,T.z),this.col.push(c.r*f*w,c.g*f*w,c.b*f*w),this.tex.push(d)}}box(t,e,i,n,a,r,o,{taper:l=0,ry:h=0,rx:c=0,rz:f=0,...d}={}){const u=new en(n,a,r).translate(0,a/2,0);if(l){const m=u.attributes.position;for(let v=0;v<m.count;v++)m.getY(v)>a/2&&(m.setX(v,m.getX(v)-Math.sign(m.getX(v))*l),m.setZ(v,m.getZ(v)-Math.sign(m.getZ(v))*l))}this.put(u,o,{...d,m:new jt().makeRotationFromEuler(new R0(c,h,f,"YXZ")).setPosition(t,e,i)})}rod(t,e,i,n,{seg:a=6,r2:r=i,...o}={}){const l=e.clone().sub(t),h=l.length();this.put(new Kr(r,i,h,a).translate(0,h/2,0),n,{smooth:!0,...o,m:new jt().compose(t,new bi().setFromUnitVectors(Zt(0,1,0),l.normalize()),Zt(1,1,1))})}post(t,e,i,n,a=.028,r="wood"){this.rod(Zt(t+n0(.006),e,i+n0(.006)),Zt(t,e+n,i),a,r,{r2:a*.88})}lathe(t,e,i,n,a,r={}){this.put(new Qr(n.map(([o,l])=>new Lt(o,l)),r.seg??12).translate(t,e,i),a,{smooth:!0,...r})}ball(t,e,i,n,a,r={}){this.put(new Jr(n,r.detail??1).scale(r.sx??1,r.sy??1,r.sz??1).translate(t,e,i),a,{smooth:!0,...r})}logs(t,e,i,n,a=3,r=.045,o=0){this.at(t,e,i,o,()=>{for(let l=0;l<a;l++)for(let h=0;h<a-l;h++)this.rod(Zt(-n/2+n0(.03),r+l*r*1.75,(h-(a-l-1)/2)*r*2.02),Zt(n/2+n0(.03),r+l*r*1.75,(h-(a-l-1)/2)*r*2.02),r,"woodLight",{seg:7,vary:.12})})}build(){const t=new _e;for(const[e,i,n]of[["position",this.pos,3],["normal",this.nor,3],["color",this.col,3],["aLoc",this.loc,3],["aTex",this.tex,1]])t.setAttribute(e,new ee(i,n));return t}}const U0=(s,t)=>{Q6(s);const e=new j6;return t(e),e.build()};function ks(s,t,e,i,n,a=1){const r=Zt(n0(1),n0(1),n0(1)).cross(e).normalize(),o=e.clone().cross(r),l=t.clone().addScaledVector(r,i).addScaledVector(e,i*.25),h=t.clone().addScaledVector(r,-i),c=t.clone().addScaledVector(o,i*.6),f=t.clone().addScaledVector(o,-i*.6),d=new _e;d.setAttribute("position",new ee([h,c,l,h,l,f].flatMap(u=>[u.x,u.y,u.z]),3)),d.setAttribute("normal",new ee(Array(6).fill([e.x,e.y,e.z]).flat(),3)),s.put(d,n,{smooth:!0,vary:.16,tint:"#"+new Ft(In[n][0]).multiplyScalar(a).getHexString()})}function t7(s,t,e,i,n,a=.12){s.ball(t.x,t.y,t.z,e*.8,"leafDark",{detail:1,tint:"#476f30",vary:.03});for(let r=0;r<i;r++){const o=1-(r+.5)/i*1.75,l=r*2.39996,h=Math.sqrt(Math.max(0,1-o*o)),c=Zt(Math.cos(l)*h,o,Math.sin(l)*h);ks(s,t.clone().addScaledVector(c,e*(.86+X0()*.2)),c.clone().add(Zt(0,.35,0)).normalize(),a*(.8+X0()*.5),n,.72+.34*(o+1)/2)}}const gn=(s,t,e)=>{for(let i=0;i<t;i++)for(let n=0;n<s;n++)e(-.5+(n+.5)/s+n0(.02),-.5+(i+.5)/t+n0(.02))},Aa=(s,t,e,i,n,a,r,o,l=7)=>{s.ball(t,i*.75,e,i*.85,n,{detail:0});for(let h=0;h<l;h++){const c=h*2.4+n0(.4),f=.3+.7*(h/l),d=Math.sqrt(1-f*f*.7);ks(s,Zt(t+Math.cos(c)*i*d,i*(.35+f),e+Math.sin(c)*i*d),Zt(Math.cos(c),.7,Math.sin(c)).normalize(),i*.55,n==="leafDark"?"leaf":n)}for(let h=0;h<r;h++){const c=X0()*ac,f=X0();s.ball(t+Math.cos(c)*i*.95,i*(.4+f*.9),e+Math.sin(c)*i*.95,o,a,{detail:0})}};In.cocoa=["#b8622c","earth"];In.gold=["#d9a730","earth"];In.herb=["#5d9c4a","leaf"];const Ms={scaffold:()=>U0(97,s=>{for(const t of[-.86,0,.86])for(const e of[-.86,.86])s.post(t,0,e,1.75,.026,"woodLight");for(const t of[-.86,.86])s.post(t,0,0,1.75,.026,"woodLight");for(const t of[.62,1.25])for(const e of[-1,1])s.box(0,t,e*.86,1.86,.025,.17,"wood"),s.box(e*.86,t,0,.17,.025,1.86,"wood");for(const t of[-1,1])s.rod(Zt(-.86,.05,t*.88),Zt(0,1.2,t*.88),.016,"wood"),s.rod(Zt(.86,.05,t*.88),Zt(0,1.2,t*.88),.016,"wood"),s.rod(Zt(t*.88,.05,-.86),Zt(t*.88,1.2,0),.016,"wood");for(const t of[.3,.46])s.rod(Zt(t,0,1.12),Zt(t,1.3,.9),.014,"woodLight");for(let t=0;t<7;t++)s.rod(Zt(.3,.14+t*.17,1.1-t*.029),Zt(.46,.14+t*.17,1.1-t*.029),.01,"woodLight");s.logs(-.45,0,1.05,.6)}),bush:()=>U0(67,s=>{for(const[t,e,i]of[[0,0,.17],[.14,.06,.12],[-.1,.1,.11]])t7(s,Zt(t,i*.7,e),i,26,"leaf",.075)}),grass:()=>U0(73,s=>{for(let t=0;t<9;t++){const e=X0()*ac,i=X0()*.08,n=.07+X0()*.09,a=Math.cos(e)*i,r=Math.sin(e)*i,o=.011,l=new _e;l.setAttribute("position",new ee([a-o*Math.sin(e),0,r+o*Math.cos(e),a+o*Math.sin(e),0,r-o*Math.cos(e),a+Math.cos(e)*n*.5,n,r+Math.sin(e)*n*.5],3)),l.setAttribute("normal",new ee([0,1,0,0,1,0,0,1,0],3)),s.put(l,"palm",{smooth:!0,vary:.2,tint:"#93a148"})}}),goat:()=>U0(83,s=>{s.ball(0,.13,0,.065,"cream",{sz:1.6}),s.ball(0,.19,.12,.034,"cream",{sz:1.4});for(const t of[-1,1]){for(const e of[-1,1])s.rod(Zt(t*.03,0,e*.06),Zt(t*.03,.1,e*.055),.01,"wallLight",{seg:4});s.rod(Zt(t*.015,.21,.1),Zt(t*.03,.25,.07),.006,"woodDark",{seg:4})}}),farm:()=>U0(41,s=>gn(2,2,(t,e)=>{s.lathe(t,-.02,e,[[.17,0],[.13,.07],[.05,.12],[0,.125]],"soil",{seg:7,vary:.1}),s.post(t,.08,e,.36,.009,"woodLight");for(let i=0;i<6;i++){const n=i*2.4,a=.14+i*.045;ks(s,Zt(t+Math.cos(n)*.05,a,e+Math.sin(n)*.05),Zt(Math.cos(n),.5,Math.sin(n)).normalize(),.055,i%3?"leaf":"palm")}})),fibreFarm:()=>U0(43,s=>gn(3,2,(t,e)=>Aa(s,t,e,.115,"leafDark","cream",5,.028,5))),herbGarden:()=>U0(45,s=>gn(3,3,(t,e)=>{for(let i=0;i<6;i++){const n=i*1.05+n0(.3);ks(s,Zt(t+Math.cos(n)*.05,.06+i%2*.04,e+Math.sin(n)*.05),Zt(Math.cos(n),1,Math.sin(n)).normalize(),.075,i%2?"herb":"leafDark")}})),plantation1:()=>U0(47,s=>gn(2,2,(t,e)=>Aa(s,t,e,.16,"leafDark","cocoa",5,.034))),plantation2:()=>U0(49,s=>gn(2,2,(t,e)=>Aa(s,t,e,.16,"leaf","gold",5,.03)))},H0=Zc,rc="./assets/buildings/",$l=256/Math.SQRT2,Tr={coast_house_t1:"compound",coast_house_t2:"traders",coast_depot_l1:"wharf",coast_market_l1:"market",coast_farm_l1:"farm",coast_fishery_l1:"fishers",coast_woodcutter_l1:"timber",coast_shrine_l1:"shrine",coast_weaver_l1:"weaving",coast_shipyard_l1:"canoes",coast_fibreFarm_l1:"cottonfarm"},Ar={coast:{info:wp,bin:s4},sail:{info:sm,bin:bp},sky:{info:B6,bin:am}},e0=Object.assign({},...Object.values(Ar).map(s=>s.info)),e7="./assets/solid/",Kl=["fountain","garden","statue","lantern"],i7={fountain:.8,garden:.66,statue:.6,lantern:.62},Zl=42,Xi=Math.PI/2,_n=new jt;function no(s,t,e){if(t==="house"){const n=`${s}_house_t${e+1}`;return H0[n]?n:null}if(t==="landmark"){const n=`${s}_landmark_l${e}`;return H0[n]?n:null}const i=Math.max(1,e);for(let n=i;n>=1;n--)if(H0[`${s}_${t}_l${n}`])return`${s}_${t}_l${n}`;for(let n=i+1;n<=Ec;n++)if(H0[`${s}_${t}_l${n}`])return`${s}_${t}_l${n}`;return null}const oc=s=>`${rc}${H0[s].file}.webp`,ys=(s,t,e)=>{const i=`${s}_landmark_l${Math.min(5,e)}`;return t==="landmark"&&i in e0?i:no(s,t,e)},n7=(s,t,e)=>{const i=ys(s,t,e);return!!i&&(i in Tr||i in e0)},Ss=s=>Z3(new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error(`could not load ${s}`)),i.src=s})),Ra=async s=>{const t=await fetch(s);if(!t.ok)throw new Error(`could not load ${s}`);return t.arrayBuffer()};async function lc(s){const t=new Te(await Ss(s));return t.colorSpace=Pe,t.anisotropy=8,t.needsUpdate=!0,t}function Ca(s){let t=0;return(e,i)=>{const n=new e(s,t,i);return t+=Math.ceil(i*e.BYTES_PER_ELEMENT/4)*4,n}}function Jl(s,t){const e=new Hs({map:t?null:s,alphaTest:.45,alphaToCoverage:!0,shadowSide:Ge});return e.onBeforeCompile=i=>{i.uniforms.uSunDir=Mt.sun,t&&(i.uniforms.uSkins=t.map),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLook; attribute vec2 aCloth; varying vec4 vLook; varying vec3 vCloth, vSkin; ${sc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLook = aLook; vCloth = clothOf(aCloth.x); vSkin = vec3(uv, aCloth.y);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; varying vec4 vLook; varying vec3 vCloth, vSkin; ${t?Fs:""}`).replace("#include <map_fragment>",`${t?"diffuseColor *= texture(uSkins, vSkin);":"#include <map_fragment>"}
${nc} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a;`).replace("#include <normal_fragment_begin>",ic)},e.customProgramCacheKey=()=>`skin${!!t}`,e}function s7(s){const t=new jr({alphaTest:.45,side:Ge});return t.onBeforeCompile=e=>{e.uniforms.uSkins=s.map,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCloth; varying vec3 vSkin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkin = vec3(uv, aCloth.y);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkin; ${Fs}`).replace("#include <map_fragment>","diffuseColor *= texture(uSkins, vSkin);")},t.customProgramCacheKey=()=>"skin shade",t}function Ql(s,t,e){const i=new _e,n=s.length/3;return i.setAttribute("position",new ee(Float32Array.from(s,a=>a/32767*e),3)),i.setAttribute("normal",new ye(new Int8Array(n*4).fill(90),4,!0)),i.setAttribute("uv",new ye(t,2,!0)),i}class Pa{constructor(t,e,i,n,a=0){I(this,"mesh");I(this,"ids",[]);I(this,"spots",[]);I(this,"room",0);I(this,"look");I(this,"cloth");this.geo=t,this.mat=e,this.group=i,this.shade=n,this.sheet=a,this.grow(n?4:8)}grow(t){const e=this.mesh,i=this.geo.clone();this.look=new E0(new Float32Array(t*4),4),i.setAttribute("aLook",this.look),this.cloth=new E0(new Float32Array(t*2),2),i.setAttribute("aCloth",this.cloth),this.mesh=new Ds(i,this.mat,t),this.mesh.castShadow=!0,this.shade&&(this.mesh.customDepthMaterial=this.shade),this.mesh.frustumCulled=!1,this.mesh.count=0,this.room=t,this.group.add(this.mesh),e&&(this.group.remove(e),e.geometry.dispose(),e.dispose())}begin(t){this.ids=[],this.spots=[],t>this.room&&this.grow(t*2)}add(t,e,{tint:i,fade:n,cloth:a}){const r=this.ids.length;this.ids.push(t),this.spots.push(e.elements[12],e.elements[14]),this.mesh.setMatrixAt(r,e);const o=l=>((i>>l&255)/255)**2;this.look.setXYZW(r,o(16),o(8),o(0),n),this.cloth.setXY(r,a,this.sheet)}end(){this.mesh.count=this.ids.length,this.mesh.visible=this.ids.length>0,this.mesh.boundingSphere=null,this.mesh.instanceMatrix.needsUpdate=!0,this.look.needsUpdate=this.cloth.needsUpdate=!0}cull(t){let e=!1;for(let i=0;i<this.spots.length&&!e;i+=2)e=t(this.spots[i],this.spots[i+1]);this.mesh.visible=e}dispose(){this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}}class a7{constructor(){I(this,"mesh");I(this,"n",0);this.mesh=new Se(new Si,new We({transparent:!0,depthWrite:!1,depthTest:!1,blending:Fa,uniforms:{uNight:Mt.night},vertexShader:"attribute vec4 aAt; varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*(viewMatrix*vec4(aAt.xyz,1.)+vec4(position.xy*aAt.w,0.,0.)); }",fragmentShader:"uniform float uNight; varying vec2 u; void main(){ float d=max(0.,1.-length(u)); gl_FragColor=vec4(1.,.52,.16,d*d*(.35+d)*.62*uNight); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.onBeforeRender=()=>{this.mesh.geometry.instanceCount=Mt.night.value>.04?this.n:0}}show(t,e=0){const i=t.filter(o=>o.part>=1&&!["garden","statue","fountain","watchtower"].includes(o.type)&&(o.type!=="landmark"||o.variant>=5)),n=new a0(1,1),a=new Si,r=new Float32Array(Math.max(1,i.length)*4);a.index=n.index,a.setAttribute("position",n.attributes.position),a.setAttribute("uv",n.attributes.uv),i.forEach((o,l)=>{const h=o.size/2,c=o.turn*Xi,f=o.type==="lantern";e&&o.type==="landmark"?r.set([o.x+h,o.height+e,o.y+h,5.5],l*4):r.set([o.x+h+Math.sin(c)*h*(f?0:.6),o.height+(f?e?.9:.5:.42),o.y+h+Math.cos(c)*h*(f?0:.6),f?2.6:o.type==="market"?3.4:2],l*4)}),a.setAttribute("aAt",new E0(r,4)),this.n=a.instanceCount=i.length,this.mesh.geometry.dispose(),this.mesh.geometry=a}}class r7{constructor(t,e,i){I(this,"group",new s0);I(this,"ghost",new s0);I(this,"kinds",new Map);I(this,"own",new Map);I(this,"skins");I(this,"ownFace");I(this,"ownShade");I(this,"ownSheet",{map:null,w:B0,h:B0,frames:{}});I(this,"ownSmall");I(this,"shapes",new Map);I(this,"missing",new Set);I(this,"last",new Map);I(this,"small");I(this,"ghostSmall");I(this,"solidSheet");I(this,"paintings",new Map);I(this,"decor",new Map);I(this,"decorGeo",new Map);I(this,"scaffold");I(this,"stands",[]);I(this,"lamps",new a7);I(this,"far",!1);I(this,"ghostKey","");I(this,"ghostPic","");I(this,"props",$6());I(this,"frames",[]);this.theme=t,this.changed=e,this.renderer=i,this.ghost.visible=!1,this.group.add(this.lamps.mesh),this.skins=new W6(i),this.ownFace=Jl(null,this.skins),this.ownShade=s7(this.skins),this.ownSmall=new m0(this.ownSheet,256,{skins:this.skins.map,shaded:!1}),this.group.add(this.ownSmall.mesh),this.ownSmall.begin().end()}ahead(t){}async load(t){const e=Ar[this.theme]??Ar.coast,i=this.theme==="coast",n=Kl.some(v=>!(`${this.theme}_${v}_l1`in e0)),[a,r,o,l]=await Promise.all([i?lc(q6):new Te,i?Ra(X6):null,n?Ra(n4):null,Ra(e.bin)]),h=Ca(l);for(const[v,{v:p}]of Object.entries(e.info)){const g=h(Int16Array,p*3),M=h(Uint16Array,p*2);this.shapes.set(v,()=>Ql(g,M,4))}const c=Jl(a),f=ki.kinds,d=r&&Ca(r);if(d)for(const[v,{v:p}]of Object.entries(f)){const g=d(Int16Array,p*3),M=d(Uint16Array,p*2);this.kinds.set(v,new Pa(Ql(g,M,3),c,this.group))}this.solidSheet={map:a,w:ki.w,h:ki.h,frames:ki.frames},this.small=new m0(this.solidSheet,256,{shaded:!1}),this.ghostSmall=new m0(this.solidSheet,16,{cast:!1}),this.group.add(this.small.mesh);const u=o&&Ca(o);if(u)for(const[v,{v:p,i:g,box:M}]of Object.entries(i4)){const T=u(Int16Array,p*3),x=u(Uint16Array,g),A=u(Int8Array,p*3),S=u(Uint8Array,p*3),_=new _e;_.setAttribute("position",new ee(Float32Array.from(T,w=>w/32767*M),3)),_.setAttribute("normal",new ye(A,3,!0)),_.setAttribute("color",new ye(S,3,!0)),_.setIndex(new ye(x,1)),_.setAttribute("aLoc",new ee(new Float32Array(p*3),3)),_.setAttribute("aTex",new ee(new Float32Array(p),1)),this.decorGeo.set(v,_)}this.scaffold=this.crowd(Ms.scaffold(),24),window.addEventListener("online",()=>{this.missing.size&&(this.missing.clear(),this.show(this.stands))});const m=new Set(t.map(([v,p])=>ys(this.theme,v,p)).filter(v=>!!v&&v in e0));await this.fetch([...m])}solid(t){const e=this.own.get(t);return e===void 0&&this.fetch([t]),e??null}async fetch(t){for(const n of t)this.own.set(n,null);const e=(await Promise.all(t.map(async n=>{try{const a=await Ss(`${e7}${e0[n].file}.webp`);return{name:n,img:a,bits:await ec(a)}}catch{return this.own.delete(n),this.missing.add(n),null}}))).filter(n=>n!==null),i=this.skins.add(e);for(const n of e)n.bits.close();for(const n of i?[...e.map(a=>a.name),...[...this.own].filter(([,a])=>a).map(([a])=>a)]:e.map(a=>a.name)){const a=this.own.get(n);a&&(a.kind.dispose(),a.kind.geo.dispose());const r=e0[n],o=this.skins.slot(n),l=this.shapes.get(n)(),h=l.attributes.uv,c=ei(r.w),f=ei(r.h),d=B0-o.y-f,u=new Float32Array(h.count*2);for(let m=0;m<h.count;m++)u[m*2]=(o.x+h.getX(m)*c)/B0,u[m*2+1]=(o.y+h.getY(m)*f)/B0;l.setAttribute("uv",new ye(u,2)),r.small.forEach((m,v)=>{const p=m.slice(3);this.ownSheet.frames[`${n}${v}`]=[p[0]*gi+o.x,p[1]*gi+d,p[2]*gi,p[3]*gi,p[4],p[5],p[6]]}),this.own.set(n,{kind:new Pa(l,this.ownFace,this.group,this.ownShade,o.layer),info:r,sheet:o.layer})}this.show(this.stands),this.ghostKey="",this.changed()}look(t){const e=ys(this.theme,t.type,t.variant);return e&&this.missing.has(e)?no(this.theme,t.type,t.variant):e}crowd(t,e){const i=new Ds(t,this.props,e);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,this.group.add(i),i}painting(t,e){const i=H0[t],n=i.mask?`${t}:${e}`:t,a=this.paintings.get(n);return a!==void 0?a:(this.paintings.set(n,null),(async()=>{const[r,o]=await Promise.all([Ss(oc(t)),i.mask?Ss(`${rc}${i.mask.file}.webp`):null]),l=document.createElement("canvas");l.width=i.w,l.height=i.h;const h=l.getContext("2d",{willReadFrequently:!0});if(h.drawImage(r,0,0),o&&i.mask){const T=document.createElement("canvas");T.width=i.mask.w,T.height=i.mask.h;const x=T.getContext("2d",{willReadFrequently:!0});x.drawImage(o,0,0),x.globalCompositeOperation="multiply",x.fillStyle=`#${e.toString(16).padStart(6,"0")}`,x.fillRect(0,0,T.width,T.height),x.globalCompositeOperation="destination-in",x.drawImage(o,0,0),h.drawImage(T,i.mask.x,i.mask.y)}const c=h.getImageData(0,0,i.w,i.h).data,f=i.w>>3,d=i.h>>3,u=new Uint8Array(f*d);for(let T=0;T<d;T++)for(let x=0;x<f;x++)u[T*f+x]=c[((T*8+4)*i.w+x*8+4)*4+3]>60?1:0;const m=new yi(l);m.colorSpace=Pe,m.anisotropy=8;const v=t.split("_")[1],p=v==="house"?2:Ee[v].w,g=[0,0,i.w,i.h,i.ax/i.w,(i.ay-p*64)/i.h,i.h/$l],M=new m0({map:m,w:i.w,h:i.h,frames:{it:g}},8);this.group.add(M.mesh),this.paintings.set(n,{cards:M,list:[],mask:u,mw:f,mh:d,frame:g}),this.show(this.stands),this.ghostKey="",this.changed()})().catch(()=>{this.paintings.delete(n)}),null)}tidy(t){if(this.stands.length){for(const[e,i]of this.own)!i||t.has(e)||e===this.ghostPic||(i.kind.dispose(),i.kind.geo.dispose(),this.skins.drop(e),this.own.delete(e));for(const[e,i]of this.paintings)!i||t.has(e)||e===this.ghostPic||(this.group.remove(i.cards.mesh),i.cards.dispose(),i.cards.mesh.material.map.dispose(),this.paintings.delete(e))}}show(t){this.stands=t,this.draw(t)}draw(t){const e=new Map,i=new Set,n=new Map,a=(l,h,c)=>{const f=l.get(h);f?f.push(c):l.set(h,[c])},r=(l,h)=>{const c=H0[l].mask?`${l}:${h.cloth}`:l;i.add(c);const f=this.painting(l,h.cloth);f&&f.list.push(h)};for(const l of this.paintings.values())l&&(l.list=[]);for(const l of t){let h=this.look(l);if(h&&h in e0&&!this.missing.has(h))if(i.add(h),this.solid(h))this.last.set(l.id,h);else{const f=this.last.get(l.id);h=f!=null&&f.startsWith(`${this.theme}_${l.type}_`)?f:null}else h&&this.last.set(l.id,h);const c=h&&Tr[h];if(this.decorGeo.has(l.type)&&!this.far&&!(h&&h in e0)){a(n,l.type,l);continue}h&&h in e0&&!this.missing.has(h)?(i.add(h),this.solid(h)&&a(e,h,l)):c?a(e,c,l):h?r(h,l):l.type==="landmark"&&!this.look(l)&&a(n,"scaffold",l)}const o=ki.kinds;this.small.begin();for(const[l,h]of this.kinds){const c=e.get(l)??[];h.begin(c.length);for(const f of c)h.add(f.id,this.matrix(f),f),f.part>=1&&this.smallThings(this.small,l,o[l].small,f);h.end()}this.small.end(),this.ownSmall.begin();for(const[l,h]of this.own)if(h){const c=e.get(l)??[];h.kind.begin(c.length);for(const f of c)h.kind.add(f.id,this.matrix(f),f),f.part>=1&&this.smallThings(this.ownSmall,l,h.info.small,f,h.sheet);h.kind.end()}this.ownSmall.end();for(const l of this.paintings.values())if(l){l.cards.begin();for(const h of l.list)l.cards.add("it",h.x+h.size/2,h.height+.02,h.y+h.size/2,{tint:h.tint,fade:h.fade,part:h.part});l.cards.end()}for(const l of Kl){const h=n.get(l)??[];let c=this.decor.get(l);if(h.length&&(!c||c.instanceMatrix.count<h.length)&&(c&&(this.group.remove(c),c.dispose()),c=this.crowd(this.decorGeo.get(l),h.length*2),this.decor.set(l,c)),!c)continue;const f=i7[l];h.forEach((d,u)=>{_n.makeRotationY(l==="garden"?d.id%4:d.turn*Xi).scale(new k(f,f*d.part,f)).setPosition(d.x+d.size/2,d.height+.004,d.y+d.size/2),c.setMatrixAt(u,_n)}),c.count=h.length,c.visible=!!h.length,c.instanceMatrix.needsUpdate=!0}this.sites(n.get("scaffold")??[]),this.lamps.show(t,{sail:2,sky:2.75,coast:0}[this.theme]),this.tidy(i)}scaffolds(t){this.frames=t,this.sites(this.stands.filter(e=>e.type==="landmark"&&!this.look(e)))}sites(t){const e=[...this.frames,...t];if(this.scaffold.instanceMatrix.count<e.length){const i=this.scaffold;this.group.remove(i),this.scaffold=this.crowd(i.geometry,e.length*2),i.dispose()}e.forEach((i,n)=>{const a=i.size/2;_n.makeRotationY(i.turn*Xi).scale(new k(a,i.type==="landmark"?.3+i.variant*.35:1,a)).setPosition(i.x+a,i.height,i.y+a),this.scaffold.setMatrixAt(n,_n)}),this.scaffold.count=e.length,this.scaffold.visible=!!e.length,this.scaffold.instanceMatrix.needsUpdate=!0}matrix(t){return _n.makeRotationY(t.turn*Xi).scale(new k(1,t.part,1)).setPosition(t.x+t.size/2,t.height+.015,t.y+t.size/2)}smallThings(t,e,i,n,a=0){const r=Math.cos(n.turn*Xi),o=Math.sin(n.turn*Xi);i.forEach((l,h)=>t.add(`${e}${h}`,n.x+n.size/2+l[0]*r+l[2]*o,n.height+.015+l[1],n.y+n.size/2-l[0]*o+l[2]*r,{tint:n.tint,fade:n.fade,cloth:n.cloth,sheet:a}))}cull(t,e=!0,i){for(const n of this.solids())n.cull((a,r)=>t(a,r,8))}distance(t){const e=this.far?t>Zl-3:t>Zl;e!==this.far&&(this.far=e,this.show(this.stands))}preview(t){var r,o;const e=t?[t.type,t.variant,t.x,t.y,t.height,t.turn,t.tint].join():"";if(e===this.ghostKey)return;this.ghostKey=e;for(const l of[...this.ghost.children])this.ghost.remove(l),(o=(r=l.userData).done)==null||o.call(r);if(this.ghost.visible=!!t,!t)return;const i=this.look(t),n=i&&Tr[i],a=!!i&&i in e0&&!this.missing.has(i);if(this.ghostPic=a?i:i&&!n?H0[i].mask?`${i}:${t.cloth}`:i:"",n||a){const l=a?this.solid(i):null,h=(l==null?void 0:l.kind)??(n?this.kinds.get(n):void 0);if(!h){this.ghostKey="waiting";return}const c=new Pa(h.geo,h.mesh.material,this.ghost,void 0,l==null?void 0:l.sheet);c.begin(1),c.add(0,this.matrix(t),t),c.end(),c.mesh.castShadow=!1;const f=c.mesh;f.userData.done=()=>{f.geometry.dispose(),f.dispose()};const d=l?new m0(this.ownSheet,16,{cast:!1,skins:this.skins.map}):this.ghostSmall;d.begin(),this.smallThings(d,l?i:n,l?l.info.small:ki.kinds[n].small,t,l==null?void 0:l.sheet),d.end(),l&&(d.mesh.userData.done=()=>d.dispose()),this.ghost.add(d.mesh)}else if(i){const l=this.painting(i,t.cloth);if(!l){this.ghostKey="waiting";return}const h=new m0({map:l.cards.mesh.material.map,w:l.frame[2],h:l.frame[3],frames:{it:l.frame}},1,{cast:!1});h.begin().add("it",t.x+t.size/2,t.height+.02,t.y+t.size/2,{tint:t.tint,fade:t.fade}),h.end(),h.mesh.userData.done=()=>h.dispose(),this.ghost.add(h.mesh)}}roof(t){const e=ys(this.theme,t.type,t.variant);return e?e in e0?e0[e].high+.05:(H0[e].ay-t.size*64)/$l/.88+.02:1.2}under(t,e,i){var n;return((n=this.nearest(t,e,i))==null?void 0:n.id)??null}nearest(t,e,i){const n=new qf;n.setFromCamera({x:t,y:e},i);let a=null,r=1/0;for(const h of this.solids())if(h.ids.length)for(const c of n.intersectObject(h.mesh,!1))c.distance<r&&(r=c.distance,a=h.ids[c.instanceId]);const o=new k,l=new k(t,e,.5).unproject(i).applyMatrix4(i.matrixWorldInverse);for(const h of this.paintings.values())if(h)for(const c of h.list){o.set(c.x+c.size/2,c.height+.02,c.y+c.size/2);const f=o.distanceTo(n.ray.origin);if(f>r)continue;o.applyMatrix4(i.matrixWorldInverse);const d=o.z/l.z,u=h.frame,m=u[6]*u[2]/u[3],v=(l.x*d-o.x)/m+u[4],p=u[5]-(l.y*d-o.y)/u[6];v<0||p<0||v>=1||p>=1||!h.mask[Math.floor(p*h.mh)*h.mw+Math.floor(v*h.mw)]||(r=f,a=c.id)}return a===null?null:{id:a,distance:r}}*solids(){yield*this.kinds.values();for(const t of this.own.values())t&&(yield t.kind)}report(){let t=0,e=0,i=0;for(const n of this.solids())t+=n.ids.length;for(const n of this.paintings.values())n&&(e+=n.list.length,i++);return{solid:t,painted:e,pictures:i,skins:this.own.size,sheets:this.skins.sheets}}}const N0=12,Rr=3,qi=N0*Rr,o7=-1.45,jl=-5.5,He=s=>{const t=new Ft(s);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},l7={fresh:"#7f983f",dry:"#a8a44e",deep:"#5f8237",rock:"#9c7257",ore:"#6d4a3d",beach:"#ead0a0",wet:"#b99a6c",yard:"#b3714a",field:"#8f5638",road:"#d9a06c",worn:"#ecc08d"},h7={coast:l7,sky:{fresh:"#74b48c",dry:"#a6bd83",deep:"#4c8f7d",rock:"#8a8799",ore:"#3f9c93",beach:"#ded8cf",wet:"#b7afae",yard:"#b9aea6",field:"#6d5868",road:"#b9bfca",worn:"#d8dce2"},sail:{fresh:"#7da544",dry:"#a3b153",deep:"#4f8238",rock:"#96918a",ore:"#6b5648",beach:"#ecdaae",wet:"#b8a57c",yard:"#bd9f6d",field:"#8a6440",road:"#c4b196",worn:"#dccdb0"}},c7=(()=>{const s=new Uint16Array(qi*qi*6),t=qi+1;let e=0;for(let i=0;i<qi;i++)for(let n=0;n<qi;n++){const a=i*t+n;s.set([a,a+t,a+1,a+1,a+t,a+t+1],e),e+=6}return new ye(s,1)})();function La(s,t,e){const i=new Gs(s,t,e);return i.minFilter=i.magFilter=Ue,i.needsUpdate=!0,i.userData.whole=!0,i.onUpdate=()=>{i.userData.whole=!1},i}function th(s,t){const{width:e}=s.image;if(t.y1-t.y0>160)s.clearUpdateRanges(),s.userData.whole=!0;else if(!s.userData.whole)for(let i=t.y0;i<t.y1;i++)s.addUpdateRange((i*e+t.x0)*4,(t.x1-t.x0)*4);s.needsUpdate=!0}class d7{constructor(t,e,i){I(this,"group",new s0);I(this,"pieces",new Map);I(this,"sea");I(this,"clouds",null);I(this,"near");I(this,"nearPic");I(this,"depthPic");I(this,"tilePic");I(this,"material");I(this,"grid",{value:0});this.land=t,this.theme=i;const{w:n,h:a,W:r,H:o}=t;this.near=[new Ea(n,a),new Ea(n,a),new Ea(n,a)],this.nearPic=La(new Uint8Array(r*o*4).fill(255),r,o),this.depthPic=La(new Uint8Array(r*o*4),r,o),this.tilePic=La(new Uint8Array(n*a*4),n,a),Mt.tiles.value=this.tilePic,Mt.mapSize.value.set(n,a),Mt.mist.value.set(e).convertLinearToSRGB(),this.material=this.landMaterial(),this.sea=this.floats?this.veil():this.water(),this.group.add(this.sea),this.floats&&this.group.add(this.clouds=this.cloudFloor())}get floats(){return this.theme==="sky"}tiles(t){const e=this.tilePic.image.data,{w:i,h:n,terrain:a}=t.s;for(let r=0;r<n;r++)for(let o=0;o<i;o++){const l=r*i+o,h=a[l],c=l*4;e[c]=t.isSeen(o,r)?255:0,e[c+1]=h==="forest"?255:0,e[c+2]=h==="rock"||h==="ore"?255:0,e[c+3]=h==="ore"?255:0}this.tilePic.needsUpdate=!0}lay(t){const{near:e,land:i}=this,{W:n,H:a}=i,r=this.nearPic.image.data,o=!this.pieces.size,l=[t.roads,t.plots,t.fields].map((m,v)=>e[v].mark(m));l.forEach((m,v)=>{if(!m)return;const p=e[v].d;for(let g=m.y0;g<m.y1;g++)for(let M=g*n+m.x0;M<g*n+m.x1;M++)r[M*4+v]=p[M]*127+128;th(this.nearPic,m)});const h=o?{x0:0,y0:0,x1:n,y1:a}:l[1];if(!h)return;i.lay(t.plots,h);const c=this.depthPic.image.data,f=i.table;for(let m=h.y0;m<h.y1;m++)for(let v=m*n+h.x0;v<m*n+h.x1;v++)c[v*4]=Math.max(0,Math.min(255,-f[v]/2.6*255)),c[v*4+1]=Math.max(0,Math.min(255,(.5-f[v]*1.2)*255));th(this.depthPic,h);const d=new Map,u=Math.ceil(i.w/N0);for(const m of t.plots)for(let v=Math.floor((m.y-1.2)/N0);v<=Math.floor((m.y+m.size+1.2)/N0);v++)for(let p=Math.floor((m.x-1.2)/N0);p<=Math.floor((m.x+m.size+1.2)/N0);p++){const g=v*u+p;d.set(g,`${d.get(g)??""}${m.x},${m.y};`)}for(let m=0;m*N0<i.h;m++)for(let v=0;v<u;v++){const p=m*u+v,g=this.pieces.get(p),M=d.get(p)??"";if((g==null?void 0:g.key)===M)continue;g!=null&&g.mesh&&(this.group.remove(g.mesh),g.mesh.geometry.dispose());const T=this.piece(v*N0,m*N0);T&&this.group.add(T),this.pieces.set(p,{mesh:T,key:M})}}piece(t,e){const{land:i}=this,n=qi+1,a=new Float32Array(n*n*3),r=new Float32Array(n*n*3);let o=-9;for(let f=0,d=0;f<n;f++)for(let u=0;u<n;u++,d+=3){const m=t+u/Rr,v=e+f/Rr,p=i.at(m,v);a[d]=m,a[d+1]=p,a[d+2]=v,p>o&&(o=p)}if(o<(this.floats?Er+.05:o7))return null;const l=.17;for(let f=0;f<a.length;f+=3){const d=a[f],u=a[f+2],m=i.at(d-l,u)-i.at(d+l,u),v=i.at(d,u-l)-i.at(d,u+l),p=Math.hypot(m,2*l,v);r[f]=m/p,r[f+1]=2*l/p,r[f+2]=v/p}const h=new _e;h.setAttribute("position",new ye(a,3)),h.setAttribute("normal",new ye(r,3)),h.setIndex(c7);const c=new Se(h,this.material);return c.receiveShadow=!0,c}landMaterial(){const t=new Hs,e=h7[this.theme];return t.onBeforeCompile=i=>{Object.assign(i.uniforms,{uNoise:Mt.noise,uNear:{value:this.nearPic},uTiles:Mt.tiles,uSize:Mt.mapSize,uMist:Mt.mist,uGrid:this.grid}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = position; vSlope = sqrt(max(0.,1./(normal.y*normal.y)-1.));`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope; uniform sampler2D uNear, uTiles; uniform vec2 uSize; uniform vec3 uMist; uniform float uGrid; ${Yi}`).replace("#include <map_fragment>",`
vec2 uv = vWp.xz/uSize; vec4 tile = texture2D(uTiles, uv); if (tile.r < .03) discard;${this.floats?`
if (vWp.y < -.75 && vWp.y < -.8-1.7*(vn(vec3(vWp.xz*.62,8.))*.65+vn(vec3(vWp.xz*2.3,9.))*.35)) discard; // the ragged rock hanging under it`:""}
vec3 near = texture2D(uNear, uv).rgb*2.-1.; float y = vWp.y; vec2 p = vWp.xz;
float n = vn(vec3(p*.7,0.))*.6+vn(vec3(p*1.9,3.))*.4, n3 = vn(vec3(p*.45+40.,5.))*.65+vn(vec3(p*1.3,6.))*.35, f = vn(vec3(p*3.1,1.)), e = f-.5;
vec3 c = mix(mix(${He(e.fresh)},${He(e.dry)},smoothstep(.42,.68,n)),${He(e.deep)},max(smoothstep(.52,.7,n3),tile.g*.55));
float stony = max(smoothstep(.3,.75,tile.b+e*.5), step(.5,y)*smoothstep(.75,1.25,vSlope+e*.4));
c = mix(c,mix(${He(e.rock)},${He(e.ore)},smoothstep(.3,.7,tile.a+e*.7))*(.82+f*.36),stony);
if (y < .6) {
  float land = smoothstep(.1,.2,y); c = mix(c,${He(e.beach)},1.-smoothstep(.15,.25,y+e*.09));
  float road = near.r+(vn(vec3(p*2.3,2.))-.5)*.22, yard = near.g+e*.3, crop = near.b+e*.12;
  c = mix(c,${He(e.yard)},(1.-smoothstep(-.05,.42,yard))*land); c = mix(c,${He(e.field)},(1.-smoothstep(0.,.12,crop))*land);
  c *= 1.-.34*(1.-smoothstep(.02,.16,abs(road+.02))); c = mix(c,mix(${He(e.road)},${He(e.worn)},smoothstep(-.2,-.5,road)),1.-smoothstep(-.13,-.02,road)); // trodden pale in the middle, with a worn edge
  c *= 1.-.28*(1.-smoothstep(0.,.28,abs(yard+.1))); // things sit in a soft shade
  ${this.floats?`float cliff = 1.-smoothstep(.02,.2,y+e*.08), band = vn(vec3(p*1.3,y*4.5))*.6+vn(vec3(p*4.7,y*11.))*.4;
  c = mix(c, mix(${He("#77707f")},${He("#b9b0ab")},smoothstep(.3,.72,band))*(1.-.42*smoothstep(0.,2.2,-y))*(.86+.3*step(-.1,y)), cliff);`:`c = mix(c,${He(e.wet)},1.-smoothstep(.015,.075,y)); if (y < 0.) c = mix(c,${He("#8a9a78")},smoothstep(.1,.9,-y));`}
}
float gr = smoothstep(.0,.12,c.g-c.r*.82), fine = vn(vec3(p*26.,1.)), tuft = vn(vec3(p.x*60.,p.y*19.,2.)), hair = vn(vec3(p.x*150.,p.y*46.,4.));
c *= .9+fine*.2+gr*((tuft-.5)*.34+(hair-.5)*.34);
if (uGrid > .01) { vec2 g = abs(fract(p-.5)-.5)/fwidth(p); c *= 1.-.3*uGrid*(1.-min(min(g.x,g.y)/1.4,1.)); }
diffuseColor.rgb = c;`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
gl_FragColor.rgb = mix(uMist,gl_FragColor.rgb,smoothstep(.05,.8,tile.r));`)},t}swell(t,e){return 0}distance(t){}water(){const{w:t,h:e}=this.land,i=new We({transparent:!0,uniforms:{uNoise:Mt.noise,uDepth:{value:this.depthPic},uTiles:Mt.tiles,uSize:Mt.mapSize,uMist:Mt.mist,uTime:Mt.time,uTop:Mt.top,uHor:Mt.horizon,uSun:Mt.sun,uGlow:Mt.glow,uNight:Mt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth, uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow,uMist; ${Yi}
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
}`}),n=160,a=new Se(new a0(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),i);return a.renderOrder=1,a}veil(){const{w:t,h:e}=this.land,i=new We({transparent:!0,depthWrite:!1,uniforms:{uNoise:Mt.noise,uTiles:Mt.tiles,uSize:Mt.mapSize,uMist:Mt.mist,uTime:Mt.time,uNight:Mt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uMist; ${Yi}
void main(){ vec2 uv=w.xz/uSize, a=w.xz; float out1=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.)), k=smoothstep(.05,.8,texture2D(uTiles,uv).r*step(out1,0.));
  float wisp=vn(vec3(a*.16+vec2(uTime*.05,uTime*.02),uTime*.02))*.55+vn(vec3(a*vec2(.5,.36)+vec2(uTime*.09,0.),3.))*.3+vn(vec3(a*1.4+uTime*.05,5.))*.15; wisp=smoothstep(.56,.86,wisp)*.5;
  float m=vn(vec3(a*.22+uTime*.02,uTime*.03))*.6+vn(vec3(a*.6-uTime*.03,2.))*.4; vec3 mist=mix(uMist,uMist*1.9+.03,m*.55);
  gl_FragColor=vec4(mix(mist,mix(vec3(1.),vec3(.34,.42,.62),uNight),k),mix(1.,wisp,k));
}`}),n=160,a=new Se(new a0(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),i);return a.renderOrder=1,a}cloudFloor(){const{w:t,h:e}=this.land,i=new We({uniforms:{uNoise:Mt.noise,uDepth:{value:this.depthPic},uSize:Mt.mapSize,uTime:Mt.time,uTop:Mt.top,uHor:Mt.horizon,uSun:Mt.sun,uGlow:Mt.glow,uNight:Mt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow; ${Yi}
float puff(vec2 p){ float t=uTime*.03; return vn(vec3(p*.13+t,t))*.5+vn(vec3(p*.37-t*.7,t*1.7+4.))*.28+vn(vec3(p*.95+t,t*2.+7.))*.15+vn(vec3(p*2.6,t*3.+2.))*.07; }
float roof(vec2 q){ return (1.-texture2D(uDepth,q).r)*step(max(abs(q.x-.5),abs(q.y-.5)),.5); } // land overhead
void main(){ vec2 a=w.xz; float n=puff(a), lift=n-puff(a+normalize(uSun.xz+vec2(.001))*.9);
  float thick=smoothstep(.4,.62,n); vec2 up=(a+uSun.xz/max(uSun.y,.35)*${(-jl).toFixed(1)})/uSize; float shade=0.; for(int i=0;i<9;i++){ float q=float(i); shade+=roof(up+vec2(cos(q*2.4),sin(q*2.4))*sqrt(q)*.42/uSize); } shade=smoothstep(.1,.95,shade/9.);
  vec3 light=mix(vec3(1.),uGlow,.45), white=mix(vec3(1.5,1.5,1.52)*light,vec3(.15,.2,.36),uNight), low=mix(uTop,uHor,.22)*mix(1.,.8,uNight);
  vec3 c=mix(low,white*(.86+clamp(lift*4.6,-.3,.3)),thick*.94); c*=1.-.34*shade*(1.-.6*uNight);
  c=mix(c,uHor,smoothstep(160.,520.,distance(cameraPosition,w))*.6);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),n=220;return new Se(new a0(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,jl,e/2),i)}dispose(){var t,e;(t=this.clouds)==null||t.geometry.dispose(),(e=this.clouds)==null||e.material.dispose();for(const{mesh:i}of this.pieces.values())i==null||i.geometry.dispose();this.sea.traverse(i=>{var n,a;(n=i.geometry)==null||n.dispose(),(a=i.material)==null||a.dispose()}),this.material.dispose();for(const i of[this.nearPic,this.depthPic,this.tilePic])i.dispose()}}class eh{constructor(t,e,i){I(this,"mesh");I(this,"pos",new Float32Array(3*6e3));I(this,"col",new Float32Array(4*6e3));I(this,"n",0);I(this,"colours",new Map);this.height=t,this.lift=e,this.mesh=new Se(new _e,new Yr({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!i,side:Ge,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:3,this.attach()}attach(){const t=this.mesh.geometry;t.dispose(),t.setAttribute("position",new ye(this.pos,3).setUsage(ii)),t.setAttribute("color",new ye(this.col,4).setUsage(ii))}begin(){return this.n=0,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,i]of[["position",3],["color",4]]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*i),n.needsUpdate=!0}}point(t,e,i,n,a){const r=this.n*3,o=this.n*4;this.n++,this.pos[r]=t,this.pos[r+1]=i,this.pos[r+2]=e,this.col[o]=n[0],this.col[o+1]=n[1],this.col[o+2]=n[2],this.col[o+3]=a}four(t,e,i,n,a,r){if((this.n+6)*3>this.pos.length){const d=new Float32Array(this.pos.length*2),u=new Float32Array(this.col.length*2);d.set(this.pos),u.set(this.col),this.pos=d,this.col=u;const m=this.mesh.geometry;this.mesh.geometry=new _e,m.dispose(),this.attach()}let o=this.colours.get(a);o||this.colours.set(a,o=[16,8,0].map(d=>((a>>d&255)/255)**2.2));const l=this.height(t[0],t[1])+this.lift,h=this.height(e[0],e[1])+this.lift,c=this.height(i[0],i[1])+this.lift,f=this.height(n[0],n[1])+this.lift;this.point(t[0],t[1],l,o,r),this.point(e[0],e[1],h,o,r),this.point(i[0],i[1],c,o,r),this.point(t[0],t[1],l,o,r),this.point(i[0],i[1],c,o,r),this.point(n[0],n[1],f,o,r)}square(t,e,i,n,a,r,o){for(let l=0;l<n;l++)for(let h=0;h<i;h++){const c=t+h+(h?0:a),f=t+h+1-(h===i-1?a:0),d=e+l+(l?0:a),u=e+l+1-(l===n-1?a:0);this.four([c,d],[f,d],[f,u],[c,u],r,o)}}frame(t,e,i,n,a,r,o,l){const h=t+a,c=t+i-a,f=e+a,d=e+n-a,u=r;for(let m=0;m<i;m++){const v=Math.max(h,t+m),p=Math.min(c,t+m+1);this.four([v,f],[p,f],[p,f+u],[v,f+u],o,l),this.four([v,d-u],[p,d-u],[p,d],[v,d],o,l)}for(let m=0;m<n;m++){const v=Math.max(f+u,e+m),p=Math.min(d-u,e+m+1);this.four([h,v],[h+u,v],[h+u,p],[h,p],o,l),this.four([c-u,v],[c,v],[c,p],[c-u,p],o,l)}}ring(t,e,i,n,a,r,o=72){for(let l=0;l<o;l++){const h=l/o*Math.PI*2,c=(l+1)/o*Math.PI*2,f=i-n/2,d=i+n/2;this.four([t+Math.cos(h)*f,e+Math.sin(h)*f],[t+Math.cos(c)*f,e+Math.sin(c)*f],[t+Math.cos(c)*d,e+Math.sin(c)*d],[t+Math.cos(h)*d,e+Math.sin(h)*d],a,r)}}disc(t,e,i,n,a){const r=Math.max(1,Math.min(9,Math.round(i))),o=48;for(let l=0;l<r;l++)this.ring(t,e,i*(l+.5)/r,i/r,n,a,o)}line(t,e,i,n,a,r,o){const l=Math.hypot(i-t,n-e)||1,h=-(n-e)/l*a/2,c=(i-t)/l*a/2;this.four([t+h,e+c],[i+h,n+c],[i-h,n-c],[t-h,e-c],r,o)}}const Bi=16,f7=46,u7=["farm","fibreFarm","herbGarden","plantation1","plantation2"];class p7{constructor(t,e,i){I(this,"group",new s0);I(this,"trees");I(this,"crops",new Map);I(this,"patches",new Map);I(this,"low",new s0);I(this,"geo",{grass:Ms.grass(),bush:Ms.bush()});I(this,"spot",new Xe);this.mat=e,this.land=i,this.trees=new m0(t,1200,{fade:Mt.trees}),this.group.add(this.trees.mesh,this.low)}distance(t){this.low.visible=t<f7}sync(t){const{w:e,h:i,terrain:n}=t.s,a=this.land,r=[],o=new Uint8Array(e*i);for(const h of t.s.buildings){const c=Ee[h.type];for(let f=0;f<c.h;f++)for(let d=0;d<c.w;d++)o[(h.y+f)*e+h.x+d]=1}for(const h of u7){const c=[];for(const f of t.s.buildings)if(f.type===h&&f.owner===re)for(const d of t.fieldsOf(f.id))o[d]||(o[d]=2,c.push(d),r.push({x:d%e,y:Math.floor(d/e),size:1}));this.crop(h,c,e)}const l=this.trees.begin();for(let h=0;h<n.length;h++){const c=n[h];if(c==="sea"||c==="grass"||o[h])continue;const f=h%e,d=Math.floor(h/e);if(!t.isSeen(f,d))continue;const u=Yt(f,d,1),m=Yt(f,d,2),v=Yt(f,d,3),p=f+.22+u*.56,g=d+.22+m*.56,M=Math.floor(Yt(f,d,4)*3),T=Math.round(224+Yt(f,d,5)*31)*65793;if(c==="forest"){const x=Os(f*.3+7,d*.3+3)>.55;if(l.add(`tree${3+M}`,p,a.at(p,g)-.02,g,{scale:.95+v*.42,tint:x?14212303:T,flip:u>.5}),v>.68){const A=f+.2+m*.6,S=d+.2+u*.6;l.add(`tree${3+(M+1)%3}`,A,a.at(A,S)-.02,S,{scale:.75+u*.3,tint:T,flip:m>.5})}}else c==="coast"?v<.22&&a.at(p,g)>.12&&l.add(`tree${M}`,p,a.at(p,g)-.02,g,{scale:1+m*.35,tint:T,flip:u>.5}):v<(c==="ore"?.75:.36)&&l.add(`${c}${M}`,p,a.at(p,g)-.05,g,{scale:.5+m*.4,tint:T,flip:u>.5})}return l.end(),this.undergrowth(t,o),r}crop(t,e,i){let n=this.crops.get(t);if(!(!n&&!e.length)){if(!n||n.instanceMatrix.count<e.length){const a=(n==null?void 0:n.geometry)??Ms[t]();n&&(this.group.remove(n),n.dispose()),n=new Ds(a,this.mat,e.length*2),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!0,this.crops.set(t,n),this.group.add(n)}e.forEach((a,r)=>{const o=a%i+.5,l=Math.floor(a/i)+.5;this.put(n,r,o,l,Math.floor(Yt(o,l,6)*4)*Math.PI/2,1)}),n.count=e.length,n.visible=!!e.length,n.instanceMatrix.needsUpdate=!0}}put(t,e,i,n,a,r){const o=this.spot;o.position.set(i,this.land.at(i,n)-.005,n),o.rotation.set(0,a,0),o.scale.setScalar(r),o.updateMatrix(),t.setMatrixAt(e,o.matrix)}undergrowth(t,e){const{w:i,h:n,terrain:a}=t.s;for(let r=0;r*Bi<n;r++)for(let o=0;o*Bi<i;o++){const l=r*100+o,h=[];let c=0;for(let p=r*Bi;p<Math.min(n,(r+1)*Bi);p++)for(let g=o*Bi;g<Math.min(i,(o+1)*Bi);g++){const M=p*i+g;(a[M]==="grass"||a[M]==="forest")&&!e[M]&&t.isSeen(g,p)&&(h.push(M),c=Math.imul(c,31)+M|0)}const f=`${h.length}:${c}`,d=this.patches.get(l);if((d==null?void 0:d.key)===f)continue;if(d)for(const p of d.meshes)this.low.remove(p),p.dispose();const u=[],m=[];for(const p of h){const g=p%i,M=Math.floor(p/i),T=Os(g*.9,M*.9)>.42?4:1;for(let x=0;x<T;x++)u.push([g+Yt(g,M,10+x),M+Yt(g,M,20+x),Yt(g,M,30+x)*6,.7+Yt(g,M,40+x)*.8]);Yt(g,M,50)<.16&&m.push([g+.2+Yt(g,M,51)*.6,M+.2+Yt(g,M,52)*.6,Yt(g,M,53)*6,.5+Yt(g,M,54)*.5])}const v=[["grass",u],["bush",m]].filter(([,p])=>p.length).map(([p,g])=>{const M=new Ds(this.geo[p],this.mat,g.length);return g.forEach(([T,x,A,S],_)=>this.put(M,_,T,x,A,S)),M.castShadow=p==="bush",M.receiveShadow=!0,M.computeBoundingSphere(),this.low.add(M),M});this.patches.set(l,{key:f,meshes:v})}}dispose(){this.trees.dispose();for(const t of this.crops.values())t.geometry.dispose(),t.dispose();for(const t of this.patches.values())for(const e of t.meshes)e.dispose();this.geo.grass.dispose(),this.geo.bush.dispose()}}const zi=64,ui=76,vn=16,y0=1024,cs=600;class m7{constructor(){I(this,"mesh");I(this,"canvas",document.createElement("canvas"));I(this,"ctx");I(this,"pic");I(this,"cells",new Map);I(this,"at",new Float32Array(cs*4));I(this,"box",new Float32Array(cs*4));I(this,"cell",new Float32Array(cs*2));I(this,"screen",{value:new Lt(1,1)});I(this,"shown",[]);this.canvas.width=this.canvas.height=y0,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.pic=new yi(this.canvas),this.pic.colorSpace=O0,this.pic.premultiplyAlpha=!0;const t=new a0(1,1),e=new Si;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),e.setAttribute("aAt",new E0(this.at,4).setUsage(ii)),e.setAttribute("aBox",new E0(this.box,4).setUsage(ii)),e.setAttribute("aCell",new E0(this.cell,2).setUsage(ii)),e.instanceCount=0,this.mesh=new Se(e,new We({transparent:!0,depthTest:!1,depthWrite:!1,blending:Lr,blendSrc:Dr,blendDst:zs,uniforms:{map:{value:this.pic},uScreen:this.screen},vertexShader:`attribute vec4 aAt, aBox; attribute vec2 aCell; varying vec2 u; varying float al; uniform vec2 uScreen;
void main(){ u=vec2(aCell.x+uv.x*${(zi/y0).toFixed(6)},1.-aCell.y-(1.-uv.y)*${(ui/y0).toFixed(6)}); al=aAt.w; vec4 p=projectionMatrix*viewMatrix*vec4(aAt.xyz,1.); p.xy+=(vec2(position.x*aBox.x,(position.y+.5)*aBox.y)+aBox.zw)*2./uScreen*p.w; gl_Position=p; }`,fragmentShader:"uniform sampler2D map; varying vec2 u; varying float al; void main(){ gl_FragColor=texture2D(map,u)*al; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}cellOf(t){let e=this.cells.get(t.key);if(e!==void 0)return e;this.cells.size>=vn*Math.floor(y0/ui)&&(this.cells.clear(),this.ctx.clearRect(0,0,y0,y0)),e=this.cells.size,this.cells.set(t.key,e);const i=this.ctx;return i.save(),i.translate(e%vn*zi,Math.floor(e/vn)*ui),i.beginPath(),i.rect(0,0,zi,ui),i.clip(),t.paint(i),i.restore(),this.pic.needsUpdate=!0,e}repaint(){this.cells.clear(),this.ctx.clearRect(0,0,y0,y0)}show(t,e,i){this.shown=t.slice(0,cs),this.screen.value.set(e,i),this.shown.forEach((a,r)=>{const o=this.cellOf(a);this.at.set([a.x,a.h,a.y,a.alpha],r*4),this.box.set([zi*a.size,ui*a.size,a.dx,a.dy],r*4),this.cell[r*2]=o%vn*zi/y0,this.cell[r*2+1]=Math.floor(o/vn)*ui/y0});const n=this.mesh.geometry;n.instanceCount=this.shown.length,this.mesh.visible=this.shown.length>0;for(const a of["aAt","aBox","aCell"])n.attributes[a].needsUpdate=!0}under(t,e,i){for(let n=this.shown.length-1;n>=0;n--){if(this.shown[n].id<0)continue;const a=this.shown[n],r=i(a.x,a.h,a.y),o=r.x+a.dx,l=r.y-a.dy;if(Math.abs(t-o)<zi*a.size/2&&e<l&&e>l-ui*a.size)return a.id}return null}}const Le=32*Math.SQRT2,ih=99,ds=Array.from({length:15},(s,t)=>[Math.cos(t/14*Math.PI*2),Math.sin(t/14*Math.PI*2)]);class g7{constructor(t){I(this,"mesh");I(this,"yaw",Math.PI/4);I(this,"thick",9);I(this,"room",6e3);I(this,"at",new Float32Array(this.room*3));I(this,"off",new Float32Array(this.room*3));I(this,"col",new Float32Array(this.room*4));I(this,"n",0);I(this,"foot",null);I(this,"fill",[1,1,1,1]);I(this,"pen",[1,1,1,1]);I(this,"width",1);I(this,"iso",(t,e)=>{const i=Math.cos(this.yaw),n=Math.sin(this.yaw);return{x:(t*i-e*n)*Le,y:(t*n+e*i)*Le/2}});I(this,"tile",(t,e)=>{const i=Math.cos(this.yaw),n=Math.sin(this.yaw),a=t/Le,r=e*2/Le;return{x:a*i+r*n,y:-a*n+r*i}});this.height=t,this.mesh=new Se(new _e,new We({transparent:!0,depthWrite:!1,side:Ge,vertexShader:`attribute vec3 aOff; attribute vec4 aCol; varying vec4 c;
void main(){ c=aCol; vec4 foot=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*(foot+vec4(aOff.xy,0.,0.));
if (aOff.z>50.) gl_Position.z=-.98*gl_Position.w;
else { vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 d=projectionMatrix*vec4(foot.xy,foot.z+up.z*max(aOff.y,0.)/max(up.y,.25)+max(-aOff.y,0.)*up.y/max(up.z,.2)+.05+aOff.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; } }`,fragmentShader:"varying vec4 c; void main(){ gl_FragColor=c; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.attach()}attach(){const t=this.mesh.geometry;for(const[e,i,n]of[["position",this.at,3],["aOff",this.off,3],["aCol",this.col,4]])t.setAttribute(e,new ye(i,n).setUsage(ii))}begin(){return this.n=0,this.foot=null,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,i]of[["position",3],["aOff",3],["aCol",4]]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*i),n.needsUpdate=!0}}upright(t,e,i,n={}){const a=this.tile(t,e),r=this.foot;this.foot={px:t,py:e,x:a.x,y:a.y,h:this.height(a.x,a.y),scale:n.scale??1,near:n.near==="over"?ih:n.near??0},i(),this.foot=r}put(t,e,i){if(this.n>=this.room){this.room*=2;const o=(h,c)=>{const f=new Float32Array(this.room*c);return f.set(h),f};this.at=o(this.at,3),this.off=o(this.off,3),this.col=o(this.col,4);const l=this.mesh.geometry;this.mesh.geometry=new _e,l.dispose(),this.attach()}const n=this.n++*3,a=n/3*4,r=this.foot;if(r)this.at[n]=r.x,this.at[n+1]=r.h,this.at[n+2]=r.y,this.off[n]=(t-r.px)/Le*r.scale,this.off[n+1]=(r.py-e)/Le*r.scale,this.off[n+2]=r.near;else{const o=this.tile(t,e);this.at[n]=o.x,this.at[n+1]=0,this.at[n+2]=o.y,this.off[n]=this.off[n+1]=0,this.off[n+2]=ih}this.col[a]=i[0],this.col[a+1]=i[1],this.col[a+2]=i[2],this.col[a+3]=i[3]}tri(t,e,i,n,a,r,o){o[3]<=.004||(this.put(t,e,o),this.put(i,n,o),this.put(a,r,o))}fillStyle(t,e=1){this.fill=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e]}lineStyle(t,e,i=1){this.width=Math.min(t,this.thick),this.pen=[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,i]}fillPoints(t){for(let e=2;e<t.length;e++)this.tri(t[0].x,t[0].y,t[e-1].x,t[e-1].y,t[e].x,t[e].y,this.fill)}fillRect(t,e,i,n){this.tri(t,e,t+i,e,t+i,e+n,this.fill),this.tri(t,e,t+i,e+n,t,e+n,this.fill)}fillEllipse(t,e,i,n){for(let a=0;a<14;a++){const r=ds[a],o=ds[a+1];this.tri(t,e,t+r[0]*i/2,e+r[1]*n/2,t+o[0]*i/2,e+o[1]*n/2,this.fill)}}strokeEllipse(t,e,i,n){for(let a=0;a<14;a++){const r=ds[a],o=ds[a+1];this.lineBetween(t+r[0]*i/2,e+r[1]*n/2,t+o[0]*i/2,e+o[1]*n/2)}}strokeCircle(t,e,i){this.strokeEllipse(t,e,i*2,i*2)}lineBetween(t,e,i,n){const a=Math.hypot(i-t,n-e)||1,r=-(n-e)/a*this.width/2,o=(i-t)/a*this.width/2;this.tri(t+r,e+o,i+r,n+o,i-r,n-o,this.pen),this.tri(t+r,e+o,i-r,n-o,t-r,e-o,this.pen)}}const _7={smoke:0,flame:1,glow:2},v7=`if (k.x>.5) { float t=uTime, a1=vn(vec3(u.x*1.9+k.y*9.,u.y*1.7-t*1.6,k.y*17.+t*.4)), a2=vn(vec3(u.x*5.2+k.y*5.,u.y*3.9-t*3.,k.y*3.+t*.5)), a3=vn(vec3(u.x*11.+k.y*7.,u.y*7.5-t*4.6,k.y*5.)), n=a1*.46+a2*.34+a3*.2;
 float w=u.x+(a1-.5)*1.5*u.y, heat=(1.-abs(w)*(1.15+u.y*2.1))*(1.-u.y*.8)+(n-.5)*1.7-u.y*.3; float a=smoothstep(.08,.6,heat)*smoothstep(0.,.14,u.y)*smoothstep(0.,.2,1.-abs(u.x))*smoothstep(1.,.75,u.y)*c.a;
 vec3 h=mix(vec3(.5,.07,.01),vec3(.98,.33,.04),smoothstep(.08,.5,heat)); h=mix(h,vec3(1.,.66,.2),smoothstep(.42,.85,heat)); h=mix(h,vec3(1.,.92,.68),smoothstep(.8,1.25,heat)); gl_FragColor=vec4(h*a,a*.5); return; }`;class x7{constructor(t=!1){I(this,"mesh");I(this,"room",256);I(this,"n",0);I(this,"at");I(this,"col");I(this,"more");this.mesh=new Se(new Si,new We({transparent:!0,depthWrite:!1,blending:Lr,blendSrc:Dr,blendDst:zs,uniforms:{uTime:Mt.time,uNoise:Mt.noise},vertexShader:`attribute vec4 aAt, aCol, aMore; varying vec2 u; varying vec4 c; varying vec2 k; // aAt: spot and width. aMore: kind, seed, tiles towards the viewer, height
void main(){ u=vec2(uv.x*2.-1.,uv.y); c=aCol; k=aMore.xy; vec4 foot=viewMatrix*vec4(aAt.xyz,1.); float y=aMore.x>.5&&aMore.x<1.5 ? uv.y : uv.y-.5;
vec2 off=vec2(position.x*aAt.w,y*aMore.w); gl_Position=projectionMatrix*(foot+vec4(off,0.,0.));
vec4 d=projectionMatrix*vec4(foot.xy,foot.z+aMore.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; varying vec2 u; varying vec4 c; varying vec2 k; ${Yi}
void main(){
if (k.x>1.5) { float d=max(0.,1.-length(vec2(u.x,u.y*2.-1.))); gl_FragColor=vec4(c.rgb*d*d*(.4+d)*c.a,0.); return; }
${t?v7:""}
if (k.x>.5) { float n=vn(vec3(u.x*2.6+k.y*9.,u.y*2.6-uTime*2.4,k.y*17.+uTime*.6))*.6+vn(vec3(u.x*6.+k.y*5.,u.y*6.-uTime*4.2,k.y*3.))*.4;
 float w=u.x+(n-.5)*.9*u.y; float v=(1.-w*w*(1.2+u.y*2.2))*.95-u.y*1.25+n*1.75-.78; v*=smoothstep(0.,.16,u.y+.05*n-abs(u.x)*.12)*smoothstep(0.,.22,1.-abs(u.x)); float a=smoothstep(0.02,.2,v)*c.a;
 vec3 h=mix(vec3(.82,.16,.03),vec3(1.,.47,.07),smoothstep(.1,.42,v)); h=mix(h,vec3(1.,.83,.32),smoothstep(.4,.8,v)); h=mix(h,vec3(1.,.97,.8),smoothstep(.85,1.3,v)); gl_FragColor=vec4(h*a,a*.8); return; }
vec2 p=vec2(u.x,u.y*2.-1.); float n=vn(vec3(p*1.7+k.y*11.,uTime*.22+k.y*7.))*.6+vn(vec3(p*4.3+k.y*5.,uTime*.35))*.4; float a=smoothstep(.12,.85,(1.-length(p))*1.15+(n-.5)*.75)*c.a;
gl_FragColor=vec4(c.rgb*(.8+.4*n+p.y*.12)*a,a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.attach()}attach(){const t=new a0(1,1),e=new Si,i=[this.at,this.col,this.more],n=this.mesh.geometry;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),[this.at,this.col,this.more]=["aAt","aCol","aMore"].map((a,r)=>{const o=new Float32Array(this.room*4);return i[r]&&o.set(i[r]),e.setAttribute(a,new E0(o,4).setUsage(ii)),o}),e.instanceCount=0,this.mesh.geometry=e,n==null||n.dispose()}begin(){return this.n=0,this}add(t,e,i,n,a,r,o,l,h=0,c=0){if(l<=.01)return;this.n>=this.room&&(this.room*=2,this.attach());const f=this.n++*4;this.at.set([e,i,n,a],f),this.col.set([(o>>16&255)/255,(o>>8&255)/255,(o&255)/255,l],f),this.more.set([_7[t],h,c,r],f)}end(){const t=this.mesh.geometry;if(t.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(const e of["aAt","aCol","aMore"]){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*4),i.needsUpdate=!0}}}const ws=.72,M7=["hoe","axe","pick","hammer","basket","can","rod","sack","tongs"],y7=["anvil","loom","planks"],S7=["ruins","hermit","crop","wreck","spring","hideout","dig"];class w7{constructor(t,e,i=null){I(this,"group",new s0);I(this,"puffs");I(this,"air");I(this,"fights",new Jc);I(this,"props");I(this,"course",null);this.theme=t,this.actors=i,this.air=new g7(e),this.puffs=new x7(!!i),this.props=new m0(b7(t),64),this.group.add(this.puffs.mesh,this.air.mesh,this.props.mesh)}clear(){this.fights.clear(),this.course=null}tool(t,e,i,n,a,r,o,l,h){const c=a?-1:1,f=ws/Le;this.props.add(`tool:${t}`,e,i,n,{flip:a,scale:ws,angle:r*c*Math.PI/180,dx:c*6*f,dy:(o+l)*f,near:h?-.03:.03})}begin(t,e){this.air.yaw=t,this.air.thick=2.8*e*Le,this.air.begin(),this.puffs.begin(),this.props.begin()}end(){this.air.end(),this.puffs.end(),this.props.end()}draw(t,e,i,n){const{air:a}=this,{world:r}=t;if(!t.flat)for(const o of n.props(r))t.off(o.x,o.y)||(this.actors?o.kind==="planks"&&this.actors.prop(o.kind,o.x,t.height(o.x,o.y),o.y,.3):this.props.add(`door:${o.kind}`,o.x,t.height(o.x,o.y),o.y,{scale:.8}));this.actors?this.strokes(t,n):n.draw(a,t.t*1e3,this.theme,a.iso,(o,l,h)=>a.upright(o,l,h,{scale:ws,near:.06}),o=>{const l=a.tile(o.x,o.y);return!t.off(l.x,l.y)}),i.drawWork(a,r,t.t*1e3,a.iso,(o,l,h)=>{const c=a.tile(o,l);t.off(c.x,c.y)||a.upright(o,l,h,{near:1.6})}),this.fights.draw({g:a,world:r,t:t.play,iso:a.iso,stood:(o,l)=>({x:o,y:l,s:1}),upright:(o,l,h)=>a.upright(o,l,h,{near:"over"}),left:(o,l)=>j0(o,l,t.yaw).left,color:o=>t.owner(o),heading:o=>{const l=t.heading(o);return Math.atan2(l.y,l.x)},...this.actors?{burst:(o,l,h,c,f)=>{t.off(o,l)||this.gun(o+h*.34,t.height(o,l)+.32,l+c*.34,h,c,f,.55)},shot:(o,l,h,c)=>this.shot(t,o,l,h,c)}:{},figure:o=>{if(t.off(o.x,o.y))return;if(this.actors){const c=o.frame.match(/walk(\d)/);this.actors.soldier(o.frame.replace("soldier_",""),o.x,t.height(o.x,o.y),o.y,o.dx??1,o.dy??0,t.owner(o.owner),{fade:o.alpha,fall:Math.min(1,Math.abs(o.angle??0)/82),lift:o.lift,swing:c?Math.sin(t.play*19+o.x*9)*.8*(o.dx&&Math.hypot(o.dx,o.dy??0)!==1?1:0):0});return}const l=.9*(o.size??1),h={flip:o.flip,scale:l,fade:o.alpha??1,angle:(o.angle??0)*Math.PI/180,dy:(o.lift??0)*l/Le,near:o.deck?.7:0};for(const[c,f]of[[o.frame,void 0],[`${o.frame}_flag`,t.owner(o.owner)]])e.add(c,o.x,t.height(o.x,o.y),o.y,{...h,tint:f,near:h.near+(f===void 0?0:.2)})}})}strokes(t,e){for(const i of e.strokes()){if(i.job!=="fish"&&i.job!=="boat"||t.off(i.x,i.y))continue;const n=i.job==="boat"?Math.cos(i.ang):i.fx-i.x,a=i.job==="boat"?Math.sin(i.ang):i.fy-i.y,r=Math.hypot(n,a)||1,o=(t.t*.6+i.seed)%1,l=.86,h=this.air.iso(i.x+n/r*l,i.y+a/r*l);this.air.upright(h.x,h.y,()=>{this.air.lineStyle(.6,16777215,.4*(1-o)),this.air.strokeEllipse(h.x,h.y,1+o*6,.5+o*3)})}}gun(t,e,i,n,a,r,o){r<.09&&this.puffs.add("glow",t,e,i,o*1.1,o*1.1,16757575,1.1*(1-r/.09),0,.3);const l=r/1.3;l>1||this.puffs.add("smoke",t+n*(.1+l*.5)*o,e+l*l*.35*o,i+a*(.1+l*.5)*o,o*(.3+l),o*(.26+l*.8),14276303,.62*(1-l)**1.4,t*7+i*3,.15)}shot(t,e,i,n,a){const r=t.heading(e.id),o=Math.hypot(r.x,r.y)||1,l=e.x+.5+r.x/o*a(1)*1.5,h=e.y+.5+r.y/o*a(1)*1.5,c=i.x+.5+a(3)*1.3,f=i.y+.5+a(4)*1.3,d=Math.hypot(c-l,f-h)||1,u=(c-l)/d,m=(f-h)/d;if(!(t.off(l,h)&&t.off(c,f))){if(this.gun(l+u*.35,.36,h+m*.35,u,m,n*1.5,1),n>.02&&n<.5){const v=n/.5;this.actors.ball(l+u*.35+(c-l-u*.35)*v,.36-v*.16+Math.sin(v*Math.PI)*.4,h+m*.35+(f-h-m*.35)*v)}else if(n>=.5&&n<.85){const v=(n-.5)/.35,p=a(2)>-.15,g=.25+v*.75;this.puffs.add("smoke",c,.18+v*(p?.35:.5)*(1-v*.5),f,g,g*(p?.9:1.5),p?9072469:15397877,.75*(1-v),a(3)*20,.4),p&&v<.25&&this.puffs.add("glow",c,.3,f,1,1,16751162,1-v*4,0,.5)}}}bar(t,e,i,n,a,r){const o=this.air.iso(t,e);this.air.upright(o.x,o.y,()=>{this.air.fillStyle(0,.5),this.air.fillRect(o.x-n/2-1,o.y-i-1,n+2,7),this.air.fillStyle(r,1),this.air.fillRect(o.x-n/2,o.y-i,n*Math.max(0,Math.min(1,a)),5)},{near:"over"})}flag(t,e,i){const{air:n}=this,a=n.iso(t,e);n.upright(a.x,a.y,()=>{n.lineStyle(3,5125166,1),n.lineBetween(a.x,a.y,a.x,a.y-40),n.fillStyle(i,1),n.fillPoints([{x:a.x,y:a.y-41},{x:a.x+24+Math.sin(Mt.time.value*5)*1.5,y:a.y-33},{x:a.x,y:a.y-25}])},{near:"over"})}fire(t,e,i,n){const a=t.size,r=a/2,o=t.x+r,l=t.y+r,h=.8+.2*Math.sin(i*11+t.id)*Math.sin(i*7.3+t.id*2),c=Math.max(.35,e);if(this.actors){this.blaze(t,o,l,c,i,n,h);return}for(let d=0,u=3+a*2;d<u;d++){const m=Yt(t.x,t.y,d+40),v=Yt(t.x,t.y,d+60),p=.62+.45*Yt(t.x,t.y,d+80),g=o+(m-.5)*a*.72,M=l+(v-.5)*a*.72,T=d%3===0?.05:c*(.38+.32*Yt(t.x,t.y,d+20));this.puffs.add("flame",g,t.height+T,M,p*1.15,p*(1.15+.15*Math.sin(i*3+d)),16777215,1,m*5+d,r*1.5)}this.puffs.add("glow",o,t.height+c*.5,l,a*2.6,a*2.6,16742946,(.2+.4*Mt.night.value)*h,0,r*1.6);const f=n?4:9;for(let d=0;d<f;d++){const u=(i*.2+d/f)%1,m=.45+u*(.8+a*.45);this.puffs.add("smoke",o+u*u*1.5+(Yt(d,t.x,5)-.5)*a*.4,t.height+c*.8+u*2.9,l-u*.5+(Yt(d,t.y,6)-.5)*a*.4,m,m,2827811,.8*Math.min(1,u*7)*(1-u),d*1.7+t.id,.4)}}blaze(t,e,i,n,a,r,o){const l=t.size,h=Math.round(l*(r?6:13));for(let c=0;c<h;c++){const f=Yt(t.x+c,t.y,40),d=Yt(t.x,t.y+c,60),u=Yt(t.x+c,t.y+c,80),m=c%4===0?.06+u*.2:n*(.45+.42*u)*(1-.35*Math.abs(f-.5)),v=(.3+.4*Yt(c,t.x,90))*(.85+.15*Math.sin(a*5+c*2.1));this.puffs.add("flame",e+(f-.5)*l*.56,t.height+m,i+(d-.5)*l*.56,v,v*(1.5+.7*u),16777215,.95,f*7+c*.7,l*.75)}this.puffs.add("glow",e,t.height+n*.5,i,l*2.9,l*2.9,16738842,(.16+.5*Mt.night.value)*o,0,l*.8);for(let c=0,f=r?0:16;c<f;c++){const d=(a*(.35+.25*Yt(c,3,9))+Yt(c,t.x,7))%1,u=c*2.4;this.puffs.add("glow",e+Math.cos(u)*l*.3+d*d*1.1+Math.sin(a*2+c)*.08,t.height+n*.6+d*2.3,i+Math.sin(u)*l*.3-d*.3,.07,.07,16752704,2.2*(1-d),0,.6)}for(let c=0,f=r?6:15;c<f;c++){const d=(a*.13+c/f)%1,u=.5+d*(1.1+l*.6);this.puffs.add("smoke",e+d*d*2.4+(Yt(c,t.x,5)-.5)*l*.45,t.height+n*.85+d*4.2,i-d*.9+(Yt(c,t.y,6)-.5)*l*.45,u,u*1.05,d<.12?3811872:2038810,.72*Math.min(1,d*6)*(1-d)**.8,c*1.7+t.id,.35)}}storm(t,e,i,n,a,r){i.disc(t.x,t.y,t.r,2503224,.34),i.ring(t.x,t.y,t.r,.09,15527921,.4,96);const{air:o,puffs:l}=this,h=(d,u)=>{const m=Yt(d,u,1)*Math.PI*2+e*.02,v=Math.sqrt(Yt(d,u,2))*t.r*.95;return{x:t.x+Math.cos(m)*v,y:t.y+Math.sin(m)*v}};for(let d=0,u=Math.round(t.r*(r?1.4:2.4));d<u;d++){const m=h(d,3),v=2.6+Yt(d,4,3)*2.4;n(m.x,m.y)||l.add("smoke",m.x,3.4+Yt(d,5,3),m.y,v*1.3,v*.75,d%3?4674140:6845565,.4*(1-.7*a),d,0)}o.lineStyle(1.1,14083826,.4*(1-.5*a));for(let d=0,u=r?90:200;d<u;d++){const m=e*2.4+Yt(d,7,3),v=h(d+400+Math.floor(m)*13,7),p=m%1;if(n(v.x,v.y))continue;const g=o.iso(v.x,v.y),M=(1-p)*120;o.upright(g.x,g.y,()=>{o.lineBetween(g.x+M*.22,g.y-M,g.x+M*.22+3,g.y-M-15),p>.9&&!r&&o.strokeEllipse(g.x,g.y,(p-.9)*70,(p-.9)*35)})}const c=Math.floor(e/7),f=e-c*7-1;if(f>0&&f<.45){const d=h(c,11),u=o.iso(d.x,d.y),m=1-f/.45;if(n(d.x,d.y))return;o.upright(u.x,u.y,()=>{let v=u.x+14;o.lineStyle(2.6,16054527,m);for(let p=0;p<7;p++){const g=u.x+(Yt(c,p,9)-.5)*30*(1-p/7);o.lineBetween(v,u.y-160+p*160/7,g,u.y-160+(p+1)*160/7),v=g}},{near:"over"}),l.add("glow",d.x,1.5,d.y,7,7,12375295,.4*m,0,3)}}sights(t,e,i){var m,v;const{world:n}=t,a=Cr(n),r=.5+.5*Math.sin(t.t/.35),o=Mt.night.value,l=(p,g,M,T)=>i.ring(p,g,M*(1+.08*r),.06,T,.35+.5*r,40),h=(p,g,M,T=1)=>{this.actors?this.actors.sight(p,g,t.height(g,M),M,T):this.props.add(`sight:${p}`,g,t.height(g,M),M,{fade:T,near:.9})},c=(p,g,M)=>this.puffs.add("glow",p,t.height(p,g)+.4,g,2.4,2.4,16747050,M*o,0,1);for(const p of a.finds)!((m=n.s.islands[p.island])!=null&&m.found)||!n.isSeen(p.x,p.y)||n.buildingAt(p.x,p.y)&&p.done||t.off(p.x,p.y)||(p.done||l(p.x+.5,p.y+.5,.88,16769154),h(p.kind,p.x+.5,p.y+.5,p.done?.75:1),this.actors&&p.kind==="hermit"&&this.puffs.add("flame",p.x+.5+.075,t.height(p.x+.5,p.y+.5)+.03,p.y+.5+.46,.17,.24,16777215,1,3,.05),p.kind==="hermit"&&c(p.x+.6,p.y+.6,.45));const f=a.captain.hideout;if(f&&n.isSeen(f.x,f.y)&&(l(f.x+.5,f.y+.5,1.12,15684432),h("hideout",f.x+.5,f.y+.5),c(f.x+.6,f.y+.6,.7),this.actors&&this.puffs.add("flame",f.x+.5+.37,t.height(f.x+.5,f.y+.5)+.05,f.y+.5+.23,.26,.36,16777215,1,5,.05)),a.mystery){const{x:p,y:g}=a.mystery;l(p+.5,g+.5,.68,10483174),this.puffs.add("glow",p+.5,.08,g+.5,2+r,1.1+r*.5,8384736,.75+r*.6,0,.6)}if(a.treasure){const p=a.treasure;if(p.clue>=3)h("dig",p.x+.5,p.y+.5);else if(p.clue===2){const g=(p.x*13+p.y*7)%6,M=p.x+Math.cos(g)*4,T=p.y+Math.sin(g)*4;i.disc(M,T,7,16769154,.1),i.ring(M,T,7,.09,16769154,.5+.4*r,80)}}if(a.season.phase!=="on"||this.theme==="sail")return;const d=n.s.buildings.find(p=>p.type==="depot"&&p.owner===re&&n.islandOf(p)===n.s.home);if(!d)return;((v=this.course)==null?void 0:v.world)!==n&&(this.course={world:n,path:Qc(n,d.x,d.y)});const u=this.course.path;if(!(u.length<3)){if(this.theme==="sky"){const p=jc(u,.85-.7*(a.season.until-n.s.tick)/(Tc.season.days*lh));this.props.add("sight:isle",p.x,.6+Math.sin(t.t/.9)*.09,p.y,{scale:1.5});return}td(u,t.play).forEach((p,g)=>{const M=j0(Math.cos(p.ang),Math.sin(p.ang),t.yaw),T=`warship${M.back?1:0}`,x=`${T}_row${Math.floor(t.play*10+g*1.7)%6}`;t.off(p.x,p.y)||e.add(e.has(x)?x:T,p.x,.02+Math.sin(t.t/.26+g)*.012,p.y,{flip:M.left,scale:.6})})}}}function b7(s){const t=[...M7.map(f=>[`tool:${f}`,id(f)]),...y7.map(f=>[`door:${f}`,nd(f,s)]),...S7.map(f=>[`sight:${f}`,Ao(f,s)])];s==="sky"&&t.push(["sight:isle",Ao("isle",s)]),t.sort((f,d)=>d[1].h-f[1].h);const e=document.createElement("canvas"),i=e.getContext("2d",{willReadFrequently:!0}),n={},a=ed,r=4;let o=0,l=0,h=0;e.width=1024,e.height=1024;for(const[f,d]of t){const u=Math.ceil(d.w*a),m=Math.ceil(d.h*a);o+u>e.width&&(o=0,l+=h+r,h=0),i.save(),i.translate(o,l),i.beginPath(),i.rect(0,0,u,m),i.clip(),i.scale(a,a),d.paint(i),i.restore(),n[f]=[o,l,u,m,d.ox/d.w,d.oy/d.h,d.h/Le],o+=u+r,h=Math.max(h,m)}const c=new yi(e);return c.colorSpace=Pe,{map:c,w:e.width,h:e.height,frames:n}}const nh=Math.PI/2;class E7{constructor(t){I(this,"group",new s0);I(this,"labels",new Map);I(this,"world",null);I(this,"fog",-1);I(this,"yaw",0);this.name=t}clear(){for(const t of this.labels.values())this.drop(t);this.labels.clear()}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.map.dispose(),t.mesh.material.dispose()}update(t,e,i,n,a){t!==this.world&&(this.clear(),this.world=t,this.fog=-1);const r=t.fogVersion!==this.fog,o=Math.round((a-Math.PI/4)/nh),l=(o%4+4)%4;this.fog=t.fogVersion,this.yaw=a;const h=me(.5/n,.5,1.15);let c=!1;t.s.islands.forEach((f,d)=>{if(!f.found)return;const u=this.name(d);let m=this.labels.get(d);if(m&&m.name!==u&&(this.drop(m),m=void 0),m||(this.labels.set(d,m=A7(u,t.s.themeId==="sky")),this.group.add(m.mesh)),r&&(m.places=m.places.map(p=>p!=null&&p.sure?p:void 0)),!m.places[l]){if(c){m.mesh.visible=!1;return}c=!0;const p=Math.PI/4+l*nh,g=Math.cos(p),M=Math.sin(p),T=(S,_)=>({x:(S*g-_*M)*Le,y:(S*M+_*g)*Le/2}),x=(S,_)=>{const w=S/Le,L=_*2/Le;return{x:w*g+L*M,y:-w*M+L*g}},A=sd(t,d,m.w*Le*.62,T,x,92);m.places[l]={...x(A.x,A.y),sure:A.sure}}m.quarter!==l&&(m.shown-=i*4)<=0&&(m.quarter=l,m.shown=0),m.quarter===l&&(m.shown=Math.min(1,m.shown+i*2.5));const v=m.places[m.quarter];m.mesh.visible=!!v&&m.shown>0,v&&(m.mesh.position.set(v.x,.05,v.y),m.mesh.rotation.y=a,m.mesh.scale.set(m.w*h,1,m.h*h*2),m.mesh.material.opacity=m.shown*((t.s.themeId==="sky"?.8:.5)+.08*Math.sin(e/2.3+d)))})}at(t){const e=Math.cos(this.yaw),i=Math.sin(this.yaw);for(const[n,a]of this.labels){const r=a.mesh,o=t.x-r.position.x,l=t.y-r.position.z;if(r.visible&&Math.abs(o*e-l*i)<r.scale.x/2&&Math.abs(o*i+l*e)<r.scale.z/2)return n}return-1}}const T7=new a0(1,1).rotateX(-Math.PI/2);function A7(s,t){const e=document.createElement("canvas"),i=e.getContext("2d"),n="italic 52px Georgia, 'Times New Roman', serif",a=1.5,r=7;i.font=n;const o=[...s].reduce((d,u)=>d+i.measureText(u).width+r,24),l=68;e.width=Math.ceil(o*a),e.height=l*a,i.scale(a,a),i.font=n,i.fillStyle="#fff",i.textBaseline="middle",t&&(i.shadowColor="#23406b",i.shadowBlur=9);let h=12;for(const d of s){for(let u=0;u<(t?3:1);u++)i.fillText(d,h,l/2);h+=i.measureText(d).width+r}const c=new yi(e);c.anisotropy=4;const f=new Se(T7.clone(),new Yr({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return f.renderOrder=1,f.visible=!1,{mesh:f,name:s,w:o/Le,h:l/Le,places:[],quarter:-1,shown:0}}const Da=.95,Gi=2;class R7{constructor(t,e=null){I(this,"group",new s0);I(this,"birds");I(this,"fish");I(this,"flocks",[]);I(this,"schools",[]);I(this,"leaps",[]);I(this,"clock",0);I(this,"nextFlock",2);I(this,"nextLeap",3);this.actors=e;const i=(n,a)=>{const r=document.createElement("canvas"),o={};r.width=a.w*a.frames*Gi,r.height=a.h*Gi,ad(r.getContext("2d",{willReadFrequently:!0}),n,t,Gi);for(let h=0;h<a.frames;h++)o[h]=[h*a.w*Gi,0,a.w*Gi,a.h*Gi,.5,.5,a.h/Le];const l=new yi(r);return l.colorSpace=Pe,new m0({map:l,w:r.width,h:r.height,frames:o},64,{cast:n==="bird"})};this.birds=i("bird",Ro),this.fish=i("fish",$s),this.group.add(this.birds.mesh,this.fish.mesh)}clear(){this.flocks=[],this.schools=[],this.leaps=[]}update(t,e,i,n,a,r){this.clock+=e;const o=(u,m)=>t.isSea(Math.floor(u),Math.floor(m))&&t.isSeen(Math.floor(u),Math.floor(m)),l=Math.cos(a.yaw),h=Math.sin(a.yaw),c=u=>{const m=Math.cos(u),v=Math.sin(u),p=m*l-v*h,g=(m*h+v*l)/2;return{flip:p<0,tip:Math.atan2(g,Math.abs(p))*(p<0?-1:1)}},f=this.birds.begin();this.clock>this.nextFlock&&this.flocks.length<3&&!r&&(this.nextFlock=this.clock+5+Math.random()*9,this.flocks.push(C7(i,Math.min(n,26)))),this.flocks=this.flocks.filter(u=>u.age<6||Math.hypot(u.x-i.x,u.y-i.y)<Math.min(n,40)*1.3+6);for(const u of this.flocks){u.age+=e,u.ang+=Math.sin(u.age*.5)*.12*e;const m=Math.cos(u.ang),v=Math.sin(u.ang),p=c(u.ang);if(u.x+=m*u.speed*e,u.y+=v*u.speed*e,!r)for(const g of u.birds){g.beat+=e;const M=g.back+Math.sin(u.age*.9+g.side)*.08,T=g.side+Math.sin(u.age*1.3+g.back)*.07,x=g.beat%3.4;this.actors?this.actors.bird(u.x-m*M-v*T,u.high+Math.sin(u.age*.8+g.side)*.08,u.y-v*M+m*T,u.ang,x<2?Math.sin(x*15)*.55:.1,g.size):f.add(String(x<2?Math.floor(x*14)%Ro.frames:1),u.x-m*M-v*T,u.high+Math.sin(u.age*.8+g.side)*.08,u.y-v*M+m*T,{scale:g.size,flip:p.flip,angle:Math.max(-.35,Math.min(.35,p.tip*.6))})}}f.end();const d=this.fish.begin();if(this.schools.length<5&&!r){const u=Math.min(n,30)*.7,m=i.x+(Math.random()*2-1)*u,v=i.y+(Math.random()*2-1)*u;o(m,v)&&o(m+1,v)&&o(m-1,v)&&o(m,v+1)&&o(m,v-1)&&this.schools.push(P7(m,v))}this.schools=this.schools.filter(u=>u.age<u.life&&Math.hypot(u.x-i.x,u.y-i.y)<Math.min(n,40)+6);for(const u of this.schools){u.age+=e,u.ang+=(u.turn+Math.sin(u.age*.7)*.25)*e;const m=Math.cos(u.ang)*u.speed,v=Math.sin(u.ang)*u.speed;o(u.x+m*2.6,u.y+v*2.6)||(u.ang+=2.4*e*(u.turn<0?-1:1)),o(u.x+m*e,u.y+v*e)&&(u.x+=m*e,u.y+=v*e);const p=Math.max(0,Math.min(1,u.age/1.5,(u.life-u.age)/1.5)),g=c(u.ang);if(!r)for(const M of u.fish){const T=u.x+M.dx+Math.sin(u.age*.8+M.off)*.1,x=u.y+M.dy+Math.cos(u.age+M.off)*.1;o(T,x)&&(this.actors?this.actors.fish(T,.012,x,u.ang,u.age*7+M.off*3,M.size,.55*p):d.add(String(Math.floor(u.age*9+M.off*3)%$s.frames),T,.01,x,{scale:M.size,flip:g.flip,angle:g.tip,tint:6263725,fade:.6*p}))}}if(this.clock>this.nextLeap&&this.schools.length&&!r){this.nextLeap=this.clock+1.5+Math.random()*4;const u=this.schools[Math.floor(Math.random()*this.schools.length)],m=c(u.ang).flip?-1:1,v=.65+Math.random()*.35;o(u.x,u.y)&&o(u.x+l*m*v,u.y-h*m*v)&&this.leaps.push({x:u.x,y:u.y,dir:m,t:0,far:v})}for(const u of this.leaps){u.t+=e;const m=u.t/Da,v=g=>({x:u.x+l*u.dir*g,y:u.y-h*u.dir*g}),p=v(u.far*m);m<1&&this.actors?this.actors.fish(p.x,.02+Math.sin(m*Math.PI)*.6,p.y,Math.atan2(-h*u.dir,l*u.dir),u.t*22,.3,1,(m-.5)*1.9):m<1&&d.add(String(Math.floor(u.t*22)%$s.frames),p.x,.02+Math.sin(m*Math.PI)*.6,p.y,{scale:.36,flip:u.dir<0,angle:(m-.5)*1.9*u.dir});for(const[g,M]of[[0,0],[u.far,Da]]){const T=(u.t-M)/.9;if(T<0||T>1)continue;const x=v(g),A=a.iso(x.x,x.y);a.upright(A.x,A.y,()=>{a.lineStyle(1.5,16777215,.7*(1-T)),a.strokeEllipse(A.x,A.y,5+T*25,(5+T*25)*.5),a.fillStyle(16777215,.9*(1-T));for(let S=0;S<6;S++){const _=-.4-S*.46;a.fillEllipse(A.x+Math.cos(_)*T*12,A.y+Math.sin(_)*15*Math.sin(Math.min(1,T*1.4)*Math.PI),2.6,2.6)}})}}this.leaps=this.leaps.filter(u=>u.t<Da+.9),d.end()}}function C7(s,t){const e=Math.random()*Math.PI*2,i=[];for(let n=0,a=2+Math.floor(Math.random()*6);n<a;n++){const r=Math.ceil(n/2);i.push({back:r*.5+Math.random()*.2,side:(n%2?1:-1)*r*.5+(Math.random()-.5)*.2,beat:Math.random()*3,size:.42+Math.random()*.1})}return{x:s.x+Math.cos(e)*(t+3),y:s.y+Math.sin(e)*(t+3),ang:e+Math.PI+(Math.random()-.5)*.9,speed:1.1+Math.random()*.6,high:2.6+Math.random()*1.1,birds:i,age:0}}function P7(s,t){const e=[];for(let i=0,n=3+Math.floor(Math.random()*6);i<n;i++)e.push({dx:(Math.random()-.5)*1.1,dy:(Math.random()-.5)*1.1,off:Math.random()*7,size:.2+Math.random()*.12});return{x:s,y:t,ang:Math.random()*Math.PI*2,turn:(Math.random()<.5?-1:1)*(.05+Math.random()*.12),speed:.25+Math.random()*.2,life:22+Math.random()*25,age:0,fish:e}}const Hi=Math.PI/6,pi=Math.tan(Math.PI/10),Ia=Math.tan(9*Math.PI/360),mi=Math.PI/4,Vi=Math.PI/2,L7=192,D7=64*.17,I7=256/Math.SQRT2,Ua=s=>s.type==="house"?s.tier:s.type==="landmark"?s.stage??0:s.level,U7=new Set(["depot","fishery","shipyard"]),sh={timber:1,stone:2,metal:2,staple:3,protein:4,remedy:4,luxury1:3,luxury2:4,fibre:3,cloth:4,tools:4},N7={scout:"scout",trader:"trader",warship:"warship",merchant:"trader",raider:"warship",rivalWarship:"warship",rivalTrader:"trader"},xn=8,ah=2.6,F7=1.3,O7=.13,k7=Math.tan(Math.PI*.105),rh=75,Na=1.75,oh=9,B7=24,z7=1500,G7=31,H7=2e4,V7=500;class hc extends K3{constructor(e,i){const n=e;super(n);I(this,"renderer");I(this,"scene",new bf);I(this,"camera",new p0(20,1,1,900));I(this,"canvas",document.createElement("canvas"));I(this,"sky");I(this,"land");I(this,"ground",null);I(this,"nature",null);I(this,"buildings");I(this,"movers");I(this,"actors");I(this,"goods");I(this,"goodsCanvas",document.createElement("canvas"));I(this,"under");I(this,"over");I(this,"signs",new m7);I(this,"show");I(this,"wild");I(this,"names");I(this,"play",0);I(this,"folk",new rd);I(this,"workers",new od);I(this,"sheet");I(this,"eye",{x:0,y:0,yaw:mi,dist:30});I(this,"goal",{...this.eye});I(this,"spin",0);I(this,"street",0);I(this,"cone",{lens:Ia,far:100,x:0,y:0,h:0,pitch:Hi});I(this,"tip",0);I(this,"over_",0);I(this,"pulled",1);I(this,"watched",null);I(this,"card",document.createElement("div"));I(this,"hover",null);I(this,"hoverAt",null);I(this,"seenVersion",-1);I(this,"seenFog",-1);I(this,"stands",new Map);I(this,"standList",[]);I(this,"clear",0);I(this,"cover3",new Map);I(this,"signList",[]);I(this,"signsAt",0);I(this,"badges",[]);I(this,"slowAt",0);I(this,"scaffoldKey","");I(this,"was",new Map);I(this,"shipWas",new Map);I(this,"headings",new Map);I(this,"reach",null);I(this,"sharp",Math.min(2,window.devicePixelRatio||1));I(this,"frames",0);I(this,"framesFrom",0);I(this,"before",0);I(this,"shade",0);I(this,"drawn",0);I(this,"rate",0);I(this,"fixed",!1);I(this,"landed",!1);I(this,"hidden",0);I(this,"fingers",new Map);I(this,"down",null);I(this,"two",null);I(this,"right",null);I(this,"stirredAt",0);I(this,"viewWas","");I(this,"chosen",{street:!1,x:0,y:0,h:0,yaw:0,at:0});I(this,"pane",{wide:0,deep:0,c:1,s:0});I(this,"seems",(e,i)=>window.innerHeight/(2*pi*this.pxAt(e,i)));I(this,"shadeEvery");I(this,"slowFor",0);I(this,"tooSlow",0);this.opened=e,this.real=i,this.shadeEvery=i?3:2;const a=this.canvas.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"})??void 0;this.renderer=new Y3({canvas:this.canvas,context:a,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.sharp),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wn,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=Ur,this.sky=new((i==null?void 0:i.Sky)??Z6)(this.scene,this.renderer),this.buildings=new((i==null?void 0:i.Buildings)??r7)(n,()=>{this.shade=0},this.renderer),this.under=new eh((r,o)=>this.height(r,o),.03,!1),this.over=new eh((r,o)=>this.height(r,o),.05,!0),this.actors=i?new i.Movers:null,this.actors&&(this.workers.lifelike=this.actors.lifelike,this.folk.lifelike=!0),this.show=new w7(n,(r,o)=>this.height(r,o),this.actors),this.wild=new R7(n,this.actors),this.names=new E7(r=>this.hud.islandLabel(r))}async open3d(){var l;const e=this.world.s.themeId,i=Ac.worlds[e],n=this.world.s.buildings.filter(h=>this.world.isSeen(h.x,h.y)).map(h=>[h.type,Ua(h)]);this.real&&(Bl(0,.8),this.buildings.ahead(n),await this.real.load(this.sky)),Bl(this.real?.8:0,1,new Set(n.map(String)).size);const[a]=await Promise.all([this.real?new yi(document.createElement("canvas")):lc(`./assets/extras/${i.file}`),this.buildings.load(n),this.loadGoods(e),(l=this.actors)==null?void 0:l.load(this.real.Movers.daily(this.world.s.ships.map(h=>h.type)))]);J3();const r={};if(this.actors)this.scene.add(this.actors.group);else for(const[h,c]of Object.entries(i.frames))r[h]=[c.x,c.y,c.w,c.h,c.ox,c.oy,c.h/I7];this.sheet={map:a,w:a.image.width,h:a.image.height,frames:r},this.movers=new m0(this.sheet,256),this.scene.add(this.buildings.group,this.buildings.ghost,this.movers.mesh,this.goods.mesh,this.under.mesh,this.over.mesh,this.signs.mesh,this.show.group,this.wild.group,this.names.group),document.getElementById("game").append(this.canvas),this.card.className="watching panel hidden",this.card.innerHTML='<div><b></b><small></small></div><button class="x" aria-label="Stop watching">✕</button>',this.card.querySelector("button").onclick=()=>this.leave(!0),this.hud=new ld(document.getElementById("hud"),this),document.getElementById("hud").append(this.card),this.makeMap(),this.bind(),this.size(),this.fit(),this.applyTheme(),this.canvas.addEventListener("webglcontextrestored",()=>{var h;(h=this.real)==null||h.resend(),this.shade=0}),this.watchPage(()=>{this.shade=0,this.before=0}),window.addEventListener("resize",()=>this.size()),Rc()||this.hud.openTitle();const o=Cc();if(o&&this.hud.toast(o),this.names.update(this.world,0,0,1,mi),this.sky.set(21,0),this.renderer.compile(this.scene,this.camera),this.real){for(let c=0;c<this.world.s.islands.length;c++)this.names.update(this.world,0,.1,1,mi);const h=this.eye.dist;for(const c of[110,14])this.eye.dist=this.goal.dist=c,this.before=0,this.frame(performance.now());this.eye.dist=this.goal.dist=h,this.before=0}this.renderer.setAnimationLoop(h=>this.beat(h))}async loadGoods(e){const n=this.goodsCanvas;n.width=384,n.height=288;const a=n.getContext("2d",{willReadFrequently:!0}),r={};await Promise.all(bo.map(async(l,h)=>{r[l]=[h%4*96,Math.floor(h/4)*96,96,96,.5,.9,.34];const c=Io(e,l);if(!c)return;const f=new Image;f.src=c;try{await f.decode()}catch{return}const d=Math.min(96/f.width,96/f.height)*.94;a.drawImage(f,r[l][0]+(96-f.width*d)/2,r[l][1]+(96-f.height*d)/2,f.width*d,f.height*d)}));const o=new yi(n);o.colorSpace=Pe,this.goods=new m0({map:o,w:n.width,h:n.height,frames:r},128,{cast:!1})}makeMap(){var a,r;this.ground&&(this.scene.remove(this.ground.group),this.ground.dispose()),this.nature&&(this.scene.remove(this.nature.group),this.nature.dispose());const{terrain:e,w:i,h:n}=this.world.s;this.land=new Y6(e,i,n,this.world.s.themeId==="sky"),this.ground=new(((a=this.real)==null?void 0:a.Ground)??d7)(this.land,this.theme.colors.fog,this.world.s.themeId),this.nature=this.real?new this.real.Nature(this.land):new p7(this.sheet,this.buildings.props,this.land),this.scene.add(this.ground.group,this.nature.group),this.seenVersion=this.seenFog=-1,this.stands.clear(),this.viewWas="",this.was.clear(),this.shipWas.clear(),this.headings.clear(),this.folk.clear(),this.workers.clear(),(r=this.actors)==null||r.cast.clear(),this.leave(),this.show.clear(),this.wild.clear(),this.names.clear(),this.reach=null}changed(){this.makeMap(),this.applyTheme(),this.fit()}shows(e){return e===this.opened}reopen(){Pc(this.world.s.themeId),Lc()}applyTheme(){this.scene.background=Mt.mist.value.clone().convertSRGBToLinear(),document.body.style.background=this.theme.colors.background,document.title=`Island Colony: ${this.theme.name}`,this.audio.setTheme(this.world.s.themeId)}standOf(e){const i=Ee[e.type],n=this.stands.get(e.id),a={x:e.x,y:e.y,size:i.w};e.facing??(e.facing=this.facing(e.type,e.x,e.y));const r=n??{id:e.id,type:e.type,variant:0,...a,height:0,turn:e.facing,part:1,fade:1,tint:16777215,cloth:0};return r.x=e.x,r.y=e.y,r.variant=Ua(e),r.height=this.land.level(a),r.cloth=this.ownerColor(e.owner),this.mood(r,e),r}mood(e,i){var l;const n=((l=i.work)==null?void 0:l.kind)==="build"?Math.min(1,.22+(1-i.work.left/i.work.total)*.8):1,a=this.modeV.kind==="move"&&this.modeV.id===i.id?.4:1,r=i.fire>0?13081222:i.enabled?16777215:10132122,o=Math.abs(n-e.part)<.02&&a===e.fade&&r===e.tint;return o||(e.part=n,e.fade=a,e.tint=r),!o}sync(){const e=this.world,i=[],n=[],a=new Map;for(const o of e.s.buildings){if(!e.isSeen(o.x,o.y))continue;const l=Ee[o.type],h={x:o.x,y:o.y,size:l.w};if(o.type==="road"){i.push(h);continue}n.push(h),a.set(o.id,this.standOf(o))}this.stands=a,this.standList=[...a.values()],this.ground.tiles(e);const r=[];for(const o of e.s.buildings)if(o.owner===re&&Ee[o.type].crop&&!(this.real&&o.type==="fibreFarm"))for(const l of e.fieldsOf(o.id))r.push({x:l%e.s.w,y:Math.floor(l/e.s.w),size:1});this.ground.lay({roads:i,plots:n,fields:r}),this.nature.sync(e),this.buildings.show(this.standList),this.seenVersion=e.version,this.seenFog=e.fogVersion,this.signsAt=0,this.shade=0}slow(){let e=!1;const i=[];for(const a of this.standList){const r=this.world.building(a.id);r&&(this.mood(a,r)&&(e=!0),r.work&&i.push(a))}e&&this.buildings.show(this.standList);const n=i.map(a=>a.id).join();n!==this.scaffoldKey&&(this.scaffoldKey=n,this.buildings.scaffolds(i))}turnAll(e){var n;let i=!1;for(const a of this.standList){const r=((n=this.world.building(a.id))==null?void 0:n.facing)??0;let o=((r-a.turn)%4+4)%4;if(o>2&&(o-=4),Math.abs(o)<.002){o?(a.turn=r,i=!0):a.turn!==r&&(a.turn=r);continue}a.turn+=o*(1-Math.exp(-e*8)),i=!0}i&&(this.buildings.show(this.standList),this.scaffoldKey&&(this.scaffoldKey="?"))}turnable(e,i){return n7(this.world.s.themeId,e,i?Ua(i):e==="house"?0:e==="landmark"?5:1)}facing(e,i,n,a){const r=this.world,o=Ee[e].w,l=U7.has(e),h=[0,0,0,0];for(let f=0;f<o;f++)[[i+f,n+o],[i+o,n+f],[i+f,n-1],[i-1,n+f]].forEach(([d,u],m)=>{var v;(l?r.isSea(d,u):((v=r.buildingAt(d,u))==null?void 0:v.type)==="road"&&r.buildingAt(d,u)!==a)&&h[m]++});const c=Math.max(...h);return c?[0,1,3,2].find(f=>h[f]===c):0}height(e,i){return Math.max(0,this.land.at(e,i))}per(e=this.eye){return 2*pi*e.dist/window.innerHeight}zoom(e=this.eye){return Math.SQRT2/this.per(e)}distFor(e){const i=Math.SQRT2/me(e,D7,this.real?1e9:L7)*window.innerHeight/(2*pi);return this.real?Math.max(F7,i):i}down_(e){return this.real?u0(Math.log(xn/e),0,Math.log(xn/ah)):0}stand(e,i=0){const n=this.down_(e.dist),a=Math.tan(qt(Math.atan(Ia),Math.atan(k7),n)),r=me(qt(Hi,O7,n)+(this.tip+i)*n,.02,1.35),o=e.dist*pi/a,l=qt(.3,this.height(e.x,e.y)+.2,n),h=Math.cos(r)*o;return{lens:a,pitch:r,far:o,y:l,x:e.x+Math.sin(e.yaw)*h,h:l+Math.sin(r)*o,z:e.y+Math.cos(e.yaw)*h}}flatAt(e,i,n){if(this.down_(n.dist)>.001){const c=this.stand(n,this.over_),f=(e/window.innerWidth*2-1)*c.lens*this.camera.aspect,d=(1-i/window.innerHeight*2)*c.lens,u=Math.sin(c.pitch),m=Math.cos(c.pitch),v=Math.max(.045,u-d*m),p=Math.min((c.h-c.y+.2*this.down_(n.dist))/v,c.far*4),g=(m+d*u)*p,M=Math.cos(n.yaw),T=Math.sin(n.yaw);return{x:c.x-T*g+M*f*p,y:c.z-M*g-T*f*p}}const a=this.per(n),r=(e-window.innerWidth/2)*a,o=(i-window.innerHeight/2)*a/Math.sin(Hi),l=Math.cos(n.yaw),h=Math.sin(n.yaw);return{x:n.x+r*l+o*h,y:n.y-r*h+o*l}}posAt(e,i){const n=new k(e/window.innerWidth*2-1,1-i/window.innerHeight*2,.5).unproject(this.camera),a=this.camera.position,r=n.sub(a).normalize();r.y>-.02&&(r.y=-.02);let o=.3,l=0,h=0;for(let c=0;c<6;c++){const f=(o-a.y)/r.y;l=a.x+r.x*f,h=a.z+r.z*f,o=qt(o,this.height(l,h),.8)}return{x:l,y:h}}project(e,i,n){const a=new k(e,i,n).project(this.camera);return{x:(a.x+1)/2*window.innerWidth,y:(1-a.y)/2*window.innerHeight}}screenAt(e,i){return this.project(e,this.height(e,i),i)}view(){const e=window.innerWidth,i=window.innerHeight;return[[0,0],[e,0],[e,i],[0,i]].map(([n,a])=>this.flatAt(n,a,this.eye))}middle(){return{x:this.goal.x,y:this.goal.y}}focus(e,i){this.leave(),this.street>0&&(this.goal.dist=Math.max(this.goal.dist,xn*1.15)),this.goal.x=e+1,this.goal.y=i+1,this.keepOn(),Math.hypot(this.goal.x-this.eye.x,this.goal.y-this.eye.y)>this.eye.dist&&(this.eye.x=this.goal.x,this.eye.y=this.goal.y)}keepOn(){const{w:e,h:i}=this.world.s;this.goal.x=me(this.goal.x,0,e),this.goal.y=me(this.goal.y,0,i)}fit(){const e=this.world.s.buildings.find(i=>i.type==="depot"&&i.owner===re);this.goal.dist=this.distFor(me(window.innerWidth/7,51,90)),this.goal.yaw=mi,this.spin=0,this.focus(e?e.x:this.world.s.w/2,e?e.y:this.world.s.h/2),Object.assign(this.eye,this.goal)}turnMap(e){this.goal.yaw=Math.round((this.goal.yaw-mi)/Vi)*Vi+mi+e*Vi}zoomBy(e,i,n){const a=this.flatAt(i,n,this.goal);this.goal.dist=this.distFor(this.zoom(this.goal)*e);const r=this.flatAt(i,n,this.goal),o=this.watched?0:1-this.down_(this.goal.dist);this.goal.x+=(a.x-r.x)*o,this.goal.y+=(a.y-r.y)*o,this.keepOn(),this.reach&&(this.reach.set=-1)}followReach(){var u,m;const e=this.world,i=((u=this.sel)==null?void 0:u.kind)==="building"?e.building(this.sel.id):void 0,n=i&&i.owner===re?e.def(i).serviceRadius??e.def(i).radius:void 0,a=!i&&this.cover?e.playerBuildings(this.currentIsland()).filter(v=>v.type==="house"):[],r=i&&n?i.id:this.cover?-1:0;if((((m=this.reach)==null?void 0:m.id)??0)===r)return;const o=this.reach,l=o&&o.set===this.goal.dist?o.back:this.goal.dist;if(this.reach=null,!r){o&&o.set===this.goal.dist&&(this.goal.dist=o.back);return}let h,c;if(i&&n)h=e.centre(i),c=n*2;else{if(!a.length){this.reach={id:r,back:l,set:l};return}const v=a.map(g=>g.x+1),p=a.map(g=>g.y+1);h={x:(Math.min(...v)+Math.max(...v))/2,y:(Math.min(...p)+Math.max(...p))/2},c=Math.hypot(Math.max(...v)-Math.min(...v),Math.max(...p)-Math.min(...p))+3}const f=Math.max(c/(window.innerWidth-24),c*Math.sin(Hi)/Math.max(200,window.innerHeight-230)),d=Math.max(l,this.distFor(Math.SQRT2/f));(d>this.goal.dist+.01||Math.hypot(h.x-this.goal.x,h.y-this.goal.y)>this.per()*Math.min(window.innerWidth,window.innerHeight)*.35)&&(this.goal.x=h.x,this.goal.y=h.y),this.goal.dist=d,this.reach={id:r,back:l,set:d}}aim(e=0){const i=this.eye,n=this.camera,a=this.street=this.down_(i.dist);a?this.lookOver(e):(this.tip=this.over_=0,this.pulled=1);const r=this.stand(i,this.over_),o=qt(1,this.pulled,u0(a,.4,.85)),l=qt(i.x,r.x,o),h=qt(i.y,r.z,o),c=Math.max(qt(r.y,r.h,o),a?this.height(me(l,0,this.world.s.w),me(h,0,this.world.s.h))+.12:0);n.position.set(l,c,h),this.cone={lens:r.lens,far:r.far*o,x:l,y:h,h:c,pitch:r.pitch},n.near=a?Math.max(.05,r.far*o*.12):Math.max(1,r.far-i.dist*1.4-12),n.far=a?r.far+320:r.far+i.dist*1.4+12,n.fov=Math.atan(r.lens)*360/Math.PI,n.lookAt(i.x,r.y,i.y),n.updateProjectionMatrix(),n.updateMatrixWorld();const f=pi*i.dist,d=Math.hypot(f*n.aspect,f/Math.sin(Hi)),u=4*a;this.sky.aim(i.x-Math.sin(i.yaw)*u,i.y-Math.cos(i.yaw)*u,Math.round(qt(me(Math.ceil(d*1.05+2),8,90),13,a)))}lookOver(e){const i=this.eye,n=this.sightTo(i);let a=0,r=-1;for(let l=0;l<.8;l+=.13){const h=n(l);if(h>r+.02&&(r=h,a=l),h===1)break}this.over_+=(a-this.over_)*(1-Math.exp(-e*3.2));const o=me(n(this.over_),.22,1);this.pulled=o<this.pulled?o:this.pulled+(o-this.pulled)*(1-Math.exp(-e*2.5))}sightTo(e){const i=this.standList.filter(a=>Math.hypot(a.x+a.size/2-e.x,a.y+a.size/2-e.y)<7),n=(a,r)=>{const o=Math.floor(a),l=Math.floor(r),h=this.world.terrainAt(o,l);return this.world.buildingAt(o,l)?0:h==="rock"||h==="ore"?.42:h==="forest"?.9:0};return a=>{const r=this.stand(e,a);for(let o=.06;o<=1.001;o+=.05){const l=qt(e.x,r.x,o),h=qt(e.y,r.z,o),c=qt(r.y,r.h,o);if(o>.25&&c<this.height(l,h)+n(l,h))return o-.08;for(const f of i)if(l>f.x+.03&&l<f.x+f.size-.03&&h>f.y+.03&&h<f.y+f.size-.03&&c<f.height+this.buildings.roof(f)*.92)return o-.08}return 1}}walled(e,i,n=.12){return this.standList.some(a=>e>a.x-n&&e<a.x+a.size+n&&i>a.y-n&&i<a.y+a.size+n)}land_(){if(this.street<.45){this.landed=!1;return}if(this.landed||this.fingers.size===1||this.watched)return;this.landed=!0;const e=this.goal,i=this.world,n=(c,f,d)=>{let u=0;const m=(v,p)=>["rock","ore"].includes(i.terrainAt(Math.floor(v),Math.floor(p))??"")&&!i.buildingAt(Math.floor(v),Math.floor(p));for(;u<9&&!this.walled(c-Math.sin(d)*u,f-Math.cos(d)*u,0)&&!m(c-Math.sin(d)*u,f-Math.cos(d)*u);)u+=.3;return u};if(!this.walled(e.x,e.y)&&n(e.x,e.y,e.yaw)>2.5&&this.sightTo(e)(0)===1)return;const a=this.walled(e.x,e.y)?[]:[{x:e.x,y:e.y,cost:0}];for(let c=-4;c<=4;c++)for(let f=-4;f<=4;f++){const d=Math.floor(e.x)+f+.5,u=Math.floor(e.y)+c+.5,m=Math.floor(d),v=Math.floor(u),p=i.buildingAt(m,v);p&&p.type!=="road"||i.islandAt(m,v)<0||["rock","ore","forest"].includes(p?"":i.terrainAt(m,v)??"")||a.push({x:d,y:u,cost:Math.hypot(d-e.x,u-e.y)+(p?0:1.5)})}if(!a.length)return;let r=-1e9,{x:o,y:l,yaw:h}=e;for(const c of a.sort((f,d)=>f.cost-d.cost).slice(0,8))for(let f=0;f<8;f++){const d=mi+f*Math.PI/4,u=Math.abs(Math.atan2(Math.sin(d-e.yaw),Math.cos(d-e.yaw))),m=this.sightTo({x:c.x,y:c.y,yaw:d,dist:Math.min(e.dist,ah)})(0),v=Math.min(n(c.x,c.y,d),6)+(m===1?9:m*4)-u*.8-c.cost*1.2;v>r&&(r=v,{x:o,y:l}=c,h=d)}e.x=o,e.y=l,this.face(h)}sideOf(e){var l;const i=/talk|bread|sawing/.test(e.doing)?1.35:.7;let n=this.goal.yaw,a=1e9;const r=(((l=this.nature)==null?void 0:l.leaves)??[]).filter(h=>Math.hypot(h.x-e.x,h.y-e.y)<2.5),o=h=>{let c=0;for(const f of r){const d=f.x-e.x,u=f.y-e.y,m=d*Math.sin(h)+u*Math.cos(h),v=Math.abs(d*Math.cos(h)-u*Math.sin(h));m>0&&v<f.r+.12&&(c+=1+(f.r-v))}return Math.min(3,c)};for(const h of[.7,-.7,.25,1.3,-1.3,1.9,-1.9,2.5,-2.5]){const c=e.r+h,f=this.sightTo({x:e.x,y:e.y,yaw:c,dist:Math.min(this.goal.dist,Na*1.2)})(0),d=(1-f)*6+o(c)*1.6+Math.abs(Math.abs(h)-i)*.5+(h<0?.02:0);d<a&&(a=d,n=c)}return n}face(e){const i=e-this.goal.yaw;this.goal.yaw+=Math.atan2(Math.sin(i),Math.cos(i))}someoneAt(e,i){var r;let n=null,a=1e9;for(const o of((r=this.actors)==null?void 0:r.cast.folk)??[]){const l=this.pxAt(o.x,o.y)*o.tall;if(l<21)continue;const h=this.project(o.x,o.h,o.y),c=this.project(o.x,o.h+o.tall,o.y),f=Math.hypot(e-(h.x+c.x)/2,i-me(i,Math.min(h.y,c.y),Math.max(h.y,c.y)));f<Math.max(12,l*.24)&&f<a&&(a=f,n=o)}return n}watch(e){var i;this.sel&&this.select(null),this.watched={id:e.id,back:((i=this.watched)==null?void 0:i.back)??this.goal.dist,lost:0},this.reach=null,this.tip=/field|crop|beds|tree|rock/.test(e.doing)?.36:0,this.goal.x=e.x,this.goal.y=e.y,this.goal.dist=e.id[0]==="c"?Na*1.45:Na,this.face(this.sideOf(e)),this.hidden=0,this.label(e.name,e.doing)}leave(e=!1){this.watched&&(e&&(this.goal.dist=Math.max(this.watched.back,xn*1.1)),this.watched=null,this.card.classList.add("hidden"))}label(e,i){const n=`${e}|${i}`;this.card.dataset.key===n&&!this.card.classList.contains("hidden")||(this.card.dataset.key=n,this.card.classList.remove("hidden"),this.card.querySelector("b").textContent=e,this.card.querySelector("small").textContent=i)}keepWatching(e){var a;const i=this.watched;if(!i)return;if(this.modeV.kind!=="select"||this.sel||this.goal.dist>xn*1.3){this.leave();return}const n=(a=this.actors)==null?void 0:a.cast.folk.find(r=>r.id===i.id);if(n){i.lost=0,this.goal.x=n.x,this.goal.y=n.y,this.label(n.name,n.doing),this.hidden=this.pulled<.93||this.over_>.2?this.hidden+e:0,this.hidden>.7&&!this.fingers.size&&(this.hidden=-1.5,this.face(this.sideOf(n)));return}i.lost+=e,i.lost>.6&&this.label(this.card.dataset.key.split("|")[0],"has gone inside"),i.lost>3.5&&this.leave()}size(){this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.fov=Math.atan(Ia)*360/Math.PI,this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}bind(){const e=this.canvas,i=r=>({x:r.clientX,y:r.clientY}),n=()=>{const[r,o]=[...this.fingers.values()];return{d:Math.max(24,Math.hypot(r.x-o.x,r.y-o.y)),a:Math.atan2(o.y-r.y,o.x-r.x),x:(r.x+o.x)/2,y:(r.y+o.y)/2}};e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("pointerdown",r=>{var o;if(this.stirredAt=this.before,e.setPointerCapture(r.pointerId),this.touch=r.pointerType!=="mouse",r.button===2){this.right={x:r.clientX,moved:!1};return}this.fingers.set(r.pointerId,i(r)),this.fingers.size===1?this.down={at:i(r),dragging:!1,ghost:((o=this.pend)==null?void 0:o.kind)==="building"&&this.insidePending(this.posAt(r.clientX,r.clientY))}:(this.down=null,this.roadDrag=null,this.fingers.size===2&&(this.two={...n(),turned:0}))}),e.addEventListener("pointermove",r=>{this.stirredAt=this.before;const o=i(r);if(this.hoverAt=o,this.hover=this.posAt(o.x,o.y),this.right){const c=o.x-this.right.x;(this.right.moved||Math.abs(c)>oh)&&(this.right.moved=!0,this.right.x=o.x,this.goal.yaw-=c*.007);return}const l=this.fingers.get(r.pointerId);if(!l)return;if(this.fingers.set(r.pointerId,o),this.two&&this.fingers.size>=2){this.pinch(n());return}const h=this.down;if(h){if(!h.dragging&&Math.hypot(o.x-h.at.x,o.y-h.at.y)>oh&&(h.dragging=!0,this.isRoadMode())){this.pend=null;const c=this.posAt(h.at.x,h.at.y),f={x:Math.floor(c.x),y:Math.floor(c.y)};this.roadDrag={from:f,to:f}}h.dragging&&(h.ghost?this.slidePlan(this.hover):this.roadDrag?this.roadDrag.to={x:Math.floor(this.hover.x),y:Math.floor(this.hover.y)}:this.slide(l,o))}});const a=(r,o)=>{var h;if(this.right&&r.button===2){!this.right.moved&&!o&&this.cancelOrExit(),this.right=null;return}if(!this.fingers.delete(r.pointerId))return;if(this.two){this.two=null;const[c]=this.fingers.values();this.down=c&&this.fingers.size===1?{at:c,dragging:!0,ghost:!1}:null;return}const l=this.down;if(this.down=null,this.roadDrag){const{from:c,to:f}=this.roadDrag;if(this.roadDrag=null,o)return;this.touch?(this.pend={kind:"road",from:c,to:f},this.hud.refresh()):this.buildRoad(c,f)}else l&&!l.dragging&&!o&&this.modeV.kind==="select"&&!this.pend&&((h=this.sel)==null?void 0:h.kind)!=="ship"&&this.someoneAt(r.clientX,r.clientY)?this.watch(this.someoneAt(r.clientX,r.clientY)):l&&!l.dragging&&!o&&this.tap(this.posAt(r.clientX,r.clientY),this.buildingAt(r.clientX,r.clientY))};e.addEventListener("pointerup",r=>a(r,!1)),e.addEventListener("pointercancel",r=>a(r,!0)),e.addEventListener("pointerleave",()=>{this.hover=this.hoverAt=null}),e.addEventListener("wheel",r=>{r.preventDefault(),this.zoomBy(Math.exp(-r.deltaY*.0011),r.clientX,r.clientY)},{passive:!1}),window.addEventListener("keydown",r=>{if(!(r.target instanceof HTMLInputElement))switch(r.key){case" ":r.preventDefault(),this.setSpeed(this.speedV===0?1:0);break;case"Escape":this.watched?this.leave(!0):this.cancelOrExit();break;case"Enter":this.confirmPending();break;case"r":case"R":this.turn();break;case"q":case"Q":this.turnMap(-1);break;case"e":case"E":this.turnMap(1);break}})}slide(e,i){if(this.watched){this.goal.yaw-=(i.x-e.x)*.0065,this.tip=me(this.tip+(i.y-e.y)*.004,-.12,.95);return}const n=this.flatAt(e.x,e.y,this.eye),a=this.flatAt(i.x,i.y,this.eye),r=this.per()*3.5*Math.hypot(i.x-e.x,i.y-e.y),o=Math.hypot(n.x-a.x,n.y-a.y)||1,l=this.street?Math.min(1,r/o):1,h=(n.x-a.x)*l,c=(n.y-a.y)*l,f=(u,m)=>this.street<.45||!this.walled(u,m,.05)||this.walled(this.eye.x,this.eye.y,.05),d=f(this.eye.x+h,this.eye.y+c);this.goal.x=this.eye.x+(d||f(this.eye.x+h,this.eye.y)?h:0),this.goal.y=this.eye.y+(d||!f(this.eye.x+h,this.eye.y)&&f(this.eye.x,this.eye.y+c)?c:0),this.keepOn(),this.eye.x=this.goal.x,this.eye.y=this.goal.y}pinch(e){const i=this.two,n=this.goal;let a=e.a-i.a;a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2);const r=i.turned,o=f=>Math.sign(f)*Math.max(0,Math.abs(f)-.12);i.turned+=a;const l=this.flatAt(i.x,i.y,n);Math.abs(e.d/i.d-1)>.001&&this.reach&&(this.reach.set=-1),n.dist=this.distFor(this.zoom(n)*e.d/i.d),n.yaw+=o(i.turned)-o(r);const h=this.flatAt(e.x,e.y,n),c=this.watched?0:1-this.down_(n.dist);n.x+=(l.x-h.x)*c,n.y+=(l.y-h.y)*c,this.keepOn(),this.landed?this.eye.yaw+=o(i.turned)-o(r):(this.eye.x=n.x,this.eye.y=n.y,this.eye.yaw=n.yaw),this.eye.dist=n.dist,this.spin=0,Object.assign(i,e)}buildingAt(e,i){if(this.isRoadMode())return;const n=this.signs.under(e,i,(a,r,o)=>this.project(a,r,o))??this.buildings.under(e/window.innerWidth*2-1,1-i/window.innerHeight*2,this.camera);return n===null?void 0:this.world.building(n)}buildingPic(e){if(this.real)return this.real.pictureOf(e);const i=e==="road"?null:no(this.world.s.themeId,e,e==="house"?0:1);return i?oc(i):null}turn(){var a;super.turn();const e=!this.pend&&((a=this.sel)==null?void 0:a.kind)==="building"?this.world.building(this.sel.id):void 0;if(!e||window.innerWidth>700)return;const i=this.world.centre(e),n=this.flatAt(window.innerWidth/2,window.innerHeight*.25,this.goal);this.goal.x+=i.x-n.x,this.goal.y+=i.y-n.y,this.keepOn()}can3d(){return!0}is3d(){return!0}isReal(){return!!this.real}set3d(e){this.save(),Dc(e)}snap(e,i){return this.renderer.render(this.scene,this.camera),Promise.resolve(hd(this.canvas,e,i))}beat(e){this.keepPace(e);const i=this.eye,n=this.goal;(this.fingers.size||this.right||Math.hypot(n.x-i.x,n.y-i.y)>this.per()*.5||Math.abs(n.dist/i.dist-1)>.002||Math.abs(n.yaw-i.yaw)>.002)&&(this.stirredAt=e);const a=this.fixed||this.drawn<60?0:this.hud.titleOpen?V7:this.real&&e-this.stirredAt>H7?G7:e-this.stirredAt>z7?B7:0;this.before&&e-this.before<a||this.frame(e)}onScreen(e,i,n){if(this.street){const h=this.cone,c=this.pane,f=e-h.x,d=i-h.y,u=-(f*c.s+d*c.c),m=Math.abs(f*c.c-d*c.s);return u>-n-.6&&u<c.deep+n&&m<Math.max(0,u)*c.wide+n+.6}const a=this.pane,r=e-this.eye.x,o=i-this.eye.y,l=r*a.s+o*a.c;return Math.abs(r*a.c-o*a.s)<a.wide+n&&l>-a.deep-n&&l<a.deep+n+4}pxAt(e,i){if(!this.street)return 1/this.per();const n=this.cone,a=Math.hypot(e-n.x,i-n.y,n.h-.3);return window.innerHeight/(2*n.lens*Math.max(.2,a))}frame(e){var x,A,S;const i=this.before?Math.min(250,e-this.before):16,n=Math.min(.1,i/1e3);this.before=e,Mt.time.value=(Mt.time.value+n)%3600,this.acc+i*this.speedV>=100&&this.remember();const a=this.run(i),r=this.world;(r.version!==this.seenVersion||r.fogVersion!==this.seenFog)&&this.sync(),e-this.slowAt>200&&(this.slowAt=e,this.slow()),this.turnAll(n);const o=this.eye,l=this.goal,h=1-Math.exp(-n*9);this.followReach(),o.x=qt(o.x,l.x,h),o.y=qt(o.y,l.y,h),o.dist=Math.exp(qt(Math.log(o.dist),Math.log(l.dist),h));for(let _=4,w=n/_;_--;)this.spin+=((l.yaw-o.yaw)*64-16*this.spin)*w,o.yaw+=this.spin*w;if(this.land_(),this.aim(n),this.street){const _=this.cone,w=_.pitch-Math.atan(_.lens);this.pane={wide:_.lens*this.camera.aspect*1.08+.05,deep:Math.min(rh,w>.02?(_.h+1)/Math.tan(w)+3:rh),c:Math.cos(o.yaw),s:Math.sin(o.yaw)}}else this.pane={wide:pi*o.dist*this.camera.aspect,deep:pi*o.dist/Math.sin(Hi),c:Math.cos(o.yaw),s:Math.sin(o.yaw)};const c=this.modeV.kind!=="select"||!!this.pend&&this.pend.kind!=="settle"||!!this.cover,f=this.isRoadMode(),d=Math.min(1,n*5);this.clear+=((c?.75:this.reach?.35:0)-this.clear)*d,this.sky.set(this.hour(),this.clear),Mt.trees.value+=((f?.3:c||this.reach?.45:1)-Mt.trees.value)*d,this.ground.grid.value+=((this.modeV.kind==="build"||this.modeV.kind==="move"?1:0)-this.ground.grid.value)*d,this.buildings.group.visible=!f,this.buildings.distance(o.dist),this.nature.distance(o.dist),this.ground.distance(o.dist);const u=`${o.x.toFixed(2)} ${o.y.toFixed(2)} ${o.dist.toFixed(2)} ${o.yaw.toFixed(3)} ${this.camera.aspect} ${this.street?this.cone.h.toFixed(3)+this.pulled.toFixed(3):""}`,m=u!==this.viewWas,v=(_,w,L)=>this.onScreen(_,w,L);this.viewWas=u;const p=this.street>0?this.seems:void 0,g=this.cone,M=this.chosen,T=!p||!M.street||Math.hypot(g.x-M.x,g.y-M.y)>.12||Math.abs(g.h-M.h)>.08||Math.abs(o.yaw-M.yaw)>.035||m&&e-M.at>400;T&&Object.assign(M,{street:!!p,x:g.x,y:g.y,h:g.h,yaw:o.yaw,at:e}),this.buildings.cull(v,m&&T,p),(A=(x=this.nature).view)==null||A.call(x,o.dist,v,m&&T,p),(S=this.real)==null||S.street(this.sky,this.street,this.cone.far),this.play+=a,this.folk.update(r,a),this.workers.update(r,a),this.show.begin(o.yaw,this.per()),this.under.begin(),this.over.begin(),this.drawMovers(n,a,f),this.keepWatching(n),this.drawMarks(e),this.show.end(),this.names.update(r,e/1e3,n,this.zoom()/64,o.yaw),this.names.group.visible=this.street<.3,e-this.signsAt>500&&(this.signsAt=e,this.makeSigns()),this.showSignsNow(e,f),this.hud.pointHand(e),this.shade++,this.renderer.shadowMap.needsUpdate=this.shade%this.shadeEvery===1,this.renderer.render(this.scene,this.camera),++this.drawn===3?Ic():this.drawn===40&&Uc()}keepPace(e){if(this.frames++,e-this.framesFrom<1e3)return;this.rate=Math.round(this.frames*1e3/(e-this.framesFrom));const i=!!this.framesFrom&&this.rate<40&&this.rate>3&&this.drawn>240&&!this.fixed&&e-this.framesFrom<1500;this.slowFor=i?this.slowFor+1:0,this.slowFor>=2&&(this.slowFor=0,this.sharp>1?(this.sharp=Math.max(1,this.sharp-.25),this.renderer.setPixelRatio(this.sharp),this.size()):this.shadeEvery<4?this.shadeEvery=4:this.rate<20&&++this.tooSlow===5&&this.hud.toast(this.real?"The realistic look runs slowly on this device. The usual 3D map is lighter: Menu › Settings › Realistic look.":"The 3D map runs slowly on this device. The painted map is lighter: Menu › Settings › 3D map.")),this.frames=0,this.framesFrom=e}remember(){for(const e of this.world.s.carts)this.was.set(e.id,[e.state,e.pos]);for(const e of this.world.s.ships)this.shipWas.set(e.id,{x:e.x,y:e.y})}ownerColor(e){var n;const i=this.theme.colors;return e===re?((n=Nc[Cr(this.world).flag])==null?void 0:n.flag)||i.player:e===Fc?i.raider:e===Eo?i.merchant:i.rivals[(e-1)%i.rivals.length]}drawMovers(e,i,n){var T;const a=this.movers.begin(),r=this.world,o=r.s.w,l=this.eye.yaw,h=me(this.acc/100,0,1),c=this.eye.dist*1.1+4,f=(x,A)=>!this.onScreen(x,A,3),d=this.show,u=Mt.time.value,m=this.actors;m==null||m.begin(this.eye.dist,u,e,{world:r,t:u,dt:e,play:i,off:f,height:(x,A)=>this.height(x,A),px:(x,A)=>this.pxAt(x,A),puffs:this.show.puffs,busy:this.workers.grounds()}),m&&(m.cast.flock=this.nature.flock??[],m.cast.leaves=this.nature.leaves??[]);const v=(x,A,S,_,w,L,E,C,D=0)=>{const U=j0(_,w,l);return a.add(`person${x}_${(U.back?2:0)+L}`,A,this.height(A,S)+E*.014,S,{flip:U.left,scale:ws,fade:C,angle:D*Math.PI/180}),U};if(this.badges=[],this.eye.dist<90){for(const x of this.folk.people())if(!f(x.x,x.y)&&(m?m.walker(x):v(x.look,x.x,x.y,x.dx,x.dy,x.step,x.lift,x.alpha),x.badge&&this.photoHour===null)){const A=x.badge,S=Co(A),_="good"in S?this.theme.goods[S.good].icon:S.icon;this.badges.push({id:-1,key:`sign:${A}:1`,x:x.x,y:x.y,h:this.height(x.x,x.y)+.44,size:.2,dx:0,dy:0,alpha:x.alpha,paint:w=>Po(w,A,_,"good"in S?this.goodArt(S.good):null)})}for(const x of this.workers.people()){if(m){const S=this.height(x.x,x.y);if(f(x.x,x.y))continue;x.soldier?m.soldier(x.soldier,x.x,S,x.y,x.dx,x.dy,this.ownerColor(re),{swing:x.soldier==="walk0"?.6:-.6}):m.worker(x,x.boat===void 0?0:this.ground.swell(x.x,x.y));continue}if(x.boat!==void 0){const S=j0(Math.cos(x.boat),Math.sin(x.boat),l);f(x.x,x.y)||a.add(`scout${S.back?1:0}`,x.x,.01+x.lift*.01,x.y,{flip:S.left,scale:.6});continue}if(x.soldier){const S=j0(x.dx,x.dy,l),_=this.height(x.x,x.y);if(!f(x.x,x.y))for(const w of[`soldier_${x.soldier}`,`soldier_${x.soldier}_flag`])a.add(w,x.x,_,x.y,{flip:S.left,scale:.72,near:w.endsWith("_flag")?.2:0,tint:w.endsWith("_flag")?this.ownerColor(re):void 0});continue}if(f(x.x,x.y))continue;const A=v(x.look,x.x,x.y,x.dx,x.dy,x.step,x.lift,x.alpha,x.lean*(x.left?-1:1)*(j0(x.dx,x.dy,l).left?-1:1));x.tool&&this.eye.dist<45&&d.tool(x.tool.kind,x.x,this.height(x.x,x.y),x.y,A.left,x.tool.angle,x.tool.held,x.lift,A.back)}}for(const x of r.s.carts){if(x.state==="idle"||!x.path.length)continue;const A=this.was.get(x.id),S=A&&A[0]===x.state&&Math.abs(A[1]-x.pos)<1.5?qt(A[1],x.pos,h):x.pos,_=Math.min(x.path.length-1,Math.floor(S)),w=Math.min(x.path.length-1,_+1),L=w>_?_:Math.max(0,_-1),E=J=>({x:J%o+.5,y:Math.floor(J/o)+.5}),C=E(x.path[_]),D=E(x.path[w]),U=E(x.path[L]),F=w+1<x.path.length?E(x.path[w+1]):null,V=(w>_?D.x-U.x:C.x-U.x)||0,q=(w>_?D.y-U.y:C.y-U.y)||(V?0:1),B=F?F.x-D.x:V,$=F?F.y-D.y:q,W=S-_,Q=u0(W,.5,1),rt=qt(C.x,D.x,W)+qt(-q,-$,Q)*.18,vt=qt(C.y,D.y,W)+qt(V,B,Q)*.18;if(f(rt,vt))continue;if(m){m.cart(x.id,this.speedV>0&&!!A&&A[1]!==x.pos,rt,this.height(rt,vt),vt,qt(V,B,Q),qt(q,$,Q),S,x.load>0&&x.good?sh[x.good]:0);continue}const Bt=j0(qt(V,B,Q),qt(q,$,Q),l);a.add(`cart${Bt.back?1:0}_${x.load>0&&x.good?sh[x.good]:0}`,rt,this.height(rt,vt),vt,{flip:Bt.left,scale:.86})}for(const x of r.s.ships){if(x.owner!==re&&!r.isSeen(Math.round(x.x),Math.round(x.y)))continue;const A=this.shipAt(x,h);if(x.path.length){const U=x.path[0]%o-x.x,F=Math.floor(x.path[0]/o)-x.y;Math.hypot(U,F)>.05&&this.headings.set(x.id,{x:U,y:F})}if(f(A.x,A.y))continue;const S=this.headings.get(x.id)??{x:1,y:0},_=j0(S.x,S.y,l),w=`${N7[x.type]}${_.back?1:0}`,L=`${w}_row${Math.floor(Mt.time.value*8+x.id*1.7)%6}`,E={flip:_.left,scale:.95+.08*((x.level??1)-1)},C=(this.world.s.themeId==="sky"?.22:.02)+Math.sin(Mt.time.value*2+x.id)*(this.world.s.themeId==="sky"?.035:.012)+this.ground.swell(A.x,A.y);if(m){const U=m.ship(x.type,x.id,A.x,C,A.y,S.x,S.y,x.path.length>0,this.ownerColor(x.owner),E.scale),F=Math.sin(U),V=Math.cos(U);if(x.path.length&&this.speedV&&this.eye.dist<80)for(const q of[1,-1])for(let B=0;B<9;B++){const $=(B+(u*1.6+(q>0?.5:0))%1)/9,W=.72-$*2.6,Q=q*(.1+Math.min($*3,1)*.2+$*.26),rt=.24+$*.42;d.puffs.add("smoke",A.x+F*W+V*Q,.015+rt*.2+this.ground.swell(A.x+F*W+V*Q,A.y+V*W-F*Q),A.y+V*W-F*Q,rt,rt*.42,15923448,.62*Math.min(1,$*8)*(1-$)**1.3,B*2.3+q+x.id,.02)}}else a.add(x.path.length&&a.has(L)?L:w,A.x,C,A.y,E);m||a.add(`${w}_flag`,A.x,C,A.y,{...E,near:.9,tint:this.ownerColor(x.owner)});const D=Oc[x.type].hp;x.hp<D&&x.owner!==Eo&&d.bar(A.x,A.y,62,28,x.hp/D,x.hp/D<.35?15684432:6732650)}const p=this.eye.dist<70,g={world:r,t:u,play:this.play,dt:e,yaw:l,off:f,flat:n,height:(x,A)=>this.height(x,A),owner:x=>this.ownerColor(x),heading:x=>this.headings.get(x)??{x:1,y:0}};if(d.draw(g,a,this.folk,this.workers),d.sights(g,a,this.under),!n)for(const x of this.standList)(((T=r.building(x.id))==null?void 0:T.fire)??0)>0&&this.onScreen(x.x,x.y,7)&&d.fire(x,this.buildings.roof(x),u,!p);r.s.storm&&d.storm(r.s.storm,u,this.under,f,me(this.clear+(this.photoHour===null?0:.3),0,1),!p),this.wild.update(r,e,this.eye,c,d.air,this.eye.dist>110),a.end();const M=this.goods.begin();if(this.eye.dist<60&&this.buildings.group.visible)for(const x of this.standList){const A=r.building(x.id),S=Ee[x.type].produces;if(!A||!S||A.buffer<1||A.owner!==re||f(x.x,x.y))continue;const _=x.size/2,w=Math.cos(x.turn*Vi),L=Math.sin(x.turn*Vi);for(let E=0;E<Math.min(6,Math.floor(A.buffer));E++){const C=(-.55+E*.22)*_,D=.95*_;m?m.good(S,x.x+_+C*w+D*L,x.height,x.y+_-C*L+D*w,x.turn*Vi+E*.3):M.add(S,x.x+_+C*w+D*L,x.height+.02,x.y+_-C*L+D*w,{scale:.85})}}M.end(),m==null||m.end()}shipAt(e,i){const n=this.shipWas.get(e.id);return n&&Math.hypot(n.x-e.x,n.y-e.y)<2?{x:qt(n.x,e.x,i)+.5,y:qt(n.y,e.y,i)+.5}:{x:e.x+.5,y:e.y+.5}}drawMarks(e){var x,A,S,_,w,L;const i=this.world,n=this.under,a=this.over,r=this.per(),o=Math.sin(e/180),l=i.s.w,h=(E,C,D,U,F,V)=>{n.disc(E,C,D,16777215,.15);for(const B of U)n.square(B%l,Math.floor(B/l),1,1,.08,13959002,.4);const q=parseInt(Lo(F).slice(1),16);for(const[B,$,W]of[[7,0,.3],[4.5,16777215,1],[2,q,1]])a.ring(E,C,D,B*r*1.3,$,W,96);for(const B of V)a.square(B.x,B.y,2,2,.04,6942842,.3),a.frame(B.x,B.y,2,2,.02,.06,6942842,1)};for(const E of this.standList){const C=i.building(E.id);C&&C.owner>re&&n.frame(E.x,E.y,E.size,E.size,.02,.07,this.ownerColor(C.owner),.9)}if(this.isRoadMode())for(const E of i.s.buildings)E.type==="road"&&i.isSeen(E.x,E.y)&&n.square(E.x,E.y,1,1,.04,16777215,.3);if(this.isRoadMode())for(const E of this.standList){const C=i.building(E.id);if(!C)continue;const D=C.owner===re?parseInt(Lo(E.type).slice(1),16):this.ownerColor(C.owner);n.square(E.x,E.y,E.size,E.size,.05,D,.35),n.frame(E.x,E.y,E.size,E.size,.05,.05,16777215,.95)}const c=((x=this.sel)==null?void 0:x.kind)==="building"?i.building(this.sel.id):void 0;if(c){const E=Ee[c.type],C=i.def(c).serviceRadius??i.def(c).radius;if(n.frame(c.x,c.y,E.w,E.h,-.06,.09,16777215,1),E.kind==="producer"&&c.owner===re&&!c.work){const D=c.buffer/(E.maxBuffer??6);this.show.bar(c.x+E.w/2,c.y+E.h/2,-E.w*16-4,32,D,D>=1?16740419:16777215)}if(C&&c.owner===re){const D=i.centre(c);h(D.x,D.y,C,i.fieldsOf(c.id),c.type,i.homesInReach(c.type,c.x,c.y,c.level))}}if(this.cover&&!c){const E=this.cover;if(E!=="all")for(const C of i.s.buildings){const D=i.def(C);if(C.owner!==re||!D.serviceRadius||!(E==="market"?D.kind==="storage":C.type===E))continue;const U=i.centre(C);n.disc(U.x,U.y,D.serviceRadius,16777215,.09),a.ring(U.x,U.y,D.serviceRadius,5*r,0,.3,96),a.ring(U.x,U.y,D.serviceRadius,2.5*r,16777215,.95,96)}for(const[C,D]of this.cover3){const U=i.building(C);U&&(a.square(U.x,U.y,2,2,.05,Do[D],.42),a.frame(U.x,U.y,2,2,.02,.07,Do[D],1))}}const f=((A=this.sel)==null?void 0:A.kind)==="ship"?i.ship(this.sel.id):void 0,d=me(this.acc/100,0,1);for(const E of i.s.ships)if(E===f||E.owner!==re&&i.isSeen(Math.round(E.x),Math.round(E.y))){const C=this.shipAt(E,d);n.ring(C.x,C.y,.95,.07,E===f?16777215:this.ownerColor(E.owner),.9,40)}if(f!=null&&f.path.length){let E=this.shipAt(f,d);for(const C of f.path){const D={x:C%l+.5,y:Math.floor(C/l)+.5};n.line(E.x,E.y,D.x,D.y,.06,16777215,.6),E=D}n.ring(E.x,E.y,.4*(1+.15*o),.08,16777215,.95,32)}const u=(f==null?void 0:f.settle)??(((S=this.pend)==null?void 0:S.kind)==="settle"?{x:Math.floor(this.pend.x),y:Math.floor(this.pend.y)}:null);u&&(a.square(u.x,u.y,2,2,0,16766287,.35+.12*o),a.frame(u.x,u.y,2,2,0,.08,16777215,.95),this.show.flag(u.x+1,u.y+1,this.ownerColor(re)));const m=this.roadDrag??(((_=this.pend)==null?void 0:_.kind)==="road"?this.pend:null);if(m){const E=i.roadRoute(m.from,m.to);if(E)for(const C of E.tiles){const D=((w=i.buildingAt(C.x,C.y))==null?void 0:w.type)==="road";a.square(C.x,C.y,1,1,.1,D?16777215:6732650,D?.3:.75)}else a.square(m.to.x,m.to.y,1,1,0,15684432,.6);a.ring(m.from.x+.5,m.from.y+.5,.3,.07,16777215,.95,24)}const v=this.modeV,p=v.kind==="move"?i.building(v.id):void 0,g=((L=this.pend)==null?void 0:L.kind)==="building"?this.pend:null;v.kind==="move"&&!p&&this.setMode({kind:"select"});let M=null;const T=(E,C,D,U)=>{const F=p?i.def(p):Ee[E],V=(p?i.canMove(p.id,C,D):i.canPlace(E,C,D)).ok,q=F.serviceRadius??F.radius;if(a.square(C,D,F.w,F.h,0,V?6732650:15684432,g?.34+.1*o:.36),a.frame(C,D,F.w,F.h,0,.06,16777215,.9),this.turnable(E,p)){const $=(U%4+4)%4,W=$===0?[C,D+F.h,C+F.w,D+F.h]:$===1?[C+F.w,D,C+F.w,D+F.h]:$===2?[C,D,C+F.w,D]:[C,D,C,D+F.h];a.line(W[0],W[1],W[2],W[3],.16,16769658,1)}if(q&&h(C+F.w/2,D+F.h/2,q,i.freeResourceTiles(E,C,D,p),E,i.homesInReach(E,C,D,p==null?void 0:p.level)),E==="road")return;const B={x:C,y:D,size:F.w};M={id:0,type:E,variant:E==="house"?(p==null?void 0:p.tier)??0:E==="landmark"?(p==null?void 0:p.stage)??5:(p==null?void 0:p.level)??1,...B,height:i.inBounds(C,D)?this.land.level(B):.3,turn:U,part:1,fade:.8,tint:V?16777215:16752020,cloth:this.ownerColor(re)}};if(p){const E=Ee[p.type];a.frame(p.x,p.y,E.w,E.h,0,.07,16777215,.9)}if(g)T(g.type,g.x,g.y,g.turn);else if(this.hover&&!this.touch&&!m&&(p||v.kind==="build")){const E=p?p.type:v.type,C=i.anchorFor(E,this.hover.x,this.hover.y);T(E,C.x,C.y,p?p.facing??0:E==="road"?0:this.turned??this.facing(E,C.x,C.y))}else if(v.kind==="demolish"&&this.hoverAt&&!this.touch){const E=this.buildingAt(this.hoverAt.x,this.hoverAt.y)??(this.hover?i.buildingAt(Math.floor(this.hover.x),Math.floor(this.hover.y)):void 0);if(E&&E.owner===re){const C=Ee[E.type];a.square(E.x,E.y,C.w,C.h,0,15684432,.5)}}this.buildings.preview(M),n.end(),a.end()}nameAt(e){return this.names.at(e)}stale(){this.signsAt=0}goodArt(e){if(!Io(this.world.s.themeId,e))return null;const i=bo.indexOf(e),n=document.createElement("canvas");return n.width=n.height=96,n.getContext("2d").drawImage(this.goodsCanvas,i%4*96,Math.floor(i/4)*96,96,96,0,0,96,96),n}makeSigns(){const e=this.world,i=this.theme,n=[];if(this.cover3.clear(),this.photoHour!==null){this.signList=[];return}if(this.cover)for(const o of e.playerBuildings())o.type==="house"&&this.cover3.set(o.id,cd(e,o,this.cover));for(const o of this.standList){const l=e.building(o.id);if(!l||l.owner!==re)continue;const h=Ee[l.type],c={id:l.id,x:o.x+o.size/2,y:o.y+o.size/2,h:o.height+this.buildings.roof(o),dx:0,dy:0,size:1,alpha:1},f=this.showSigns&&l.type!=="house"&&h.kind!=="decor";if(f){const m=Co(l.type),v="good"in m?i.goods[m.good].icon:m.icon,p=l.level;n.push({...c,key:`sign:${l.type}:${p}`,alpha:l.enabled?1:.6,paint:g=>{Po(g,l.type,v,"good"in m?this.goodArt(m.good):null);for(let M=1;M<p;M++)g.fillStyle="#3a2a1c",g.beginPath(),g.arc(52-(M-1)*13,12,6.5,0,7),g.fill(),g.fillStyle="#ffd54f",g.beginPath(),g.arc(52-(M-1)*13,12,4.6,0,7),g.fill()}})}const d=l.fire>0?{icon:"🔥",urgent:!0}:dd(e,i,l,this.cover,this.cover3.get(l.id));if(d){const m="good"in d?d.good:void 0;n.push({...c,key:`icon:${m??d.icon}:${d.urgent}`,dx:f?1:0,dy:d.urgent?2:1,paint:v=>fd(v,d.icon,d.urgent,m?this.goodArt(m):null)})}const u=l.work?1-l.work.left/l.work.total:l.type==="shipyard"&&l.job?l.progress:null;if(u!==null){const m=Math.round(me(u,0,1)*12);n.push({...c,h:o.height,key:`bar:${m}:${l.work?1:0}`,dy:0,paint:v=>{v.fillStyle="rgba(0,0,0,0.55)",v.fillRect(6,58,52,12),v.fillStyle=l.work?"#ffca28":"#80deea",v.fillRect(8,60,48*m/12,8)}})}}const a=Math.sin(this.eye.yaw),r=Math.cos(this.eye.yaw);this.signList=n.sort((o,l)=>o.x*a+o.y*r-(l.x*a+l.y*r))}showSignsNow(e,i){if(i||this.photoHour!==null||this.street>.2){this.signs.show([],1,1);return}const n=this.zoom()/64,a=me(.42/n,.3,.8)*n,r=Math.max(.5*n,.42),o=this.eye.dist<45?this.badges.map(l=>({...l,size:l.size*n*1.1})):[];for(const l of this.signList){if(!this.onScreen(l.x,l.y,3))continue;const h=l.key[0];if(h==="s")o.push({...l,size:a});else if(h==="b")o.push({...l,size:Math.max(.5,Math.min(1,n)),dy:-14*n});else{const c=Math.sin(e/400+l.id)*2;o.push(l.dx?{...l,size:a*.8,dx:30*a,dy:34*a+c*.6}:{...l,size:r*(l.dy>1?1:.7),dy:c})}}this.signs.show(o,window.innerWidth,window.innerHeight)}}async function W7(s,t){await new hc(s,t?(await kc(async()=>{const{REALISTIC:e}=await import("./Realistic-BJu7NWji.js");return{REALISTIC:e}},__vite__mapDeps([0,1,2,3]),import.meta.url)).REALISTIC:void 0).open3d()}const Z7=Object.freeze(Object.defineProperty({__proto__:null,Game3D:hc,start:W7},Symbol.toStringTag,{value:"Module"}));export{u7 as $,Wl as A,_e as B,z0 as C,Xr as D,R0 as E,Mi as F,s0 as G,A0 as H,Ds as I,Jt as J,ee as K,xi as L,jt as M,K7 as N,Xe as O,d7 as P,bi as Q,w0 as R,Pe as S,Te as T,Ke as U,k as V,$7 as W,a0 as X,Yi as Y,Yt as Z,Kr as _,ye as a,Os as a0,Z7 as a1,bs as b,Z3 as c,Ue as d,Ut as e,Dn as f,Se as g,Yr as h,E0 as i,ii as j,Ge as k,le as l,Gs as m,Ft as n,Hs as o,jr as p,sc as q,Gt as r,Mt as s,r7 as t,qf as u,Z6 as v,We as w,Ve as x,Oh as y,Hl as z};
