var Jc=Object.defineProperty;var Qc=(s,t,e)=>t in s?Jc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var N=(s,t,e)=>Qc(s,typeof t!="symbol"?t+"":t,e);import{l as fo,W as Vs,T as po,a as $l,s as mo,b as jc,d as th,c as go,e as eh,S as ih,f as nh,g as sh,P as ae,B as be,h as wa,M as rh,L as ah,i as oh,r as lh,t as ch,G as _o,j as hh,k as dh,m as uh,n as fh,o as ph,R as mh,p as gh,q as vo,u as _h,v as vh}from"./index-B7DCxtNg.js";import{r as xh,G as Mh,m as en,T as yh,h as Sh,e as wh,s as bh,A as Eh,l as Th,c as Ah,g as Rh,a as Ch,p as nn,f as xo,b as Ph,F as Lh,d as Dh,i as Ih,j as Nh,P as Uh,t as Fh,k as Oh,n as Mo,o as kh,B as yo,q as Ws,u as Bh,v as zh,W as Gh,H as Hh,w as Vh,x as So,y as wo,z as bo,C as Eo,D as To,E as Wh,I as Xh,J as qh}from"./wildArt-zYwN9Lat.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ba="188",Yh=0,Ao=1,$h=2,xn=1,Kh=2,gn=3,pi=0,Ve=1,Ge=2,Wi=0,Mn=1,Lr=2,Ro=3,Co=4,Ea=5,zi=100,Zh=101,Jh=102,Qh=103,jh=104,td=200,Ta=201,ed=202,id=203,Kl=204,Fs=205,nd=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,dd=214,Dr=0,Ir=1,Nr=2,wn=3,Ur=4,Fr=5,Or=6,kr=7,Aa=0,ud=1,fd=2,G0=0,Zl=1,Jl=2,Ql=3,Ra=4,jl=5,tc=6,ec=7,ic=300,ii=301,mi=302,hs=303,ds=304,Ss=1e3,k0=1001,Br=1002,me=1003,Xs=1004,Po=1005,Ie=1006,pd=1007,gi=1008,Ke=1009,nc=1010,sc=1011,bn=1012,Ca=1013,E0=1014,i0=1015,T0=1016,Pa=1017,La=1018,qi=1020,rc=35902,ac=35899,oc=1021,lc=1022,S0=1023,W0=1026,U0=1027,Da=1028,Ia=1029,_i=1030,Na=1031,Ua=1033,us=33776,fs=33777,ps=33778,ms=33779,zr=35840,Gr=35841,Hr=35842,Vr=35843,Wr=36196,Xr=37492,qr=37496,Yr=37488,$r=37489,ws=37490,Kr=37491,Zr=37808,Jr=37809,Qr=37810,jr=37811,ta=37812,ea=37813,ia=37814,na=37815,sa=37816,ra=37817,aa=37818,oa=37819,la=37820,ca=37821,ha=36492,da=36494,ua=36495,fa=36283,pa=36284,bs=36285,ma=36286,md=3200,ga=0,gd=1,F0="",Ce="srgb",Es="srgb-linear",Ts="linear",jt="srgb",qs=7680,_d=519,vd=512,xd=513,Md=514,cc=515,yd=516,Sd=517,hc=518,dc=519,wd=35044,ei=35048,Lo="300 es",m0=2e3,En=2001;function bd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function As(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ed(){const s=As("canvas");return s.style.display="block",s}const Do={};function Io(...s){const t="THREE."+s.shift();console.log(t,...s)}function uc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=uc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Kt(...s){s=uc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function B0(...s){const t=s.join(" ");t in Do||(Do[t]=!0,Nt(...s))}function Td(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Ad={[Dr]:Dr,[Nr]:Or,[Ur]:Ur,[wn]:Fr,[Ir]:Ir,[Or]:Nr,[kr]:kr,[Fr]:wn};class xi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let No=1234567;const yn=Math.PI/180,Tn=180/Math.PI;function Ki(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Ht(s,t,e){return Math.max(t,Math.min(e,s))}function Fa(s,t){return(s%t+t)%t}function Rd(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Cd(s,t,e){return s!==t?(e-s)/(t-s):0}function Sn(s,t,e){return(1-e)*s+e*t}function Pd(s,t,e,i){return Sn(s,t,1-Math.exp(-e*i))}function Ld(s,t=1){return t-Math.abs(Fa(s,t*2)-t)}function Dd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Id(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Nd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ud(s,t){return s+Math.random()*(t-s)}function Fd(s){return s*(.5-Math.random())}function Od(s){s!==void 0&&(No=s);let t=No+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(s){return s*yn}function Bd(s){return s*Tn}function zd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Gd(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Rs(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Hd(s,t,e,i,n){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),p=r((t-i)/2),u=a((t-i)/2),d=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*p,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*p,o*c);break;case"ZXZ":s.set(l*p,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:Nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Oa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Oa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=Oa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Vd={DEG2RAD:yn,RAD2DEG:Tn,generateUUID:Ki,clamp:Ht,euclideanModulo:Fa,mapLinear:Rd,inverseLerp:Cd,lerp:Sn,damp:Pd,pingpong:Ld,smoothstep:Dd,smootherstep:Id,randInt:Nd,randFloat:Ud,randFloatSpread:Fd,seededRandom:Od,degToRad:kd,radToDeg:Bd,isPowerOfTwo:zd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Rs,setQuaternionFromProperEuler:Hd,normalize:pc,denormalize:fc},Ja=class Ja{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ja.prototype.isVector2=!0;let Dt=Ja;class Mi{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],p=i[n+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(p!==x||l!==u||c!==d||h!==m){let f=l*u+c*d+h*m+p*x;f<0&&(u=-u,d=-d,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){const _=Math.acos(f),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,p=p*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,p=p*g+x*o;const _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],p=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*p+l*d-c*u,t[e+1]=l*m+h*u+c*p-o*d,t[e+2]=c*m+h*d+o*u-l*p,t[e+3]=h*m-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),p=o(r/2),u=l(i/2),d=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*p+c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p-u*d*m;break;case"YXZ":this._x=u*h*p+c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p+u*d*m;break;case"ZXY":this._x=u*h*p-c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p-u*d*m;break;case"ZYX":this._x=u*h*p-c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p+u*d*m;break;case"YZX":this._x=u*h*p+c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p-u*d*m;break;case"XZY":this._x=u*h*p-c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p+u*d*m;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],u=i+o+p;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>p){const d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>p){const d=2*Math.sqrt(1+o-i-p);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+p-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qa=class Qa{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),p=2*(r*i-a*e);return this.x=e+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=n+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ys.copy(this).projectOnVector(t),this.sub(Ys)}reflect(t){return this.sub(Ys.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qa.prototype.isVector3=!0;let k=Qa;const Ys=new k,Uo=new Mi,ja=class ja{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],d=i[5],m=i[8],x=n[0],f=n[3],g=n[6],_=n[1],E=n[4],S=n[7],A=n[2],w=n[5],v=n[8];return r[0]=a*x+o*_+l*A,r[3]=a*f+o*E+l*w,r[6]=a*g+o*S+l*v,r[1]=c*x+h*_+p*A,r[4]=c*f+h*E+p*w,r[7]=c*g+h*S+p*v,r[2]=u*x+d*_+m*A,r[5]=u*f+d*E+m*w,r[8]=u*g+d*S+m*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*p+i*u+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=p*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return B0("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($s.makeScale(t,e)),this}rotate(t){return B0("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($s.makeRotation(-t)),this}translate(t,e){return B0("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($s.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ja.prototype.isMatrix3=!0;let It=ja;const $s=new It,Fo=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oo=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){const s={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(n.r=H0(n.r),n.g=H0(n.g),n.b=H0(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(n.r=Xi(n.r),n.g=Xi(n.g),n.b=Xi(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===F0?Ts:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Es]:{primaries:t,whitePoint:i,transfer:Ts,toXYZ:Fo,fromXYZ:Oo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:i,transfer:jt,toXYZ:Fo,fromXYZ:Oo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}const qt=Wd();function H0(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let yi;class Xd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yi===void 0&&(yi=As("canvas")),yi.width=t.width,yi.height=t.height;const n=yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=yi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=As("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=H0(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(H0(e[i]/255)*255):e[i]=H0(e[i]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qd=0;class ka{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ks(n[a].image)):r.push(Ks(n[a]))}else r=Ks(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ks(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}let Yd=0;const Zs=new k;class Ee extends xi{constructor(t=Ee.DEFAULT_IMAGE,e=Ee.DEFAULT_MAPPING,i=k0,n=k0,r=Ie,a=gi,o=S0,l=Ke,c=Ee.DEFAULT_ANISOTROPY,h=F0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ki(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zs).x}get height(){return this.source.getSize(Zs).y}get depth(){return this.source.getSize(Zs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case k0:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case k0:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ee.DEFAULT_IMAGE=null;Ee.DEFAULT_MAPPING=ic;Ee.DEFAULT_ANISOTROPY=1;const to=class to{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Ht(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,S=(d+1)/2,A=(g+1)/2,w=(h+u)/4,v=(p+x)/4,b=(m+f)/4;return E>S&&E>A?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=v/i):S>A?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=w/n,r=b/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=v/r,n=b/r),this.set(i,n,r,e),this}let _=Math.sqrt((f-m)*(f-m)+(p-x)*(p-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(p-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};to.prototype.isVector4=!0;let oe=to;class $d extends xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ee({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class w0 extends $d{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ba extends Ee{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=me,this.minFilter=me,this.wrapR=k0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends Ee{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=me,this.minFilter=me,this.wrapR=k0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Us=class Us{constructor(t,e,i,n,r,a,o,l,c,h,p,u,d,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,p,u,d,m,x,f)}set(t,e,i,n,r,a,o,l,c,h,p,u,d,m,x,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Us().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*p,m=o*h,x=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*p,m=c*h,x=c*p;e[0]=u+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*p,m=c*h,x=c*p;e[0]=u-x*o,e[4]=-a*p,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*p,m=o*h,x=o*p;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*p,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*p,e[8]=m*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*p+m,e[10]=u-x*p}else if(t.order==="XZY"){const u=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=u*p+x,e[5]=a*h,e[9]=d*p-m,e[2]=m*p-d,e[6]=o*h,e[10]=x*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,i){const n=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Y0.crossVectors(i,Ye),Y0.lengthSq()===0&&(Math.abs(i.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Y0.crossVectors(i,Ye)),Y0.normalize(),In.crossVectors(Ye,Y0),n[0]=Y0.x,n[4]=In.x,n[8]=Ye.x,n[1]=Y0.y,n[5]=In.y,n[9]=Ye.y,n[2]=Y0.z,n[6]=In.z,n[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],d=i[13],m=i[2],x=i[6],f=i[10],g=i[14],_=i[3],E=i[7],S=i[11],A=i[15],w=n[0],v=n[4],b=n[8],L=n[12],T=n[1],C=n[5],D=n[9],I=n[13],O=n[2],V=n[6],Y=n[10],G=n[14],J=n[3],X=n[7],j=n[11],ft=n[15];return r[0]=a*w+o*T+l*O+c*J,r[4]=a*v+o*C+l*V+c*X,r[8]=a*b+o*D+l*Y+c*j,r[12]=a*L+o*I+l*G+c*ft,r[1]=h*w+p*T+u*O+d*J,r[5]=h*v+p*C+u*V+d*X,r[9]=h*b+p*D+u*Y+d*j,r[13]=h*L+p*I+u*G+d*ft,r[2]=m*w+x*T+f*O+g*J,r[6]=m*v+x*C+f*V+g*X,r[10]=m*b+x*D+f*Y+g*j,r[14]=m*L+x*I+f*G+g*ft,r[3]=_*w+E*T+S*O+A*J,r[7]=_*v+E*C+S*V+A*X,r[11]=_*b+E*D+S*Y+A*j,r[15]=_*L+E*I+S*G+A*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],d=t[14],m=t[3],x=t[7],f=t[11],g=t[15],_=l*d-c*u,E=o*d-c*p,S=o*u-l*p,A=a*d-c*h,w=a*u-l*h,v=a*p-o*h;return e*(x*_-f*E+g*S)-i*(m*_-f*A+g*w)+n*(m*E-x*A+g*v)-r*(m*S-x*w+f*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],d=t[11],m=t[12],x=t[13],f=t[14],g=t[15],_=e*o-i*a,E=e*l-n*a,S=e*c-r*a,A=i*l-n*o,w=i*c-r*o,v=n*c-r*l,b=h*x-p*m,L=h*f-u*m,T=h*g-d*m,C=p*f-u*x,D=p*g-d*x,I=u*g-d*f,O=_*I-E*D+S*C+A*T-w*L+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/O;return t[0]=(o*I-l*D+c*C)*V,t[1]=(n*D-i*I-r*C)*V,t[2]=(x*v-f*w+g*A)*V,t[3]=(u*w-p*v-d*A)*V,t[4]=(l*T-a*I-c*L)*V,t[5]=(e*I-n*T+r*L)*V,t[6]=(f*S-m*v-g*E)*V,t[7]=(h*v-u*S+d*E)*V,t[8]=(a*D-o*T+c*b)*V,t[9]=(i*T-e*D-r*b)*V,t[10]=(m*w-x*S+g*_)*V,t[11]=(p*S-h*w-d*_)*V,t[12]=(o*L-a*C-l*b)*V,t[13]=(e*C-i*L+n*b)*V,t[14]=(x*E-m*A-f*_)*V,t[15]=(h*A-p*E+u*_)*V,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,u=r*c,d=r*h,m=r*p,x=a*h,f=a*p,g=o*p,_=l*c,E=l*h,S=l*p,A=i.x,w=i.y,v=i.z;return n[0]=(1-(x+g))*A,n[1]=(d+S)*A,n[2]=(m-E)*A,n[3]=0,n[4]=(d-S)*w,n[5]=(1-(u+g))*w,n[6]=(f+_)*w,n[7]=0,n[8]=(m+E)*v,n[9]=(f-_)*v,n[10]=(1-(u+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Si.set(n[0],n[1],n[2]).length();const o=Si.set(n[4],n[5],n[6]).length(),l=Si.set(n[8],n[9],n[10]).length();r<0&&(a=-a),c0.copy(this);const c=1/a,h=1/o,p=1/l;return c0.elements[0]*=c,c0.elements[1]*=c,c0.elements[2]*=c,c0.elements[4]*=h,c0.elements[5]*=h,c0.elements[6]*=h,c0.elements[8]*=p,c0.elements[9]*=p,c0.elements[10]*=p,e.setFromRotationMatrix(c0),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=m0,l=!1){const c=this.elements,h=2*r/(e-t),p=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===m0)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===En)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=m0,l=!1){const c=this.elements,h=2/(e-t),p=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n);let m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===m0)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===En)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Us.prototype.isMatrix4=!0;let Zt=Us;const Si=new k,c0=new Zt,Zd=new k(0,0,0),Jd=new k(1,1,1),Y0=new k,In=new k,Ye=new k,ko=new Zt,Bo=new Mi;class X0{constructor(t=0,e=0,i=0,n=X0.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],p=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ko.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ko,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bo.setFromEuler(this),this.setFromQuaternion(Bo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}X0.DEFAULT_ORDER="XYZ";class za{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Qd=0;const zo=new k,wi=new Mi,A0=new Zt,Nn=new k,sn=new k,jd=new k,tu=new Mi,Go=new k(1,0,0),Ho=new k(0,1,0),Vo=new k(0,0,1),Wo={type:"added"},eu={type:"removed"},bi={type:"childadded",child:null},Js={type:"childremoved",child:null};let Qs=!0,js=!0;class Xe extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new k,e=new X0,i=new Mi,n=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Zt},normalMatrix:{value:new It}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Qs,this.matrixWorldAutoUpdate=js,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(Go,t)}rotateY(t){return this.rotateOnAxis(Ho,t)}rotateZ(t){return this.rotateOnAxis(Vo,t)}translateOnAxis(t,e){return zo.copy(t).applyQuaternion(this.quaternion),this.position.add(zo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Go,t)}translateY(t){return this.translateOnAxis(Ho,t)}translateZ(t){return this.translateOnAxis(Vo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(A0.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nn.copy(t):Nn.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?A0.lookAt(sn,Nn,this.up):A0.lookAt(Nn,sn,this.up),this.quaternion.setFromRotationMatrix(A0),n&&(A0.extractRotation(n.matrixWorld),wi.setFromRotationMatrix(A0),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wo),bi.child=t,this.dispatchEvent(bi),bi.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(eu),Js.child=t,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),A0.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),A0.multiply(t.parent.matrixWorld)),t.applyMatrix4(A0),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wo),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return B0('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qs}static set DEFAULT_MATRIX_AUTO_UPDATE(t){B0('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qs=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return B0('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),js}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){B0('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),js=t}}Xe.DEFAULT_UP=new k(0,1,0);class s0 extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iu={type:"move"};class tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new s0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new s0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new s0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,i),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iu)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new s0;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},h0={h:0,s:0,l:0},oi={h:0,s:0,l:0};function er(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=Fa(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=er(a,r,t+1/3),this.g=er(a,r,t),this.b=er(a,r,t-1/3)}return qt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=mc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=H0(t.r),this.g=H0(t.g),this.b=H0(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return qt.workingToColorSpace(Oe.copy(this),t),Math.round(Ht(Oe.r*255,0,255))*65536+Math.round(Ht(Oe.g*255,0,255))*256+Math.round(Ht(Oe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Oe.copy(this),e);const i=Oe.r,n=Oe.g,r=Oe.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(n-r)/p+(n<r?6:0);break;case n:l=(r-i)/p+2;break;case r:l=(i-n)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ce){qt.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,i=Oe.g,n=Oe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(h0),this.setHSL(h0.h+t,h0.s+e,h0.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(h0),t.getHSL(oi),h0.s===0&&(h0.h=oi.h),oi.s===0&&(oi.h=h0.h);const i=Sn(h0.h,oi.h,e),n=Sn(h0.s,oi.s,e),r=Sn(h0.l,oi.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Ot;Ot.NAMES=mc;class nu extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new X0,this.environmentIntensity=1,this.environmentRotation=new X0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const d0=new k,R0=new k,ir=new k,C0=new k,Ei=new k,Ti=new k,Xo=new k,nr=new k,sr=new k,rr=new k,ar=new oe,or=new oe,lr=new oe;class j0{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),d0.subVectors(t,e),n.cross(d0);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){d0.subVectors(n,e),R0.subVectors(i,e),ir.subVectors(t,e);const a=d0.dot(d0),o=d0.dot(R0),l=d0.dot(ir),c=R0.dot(R0),h=R0.dot(ir),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;const u=1/p,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,C0)===null?!1:C0.x>=0&&C0.y>=0&&C0.x+C0.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,C0)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,C0.x),l.addScaledVector(a,C0.y),l.addScaledVector(o,C0.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ar.setScalar(0),or.setScalar(0),lr.setScalar(0),ar.fromBufferAttribute(t,e),or.fromBufferAttribute(t,i),lr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ar,r.x),a.addScaledVector(or,r.y),a.addScaledVector(lr,r.z),a}static isFrontFacing(t,e,i,n){return d0.subVectors(i,e),R0.subVectors(t,e),d0.cross(R0).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return d0.subVectors(this.c,this.b),R0.subVectors(this.a,this.b),d0.cross(R0).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return j0.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return j0.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return j0.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return j0.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return j0.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;Ei.subVectors(n,i),Ti.subVectors(r,i),nr.subVectors(t,i);const l=Ei.dot(nr),c=Ti.dot(nr);if(l<=0&&c<=0)return e.copy(i);sr.subVectors(t,n);const h=Ei.dot(sr),p=Ti.dot(sr);if(h>=0&&p<=h)return e.copy(n);const u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ei,a);rr.subVectors(t,r);const d=Ei.dot(rr),m=Ti.dot(rr);if(m>=0&&d<=m)return e.copy(r);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ti,o);const f=h*m-d*p;if(f<=0&&p-h>=0&&d-m>=0)return Xo.subVectors(r,n),o=(p-h)/(p-h+(d-m)),e.copy(n).addScaledVector(Xo,o);const g=1/(f+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Ei,a).addScaledVector(Ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ni{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(u0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(u0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=u0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,u0):u0.fromBufferAttribute(r,a),u0.applyMatrix4(t.matrixWorld),this.expandByPoint(u0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Un.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Un.copy(i.boundingBox)),Un.applyMatrix4(t.matrixWorld),this.union(Un)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,u0),u0.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rn),Fn.subVectors(this.max,rn),Ai.subVectors(t.a,rn),Ri.subVectors(t.b,rn),Ci.subVectors(t.c,rn),!cr(su,Ai,Ri,Ci,Fn)))return!1;$0.subVectors(Ri,Ai),K0.subVectors(Ci,Ri),li.subVectors(Ai,Ci);let e=[0,-$0.z,$0.y,0,-K0.z,K0.y,0,-li.z,li.y,$0.z,0,-$0.x,K0.z,0,-K0.x,li.z,0,-li.x,-$0.y,$0.x,0,-K0.y,K0.x,0,-li.y,li.x,0];return cr(e,Ai,Ri,Ci,Fn)?(On.crossVectors($0,K0),e=[On.x,On.y,On.z],cr(e,Ai,Ri,Ci,Fn)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,u0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(u0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(P0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),P0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),P0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),P0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),P0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),P0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),P0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),P0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(P0),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const P0=[new k,new k,new k,new k,new k,new k,new k,new k],u0=new k,Un=new ni,Ai=new k,Ri=new k,Ci=new k,$0=new k,K0=new k,li=new k,rn=new k,Fn=new k,On=new k,ci=new k,su=[1,0,0,0,1,0,0,0,1];function cr(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ci.fromArray(s,r);const o=n.x*Math.abs(ci.x)+n.y*Math.abs(ci.y)+n.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=i.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xe=new k,kn=new Dt;let ru=0;class Me extends xi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ru++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wd,this.updateRanges=[],this.gpuType=i0,this.version=0,this._normalizationScale=t!==void 0?Oa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXY(e,kn.x,kn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):pc(t,this.array)}}class gc extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class _c extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}}const au=new ni,an=new k,hr=new k;class Rn{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):au.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;an.subVectors(t,this.center);const e=an.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(an,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(an.copy(t.center).add(hr)),this.expandByPoint(an.copy(t.center).sub(hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ou=0;const t0=new Zt,dr=new Xe,Pi=new k,$e=new ni,on=new ni,_0=new k,Bn=new k,zn=new k;class ge extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bd(t)?_c:gc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new It().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return t0.makeRotationFromQuaternion(t),this.applyMatrix4(t0),this}rotateX(t){return t0.makeRotationX(t),this.applyMatrix4(t0),this}rotateY(t){return t0.makeRotationY(t),this.applyMatrix4(t0),this}rotateZ(t){return t0.makeRotationZ(t),this.applyMatrix4(t0),this}translate(t,e,i){return t0.makeTranslation(t,e,i),this.applyMatrix4(t0),this}scale(t,e,i){return t0.makeScale(t,e,i),this.applyMatrix4(t0),this}lookAt(t){return dr.lookAt(t),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,$e.min),zn.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Bn),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];on.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors($e.min,on.min),zn.addVectors($e.max,on.max),$e.expandByPoint(Bn),$e.expandByPoint(zn)):($e.expandByPoint(on.min),$e.expandByPoint(on.max))}$e.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)_0.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(_0));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_0.fromBufferAttribute(o,c),l&&(Pi.fromBufferAttribute(t,c),_0.add(Pi)),n=Math.max(n,i.distanceToSquared(_0))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Me(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new k,l[L]=new k;const h=new k,p=new k,u=new k,d=new Dt,m=new Dt,x=new Dt,f=new k,g=new k;function _(L,T,C){c[L]=c[T]=c[C]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,T),u.fromBufferAttribute(i,C),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),p.sub(h),u.sub(h),m.sub(d),x.sub(d);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(f.copy(p).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(D),g.copy(u).multiplyScalar(m.x).addScaledVector(p,-x.x).multiplyScalar(D),o[L].add(f),o[T].add(f),o[C].add(f),l[L].add(g),l[T].add(g),l[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,T=E.length;L<T;++L){const C=E[L],D=C.start,I=C.count;for(let O=D,V=Math.min(t.count,D+I);O<V;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new k,A=new k,w=new k,v=new k;function b(L){w.fromBufferAttribute(n,L),v.copy(w);const T=o[L];S.copy(T),S.sub(w.multiplyScalar(w.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),A.crossVectors(v,T);const D=A.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,D)}for(let L=0,T=i.count;L<T;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const n=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,p=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),p.subVectors(n,r),h.cross(p),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),p.subVectors(n,r),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_0.fromBufferAttribute(t,e),_0.normalize(),t.setXYZ(e,_0.x,_0.y,_0.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Me(u,h,p)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){const d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],p=r[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ur=new k,lu=new k,cu=new It;class J0{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ur.subVectors(i,e).cross(lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(ur),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||cu.getNormalMatrix(t),n=this.coplanarPoint(ur).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let hu=0;class Cn extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Mn,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Fs,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new J0().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const L0=new k,fr=new k,Gn=new k,Hn=new k;class vc{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,L0)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=L0.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(L0.copy(this.origin).addScaledVector(this.direction,e),L0.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){fr.copy(t).add(e).multiplyScalar(.5),Gn.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(fr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gn),o=Hn.dot(this.direction),l=-Hn.dot(Gn),c=Hn.lengthSq(),h=Math.abs(1-a*a);let p,u,d,m;if(h>0)if(p=a*l-o,u=a*o-l,m=r*h,p>=0)if(u>=-m)if(u<=m){const x=1/h;p*=x,u*=x,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-m?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c):u<=m?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(fr).addScaledVector(Gn,u),d}intersectSphere(t,e){if(t.radius<0)return null;L0.subVectors(t.center,this.origin);const i=L0.dot(this.direction),n=L0.dot(L0)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,L0)!==null}intersectTriangle(t,e,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,f=e.z-a.z,g=i.x-a.x,_=i.y-a.y,E=i.z-a.z,S=Math.abs(l),A=Math.abs(c),w=Math.abs(h);let v,b,L,T,C,D,I,O,V,Y,G,J;if(S>=A&&S>=w?(L=l,D=p,V=m,J=g,l>=0?(v=c,b=h,T=u,C=d,I=x,O=f,Y=_,G=E):(v=h,b=c,T=d,C=u,I=f,O=x,Y=E,G=_)):A>=w?(L=c,D=u,V=x,J=_,c>=0?(v=h,b=l,T=d,C=p,I=f,O=m,Y=E,G=g):(v=l,b=h,T=p,C=d,I=m,O=f,Y=g,G=E)):(L=h,D=d,V=f,J=E,h>=0?(v=l,b=c,T=p,C=u,I=m,O=x,Y=g,G=_):(v=c,b=l,T=u,C=p,I=x,O=m,Y=_,G=g)),L===0)return null;const X=v/L,j=b/L,ft=1/L,vt=T-X*D,Vt=C-j*D,Z=I-X*V,mt=O-j*V,Mt=Y-X*J,At=G-j*J,gt=Mt*mt-At*Z,Ft=vt*At-Vt*Mt,_e=Z*Vt-mt*vt;if(n){if(gt<0||Ft<0||_e<0)return null}else if((gt<0||Ft<0||_e<0)&&(gt>0||Ft>0||_e>0))return null;const Rt=gt+Ft+_e;if(Rt===0)return null;const Qt=ft*(gt*D+Ft*V+_e*J);return(Rt>0?Qt<0:Qt>0)?null:this.at(Qt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ga extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X0,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qo=new Zt,hi=new vc,Vn=new Rn,Yo=new k,Wn=new k,Xn=new k,qn=new k,$o=new k,Ko=new k,Zo=new k,Yn=new Dt,$n=new Dt,Kn=new Dt,pr=new oe,Zn=new oe,Jo=new k,Jn=new k;class ye extends Xe{constructor(t=new ge,e=new Ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){Zn.setScalar(0);for(let c=0,h=a.length;c<h;c++){const p=l[c];p!==0&&(pr.fromBufferAttribute(a[c],e),o?Zn.addScaledVector(pr,p):Zn.addScaledVector(pr.sub(i),p))}i.add(Zn)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vn.copy(i.boundingSphere),Vn.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(Vn.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Vn,Yo)===null||hi.origin.distanceToSquared(Yo)>(t.far-t.near)**2))&&(qo.copy(r).invert(),hi.copy(t.ray).applyMatrix4(qo),!(i.boundingBox!==null&&hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const f=u[m],g=a[f.materialIndex],_=Math.max(f.start,d.start),E=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));for(let S=_,A=E;S<A;S+=3){const w=o.getX(S),v=o.getX(S+1),b=o.getX(S+2);n=Qn(this,g,t,i,c,h,p,w,v,b),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let f=m,g=x;f<g;f+=3){const _=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);n=Qn(this,a,t,i,c,h,p,_,E,S),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const f=u[m],g=a[f.materialIndex],_=Math.max(f.start,d.start),E=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let S=_,A=E;S<A;S+=3){const w=S,v=S+1,b=S+2;n=Qn(this,g,t,i,c,h,p,w,v,b),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let f=m,g=x;f<g;f+=3){const _=f,E=f+1,S=f+2;n=Qn(this,a,t,i,c,h,p,_,E,S),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}}}function du(s,t,e,i,n,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===pi,o),l===null)return null;Jn.copy(o),Jn.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Jn);return c<e.near||c>e.far?null:{distance:c,point:Jn.clone(),object:s}}function Qn(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Wn),s.getVertexAttribute("position",l,Xn),s.getVertexAttribute("position",c,qn);const h=du(s,t,e,i,Wn,Xn,qn,Jo);if(h){const p=new k;j0.getBarycoord(Jo,Wn,Xn,qn,p),n&&(s.getVertexAttribute("uv",o,Yn),s.getVertexAttribute("uv",l,$n),s.getVertexAttribute("uv",c,Kn),h.uv=new Dt().addScaledVector(Yn,p.x).addScaledVector($n,p.y).addScaledVector(Kn,p.z)),r&&(s.getVertexAttribute("uv1",o,Yn),s.getVertexAttribute("uv1",l,$n),s.getVertexAttribute("uv1",c,Kn),h.uv1=new Dt().addScaledVector(Yn,p.x).addScaledVector($n,p.y).addScaledVector(Kn,p.z)),a&&(s.getVertexAttribute("normal",o,$o),s.getVertexAttribute("normal",l,Ko),s.getVertexAttribute("normal",c,Zo),h.normal=new k().addScaledVector($o,p.x).addScaledVector(Ko,p.y).addScaledVector(Zo,p.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};j0.getNormal(Wn,Xn,qn,u.normal),h.face=u,h.barycoord=p}return h}class Os extends Ee{constructor(t=null,e=1,i=1,n,r,a,o,l,c=me,h=me,p,u){super(null,a,o,l,c,h,n,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class b0 extends Me{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Li=new Zt,Qo=new Zt,jn=[],jo=new ni,uu=new Zt,ln=new ye,cn=new Rn;class Cs extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new b0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,uu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Li),jo.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(jo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Li),cn.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(cn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ln.geometry=this.geometry,ln.material=this.material,ln.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cn.copy(this.boundingSphere),cn.applyMatrix4(i),t.ray.intersectsSphere(cn)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Li),Qo.multiplyMatrices(i,Li),ln.matrixWorld=Qo,ln.raycast(t,jn);for(let a=0,o=jn.length;a<o;a++){const l=jn[a];l.instanceId=r,l.object=this,e.push(l)}jn.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new b0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(n*this.count),n,this.count,Da,i0));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const di=new Rn,fu=new Dt(.5,.5),ts=new k;class An{constructor(t=new J0,e=new J0,i=new J0,n=new J0,r=new J0,a=new J0){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=m0,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],u=r[6],d=r[7],m=r[8],x=r[9],f=r[10],g=r[11],_=r[12],E=r[13],S=r[14],A=r[15];if(n[0].setComponents(c-a,d-h,g-m,A-_).normalize(),n[1].setComponents(c+a,d+h,g+m,A+_).normalize(),n[2].setComponents(c+o,d+p,g+x,A+E).normalize(),n[3].setComponents(c-o,d-p,g-x,A-E).normalize(),i)n[4].setComponents(l,u,f,S).normalize(),n[5].setComponents(c-l,d-u,g-f,A-S).normalize();else if(n[4].setComponents(c-l,d-u,g-f,A-S).normalize(),e===m0)n[5].setComponents(c+l,d+u,g+f,A+S).normalize();else if(e===En)n[5].setComponents(l,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);const e=fu.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ts.x=n.normal.x>0?t.max.x:t.min.x,ts.y=n.normal.y>0?t.max.y:t.min.y,ts.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ts)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tl=new Zt;class Ha{constructor(){this.coordinateSystem=m0,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new An),i[n].setFromProjectionMatrix(tl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new An),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Ha().copy(this)}}class xc extends Ee{constructor(t=[],e=ii,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zi extends Ee{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yi extends Ee{constructor(t,e,i=E0,n,r,a,o=me,l=me,c,h=W0,p=1){if(h!==W0&&h!==U0)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:p};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Mc extends Yi{constructor(t,e=E0,i=ii,n,r,a=me,o=me,l,c=W0){const h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class yc extends Ee{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ji extends ge{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],p=[];let u=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(p,2));function m(x,f,g,_,E,S,A,w,v,b,L){const T=S/v,C=A/b,D=S/2,I=A/2,O=w/2,V=v+1,Y=b+1;let G=0,J=0;const X=new k;for(let j=0;j<Y;j++){const ft=j*C-I;for(let vt=0;vt<V;vt++){const Vt=vt*T-D;X[x]=Vt*_,X[f]=ft*E,X[g]=O,c.push(X.x,X.y,X.z),X[x]=0,X[f]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),p.push(vt/v),p.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let ft=0;ft<v;ft++){const vt=u+ft+V*j,Vt=u+ft+V*(j+1),Z=u+(ft+1)+V*(j+1),mt=u+(ft+1)+V*j;l.push(vt,Vt,mt),l.push(Vt,Z,mt),J+=6}o.addGroup(d,J,L),d+=J,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Va extends ge{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],p=[],u=[],d=[];let m=0;const x=[],f=i/2;let g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function _(){const S=new k,A=new k;let w=0;const v=(e-t)/i;for(let b=0;b<=r;b++){const L=[],T=b/r,C=T*(e-t)+t;for(let D=0;D<=n;D++){const I=D/n,O=I*l+o,V=Math.sin(O),Y=Math.cos(O);A.x=C*V,A.y=-T*i+f,A.z=C*Y,p.push(A.x,A.y,A.z),S.set(V,v,Y).normalize(),u.push(S.x,S.y,S.z),d.push(I,1-T),L.push(m++)}x.push(L)}for(let b=0;b<n;b++)for(let L=0;L<r;L++){const T=x[L][b],C=x[L+1][b],D=x[L+1][b+1],I=x[L][b+1];(t>0||L!==0)&&(h.push(T,C,I),w+=3),(e>0||L!==r-1)&&(h.push(C,D,I),w+=3)}c.addGroup(g,w,0),g+=w}function E(S){const A=m,w=new Dt,v=new k;let b=0;const L=S===!0?t:e,T=S===!0?1:-1;for(let D=1;D<=n;D++)p.push(0,f*T,0),u.push(0,T,0),d.push(.5,.5),m++;const C=m;for(let D=0;D<=n;D++){const O=D/n*l+o,V=Math.cos(O),Y=Math.sin(O);v.x=L*Y,v.y=f*T,v.z=L*V,p.push(v.x,v.y,v.z),u.push(0,T,0),w.x=V*.5+.5,w.y=Y*.5*T+.5,d.push(w.x,w.y),m++}for(let D=0;D<n;D++){const I=A+D,O=C+D;S===!0?h.push(O,O+1,I):h.push(O+1,O,I),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wa extends ge{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new k,S=new k,A=new k;for(let w=0;w<e.length;w+=3)d(e[w+0],E),d(e[w+1],S),d(e[w+2],A),l(E,S,A,_)}function l(_,E,S,A){const w=A+1,v=[];for(let b=0;b<=w;b++){v[b]=[];const L=_.clone().lerp(S,b/w),T=E.clone().lerp(S,b/w),C=w-b;for(let D=0;D<=C;D++)D===0&&b===w?v[b][D]=L:v[b][D]=L.clone().lerp(T,D/C)}for(let b=0;b<w;b++)for(let L=0;L<2*(w-b)-1;L++){const T=Math.floor(L/2);L%2===0?(u(v[b][T+1]),u(v[b+1][T]),u(v[b][T])):(u(v[b][T+1]),u(v[b+1][T+1]),u(v[b+1][T]))}}function c(_){const E=new k;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(_),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function h(){const _=new k;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const S=f(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(S,1-A)}m(),p()}function p(){for(let _=0;_<a.length;_+=6){const E=a[_+0],S=a[_+2],A=a[_+4],w=Math.max(E,S,A),v=Math.min(E,S,A);w>.9&&v<.1&&(E<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,E){const S=_*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function m(){const _=new k,E=new k,S=new k,A=new k,w=new Dt,v=new Dt,b=new Dt;for(let L=0,T=0;L<r.length;L+=9,T+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),w.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),A.copy(_).add(E).add(S).divideScalar(3);const C=f(A);x(w,T+0,_,C),x(v,T+2,E,C),x(b,T+4,S,C)}}function x(_,E,S,A){A<0&&_.x===1&&(a[E]=_.x-1),S.x===0&&S.z===0&&(a[E]=A/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.vertices,t.indices,t.radius,t.detail)}}class Xa extends Wa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xa(t.radius,t.detail)}}class qa extends ge{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ht(n,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,p=new k,u=new Dt,d=new k,m=new k,x=new k;let f=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:f=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-f,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-f,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){const E=i+_*h*n,S=Math.sin(E),A=Math.cos(E);for(let w=0;w<=t.length-1;w++){p.x=t[w].x*S,p.y=t[w].y,p.z=t[w].x*A,a.push(p.x,p.y,p.z),u.x=_/e,u.y=w/(t.length-1),o.push(u.x,u.y);const v=l[3*w+0]*S,b=l[3*w+1],L=l[3*w+0]*A;c.push(v,b,L)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){const S=E+_*t.length,A=S,w=S+t.length,v=S+t.length+1,b=S+1;r.push(A,w,b),r.push(v,b,w)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.points,t.segments,t.phiStart,t.phiLength)}}class r0 extends ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,p=t/o,u=e/l,d=[],m=[],x=[],f=[];for(let g=0;g<h;g++){const _=g*u-a;for(let E=0;E<c;E++){const S=E*p-r;m.push(S,-_,0),x.push(0,0,1),f.push(E/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const E=_+c*g,S=_+c*(g+1),A=_+1+c*(g+1),w=_+1+c*g;d.push(E,S,w),d.push(S,A,w)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r0(t.width,t.height,t.widthSegments,t.heightSegments)}}function $i(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(el(n))n.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(el(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ze(s){const t={};for(let e=0;e<s.length;e++){const i=$i(s[e]);for(const n in i)t[n]=i[n]}return t}function el(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function pu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const mu={clone:$i,merge:ze};var gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ot().setHex(n.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new It().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Zt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class vu extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ks extends Cn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new X0,this.combine=Aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ya extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xu extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wc extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Mu extends wc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const mr=new Zt,il=new k,nl=new k;class yu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ke,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new An,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;il.setFromMatrixPosition(t.matrixWorld),e.position.copy(il),nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){mr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mr,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===En||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(mr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const es=new k,is=new Mi,v0=new k;class bc extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=m0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(es,is,v0),v0.x===1&&v0.y===1&&v0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,is,v0.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(es,is,v0),v0.x===1&&v0.y===1&&v0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(es,is,v0.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const Z0=new k,sl=new Dt,rl=new Dt;class f0 extends bc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tn*2*Math.atan(Math.tan(yn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Z0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Z0.x,Z0.y).multiplyScalar(-t/Z0.z),Z0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Z0.x,Z0.y).multiplyScalar(-t/Z0.z)}getViewSize(t,e){return this.getViewBounds(t,sl,rl),e.subVectors(rl,sl)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yn*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ec extends bc{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Su extends yu{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wu extends wc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class vi extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Di=-90,Ii=1;class $a extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new f0(Di,Ii,t,e);n.layers=this.layers,this.add(n);const r=new f0(Di,Ii,t,e);r.layers=this.layers,this.add(r);const a=new f0(Di,Ii,t,e);a.layers=this.layers,this.add(a);const o=new f0(Di,Ii,t,e);o.layers=this.layers,this.add(o);const l=new f0(Di,Ii,t,e);l.layers=this.layers,this.add(l);const c=new f0(Di,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===m0)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===En)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class bu extends f0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const al=new Zt;class Eu{constructor(t,e,i=0,n=1/0){this.ray=new vc(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return al.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(al),this}intersectObject(t,e=!0,i=[]){return _a(t,this,i,e),i.sort(ol),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)_a(t[n],this,i,e);return i.sort(ol),i}}function ol(s,t){return s.distance-t.distance}function _a(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)_a(r[a],t,e,!0)}}function ll(s,t,e,i){const n=Tu(i);switch(e){case oc:return s*t;case Da:return s*t/n.components*n.byteLength;case Ia:return s*t/n.components*n.byteLength;case _i:return s*t*2/n.components*n.byteLength;case Na:return s*t*2/n.components*n.byteLength;case lc:return s*t*3/n.components*n.byteLength;case S0:return s*t*4/n.components*n.byteLength;case Ua:return s*t*4/n.components*n.byteLength;case us:case fs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ps:case ms:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gr:case Vr:return Math.max(s,16)*Math.max(t,8)/4;case zr:case Hr:return Math.max(s,8)*Math.max(t,8)/2;case Wr:case Xr:case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case ws:case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case jr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ta:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case na:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ra:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case aa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case la:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ha:case da:case ua:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fa:case pa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bs:case ma:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tu(s){switch(s){case Ke:case nc:return{byteLength:1,components:1};case bn:case sc:case T0:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case E0:case Ca:case i0:return{byteLength:4,components:1};case rc:case ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tc(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Au(s){const t=new WeakMap;function e(l,c){const h=l.array,p=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,p),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){const p=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,p);else{u.sort(n);let d=0;for(let m=1;m<u.length;m++){const x=u[d],f=u[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++d,u[d]=f)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){const f=u[m];s.bufferSubData(h,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cu=`#ifdef USE_ALPHAHASH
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
#endif`,Pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fu=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ku=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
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
#endif`,Hu=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,Qu=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mf=`#ifdef USE_ANISOTROPY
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Tf=`uniform sampler2D dfgLUT;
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
}`,Af=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f2=`float getShadowMask() {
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
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,v2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L2=`uniform float backgroundBlurriness;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N2=`#include <common>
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
}`,U2=`#if DEPTH_PACKING == 3200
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
}`,F2=`#define DISTANCE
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
}`,O2=`#define DISTANCE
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`uniform float scale;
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
}`,G2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,V2=`uniform vec3 diffuse;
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
}`,W2=`#define LAMBERT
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
}`,X2=`#define LAMBERT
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
}`,q2=`#define MATCAP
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
}`,Y2=`#define MATCAP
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
}`,$2=`#define NORMAL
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
}`,K2=`#define NORMAL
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
}`,Z2=`#define PHONG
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
}`,J2=`#define PHONG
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
}`,Q2=`#define STANDARD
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
}`,j2=`#define STANDARD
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
}`,t1=`#define TOON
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
}`,e1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,a1=`uniform float rotation;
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
}`,o1=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Ru,alphahash_pars_fragment:Cu,alphamap_fragment:Pu,alphamap_pars_fragment:Lu,alphatest_fragment:Du,alphatest_pars_fragment:Iu,aomap_fragment:Nu,aomap_pars_fragment:Uu,batching_pars_vertex:Fu,batching_vertex:Ou,begin_vertex:ku,beginnormal_vertex:Bu,bsdfs:zu,iridescence_fragment:Gu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Wu,clipping_planes_pars_vertex:Xu,clipping_planes_vertex:qu,color_fragment:Yu,color_pars_fragment:$u,color_pars_vertex:Ku,color_vertex:Zu,common:Ju,defaultnormal_vertex:Qu,displacementmap_pars_vertex:ju,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:Mf,envmap_vertex:hf,fog_vertex:df,fog_pars_vertex:uf,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:vf,lights_pars_begin:xf,lights_toon_fragment:yf,lights_toon_pars_fragment:Sf,lights_phong_fragment:wf,lights_phong_pars_fragment:bf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Rf,lights_fragment_end:Cf,lightprobes_pars_fragment:Pf,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Nf,map_fragment:Uf,map_pars_fragment:Ff,map_particle_fragment:Of,map_particle_pars_fragment:kf,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:zf,morphinstance_vertex:Gf,morphcolor_vertex:Hf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Xf,normal_fragment_begin:qf,normal_fragment_maps:Yf,normal_pars_fragment:$f,normal_pars_vertex:Kf,normal_vertex:Zf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:i2,packing:n2,premultiplied_alpha_fragment:s2,project_vertex:r2,dithering_fragment:a2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:h2,shadowmap_pars_vertex:d2,shadowmap_vertex:u2,shadowmask_pars_fragment:f2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:_2,specularmap_fragment:v2,specularmap_pars_fragment:x2,tonemapping_fragment:M2,tonemapping_pars_fragment:y2,transmission_fragment:S2,transmission_pars_fragment:w2,uv_pars_fragment:b2,uv_pars_vertex:E2,uv_vertex:T2,worldpos_vertex:A2,background_vert:R2,background_frag:C2,backgroundCube_vert:P2,backgroundCube_frag:L2,cube_vert:D2,cube_frag:I2,depth_vert:N2,depth_frag:U2,distance_vert:F2,distance_frag:O2,equirect_vert:k2,equirect_frag:B2,linedashed_vert:z2,linedashed_frag:G2,meshbasic_vert:H2,meshbasic_frag:V2,meshlambert_vert:W2,meshlambert_frag:X2,meshmatcap_vert:q2,meshmatcap_frag:Y2,meshnormal_vert:$2,meshnormal_frag:K2,meshphong_vert:Z2,meshphong_frag:J2,meshphysical_vert:Q2,meshphysical_frag:j2,meshtoon_vert:t1,meshtoon_frag:e1,points_vert:i1,points_frag:n1,shadow_vert:s1,shadow_frag:r1,sprite_vert:a1,sprite_frag:o1};class Ka extends w0{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new xc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ji(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:Wi});r.uniforms.tEquirect.value=e;const a=new ye(n,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Ie),new $a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}class Ac{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $a(1,10,null),this._boxMesh=new ye(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ii||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cl(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ps(s,t,e){return new Ka(s,{minFilter:gi,generateMipmaps:t,type:T0,colorSpace:Es,depthBuffer:e})}function Qi(s,t,e){return new We({name:s,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Ve,blending:Wi,depthTest:!1,depthWrite:!1})}function cl(s){return Qi(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hl(s){return Qi(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const l1=256,dl=256,c1=512;class h1{constructor(t){this._cubeMapGenerator=new Ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Rs(6/r),16),l1),o=Math.min(2*a,dl),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ps(a,!1,!1),i.texture.minFilter=Ie);const p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=d1());const u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===ii||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rs(n),dl),c1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ps(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function d1(){return Qi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const pt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},y0={basic:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ze([pt.points,pt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ze([pt.common,pt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ze([pt.sprite,pt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:ze([pt.common,pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:ze([pt.lights,pt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};y0.physical={uniforms:ze([y0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const ns={r:0,b:0,g:0},u1=new Zt,Rc=new It;Rc.set(-1,0,0,0,1,0,0,0,1);function f1(s,t,e,i,n,r){const a=new Ot(0);let o=n===!0?0:1,l,c,h=null,p=0,u=null,d=new WeakMap,m=null;function x(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){const v=w.mapping;(v===ii||v===mi||v===hs||v===ds)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(A):w=t.get(w)}return w}function f(A){const w=A.background;let v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));const b=A.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==b){const L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new h1(s)),v.renderTarget=m.fromTexture(w,b,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(A){let w=!1;const v=x(A);v===null?E(a,o):v&&v.isColor&&(E(v,1),w=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(A,w){const v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new ye(new Ji(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:$i(y0.backgroundCube.uniforms),vertexShader:y0.backgroundCube.vertexShader,fragmentShader:y0.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rc),c.material.toneMapped=qt.getTransfer(v.colorSpace)!==jt,(h!==v||p!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,p=v.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new r0(2,2),new We({name:"BackgroundMaterial",uniforms:$i(y0.background.uniforms),vertexShader:y0.background.vertexShader,fragmentShader:y0.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qt.getTransfer(v.colorSpace)!==jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||p!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,p=v.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,w){A.getRGB(ns,Sc(s)),e.buffers.color.setClear(ns.r,ns.g,ns.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:g,addToRenderList:_,dispose:S}}function p1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let r=n,a=!1;function o(C,D,I,O,V){let Y=!1;const G=p(C,O,I,D);r!==G&&(r=G,c(r.object)),Y=d(C,O,I,V),Y&&m(C,O,I,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(C,D,I,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function p(C,D,I,O){const V=O.wireframe===!0;let Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);const G=C.isInstancedMesh===!0?C.id:0;let J=Y[G];J===void 0&&(J={},Y[G]=J);let X=J[I.id];X===void 0&&(X={},J[I.id]=X);let j=X[V];return j===void 0&&(j=u(l()),X[V]=j),j}function u(C){const D=[],I=[],O=[];for(let V=0;V<e;V++)D[V]=0,I[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:C,attributes:{},index:null}}function d(C,D,I,O){const V=r.attributes,Y=D.attributes;let G=0;const J=I.getAttributes();for(const X in J)if(J[X].location>=0){const ft=V[X];let vt=Y[X];if(vt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function m(C,D,I,O){const V={},Y=D.attributes;let G=0;const J=I.getAttributes();for(const X in J)if(J[X].location>=0){let ft=Y[X];ft===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor));const vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),V[X]=vt,G++}r.attributes=V,r.attributesNum=G,r.index=O}function x(){const C=r.newAttributes;for(let D=0,I=C.length;D<I;D++)C[D]=0}function f(C){g(C,0)}function g(C,D){const I=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;I[C]=1,O[C]===0&&(s.enableVertexAttribArray(C),O[C]=1),V[C]!==D&&(s.vertexAttribDivisor(C,D),V[C]=D)}function _(){const C=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==C[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function E(C,D,I,O,V,Y,G){G===!0?s.vertexAttribIPointer(C,D,I,V,Y):s.vertexAttribPointer(C,D,I,O,V,Y)}function S(C,D,I,O){x();const V=O.attributes,Y=I.getAttributes(),G=D.defaultAttributeValues;for(const J in Y){const X=Y[J];if(X.location>=0){let j=V[J];if(j===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){const ft=j.normalized,vt=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;const Z=Vt.buffer,mt=Vt.type,Mt=Vt.bytesPerElement,At=mt===s.INT||mt===s.UNSIGNED_INT||j.gpuType===Ca;if(j.isInterleavedBufferAttribute){const gt=j.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,_e=j.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)g(X.location+Rt,gt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)f(X.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Rt=0;Rt<X.locationSize;Rt++)E(X.location+Rt,vt/X.locationSize,mt,ft,Ft*Mt,(_e+vt/X.locationSize*Rt)*Mt,At)}else{if(j.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt,j.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<X.locationSize;gt++)f(X.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let gt=0;gt<X.locationSize;gt++)E(X.location+gt,vt/X.locationSize,mt,ft,vt*Mt,vt/X.locationSize*gt*Mt,At)}}else if(G!==void 0){const ft=G[J];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(X.location,ft);break;case 3:s.vertexAttrib3fv(X.location,ft);break;case 4:s.vertexAttrib4fv(X.location,ft);break;default:s.vertexAttrib1fv(X.location,ft)}}}}_()}function A(){L();for(const C in i){const D=i[C];for(const I in D){const O=D[I];for(const V in O){const Y=O[V];for(const G in Y)h(Y[G].object),delete Y[G];delete O[V]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const I in D){const O=D[I];for(const V in O){const Y=O[V];for(const G in Y)h(Y[G].object),delete Y[G];delete O[V]}}delete i[C.id]}function v(C){for(const D in i){const I=i[D];for(const O in I){const V=I[O];if(V[C.id]===void 0)continue;const Y=V[C.id];for(const G in Y)h(Y[G].object),delete Y[G];delete V[C.id]}}}function b(C){for(const D in i){const I=i[D],O=C.isInstancedMesh===!0?C.id:0,V=I[O];if(V!==void 0){for(const Y in V){const G=V[Y];for(const J in G)h(G[J].object),delete G[J];delete V[Y]}delete I[O],Object.keys(I).length===0&&delete i[D]}}}function L(){T(),a=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function m1(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==S0&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const b=v===T0&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ke&&v!==i0&&!b&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:w}}function _1(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new J0,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const d=p.length!==0||u||i!==0||n;return n=u,i=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=h(p,u,0)},this.setState=function(p,u,d){const m=p.clippingPlanes,x=p.clipIntersection,f=p.clipShadows,g=s.get(p);if(!n||m===null||m.length===0||r&&!f)r?h(null):c();else{const _=r?0:i,E=_*4;let S=g.clippingState||null;l.value=S,S=h(m,u,E,d);for(let A=0;A!==E;++A)S[A]=e[A];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,u,d,m){const x=p!==null?p.length:0;let f=null;if(x!==0){if(f=l.value,m!==!0||f===null){const g=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let E=0,S=d;E!==x;++E,S+=4)a.copy(p[E]).applyMatrix4(_,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}const ul=256,v1=3,x1=20,Cc=256,Pc=16,M1=3,y1=new k,S1=new Ot;class Ls{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=y1}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(S1));const f=new $a(i,n,h);return f.position.copy(o),f.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ul,Rs(t))}_fromTexture(t,e){t.mapping===ii||t.mapping===mi?this._setSize(t.image.length===0?ul:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ps(t,!1,!1),i=Math.log2(t)-v1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ps(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w1(),this._integrationMaterial=b1());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pc);for(let a=0;a<=i;a++){const o=Ls.lodToRoughness(a,i);if(a>i-M1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Cc*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E1());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}}function w1(){return Qi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cc}u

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
	`)}function b1(){return Qi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pc}},`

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
	`)}function E1(){return Qi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x1}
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
	`)}function T1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===hs||d===ds)if(t.has(u)){const m=t.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const x=new Ka(m.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,m=d===hs||d===ds,x=d===ii||d===mi;if(m||x){let f=e.get(u);const g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ls(s)),f=m?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{const _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Ls(s)),f=m?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,d){return d===hs?u.mapping=ii:d===ds&&(u.mapping=mi),u}function l(u){let d=0;const m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function c(u){const d=u.target;d.removeEventListener("dispose",c);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:p}}function A1(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&B0("WebGLRenderer: "+i+" extension not supported."),n}}}function R1(s,t,e,i){const n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);const x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){const x=m.attributes;for(const f in x)t.update(x[f],s.ARRAY_BUFFER)}function p(m){const x=m.index,f=m.attributes.position;let g=0;if(f===void 0)return;const _=x!==null?x.count:f.count-1,E=f.count>=65535?_c:gc,S=new E(Math.ceil(_/3)*6,1),A=S.array;if(x!==null){const v=x.array;g=x.version;for(let b=0,L=0;b<_;b+=3){const T=v[b+0],C=v[b+1],D=v[b+2];A[L++]=T,A[L++]=C,A[L++]=C,A[L++]=D,A[L++]=D,A[L++]=T}}else{g=f.version;for(let v=0,b=0;v<_;v+=3){const L=v+0,T=v+1,C=v+2;A[b++]=L,A[b++]=T,A[b++]=T,A[b++]=C,A[b++]=C,A[b++]=L}}S.version=g;const w=r.get(m);w&&t.remove(w),r.set(m,S)}function u(m){const x=r.get(m);if(x){const f=m.index;f!==null&&x.version<f.version&&p(m)}else p(m);return r.get(m)}function d(){for(const m in n){const x=n[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function C1(s,t,e){let i;function n(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){s.drawElements(i,u,r,p*a),e.update(u,i,1)}function c(p,u,d){d!==0&&(s.drawElementsInstanced(i,u,r,p*a,d),e.update(u,i,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,d);let x=0;for(let f=0;f<d;f++)x+=u[f];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function P1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function L1(s,t,e){const i=new WeakMap,n=new oe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==p){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*A*4*p),v=new Ba(w,S,A,p);v.type=i0,v.needsUpdate=!0;const b=E*4;for(let T=0;T<p;T++){const C=f[T],D=g[T],I=_[T],O=S*A*4*T;for(let V=0;V<C.count;V++){const Y=V*b;d===!0&&(n.fromBufferAttribute(C,V),w[O+Y+0]=n.x,w[O+Y+1]=n.y,w[O+Y+2]=n.z,w[O+Y+3]=0),m===!0&&(n.fromBufferAttribute(D,V),w[O+Y+4]=n.x,w[O+Y+5]=n.y,w[O+Y+6]=n.z,w[O+Y+7]=0),x===!0&&(n.fromBufferAttribute(I,V),w[O+Y+8]=n.x,w[O+Y+9]=n.y,w[O+Y+10]=n.z,w[O+Y+11]=I.itemSize===4?n.w:1)}}u={count:p,texture:v,size:new Dt(S,A)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function D1(s,t,e,i,n){let r=new WeakMap;function a(c){const h=n.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const I1={[Zl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[Ra]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function N1(s,t,e,i,n,r){const a=new w0(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ge;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));const p=new vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ye(h,p),d=new Ec(-1,1,1,-1,0,1);let m=null,x=null,f=!1,g,_=null,E=[],S=!1,A=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let b=0;b<E.length;b++){const L=E[b];L.setSize&&L.setSize(w,v)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;const v=a.width,b=a.height;E.length>0&&o===null&&(o=new w0(v,b,{type:T0,depthBuffer:!1,stencilBuffer:!1}),l=new w0(v,b,{type:T0,depthBuffer:!1,stencilBuffer:!1}));const L=n===!0&&E.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Yi(v,b),r===!0&&(c.format=U0,c.type=qi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<E.length;T++){const C=E[T];C.setSize&&C.setSize(v,b),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,v){if(f||w.toneMapping===G0&&E.length===0)return!1;if(_=v,v!==null){const b=v.width,L=v.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return S===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=G0,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,f=!0;const v=performance.now(),b=(v-A)/1e3;A=v;let L=a,T=o;for(let C=0;C<E.length;C++){const D=E[C];D.enabled!==!1&&(D.render(w,T,L,b),D.needsSwap!==!1&&(L=T,T=T===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,p.defines={},qt.getTransfer(m)===jt&&(p.defines.SRGB_TRANSFER="");const C=I1[x];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(_),w.render(u,d),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const Lc=new Ee,Dc=new Yi(1,1),Ic=new Mc(1),Nc=new Ba,Uc=new Kd,Fc=new xc,fl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),_l=new Float32Array(4);function ji(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=fl[n];if(r===void 0&&(r=new Float32Array(n),fl[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Bs(s,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function U1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function O1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function k1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function B1(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;_l.set(i),s.uniformMatrix2fv(this.addr,!1,_l),Ae(e,i)}}function z1(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;gl.set(i),s.uniformMatrix3fv(this.addr,!1,gl),Ae(e,i)}}function G1(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;ml.set(i),s.uniformMatrix4fv(this.addr,!1,ml),Ae(e,i)}}function H1(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function V1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function W1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function X1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function q1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Y1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function $1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function K1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function zs(s){return s.version===0&&(s.compareFunction=dc,s.needsUpdate=!0),s}function Z1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=zs(Dc):r=Lc,e.setTexture2D(t||r,n)}function J1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Uc,n)}function Q1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zs(Ic):r=Fc,e.setTextureCube(t||r,n)}function j1(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Nc,n)}function t5(s){switch(s){case 5126:return U1;case 35664:return F1;case 35665:return O1;case 35666:return k1;case 35674:return B1;case 35675:return z1;case 35676:return G1;case 5124:case 35670:return H1;case 35667:case 35671:return V1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return q1;case 36294:return Y1;case 36295:return $1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return j1}}function e5(s,t){s.uniform1fv(this.addr,t)}function i5(s,t){const e=ji(t,this.size,2);s.uniform2fv(this.addr,e)}function n5(s,t){const e=ji(t,this.size,3);s.uniform3fv(this.addr,e)}function s5(s,t){const e=ji(t,this.size,4);s.uniform4fv(this.addr,e)}function r5(s,t){const e=ji(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function a5(s,t){const e=ji(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function o5(s,t){const e=ji(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function l5(s,t){s.uniform1iv(this.addr,t)}function c5(s,t){s.uniform2iv(this.addr,t)}function h5(s,t){s.uniform3iv(this.addr,t)}function d5(s,t){s.uniform4iv(this.addr,t)}function u5(s,t){s.uniform1uiv(this.addr,t)}function f5(s,t){s.uniform2uiv(this.addr,t)}function p5(s,t){s.uniform3uiv(this.addr,t)}function m5(s,t){s.uniform4uiv(this.addr,t)}function g5(s,t,e){const i=this.cache,n=t.length,r=Bs(e,n);Te(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zs(Dc):a=Lc;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function _5(s,t,e){const i=this.cache,n=t.length,r=Bs(e,n);Te(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Uc,r[a])}function v5(s,t,e){const i=this.cache,n=t.length,r=Bs(e,n);Te(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=zs(Ic):a=Fc;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function x5(s,t,e){const i=this.cache,n=t.length,r=Bs(e,n);Te(i,r)||(s.uniform1iv(this.addr,r),Ae(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Nc,r[a])}function M5(s){switch(s){case 5126:return e5;case 35664:return i5;case 35665:return n5;case 35666:return s5;case 35674:return r5;case 35675:return a5;case 35676:return o5;case 5124:case 35670:return l5;case 35667:case 35671:return c5;case 35668:case 35672:return h5;case 35669:case 35673:return d5;case 5125:return u5;case 36294:return f5;case 36295:return p5;case 36296:return m5;case 35678:case 36198:case 36298:case 36306:case 35682:return g5;case 35679:case 36299:case 36307:return _5;case 35680:case 36300:case 36308:case 36293:return v5;case 36289:case 36303:case 36311:case 36292:return x5}}class y5{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=t5(e.type)}}class S5{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M5(e.type)}}class w5{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const gr=/(\w+)(\])?(\[|\.)?/g;function vl(s,t){s.seq.push(t),s.map[t.id]=t}function b5(s,t,e){const i=s.name,n=i.length;for(gr.lastIndex=0;;){const r=gr.exec(i),a=gr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){vl(e,c===void 0?new y5(o,s,t):new S5(o,s,t));break}else{let p=e.map[o];p===void 0&&(p=new w5(o),vl(e,p)),e=p}}}class gs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);b5(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function xl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const E5=37297;let T5=0;function A5(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ml=new It;function R5(s){qt._getMatrix(Ml,qt.workingColorSpace,s);const t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case Ts:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yl(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+A5(s.getShaderSource(t),o)}else return r}function C5(s,t){const e=R5(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const P5={[Zl]:"Linear",[Jl]:"Reinhard",[Ql]:"Cineon",[Ra]:"ACESFilmic",[tc]:"AgX",[ec]:"Neutral",[jl]:"Custom"};function L5(s,t){const e=P5[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ss=new k;function D5(){qt.getLuminanceCoefficients(ss);const s=ss.x.toFixed(4),t=ss.y.toFixed(4),e=ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I5(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_n).join(`
`)}function N5(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U5(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function _n(s){return s!==""}function Sl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F5=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(s){return s.replace(F5,O5)}function O5(s,t){const e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return va(e)}const k5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(s){return s.replace(k5,B5)}function B5(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function El(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const z5={[xn]:"SHADOWMAP_TYPE_PCF",[gn]:"SHADOWMAP_TYPE_VSM"};function G5(s){return z5[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const H5={[mi]:"ENVMAP_MODE_REFRACTION"};function V5(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":H5[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const W5={[Aa]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function X5(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":W5[s.combine]||"ENVMAP_BLENDING_NONE"}function q5(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=G5(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V5(e),p=X5(e),u=I5(e),d=N5(r),m=n.createProgram();let x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_n).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_n).join(`
`),f.length>0&&(f+=`
`)):(x=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_n).join(`
`),f=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==G0?"#define TONE_MAPPING":"",e.toneMapping!==G0?zt.tonemapping_pars_fragment:"",e.toneMapping!==G0?L5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,C5("linearToOutputTexel",e.outputColorSpace),D5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_n).join(`
`)),a=va(a),a=Sl(a,e),a=wl(a,e),o=va(o),o=Sl(o,e),o=wl(o,e),a=bl(a),o=bl(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=g+x+a,E=g+f+o,S=xl(n,n.VERTEX_SHADER,_),A=xl(n,n.FRAGMENT_SHADER,E);n.attachShader(m,S),n.attachShader(m,A),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function w(T){if(s.debug.checkShaderErrors){const C=n.getProgramInfoLog(m)||"",D=n.getShaderInfoLog(S)||"",I=n.getShaderInfoLog(A)||"",O=C.trim(),V=D.trim(),Y=I.trim();let G=!0,J=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,S,A);else{const X=yl(n,S,"vertex"),j=yl(n,A,"fragment");Kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+X+`
`+j)}else O!==""?Nt("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(J=!1);J&&(T.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:Y,prefix:f}})}n.deleteShader(S),n.deleteShader(A),v=new gs(n,m),b=U5(n,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(m,E5)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T5++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}let Y5=0;class $5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new K5(t),e.set(t,i)),i}}class K5{constructor(t){this.id=Y5++,this.code=t,this.usedTimes=0}}function Z5(s){return s===_i||s===ws||s===bs}function J5(s,t,e,i,n,r){const a=new za,o=new $5,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,T,C,D){const I=T.fog,O=C.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||V,Y),J=u[v.type];let X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=j!==void 0?j.length:0;let vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Vt,Z,mt,Mt;if(J){const ut=y0[J];Vt=ut.vertexShader,Z=ut.fragmentShader}else{Vt=v.vertexShader,Z=v.fragmentShader;const ut=o.getVertexShaderStage(v),Bt=o.getFragmentShaderStage(v);o.update(v,ut,Bt),mt=ut.id,Mt=Bt.id}const At=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,_e=C.isBatchedMesh===!0,Rt=!!v.map,Qt=!!v.matcap,le=!!G,Wt=le&&G.isPMREMTexture===!0,Le=!!v.aoMap,fe=!!v.lightMap,Ze=!!v.bumpMap&&v.wireframe===!1,ce=!!v.normalMap,a0=!!v.displacementMap,De=!!v.emissiveMap,qe=!!v.metalnessMap,Je=!!v.roughnessMap,Qe=v.anisotropy>0,F=v.clearcoat>0,je=v.diffuseRoughness>0,he=v.dispersion>0,de=v.retroreflectivity>0,at=v.iridescence>0,Se=v.sheen>0,Ct=v.transmission>0,Ut=Qe&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,B=F&&!!v.clearcoatRoughnessMap,tt=je&&!!v.diffuseRoughnessMap,Q=at&&!!v.iridescenceMap,st=at&&!!v.iridescenceThicknessMap,ot=Se&&!!v.sheenColorMap,$=Se&&!!v.sheenRoughnessMap,K=!!v.specularMap,rt=!!v.specularColorMap,xt=!!v.specularIntensityMap,P=Ct&&!!v.transmissionMap,q=Ct&&!!v.thicknessMap,et=!!v.gradientMap,nt=!!v.alphaMap,ht=v.alphaTest>0,dt=!!v.alphaHash,Pt=!!v.extensions;let it=G0;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(it=s.toneMapping);const kt=Wt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Et={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:Z,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:_e,batchingColor:_e&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Rt,matcap:Qt,envMap:le,envMapMode:le&&G.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?kt.length-1:null,envMapSize:Wt?kt[0].width:null,aoMap:Le,lightMap:fe,bumpMap:Ze,normalMap:ce,displacementMap:a0,emissiveMap:De,normalMapObjectSpace:ce&&v.normalMapType===gd,normalMapTangentSpace:ce&&v.normalMapType===ga,packedNormalMap:ce&&v.normalMapType===ga&&Z5(v.normalMap.format),metalnessMap:qe,roughnessMap:Je,anisotropy:Qe,anisotropyMap:Ut,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:je,diffuseRoughnessMap:tt,dispersion:he,retroreflection:de,iridescence:at,iridescenceMap:Q,iridescenceThicknessMap:st,sheen:Se,sheenColorMap:ot,sheenRoughnessMap:$,specularMap:K,specularColorMap:rt,specularIntensityMap:xt,transmission:Ct,transmissionMap:P,thicknessMap:q,gradientMap:et,opaque:v.transparent===!1&&v.blending===Mn&&v.alphaToCoverage===!1,alphaMap:nt,alphaTest:ht,alphaHash:dt,combine:v.combine,mapUv:Rt&&d(v.map.channel),aoMapUv:Le&&d(v.aoMap.channel),lightMapUv:fe&&d(v.lightMap.channel),bumpMapUv:Ze&&d(v.bumpMap.channel),normalMapUv:ce&&d(v.normalMap.channel),displacementMapUv:a0&&d(v.displacementMap.channel),emissiveMapUv:De&&d(v.emissiveMap.channel),metalnessMapUv:qe&&d(v.metalnessMap.channel),roughnessMapUv:Je&&d(v.roughnessMap.channel),anisotropyMapUv:Ut&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:rt&&d(v.specularColorMap.channel),specularIntensityMapUv:xt&&d(v.specularIntensityMap.channel),transmissionMapUv:P&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:nt&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ce||Qe),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(Rt||nt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&qt.getTransfer(v.map.colorSpace)===jt,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&qt.getTransfer(v.emissiveMap.colorSpace)===jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ge,flipSided:v.side===Ve,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&v.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function x(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(f(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function f(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const b=u[v.type];let L;if(b){const T=y0[b];L=mu.clone(T.uniforms)}else L=v.uniforms;return L}function E(v,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new q5(s,b,v,n),c.push(L),h.set(b,L)),L}function S(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:w}}function Q5(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function j5(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Tl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Al(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,x,f,g){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:g},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=f,_.group=g),t++,_}function l(u,d,m,x,f,g,_){_.reversedDepth===!0&&(f=-f);const E=o(u,d,m,x,f,g);m.transmission>0?i.push(E):m.transparent===!0?n.push(E):e.push(E)}function c(u,d,m,x,f,g){const _=o(u,d,m,x,f,g);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||j5),i.length>1&&i.sort(d||Tl),n.length>1&&n.sort(d||Tl)}function p(){for(let u=t,d=s.length;u<d;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:p,sort:h}}function t3(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new Al,s.set(i,[a])):n>=r.length?(a=new Al,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function e3(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function i3(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let n3=0;function s3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function r3(s){const t=new e3,e=i3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new k,r=new Zt,a=new Zt;function o(c){let h=0,p=0,u=0,d=0,m=0,x=0,f=0,g=0,_=0,E=0,S=0,A=0,w=0,v=0,b=0,L=0;c.sort(s3);for(let C=0,D=c.length;C<D;C++){const I=c[C],O=I.color,V=I.intensity,Y=I.distance;let G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_i?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*V,p+=O.g*V,u+=O.b*V;else if(I.isSunLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=G;const ft=X.getViewportCount();for(let vt=0;vt<ft;vt++)i.sunShadowMatrix[x+vt]=X.getMatrix(vt),i.sunShadowCascade[x+vt]=X._cascadeData[vt];x+=ft,m++}i.sun[d]=J,d++}else if(I.isDirectionalLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=I.shadow.matrix,A++}i.directional[f]=J,f++}else if(I.isSpotLight){const J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(O).multiplyScalar(V),J.distance=Y,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,i.spot[_]=J;const X=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[_]=X.matrix,I.castShadow){const j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=G,v++}_++}else if(I.isRectAreaLight){const J=t.get(I);J.color.copy(O).multiplyScalar(V),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=J,E++}else if(I.isPointLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=J,g++}else if(I.isHemisphereLight){const J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(V),J.groundColor.copy(I.groundColor).multiplyScalar(V),i.hemi[S]=J,S++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;const T=i.hash;(T.sunLength!==d||T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==E||T.hemiLength!==S||T.numSunShadows!==m||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=f,i.spot.length=_,i.rectArea.length=E,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,T.sunLength=d,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=E,T.hemiLength=S,T.numSunShadows=m,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=v,T.numSpotMaps=b,i.version=n3++)}function l(c,h){let p=0,u=0,d=0,m=0,x=0,f=0;const g=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){const S=c[_];if(S.isSunLight){const A=i.sun[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}else if(S.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),u++}else if(S.isSpotLight){const A=i.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const A=i.hemi[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function Rl(s){const t=new r3(s),e=[],i=[],n=[];function r(p){h.camera=p,e.length=0,i.length=0,n.length=0}function a(p){p.isLightProbeGrid?n.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),n.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a3(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new Rl(s),t.set(n,[o])):r>=a.length?(o=new Rl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const o3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l3=`uniform sampler2D shadow_pass;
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
}`,c3=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],h3=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Cl=new Zt,hn=new k,_r=new k;function d3(s,t,e){let i=new An;const n=new Dt,r=new Dt,a=new oe,o=new Ya,l=new xu,c={},h=e.maxTextureSize,p={[pi]:Ve,[Ve]:pi,[Ge]:Ge},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:o3,fragmentShader:l3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ye(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xn;let g=this.type;this.render=function(w,v,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Kh&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xn);const L=s.getRenderTarget(),T=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Wi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=g!==this.type;I&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=w.length;O<V;O++){const Y=w[O],G=Y.shadow;if(G===void 0){Nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const J=G.getFrameExtents();n.multiply(J),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,G.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===gn){if(Y.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new w0(n.x,n.y,{format:_i,type:T0,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Yi(n.x,n.y,i0),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=W0,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=me,G.map.depthTexture.magFilter=me}else Y.isPointLight?(G.map=new Ka(n.x),G.map.depthTexture=new Mc(n.x,E0)):(G.map=new w0(n.x,n.y),G.map.depthTexture=new Yi(n.x,n.y,E0)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=W0,this.type===xn?(G.map.depthTexture.compareFunction=X?hc:cc,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=me,G.map.depthTexture.magFilter=me);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);const j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,b);const ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let vt=0;vt<j;vt++){const Vt=G.getCamera(vt);if(Y.isPointLight){const Z=G.camera,mt=G.matrix,Mt=Y.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),hn.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(hn),_r.copy(Z.position),_r.add(c3[vt]),Z.up.copy(h3[vt]),Z.lookAt(_r),Z.updateMatrixWorld(),mt.makeTranslation(-hn.x,-hn.y,-hn.z),Cl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Cl,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(G.map),s.clear());const Z=G.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=G.getFrustum(vt),S(v,b,Vt,Y,ft,this.type)}G.isPointLightShadow!==!0&&this.type===gn&&_(G,b),G.needsUpdate=!1}g=this.type,f.needsUpdate=!1,s.setRenderTarget(L,T,C)};function _(w,v){const b=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new w0(n.x,n.y,{format:_i,type:T0}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,b,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,b,d,x,null)}function E(w,v,b,L){let T=null;const C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=T.uuid,I=v.uuid;let O=c[D];O===void 0&&(O={},c[D]=O);let V=O[I];V===void 0&&(V=T.clone(),O[I]=V,v.addEventListener("dispose",A)),T=V}if(T.visible=v.visible,T.wireframe=v.wireframe,L===gn?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:p[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=s.properties.get(T);D.light=b}return T}function S(w,v,b,L,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===gn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const O=t.update(w),V=w.material;if(Array.isArray(V)){const Y=O.groups;for(let G=0,J=Y.length;G<J;G++){const X=Y[G],j=V[X.materialIndex];if(j&&j.visible){const ft=E(w,j,L,C);w.onBeforeShadow(s,w,v,b,O,ft,X),s.renderBufferDirect(b,null,O,ft,w,X),w.onAfterShadow(s,w,v,b,O,ft,X)}}}else if(V.visible){const Y=E(w,V,L,C);w.onBeforeShadow(s,w,v,b,O,Y,null),s.renderBufferDirect(b,null,O,Y,w,null),w.onAfterShadow(s,w,v,b,O,Y,null)}}const I=w.children;for(let O=0,V=I.length;O<V;O++)S(I[O],v,b,L,T,C)}function A(w){w.target.removeEventListener("dispose",A);for(const b in c){const L=c[b],T=w.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function u3(s,t){function e(){let P=!1;const q=new oe;let et=null;const nt=new oe(0,0,0,0);return{setMask:function(ht){et!==ht&&!P&&(s.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){P=ht},setClear:function(ht,dt,Pt,it,kt){kt===!0&&(ht*=it,dt*=it,Pt*=it),q.set(ht,dt,Pt,it),nt.equals(q)===!1&&(s.clearColor(ht,dt,Pt,it),nt.copy(q))},reset:function(){P=!1,et=null,nt.set(-1,0,0,0)}}}function i(){let P=!1,q=!1,et=null,nt=null,ht=null;return{setReversed:function(dt){if(q!==dt){const Pt=t.get("EXT_clip_control");dt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),q=dt;const it=ht;ht=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(dt){dt?gt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(dt){et!==dt&&!P&&(s.depthMask(dt),et=dt)},setFunc:function(dt){if(q&&(dt=Ad[dt]),nt!==dt){switch(dt){case Dr:s.depthFunc(s.NEVER);break;case Ir:s.depthFunc(s.ALWAYS);break;case Nr:s.depthFunc(s.LESS);break;case wn:s.depthFunc(s.LEQUAL);break;case Ur:s.depthFunc(s.EQUAL);break;case Fr:s.depthFunc(s.GEQUAL);break;case Or:s.depthFunc(s.GREATER);break;case kr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=dt}},setLocked:function(dt){P=dt},setClear:function(dt){ht!==dt&&(ht=dt,q&&(dt=1-dt),s.clearDepth(dt))},reset:function(){P=!1,et=null,nt=null,ht=null,q=!1}}}function n(){let P=!1,q=null,et=null,nt=null,ht=null,dt=null,Pt=null,it=null,kt=null;return{setTest:function(Et){P||(Et?gt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(Et){q!==Et&&!P&&(s.stencilMask(Et),q=Et)},setFunc:function(Et,ut,Bt){(et!==Et||nt!==ut||ht!==Bt)&&(s.stencilFunc(Et,ut,Bt),et=Et,nt=ut,ht=Bt)},setOp:function(Et,ut,Bt){(dt!==Et||Pt!==ut||it!==Bt)&&(s.stencilOp(Et,ut,Bt),dt=Et,Pt=ut,it=Bt)},setLocked:function(Et){P=Et},setClear:function(Et){kt!==Et&&(s.clearStencil(Et),kt=Et)},reset:function(){P=!1,q=null,et=null,nt=null,ht=null,dt=null,Pt=null,it=null,kt=null}}}const r=new e,a=new i,o=new n;let l={};const c=new WeakMap;let h={},p={},u={},d=new WeakMap,m=[],x=null,f=!1,g=null,_=null,E=null,S=null,A=null,w=null,v=null,b=new Ot(0,0,0),L=0,T=!1,C=null,D=null,I=null,O=null,V=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=J>=2);let j=null,ft={};const vt=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),Z=new oe().fromArray(vt),mt=new oe().fromArray(Vt);function Mt(P,q,et,nt){const ht=new Uint8Array(4),dt=s.createTexture();s.bindTexture(P,dt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<et;Pt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(q+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return dt}const At={};At[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(wn),ce(!1),a0(Ao),gt(s.CULL_FACE),fe(Wi);function gt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ft(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function _e(P,q){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===q&&u[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),u[s.DRAW_FRAMEBUFFER]=q,u[s.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(s.bindFramebuffer(P,q),u[P]=q,!0)}function Rt(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function Qt(P,q){let et=m,nt=!1;if(P){et=d.get(q),et===void 0&&(et=[],d.set(q,et));const ht=P.textures;if(et.length!==ht.length||et[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Pt=ht.length;dt<Pt;dt++)et[dt]=s.COLOR_ATTACHMENT0+dt;et.length=ht.length,nt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,nt=!0);nt&&s.drawBuffers(et)}function le(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const Wt={[zi]:s.FUNC_ADD,[Zh]:s.FUNC_SUBTRACT,[Jh]:s.FUNC_REVERSE_SUBTRACT};Wt[Qh]=s.MIN,Wt[jh]=s.MAX;const Le={[td]:s.ZERO,[Ta]:s.ONE,[ed]:s.SRC_COLOR,[Kl]:s.SRC_ALPHA,[od]:s.SRC_ALPHA_SATURATE,[rd]:s.DST_COLOR,[nd]:s.DST_ALPHA,[id]:s.ONE_MINUS_SRC_COLOR,[Fs]:s.ONE_MINUS_SRC_ALPHA,[ad]:s.ONE_MINUS_DST_COLOR,[sd]:s.ONE_MINUS_DST_ALPHA,[ld]:s.CONSTANT_COLOR,[cd]:s.ONE_MINUS_CONSTANT_COLOR,[hd]:s.CONSTANT_ALPHA,[dd]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(P,q,et,nt,ht,dt,Pt,it,kt,Et){if(P===Wi){f===!0&&(Ft(s.BLEND),f=!1);return}if(f===!1&&(gt(s.BLEND),f=!0),P!==Ea){if(P!==g||Et!==T){if((_!==zi||A!==zi)&&(s.blendEquation(s.FUNC_ADD),_=zi,A=zi),Et)switch(P){case Mn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lr:s.blendFunc(s.ONE,s.ONE);break;case Ro:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Co:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Kt("WebGLState: Invalid blending: ",P);break}else switch(P){case Mn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ro:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Co:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",P);break}E=null,S=null,w=null,v=null,b.set(0,0,0),L=0,g=P,T=Et}return}ht=ht||q,dt=dt||et,Pt=Pt||nt,(q!==_||ht!==A)&&(s.blendEquationSeparate(Wt[q],Wt[ht]),_=q,A=ht),(et!==E||nt!==S||dt!==w||Pt!==v)&&(s.blendFuncSeparate(Le[et],Le[nt],Le[dt],Le[Pt]),E=et,S=nt,w=dt,v=Pt),(it.equals(b)===!1||kt!==L)&&(s.blendColor(it.r,it.g,it.b,kt),b.copy(it),L=kt),g=P,T=!1}function Ze(P,q){P.side===Ge?Ft(s.CULL_FACE):gt(s.CULL_FACE);let et=P.side===Ve;q&&(et=!et),ce(et),P.blending===Mn&&P.transparent===!1?fe(Wi):fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const nt=P.stencilWrite;o.setTest(nt),nt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),qe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(P){C!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),C=P)}function a0(P){P!==Yh?(gt(s.CULL_FACE),P!==D&&(P===Ao?s.cullFace(s.BACK):P===$h?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),D=P}function De(P){P!==I&&(G&&s.lineWidth(P),I=P)}function qe(P,q,et){P?(gt(s.POLYGON_OFFSET_FILL),(O!==q||V!==et)&&(O=q,V=et,a.getReversed()&&(q=-q,et=-et),s.polygonOffset(q,et))):Ft(s.POLYGON_OFFSET_FILL)}function Je(P){P?gt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function Qe(P){P===void 0&&(P=s.TEXTURE0+Y-1),j!==P&&(s.activeTexture(P),j=P)}function F(P,q,et){et===void 0&&(j===null?et=s.TEXTURE0+Y-1:et=j);let nt=ft[et];nt===void 0&&(nt={type:void 0,texture:void 0},ft[et]=nt),(nt.type!==P||nt.texture!==q)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(P,q||At[P]),nt.type=P,nt.texture=q)}function je(){const P=ft[j];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function he(){try{s.compressedTexImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function at(){try{s.texSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Se(){try{s.texSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Ct(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function R(){try{s.texStorage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function M(){try{s.texStorage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function B(){try{s.texImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function tt(){try{s.texImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Q(P){return p[P]!==void 0?p[P]:s.getParameter(P)}function st(P,q){p[P]!==q&&(s.pixelStorei(P,q),p[P]=q)}function ot(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function K(P,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let nt=et.get(P);nt===void 0&&(nt=s.getUniformBlockIndex(q,P.name),s.uniformBlockBinding(q,nt,nt),et.set(P,nt))}function rt(P,q,et){const ht=c.get(q).get(P);l[ht]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,et),l[ht]=et)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},p={},j=null,ft={},u={},l={},d=new WeakMap,m=[],x=null,f=!1,g=null,_=null,E=null,S=null,A=null,w=null,v=null,b=new Ot(0,0,0),L=0,T=!1,C=null,D=null,I=null,O=null,V=null,Z.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ft,bindFramebuffer:_e,getBoundFramebuffer:Rt,drawBuffers:Qt,useProgram:le,setBlending:fe,setMaterial:Ze,setFlipSided:ce,setCullFace:a0,setLineWidth:De,setPolygonOffset:qe,setScissorTest:Je,activeTexture:Qe,bindTexture:F,unbindTexture:je,compressedTexImage2D:he,compressedTexImage3D:de,texImage2D:B,texImage3D:tt,pixelStorei:st,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:R,texStorage3D:M,texSubImage2D:at,texSubImage3D:Se,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ut,scissor:ot,viewport:$,reset:xt}}function f3(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,p=new Set;let u;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return f?new OffscreenCanvas(R,M):As("canvas")}function _(R,M,B){let tt=1;const Q=Ut(R);if((Q.width>B||Q.height>B)&&(tt=B/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const st=Math.floor(tt*Q.width),ot=Math.floor(tt*Q.height);u===void 0&&(u=g(st,ot));const $=M?g(st,ot):u;return $.width=st,$.height=ot,$.getContext("2d").drawImage(R,0,0,st,ot),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+st+"x"+ot+")."),$}else return"data"in R&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function E(R){return R.type===i0&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,M,B,tt,Q,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ot;tt&&(ot=t.get("EXT_texture_norm16"),ot||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8),B===s.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),B===s.SHORT&&ot&&($=ot.R16_SNORM_EXT)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),M===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8),B===s.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),B===s.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),M===s.RGB&&(B===s.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),B===s.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){const K=st?Ts:qt.getTransfer(Q);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=K===jt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),B===s.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,M){let B;return R?M===null||M===E0||M===qi?B=s.DEPTH24_STENCIL8:M===i0?B=s.DEPTH32F_STENCIL8:M===bn&&(B=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===E0||M===qi?B=s.DEPTH_COMPONENT24:M===i0?B=s.DEPTH_COMPONENT32F:M===bn&&(B=s.DEPTH_COMPONENT16),B}function b(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==me&&R.minFilter!==Ie?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){const M=new WeakRef(R);i.get(R).__ref=M,m.add(M),x.register(R,M,M)}function T(R){const M=i.get(R).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function C(R){I(R.target)}function D(R){O(R.target)}function I(R){R.removeEventListener("dispose",C),T(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function O(R){R.removeEventListener("dispose",D),T(R),J(R)}function V(){for(const R of m){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):I(M))}m.clear(),p.clear()}function Y(R){const M=i.get(R);if(M.__webglInit===void 0)return;const B=R.source,tt=d.get(B);if(tt){const Q=tt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(R),Object.keys(tt).length===0&&d.delete(B)}i.remove(R)}function G(R){const M=i.get(R);s.deleteTexture(M.__webglTexture);const B=R.source,tt=d.get(B);delete tt[M.__cacheKey],a.memory.textures--}function J(R){const M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const B=R.depthTexture;if(B&&B.renderTarget===R&&I(B),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let st=0;st<M.__webglFramebuffer[Q].length;st++)s.deleteFramebuffer(M.__webglFramebuffer[Q][st]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const tt=R.textures;for(let Q=0,st=tt.length;Q<st;Q++){const ot=i.get(tt[Q]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(tt[Q])}i.remove(R)}let X=0;function j(){X=0}function ft(){return X}function vt(R){X=R}function Vt(){const R=X;return R>=n.maxTextures&&Nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function Z(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function mt(R,M){const B=i.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const tt=R.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function Mt(R,M){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){fe(B,R,M);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function At(R,M){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){fe(B,R,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function gt(R,M){const B=i.get(R);if(R.version>0&&B.__version!==R.version){Ze(B,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const Ft={[Ss]:s.REPEAT,[k0]:s.CLAMP_TO_EDGE,[Br]:s.MIRRORED_REPEAT},_e={[me]:s.NEAREST,[Xs]:s.NEAREST_MIPMAP_NEAREST,[Po]:s.NEAREST_MIPMAP_LINEAR,[Ie]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},Rt={[vd]:s.NEVER,[dc]:s.ALWAYS,[xd]:s.LESS,[cc]:s.LEQUAL,[Md]:s.EQUAL,[hc]:s.GEQUAL,[yd]:s.GREATER,[Sd]:s.NOTEQUAL};function Qt(R,M){let B=M.magFilter,tt=M.minFilter;if(M.type===i0&&M.format!==W0&&M.format!==U0&&t.has("OES_texture_float_linear")===!1&&((B!==me||tt!==me&&tt!==Xs)&&B0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=me,tt=tt!==me&&tt!==Ie&&M.mipmaps.length>0?Xs:me),s.texParameteri(R,s.TEXTURE_WRAP_S,Ft[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ft[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ft[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_e[B]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_e[tt]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===me||M.minFilter!==Po&&M.minFilter!==gi||M.type===i0&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function le(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C),L(M));const tt=M.source;let Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));const st=Z(M);if(st!==R.__cacheKey){Q[st]===void 0&&(Q[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[st].usedTimes++;const ot=Q[R.__cacheKey];ot!==void 0&&(Q[R.__cacheKey].usedTimes--,ot.usedTimes===0&&G(M)),R.__cacheKey=st,R.__webglTexture=Q[st].texture}return B}function Wt(R,M,B){return Math.floor(Math.floor(R/B)/M)}function Le(R,M,B,tt){const st=R.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,B,tt,M.data);else{st.sort((xt,P)=>xt.start-P.start);let ot=0;for(let xt=1;xt<st.length;xt++){const P=st[ot],q=st[xt],et=P.start+P.count,nt=Wt(q.start,M.width,4),ht=Wt(P.start,M.width,4);q.start<=et+1&&nt===ht&&Wt(q.start+q.count-1,M.width,4)===nt?P.count=Math.max(P.count,q.start+q.count-P.start):(++ot,st[ot]=q)}st.length=ot+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),rt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let xt=0,P=st.length;xt<P;xt++){const q=st[xt],et=Math.floor(q.start/4),nt=Math.ceil(q.count/4),ht=et%M.width,dt=Math.floor(et/M.width),Pt=nt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(s.TEXTURE_2D,0,ht,dt,Pt,it,B,tt,M.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,rt)}}function fe(R,M,B){let tt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=s.TEXTURE_3D);const Q=le(R,M),st=M.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+B);const ot=i.get(st);if(st.version!==ot.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const it=qt.getPrimaries(qt.workingColorSpace),kt=M.colorSpace===F0?null:qt.getPrimaries(M.colorSpace),Et=M.colorSpace===F0||it===kt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=_(M.image,!1,n.maxTextureSize);K=Ct(M,K);const rt=r.convert(M.format,M.colorSpace),xt=r.convert(M.type);let P=w(M.internalFormat,rt,xt,M.normalized,M.colorSpace,M.isVideoTexture);Qt(tt,M);let q;const et=M.mipmaps,nt=M.isVideoTexture!==!0,ht=ot.__version===void 0||Q===!0,dt=st.dataReady,Pt=b(M,K);if(M.isDepthTexture)P=v(M.format===U0,M.type),ht&&(nt?e.texStorage2D(s.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,rt,xt,null));else if(M.isDataTexture)if(et.length>0){nt&&ht&&e.texStorage2D(s.TEXTURE_2D,Pt,P,et[0].width,et[0].height);for(let it=0,kt=et.length;it<kt;it++)q=et[it],nt?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,rt,xt,q.data):e.texImage2D(s.TEXTURE_2D,it,P,q.width,q.height,0,rt,xt,q.data);M.generateMipmaps=!1}else nt?(ht&&e.texStorage2D(s.TEXTURE_2D,Pt,P,K.width,K.height),dt&&Le(M,K,rt,xt)):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,rt,xt,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){nt&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,P,et[0].width,et[0].height,K.depth);for(let it=0,kt=et.length;it<kt;it++)if(q=et[it],M.format!==S0)if(rt!==null)if(nt){if(dt)if(M.layerUpdates.size>0){const Et=ll(q.width,q.height,M.format,M.type);for(const ut of M.layerUpdates){const Bt=q.data.subarray(ut*Et/q.data.BYTES_PER_ELEMENT,(ut+1)*Et/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,ut,q.width,q.height,1,rt,Bt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,K.depth,rt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,P,q.width,q.height,K.depth,0,q.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,K.depth,rt,xt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,P,q.width,q.height,K.depth,0,rt,xt,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{nt&&ht&&e.texStorage2D(s.TEXTURE_2D,Pt,P,et[0].width,et[0].height);for(let it=0,kt=et.length;it<kt;it++)q=et[it],M.format!==S0?rt!==null?nt?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,it,P,q.width,q.height,0,q.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,rt,xt,q.data):e.texImage2D(s.TEXTURE_2D,it,P,q.width,q.height,0,rt,xt,q.data)}else if(M.isDataArrayTexture)if(nt){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Pt,P,K.width,K.height,K.depth),dt)if(M.layerUpdates.size>0){const it=ll(K.width,K.height,M.format,M.type);for(const kt of M.layerUpdates){const Et=K.data.subarray(kt*it/K.data.BYTES_PER_ELEMENT,(kt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,kt,K.width,K.height,1,rt,xt,Et)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,xt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,rt,xt,K.data);else if(M.isData3DTexture)nt?(ht&&e.texStorage3D(s.TEXTURE_3D,Pt,P,K.width,K.height,K.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,xt,K.data)):e.texImage3D(s.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,rt,xt,K.data);else if(M.isFramebufferTexture){if(ht)if(nt)e.texStorage2D(s.TEXTURE_2D,Pt,P,K.width,K.height);else{let it=K.width,kt=K.height;for(let Et=0;Et<Pt;Et++)e.texImage2D(s.TEXTURE_2D,Et,P,it,kt,0,rt,xt,null),it>>=1,kt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),p.add(M),it.onpaint=Bt=>{const ve=Bt.changedElements;for(const o0 of p)ve.includes(o0.image)&&(o0.needsUpdate=!0)},it.requestPaint();return}let kt;try{kt=it.getElementImageDefaultSize(K)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;it.requestPaint();return}const Et=Math.ceil(kt.width),ut=Math.ceil(kt.height);if(Et===0||ut===0)return;(ht||R.__width!==Et||R.__height!==ut)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Et,ut,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Et,R.__height=ut),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Et,height:ut}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(nt&&ht){const it=Ut(et[0]);e.texStorage2D(s.TEXTURE_2D,Pt,P,it.width,it.height)}for(let it=0,kt=et.length;it<kt;it++)q=et[it],nt?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,rt,xt,q):e.texImage2D(s.TEXTURE_2D,it,P,rt,xt,q);M.generateMipmaps=!1}else if(nt){if(ht){const it=Ut(K);e.texStorage2D(s.TEXTURE_2D,Pt,P,it.width,it.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,xt,K)}else e.texImage2D(s.TEXTURE_2D,0,P,rt,xt,K);E(M)&&M.mipmapsAutoUpdate===!0&&S(tt),ot.__version=st.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ze(R,M,B){if(M.image.length!==6)return;const tt=le(R,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);const st=i.get(Q);if(Q.version!==st.__version||tt===!0){e.activeTexture(s.TEXTURE0+B);const ot=qt.getPrimaries(qt.workingColorSpace),$=M.colorSpace===F0?null:qt.getPrimaries(M.colorSpace),K=M.colorSpace===F0||ot===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const rt=M.isCompressedTexture||M.image[0].isCompressedTexture,xt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let ut=0;ut<6;ut++)!rt&&!xt?P[ut]=_(M.image[ut],!0,n.maxCubemapSize):P[ut]=xt?M.image[ut].image:M.image[ut],P[ut]=Ct(M,P[ut]);const q=P[0],et=r.convert(M.format,M.colorSpace),nt=r.convert(M.type);let ht=w(M.internalFormat,et,nt,M.normalized,M.colorSpace);const dt=M.isVideoTexture!==!0,Pt=st.__version===void 0||tt===!0,it=Q.dataReady;let kt=b(M,q);Qt(s.TEXTURE_CUBE_MAP,M);let Et;if(M.isDepthTexture){if(ht=v(M.format===U0,M.type),Pt)if(dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let ut=0;ut<6;ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,q.width,q.height,0,et,nt,null)}else if(rt){dt&&Pt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ht,q.width,q.height);for(let ut=0;ut<6;ut++){Et=P[ut].mipmaps;for(let Bt=0;Bt<Et.length;Bt++){const ve=Et[Bt];M.format!==S0?et!==null?dt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,0,0,ve.width,ve.height,et,ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,ht,ve.width,ve.height,0,ve.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,0,0,ve.width,ve.height,et,nt,ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt,ht,ve.width,ve.height,0,et,nt,ve.data)}}}else{if(Et=M.mipmaps,dt&&Pt){Et.length>0&&kt++;const ut=Ut(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,ht,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,P[ut].width,P[ut].height,et,nt,P[ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,P[ut].width,P[ut].height,0,et,nt,P[ut].data);for(let Bt=0;Bt<Et.length;Bt++){const o0=Et[Bt].image[ut].image;dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,0,0,o0.width,o0.height,et,nt,o0.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,ht,o0.width,o0.height,0,et,nt,o0.data)}}else{dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,et,nt,P[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,et,nt,P[ut]);for(let Bt=0;Bt<Et.length;Bt++){const ve=Et[Bt];dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,0,0,et,nt,ve.image[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Bt+1,ht,et,nt,ve.image[ut])}}}E(M)&&M.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),st.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ce(R,M,B,tt,Q,st){const ot=r.convert(B.format,B.colorSpace),$=r.convert(B.type),K=w(B.internalFormat,ot,$,B.normalized,B.colorSpace),rt=i.get(M),xt=i.get(B);if(xt.__renderTarget=M,!rt.__hasExternalTextures){const P=Math.max(1,M.width>>st),q=Math.max(1,M.height>>st);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,st,K,P,q,M.depth,0,ot,$,null):e.texImage2D(Q,st,K,P,q,0,ot,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Q,xt.__webglTexture,0,de(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Q,xt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function a0(R,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const tt=M.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,st=v(M.stencilBuffer,Q),ot=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),st,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),st,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,st,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,R)}else{const tt=M.textures;for(let Q=0;Q<tt.length;Q++){const st=tt[Q],ot=r.convert(st.format,st.colorSpace),$=r.convert(st.type),K=w(st.internalFormat,ot,$,st.normalized,st.colorSpace);at(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),K,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(R,M,B){const tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(M.depthTexture);Q.__renderTarget=M;const st=tt?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||st.width!==M.width||st.height!==M.height)&&(st.width=M.width,st.height=M.height,M.depthTexture.needsUpdate=!0),tt?gt(M.depthTexture,0):mt(M.depthTexture,0);const ot=Q.__webglTexture,$=de(M),K=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,rt=M.depthTexture.format===U0?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===W0)at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,K,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,rt,K,ot,0);else if(M.depthTexture.format===U0)at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,K,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,rt,K,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(R){const M=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=tt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)De(M.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?De(M.__webglFramebuffer[0],R,0):De(M.__webglFramebuffer,R,0);else if(B){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=s.createRenderbuffer(),a0(M.__webglDepthbuffer[tt],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,st)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),a0(M.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(R,M,B){const tt=i.get(R);M!==void 0&&ce(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&qe(R)}function Qe(R){const M=R.texture,B=i.get(R),tt=i.get(M);R.addEventListener("dispose",D),L(R);const Q=R.textures,st=R.isWebGLCubeRenderTarget===!0,ot=Q.length>1;if(ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=M.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[$][K]=s.createFramebuffer()}else B.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)B.__webglFramebuffer[$]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ot)for(let $=0,K=Q.length;$<K;$++){const rt=i.get(Q[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&at(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const K=Q[$];B.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[$]);const rt=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),P=w(K.internalFormat,rt,xt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),q=de(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,P,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,B.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),a0(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ce(B.__webglFramebuffer[$][K],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ce(B.__webglFramebuffer[$],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(M)?S(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let $=0,K=Q.length;$<K;$++){const rt=Q[$],xt=i.get(rt);let P=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,xt.__webglTexture),Qt(P,rt),ce(B.__webglFramebuffer,R,rt,s.COLOR_ATTACHMENT0+$,P,0),E(rt)&&S(P)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),Qt($,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ce(B.__webglFramebuffer[K],R,M,s.COLOR_ATTACHMENT0,$,K);else ce(B.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,$,0);E(M)?S($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&qe(R)}function F(R){const M=R.textures;for(let B=0,tt=M.length;B<tt;B++){const Q=M[B];if(E(Q)&&Q.mipmapsAutoUpdate===!0){const st=A(R),ot=i.get(Q).__webglTexture;e.bindTexture(st,ot),S(st),e.unbindTexture()}}}const je=[];function he(R){if(R.samples>0){if(at(R)===!1){const M=R.textures,B=R.width,tt=R.height;let Q=s.COLOR_BUFFER_BIT;const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=i.get(R),$=M.length>1;if($)for(let rt=0;rt<M.length;rt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const xt=i.get(M[rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,B,tt,0,0,B,tt,Q,s.NEAREST),l===!0&&(je.length=0,je.push(s.COLOR_ATTACHMENT0+rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&je.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<M.length;rt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const xt=i.get(M[rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function de(R){return Math.min(n.maxSamples,R.samples)}function at(R){const M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ct(R,M){const B=R.colorSpace,tt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Es&&B!==F0&&(qt.getTransfer(B)===jt?(tt!==S0||Q!==Ke)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",B)),M}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=ft,this.setTextureUnits=vt,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=gt,this.rebindTextures=Je,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=at,this.dispose=V}function p3(s,t){function e(i,n=F0){let r;const a=qt.getTransfer(n);if(i===Ke)return s.UNSIGNED_BYTE;if(i===Pa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===La)return s.UNSIGNED_SHORT_5_5_5_1;if(i===rc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ac)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===nc)return s.BYTE;if(i===sc)return s.SHORT;if(i===bn)return s.UNSIGNED_SHORT;if(i===Ca)return s.INT;if(i===E0)return s.UNSIGNED_INT;if(i===i0)return s.FLOAT;if(i===T0)return s.HALF_FLOAT;if(i===oc)return s.ALPHA;if(i===lc)return s.RGB;if(i===S0)return s.RGBA;if(i===W0)return s.DEPTH_COMPONENT;if(i===U0)return s.DEPTH_STENCIL;if(i===Da)return s.RED;if(i===Ia)return s.RED_INTEGER;if(i===_i)return s.RG;if(i===Na)return s.RG_INTEGER;if(i===Ua)return s.RGBA_INTEGER;if(i===us||i===fs||i===ps||i===ms)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===us)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===us)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ms)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zr||i===Gr||i===Hr||i===Vr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wr||i===Xr||i===qr||i===Yr||i===$r||i===ws||i===Kr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wr||i===Xr)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yr)return r.COMPRESSED_R11_EAC;if(i===$r)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ws)return r.COMPRESSED_RG11_EAC;if(i===Kr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zr||i===Jr||i===Qr||i===jr||i===ta||i===ea||i===ia||i===na||i===sa||i===ra||i===aa||i===oa||i===la||i===ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jr)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ta)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ea)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ia)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===na)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ra)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===aa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===la)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ca)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ha||i===da||i===ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ha)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fa||i===pa||i===bs||i===ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qi?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const m3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g3=`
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

}`;class _3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new yc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new We({vertexShader:m3,fragmentShader:g3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new r0(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v3 extends xi{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",f=new _3,g={},_=e.getContextAttributes();let E=null,S=null;const A=[],w=[],v=new Dt;let b=null,L=null;const T=new f0;T.viewport=new oe;const C=new f0;C.viewport=new oe;const D=[T,C],I=new bu;let O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=A[Z];return mt===void 0&&(mt=new tr,A[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=A[Z];return mt===void 0&&(mt=new tr,A[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=A[Z];return mt===void 0&&(mt=new tr,A[Z]=mt),mt.getHandSpace()};function Y(Z){const mt=w.indexOf(Z.inputSource);if(mt===-1)return;const Mt=A[mt];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||a),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",J);for(let Z=0;Z<A.length;Z++){const mt=w[Z];mt!==null&&(w[Z]=null,A[Z].disconnect(mt))}O=null,V=null,f.reset();for(const Z in g)delete g[Z];if(t.setRenderTarget(E),d=null,u=null,p=null,n=null,S=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(n,e)),p},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",G),n.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?U0:W0,At=_.stencil?qi:E0);const Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Ft),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new w0(u.textureWidth,u.textureHeight,{format:S0,type:Ke,depthTexture:new Yi(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new w0(d.framebufferWidth,d.framebufferHeight,{format:S0,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Vt.setContext(n),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function J(Z){for(let mt=0;mt<Z.removed.length;mt++){const Mt=Z.removed[mt],At=w.indexOf(Mt);At>=0&&(w[At]=null,A[At].disconnect(Mt))}for(let mt=0;mt<Z.added.length;mt++){const Mt=Z.added[mt];let At=w.indexOf(Mt);if(At===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=w.length){w.push(Mt),At=Ft;break}else if(w[Ft]===null){w[Ft]=Mt,At=Ft;break}if(At===-1)break}const gt=A[At];gt&&gt.connect(Mt)}}function X(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let mt=Z.near,Mt=Z.far;f.texture!==null&&(f.depthNear>0&&(mt=f.depthNear),f.depthFar>0&&(Mt=f.depthFar)),I.near=C.near=T.near=mt,I.far=C.far=T.far=Mt,(O!==I.near||V!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,V=I.far),I.layers.mask=Z.layers.mask|6,T.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;const At=Z.parent,gt=I.cameras;X(I,At);for(let Ft=0;Ft<gt.length;Ft++)X(gt[Ft],At);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,At)};function j(Z,mt,Mt){Mt===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Tn*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let ft=null;function vt(Z,mt){if(h=mt.getViewerPose(c||a),m=mt,h!==null){const Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let At=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,At=!0);for(let Rt=0;Rt<Mt.length;Rt++){const Qt=Mt[Rt];let le=null;if(d!==null)le=d.getViewport(Qt);else{const Le=p.getViewSubImage(u,Qt);le=Le.viewport,Rt===0&&(t.setRenderTargetTextures(S,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(S))}let Wt=D[Rt];Wt===void 0&&(Wt=new f0,Wt.layers.enable(Rt),Wt.viewport=new oe,D[Rt]=Wt),Wt.matrix.fromArray(Qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(le.x,le.y,le.width,le.height),Rt===0&&(I.matrix.copy(Wt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),At===!0&&I.cameras.push(Wt)}const gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){p=i.getBinding();const Rt=p.getDepthInformation(Mt[0]);Rt&&Rt.isValid&&Rt.texture&&f.init(Rt,n.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Rt=0;Rt<Mt.length;Rt++){const Qt=Mt[Rt].camera;if(Qt){let le=g[Qt];le||(le=new yc,g[Qt]=le);const Wt=p.getCameraImage(Qt);le.sourceTexture=Wt}}}}for(let Mt=0;Mt<A.length;Mt++){const At=w[Mt],gt=A[Mt];At!==null&&gt!==void 0&&gt.update(At,mt,c||a)}ft&&ft(Z,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),m=null}const Vt=new Tc;Vt.setAnimationLoop(vt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}}const x3=new Zt,Oc=new It;Oc.set(-1,0,0,0,1,0,0,0,1);function M3(s,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,Sc(s)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function n(f,g,_,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),p(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&d(f,g,S)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,_,E):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Ve&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Ve&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const _=t.get(g),E=_.envMap,S=_.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(x3.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Oc),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,_,E){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=E*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function p(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function d(f,g,_){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){const _=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function y3(s,t,e,i){let n={},r={};function a(_,E){const S=E.program;i.uniformBlockBinding(_,S,n[_.id])}function o(_,E){let S=n[_.id];S===void 0&&(m(_),S=l(_),n[_.id]=S,_.addEventListener("dispose",f));const A=E.program;i.updateUBOMapping(_,A);const w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const E=s.createBuffer(),S=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,S,A),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(_){const E=n[_.id],S=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,v=S.length;w<v;w++){const b=S[w];if(Array.isArray(b))for(let L=0,T=b.length;L<T;L++)h(b[L],w,L,A);else h(b,w,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,S,A){if(u(_,E,S,A)===!0){const w=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){const T=v[L],C=x(T,!0);p(T,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function p(_,E,S){typeof _=="number"||typeof _=="boolean"?E[S]=_:_.isMatrix3?(E[S]=_.elements[0],E[S+1]=_.elements[1],E[S+2]=_.elements[2],E[S+3]=0,E[S+4]=_.elements[3],E[S+5]=_.elements[4],E[S+6]=_.elements[5],E[S+7]=0,E[S+8]=_.elements[6],E[S+9]=_.elements[7],E[S+10]=_.elements[8],E[S+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-S),S):_.toArray(E,S)}function u(_,E,S,A){const w=_.value,v=E+"_"+S;if(Array.isArray(w)){A[v]===void 0&&(A[v]=[]);const b=A[v];let L=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(L=!0);return L}return d(w,A,v)}function d(_,E,S){if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:ArrayBuffer.isView(_)?E[S]=_.slice():E[S]=_.clone(),!0;{const A=E[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){const E=_.uniforms;let S=0;const A=16;for(let v=0,b=E.length;v<b;v++){const L=Array.isArray(E[v])?E[v]:[E[v]];for(let T=0,C=L.length;T<C;T++){const D=L[T],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(E[v])||Array.isArray(D.value);let V=S;for(let G=0,J=I.length;G<J;G++){const X=I[G],j=x(X,O),ft=S%A,vt=ft%j.boundary,Vt=ft+vt;S+=vt,Vt!==0&&A-Vt<j.storage&&(S+=A-Vt),G===0&&(V=S),S+=j.storage}const Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((S-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}const w=S%A;return w>0&&(S+=A-w),_.__size=S,_.__cache={},this}function x(_,E){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){const E=_.target;E.removeEventListener("dispose",f),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(const _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}const S3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let x0=null;function w3(){return x0===null&&(x0=new Os(S3,16,16,_i,T0),x0.name="DFG_LUT",x0.minFilter=Ie,x0.magFilter=Ie,x0.wrapS=k0,x0.wrapT=k0,x0.generateMipmaps=!1,x0.needsUpdate=!0),x0}class b3{constructor(t={}){const{canvas:e=Ed(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ke}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=d,f=new Set([Ua,Na,Ia]),g=new Set([Ke,E0,bn,qi,Pa,La]),_=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,w=null;const v=[],b=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=G0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,D=null,I=null,O=null,V=null;this._outputColorSpace=Ce;let Y=0,G=0,J=null,X=-1,j=null;const ft=new oe,vt=new oe;let Vt=null;const Z=new Ot(0);let mt=0,Mt=e.width,At=e.height,gt=1,Ft=null,_e=null;const Rt=new oe(0,0,Mt,At),Qt=new oe(0,0,Mt,At);let le=!1;const Wt=new An,Le=new Ha;let fe=!1,Ze=!1;const ce=new Zt,a0=new k,De=new oe,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Qe(){return J===null?gt:1}let F=i;function je(y,U){return e.getContext(y,U)}let he,de,at,Se,Ct,Ut,R,M,B,tt,Q,st,ot,$,K,rt,xt,P,q,et,nt,ht,dt;try{const y={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ba}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){const U="webgl2";if(F=je(U,y),F===null)throw je(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(y){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Kt("WebGLRenderer: "+y.message),y}function Pt(){he=new A1(F),he.init(),nt=new p3(F,he),de=new g1(F,he,t,nt),at=new u3(F,he),de.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),I=F.createFramebuffer(),O=F.createFramebuffer(),V=F.createFramebuffer(),Se=new P1(F),Ct=new Q5,Ut=new f3(F,he,at,Ct,de,nt,Se),R=new T1(T),M=new Au(F),ht=new p1(F,M),B=new R1(F,M,Se,ht),tt=new D1(F,B,M,ht,Se),P=new L1(F,de,Ut),K=new _1(Ct),Q=new J5(T,R,he,de,ht,K),st=new M3(T,Ct),ot=new t3,$=new a3(he),xt=new f1(T,R,at,tt,m,l),rt=new d3(T,tt,de),dt=new y3(F,Se,de,at),q=new m1(F,he,Se),et=new C1(F,he,Se),Se.programs=Q.programs,T.capabilities=de,T.extensions=he,T.properties=Ct,T.renderLists=ot,T.shadowMap=rt,T.state=at,T.info=Se}x!==Ke&&(L=new N1(x,e.width,e.height,o,n,r));const it=new v3(T,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=he.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=he.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(y){y===void 0||y===gt||(gt=y,this.setSize(Mt,At,!1))},this.getSize=function(y){return y.set(Mt,At)},this.setSize=function(y,U,W=!0){if(it.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=y,At=U,e.width=Math.floor(y*gt),e.height=Math.floor(U*gt),W===!0&&(e.style.width=y+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Mt*gt,At*gt).floor()},this.setDrawingBufferSize=function(y,U,W){Mt=y,At=U,gt=W,e.width=Math.floor(y*W),e.height=Math.floor(U*W),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(x===Ke){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ft)},this.getViewport=function(y){return y.copy(Rt)},this.setViewport=function(y,U,W,z){y.isVector4?Rt.set(y.x,y.y,y.z,y.w):Rt.set(y,U,W,z),at.viewport(ft.copy(Rt).multiplyScalar(Qe()).round())},this.getScissor=function(y){return y.copy(Qt)},this.setScissor=function(y,U,W,z){y.isVector4?Qt.set(y.x,y.y,y.z,y.w):Qt.set(y,U,W,z),at.scissor(vt.copy(Qt).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(y){at.setScissorTest(le=y)},this.setOpaqueSort=function(y){Ft=y},this.setTransparentSort=function(y){_e=y},this.getClearColor=function(y){return y.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,W=!0){let z=0;if(y){let H=!1;if(J!==null){const lt=J.texture.format;H=f.has(lt)}if(H){const lt=J.texture.type,yt=g.has(lt),ct=xt.getClearColor(),_t=xt.getClearAlpha(),Tt=ct.r,Lt=ct.g,Xt=ct.b;yt?(_[0]=Tt,_[1]=Lt,_[2]=Xt,_[3]=_t,F.clearBufferuiv(F.COLOR,0,_)):(E[0]=Tt,E[1]=Lt,E[2]=Xt,E[3]=_t,F.clearBufferiv(F.COLOR,0,E))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),L!==null&&L.dispose(),xt.dispose(),ot.dispose(),$.dispose(),Ut.dispose(),Ct.dispose(),R.dispose(),tt.dispose(),B.dispose(),ht.dispose(),dt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",io),it.removeEventListener("sessionend",no),si.stop()};function kt(y){y.preventDefault(),Io("WebGLRenderer: Context Lost."),C=!0}function Et(){Io("WebGLRenderer: Context Restored."),C=!1;const y=Se.autoReset,U=rt.enabled,W=rt.autoUpdate,z=rt.needsUpdate,H=rt.type;Pt(),Se.autoReset=y,rt.enabled=U,rt.autoUpdate=W,rt.needsUpdate=z,rt.type=H}function ut(y){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Bt(y){const U=y.target;U.removeEventListener("dispose",Bt),ve(U)}function ve(y){o0(y),Ct.remove(y)}function o0(y){const U=Ct.get(y).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,W,z,H,lt){U===null&&(U=qe);const yt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ct=$c(y,U,W,z,H);at.setMaterial(z,yt);let _t=W.index,Tt=1;if(z.wireframe===!0){if(_t=B.getWireframeAttribute(W),_t===void 0)return;Tt=2}const Lt=W.drawRange,Xt=W.attributes.position;let bt=Lt.start*Tt,Gt=(Lt.start+Lt.count)*Tt;lt!==null&&(bt=Math.max(bt,lt.start*Tt),Gt=Math.min(Gt,(lt.start+lt.count)*Tt)),_t!==null?(bt=Math.max(bt,0),Gt=Math.min(Gt,_t.count)):Xt!=null&&(bt=Math.max(bt,0),Gt=Math.min(Gt,Xt.count));const pe=Gt-bt;if(pe<0||pe===1/0)return;ht.setup(H,z,ct,W,_t);let se,ee=q;if(_t!==null&&(se=M.get(_t),ee=et,ee.setIndex(se)),H.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*Qe()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(H.isLine){let Ne=z.linewidth;Ne===void 0&&(Ne=1),at.setLineWidth(Ne*Qe()),H.isLineSegments?ee.setMode(F.LINES):H.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else H.isPoints?ee.setMode(F.POINTS):H.isSprite&&ee.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(he.get("WEBGL_multi_draw"))ee.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,St=H._multiDrawCounts,Be=H._multiDrawCount,Jt=_t?M.get(_t).bytesPerElement:1,ri=Ct.get(z).currentProgram.getUniforms();for(let Ue=0;Ue<Be;Ue++)ri.setValue(F,"_gl_DrawID",Ue),ee.render(Ne[Ue]/Jt,St[Ue])}else if(H.isInstancedMesh)ee.renderInstances(bt,pe,H.count);else if(W.isInstancedBufferGeometry){const Ne=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,St=Math.min(W.instanceCount,Ne);ee.renderInstances(bt,pe,St)}else ee.render(bt,pe)};function eo(y,U,W,z){D!==null&&y.isNodeMaterial&&D.setObject(z,y),fe===!0&&K.setState(y,W,!1),y.transparent===!0&&y.side===Ge&&y.forceSinglePass===!1?(y.side=Ve,y.needsUpdate=!0,tn(y,U,z),y.side=pi,y.needsUpdate=!0,tn(y,U,z),y.side=Ge):tn(y,U,z)}this.compile=function(y,U,W=null){W===null&&(W=y),D!==null&&D.renderStart(y,U,W),w=$.get(W),w.init(U),b.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),y!==W&&y.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ze=this.localClippingEnabled,fe=K.init(this.clippingPlanes,Ze),fe===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&rt.render(w.state.shadowsArray,W,U);const z=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const lt=H.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){const ct=lt[yt];eo(ct,W,U,H),z.add(ct)}else eo(lt,W,U,H),z.add(lt)}),w=b.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(y,U,W=null){const z=this.compile(y,U,W);return new Promise(H=>{function lt(){if(z.forEach(function(yt){const _t=Ct.get(yt).currentProgram;(_t===void 0||_t.isReady())&&z.delete(yt)}),z.size===0){H(y);return}setTimeout(lt,10)}he.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Gs=null;function qc(y){Gs&&Gs(y)}function io(){si.stop()}function no(){si.start()}const si=new Tc;si.setAnimationLoop(qc),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(y){Gs=y,it.setAnimationLoop(y),y===null?si.stop():si.start()},it.addEventListener("sessionstart",io),it.addEventListener("sessionend",no),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(y,U);const W=it.enabled===!0&&it.isPresenting===!0,z=L!==null&&(J===null||W)&&L.begin(T,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,U,J),w=$.get(y,b.length),w.init(U),w.state.textureUnits=Ut.getTextureUnits(),b.push(w),ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Le.setFromArrayCamera(U):Wt.setFromProjectionMatrix(ce,m0,U.reversedDepth),Ze=this.localClippingEnabled,fe=K.init(this.clippingPlanes,Ze),A=ot.get(y,v.length),A.init(),v.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const yt=T.xr.getDepthSensingMesh();yt!==null&&Hs(yt,U,-1/0,T.sortObjects)}Hs(y,U,0,T.sortObjects),A.finish(),D!==null&&D.updateLights(w.state.lightsArray),T.sortObjects===!0&&A.sort(Ft,_e),Je=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Je&&xt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),fe===!0&&K.beginShadows();const H=w.state.shadowsArray;if(rt.render(H,y,U),fe===!0&&K.endShadows(),(z&&L.hasRenderPass())===!1){const yt=A.opaque,ct=A.transmissive;if(w.setupLights(),U.isArrayCamera){const _t=U.cameras;if(ct.length>0)for(let Tt=0,Lt=_t.length;Tt<Lt;Tt++){const Xt=_t[Tt];ro(yt,ct,y,Xt)}Je&&xt.render(y);for(let Tt=0,Lt=_t.length;Tt<Lt;Tt++){const Xt=_t[Tt];so(A,y,Xt,Xt.viewport)}}else ct.length>0&&ro(yt,ct,y,U),Je&&xt.render(y),so(A,y,U)}J!==null&&G===0&&(Ut.updateMultisampleRenderTarget(J),Ut.updateRenderTargetMipmap(J)),z&&L.end(T),y.isScene===!0&&y.onAfterRender(T,y,U),ht.resetDefaultState(),X=-1,j=null,b.pop(),b.length>0?(w=b[b.length-1],Ut.setTextureUnits(w.state.textureUnits),fe===!0&&K.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,D!==null&&D.renderEnd()};function Hs(y,U,W,z){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){const yt=U.isArrayCamera?Le:Wt;if(!y.frustumCulled||y.intersectsFrustum(yt)){z&&De.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ce);const ct=tt.update(y),_t=y.material;_t.visible&&A.push(y,ct,_t,W,De.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){const yt=U.isArrayCamera?Le:Wt;if(!y.frustumCulled||y.intersectsFrustum(yt)){const ct=tt.update(y),_t=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),De.copy(y.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),De.copy(ct.boundingSphere.center)),De.applyMatrix4(y.matrixWorld).applyMatrix4(ce)),Array.isArray(_t)){const Tt=ct.groups;for(let Lt=0,Xt=Tt.length;Lt<Xt;Lt++){const bt=Tt[Lt],Gt=_t[bt.materialIndex];Gt&&Gt.visible&&A.push(y,ct,Gt,W,De.z,bt,U)}}else _t.visible&&A.push(y,ct,_t,W,De.z,null,U)}}}const lt=y.children;for(let yt=0,ct=lt.length;yt<ct;yt++)Hs(lt[yt],U,W,z)}function so(y,U,W,z){const{opaque:H,transmissive:lt,transparent:yt}=y;w.setupLightsView(W),fe===!0&&K.setGlobalState(T.clippingPlanes,W),z&&at.viewport(ft.copy(z)),H.length>0&&Ln(H,U,W),lt.length>0&&Ln(lt,U,W),yt.length>0&&Ln(yt,U,W),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ro(y,U,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new w0(1,1,{generateMipmaps:!0,type:bt?T0:Ke,minFilter:gi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}const lt=w.state.transmissionRenderTarget[z.id],yt=z.viewport||ft;lt.setSize(yt.z*T.transmissionResolutionScale,yt.w*T.transmissionResolutionScale);const ct=T.getRenderTarget(),_t=T.getActiveCubeFace(),Tt=T.getActiveMipmapLevel();T.setRenderTarget(lt),T.getClearColor(Z),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),Je&&xt.render(W);const Lt=T.toneMapping;T.toneMapping=G0;const Xt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),fe===!0&&K.setGlobalState(T.clippingPlanes,z),Ln(y,W,z),Ut.updateMultisampleRenderTarget(lt),Ut.updateRenderTargetMipmap(lt),he.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Gt=0,pe=U.length;Gt<pe;Gt++){const se=U[Gt],{object:ee,geometry:Ne,material:St,group:Be}=se;if(St.side===Ge&&ee.layers.test(z.layers)){const Jt=St.side;St.side=Ve,St.needsUpdate=!0,ao(ee,W,z,Ne,St,Be),St.side=Jt,St.needsUpdate=!0,bt=!0}}bt===!0&&(Ut.updateMultisampleRenderTarget(lt),Ut.updateRenderTargetMipmap(lt))}T.setRenderTarget(ct,_t,Tt),T.setClearColor(Z,mt),Xt!==void 0&&(z.viewport=Xt),T.toneMapping=Lt}function Ln(y,U,W){const z=U.isScene===!0?U.overrideMaterial:null;for(let H=0,lt=y.length;H<lt;H++){const yt=y[H],{object:ct,geometry:_t,group:Tt}=yt;let Lt=yt.material;Lt.allowOverride===!0&&z!==null&&(Lt=z),ct.layers.test(W.layers)&&ao(ct,U,W,_t,Lt,Tt)}}function ao(y,U,W,z,H,lt){D!==null&&H.isNodeMaterial&&D.setObject(y,H),y.onBeforeRender(T,U,W,z,H,lt),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(T,U,W,z,y,lt),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=Ve,H.needsUpdate=!0,T.renderBufferDirect(W,U,z,H,y,lt),H.side=pi,H.needsUpdate=!0,T.renderBufferDirect(W,U,z,H,y,lt),H.side=Ge):T.renderBufferDirect(W,U,z,H,y,lt),y.onAfterRender(T,U,W,z,H,lt)}function oo(y){let U=0;for(const W of y)W.texture!==null&&U++;return U}function tn(y,U,W){U.isScene!==!0&&(U=qe);const z=Ct.get(y),H=w.state.lights,lt=w.state.shadowsArray,yt=H.state.version,ct=Q.getParameters(y,H.state,lt,U,W,w.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ct);let Tt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const Lt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=R.get(y.envMap||z.environment,Lt),z.envMapRotation=z.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Tt===void 0&&(y.addEventListener("dispose",Bt),Tt=new Map,z.programs=Tt,z.programVariants=new Map);let Xt=Tt.get(_t);if(Xt!==void 0){if(z.currentProgram===Xt&&z.lightsStateVersion===yt)return co(y,ct),Xt}else ct.uniforms=Q.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,W,ct),y.onBeforeCompile(ct,T),Xt=Q.acquireProgram(ct,_t),Tt.set(_t,Xt),z.uniforms=ct.uniforms;const bt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=K.uniform),co(y,ct),z.needsLights=Zc(y),z.lightsStateVersion=yt,z.needsLights&&(bt.ambientLightColor.value=H.state.ambient,bt.sunLights.value=H.state.sun,bt.sunLightShadows.value=H.state.sunShadow,bt.directionalLights.value=H.state.directional,bt.directionalLightShadows.value=H.state.directionalShadow,bt.spotLights.value=H.state.spot,bt.spotLightShadows.value=H.state.spotShadow,bt.rectAreaLights.value=H.state.rectArea,bt.ltc_1.value=H.state.rectAreaLTC1,bt.ltc_2.value=H.state.rectAreaLTC2,bt.pointLights.value=H.state.point,bt.pointLightShadows.value=H.state.pointShadow,bt.hemisphereLights.value=H.state.hemi,bt.sunShadowMatrix.value=H.state.sunShadowMatrix,bt.sunShadowCascade.value=H.state.sunShadowCascade,bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,bt.spotLightMatrix.value=H.state.spotLightMatrix,bt.spotLightMap.value=H.state.spotLightMap,bt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=oo(w.state.lightProbeGridArray),z.currentProgram=Xt,z.uniformsList=null,Xt}function Yc(y,U,W,z,H){const lt=Ct.get(y),yt=lt.currentProgram.id+","+z+","+H;let ct=lt.programVariants.get(yt);return ct===void 0?(ct=tn(y,U,W),lt.programVariants.set(yt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=z,lt.toneMapping=H),ct}function lo(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=gs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function co(y,U){const W=Ct.get(y);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function $c(y,U,W,z,H){U.isScene!==!0&&(U=qe),Ut.resetTextureUnits();const lt=U.fog,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ct=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:qt.workingColorSpace,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Tt=R.get(z.envMap||yt,_t),Lt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),bt=!!W.morphAttributes.position,Gt=!!W.morphAttributes.normal,pe=!!W.morphAttributes.color;let se=G0;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(se=T.toneMapping);const ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ne=ee!==void 0?ee.length:0,St=Ct.get(z),Be=w.state.lights;if(fe===!0&&(Ze===!0||y!==j)){const re=y===j&&z.id===X;K.setState(z,y,re)}let Jt=!1,ri=!1;z.version===St.__version?St.needsLights&&St.lightsStateVersion!==Be.state.version||H.isBatchedMesh&&St.batching===!1||!H.isBatchedMesh&&St.batching===!0||H.isBatchedMesh&&St.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&St.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&St.instancing===!1||!H.isInstancedMesh&&St.instancing===!0||H.isSkinnedMesh&&St.skinning===!1||!H.isSkinnedMesh&&St.skinning===!0||H.isInstancedMesh&&St.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&St.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&St.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&St.instancingMorph===!1&&H.morphTexture!==null||St.envMap!==Tt||z.fog===!0&&St.fog!==lt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Lt||St.vertexTangents!==Xt||St.morphTargets!==bt||St.morphNormals!==Gt||St.morphColors!==pe||St.morphTargetsCount!==Ne||St.numLightProbeGrids!==oo(w.state.lightProbeGridArray)?Jt=!0:(St.outputColorSpace!==ct||St.toneMapping!==se)&&(ri=!0):(Jt=!0,St.__version=z.version);let Ue=St.currentProgram;(Jt===!0||ri===!0)&&(Ue=ri===!0?Yc(z,U,H,ct,se):tn(z,U,H),D&&z.isNodeMaterial&&D.onUpdateProgram(z,Ue,St));let Dn=!1,q0=!1,ai=!1;const Yt=Ue.getUniforms(),Re=St.uniforms;if(at.useProgram(Ue.program)&&(Dn=!0,q0=!0,ai=!0),z.id!==X&&(X=z.id,q0=!0),Dn||j!==y){at.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Yt.setValue(F,"projectionMatrix",y.projectionMatrix),Yt.setValue(F,"viewMatrix",y.matrixWorldInverse);const we=Yt.map.cameraPosition;we!==void 0&&we.setValue(F,a0.setFromMatrixPosition(y.matrixWorld)),de.logarithmicDepthBuffer&&Yt.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Yt.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,q0=!0,ai=!0)}if(St.needsLights&&(Be.state.sunShadowMap.length>0&&Yt.setValue(F,"sunShadowMap",Be.state.sunShadowMap,Ut),Be.state.directionalShadowMap.length>0&&Yt.setValue(F,"directionalShadowMap",Be.state.directionalShadowMap,Ut),Be.state.spotShadowMap.length>0&&Yt.setValue(F,"spotShadowMap",Be.state.spotShadowMap,Ut),Be.state.pointShadowMap.length>0&&Yt.setValue(F,"pointShadowMap",Be.state.pointShadowMap,Ut)),H.isSkinnedMesh){Yt.setOptional(F,H,"bindMatrix"),Yt.setOptional(F,H,"bindMatrixInverse");const re=H.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Yt.setValue(F,"boneTexture",re.boneTexture,Ut))}H.isBatchedMesh&&(Yt.setOptional(F,H,"batchingTexture"),Yt.setValue(F,"batchingTexture",H._matricesTexture,Ut),Yt.setOptional(F,H,"batchingIdTexture"),Yt.setValue(F,"batchingIdTexture",H._indirectTexture,Ut),Yt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Yt.setValue(F,"batchingColorTexture",H._colorsTexture,Ut));const l0=W.morphAttributes;if((l0.position!==void 0||l0.normal!==void 0||l0.color!==void 0)&&P.update(H,W,Ue),(q0||St.receiveShadow!==H.receiveShadow)&&(St.receiveShadow=H.receiveShadow,Yt.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(Re.envMapIntensity.value=U.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=w3()),q0){if(Yt.setValue(F,"toneMappingExposure",T.toneMappingExposure),St.needsLights&&Kc(Re,ai),lt&&z.fog===!0&&st.refreshFogUniforms(Re,lt),st.refreshMaterialUniforms(Re,z,gt,At,w.state.transmissionRenderTarget[y.id]),St.needsLights&&St.numLightProbeGrids>0){const re=S;let we=0;for(const g0 of w.state.lightProbeGridArray)g0.texture!==null&&(re.textures[we]=g0.texture,re.min[we]=g0.boundingBox.min,re.max[we]=g0.boundingBox.max,re.resolution[we]=g0.resolution,re.intensity[we]=g0.intensity,we++);for(const g0 in re)re[g0].length=we;Re.probesSH.value=re.textures,Re.probesMin.value=re.min,Re.probesMax.value=re.max,Re.probesResolution.value=re.resolution,Re.probesIntensity.value=re.intensity}gs.upload(F,lo(St),Re,Ut)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(gs.upload(F,lo(St),Re,Ut),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Yt.setValue(F,"center",H.center),Yt.setValue(F,"modelViewMatrix",H.modelViewMatrix),Yt.setValue(F,"normalMatrix",H.normalMatrix),Yt.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){const re=z.uniformsGroups;for(let we=0,g0=re.length;we<g0;we++){const uo=re[we];dt.update(uo,Ue),dt.bind(uo,Ue)}}return Ue}function Kc(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Zc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,U,W){const z=Ct.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ct.get(y.texture).__webglTexture=U,Ct.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const W=Ct.get(y);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,W=0){J=y,Y=U,G=W;let z=null,H=!1,lt=!1;if(y){const ct=Ct.get(y);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),ft.copy(y.viewport),vt.copy(y.scissor),Vt=y.scissorTest,at.viewport(ft),at.scissor(vt),at.setScissorTest(Vt),X=-1;return}else if(ct.__webglFramebuffer===void 0)Ut.setupRenderTarget(y);else if(ct.__hasExternalTextures)Ut.rebindTextures(y,Ct.get(y.texture).__webglTexture,Ct.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Lt=y.depthTexture;if(ct.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(y.width!==Lt.image.width||y.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(y)}}const _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(lt=!0);const Tt=Ct.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Tt[U])?z=Tt[U][W]:z=Tt[U],H=!0):y.samples>0&&Ut.useMultisampledRTT(y)===!1?z=Ct.get(y).__webglMultisampledFramebuffer:Array.isArray(Tt)?z=Tt[W]:z=Tt,ft.copy(y.viewport),vt.copy(y.scissor),Vt=y.scissorTest}else ft.copy(Rt).multiplyScalar(gt).round(),vt.copy(Qt).multiplyScalar(gt).round(),Vt=le;if(W!==0&&(z=I),at.bindFramebuffer(F.FRAMEBUFFER,z)&&at.drawBuffers(y,z),at.viewport(ft),at.scissor(vt),at.setScissorTest(Vt),H){const ct=Ct.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ct.__webglTexture,W)}else if(lt){const ct=U;for(let _t=0;_t<y.textures.length;_t++){const Tt=Ct.get(y.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,Tt.__webglTexture,W,ct)}}else if(y!==null&&W!==0){const ct=Ct.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,W)}X=-1};function ho(y){const U=Ct.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=de.textureFormatReadable(y.format),U.__typeReadable=de.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,W,z,H,lt,yt,ct=0){if(!(y&&y.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt]),Array.isArray(_t)&&(_t=_t[0]),_t){const Tt=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,_t);try{const Lt=y.textures[ct],Xt=Lt.format,bt=Lt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);const Gt=ho(Lt);if(Gt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-z&&W>=0&&W<=y.height-H&&F.readPixels(U,W,z,H,nt.convert(Xt),nt.convert(bt),lt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(y,U,W,z,H,lt,yt,ct=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(U>=0&&U<=y.width-z&&W>=0&&W<=y.height-H){const Tt=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,_t);const Lt=y.textures[ct],Xt=Lt.format,bt=Lt.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);const Gt=ho(Lt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(U,W,z,H,nt.convert(Xt),nt.convert(bt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);const se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Td(F,se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pe),F.deleteSync(se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,W=0){const z=Math.pow(2,-W),H=Math.floor(y.image.width*z),lt=Math.floor(y.image.height*z),yt=U!==null?U.x:0,ct=U!==null?U.y:0;Ut.setTexture2D(y,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,yt,ct,H,lt),at.unbindTexture()},this.copyTextureToTexture=function(y,U,W=null,z=null,H=0,lt=0){let yt,ct,_t,Tt,Lt,Xt,bt,Gt,pe;const se=y.isCompressedTexture?y.mipmaps[lt]:y.image;if(W!==null)yt=W.max.x-W.min.x,ct=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Tt=W.min.x,Lt=W.min.y,Xt=W.isBox3?W.min.z:0;else{const Yt=Math.pow(2,-H);yt=Math.floor(y.width*Yt),ct=Math.floor(y.height*Yt),y.isDataArrayTexture?_t=se.depth:y.isData3DTexture?_t=Math.floor(se.depth*Yt):_t=1,Tt=0,Lt=0,Xt=0}z!==null?(bt=z.x,Gt=z.y,pe=z.z):(bt=0,Gt=0,pe=0);const ee=nt.convert(U.format),Ne=nt.convert(U.type);let St;U.isData3DTexture?(Ut.setTexture3D(U,0),St=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ut.setTexture2DArray(U,0),St=F.TEXTURE_2D_ARRAY):(Ut.setTexture2D(U,0),St=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Be=at.getParameter(F.UNPACK_ROW_LENGTH),Jt=at.getParameter(F.UNPACK_IMAGE_HEIGHT),ri=at.getParameter(F.UNPACK_SKIP_PIXELS),Ue=at.getParameter(F.UNPACK_SKIP_ROWS),Dn=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,se.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Tt),at.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),at.pixelStorei(F.UNPACK_SKIP_IMAGES,Xt);const q0=y.isDataArrayTexture||y.isData3DTexture,ai=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const Yt=Ct.get(y),Re=Ct.get(U),l0=Ct.get(Yt.__renderTarget),re=Ct.get(Re.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,l0.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let we=0;we<_t;we++)q0&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(y).__webglTexture,H,Xt+we),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(U).__webglTexture,lt,pe+we)),F.blitFramebuffer(Tt,Lt,Tt+yt,Lt+ct,bt,Gt,bt+yt,Gt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Ct.has(y)){const Yt=Ct.get(y),Re=Ct.get(U);at.bindFramebuffer(F.READ_FRAMEBUFFER,O),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let l0=0;l0<_t;l0++)q0?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,H,Xt+l0):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,H),ai?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.__webglTexture,lt,pe+l0):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Re.__webglTexture,lt),H!==0?F.blitFramebuffer(Tt,Lt,Tt+yt,Lt+ct,bt,Gt,bt+yt,Gt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):ai?F.copyTexSubImage3D(St,lt,bt,Gt,pe+l0,Tt,Lt,yt,ct):F.copyTexSubImage2D(St,lt,bt,Gt,Tt,Lt,yt,ct);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ai?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(St,lt,bt,Gt,pe,yt,ct,_t,ee,Ne,se.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(St,lt,bt,Gt,pe,se.width,se.height,_t,ee,se.data):F.texSubImage3D(St,lt,bt,Gt,pe,yt,ct,_t,ee,Ne,se):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,lt,bt,Gt,yt,ct,ee,Ne,se.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,lt,bt,Gt,se.width,se.height,ee,se.data):F.texSubImage2D(F.TEXTURE_2D,lt,bt,Gt,yt,ct,ee,Ne,se);at.pixelStorei(F.UNPACK_ROW_LENGTH,Be),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Jt),at.pixelStorei(F.UNPACK_SKIP_PIXELS,ri),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),at.pixelStorei(F.UNPACK_SKIP_IMAGES,Dn),lt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(St),at.unbindTexture()},this.initRenderTarget=function(y){Ct.get(y).__webglFramebuffer===void 0&&Ut.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ut.setTextureCube(y,0):y.isData3DTexture?Ut.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ut.setTexture2DArray(y,0):Ut.setTexture2D(y,0),at.unbindTexture()},this.resetState=function(){Y=0,G=0,J=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return m0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const Pl="islandColony.showSigns",E3=3e4,vr=()=>Math.floor(Math.random()*2**31);class T3{constructor(t){N(this,"world");N(this,"modeV",{kind:"select"});N(this,"speedV",1);N(this,"sel",null);N(this,"pend",null);N(this,"roadDrag",null);N(this,"cover",null);N(this,"touch",!1);N(this,"showSigns",xh(Pl,!0));N(this,"photoHour",null);N(this,"hud");N(this,"audio",new Mh);N(this,"acc",0);N(this,"turned",null);N(this,"fixing",!1);N(this,"played");N(this,"session");N(this,"hiddenAt",0);N(this,"sinceSave",0);const e=fo(t);this.world=e??Vs.newGame(vr(),t),this.played=!!e,this.session=en(this.world)}get theme(){return yh[this.world.s.themeId]}mode(){return this.modeV}setMode(t){this.modeV=t,this.pend=null,this.fixing=!1,this.roadDrag=null,t.kind!=="select"&&(this.cover=null,this.sel=null),this.hud.refresh()}speed(){return this.speedV}setSpeed(t){this.speedV=t,this.hud.refresh()}selected(){return this.sel}select(t){var e;((e=this.pend)==null?void 0:e.kind)==="settle"&&!((t==null?void 0:t.kind)==="ship"&&t.id===this.pend.ship)&&(this.pend=null),this.sel=t,this.hud.refresh()}coverage(){return this.cover}setCoverage(t){t&&(this.sel=null,this.modeV.kind!=="select"&&this.setMode({kind:"select"})),this.cover=t,this.stale(),this.hud.refresh()}signsOn(){return this.showSigns}setSigns(t){this.showSigns=t;try{localStorage.setItem(Pl,t?"1":"0")}catch{}this.stale()}sfx(t){this.audio.sfx(t)}audioLevel(t){return this.audio.settings[t]}setAudioLevel(t,e){this.audio.unlock(),this.audio.setLevel(t,e)}setPhoto(t){this.photoHour=t?this.hour():null,t&&(this.select(null),this.setCoverage(null)),this.stale()}photoAt(){return this.photoHour??0}setPhotoHour(t){this.photoHour=t}hour(){return this.photoHour??Sh((this.world.s.tick+this.acc*po/1e3)/$l)}canTilt(){return!1}tilted(){return!1}toggleTilt(){}run(t){var n;let e=0;const i=this.world;if(this.speedV>0&&!this.hud.waiting&&!i.s.gameOver&&!((n=i.s.campaign)!=null&&n.dialogue)){this.acc+=t*this.speedV;const r=1e3/po;let a=0;for(;this.acc>=r&&a<40;)i.tick(),this.acc-=r,a++;a>=40&&(this.acc=0),e=Math.min(.25,t/1e3)*this.speedV}if(i.events.length){for(const r of i.events){this.hud.onEvent(r);const a=wh(r);a&&this.audio.sfx(a)}i.events=[]}return this.sinceSave+=t,this.sinceSave>E3&&this.save(),e}save(){if(this.played){mo(this.world.s.themeId,this.world);const t=en(this.world);t.tick>this.session.tick&&bh(this.world.s.themeId,{from:this.session,to:t,at:Date.now(),news:this.hud.newsTexts()})}this.sinceSave=0}watchPage(t){window.addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){this.save(),this.hiddenAt=Date.now();return}t();const e=this.played&&this.hiddenAt&&Date.now()-this.hiddenAt>Eh&&!this.hud.titleOpen?Th(this.world.s.themeId):null;e&&(this.hud.showRecap(e),this.session=en(this.world)),this.hiddenAt=0})}progress(t){return t!==this.world.s.themeId?jc(t):this.played?{day:this.world.day(),population:this.world.population()}:null}newGame(t,e=this.world.s.themeId){e!==this.world.s.themeId&&this.save(),th(e),this.open(Vs.newGame(vr(),e,t))}switchWorld(t){if(t===this.world.s.themeId){go(t);return}this.save(),this.open(fo(t)??Vs.newGame(vr(),t))}loadSlot(t){const e=eh(this.world.s.themeId,t);return!e||e.s.themeId!==this.world.s.themeId?!1:(this.open(e),!0)}growIslands(){if(!Ah(this.world))return 0;const t=this.world.s.themeId,e=Array.from({length:ih},(n,r)=>r+1).find(n=>!nh(t,n))??0,i=e&&sh(t,e,this.world)?e:0;return this.open(Rh(this.world)),i}open(t){if(this.world=t,this.played=!0,go(t.s.themeId),!this.shows(t.s.themeId)){this.session=en(t),mo(t.s.themeId,t),this.played=!1,this.reopen();return}this.session=en(t),this.cover=null,this.sel=null,this.acc=0,this.hud.worldChanged(),this.changed(),this.setMode({kind:"select"}),this.save()}currentIsland(){var a,o;const t=this.world;if(((a=this.sel)==null?void 0:a.kind)==="building"){const l=t.building(this.sel.id);if(l&&l.owner===ae)return t.islandOf(l)}if(((o=this.sel)==null?void 0:o.kind)==="ship"){const l=t.ship(this.sel.id),c=l?t.dockedIsland(l):-1;if(c>=0)return c}const e=this.middle(),i=t.islandAt(Math.floor(e.x),Math.floor(e.y));if(i>=0&&t.colony(i))return i;let n=t.s.home,r=1/0;for(const l of t.s.colonies){const c=t.islandCentre(l.island),h=Math.hypot(c.x-e.x,c.y-e.y);h<r&&(r=h,n=l.island)}return n}doFix(t){const e=this.world;if(t.kind==="panel"||t.kind==="locked")return;const i=e.building(t.id);if(!i)return;const n=(a,o)=>{this.focus(a-1,o-1),this.hud.refresh()};if(t.kind==="select"){this.select({kind:"building",id:i.id}),this.focus(i.x,i.y);return}if(t.kind==="move"){this.setMode({kind:"move",id:i.id,type:i.type}),this.focus(i.x,i.y);return}if(t.kind==="road"){const a=e.roadToJoin(i.id);if(!a){this.focus(i.x,i.y),this.hud.toast(e.isConnected(i.id)?"It is joined now.":"A road can’t get there. Try moving the building.");return}this.setMode({kind:"build",type:"road"}),this.pend={kind:"road",...a},this.fixing=!0,n((a.from.x+a.to.x+1)/2,(a.from.y+a.to.y+1)/2);return}const r=Ch(e,t.type,e.islandOf(i),t.id);if(this.setMode({kind:"build",type:t.type}),!r){this.hud.toast("There is no good free spot for it here. Clear some room, or pick a place yourself."),this.focus(i.x,i.y);return}this.planAt(t.type,r.x,r.y),this.fixing=!0,n(r.x+be[t.type].w/2,r.y+be[t.type].h/2)}planAt(t,e,i,n){const r=n?this.world.building(n):void 0;this.pend={kind:"building",type:t,x:e,y:i,move:n,turn:r?r.facing??0:this.turned??this.facing(t,e,i)}}slidePlan(t){var i;if(((i=this.pend)==null?void 0:i.kind)!=="building")return;const e=this.world.anchorFor(this.pend.type,t.x,t.y);e.x===this.pend.x&&e.y===this.pend.y||(this.pend={...this.pend,x:e.x,y:e.y,turn:this.pend.move||this.turned!==null?this.pend.turn:this.facing(this.pend.type,e.x,e.y)},this.hud.refresh())}canTurn(){var i;const t=this.pend,e=((i=this.sel)==null?void 0:i.kind)==="building"?this.world.building(this.sel.id):void 0;return(t==null?void 0:t.kind)==="building"?this.turnable(t.type,t.move?this.world.building(t.move):void 0):!!e&&e.owner===ae&&this.turnable(e.type,e)}turn(){var t;if(this.canTurn()){if(((t=this.pend)==null?void 0:t.kind)==="building")this.pend={...this.pend,turn:this.pend.turn+1},this.pend.move||(this.turned=this.pend.turn%4);else if(this.sel){const e=this.world.building(this.sel.id);e.facing=((e.facing??0)+1)%4}this.hud.refresh()}}undo(){const t=this.world.undoable();if(!t||!this.world.undo())return;const e=this.theme.buildings[t.type].name;this.sel=null,this.audio.sfx("demolish"),this.hud.toast(t.kind==="move"?`The ${e} is back where it was.`:`Took back the ${e}${t.n>1?` (${t.n})`:""}. You got the full price back.`),this.hud.refresh()}isRoadMode(){return this.modeV.kind==="build"&&this.modeV.type==="road"}cancelOrExit(){if(this.pend){this.cancelPending();return}this.setMode({kind:"select"}),this.select(null)}insidePending(t){const e=this.pend;if(!e||e.kind!=="building")return!1;const i=be[e.type],n=i.w===1?.6:.25;return t.x>=e.x-n&&t.x<e.x+i.w+n&&t.y>=e.y-n&&t.y<e.y+i.h+n}buildRoad(t,e){const i=this.world,n=i.roadRoute(t,e);if(!n)return this.hud.toast("A road can’t reach there."),this.audio.sfx("error"),0;let r=0;return i.asOneStep("road",t.x,t.y,()=>{var a;for(const o of n.tiles){if(((a=i.buildingAt(o.x,o.y))==null?void 0:a.type)==="road")continue;const l=i.place("road",o.x,o.y);if(l.ok)r++;else{this.hud.toast(nn(this.theme,l.code,l.good)),this.audio.sfx("error");break}}}),r&&(this.audio.sfx("build"),this.hud.refresh()),r}pending(){const t=this.pend,e=this.world;if(!t)return null;if(t.kind==="settle"){const r=e.ship(t.ship);return r?{kind:"settle",ok:!0,island:t.island,ship:r.id}:null}if(t.kind==="road"){const r=e.roadRoute(t.from,t.to),a=((r==null?void 0:r.newTiles)??0)*(be.road.cost.gold??0);return{kind:"road",ok:!!r&&r.newTiles>0&&e.s.gold>=a,tiles:(r==null?void 0:r.newTiles)??0,cost:{gold:a},reason:r?e.s.gold<a?`Not enough ${this.theme.gold}.`:void 0:"A road can’t reach there."}}const i=t.move?e.building(t.move):void 0;if(t.move&&!i)return null;const n=i?e.canMove(i.id,t.x,t.y):e.canPlace(t.type,t.x,t.y);return{kind:"building",type:t.type,ok:n.ok,move:!!i,cost:i?{}:be[t.type].cost,reason:n.ok?void 0:nn(this.theme,n.code,n.good),efficiency:e.estimateEfficiency(t.type,t.x,t.y,i),homes:be[t.type].serviceRadius?e.homesInReach(t.type,t.x,t.y,i==null?void 0:i.level).length:null,island:e.islandAt(t.x,t.y),warn:xo(e,this.theme,t.type,t.x,t.y,t.move)}}confirmPending(){const t=this.pend,e=this.world;if(t){if(t.kind==="settle")this.pend=null,e.settle(t.ship,t.x,t.y)?this.hud.toast(`Setting sail for ${this.hud.islandLabel(t.island)}.`):(this.hud.toast("Your ship can’t land there any more."),this.audio.sfx("error"));else if(t.kind==="road"){if(this.pend=null,this.buildRoad(t.from,t.to),this.fixing){this.setMode({kind:"select"});return}}else if(t.move){const i=e.building(t.move),n=e.move(t.move,t.x,t.y);if(this.audio.sfx(n.ok?"build":"error"),!n.ok){this.hud.toast(nn(this.theme,n.code,n.good));return}i&&(i.facing=t.turn%4),this.setMode({kind:"select"});return}else{const i=e.place(t.type,t.x,t.y);if(this.audio.sfx(i.ok?"build":"error"),!i.ok){this.hud.toast(nn(this.theme,i.code,i.good));return}if(e.building(i.id).facing=t.turn%4,this.pend=null,t.type==="depot"||this.fixing){const n=this.fixing&&be[t.type].kind!=="shipyard"&&!e.isConnected(i.id);this.setMode({kind:"select"}),n&&e.roadToJoin(i.id)&&this.doFix({kind:"road",id:i.id});return}}this.hud.refresh()}}askSettle(t,e,i){const n=this.world.settleSpot(t,e,i);return n?(this.pend={kind:"settle",ship:t,x:n.x+.5,y:n.y+.5,island:n.island},this.hud.refresh(),!0):!1}cancelPending(){if(this.pend=null,this.fixing){this.setMode({kind:"select"});return}this.hud.refresh()}tap(t,e){var h,p,u,d,m;const i=this.world,n=this.modeV,r={x:Math.floor(t.x),y:Math.floor(t.y)};if(n.kind==="build"){if(n.type==="road"){if(!this.touch){this.buildRoad(r,r);return}const f=this.pend;this.pend=(f==null?void 0:f.kind)==="road"?{kind:"road",from:f.from,to:r}:{kind:"road",from:r,to:r},this.hud.refresh();return}const x=i.anchorFor(n.type,t.x,t.y);if(!this.touch&&!this.pend){const f=xo(i,this.theme,n.type,x.x,x.y),g=this.turned??this.facing(n.type,x.x,x.y),_=i.place(n.type,x.x,x.y);this.audio.sfx(_.ok?"build":"error"),_.ok&&(i.building(_.id).facing=g),_.ok?f?this.hud.toast(f):n.type==="depot"&&this.setMode({kind:"select"}):this.hud.toast(nn(this.theme,_.code,_.good)),this.hud.refresh();return}if(this.insidePending(t)){this.confirmPending();return}this.planAt(n.type,x.x,x.y),this.hud.refresh();return}if(n.kind==="move"){if(this.insidePending(t)){this.confirmPending();return}const x=i.anchorFor(n.type,t.x,t.y),f=((h=this.pend)==null?void 0:h.kind)==="building"?this.pend.turn:void 0;this.planAt(n.type,x.x,x.y,n.id),f!==void 0&&((p=this.pend)==null?void 0:p.kind)==="building"&&(this.pend.turn=f),this.hud.refresh();return}const a=e??(i.isSeen(r.x,r.y)?i.buildingAt(r.x,r.y):void 0);if(n.kind==="demolish"){if(!a||a.owner!==ae)return;if(a.type==="depot"){this.hud.toast("The depot cannot be demolished.");return}const x=()=>{i.demolish(a.id)&&this.audio.sfx("demolish")};a.type==="road"?x():this.hud.askDemolish(a,x);return}const o=i.shipAt(t.x,t.y);if(o){const x=((u=this.sel)==null?void 0:u.kind)==="ship"?i.ship(this.sel.id):void 0;if((x==null?void 0:x.owner)===ae&&x.type==="warship"&&(o.type==="raider"||o.type==="rivalWarship")&&i.moveShip(x.id,Math.round(o.x),Math.round(o.y))){this.hud.toast(o.type==="raider"&&((d=i.s.raider)==null?void 0:d.status)==="demand"?"Sailing up to them. The fight starts once you refuse to pay.":"Sailing in to fight."),this.hud.refresh();return}this.select({kind:"ship",id:o.id});return}const l=((m=this.sel)==null?void 0:m.kind)==="ship"?i.ship(this.sel.id):void 0;if(l&&i.battleOf(l)){this.hud.toast("Its soldiers are fighting ashore. Retreat first to sail away.");return}if(l&&l.owner===ae){this.pend=null;const x=(f,g,_)=>i.moveShip(l.id,f,g)?(this.hud.toast(_),this.hud.refresh(),!0):!1;if((a==null?void 0:a.type)==="depot"&&a.owner===ae){if(x(a.x,a.y,`Sailing to ${this.hud.islandLabel(i.islandOf(a))}.`))return}else if(!a||a.type==="road"){if(this.askSettle(l.id,t.x,t.y))return;const f=i.isSeen(r.x,r.y)?i.islandAt(r.x,r.y):-1,g=f>=0&&!i.colony(f)&&!i.rivalOn(f);if(x(t.x,t.y,g&&l.type!=="trader"?`Sailing there. Only a ${this.theme.ships.trader.name} can settle a new island.`:"Sailing there."))return;if(i.isSea(r.x,r.y)){this.hud.toast("Your ship can’t find a way there.");return}}}if(!a&&!this.sel){const x=wa(i),f=(_,E)=>!!_&&Math.hypot(_.x+.5-t.x,_.y+.5-t.y)<E,g=f(x.mystery,1.6)?"Something is glowing under the water. Sail a ship there to find out what.":f(x.captain.hideout,1.8)?`The raiders’ hideout. Sail a ${this.theme.ships.warship.name} with soldiers next to it and attack.`:x.treasure&&x.treasure.clue>=3&&f(x.treasure,1.4)?"The treasure is buried here. Send any ship close by.":x.finds.some(_=>!_.done&&i.isSeen(_.x,_.y)&&f(_,1.5))?"There is something here. Sail any ship close to this shore to look.":"";if(g){this.hud.toast(g);return}}const c=!a&&!this.sel&&i.isSea(r.x,r.y)?this.nameAt(t):-1;if(c>=0){this.hud.askRename(c);return}this.select(a&&a.type!=="road"?{kind:"building",id:a.id}:null)}}const A3={v:7957,i:34221,box:1.5},R3={v:7503,i:40086,box:1.5},C3={v:3473,i:16803,box:1.5},P3={v:4056,i:18483,box:1.5},L3={fountain:A3,garden:R3,lantern:C3,statue:P3},D3=""+new URL("decor-DORLDSMt.bin",import.meta.url).href,I3=""+new URL("kinds-coast-D2KnszJZ.bin",import.meta.url).href,N3={file:"coast_barracks_l1.c5dbf710",w:512,h:640,v:420,high:.75,small:[[-.398,.002,-.688,2,262,68,90,.5,.9009,.4972],[.062,.004,-.636,74,262,71,90,.5,.8969,.4972],[.203,0,.242,2,457,48,34,.5,.8082,.1878],[-.068,0,.619,2,415,59,38,.5,.9737,.2099],[-.488,0,.543,369,262,62,64,.5,.9844,.3536],[.367,0,.43,2,594,22,25,.5,.92,.1381],[.279,.003,-.451,482,561,20,28,.5,.8871,.1547],[.209,0,-.299,28,594,23,25,.5,.8592,.1381],[-.144,.001,-.294,162,356,42,52,.5,.8885,.2873],[.601,.003,.466,452,356,53,40,.5,.822,.221]]},U3={file:"coast_barracks_l2.6681144e",w:640,h:736,v:948,high:.914,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,65,473,48,34,.5,.8082,.1878],[-.068,0,.619,2,473,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,163,623,22,25,.5,.92,.1381],[.279,.003,-.451,108,623,20,28,.5,.8871,.1547],[.209,0,-.299,189,623,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,132,623,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.344,.855,-.063,337,333,38,46,.1053,.9783,.2541]]},F3={file:"coast_barracks_l3.0d8900c3",w:640,h:736,v:1062,high:1.097,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,2,471,48,34,.5,.8082,.1878],[-.068,0,.619,489,428,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,189,617,22,25,.5,.92,.1381],[.279,.003,-.451,559,581,20,28,.5,.8871,.1547],[.209,0,-.299,215,617,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,158,617,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.648,1.104,-.07,583,581,35,28,.1143,.9643,.1547]]},O3={file:"coast_bathhouse_l1.9908c04f",w:512,h:640,v:654,high:.804,small:[[-.023,.002,-.548,220,332,34,42,.5,.8848,.232],[-.162,.001,-.577,217,547,25,29,.5,.8703,.1602],[-.003,.003,-.404,246,547,20,23,.5,.8626,.1271],[.416,.001,-.53,434,506,49,34,.5,.8047,.1878]]},k3={file:"coast_bathhouse_l2.3d5aab55",w:576,h:672,v:756,high:1.029,small:[[-.159,.002,-.669,304,2,52,81,.5,.9136,.4475],[-.116,.002,-.454,73,597,18,23,.5,.873,.1271],[.377,.004,-.306,366,262,46,50,.5,.8744,.2762],[.641,.001,-.336,223,556,16,24,.5,.8883,.1326],[.767,.004,-.228,416,262,46,50,.5,.8744,.2762],[.588,.001,.095,526,597,25,19,.5,.8021,.105],[.81,0,.252,198,624,16,18,.5,.8511,.0994],[.506,.294,.779,481,597,41,20,.5,.716,.1105],[-.317,0,-.816,95,597,18,21,.5,.861,.116],[.91,.37,-.402,199,556,20,35,.5,.9429,.1933]]},B3={file:"coast_bathhouse_l3.daf6603c",w:640,h:672,v:864,high:1.033,small:[[-.822,0,-.596,132,580,23,26,.5,.8646,.1436],[-.803,.003,-.486,294,610,20,19,.5,.8337,.105],[-.807,.004,-.162,416,468,30,36,.5,.8789,.1989],[-.808,.002,.402,59,468,34,37,.5,.8692,.2044],[-.834,.004,.623,11,468,30,38,.5,.8853,.2099],[.05,.055,-.421,159,580,17,23,.5,.8783,.1271],[.098,.001,-.348,318,610,16,19,.5,.8589,.105],[.188,.002,-.306,568,580,18,21,.5,.861,.116],[.376,.003,.866,97,468,28,37,.5,.8886,.2044],[.508,.001,.859,575,468,24,35,.5,.896,.1933],[.675,.002,.837,82,510,27,31,.5,.871,.1713],[.025,.003,.842,180,580,20,23,.5,.8626,.1271],[.12,.003,.86,590,580,19,21,.5,.8552,.116],[-.55,.001,.863,449,262,42,52,.5,.8885,.2873],[-.226,0,.875,188,362,40,51,.5,.891,.2817],[.672,1.091,-.672,271,547,61,28,.0656,.9643,.1547]]},z3={file:"coast_clinic_l1.919e74f3",w:576,h:672,v:285,high:.887,small:[[-.818,0,-.201,80,568,23,23,.5,.847,.1271],[-.827,.002,-.102,174,568,18,17,.5,.8282,.0939],[-.684,.004,.29,491,512,29,39,.5,.8913,.2154],[.112,0,.002,57,568,19,24,.5,.8733,.1326],[.208,.003,.839,129,568,20,21,.5,.8495,.116],[.563,.002,.851,107,568,18,23,.5,.873,.1271],[-.586,.07,-.098,153,568,17,21,.5,.8667,.116],[-.649,.069,-.097,196,568,15,15,.5,.8293,.0829],[-.086,.069,-.023,354,512,42,40,.5,.855,.221],[-.035,.073,.578,298,450,71,55,.5,.8313,.3038],[.719,.804,-.438,2,568,51,31,.0784,.9677,.1713]]},G3={file:"coast_clinic_l2.451b36d0",w:640,h:736,v:537,high:1.161,small:[[-.826,0,-.193,249,617,23,23,.5,.847,.1271],[-.835,.002,-.095,223,649,18,17,.5,.8282,.0939],[-.688,0,.293,445,568,29,39,.5,.8913,.2154],[.104,0,.009,226,617,19,24,.5,.8733,.1326],[.201,.003,.846,178,649,20,21,.5,.8495,.116],[.556,.002,.859,276,617,18,23,.5,.873,.1271],[-.593,.07,-.09,202,649,17,21,.5,.8667,.116],[-.657,.069,-.089,245,649,15,15,.5,.8293,.0829],[-.094,.069,-.016,308,568,42,40,.5,.855,.221],[-.042,.073,.585,487,450,71,55,.5,.8313,.3038],[-.91,.001,-.387,50,568,58,42,.5,.8162,.232],[.711,.804,-.43,478,568,51,31,.0784,.9677,.1713]]},H3={file:"coast_clinic_l3.aa185f3d",w:640,h:768,v:801,high:1.161,small:[[-.811,0,-.209,527,617,23,23,.5,.847,.1271],[-.819,.002,-.11,574,658,18,17,.5,.8282,.0939],[-.672,0,.277,596,568,29,39,.5,.8913,.2154],[.119,0,-.006,504,617,19,24,.5,.8733,.1326],[.216,.003,.831,410,658,20,21,.5,.8495,.116],[.571,.002,.843,554,617,18,23,.5,.873,.1271],[-.078,.069,-.031,458,568,42,40,.5,.855,.221],[.063,0,.48,487,450,71,55,.5,.8313,.3038],[-.894,.001,-.403,137,568,58,42,.5,.8162,.232],[.727,.804,-.445,149,617,51,30,.0784,.9667,.1657]]},V3={file:"coast_depot_l2.929c0e25",w:640,h:640,v:534,high:1.107,small:[[-.483,.003,.116,312,511,28,31,.5,.8671,.1713],[-.306,.001,.138,124,463,41,42,.5,.8648,.232],[-.055,.004,.122,384,511,21,29,.5,.8869,.1602],[.059,.002,.144,154,511,26,32,.5,.8788,.1768],[.217,.004,.143,120,511,30,33,.5,.8679,.1823],[.437,.115,.141,12,549,18,22,.5,.8673,.1215],[.535,.113,.161,489,511,16,24,.5,.8883,.1326],[.428,.114,.337,509,511,24,24,.5,.8483,.1326],[.538,.115,.556,2,511,34,34,.5,.8576,.1878],[.689,.115,.534,398,463,27,40,.5,.9,.221],[.698,.116,.794,40,511,36,34,.5,.8506,.1878],[.463,.117,.826,184,511,44,32,.5,.8113,.1768],[-.381,.115,.623,537,511,26,24,.5,.8383,.1326],[-.148,.115,.636,334,2,67,103,.5,.9146,.569],[-.102,1.104,-.383,65,408,49,47,.0816,.9787,.2596]]},W3={file:"coast_depot_l3.c3b9e3fa",w:640,h:736,v:903,high:1.462,small:[[.784,.129,.732,262,2,82,117,.5,.9094,.6463],[-.696,.004,-.753,42,640,21,24,.5,.8633,.1326],[-.517,.001,-.792,67,640,17,24,.5,.8833,.1326],[-.733,.004,-.619,82,604,22,27,.5,.8741,.1492],[-.767,.003,-.058,154,640,19,22,.5,.8618,.1215],[-.682,.004,.104,88,640,22,24,.5,.8583,.1326],[-.559,.004,.149,110,553,29,42,.5,.899,.232],[-.549,.004,.268,142,604,22,26,.5,.8692,.1436],[-.498,.001,.369,168,604,25,26,.5,.8554,.1436],[-.158,0,.182,537,553,54,34,.5,.7871,.1878],[-.238,.129,.863,2,604,50,32,.5,.7888,.1768],[.392,.129,.901,263,553,49,40,.5,.834,.221],[.713,.133,.315,197,604,29,25,.5,.8304,.1381],[.703,.133,.508,108,604,30,27,.5,.8385,.1492],[.309,.133,.566,56,604,22,29,.5,.8828,.1602],[.199,1.422,-.441,316,553,39,39,.1026,.9744,.2154]]},X3={file:"coast_farm_l2.96a7da2f",w:640,h:736,v:732,high:1.21,small:[[-.539,.004,.199,82,578,39,40,.5,.864,.221],[-.722,.002,.191,193,624,34,28,.5,.8271,.1547],[.101,.004,.184,330,578,29,33,.5,.8715,.1823],[-.133,.003,.684,289,578,37,34,.5,.8471,.1878],[-.643,0,.701,396,517,71,44,.5,.9773,.2431],[.018,.002,.649,529,360,85,74,.5,.8519,.4088],[-.11,.002,.489,471,517,27,44,.5,.9091,.2431],[-.699,1.014,-.418,502,517,48,43,.9167,.9767,.2375]]},q3={file:"coast_farm_l3.79385731",w:640,h:768,v:870,high:1.238,small:[[-.539,.004,.199,196,542,39,40,.5,.864,.221],[-.758,0,.227,38,626,36,28,.5,.9643,.1547],[.093,.004,.192,391,542,29,34,.5,.8753,.1878],[-.129,0,.68,212,589,37,33,.5,.8424,.1823],[.011,.002,.657,189,461,85,74,.5,.8519,.4088],[-.103,.002,.481,602,461,27,44,.5,.9091,.2431],[.637,.982,-.41,2,542,46,43,.087,.9767,.2375]]},Y3={file:"coast_fibreFarm_l2.c4482a58",w:576,h:704,v:522,high:1.171,small:[[-.84,.004,-.757,439,506,29,46,.5,.9078,.2541],[-.803,.003,-.611,499,559,28,32,.5,.8712,.1768],[-.793,.001,-.192,143,600,24,30,.5,.8787,.1657],[-.779,.001,-.085,109,635,17,20,.5,.86,.1105],[-.673,.003,.005,419,600,19,21,.5,.8552,.116],[-.874,.002,.601,443,439,60,52,.5,.8469,.2873],[-.59,.003,.618,45,559,37,36,.5,.8556,.1989],[-.848,.003,.86,528,506,37,39,.5,.8667,.2154],[-.166,.004,.01,365,600,22,24,.5,.8583,.1326],[-.14,.001,.429,391,600,24,23,.5,.8417,.1271],[.549,.001,.447,278,600,25,29,.5,.8703,.1602],[.059,.001,.863,307,600,24,28,.5,.87,.1547],[.204,.002,.866,335,600,26,28,.5,.8614,.1547],[.574,.004,.859,2,559,39,37,.5,.853,.2044],[.819,.003,.872,442,600,19,21,.5,.8552,.116],[-.554,.002,.015,86,559,18,36,.5,.9189,.1989],[-.511,.002,.901,472,506,52,42,.5,.8333,.232],[.058,.003,.22,242,506,69,49,.5,.8155,.2707],[.059,.001,.66,315,506,74,48,.5,.7992,.2652],[.54,.001,.64,393,506,42,47,.5,.8766,.2596]]},$3={file:"coast_fibreFarm_l3.56c067c5",w:640,h:704,v:732,high:1.253,small:[[-.802,.002,-.764,69,350,51,62,.5,.889,.3425],[-.849,.001,-.592,558,524,33,31,.5,.8477,.1713],[-.858,.004,-.4,595,524,30,31,.5,.8594,.1713],[-.836,0,-.203,484,524,32,33,.5,.8606,.1823],[-.656,0,-.508,440,524,40,34,.5,.8365,.1878],[-.616,.002,-.36,379,599,18,22,.5,.8673,.1215],[-.565,.004,-.107,322,599,22,23,.5,.8522,.1271],[-.418,0,-.051,319,420,48,44,.5,.8518,.2431],[-.205,0,-.057,401,599,23,22,.5,.84,.1215],[.148,.003,-.034,570,626,19,19,.5,.84,.105],[.156,.003,.192,329,565,37,25,.5,.792,.1381],[.147,.001,.592,247,524,49,36,.5,.8156,.1989],[.366,.002,.856,348,599,27,23,.5,.8261,.1271],[.527,.004,.875,352,524,39,35,.5,.8446,.1933],[.719,.002,.898,370,565,26,25,.5,.8448,.1381],[-.859,.002,.32,520,524,34,32,.5,.8488,.1768],[-.607,.002,.4,264,420,51,45,.5,.8471,.2486],[-.908,.001,.568,395,524,41,35,.5,.8377,.1933],[-.854,.004,.823,422,420,46,43,.5,.854,.2375],[-.653,.004,.852,371,420,47,44,.5,.8545,.2431],[-.465,.004,.743,2,350,63,66,.5,.8739,.3646],[-.258,0,.875,400,565,32,25,.5,.816,.1381],[.359,1.199,-.5,300,524,48,36,.0833,.9722,.1989]]},K3={file:"coast_fireStation_l1.0e86e874",w:576,h:608,v:486,high:1.533,small:[[.031,.714,-.313,350,432,56,46,.5,.9783,.2541],[-.582,.001,-.45,262,2,66,154,.5,.9436,.8507],[-.699,.004,.242,234,262,97,80,.5,.845,.4419],[-.603,.001,.56,477,432,33,41,.5,.8849,.2265],[-.436,0,-.311,179,500,33,40,.5,.975,.221],[-.426,.005,.703,464,500,31,34,.5,.8682,.1878],[-.225,.003,.718,424,500,36,35,.5,.8549,.1933],[.44,.002,.79,282,353,85,75,.5,.8539,.4143],[-.09,1.518,-.105,410,432,63,46,.0635,.9783,.2541]]},Z3={file:"coast_fireStation_l2.b46d3bce",w:576,h:672,v:648,high:1.765,small:[[-.666,.005,-.318,262,2,56,184,.5,.9593,1.0165],[-.297,.005,.066,281,262,31,87,.5,.9485,.4806],[-.604,.003,-.146,340,262,36,84,.5,.9395,.464],[-.25,.004,.129,160,563,21,26,.5,.8738,.1436],[-.349,.001,.376,434,507,25,29,.5,.8703,.1602],[-.161,.079,.329,168,594,19,21,.5,.8552,.116],[-.325,.003,.493,191,594,19,21,.5,.8552,.116],[.485,.001,.507,137,440,66,60,.5,.8553,.3315],[.871,.004,.281,207,440,39,59,.5,.9078,.3259],[.499,.002,.833,56,359,85,74,.5,.8519,.4088],[.291,.542,-.209,551,563,19,23,.5,.9565,.1271],[.375,.542,-.188,318,507,22,34,.5,.9706,.1878],[.5,.542,-.156,408,507,22,31,.5,.9677,.1713],[.098,1.678,-.34,463,507,50,29,.08,.9655,.1602]]},J3={file:"coast_fireStation_l3.95d96c3f",w:640,h:672,v:900,high:1.607,small:[[-.844,.004,.176,2,451,47,43,.5,.8512,.2375],[-.881,.005,.561,540,397,56,44,.5,.83,.2431],[-.881,0,-.608,484,574,15,19,.5,.8653,.105],[-.894,.001,-.356,486,397,50,46,.5,.853,.2541],[.243,.001,.843,134,599,16,18,.5,.8511,.0994],[.326,0,.849,277,599,15,17,.5,.8494,.0939],[.539,.004,.856,315,599,13,16,.5,.855,.0884],[.642,.004,.85,332,599,14,15,.5,.8373,.0829],[-.345,.001,.865,441,536,41,27,.5,.7896,.1492],[-.48,0,-.105,438,574,20,20,.5,.95,.1105],[-.477,0,.023,462,574,18,20,.5,.95,.1105],[-.479,0,.146,290,574,19,21,.5,.9524,.116],[-.48,0,.27,313,574,20,21,.5,.9524,.116],[-.479,0,.381,154,599,19,18,.5,.9444,.0994],[-.169,.002,.29,20,536,59,34,.5,.7694,.1878],[.134,.004,-.049,486,536,30,26,.5,.8323,.1436],[.361,0,-.115,296,599,15,17,.5,.8494,.0939],[.414,.395,-.352,267,536,50,32,.5,.9688,.1768],[-.686,.395,-.592,529,536,21,23,.5,.9565,.1271],[-.563,.395,-.578,554,536,18,23,.5,.9565,.1271],[.541,.395,-.1,53,451,41,42,.5,.9286,.232],[.59,.395,.184,397,451,42,35,.5,.9143,.1933],[.203,.395,-.328,337,574,16,21,.5,.9524,.116],[-.529,.395,-.217,357,574,17,21,.5,.9524,.116],[-.211,1.601,-.414,98,451,49,42,.0816,.9762,.232]]},Q3={file:"coast_fishery_l2.65549b09",w:576,h:640,v:594,high:.947,small:[[-.42,.001,-.381,182,403,49,51,.5,.8698,.2817],[-.854,.004,.01,222,459,46,48,.5,.8692,.2652],[-.735,.004,-.637,262,2,97,102,.5,.8784,.5635],[-.881,.004,-.377,432,511,38,29,.5,.8166,.1602],[-.293,.004,-.195,526,459,21,41,.5,.92,.2265],[.248,0,-.041,235,403,23,50,.5,.9296,.2762],[-.175,.003,-.028,514,511,36,28,.5,.8186,.1547],[-.303,.004,-.08,293,555,22,20,.5,.83,.1105],[.46,.003,.466,240,555,19,21,.5,.8552,.116],[.665,.002,.812,2,403,68,52,.5,.8285,.2873],[-.816,.001,.425,376,262,58,61,.5,.8734,.337],[-.865,.004,.623,2,511,64,40,.5,.789,.221],[-.733,.004,.772,72,555,22,24,.5,.8583,.1326],[-.859,.002,.804,263,555,26,21,.5,.8152,.116],[-.183,0,.746,438,341,90,54,.5,.7859,.2983],[.656,.906,-.531,474,511,36,29,.1111,.9655,.1602]]},j3={file:"coast_fishery_l3.b9c8f7f1",w:576,h:672,v:726,high:1.228,small:[[.785,.657,-.34,129,348,58,67,.5,.9104,.3701],[-.829,.002,-.714,492,262,51,75,.5,.9083,.4143],[-.539,.004,-.722,78,348,47,69,.5,.9072,.3812],[-.364,.002,-.686,2,423,35,55,.5,.9098,.3038],[-.756,.004,-.158,408,262,80,76,.5,.8637,.4198],[-.748,.004,.178,2,348,72,71,.5,.8676,.3922],[-.827,.002,.398,388,423,60,44,.5,.8191,.2431],[-.861,.001,.552,297,566,17,21,.5,.8667,.116],[-.799,.003,.768,452,423,62,44,.5,.8136,.2431],[-.522,.004,.78,191,348,80,65,.5,.8406,.3591],[-.099,.001,-.045,476,529,25,25,.5,.8496,.1381],[.06,.003,-.076,318,566,20,21,.5,.8495,.116],[-.079,.004,-.214,538,482,29,34,.5,.8753,.1878],[-.13,.001,-.358,140,423,17,50,.5,.944,.2762],[-.231,.003,-.663,182,566,19,24,.5,.8733,.1326],[.371,.001,-.059,269,566,24,23,.5,.8417,.1271],[.502,.001,-.022,228,529,33,31,.5,.8477,.1713],[.368,.002,.374,390,529,34,28,.5,.8271,.1547],[.545,.001,.396,345,529,41,30,.5,.8107,.1657],[.829,.003,.366,428,529,44,26,.5,.7677,.1436],[.841,.081,.8,275,348,38,62,.5,.9142,.3425],[.527,1.193,-.535,436,566,43,19,.093,.9474,.105]]},t4={file:"coast_grandTemple_l1.c96c1006",w:832,h:960,v:840,high:1.792,small:[[-.044,.002,-.632,558,2,27,150,.5,.9733,.8286],[.028,.002,.722,528,2,26,152,.5,.9745,.8397],[-.194,.003,-.236,94,844,28,29,.5,.8579,.1602],[-.185,.002,.274,126,844,27,29,.5,.8621,.1602],[-.403,.002,-1.116,9,844,27,30,.5,.8667,.1657],[-.253,.003,-1.107,714,801,28,35,.5,.8823,.1933],[-.528,.002,-.85,458,617,93,50,.5,.7616,.2762],[-.504,0,.902,637,617,48,48,.5,.9792,.2652]]},e4={file:"coast_grandTemple_l2.33055dd4",w:896,h:1056,v:834,high:1.968,small:[[-.379,.001,-.543,583,390,24,93,.5,.9609,.5138],[-.397,.003,.389,551,390,28,95,.5,.9566,.5248],[-.079,.129,-.46,546,879,32,41,.5,.8878,.2265],[.067,0,.215,618,879,32,39,.5,.8821,.2154],[.448,.001,.517,642,929,25,26,.5,.8554,.1436],[-1.031,0,.625,582,879,32,40,.5,.975,.221],[-1.006,0,.838,654,879,33,38,.5,.9737,.2099],[-.875,0,1.031,468,929,32,30,.5,.9667,.1657],[-.645,0,1.09,245,657,42,57,.5,.9825,.3149],[-.369,0,1.131,822,513,41,62,.5,.9839,.3425],[.379,1.276,-.465,671,929,54,24,.9259,.9583,.1326]]},i4={file:"coast_grandTemple_l3.457b087d",w:896,h:1120,v:1626,high:1.946,small:[[-1.292,.019,-.462,539,482,17,72,.5,.9611,.3977],[-1.291,.046,.295,132,482,17,73,.5,.9616,.4033],[.154,.004,-.529,634,853,14,42,.5,.9419,.232],[.074,.004,.266,671,853,13,41,.5,.9434,.2265],[-.392,0,.287,652,853,15,42,.5,.939,.232],[.411,.003,-1.021,188,1015,20,28,.5,.8871,.1547],[.468,.003,-.917,212,1015,19,27,.5,.8874,.1492],[.382,.004,.356,379,1015,21,26,.5,.8738,.1436],[.485,.218,-.524,440,1015,24,24,.5,.8483,.1326],[.533,.217,.322,666,1015,23,23,.5,.847,.1271],[.316,.004,-.523,424,853,29,45,.5,.9058,.2486],[.004,0,-.906,487,853,37,44,.5,.8818,.2431],[-.237,.004,-.951,120,946,22,32,.5,.8938,.1768],[.408,.004,.147,768,853,30,39,.5,.8882,.2154],[-.313,0,.656,152,853,38,49,.5,.9796,.2707],[0,0,.656,528,853,36,43,.5,.9767,.2375],[.977,1.952,-.195,654,906,60,34,.0667,.9706,.1878]]},n4={file:"coast_herbGarden_l1.6a4d8c3e",w:512,h:608,v:474,high:1.148,small:[[.258,.415,.258,135,446,22,47,.5,.9787,.2596],[.254,.491,.41,187,446,16,45,.5,.9778,.2486],[.414,.357,.852,161,446,22,46,.5,.9783,.2541],[.547,.319,.859,111,446,20,50,.5,.98,.2762],[.688,.344,.859,207,446,16,44,.5,.9773,.2431],[-.788,.002,-.329,418,446,26,32,.5,.8788,.1768],[-.382,.003,.077,57,535,28,30,.5,.8627,.1657],[-.093,.001,.195,33,446,74,79,.5,.878,.4364],[-.15,.002,.857,366,262,101,89,.5,.8553,.4917],[-.468,.003,.71,346,446,36,36,.5,.8589,.1989],[-.456,.003,.878,386,446,28,35,.5,.8823,.1933],[-.178,.003,.889,298,535,28,20,.5,.794,.1105],[.392,.004,.194,260,446,38,39,.5,.8636,.2154],[.629,0,.215,302,446,40,39,.5,.8574,.2154],[.38,.002,.87,2,535,26,31,.5,.8748,.1713],[.515,.004,.879,273,535,21,28,.5,.8829,.1547],[.609,.004,.707,32,535,21,31,.5,.8942,.1713],[.644,.004,.852,227,446,29,40,.5,.894,.221],[-.246,1.155,-.496,448,446,59,32,.0678,.9688,.1768]]},s4={file:"coast_herbGarden_l2.ead28512",w:576,h:640,v:327,high:1.089,small:[[-.762,.005,-.664,486,2,81,105,.5,.9002,.58],[-.924,.004,-.154,181,368,72,73,.5,.8712,.4033],[-.421,.001,-.383,342,518,42,35,.5,.8343,.1933],[-.374,.002,-.196,207,569,18,21,.5,.861,.116],[-.227,.004,-.003,480,518,29,28,.5,.8486,.1547],[-.06,.002,-.007,513,518,27,28,.5,.8571,.1547],[.096,0,-.006,544,518,23,28,.5,.8743,.1547],[.107,0,.412,2,569,23,27,.5,.8696,.1492],[.12,.003,.517,77,569,19,23,.5,.8678,.1271],[.273,.004,.559,29,569,21,25,.5,.8688,.1381],[.386,.004,.563,100,569,21,23,.5,.8574,.1271],[.237,.003,.79,229,569,19,21,.5,.8552,.116],[.323,.003,.86,252,569,19,21,.5,.8552,.116],[.506,.001,.873,286,456,49,55,.5,.8793,.3038],[-.841,.003,.587,2,368,95,84,.5,.8552,.464],[-.847,.003,.878,440,518,36,31,.5,.8361,.1713],[-.631,0,.791,54,569,19,24,.5,.9583,.1326],[.715,1.04,-.348,388,518,48,34,.0833,.9706,.1878]]},r4={file:"coast_herbGarden_l3.1703b715",w:704,h:800,v:1260,high:1.426,small:[[-.332,0,.652,2,418,64,59,.5,.9831,.3259],[-.325,.003,.102,536,481,53,34,.5,.7906,.1878],[-.623,0,.393,477,528,53,30,.5,.9667,.1657],[-.414,.079,-.226,47,683,14,21,.5,.8838,.116],[-.543,.004,-.132,474,709,21,16,.5,.795,.0884],[-.472,.002,.003,619,683,18,18,.5,.8378,.0994],[.381,.004,.088,606,654,30,24,.5,.8183,.1326],[.211,.035,.097,65,683,17,21,.5,.8667,.116],[.794,.003,.346,506,654,20,25,.5,.8736,.1381],[.314,.198,.862,418,528,27,31,.5,.871,.1713],[.661,0,.667,449,528,24,31,.5,.8826,.1713],[.619,.194,.849,441,563,24,27,.5,.8652,.1492],[.176,.001,.949,530,654,16,25,.5,.8928,.1381],[.27,.002,.948,86,683,18,21,.5,.861,.116],[-.398,.002,.937,641,683,18,18,.5,.8378,.0994],[-.312,.001,.945,2,683,16,22,.5,.8782,.1215],[-.784,.002,-.138,108,683,18,21,.5,.861,.116],[-.883,.196,-.656,666,654,20,23,.5,.8626,.1271],[-.903,.198,-.5,22,683,21,22,.5,.8509,.1215],[-.891,.196,-.39,535,683,16,20,.5,.866,.1105],[-.879,.196,-.281,499,709,23,16,.5,.78,.0884],[-.547,.004,-.464,130,683,21,21,.5,.8438,.116],[-.572,.004,-.256,640,654,22,24,.5,.8583,.1326],[.631,.005,.213,322,418,56,58,.5,.871,.3204],[.496,1.263,-.488,389,563,48,29,.0833,.9655,.1602]]},a4={file:"coast_house_t3.99bdfb5f",w:704,h:832,v:858,high:1.6,small:[[-.982,.287,-.475,187,741,23,23,.5,.847,.1271],[-.54,.002,-.753,182,569,27,39,.5,.8974,.2154],[.268,.352,.962,270,741,25,22,.5,.8291,.1215],[.46,.288,.919,2,741,25,29,.5,.8703,.1602],[.526,.287,.986,299,741,23,21,.5,.8324,.116]]},o4={file:"coast_house_t4.78262274",w:640,h:704,v:465,high:1.238,small:[[-.606,0,-.758,108,604,33,31,.5,.8477,.1713],[-.596,0,-.541,49,639,23,21,.5,.8324,.116],[.055,.002,-.079,424,566,26,33,.5,.8824,.1823],[.091,.002,.019,76,639,18,18,.5,.8378,.0994],[-.556,0,.415,413,604,26,25,.5,.8448,.1381],[-.338,0,.588,223,510,50,48,.5,.8592,.2652],[.03,0,.68,410,377,72,69,.5,.8638,.3812],[.449,1.18,.637,277,510,44,46,.0909,.9783,.2541]]},l4={file:"coast_house_t5.910a353d",w:704,h:832,v:870,high:1.582,small:[[-.849,.262,-.464,575,712,22,21,.5,.8381,.116],[-.848,.262,-.359,601,712,17,21,.5,.8667,.116],[.072,.003,-.033,504,712,20,27,.5,.883,.1492],[-.006,.004,-.064,366,750,14,14,.5,.8257,.0773],[.247,.07,-.094,211,750,17,20,.5,.86,.1105],[.078,0,.465,528,712,21,26,.5,.8738,.1436],[.126,.002,.694,553,712,18,23,.5,.873,.1271],[.5,1.588,-.5,551,554,64,45,.0625,.9778,.2486]]},c4={file:"coast_inn_l1.06f4b465",w:576,h:704,v:276,high:1.324,small:[[-.788,.002,-.704,335,594,26,29,.5,.8662,.1602],[-.498,.053,-.588,244,594,52,42,.5,.8333,.232],[-.408,0,-.369,110,594,73,48,.5,.8017,.2652],[-.581,.059,.437,187,594,53,44,.5,.8382,.2431],[-.053,.004,.827,440,502,54,60,.5,.8793,.3315],[.262,.005,.797,300,594,31,30,.5,.8507,.1657],[.471,.005,.818,498,502,56,60,.5,.8753,.3315]]},h4={file:"coast_inn_l2.6001af74",w:640,h:800,v:648,high:1.542,small:[[-.781,.002,-.712,505,666,26,29,.5,.8662,.1602],[-.49,.053,-.596,454,615,52,42,.5,.8333,.232],[-.4,0,-.377,513,560,73,48,.5,.8017,.2652],[-.573,.059,.429,397,615,53,44,.5,.8382,.2431],[-.045,.004,.819,226,470,54,60,.5,.8793,.3315],[.269,.005,.789,470,666,31,30,.5,.8507,.1657],[.478,.005,.811,284,470,56,60,.5,.8753,.3315]]},d4={file:"coast_inn_l3.e6583b07",w:704,h:800,v:828,high:1.765,small:[[-.781,.002,-.712,344,696,26,29,.5,.8662,.1602],[-.49,.053,-.596,170,649,52,42,.5,.8333,.232],[-.4,0,-.377,549,544,73,48,.5,.8017,.2652],[-.573,.059,.429,156,599,53,44,.5,.8382,.2431],[-.045,.004,.819,216,475,54,60,.5,.8793,.3315],[.269,.005,.789,309,696,31,30,.5,.8507,.1657],[.478,.005,.811,274,475,56,60,.5,.8753,.3315],[.145,1.754,-.137,374,696,56,29,.0714,.9655,.1602]]},u4={file:"coast_landmark_l0.9cb31889",w:960,h:1152,v:348,high:.217,small:[]},f4={file:"coast_landmark_l1.79ffe5f4",w:960,h:1120,v:228,high:.344,small:[]},p4={file:"coast_landmark_l2.7e593774",w:1024,h:1152,v:1332,high:.765,small:[]},m4={file:"coast_landmark_l3.996d6218",w:1088,h:1248,v:1410,high:1.084,small:[]},g4={file:"coast_landmark_l4.6e122e50",w:1152,h:1280,v:2064,high:1.684,small:[]},_4={file:"coast_landmark_l5.544e6aaf",w:1152,h:1312,v:2268,high:1.684,small:[[.5,1.659,0,1042,1018,54,64,.07407407407407407,1,.3536],[-1.08,1.129,-1.22,2,1097,54,64,.07407407407407407,1,.3536],[1.2,1.129,1.2,60,1097,54,64,.07407407407407407,1,.3536],[-1.14,1.129,1.16,118,1097,54,64,.07407407407407407,1,.3536]]},v4={file:"coast_market_l2.8dab18f1",w:768,h:960,v:1902,high:.651,small:[[.479,.002,-.889,687,510,59,39,.5,.799,.2154],[1.108,.001,-1.166,576,455,49,45,.5,.8524,.2486],[1.248,0,-1.104,359,820,23,24,.5,.8533,.1326],[1.085,.003,-1.05,217,848,19,21,.5,.8552,.116],[1.095,.002,-.946,240,848,18,21,.5,.861,.116],[.773,.004,-.91,416,820,21,23,.5,.8574,.1271],[.915,.002,-.485,170,557,60,37,.5,.7849,.2044],[.123,.001,-.869,611,557,49,36,.5,.8156,.1989],[-.195,.005,-.832,262,848,31,21,.5,.7867,.116],[-.459,.004,-.892,2,557,54,38,.5,.8095,.2099],[-.746,0,-1.281,158,705,37,27,.5,.8074,.1492],[-1.278,.194,-1.038,448,705,27,25,.5,.84,.1381],[-.92,0,-1.259,210,873,16,17,.5,.8424,.0939],[-1.386,.001,-.285,479,705,24,25,.5,.8544,.1381],[-1.369,.001,-.174,297,848,17,21,.5,.8667,.116],[-1.373,.004,.475,318,848,22,21,.5,.8381,.116],[.834,.004,-.256,703,848,22,20,.5,.83,.1105],[.823,.001,-.124,344,848,25,21,.5,.821,.116],[.927,.002,-.13,386,820,26,24,.5,.8383,.1326],[.87,.002,.142,373,848,35,21,.5,.7638,.116],[.812,.003,.317,729,848,19,20,.5,.848,.1105],[.902,0,.496,60,557,52,38,.5,.8158,.2099],[1.262,0,.785,711,599,40,31,.5,.8206,.1713],[1.031,.196,1.27,436,672,39,28,.5,.8057,.1547],[-.789,0,.898,597,820,22,22,.5,.9545,.1215],[-.764,0,1.018,230,873,25,17,.5,.9412,.0939],[-1.057,0,.912,412,848,23,21,.5,.9524,.116],[-.99,0,1.025,259,873,19,17,.5,.9412,.0939],[-.008,.651,.008,507,705,42,25,.0952,.96,.1381]]},x4={file:"coast_market_l3.ca116833",w:896,h:1024,v:2682,high:1.014,small:[[-.015,.137,-.219,462,816,40,28,.5,.8014,.1547],[-.038,.003,-.392,282,849,28,24,.5,.8283,.1326],[-.279,.001,-.272,632,816,25,27,.5,.8607,.1492],[-.324,.001,-.051,584,742,42,32,.5,.8187,.1768],[-.309,.004,.102,537,905,21,20,.5,.836,.1105],[.229,.138,-.026,133,878,26,23,.5,.8313,.1271],[.376,.003,-.009,661,816,28,27,.5,.8474,.1492],[.303,0,.139,314,849,23,24,.5,.8533,.1326],[.3,.004,.274,786,905,21,19,.5,.8274,.105],[-.111,.001,.271,61,905,25,21,.5,.821,.116],[.044,.001,.3,238,742,42,34,.5,.8294,.1878],[-.247,.002,-.741,90,905,27,21,.5,.8095,.116],[-.039,.004,-.738,121,905,21,21,.5,.8438,.116],[.085,.003,-.753,163,878,19,23,.5,.8678,.1271],[-.449,.004,-.867,538,781,39,30,.5,.8187,.1657],[.482,.004,-.748,186,878,22,23,.5,.8522,.1271],[.588,.001,-.749,811,905,17,19,.5,.8526,.105],[.74,.004,-.349,693,816,22,27,.5,.8741,.1492],[.755,.003,-.255,538,878,20,22,.5,.8564,.1215],[.773,.004,-.097,832,905,21,19,.5,.8274,.105],[.752,.004,.131,719,816,30,27,.5,.8385,.1492],[.275,.004,.983,146,905,22,21,.5,.8381,.116],[.264,.001,1.162,172,905,25,21,.5,.821,.116],[.273,.004,1.309,2,849,29,25,.5,.8304,.1381],[-1.11,.003,-.167,212,878,19,23,.5,.8678,.1271],[-.912,.213,1.291,235,878,21,23,.5,.8574,.1271],[-.895,0,1.059,201,905,42,21,.5,.9524,.116],[1.105,.95,-1.098,581,781,49,30,.0816,.9667,.1657]]},M4={file:"coast_mine_l1.4ca0e9a5",w:512,h:576,v:474,high:1.086,small:[[-.788,.003,-.564,424,472,36,38,.5,.8663,.2099],[-.798,.003,-.308,295,472,53,40,.5,.822,.221],[-.765,.001,.163,71,526,42,33,.5,.8242,.1823],[-.418,.004,.336,385,349,55,55,.5,.8662,.3038],[-.733,.003,.444,317,526,44,26,.5,.7677,.1436],[-.513,.002,.556,176,526,43,29,.5,.7959,.1602],[.047,.001,.351,365,526,24,21,.5,.8267,.116],[-.085,.002,.78,352,472,68,40,.5,.777,.221],[.482,.004,.502,115,472,130,50,.5,.6728,.2762],[.232,0,.74,112,414,73,52,.5,.8169,.2873],[.661,0,.042,148,526,24,31,.5,.8826,.1713],[.727,.001,.203,255,526,58,28,.5,.7243,.1547],[.073,.002,-.171,117,526,27,32,.5,.875,.1768],[-.527,.001,-.067,249,472,42,47,.5,.8766,.2596],[.621,.995,-.238,2,526,65,36,.0615,.9722,.1989]]},y4={file:"coast_mine_l2.324832ed",w:512,h:640,v:774,high:.906,small:[[-.668,.004,-.07,222,565,21,21,.5,.8438,.116],[-.541,0,-.08,80,565,23,28,.5,.8743,.1547],[-.811,.003,-.181,182,469,36,44,.5,.8845,.2431],[-.85,.003,-.595,190,565,28,22,.5,.8127,.1215],[-.732,.001,-.6,107,565,25,27,.5,.8607,.1492],[-.173,.001,.13,310,262,67,71,.5,.8761,.3922],[-.165,.003,.419,381,262,69,71,.5,.8727,.3922],[-.878,.003,.628,302,410,70,51,.5,.8204,.2817],[-.607,.001,.65,136,565,25,26,.5,.8554,.1436],[-.628,.002,.925,376,410,60,48,.5,.8342,.2652],[-.877,.004,.877,346,519,38,30,.5,.8227,.1657],[.203,.004,.551,165,565,21,23,.5,.8574,.1271],[.348,0,.59,228,519,40,31,.5,.8206,.1713],[.196,.001,.89,272,519,24,31,.5,.8826,.1713],[.031,.005,.879,388,519,31,30,.5,.8507,.1657],[.411,.001,.871,300,519,42,31,.5,.8129,.1713],[.68,.001,.796,182,519,42,32,.5,.8187,.1768],[-.637,.842,-.559,440,410,50,47,.08,.9787,.2596]]},S4={file:"coast_mine_l3.6804c5d4",w:640,h:768,v:1350,high:1.249,small:[[.475,.593,.584,334,349,69,82,.5,.9268,.453],[.326,.593,-.08,429,349,31,57,.5,.9825,.3149],[-.829,.002,.489,346,2,101,132,.5,.9024,.7292],[-.797,0,.43,347,586,40,34,.5,.8365,.1878],[-.393,.004,.565,256,544,54,37,.5,.8043,.2044],[-.826,0,.853,494,494,57,39,.5,.8051,.2154],[-.489,.004,.907,519,435,63,47,.5,.823,.2596],[-.534,.003,-.185,519,625,20,24,.5,.8683,.1326],[-.781,0,-.211,424,494,40,44,.5,.8736,.2431],[-.869,.004,-.443,485,625,30,25,.5,.8256,.1381],[-.846,.004,-.654,314,544,38,37,.5,.8562,.2044],[.22,.003,.819,356,544,44,36,.5,.8322,.1989],[.472,.003,.821,58,625,45,32,.5,.8075,.1768],[.687,.003,.817,298,586,45,35,.5,.824,.1933],[.112,.002,.462,404,544,43,36,.5,.8356,.1989],[.185,.004,.596,468,494,22,41,.5,.9171,.2265],[.039,0,-.141,391,586,40,33,.5,.8315,.1823],[.072,.003,-.001,543,625,28,22,.5,.8127,.1215],[.402,1.199,-.395,107,625,46,29,.087,.9655,.1602]]},w4={file:"coast_pestControl_l1.c4b92a2d",w:576,h:640,v:1398,high:1.199,small:[[-.658,0,-.373,477,404,42,46,.5,.8739,.2541],[-.345,0,-.405,86,496,42,33,.5,.8242,.1823],[-.654,0,-.096,427,404,46,47,.5,.8664,.2596],[-.403,0,-.078,523,404,37,44,.5,.8818,.2431],[-.69,.004,.143,157,496,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,170,455,30,37,.5,.8822,.2044],[-.035,0,.426,241,496,32,29,.5,.8414,.1602],[.172,.001,-.149,406,533,24,27,.5,.8652,.1492],[.211,0,-.028,132,496,21,33,.5,.9006,.1823],[.492,0,.765,191,496,32,31,.5,.8516,.1713],[.652,.005,.719,277,496,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},b4={file:"coast_pestControl_l2.7fe9f001",w:576,h:704,v:1590,high:1.199,small:[[-.658,0,-.373,2,455,42,46,.5,.8739,.2541],[-.345,0,-.405,170,505,42,33,.5,.8242,.1823],[-.654,0,-.096,512,404,46,47,.5,.8664,.2596],[-.403,0,-.078,48,455,37,44,.5,.8818,.2431],[-.69,.004,.143,255,505,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,257,455,30,37,.5,.8822,.2044],[-.035,0,.426,429,505,32,29,.5,.8414,.1602],[.172,.001,-.149,22,573,24,27,.5,.8652,.1492],[.211,0,-.028,216,505,21,33,.5,.9006,.1823],[.492,0,.765,289,505,32,31,.5,.8516,.1713],[.652,.005,.719,465,505,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},E4={file:"coast_pestControl_l3.96f62bf0",w:704,h:800,v:2820,high:1.352,small:[[-.666,0,-.366,120,457,42,46,.5,.8739,.2541],[-.353,0,-.397,547,508,42,33,.5,.8242,.1823],[-.662,0,-.088,70,457,46,47,.5,.8664,.2596],[-.411,0,-.07,180,457,37,44,.5,.8818,.2431],[-.698,.004,.151,20,550,30,31,.5,.8594,.1713],[-.567,.004,.266,262,2,55,115,.5,.936,.6353],[-.041,.004,.276,215,508,30,37,.5,.8822,.2044],[-.043,0,.433,557,550,32,29,.5,.8414,.1602],[.164,.001,-.141,128,617,24,27,.5,.8652,.1492],[.203,0,-.02,593,508,21,33,.5,.9006,.1823],[-.021,.001,.627,54,550,33,31,.5,.8477,.1713],[.11,.001,.773,91,550,24,31,.5,.8826,.1713],[.692,0,.808,133,550,32,30,.5,.8467,.1657],[.85,0,.732,593,550,23,29,.5,.8786,.1602],[-.678,.004,-.846,318,617,22,25,.5,.864,.1381],[-.773,.001,-.797,162,675,16,21,.5,.8724,.116],[-.774,.003,-.706,182,675,19,21,.5,.8552,.116],[-.642,0,-.729,344,617,23,25,.5,.8592,.1381],[.531,1.104,.438,218,585,43,28,.093,.9643,.1547]]},T4={file:"coast_plantation1_l1.d58e6fef",w:512,h:608,v:234,high:.935,small:[[-.799,.004,-.341,302,511,38,36,.5,.8522,.1989],[-.592,.004,-.384,344,511,30,33,.5,.8679,.1823],[-.274,.004,-.425,470,511,21,27,.5,.8785,.1492],[-.314,.001,.068,257,511,41,37,.5,.8465,.2044],[-.313,.004,.223,67,565,21,21,.5,.8438,.116],[-.142,.001,.318,2,565,33,26,.5,.8185,.1436],[.075,.001,.378,203,511,50,46,.5,.853,.2541],[-.571,.002,.872,74,440,85,61,.5,.8203,.337],[-.878,.002,.409,163,440,84,61,.5,.8223,.337],[-.74,0,-.514,2,262,123,92,.5,.8313,.5082],[.525,.004,.873,378,511,38,31,.5,.8284,.1713],[.703,.001,.883,39,565,24,25,.5,.8544,.1381],[.522,0,.389,443,511,23,29,.5,.8786,.1602],[.347,.003,.415,420,511,19,31,.5,.9019,.1713]]},A4={file:"coast_plantation1_l2.2b160e45",w:576,h:704,v:312,high:1.091,small:[[-.799,.004,-.341,382,584,38,36,.5,.8522,.1989],[-.592,.004,-.384,424,584,30,33,.5,.8679,.1823],[-.274,.004,-.425,226,637,21,27,.5,.8785,.1492],[-.314,.001,.068,337,584,41,37,.5,.8465,.2044],[-.313,.004,.223,323,637,21,21,.5,.8438,.116],[-.142,.001,.318,286,637,33,26,.5,.8185,.1436],[.075,.001,.378,176,584,50,46,.5,.853,.2541],[-.571,.002,.872,448,454,85,61,.5,.8203,.337],[-.74,0,-.514,135,262,123,92,.5,.8313,.5082],[-.895,.005,-.609,251,637,31,27,.5,.8341,.1492],[-.899,.002,.435,359,454,85,63,.5,.826,.348],[-.872,.003,.712,458,584,37,31,.5,.8323,.1713],[.038,.003,.778,230,584,53,42,.5,.8305,.232],[.255,.004,.791,287,584,46,41,.5,.8468,.2265],[.525,.004,.873,527,584,38,29,.5,.8166,.1602],[.703,.001,.883,499,584,24,30,.5,.8787,.1657],[.66,.005,.523,200,524,81,52,.5,.7985,.2873]]},R4={file:"coast_plantation1_l3.b99a2386",w:576,h:704,v:426,high:1.182,small:[[-.791,.004,-.349,111,585,38,36,.5,.8522,.1989],[-.584,.004,-.392,207,585,30,33,.5,.8679,.1823],[-.266,.004,-.433,514,585,21,27,.5,.8785,.1492],[-.306,.001,.06,20,585,41,37,.5,.8465,.2044],[-.305,.004,.215,323,627,21,21,.5,.8438,.116],[-.134,.001,.31,44,627,33,26,.5,.8185,.1436],[.083,.001,.371,313,532,50,46,.5,.853,.2541],[-.564,.002,.864,412,387,85,61,.5,.8203,.337],[-.87,.002,.402,2,467,84,61,.5,.8223,.337],[-.74,0,-.514,262,2,123,127,.5,.8778,.7016],[-.886,.001,.73,65,585,42,37,.5,.8432,.2044],[-.859,.002,.898,81,627,34,26,.5,.8138,.1436],[.138,.003,.706,2,532,70,49,.5,.8131,.2707],[.075,.001,.878,468,585,42,28,.5,.7929,.1547],[.287,.001,.888,119,627,41,26,.5,.7815,.1436],[.533,.004,.866,2,627,38,27,.5,.803,.1492],[.711,.001,.875,241,585,24,31,.5,.8826,.1713],[.826,.004,.893,164,627,22,25,.5,.864,.1381],[.608,0,.631,476,467,65,54,.5,.8415,.2983],[.082,1.148,-.277,153,585,36,35,.1111,.9714,.1933]]},C4={file:"coast_plantation2_l1.65943b65",w:512,h:576,v:222,high:1.266,small:[[.169,.002,.128,81,437,84,57,.5,.8098,.3149],[-.607,.51,-.607,185,501,27,45,.5,.9778,.2486],[-.807,0,-.486,47,358,73,71,.5,.8659,.3922],[-.262,.004,-.554,216,501,47,44,.5,.8545,.2431],[-.697,.001,-.018,2,358,41,75,.5,.9243,.4143],[-.706,.004,.346,169,437,54,49,.5,.8522,.2707],[.374,.003,.567,227,437,53,48,.5,.8517,.2652],[.71,.002,.544,130,501,51,46,.5,.8504,.2541],[.418,0,.832,267,501,40,40,.5,.861,.221],[.638,.004,.83,311,501,38,40,.5,.867,.221],[-.34,0,.902,124,358,98,61,.5,.7948,.337]]},P4={file:"coast_plantation2_l2.f85273df",w:640,h:736,v:534,high:1.346,small:[[-.836,.004,-.801,442,572,39,43,.5,.8735,.2375],[-.882,.003,-.595,485,572,44,40,.5,.849,.221],[-.887,.003,-.382,235,630,37,33,.5,.8424,.1823],[-.653,.002,-.601,204,630,27,34,.5,.8824,.1878],[-.464,.003,-.505,428,630,28,30,.5,.8627,.1657],[-.292,.002,-.505,92,671,26,28,.5,.8614,.1547],[-.375,.001,-.617,87,353,74,84,.5,.8852,.464],[-.462,.001,.06,122,671,25,24,.5,.8433,.1326],[.281,.005,.473,2,353,81,85,.5,.8767,.4696],[.271,.003,.667,460,630,44,30,.5,.7987,.1657],[.586,.004,.918,237,442,89,58,.5,.8028,.3204],[-.53,.004,.709,165,353,80,82,.5,.8737,.453],[-.877,.004,.362,90,630,38,35,.5,.848,.1933],[-.645,.003,.407,508,630,37,29,.5,.8207,.1602],[-.875,.004,.582,276,630,39,32,.5,.83,.1768],[-.63,.002,.892,319,630,51,32,.5,.785,.1768],[-.355,.001,.886,374,630,50,32,.5,.7888,.1768]]},L4={file:"coast_plantation2_l3.2a69db30",w:640,h:736,v:660,high:1.295,small:[[.712,.231,.171,188,589,34,35,.5,.8617,.1933],[.72,.234,.412,226,540,38,44,.5,.8791,.2431],[.306,.002,.077,463,477,68,49,.5,.818,.2707],[.817,.001,.542,314,540,42,40,.5,.855,.221],[.688,.002,.898,330,408,84,62,.5,.8252,.3425],[.202,.001,.865,235,408,91,64,.5,.8175,.3536],[-.441,0,.879,109,262,82,69,.5,.8464,.3812],[-.628,.003,.659,70,631,36,29,.5,.8248,.1602],[-.704,.004,.895,110,631,29,29,.5,.8538,.1602],[-.872,.004,.868,143,631,29,29,.5,.8538,.1602],[-.868,.004,.7,360,540,29,40,.5,.894,.221],[-.108,.004,.209,24,477,64,53,.5,.8408,.2928],[-.642,0,.224,262,2,107,104,.5,.8692,.5745],[-.947,.004,-.506,527,2,72,75,.5,.8747,.4143],[-.897,.003,-.876,475,589,20,30,.5,.8947,.1657],[-.415,.009,-.452,268,540,42,42,.5,.8619,.232],[-.9,0,-.143,92,477,57,51,.5,.851,.2817],[.52,1.097,-.277,226,589,37,33,.1081,.9697,.1823]]},D4={file:"coast_quarry_l1.209c148c",w:576,h:640,v:420,high:.785,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,246,262,42,67,.5,.9134,.3701],[.122,.001,.847,200,262,42,70,.5,.9171,.3867],[.071,.13,-.189,449,386,36,38,.5,.8663,.2099],[.43,.129,-.282,366,262,92,57,.5,.793,.3149],[.527,.132,.969,462,262,81,54,.5,.8059,.2983],[-.342,.001,.744,388,432,49,25,.5,.7344,.1381],[-.497,.004,.915,279,472,29,22,.5,.8073,.1215],[-.628,.003,.878,368,500,20,17,.5,.8141,.0939],[-.995,.11,-.603,293,432,29,29,.5,.8538,.1602],[-.996,.101,-.352,396,386,49,40,.5,.834,.221],[-.774,.13,-.112,110,432,27,34,.5,.8824,.1878],[-.23,.129,-.427,358,432,26,26,.5,.8508,.1436],[-.249,.131,-.259,326,432,28,28,.5,.8529,.1547],[-.137,.702,-.434,489,386,39,38,.1026,.9737,.2099]]},I4={file:"coast_quarry_l2.796b37ce",w:576,h:640,v:300,high:.78,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,80,386,42,67,.5,.9134,.3701],[.122,.001,.847,508,262,42,70,.5,.9171,.3867],[.071,.13,-.189,61,460,36,38,.5,.8663,.2099],[-.994,.108,.431,2,386,74,70,.5,.8623,.3867],[-.994,.073,.741,2,460,55,39,.5,.8113,.2154],[-.608,.002,.913,412,386,60,47,.5,.8306,.2596],[-.932,.132,-.287,232,503,22,21,.5,.8381,.116],[-.305,.131,-.128,316,503,21,20,.5,.836,.1105],[.334,.128,-.611,258,503,23,21,.5,.8324,.116],[.539,.128,.969,318,386,90,57,.5,.7972,.3149],[.274,.055,.987,285,503,27,21,.5,.8095,.116],[.408,.059,.987,199,503,29,23,.5,.8157,.1271],[-.993,.074,-.53,356,460,44,34,.5,.8224,.1878],[.43,.129,-.282,412,262,92,77,.5,.8468,.4254],[-.137,.702,-.434,101,460,39,38,.1026,.9737,.2099]]},N4={file:"coast_quarry_l3.b86b2aa9",w:576,h:672,v:426,high:1.008,small:[[.473,.128,.379,120,262,76,85,.5,.8118,.4696],[-.667,.001,.386,183,386,42,67,.5,.9134,.3701],[.114,.001,.855,59,386,42,70,.5,.9171,.3867],[-1.002,.108,.439,105,386,74,70,.5,.8623,.3867],[-1.002,.073,.748,251,463,55,39,.5,.8113,.2154],[-.616,.002,.921,2,463,60,47,.5,.8306,.2596],[-.94,.132,-.279,510,514,22,21,.5,.8381,.116],[-.313,.131,-.121,83,547,21,20,.5,.836,.1105],[.326,.128,-.604,536,514,23,21,.5,.8324,.116],[.531,.128,.976,318,386,90,57,.5,.7972,.3149],[.267,.055,.995,2,547,27,21,.5,.8095,.116],[.4,.059,.995,451,514,29,23,.5,.8157,.1271],[-1.001,.074,-.523,390,463,44,34,.5,.8224,.1878],[.248,.523,-.111,229,386,85,63,.5,.9841,.348],[.586,.132,.621,355,463,31,37,.5,.8789,.2044],[.029,.132,-.154,108,547,22,20,.5,.83,.1105],[-.434,.97,-.434,310,463,41,38,.0976,.9737,.2099]]},U4={file:"coast_shipyard_l2.afd7531b",w:512,h:576,v:666,high:.772,small:[[-.512,0,.215,363,2,90,65,.5,.8222,.3591],[.304,.003,.325,125,262,69,52,.5,.8262,.2873],[-.936,.003,.194,397,329,70,43,.5,.787,.2375],[.716,.003,.3,214,329,78,48,.5,.7892,.2652],[.773,.004,-.144,185,473,21,25,.5,.8688,.1381],[-.887,.004,-.742,210,473,21,25,.5,.8688,.1381],[-.866,.003,-.626,303,510,28,21,.5,.8038,.116],[-.894,.001,.519,235,473,24,25,.5,.8544,.1381],[-.863,.001,.644,335,510,24,21,.5,.8267,.116],[.211,.005,-.144,299,473,31,22,.5,.7964,.1215],[.424,0,-.209,471,510,15,18,.5,.8578,.0994],[-.69,.004,.846,110,384,54,42,.5,.8276,.232],[.52,.504,-.621,126,473,55,27,.0727,.963,.1492]]},F4={file:"coast_shipyard_l3.7c4d5aee",w:576,h:640,v:876,high:.979,small:[[-.072,.005,.182,262,2,106,114,.5,.8818,.6298],[-.019,.002,.347,163,262,110,69,.5,.7977,.3812],[-.801,0,.394,277,262,98,64,.5,.8044,.3536],[-.537,0,.346,308,391,65,44,.5,.8055,.2431],[-.524,.004,.043,379,529,21,24,.5,.8633,.1326],[-.939,0,-.026,372,443,57,39,.5,.8051,.2154],[-.84,0,-.567,283,529,40,29,.5,.8083,.1602],[-.81,0,-.428,480,529,15,19,.5,.8653,.105],[-.652,.001,-.317,38,566,16,18,.5,.8511,.0994],[-.77,.003,-.843,437,529,19,23,.5,.8678,.1271],[-.363,.001,-.278,58,566,24,18,.5,.7978,.0994],[-.247,.004,-.242,404,529,29,24,.5,.8233,.1326],[-.918,.004,.43,86,566,21,18,.5,.8178,.0994],[-.163,.003,.421,111,566,20,18,.5,.8244,.0994],[.469,.001,.039,460,529,16,21,.5,.8724,.116],[.502,0,-.209,319,566,15,15,.5,.8293,.0829],[.406,.004,.348,2,529,47,33,.5,.8061,.1823],[.704,.003,.741,298,443,70,40,.5,.771,.221],[-.121,.012,-.352,226,487,15,38,.5,.9326,.2099],[-.328,.957,-.547,226,338,41,49,.0976,.9796,.2707]]},O4={file:"coast_shrine_l2.1070fdb3",w:576,h:704,v:588,high:1.269,small:[[-.215,.004,.774,533,262,21,73,.5,.9551,.4033],[.15,.004,.764,310,356,22,70,.5,.9514,.3867],[-.422,0,.078,129,431,14,54,.5,.9815,.2983],[-.203,0,.422,154,587,14,34,.5,.9706,.1878],[.529,.003,.065,50,491,12,46,.5,.9522,.2541],[.379,.001,.074,406,626,24,27,.5,.8652,.1492],[.374,.004,.254,434,626,29,21,.5,.7981,.116],[.378,.003,.399,22,659,19,15,.5,.7973,.0829],[-.232,.001,.009,467,626,17,21,.5,.8667,.116],[-.136,.002,.011,488,626,18,21,.5,.861,.116],[.539,.004,.262,78,431,47,56,.5,.8857,.3094]]},k4={file:"coast_shrine_l3.54920fb9",w:640,h:672,v:804,high:1.269,small:[[-.215,.004,.774,394,262,21,73,.5,.9551,.4033],[.15,.004,.764,156,345,22,70,.5,.9514,.3867],[-.422,0,.078,515,345,14,54,.5,.9815,.2983],[-.203,0,.422,554,520,14,34,.5,.9706,.1878],[.529,.003,.065,390,420,12,46,.5,.9522,.2541],[.379,.001,.074,485,596,24,27,.5,.8652,.1492],[.374,.004,.254,513,596,29,21,.5,.7981,.116],[.378,.003,.399,42,629,19,15,.5,.7973,.0829],[-.232,.001,.009,546,596,17,21,.5,.8667,.116],[-.136,.002,.011,567,596,18,21,.5,.861,.116],[.539,.004,.262,464,345,47,56,.5,.8857,.3094],[.191,1.263,-.496,144,596,29,29,.1379,.9655,.1602]]},B4={file:"coast_smithy_l1.44cd77ff",w:576,h:640,v:480,high:1.241,small:[[-.736,.001,-.338,2,444,75,61,.5,.84,.337],[-.67,.005,.287,513,262,56,76,.5,.9016,.4198],[-.45,.004,.68,481,371,79,63,.5,.8375,.348],[.032,.002,.679,407,262,102,85,.5,.8471,.4696],[.52,.001,-.129,236,562,58,36,.5,.7856,.1989],[.014,0,-.291,74,562,23,38,.5,.9074,.2099],[.637,.004,.656,2,262,89,105,.5,.891,.58]]},z4={file:"coast_smithy_l2.59a54d6b",w:576,h:704,v:690,high:1.403,small:[[-.843,.001,-.758,2,438,50,63,.5,.8927,.348],[-.58,.015,-.678,197,639,32,26,.5,.8231,.1436],[-.683,.001,-.52,524,602,42,30,.5,.8067,.1657],[-.791,.004,-.287,32,639,46,28,.5,.7757,.1547],[-.512,.004,-.132,334,505,63,50,.5,.8336,.2762],[-.895,.004,.485,425,362,79,66,.5,.8448,.3646],[-.393,.004,.393,56,438,46,62,.5,.8987,.3425],[.087,.002,.249,337,559,34,36,.5,.8656,.1989],[-.244,.001,.841,296,438,67,54,.5,.837,.2983],[.165,.003,.843,2,362,86,72,.5,.8461,.3977],[.721,0,.791,306,262,73,85,.5,.888,.4696],[.669,.002,.315,281,559,52,38,.5,.8158,.2099],[.39,.004,-.105,82,639,21,28,.5,.8829,.1547]]},G4={file:"coast_smithy_l3.e9588c29",w:640,h:800,v:972,high:1.99,small:[[-.843,.001,-.758,145,436,50,63,.5,.8927,.348],[-.58,.015,-.678,329,693,32,26,.5,.8231,.1436],[-.683,.001,-.52,34,693,42,30,.5,.8067,.1657],[-.791,.004,-.287,110,693,46,28,.5,.7757,.1547],[-.512,.004,-.132,2,562,63,50,.5,.8336,.2762],[-.895,.004,.485,2,436,79,66,.5,.8448,.3646],[-.393,.004,.393,199,436,46,62,.5,.8987,.3425],[.087,.002,.249,354,616,34,36,.5,.8656,.1989],[-.244,.001,.841,515,436,67,54,.5,.837,.2983],[.165,.003,.843,478,262,86,72,.5,.8461,.3977],[.721,0,.791,232,262,73,85,.5,.888,.4696],[.669,.002,.315,365,562,52,38,.5,.8158,.2099],[.39,.004,-.105,160,693,21,28,.5,.8829,.1547],[-.803,.004,.858,299,436,72,57,.5,.8351,.3149],[-.54,.004,.934,365,693,29,24,.5,.8233,.1326],[.394,.005,.305,392,616,31,36,.5,.8756,.1989],[.137,1.926,-.285,237,506,69,51,.058,.9804,.2817]]},H4={file:"coast_theatre_l1.f8bd224a",w:768,h:960,v:774,high:1.274,small:[[.26,.001,-.764,546,493,33,57,.5,.9172,.3149],[.224,.003,-.583,612,793,28,39,.5,.8944,.2154],[.681,.004,.623,712,609,30,45,.5,.9031,.2486],[.86,0,.664,583,493,32,55,.5,.9164,.3038],[.337,.003,.249,264,836,28,33,.5,.8752,.1823],[.346,.001,.384,564,877,25,22,.5,.8291,.1215],[.561,0,.521,327,836,23,30,.5,.8827,.1657],[.508,.196,-.535,385,836,31,26,.5,.8277,.1436],[.769,.196,-.148,130,836,47,36,.5,.8222,.1989],[.519,.194,.259,354,836,27,28,.5,.8571,.1547],[-.958,.001,-1.202,161,877,25,24,.5,.8433,.1326],[-.837,.002,-1.175,296,836,27,33,.5,.8788,.1823],[-.648,.002,-.876,483,390,34,59,.5,.918,.3259],[-.474,.001,-.702,619,493,33,53,.5,.9109,.2928],[-.974,0,-.404,180,493,65,58,.5,.8524,.3204],[-.713,0,-.33,2,555,57,50,.5,.848,.2762],[-.879,.004,.485,611,609,97,46,.5,.7304,.2541],[-.616,.003,.358,644,793,78,38,.5,.7337,.2099],[-.258,.004,.715,181,836,79,36,.5,.7156,.1989],[-.413,.001,.937,2,662,92,41,.5,.7122,.2265],[.243,.002,.906,63,555,76,50,.5,.8024,.2762],[.623,.005,-1.092,364,390,56,69,.5,.8916,.3812],[1.176,.004,.821,424,390,55,67,.5,.8901,.3701]]},V4={file:"coast_theatre_l2.76011e02",w:832,h:928,v:1152,high:1.084,small:[[-.977,0,-1.164,573,2,80,92,.5,.9348,.5082],[-.859,0,.859,592,390,112,54,.5,.9815,.2983],[-.215,.001,-.379,451,786,24,29,.5,.8745,.1602],[-.083,.002,-.343,390,786,27,34,.5,.8824,.1878],[.033,.004,-.259,2,742,30,40,.5,.891,.221],[-.018,.003,.378,440,506,44,49,.5,.8767,.2707],[-.191,.005,.375,479,786,31,29,.5,.8455,.1602],[-.299,.003,.362,242,854,20,20,.5,.842,.1105],[-.382,.002,.296,360,824,18,23,.5,.873,.1271],[-.393,0,-.354,247,824,23,25,.5,.8592,.1381],[.403,.002,-.325,382,824,26,23,.5,.8313,.1271],[.401,.001,.22,274,824,25,24,.5,.8433,.1326],[.423,.002,.366,421,786,26,34,.5,.8859,.1878],[.9,.004,.639,303,824,22,24,.5,.8583,.1326],[.562,.002,-1.229,329,824,27,24,.5,.8333,.1326],[.581,.001,-1.1,769,824,25,21,.5,.821,.116],[.739,.168,-.364,377,854,18,16,.5,.8175,.0884],[.501,.145,.448,266,854,19,18,.5,.8311,.0994],[.812,.168,.442,412,824,19,22,.5,.8618,.1215],[.653,.168,.081,708,390,44,54,.5,.8881,.2983],[.018,.001,.009,708,697,49,41,.5,.838,.2265],[.424,.004,-.431,290,506,30,52,.5,.9162,.2873],[.918,1.065,.027,606,742,41,37,.0976,.973,.2044]]},W4={file:"coast_theatre_l3.9a763f35",w:896,h:1056,v:2274,high:.954,small:[[-.194,.004,-.33,596,717,22,32,.5,.8938,.1768],[.301,.001,-.364,846,717,24,31,.5,.8826,.1713],[.263,.004,.19,622,717,22,32,.5,.8938,.1768],[-.186,.004,.162,544,717,22,33,.5,.897,.1823],[.678,.09,-.424,808,883,15,23,.5,.8887,.1271],[.721,.094,-.26,346,789,22,28,.5,.8786,.1547],[.747,.091,-.059,178,883,34,24,.5,.7983,.1326],[.758,.09,.093,147,911,16,20,.5,.866,.1105],[.778,.091,.331,216,883,18,24,.5,.8783,.1326],[.69,.09,.322,344,937,15,18,.5,.8578,.0994],[.845,.002,-.977,238,883,18,24,.5,.8783,.1326],[.784,.003,-.851,475,911,19,19,.5,.84,.105],[.696,.002,-.72,167,911,18,20,.5,.854,.1105],[.071,.003,-.392,94,853,36,26,.5,.8046,.1436],[.013,.004,.237,372,789,38,28,.5,.81,.1547],[1.191,.874,-.059,642,671,41,37,.0976,.973,.2044]]},X4={file:"coast_watchtower_l1.76bb1037",w:320,h:384,v:276,high:1.525,small:[[-.293,1.014,.098,153,134,20,40,.5,.8,.221],[-.113,.002,.331,274,266,26,27,.5,.8563,.1492],[-.199,.001,.293,22,309,16,18,.5,.8511,.0994],[.254,.001,.23,42,309,16,18,.5,.8511,.0994],[-.234,.001,-.258,2,309,16,21,.5,.8724,.116],[-.287,0,.174,63,134,23,65,.5,.9458,.3591]]},q4={file:"coast_watchtower_l2.a010c7b7",w:384,h:384,v:564,high:1.525,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,272,258,26,27,.5,.8563,.1492],[-.199,.001,.293,106,296,16,18,.5,.8511,.0994],[.231,.02,.253,126,296,16,18,.5,.8511,.0994],[-.257,.02,-.235,60,296,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,80,296,22,19,.5,.8211,.105]]},Y4={file:"coast_watchtower_l3.8b2b8eea",w:384,h:416,v:612,high:1.633,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,171,258,26,27,.5,.8563,.1492],[-.199,.001,.293,290,294,16,18,.5,.8511,.0994],[.231,.02,.253,310,294,16,18,.5,.8511,.0994],[-.257,.02,-.235,244,294,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,264,294,22,19,.5,.8211,.105]]},$4={file:"coast_weaver_l2.8a46741d",w:640,h:672,v:324,high:1.482,small:[[.613,.125,.664,372,2,113,111,.5,.871,.6132],[.071,.122,.375,142,592,24,36,.5,.8989,.1989],[.231,.123,.363,170,592,26,34,.5,.8859,.1878],[.427,.123,.323,366,592,26,28,.5,.8614,.1547],[.291,.125,.545,2,592,30,40,.5,.891,.221],[.069,.122,.732,60,592,33,38,.5,.8758,.2099],[.291,.125,.748,200,592,30,34,.5,.8718,.1878],[.413,.123,.794,482,592,17,20,.5,.86,.1105],[.188,.122,.789,462,636,16,16,.5,.8325,.0884],[.079,.124,.585,436,592,20,21,.5,.8495,.116],[-.128,.124,.706,396,592,36,28,.5,.8186,.1547],[-.085,.123,.28,460,592,18,21,.5,.861,.116],[-.322,.001,.466,97,592,41,37,.5,.8465,.2044],[-.333,.003,.735,402,531,45,42,.5,.8533,.232],[-.698,.002,-.458,263,365,110,77,.5,.8187,.4254],[-.339,.001,-.27,158,451,58,63,.5,.8775,.348],[.012,.002,-.403,328,592,34,30,.5,.8387,.1657],[.035,.031,-.164,503,592,15,20,.5,.872,.1105],[.457,1.34,.254,344,531,54,50,.0741,.98,.2762]]},K4={file:"coast_weaver_l3.655984da",w:704,h:800,v:618,high:1.729,small:[[.648,.123,.633,262,2,112,159,.5,.9107,.8784],[.08,.121,.365,308,640,24,33,.5,.8897,.1823],[.225,.121,.368,429,640,26,32,.5,.8788,.1768],[.421,.121,.329,459,640,26,27,.5,.8563,.1492],[.308,.124,.528,617,592,30,39,.5,.8882,.2154],[.062,.122,.739,651,592,33,39,.5,.879,.2154],[.292,.124,.747,336,640,30,33,.5,.8679,.1823],[.406,.122,.801,182,711,17,20,.5,.86,.1105],[.181,.121,.796,318,735,16,16,.5,.8325,.0884],[.081,.123,.584,296,683,20,23,.5,.8626,.1271],[-.135,.124,.713,489,640,36,27,.5,.8119,.1492],[-.084,.122,.279,203,711,18,20,.5,.854,.1105],[-.322,.001,.466,75,640,41,36,.5,.8422,.1989],[-.309,.003,.712,2,640,45,39,.5,.8421,.2154],[-.698,.002,-.458,2,455,110,72,.5,.8061,.3977],[-.355,.001,-.223,544,531,66,53,.5,.8362,.2928],[.038,.056,-.406,225,711,28,20,.5,.794,.1105],[.035,.018,-.164,257,711,15,19,.5,.8653,.105],[.25,1.799,.016,370,640,55,33,.0727,.9697,.1823]]},Z4={file:"coast_woodcutter_l2.e89b5670",w:576,h:640,v:510,high:1.218,small:[[.569,.002,.544,2,350,85,71,.5,.8456,.3922],[.649,.003,.874,368,350,94,59,.5,.7959,.3259],[.245,.003,.329,169,581,19,24,.5,.8733,.1326],[.198,.002,.595,108,581,27,28,.5,.8571,.1547],[.208,.002,.792,139,581,26,26,.5,.8508,.1436],[-.163,.003,.874,451,540,44,33,.5,.817,.1823],[.194,.002,.935,241,581,27,17,.5,.7647,.0939],[-.175,.001,.644,212,425,50,55,.5,.8771,.3038],[-.729,.004,.682,376,262,72,75,.5,.8747,.4143],[-.741,.003,.014,91,350,28,62,.5,.9335,.3425],[-.902,.001,-.364,123,350,74,62,.5,.8445,.3425],[-.431,0,.076,112,540,23,35,.5,.8994,.1933],[-.249,0,-.11,369,425,86,50,.5,.7784,.2762],[.327,.002,-.011,201,350,85,62,.5,.8232,.3425],[-.676,1.174,-.285,290,350,74,60,.0541,.9833,.3315]]},J4={file:"coast_woodcutter_l3.31c775ee",w:640,h:640,v:792,high:1.544,small:[[.569,.002,.544,502,262,85,71,.5,.8456,.3922],[.649,.003,.874,169,354,94,59,.5,.7959,.3259],[.245,.003,.329,513,565,19,24,.5,.8733,.1326],[.198,.002,.595,102,565,27,28,.5,.8571,.1547],[.208,.002,.792,133,565,26,26,.5,.8508,.1436],[-.163,.003,.874,460,524,44,33,.5,.817,.1823],[.194,.002,.935,2,600,27,17,.5,.7647,.0939],[-.175,.001,.644,50,420,50,55,.5,.8771,.3038],[-.729,.004,.682,426,262,72,75,.5,.8747,.4143],[-.741,.003,.014,605,262,28,62,.5,.9335,.3425],[-.902,.001,-.364,2,354,74,62,.5,.8445,.3425],[-.431,0,.076,121,524,23,35,.5,.8994,.1933],[-.249,0,-.11,104,420,86,50,.5,.7784,.2762],[.327,.002,-.011,80,354,85,62,.5,.8232,.3425],[.875,0,.453,470,2,106,100,.5,.99,.5524],[-.016,1.531,-.234,57,524,60,36,.0667,.9722,.1989]]},Q4={coast_barracks_l1:N3,coast_barracks_l2:U3,coast_barracks_l3:F3,coast_bathhouse_l1:O3,coast_bathhouse_l2:k3,coast_bathhouse_l3:B3,coast_clinic_l1:z3,coast_clinic_l2:G3,coast_clinic_l3:H3,coast_depot_l2:V3,coast_depot_l3:W3,coast_farm_l2:X3,coast_farm_l3:q3,coast_fibreFarm_l2:Y3,coast_fibreFarm_l3:$3,coast_fireStation_l1:K3,coast_fireStation_l2:Z3,coast_fireStation_l3:J3,coast_fishery_l2:Q3,coast_fishery_l3:j3,coast_grandTemple_l1:t4,coast_grandTemple_l2:e4,coast_grandTemple_l3:i4,coast_herbGarden_l1:n4,coast_herbGarden_l2:s4,coast_herbGarden_l3:r4,coast_house_t3:a4,coast_house_t4:o4,coast_house_t5:l4,coast_inn_l1:c4,coast_inn_l2:h4,coast_inn_l3:d4,coast_landmark_l0:u4,coast_landmark_l1:f4,coast_landmark_l2:p4,coast_landmark_l3:m4,coast_landmark_l4:g4,coast_landmark_l5:_4,coast_market_l2:v4,coast_market_l3:x4,coast_mine_l1:M4,coast_mine_l2:y4,coast_mine_l3:S4,coast_pestControl_l1:w4,coast_pestControl_l2:b4,coast_pestControl_l3:E4,coast_plantation1_l1:T4,coast_plantation1_l2:A4,coast_plantation1_l3:R4,coast_plantation2_l1:C4,coast_plantation2_l2:P4,coast_plantation2_l3:L4,coast_quarry_l1:D4,coast_quarry_l2:I4,coast_quarry_l3:N4,coast_shipyard_l2:U4,coast_shipyard_l3:F4,coast_shrine_l2:O4,coast_shrine_l3:k4,coast_smithy_l1:B4,coast_smithy_l2:z4,coast_smithy_l3:G4,coast_theatre_l1:H4,coast_theatre_l2:V4,coast_theatre_l3:W4,coast_watchtower_l1:X4,coast_watchtower_l2:q4,coast_watchtower_l3:Y4,coast_weaver_l2:$4,coast_weaver_l3:K4,coast_woodcutter_l2:Z4,coast_woodcutter_l3:J4},j4=""+new URL("kinds-sail-kfMH5Oqh.bin",import.meta.url).href,tp={file:"sail_barracks_l1.70e9a271",w:512,h:640,v:210,high:1.059,small:[[-.734,.005,-.652,139,262,81,92,.5,.8861,.5082],[-.776,.004,-.255,156,473,46,55,.5,.8858,.3038],[-.862,.003,.393,82,549,36,46,.5,.8896,.2541],[-.854,.003,.682,122,549,36,46,.5,.8896,.2541],[-.675,.003,.846,229,549,28,34,.5,.8788,.1878],[-.523,.002,.859,261,549,26,33,.5,.8824,.1823],[.58,.004,.522,162,549,30,37,.5,.8822,.2044],[.738,.004,.586,196,549,29,35,.5,.8789,.1933],[-.057,.004,.541,2,473,88,72,.5,.8428,.3977],[-.32,.848,-.195,94,473,58,70,.069,.9857,.3867]]},ep={file:"sail_barracks_l2.90b58a01",w:576,h:640,v:618,high:1.295,small:[[.506,1.241,-.244,107,576,21,20,.5,.625,.1105],[-.808,.002,-.724,350,262,60,82,.5,.9029,.453],[-.433,.002,-.692,414,262,60,81,.5,.9017,.4475],[-.881,.004,-.377,436,479,30,45,.5,.9031,.2486],[-.662,.004,-.33,470,479,30,45,.5,.9031,.2486],[-.822,.001,.873,158,479,83,51,.5,.7898,.2817],[-.358,.003,.85,530,479,28,41,.5,.8995,.2265],[-.166,.004,.401,61,537,30,31,.5,.8594,.1713],[.007,.004,.403,124,537,21,28,.5,.8829,.1547],[.091,.002,.534,245,479,34,51,.5,.9051,.2817],[.198,.001,.673,95,537,25,29,.5,.8703,.1602],[.637,.002,.628,398,479,34,46,.5,.8948,.2541],[-.289,1.212,-.148,346,479,48,47,.0833,.9787,.2596]]},ip={file:"sail_barracks_l3.8df84b4e",w:640,h:704,v:1059,high:1.582,small:[[-.879,.004,-.781,249,262,47,57,.5,.8877,.3149],[-.863,.001,-.45,512,262,50,54,.5,.8748,.2983],[-.64,.001,-.196,477,537,16,23,.5,.8835,.1271],[-.634,.001,-.096,497,537,17,23,.5,.8783,.1271],[.111,.003,.788,431,537,20,26,.5,.8785,.1436],[.208,.002,.808,455,537,18,25,.5,.8832,.1381],[.364,.002,.792,218,578,26,21,.5,.8152,.116],[.609,.004,.973,2,262,71,66,.5,.8594,.3646],[-.295,0,.635,608,492,15,38,.5,.9326,.2099],[-.37,.131,.893,160,537,16,32,.5,.9162,.1768],[-.322,.004,.463,43,537,22,37,.5,.9081,.2044],[-.623,0,.588,69,537,23,37,.5,.9049,.2044],[-.554,0,.769,244,537,13,31,.5,.9252,.1713],[-.769,0,.308,313,537,28,29,.5,.8579,.1602],[-.784,0,.542,345,537,28,27,.5,.8474,.1492],[-.813,0,.126,560,537,18,22,.5,.8673,.1215],[.219,1.569,-.219,377,537,50,27,.08,.963,.1492]]},np={file:"sail_bathhouse_l1.1e29915a",w:576,h:608,v:564,high:1.247,small:[[-.245,.004,.479,67,527,54,43,.5,.8316,.2375],[-.535,.005,.406,162,527,31,40,.5,.888,.221],[-.002,.001,.459,125,527,33,41,.5,.8849,.2265],[.17,.001,.599,197,527,25,29,.5,.8703,.1602],[-.578,1.167,-.281,194,463,59,53,.8983,.9811,.2928]]},sp={file:"sail_bathhouse_l2.7c6923b1",w:576,h:672,v:801,high:1.422,small:[[-.506,.004,-.611,370,491,54,46,.5,.8426,.2541],[-.542,.002,-.848,336,549,34,31,.5,.8439,.1713],[-.504,.092,-.3,83,595,22,24,.5,.8583,.1326],[-.554,.003,.39,288,549,44,32,.5,.8112,.1768],[-.363,.002,.456,200,549,26,34,.5,.8859,.1878],[-.371,.001,.605,55,595,24,26,.5,.86,.1436],[.249,.002,.646,374,549,27,29,.5,.8621,.1602],[-.44,.091,.19,109,595,26,23,.5,.8313,.1271],[-.32,1.352,-.211,155,549,41,36,.122,.9722,.1989]]},rp={file:"sail_bathhouse_l3.d8882a7c",w:704,h:768,v:1359,high:1.948,small:[[-.381,1.126,-.693,152,715,23,15,.5,.7,.0829],[.15,1.171,.463,264,686,21,18,.5,.8611,.0994],[-.681,.001,-.518,202,648,41,33,.5,.8279,.1823],[-.698,.002,-.739,186,686,18,19,.5,.8463,.105],[-.674,.004,-.326,160,686,22,20,.5,.83,.1105],[-.547,.004,.348,549,648,39,30,.5,.8187,.1657],[-.402,0,.543,158,648,40,34,.5,.8365,.1878],[-.041,.001,.779,247,648,41,33,.5,.8279,.1823],[.201,0,.771,678,648,23,26,.5,.8646,.1436],[.349,.004,.729,652,648,22,28,.5,.8786,.1547],[-.042,1.935,.042,292,648,45,32,.0889,.9688,.1768]]},ap={file:"sail_clinic_l1.f4ffa686",w:576,h:544,v:300,high:1.175,small:[[.396,.004,.588,108,442,30,38,.5,.8853,.2099],[.532,.001,.633,179,442,24,26,.5,.86,.1436],[-.698,.004,.026,2,360,96,78,.5,.8426,.4309],[-.4,.001,.56,142,442,33,31,.5,.8477,.1713],[-.22,.002,.583,2,442,51,58,.5,.8814,.3204],[-.522,.676,-.227,57,442,47,58,.1745,.4638,.3204]]},op={file:"sail_clinic_l2.af41037c",w:576,h:544,v:414,high:1.175,small:[[.396,.004,.588,208,432,30,38,.5,.8853,.2099],[.532,.001,.633,502,432,24,26,.5,.86,.1436],[-.683,.001,-.161,115,432,58,43,.5,.8205,.2375],[-.675,.001,.144,53,432,58,44,.5,.8245,.2431],[-.495,.002,-.458,530,432,26,25,.5,.8448,.1381],[-.547,.004,.301,273,432,29,35,.5,.8789,.1933],[-.458,.002,.736,477,360,93,60,.5,.8013,.3315],[-.522,.676,-.227,2,432,47,58,.1745,.4638,.3204]]},lp={file:"sail_clinic_l3.53fa2a34",w:640,h:704,v:744,high:1.896,small:[[-.535,.721,-.27,275,512,68,40,.5,.875,.221],[-.436,.004,.428,347,413,64,56,.5,.8493,.3094],[.014,.002,.458,382,512,51,38,.5,.8189,.2099],[-.393,.003,.847,249,413,94,60,.5,.7993,.3315],[.575,.003,.534,2,566,28,33,.5,.8752,.1823],[.838,.004,.545,196,512,30,49,.5,.911,.2707],[.633,.005,.699,347,512,31,39,.5,.8851,.2154],[-.248,1.18,-.418,230,512,41,41,.0902,.5402,.2265]]},cp={file:"sail_depot_l1.e7131049",w:512,h:544,v:300,high:1.037,small:[[-.674,.004,-.482,151,360,80,73,.5,.8581,.4033],[-.604,.004,.291,141,437,38,40,.5,.867,.221],[-.512,.004,.43,237,437,29,37,.5,.8854,.2044],[-.296,.003,.46,270,437,28,36,.5,.8856,.1989],[.852,.97,-.258,75,437,62,49,.0645,.9796,.2707]]},hp={file:"sail_depot_l2.ca54762d",w:640,h:800,v:483,high:1.636,small:[[-.887,.003,-.57,554,565,53,61,.5,.8833,.337],[-.867,0,-.328,81,698,40,34,.5,.8365,.1878],[-.402,.005,-.039,453,636,31,36,.5,.8756,.1989],[-.354,.004,.119,419,636,30,38,.5,.8853,.2099],[-.143,.004,.284,125,698,38,34,.5,.8435,.1878],[-.871,0,.84,108,488,82,71,.5,.8507,.3922],[-.308,.064,.917,2,636,74,58,.5,.8338,.3204],[.616,.003,.356,326,401,69,76,.5,.8811,.4198],[.699,.004,.844,262,2,121,160,.5,.9045,.8839],[.273,1.563,.195,218,636,47,55,.1064,.9818,.3038]]},dp={file:"sail_depot_l3.3eebe72e",w:768,h:832,v:882,high:1.486,small:[[-.752,0,.1,730,658,23,32,.5,.89,.1768],[-.619,0,.107,254,711,23,29,.5,.8786,.1602],[-.524,.002,.216,223,711,27,30,.5,.8667,.1657],[-.196,.002,.185,409,711,27,25,.5,.84,.1381],[-.887,.004,-.039,2,711,39,32,.5,.83,.1768],[-.645,.003,.626,681,658,45,42,.5,.8533,.232],[-.865,.005,.576,621,658,56,44,.5,.83,.2431],[-.86,.003,-.636,337,598,53,56,.5,.8729,.3094],[-.069,.004,.326,512,711,22,24,.5,.8583,.1326],[.719,.001,.617,45,711,24,32,.5,.8863,.1768],[.302,.004,.932,262,2,138,165,.5,.895,.9115],[1.063,1.072,-.344,573,658,44,46,.1136,.9783,.2541]]},up={file:"sail_farm_l1.003e389a",w:576,h:640,v:309,high:1.4,small:[[-.664,.001,-.532,490,480,24,35,.5,.896,.1933],[-.698,.002,-.38,518,480,26,35,.5,.8891,.1933],[-.551,.003,-.703,449,480,37,50,.5,.896,.2762],[-.03,.004,.788,461,374,96,72,.5,.8294,.3977],[.47,.002,.773,233,480,60,60,.5,.8673,.3315],[-.486,.001,.49,56,480,25,70,.5,.9463,.3867],[-.586,1.25,-.102,185,480,44,65,.0909,.9846,.3591]]},fp={file:"sail_farm_l2.eda85696",w:640,h:672,v:681,high:1.4,small:[[-.664,.001,-.532,240,556,24,35,.5,.896,.1933],[-.698,.002,-.38,268,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,564,480,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,605,480,18,49,.5,.9404,.2707],[.723,.002,.808,210,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},pp={file:"sail_farm_l3.c0dcef7c",w:640,h:704,v:861,high:1.4,small:[[-.238,1.174,-.785,2,611,28,34,.5,.9706,.1878],[-.664,.001,-.532,271,556,24,35,.5,.896,.1933],[-.698,.002,-.38,299,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,166,556,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,207,556,18,49,.5,.9404,.2707],[.876,.003,.46,507,611,28,23,.5,.8209,.1271],[.723,.002,.808,241,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},mp={file:"sail_fibreFarm_l1.2f41c0a0",w:512,h:608,v:450,high:1.021,small:[[.001,.002,.116,194,431,60,54,.5,.8526,.2983],[.057,0,.724,384,431,46,35,.5,.8206,.1933],[.407,.002,.288,162,349,68,64,.5,.8606,.3536],[.67,.001,.521,304,431,33,41,.5,.8849,.2265],[.72,0,.666,341,431,39,36,.5,.8489,.1989],[-.289,.976,-.492,258,431,42,52,.0952,.9808,.2873]]},gp={file:"sail_fibreFarm_l2.877ff34d",w:576,h:640,v:501,high:1.132,small:[[.248,.306,.061,249,516,39,32,.5,.9688,.1768],[-.318,.002,.126,386,447,59,42,.5,.8133,.232],[-.846,.003,-.497,106,447,62,60,.5,.8633,.3315],[-.695,0,-.047,67,516,40,36,.5,.8456,.1989],[-.736,.005,.689,146,356,106,70,.5,.8074,.3867],[-.429,0,.719,292,516,32,32,.5,.8562,.1768],[-.39,0,.867,376,516,32,30,.5,.8467,.1657],[.044,.004,.784,328,447,54,47,.5,.846,.2596],[-.574,1.091,-.402,280,447,44,50,.0909,.98,.2762]]},_p={file:"sail_fibreFarm_l3.bd79a3df",w:640,h:704,v:1236,high:1.67,small:[[-.701,.472,-.154,80,560,31,27,.5,.963,.1492],[.266,.004,.473,508,262,89,83,.5,.8622,.4585],[.56,.004,.877,2,379,64,70,.5,.8794,.3867],[-.415,.002,-.175,419,453,51,42,.5,.8362,.232],[-.293,.004,-.023,467,515,21,29,.5,.8869,.1602],[.189,.004,.115,115,560,22,27,.5,.8741,.1492],[.353,1.667,-.361,83,515,44,37,.0909,.973,.2044]]},vp={file:"sail_fireStation_l1.030dccbf",w:576,h:640,v:294,high:1.781,small:[[-.58,0,-.564,28,262,65,108,.5,.9444,.5966],[-.374,.001,-.243,428,394,100,82,.5,.8444,.453],[-.631,.004,.483,2,262,22,128,.5,.9734,.7071],[-.493,.004,.528,97,262,29,107,.5,.9604,.5911],[-.381,.004,.748,386,394,38,90,.5,.9409,.4972],[-.577,.002,.757,271,570,34,35,.5,.8617,.1933],[-.188,.005,.785,309,570,31,35,.5,.872,.1933],[-.786,.002,.423,400,497,43,38,.5,.8442,.2099],[.205,1.772,.357,346,497,50,53,.08,.9811,.2928]]},xp={file:"sail_fireStation_l2.47097bd9",w:768,h:800,v:669,high:2.233,small:[[-.648,0,-.695,398,454,38,76,.5,.9474,.4198],[-.746,.001,-.52,2,371,100,79,.5,.8385,.4364],[-.629,.003,-.062,618,271,37,82,.5,.9366,.453],[-.698,.002,-.161,677,271,10,80,.5,.9755,.4419],[-.79,.002,.263,106,371,77,78,.5,.8718,.4309],[-.686,.004,.522,659,271,14,82,.5,.9702,.453],[-.28,.004,.756,664,454,54,68,.5,.8935,.3757],[-.505,.002,.72,128,665,27,33,.5,.8788,.1823],[.731,.001,.676,398,665,24,29,.5,.8745,.1602],[.834,.001,.779,159,665,25,33,.5,.8861,.1823],[.531,.004,.723,634,665,29,27,.5,.843,.1492],[-.007,.001,.75,511,710,16,22,.5,.8782,.1215],[.223,2.226,.191,2,665,42,41,.0952,.9756,.2265]]},Mp={file:"sail_fireStation_l3.4f288f86",w:704,h:864,v:840,high:2.137,small:[[-.761,.003,-.802,572,262,78,87,.5,.8837,.4806],[-.893,.004,-.638,106,729,46,41,.5,.8468,.2265],[-.766,.003,-.261,481,262,87,88,.5,.8727,.4861],[-.484,.005,-.543,268,366,31,80,.5,.944,.4419],[-.813,.004,.223,342,535,71,60,.5,.8453,.3315],[-.429,.002,-.141,304,535,34,70,.5,.9309,.3867],[-.517,.001,.333,303,366,17,76,.5,.9632,.4198],[-.289,0,.516,263,729,40,37,.5,.8497,.2044],[-.05,.002,.472,70,366,26,81,.5,.9521,.4475],[-.008,.001,.625,477,774,24,23,.5,.8417,.1271],[-.756,-.023,.994,388,262,89,89,.5,.8715,.4917],[-1,0,.68,408,672,56,49,.5,.8473,.2707],[-.248,-.004,.998,209,729,50,38,.5,.8221,.2099],[.598,.004,.633,518,672,39,44,.5,.8764,.2431],[.526,.001,.939,156,729,49,40,.5,.834,.221],[.779,.004,.893,2,366,64,87,.5,.903,.4806],[.531,2.131,.063,561,672,34,44,.1176,.9773,.2431]]},yp={file:"sail_fishery_l1.a0e7e925",w:512,h:640,v:510,high:.946,small:[[-.901,.003,-.443,2,262,86,116,.5,.9045,.6408],[-.846,.003,.128,314,382,70,73,.5,.8745,.4033],[-.284,.003,-.154,206,530,28,33,.5,.8752,.1823],[-.053,.003,.124,289,530,28,32,.5,.8712,.1768],[.118,.001,.187,160,530,42,34,.5,.8294,.1878],[.354,.002,.173,129,530,27,35,.5,.8857,.1933],[.73,.004,.329,238,530,29,33,.5,.8715,.1823],[-.397,.004,.748,183,462,72,55,.5,.8291,.3038],[.294,0,.757,132,462,47,59,.5,.8915,.3259],[-.199,.816,-.402,388,382,49,66,.0816,.9848,.3646]]},Sp={file:"sail_fishery_l2.5b0303d9",w:576,h:576,v:615,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,506,422,28,33,.5,.8752,.1823],[-.053,.003,.124,20,480,28,32,.5,.8712,.1768],[.118,.001,.187,460,422,42,34,.5,.8294,.1878],[.357,0,.17,429,422,27,35,.5,.8857,.1933],[.73,.004,.329,538,422,29,33,.5,.8715,.1823],[-.397,.004,.748,466,342,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},wp={file:"sail_fishery_l3.05497ee4",w:576,h:608,v:759,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,526,422,28,33,.5,.8752,.1823],[-.053,.003,.124,2,481,28,32,.5,.8712,.1768],[.118,.001,.187,480,422,42,34,.5,.8294,.1878],[.417,.002,.11,153,481,27,27,.5,.8519,.1492],[.794,.002,.472,34,481,34,32,.5,.8487,.1768],[.661,.001,.918,466,342,58,56,.5,.8621,.3094],[.373,0,.912,128,517,23,20,.5,.824,.1105],[-.909,.003,.097,304,481,36,23,.5,.7791,.1271],[.502,.004,.428,404,422,72,51,.5,.8157,.2817],[-.397,.004,.748,2,422,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},bp={file:"sail_fountain_l1.1fe5d23d",w:512,h:576,v:678,high:1.001,small:[[0,1.001,0,330,416,22,31,.5,.8387,.1713],[-.81,.002,-.788,440,262,51,63,.5,.8908,.348],[.802,.002,.808,2,416,52,62,.5,.8871,.3425],[0,.153,0,2,262,200,150,.5,1,.8286],[0,.715,0,206,262,130,110,.5,1,.6077]]},Ep={file:"sail_garden_l1.aa99ba3a",w:320,h:320,v:246,high:.287,small:[[-.199,0,-.262,2,134,52,54,.5,.963,.2983],[-.127,0,.107,58,134,69,45,.5,.9778,.2486],[.252,0,.189,245,2,51,61,.5,.9508,.337],[.17,0,-.096,148,2,93,81,.5,.9877,.4475]]},Tp={file:"sail_grandTemple_l1.6ed9f636",w:768,h:928,v:300,high:2.731,small:[[-1.017,.002,-.401,512,822,59,49,.5,.84,.2707],[-1.026,.004,.51,454,822,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,729,33,89,.5,.947,.4917],[-1.004,0,.785,708,599,32,90,.5,.9489,.4972],[-.476,.002,.827,575,822,52,39,.5,.8205,.2154],[.106,.002,.815,631,822,52,39,.5,.8205,.2154],[.651,.002,.861,320,822,59,61,.5,.8715,.337],[-.482,2.725,-.01,383,822,67,59,.0597,.9831,.3259]]},Ap={file:"sail_grandTemple_l2.b9e08755",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,134,882,59,49,.5,.84,.2707],[-1.026,.004,.51,2,882,54,55,.5,.8684,.3038],[-1.087,.001,-.737,822,585,33,89,.5,.947,.4917],[-1.004,0,.785,786,585,32,90,.5,.9489,.4972],[-.476,.002,.827,223,882,52,39,.5,.8205,.2154],[.106,.002,.815,279,882,52,39,.5,.8205,.2154],[.651,.002,.861,348,807,59,61,.5,.8715,.337],[-.734,.935,-.742,64,807,24,67,.5,.9851,.3701],[-.734,.989,.641,102,807,24,66,.5,.9848,.3646],[-.172,1.001,.672,60,882,22,51,.5,.9804,.2817],[.391,1.206,.672,197,882,22,43,.5,.9767,.2375],[.992,1.062,.672,482,807,22,58,.5,.9828,.3204],[-.482,2.725,-.01,411,807,67,59,.0597,.9831,.3259]]},Rp={file:"sail_grandTemple_l3.092a8141",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,132,883,59,49,.5,.84,.2707],[-1.026,.004,.51,2,883,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,715,33,89,.5,.947,.4917],[-1.004,0,.785,846,585,32,90,.5,.9489,.4972],[-.476,.002,.827,247,883,52,39,.5,.8205,.2154],[.106,.002,.815,303,883,52,39,.5,.8205,.2154],[.651,.002,.861,354,808,59,61,.5,.8715,.337],[-.734,.97,-.734,816,585,26,94,.5,.9894,.5193],[-.734,1.314,-.406,60,883,20,50,.5,.98,.2762],[-.734,1.001,.641,484,585,26,100,.5,.99,.5524],[-.164,1.1,.672,221,883,22,48,.5,.9792,.2652],[.391,1.218,.672,488,808,22,58,.5,.9828,.3204],[.969,1.199,.672,195,883,22,49,.5,.9796,.2707],[-.482,2.725,-.01,417,808,67,59,.0597,.9831,.3259]]},Cp={file:"sail_herbGarden_l1.cfbaf4b5",w:512,h:608,v:228,high:1.175,small:[[-.24,.004,.608,150,509,72,61,.5,.8459,.337],[.212,.002,.624,78,509,68,66,.5,.8648,.3646],[.635,.001,.455,291,509,33,34,.5,.8612,.1878],[.544,.002,.675,328,509,26,28,.5,.8614,.1547],[-.522,.676,-.227,226,509,47,58,.1745,.4638,.3204]]},Pp={file:"sail_herbGarden_l2.ca9362cb",w:576,h:576,v:363,high:1.175,small:[[-.24,.004,.608,2,436,72,61,.5,.8459,.337],[.212,.002,.624,432,360,68,66,.5,.8648,.3646],[.635,.001,.455,485,436,33,34,.5,.8612,.1878],[.544,.002,.675,136,501,26,28,.5,.8614,.1547],[-.602,.004,-.285,201,436,47,48,.5,.8667,.2652],[-.594,.004,.348,252,436,47,45,.5,.8578,.2486],[-.435,.002,-.757,58,501,35,29,.5,.829,.1602],[.194,.002,.778,97,501,35,29,.5,.829,.1602],[-.522,.676,-.227,78,436,47,58,.1745,.4638,.3204]]},Lp={file:"sail_herbGarden_l3.42324edb",w:576,h:672,v:615,high:1.412,small:[[-.09,1.08,-.64,371,589,23,22,.5,.7045,.1215],[.346,1.196,-.717,449,589,21,21,.5,.7857,.116],[-.817,.004,-.578,400,465,79,55,.5,.8138,.3038],[-.902,.001,-.317,2,540,42,45,.5,.8711,.2486],[-.638,.003,.071,156,376,61,85,.5,.9049,.4696],[-.58,.004,.237,492,540,22,28,.5,.8786,.1547],[-.618,.004,.59,265,465,79,65,.5,.8425,.3591],[-.244,.001,.669,56,465,75,70,.5,.8606,.3867],[.695,.004,.778,135,465,63,70,.5,.8811,.3867],[.548,.002,.804,518,540,18,27,.5,.8919,.1492],[.246,1.18,.402,48,540,46,43,.087,.9767,.2375]]},Dp={file:"sail_house_t1.f1163f90",w:512,h:544,v:240,high:1.238,small:[[.23,.003,.532,127,448,37,41,.5,.8732,.2265],[.489,.001,.542,73,448,50,45,.5,.8498,.2486],[-.859,0,-.844,180,355,63,75,.1746,.9867,.4143]]},Ip={file:"sail_house_t2.ff29da40",w:640,h:704,v:579,high:1.751,small:[[-.581,.003,-.497,181,561,44,45,.5,.8658,.2486],[-.489,.002,-.218,440,561,27,31,.5,.871,.1713],[-.423,.002,-.104,409,561,27,32,.5,.875,.1768],[.188,1.595,.5,2,561,61,56,.082,.9821,.3094]]},Np={file:"sail_house_t3.926ebc91",w:640,h:768,v:594,high:1.805,small:[[-.746,.005,-.555,598,542,31,44,.5,.8982,.2431],[-.73,.002,-.27,534,542,60,50,.5,.8408,.2762],[-.829,.002,.896,313,542,35,74,.5,.933,.4088],[.758,.989,.32,510,713,42,6,.0952,.8333,.0331]]},Up={file:"sail_house_t4.ec34cbf5",w:704,h:768,v:903,high:1.852,small:[[-.437,1.821,-.063,329,702,28,22,.5,.4773,.1215],[.503,1.833,-.085,195,702,29,24,.5,.5417,.1326],[-.763,.002,.118,104,627,27,36,.5,.8889,.1989],[-.799,.004,.315,566,554,30,42,.5,.8962,.232],[-.613,.001,.504,135,627,24,36,.5,.8989,.1989],[-.857,.002,.931,625,262,35,94,.5,.9472,.5193],[.735,.002,.476,561,702,34,17,.5,.7153,.0939],[-.642,.002,-.683,597,627,27,30,.5,.8667,.1657],[.75,1.531,-.094,202,472,56,70,.1071,.9857,.3867]]},Fp={file:"sail_house_t5.c0d9fb4f",w:640,h:800,v:1281,high:1.775,small:[[-.431,1.468,-.272,538,676,26,21,.5,.7143,.116],[.908,1.423,-.244,422,676,26,22,.5,.7386,.1215],[-.924,.23,-.221,567,480,19,37,.5,.8919,.2044],[.229,.23,.932,590,480,19,37,.5,.8919,.2044],[-.893,.176,-.626,568,676,23,21,.5,.8324,.116],[-.709,0,-.67,595,676,23,21,.5,.8324,.116],[-.563,.002,-.308,479,586,27,26,.5,.8462,.1436],[-.789,.176,.207,333,545,43,34,.5,.8259,.1878],[-.388,.002,.306,46,545,43,36,.5,.8356,.1989],[-.156,.001,.304,180,586,24,30,.5,.8787,.1657],[-.752,.181,.814,285,586,62,28,.5,.7071,.1547],[.807,0,.33,208,586,23,30,.5,.8827,.1657],[.758,0,.609,2,545,40,37,.5,.8497,.2044],[.654,.004,.315,510,586,30,26,.5,.8323,.1436],[.182,1.769,-.189,346,480,51,45,.0784,.9778,.2486]]},Op={file:"sail_inn_l1.491ae566",w:576,h:576,v:363,high:1.099,small:[[-.604,.002,-.255,257,446,52,42,.5,.8333,.232],[-.195,.001,.718,140,358,100,66,.5,.8067,.3646],[.21,.004,.512,435,446,29,35,.5,.8789,.1933],[.474,.004,.698,313,446,38,40,.5,.867,.221],[-.394,.002,-.684,468,446,18,35,.5,.9166,.1933],[-.514,.606,-.258,80,446,48,52,.1917,.3538,.2873]]},kp={file:"sail_inn_l2.c4165321",w:576,h:640,v:432,high:1.416,small:[[.451,1.397,-.283,83,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,531,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,124,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,90,555,30,31,.5,.8594,.1713],[-.414,0,.391,373,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,282,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,62,555,24,33,.5,.8897,.1823],[-.522,.003,.046,483,493,44,36,.5,.8322,.1989],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},Bp={file:"sail_inn_l3.f17bf793",w:576,h:672,v:582,high:1.416,small:[[.451,1.397,-.283,327,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,547,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,218,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,184,555,30,31,.5,.8594,.1713],[-.414,0,.391,437,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,346,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,156,555,24,33,.5,.8897,.1823],[-.314,1.314,-.471,394,594,17,19,.5,.7368,.105],[-.515,.002,.163,126,555,26,34,.5,.8859,.1878],[-.89,.002,.335,282,493,60,52,.5,.8469,.2873],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},zp={file:"sail_landmark_l0.0e7b904d",w:960,h:1152,v:378,high:.23,small:[]},Gp={file:"sail_landmark_l1.d0379d33",w:1024,h:1088,v:1650,high:.523,small:[]},Hp={file:"sail_landmark_l2.ad83fd67",w:1024,h:1216,v:2340,high:.919,small:[]},Vp={file:"sail_landmark_l3.def46265",w:1024,h:1280,v:2340,high:1.365,small:[]},Wp={file:"sail_landmark_l4.21b14b5f",w:1088,h:1280,v:3048,high:2.124,small:[]},Xp={file:"sail_landmark_l5.ffdc9cb1",w:1088,h:1312,v:3198,high:2.347,small:[[0,2.328,0,146,992,54,64,.07407407407407407,1,.3536],[-1.24,.816,-1.24,204,992,54,64,.07407407407407407,1,.3536],[1.24,.816,1.24,262,992,54,64,.07407407407407407,1,.3536]]},qp={file:"sail_lantern_l1.2f2664b8",w:256,h:256,v:162,high:.121,small:[[0,.089,0,2,2,84,184,.5,.9837,1.0165]]},Yp={file:"sail_market_l1.80412910",w:832,h:992,v:738,high:2.268,small:[[-.764,.166,.729,644,390,81,103,.5,.8983,.569],[.902,.091,.731,729,390,78,101,.5,.8998,.558],[-1.096,.003,-.685,91,850,28,40,.5,.897,.221],[-1.309,.003,-.194,288,785,61,53,.5,.8475,.2928],[-1.265,0,.601,55,850,32,42,.5,.8905,.232],[-1.045,.001,.869,2,850,49,44,.5,.8491,.2431],[-.59,.004,1.024,555,710,79,67,.5,.8472,.3701],[.459,.001,.951,366,850,33,33,.5,.857,.1823],[.676,.001,1.011,483,785,58,50,.5,.8456,.2762],[1.008,.001,1.015,123,850,42,40,.5,.855,.221],[-.989,.003,-1.046,545,785,53,46,.5,.8452,.2541],[-1.144,.2,-.149,2,710,57,71,.5,.893,.3922],[-1.131,.214,.405,78,785,62,60,.5,.8633,.3315],[.232,.215,.721,2,785,72,61,.5,.8459,.337],[.709,.211,.342,313,850,49,35,.5,.8103,.1933],[.242,.95,.834,638,710,44,67,.7909,.4164,.3701]]},$p={file:"sail_market_l2.3bacb569",w:896,h:1088,v:891,high:2.597,small:[[-.764,.166,.729,2,513,81,103,.5,.8983,.569],[.902,.091,.731,87,513,78,101,.5,.8998,.558],[-1.096,.003,-.685,707,867,28,40,.5,.897,.221],[-1.309,.003,-.194,68,867,61,53,.5,.8475,.2928],[-1.265,0,.601,671,867,32,42,.5,.8905,.232],[-1.045,.001,.869,583,867,49,44,.5,.8491,.2431],[-.59,.004,1.024,156,794,79,67,.5,.8472,.3701],[.459,.001,.951,236,931,33,33,.5,.857,.1823],[.676,.001,1.011,133,867,58,50,.5,.8456,.2762],[1.008,.001,1.015,739,867,42,40,.5,.855,.221],[-.989,.003,-1.046,303,867,53,46,.5,.8452,.2541],[-1.144,.2,-.149,378,715,57,71,.5,.893,.3922],[-1.131,.214,.405,2,867,62,60,.5,.8633,.3315],[.232,.215,.721,627,794,72,61,.5,.8459,.337],[.709,.211,.342,183,931,49,35,.5,.8103,.1933],[.242,.95,.834,239,794,44,67,.7909,.4164,.3701]]},Kp={file:"sail_market_l3.e127526a",w:896,h:1056,v:867,high:2.61,small:[[-.748,.166,.713,2,513,81,103,.5,.8983,.569],[.917,.091,.716,87,513,78,101,.5,.8998,.558],[-1.081,.003,-.7,421,865,28,40,.5,.897,.221],[-1.294,.003,-.21,760,794,61,53,.5,.8475,.2928],[-1.25,0,.586,243,865,32,42,.5,.8905,.232],[-1.029,.001,.853,190,865,49,44,.5,.8491,.2431],[-.575,.004,1.008,269,794,79,67,.5,.8472,.3701],[.475,.001,.935,210,915,33,33,.5,.857,.1823],[.692,.001,.996,825,794,58,50,.5,.8456,.2762],[1.024,.001,.999,453,865,42,40,.5,.855,.221],[-.973,.003,-1.062,2,865,53,46,.5,.8452,.2541],[-1.129,.2,-.164,172,715,57,71,.5,.893,.3922],[-1.116,.214,.389,550,794,62,60,.5,.8633,.3315],[.248,.215,.705,474,794,72,61,.5,.8459,.337],[.725,.211,.326,795,865,49,35,.5,.8103,.1933],[.172,1.148,.719,248,620,58,87,.069,.9885,.4806]]},Zp={file:"sail_mine_l1.86e24c5e",w:512,h:640,v:294,high:.867,small:[[-.346,.004,.284,405,434,54,52,.5,.8608,.2873],[-.84,.001,.215,254,507,74,49,.5,.8033,.2707],[.084,.004,-.052,132,560,30,35,.5,.8754,.1933],[.242,0,.891,332,507,40,39,.5,.8574,.2154],[.036,.002,.62,283,560,26,25,.5,.8448,.1381],[.602,.001,.843,226,560,24,31,.5,.8826,.1713],[.764,.001,.849,254,560,25,31,.5,.8787,.1713],[.16,.81,.363,294,434,57,63,.0702,.9841,.348]]},Jp={file:"sail_mine_l2.16f76984",w:640,h:704,v:459,high:1.308,small:[[-.188,0,-.406,262,2,146,206,.5,.9903,1.138],[-.566,.001,.113,214,535,50,46,.5,.853,.2541],[-.57,0,.437,268,535,48,45,.5,.8551,.2486],[-.162,.004,-.205,83,634,30,29,.5,.8497,.1602],[-.172,0,.023,501,589,40,38,.5,.8537,.2099],[-.754,.001,-.746,474,473,74,57,.5,.8309,.3149],[-.014,.004,.631,2,634,22,31,.5,.8903,.1713],[-.01,0,.764,590,589,23,32,.5,.89,.1768],[.873,0,.818,117,634,23,29,.5,.8786,.1602],[-.147,.004,.467,183,634,22,22,.5,.8455,.1215],[-.051,.925,.184,545,589,41,38,.0976,.9737,.2099]]},Qp={file:"sail_mine_l3.6814c35c",w:576,h:640,v:453,high:1.18,small:[[.039,.395,-.414,262,2,110,147,.5,.966,.8121],[-.515,.001,.164,376,2,108,123,.5,.8885,.6795],[-.919,.002,-.132,141,552,35,32,.5,.845,.1768],[-.726,0,.094,180,552,32,32,.5,.8562,.1768],[-.721,.004,.283,274,552,30,30,.5,.8547,.1657],[-.417,.002,-.63,308,552,34,30,.5,.8387,.1657],[-.55,.002,-.309,52,552,34,33,.5,.8533,.1823],[-.42,.004,.819,242,453,80,50,.5,.7928,.2762],[.039,.001,.875,326,453,66,45,.5,.8071,.2486],[.476,.004,.903,90,552,47,33,.5,.8061,.1823],[-.764,.004,-.838,160,508,64,38,.5,.7779,.2099],[.256,.004,.604,420,552,30,27,.5,.8385,.1492],[.787,.004,.87,216,552,54,32,.5,.7737,.1768],[.52,1.174,.098,454,552,35,27,.1143,.963,.1492]]},jp={file:"sail_pestControl_l1.c4e52937",w:512,h:640,v:228,high:1.182,small:[[-.632,.002,.28,313,506,60,54,.5,.8526,.2983],[-.382,.002,.562,2,581,26,30,.5,.8707,.1657],[-.173,.001,.646,242,506,67,58,.5,.8483,.3204],[.419,.001,.691,286,412,92,85,.5,.8612,.4696],[-.5,0,-.664,440,506,32,45,.5,.8978,.2486],[-.617,0,-.438,32,581,32,24,.5,.8083,.1326],[-.496,1.072,-.105,377,506,59,48,.8983,.9792,.2652]]},t8={file:"sail_pestControl_l2.6d896d90",w:576,h:576,v:333,high:1.175,small:[[-.489,.003,.719,2,360,87,72,.5,.8444,.3977],[-.56,.001,.337,289,436,33,33,.5,.857,.1823],[-.617,.004,-.285,203,436,47,41,.5,.8439,.2265],[-.465,.005,-.555,254,436,31,37,.5,.8789,.2044],[.163,0,.634,397,360,76,64,.5,.8456,.3536],[.467,.004,.69,135,436,30,45,.5,.9031,.2486],[-.522,.676,-.227,84,436,47,58,.1745,.4638,.3204]]},e8={file:"sail_pestControl_l3.80d0aa3d",w:512,h:608,v:258,high:1.568,small:[[-.396,.472,-.396,154,429,55,56,.5,.9643,.3094],[-.645,.004,.297,262,490,39,53,.5,.8974,.2928],[-.465,.004,.493,355,490,29,46,.5,.9078,.2541],[-.151,.003,.417,437,262,62,85,.5,.9035,.4696],[.22,.004,.444,305,490,46,51,.5,.8769,.2817],[.473,0,.449,388,490,40,46,.5,.8791,.2541],[.503,.003,.79,2,262,95,96,.5,.8733,.5303],[-.444,.004,-.596,432,490,22,33,.5,.897,.1823],[.759,.003,.296,282,548,20,26,.5,.8785,.1436],[.166,1.562,-.166,306,548,46,25,.087,.96,.1381]]},i8={file:"sail_plantation1_l1.cc8834a1",w:576,h:608,v:282,high:1.326,small:[[-.659,.002,-.731,145,518,34,32,.5,.8487,.1768],[-.627,.004,-.513,521,452,38,39,.5,.8636,.2154],[-.577,.004,.147,69,518,38,37,.5,.8562,.2044],[-.524,.004,.34,308,518,29,26,.5,.8369,.1436],[-.421,.002,-.837,183,518,26,32,.5,.8788,.1768],[-.228,0,.42,2,452,73,62,.5,.8465,.3425],[.078,.004,.411,2,518,29,39,.5,.8913,.2154],[-.79,.002,.919,314,358,85,73,.5,.8499,.4033],[-.401,.004,.916,111,518,30,34,.5,.8718,.1878],[.834,.004,.791,35,518,30,39,.5,.8882,.2154],[.663,.002,.81,277,518,27,27,.5,.8519,.1492],[.505,.002,.527,192,358,118,80,.5,.8135,.4419],[-.418,1.059,-.324,383,452,48,56,.0833,.9821,.3094]]},n8={file:"sail_plantation1_l2.fe163c7a",w:512,h:640,v:321,high:1.462,small:[[-.591,.002,-.429,148,457,43,62,.5,.9045,.3425],[-.563,.004,-.292,471,526,29,27,.5,.843,.1492],[-.54,.002,.263,264,526,27,28,.5,.8571,.1547],[-.53,.003,.413,2,573,20,25,.5,.8736,.1381],[-.469,.003,.645,2,526,45,43,.5,.8567,.2375],[.121,0,.598,154,363,148,81,.5,.7714,.4475],[-.015,.001,.758,236,526,24,29,.5,.8745,.1602],[.247,.002,.753,136,573,26,22,.5,.8236,.1215],[.443,.004,.76,110,573,22,23,.5,.8522,.1271],[.65,.004,.733,82,526,22,30,.5,.8867,.1657],[-.53,.689,-.211,195,457,44,62,.1864,.4742,.3425]]},s8={file:"sail_plantation1_l3.34bcc01b",w:640,h:768,v:534,high:1.959,small:[[-.955,.005,-.701,64,576,56,49,.5,.8473,.2707],[-.765,.001,-.727,229,576,50,47,.5,.8562,.2596],[-.792,.002,-.458,330,669,26,21,.5,.8152,.116],[-.688,.004,.098,70,629,21,33,.5,.9006,.1823],[-.678,0,.221,95,629,23,33,.5,.8933,.1823],[-.947,.004,.713,555,509,64,60,.5,.8593,.3315],[-.8,.002,.941,450,629,26,27,.5,.8563,.1492],[-.984,.001,.992,584,629,24,25,.5,.8544,.1381],[-.409,.004,.924,505,418,88,64,.5,.8231,.3536],[.082,.004,.868,124,576,63,49,.5,.8302,.2707],[.609,.004,.973,300,418,71,72,.5,.8711,.3977],[.147,1.963,-.139,571,576,48,40,.0833,.975,.221]]},r8={file:"sail_plantation2_l1.ca144d78",w:576,h:608,v:420,high:1.139,small:[[-.726,.003,-.298,2,262,94,111,.5,.8915,.6132],[-.343,.002,.257,166,377,84,77,.5,.8592,.4254],[-.479,.004,.604,278,464,72,58,.5,.8379,.3204],[.396,.004,.573,527,464,30,33,.5,.8679,.1823],[.592,.001,.568,2,527,33,31,.5,.8477,.1713],[.413,.002,.716,170,527,27,25,.5,.84,.1381],[.764,.002,.552,466,377,43,64,.5,.9075,.3536],[-.808,.001,-.535,299,527,24,24,.5,.8483,.1326],[-.806,.001,-.237,39,527,25,26,.5,.8554,.1436],[-.644,.002,.019,418,464,52,37,.5,.8108,.2044],[.324,1.084,.449,354,464,60,38,.0667,.9737,.2099]]},a8={file:"sail_plantation2_l2.4ea9df27",w:576,h:608,v:414,high:1.175,small:[[-.79,.002,.013,2,360,101,91,.5,.8585,.5027],[-.789,.001,.687,118,455,74,59,.5,.8366,.3259],[-.268,.004,.643,411,360,72,67,.5,.8597,.3701],[-.334,.004,.826,94,519,30,26,.5,.8323,.1436],[-.086,.004,.778,383,455,29,30,.5,.8587,.1657],[.393,.066,.584,512,455,28,28,.5,.8529,.1547],[.564,.004,.678,306,455,38,33,.5,.8388,.1823],[.648,.005,.434,348,455,31,31,.5,.8555,.1713],[-.533,0,.35,128,519,23,25,.5,.8592,.1381],[-.522,.676,-.227,196,455,47,58,.1745,.4638,.3204]]},o8={file:"sail_plantation2_l3.7b9fd0f5",w:576,h:640,v:678,high:1.352,small:[[-.718,.003,-.306,2,262,94,111,.5,.8915,.6132],[-.335,.002,.249,166,377,84,77,.5,.8592,.4254],[-.471,.004,.596,278,464,72,58,.5,.8379,.3204],[.404,.004,.565,527,464,30,33,.5,.8679,.1823],[.6,.001,.56,2,527,33,31,.5,.8477,.1713],[.421,.002,.708,170,527,27,25,.5,.84,.1381],[.772,.002,.544,490,377,43,64,.5,.9075,.3536],[-.801,.001,-.543,355,527,24,24,.5,.8483,.1326],[-.798,.001,-.245,39,527,25,26,.5,.8554,.1436],[-.636,.002,.011,418,464,52,37,.5,.8108,.2044],[.332,1.084,.441,354,464,60,38,.0667,.9737,.2099]]},l8={file:"sail_quarry_l1.6c5dc7ea",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},c8={file:"sail_quarry_l2.35bc4ccc",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},h8={file:"sail_quarry_l3.25ffe9e1",w:576,h:608,v:513,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,120,339,92,67,.5,.8239,.3701],[-.825,.003,.743,216,339,95,65,.5,.8129,.3591],[-.321,.004,.918,280,410,71,47,.5,.8026,.2596],[-.042,.004,.495,393,410,54,44,.5,.8355,.2431],[-.111,.001,.13,138,410,75,54,.5,.8193,.2983],[-.094,0,-.211,443,475,32,35,.5,.8686,.1933],[.6,.001,.81,31,520,25,31,.5,.8787,.1713],[.749,.001,.802,60,520,25,31,.5,.8787,.1713],[.602,.434,.772,355,410,34,45,.8765,.4644,.2486]]},d8={file:"sail_shipyard_l1.2c6241b9",w:512,h:512,v:396,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,356,82,50,.5,.788,.2762],[.723,.001,-.192,435,356,66,47,.5,.8153,.2596],[-.585,.003,-.329,472,421,28,29,.5,.8579,.1602],[-.287,.005,-.111,286,421,56,42,.5,.8219,.232],[-.856,.004,.305,368,356,63,50,.5,.8336,.2762],[-.714,.003,.511,402,421,28,32,.5,.8712,.1768],[-.683,.002,-.63,434,421,34,31,.5,.8439,.1713],[-.014,0,.744,2,262,123,90,.5,.8276,.4972],[.543,.663,-.566,346,421,52,35,.0962,.9714,.1933]]},u8={file:"sail_shipyard_l2.8e147ce6",w:512,h:576,v:570,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,149,475,28,29,.5,.8579,.1602],[-.287,.005,-.111,334,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,91,475,28,32,.5,.8712,.1768],[-.784,.004,-.544,394,428,54,38,.5,.8095,.2099],[-.219,0,.844,340,2,150,100,.5,.98,.5524],[.543,.663,-.566,452,428,52,35,.0962,.9714,.1933]]},f8={file:"sail_shipyard_l3.82d79070",w:576,h:576,v:672,high:1.026,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,499,428,28,29,.5,.8579,.1602],[-.287,.005,-.111,233,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,441,428,28,32,.5,.8712,.1768],[-.784,.004,-.544,293,428,54,38,.5,.8095,.2099],[-.188,0,.938,340,2,186,111,.5,.982,.6132],[.543,.663,-.566,351,428,52,35,.0962,.9714,.1933]]},p8={file:"sail_shrine_l1.9dce47c8",w:512,h:640,v:588,high:1.602,small:[[-.323,1.135,-.059,442,524,22,27,.5,.8889,.1492],[-.625,.001,-.321,272,524,24,33,.5,.8897,.1823],[-.577,.002,.335,300,524,26,33,.5,.8824,.1823],[-.246,.004,.586,232,451,55,54,.5,.8637,.2983],[-.284,1.594,-.02,359,451,59,45,.0847,.9778,.2486]]},m8={file:"sail_shrine_l2.bd5e2100",w:576,h:640,v:699,high:1.624,small:[[-.33,1.187,-.049,193,558,21,27,.5,.6667,.1492],[-.718,.002,-.743,283,452,52,48,.5,.8542,.2652],[-.63,.002,-.327,436,516,27,32,.5,.875,.1768],[-.575,.002,.337,467,516,27,32,.5,.875,.1768],[-.262,.003,.587,158,452,53,50,.5,.8576,.2762],[-.297,1.627,-.015,339,452,55,45,.0727,.9778,.2486]]},g8={file:"sail_shrine_l3.b2c8dbd4",w:576,h:704,v:702,high:1.81,small:[[-.322,1.258,-.069,2,621,22,27,.5,.2222,.1492],[-.984,.153,-.375,140,621,18,22,.5,.8182,.1215],[-.986,.153,.514,162,621,17,22,.5,.8182,.1215],[-.702,.004,-.759,338,454,54,53,.5,.8634,.2928],[-.619,.001,-.331,428,581,25,32,.5,.8825,.1768],[-.567,.002,.329,457,581,27,32,.5,.875,.1768],[-.25,.004,.598,396,454,55,53,.5,.8611,.2928],[.581,.001,.603,488,581,25,32,.5,.8825,.1768],[-.279,1.794,-.026,517,581,47,31,.1064,.9677,.1713]]},_8={file:"sail_smithy_l1.09d288a2",w:576,h:640,v:360,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,521,454,38,48,.5,.8892,.2652],[.208,.003,.807,438,531,28,33,.5,.8752,.1823],[.446,.002,.905,282,454,52,62,.5,.8871,.3425],[.809,.001,.488,2,531,50,46,.5,.853,.2541],[.701,.004,.315,536,531,22,25,.5,.864,.1381],[.816,.004,.743,2,581,21,25,.5,.8688,.1381],[-.876,.003,-.667,338,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,214,531,26,37,.5,.8951,.2044],[-.531,0,-.68,56,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,470,531,44,33,.5,.817,.1823],[-.191,.001,.253,459,454,58,50,.5,.8456,.2762],[-.522,.689,-.563,411,454,44,54,.1636,.4333,.2983]]},v8={file:"sail_smithy_l2.8506abb8",w:576,h:672,v:417,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,106,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,354,454,52,62,.5,.8871,.3425],[.809,.001,.488,179,531,50,46,.5,.853,.2541],[.701,.004,.315,535,589,22,25,.5,.864,.1381],[.816,.004,.743,2,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,488,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,391,531,26,37,.5,.8951,.2044],[-.531,0,-.68,233,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,489,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,410,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,2,531,52,54,.5,.8704,.2983],[-.522,.689,-.563,58,531,44,54,.1636,.4333,.2983]]},x8={file:"sail_smithy_l3.6c9383e0",w:576,h:704,v:495,high:1.333,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,131,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,414,454,52,62,.5,.8871,.3425],[.809,.001,.488,204,531,50,46,.5,.853,.2541],[.701,.004,.315,80,627,22,25,.5,.864,.1381],[.816,.004,.743,106,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,2,531,69,54,.5,.8326,.2983],[-.558,.002,-.833,416,531,26,37,.5,.8951,.2044],[-.531,0,-.68,258,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,541,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,470,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,75,531,52,54,.5,.8704,.2983],[-.449,1.123,-.434,354,454,56,63,.0714,.9841,.348]]},M8={file:"sail_statue_l1.4df79f3e",w:320,h:352,v:144,high:.517,small:[[.006,.517,.1,2,2,115,164,.5,.9573,.906]]},y8={file:"sail_theatre_l1.70a1db8b",w:704,h:864,v:393,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,111,733,43,48,.1442,.425,.2652]]},S8={file:"sail_theatre_l2.240a3020",w:704,h:864,v:411,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,57,733,43,48,.1442,.425,.2652]]},w8={file:"sail_theatre_l3.da64b9ac",w:768,h:800,v:651,high:1.027,small:[[-1.293,.004,.555,680,2,29,83,.5,.9489,.4585],[-1.28,.004,-.431,713,2,30,80,.5,.9455,.4419],[-1.366,.003,-.579,424,536,44,56,.5,.8921,.3094],[-.884,.002,-.987,395,655,51,49,.5,.8596,.2707],[.715,0,1.098,380,536,40,60,.5,.9073,.3315],[-.968,.003,.772,558,536,86,54,.5,.7948,.2983],[-.898,0,1.187,472,536,82,56,.5,.8107,.3094],[-1.12,.466,-.207,450,655,43,48,.1442,.425,.2652]]},b8={file:"sail_watchtower_l1.d8cc94fe",w:384,h:448,v:324,high:1.684,small:[[.203,.001,.304,230,328,24,33,.5,.8897,.1823],[-.006,0,.26,2,2,43,186,.5,.9839,1.0275],[.047,1.671,-.047,258,328,53,31,.0755,.9677,.1713]]},E8={file:"sail_watchtower_l2.007db83b",w:384,h:352,v:324,high:1.684,small:[[.203,.001,.304,230,245,24,33,.5,.8897,.1823],[.058,.002,.282,315,245,27,30,.5,.8667,.1657],[.047,1.671,-.047,258,245,53,31,.0755,.9677,.1713]]},T8={file:"sail_watchtower_l3.9b9a8d39",w:384,h:352,v:294,high:1.684,small:[[.059,.002,.284,168,247,26,28,.5,.8614,.1547],[.203,.001,.304,140,247,24,31,.5,.8826,.1713],[.055,1.671,-.055,83,247,53,32,.0755,.9688,.1768]]},A8={file:"sail_weaver_l1.b81461e4",w:576,h:608,v:288,high:1.193,small:[[.77,0,.785,359,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,41,527,30,33,.5,.8679,.1823],[-.317,.004,.188,266,452,55,64,.5,.885,.3536],[-.165,.002,.403,2,527,35,35,.5,.8583,.1933],[-.862,.004,.502,376,452,46,58,.5,.8917,.3204],[-.828,.004,.801,325,452,47,61,.5,.8951,.337],[-.556,.002,.857,501,452,43,40,.5,.852,.221],[.507,.003,.387,196,359,87,84,.5,.8667,.464],[-.5,1.123,-.406,426,452,51,46,.0784,.9783,.2541]]},R8={file:"sail_weaver_l2.3201e3c9",w:576,h:672,v:489,high:1.212,small:[[.77,0,.785,433,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,529,533,30,33,.5,.8679,.1823],[-.317,.004,.188,396,452,55,64,.5,.885,.3536],[-.165,.002,.403,490,533,35,35,.5,.8583,.1933],[-.862,.004,.502,506,452,46,58,.5,.8917,.3204],[-.828,.004,.801,455,452,47,61,.5,.8951,.337],[-.556,.002,.857,369,533,43,40,.5,.852,.221],[.507,.003,.387,270,359,87,84,.5,.8667,.464],[-.811,.003,-.79,196,359,70,85,.5,.8922,.4696],[-.162,.004,.873,2,533,72,58,.5,.8379,.3204],[-.5,1.123,-.406,160,533,51,46,.0784,.9783,.2541]]},C8={file:"sail_weaver_l3.2a42da26",w:640,h:672,v:753,high:1.492,small:[[.778,0,.777,433,359,44,79,.5,.9235,.4364],[-.635,.004,-.662,323,527,30,33,.5,.8679,.1823],[-.309,.004,.18,266,452,55,64,.5,.885,.3536],[-.157,.002,.396,284,527,35,35,.5,.8583,.1933],[-.854,.004,.495,376,452,46,58,.5,.8917,.3204],[-.821,.004,.793,325,452,47,61,.5,.8951,.337],[-.548,.002,.849,108,527,43,40,.5,.852,.221],[.515,.003,.379,270,359,87,84,.5,.8667,.464],[-.803,.003,-.798,196,359,70,85,.5,.8922,.4696],[-.154,.004,.865,426,452,72,58,.5,.8379,.3204],[.196,1.489,-.345,229,527,51,37,.098,.973,.2044]]},P8={file:"sail_woodcutter_l1.8475f471",w:512,h:608,v:186,high:1.091,small:[[-.754,.004,-.531,356,357,105,74,.5,.8195,.4088],[-.18,0,.266,68,516,40,40,.5,.861,.221],[.031,.005,.254,112,516,31,38,.5,.8821,.2099],[-.759,.003,.559,42,444,69,66,.5,.863,.3646],[-.25,.004,.817,395,444,89,58,.5,.8028,.3204],[.407,.001,.585,260,357,92,76,.5,.8447,.4198],[-.328,.957,-.359,2,516,62,58,.0806,.9828,.3204]]},L8={file:"sail_woodcutter_l2.b5c83d3d",w:576,h:640,v:381,high:1.091,small:[[-.818,.001,-.608,356,357,99,71,.5,.822,.3922],[-.546,.002,-.54,126,514,68,49,.5,.818,.2707],[-.318,.001,-.905,238,572,33,25,.5,.8112,.1381],[-.836,0,-.109,198,514,48,44,.5,.8518,.2431],[-.831,.004,.284,475,514,46,32,.5,.8038,.1768],[-.759,.003,.559,2,444,69,66,.5,.863,.3646],[-.23,0,.793,421,444,90,58,.5,.8007,.3204],[-.169,.003,.29,250,514,37,41,.5,.8732,.2265],[.035,.005,.258,384,514,31,39,.5,.8851,.2154],[.414,0,.203,291,514,48,41,.5,.841,.2265],[.415,.001,.593,260,357,92,72,.5,.8361,.3977],[.563,.002,.866,2,514,76,54,.5,.817,.2983],[-.328,.97,-.359,75,444,62,59,.0806,.9831,.3259]]},D8={file:"sail_woodcutter_l3.2ae291c3",w:576,h:640,v:507,high:1.088,small:[[-.849,.001,-.576,166,357,99,70,.5,.8194,.3867],[-.577,.002,-.509,2,507,68,46,.5,.8061,.2541],[-.334,.001,-.889,85,557,33,27,.5,.8252,.1492],[-.844,.004,-.105,114,507,47,42,.5,.8476,.232],[-.854,.004,.291,300,507,46,32,.5,.8038,.1768],[-.774,.003,.575,349,357,69,66,.5,.863,.3646],[-.246,0,.808,68,443,90,58,.5,.8007,.3204],[-.19,.004,.299,258,507,38,39,.5,.8636,.2154],[.018,.001,.275,221,507,33,40,.5,.882,.221],[.369,0,.53,422,357,116,66,.5,.7776,.3646],[.532,.002,.898,482,443,76,50,.5,.8024,.2762],[-.391,1.008,-.297,2,443,62,60,.0806,.9833,.3315]]},I8={sail_barracks_l1:tp,sail_barracks_l2:ep,sail_barracks_l3:ip,sail_bathhouse_l1:np,sail_bathhouse_l2:sp,sail_bathhouse_l3:rp,sail_clinic_l1:ap,sail_clinic_l2:op,sail_clinic_l3:lp,sail_depot_l1:cp,sail_depot_l2:hp,sail_depot_l3:dp,sail_farm_l1:up,sail_farm_l2:fp,sail_farm_l3:pp,sail_fibreFarm_l1:mp,sail_fibreFarm_l2:gp,sail_fibreFarm_l3:_p,sail_fireStation_l1:vp,sail_fireStation_l2:xp,sail_fireStation_l3:Mp,sail_fishery_l1:yp,sail_fishery_l2:Sp,sail_fishery_l3:wp,sail_fountain_l1:bp,sail_garden_l1:Ep,sail_grandTemple_l1:Tp,sail_grandTemple_l2:Ap,sail_grandTemple_l3:Rp,sail_herbGarden_l1:Cp,sail_herbGarden_l2:Pp,sail_herbGarden_l3:Lp,sail_house_t1:Dp,sail_house_t2:Ip,sail_house_t3:Np,sail_house_t4:Up,sail_house_t5:Fp,sail_inn_l1:Op,sail_inn_l2:kp,sail_inn_l3:Bp,sail_landmark_l0:zp,sail_landmark_l1:Gp,sail_landmark_l2:Hp,sail_landmark_l3:Vp,sail_landmark_l4:Wp,sail_landmark_l5:Xp,sail_lantern_l1:qp,sail_market_l1:Yp,sail_market_l2:$p,sail_market_l3:Kp,sail_mine_l1:Zp,sail_mine_l2:Jp,sail_mine_l3:Qp,sail_pestControl_l1:jp,sail_pestControl_l2:t8,sail_pestControl_l3:e8,sail_plantation1_l1:i8,sail_plantation1_l2:n8,sail_plantation1_l3:s8,sail_plantation2_l1:r8,sail_plantation2_l2:a8,sail_plantation2_l3:o8,sail_quarry_l1:l8,sail_quarry_l2:c8,sail_quarry_l3:h8,sail_shipyard_l1:d8,sail_shipyard_l2:u8,sail_shipyard_l3:f8,sail_shrine_l1:p8,sail_shrine_l2:m8,sail_shrine_l3:g8,sail_smithy_l1:_8,sail_smithy_l2:v8,sail_smithy_l3:x8,sail_statue_l1:M8,sail_theatre_l1:y8,sail_theatre_l2:S8,sail_theatre_l3:w8,sail_watchtower_l1:b8,sail_watchtower_l2:E8,sail_watchtower_l3:T8,sail_weaver_l1:A8,sail_weaver_l2:R8,sail_weaver_l3:C8,sail_woodcutter_l1:P8,sail_woodcutter_l2:L8,sail_woodcutter_l3:D8},N8=""+new URL("kinds-sky-CTfXxGVE.bin",import.meta.url).href,U8={file:"sky_barracks_l1.f744845b",w:576,h:672,v:639,high:1.239,small:[[-.849,.001,-.53,2,568,49,40,.5,.834,.221],[-.84,.004,-.164,158,568,47,35,.5,.8171,.1933],[-.099,.001,.189,458,568,33,27,.5,.8252,.1492],[.157,.003,.179,113,509,44,46,.5,.8687,.2541],[.016,0,.711,314,369,48,72,.5,.9094,.3977],[.252,.004,.819,116,568,38,39,.5,.8636,.2154],[.574,.001,.879,238,568,24,29,.5,.8745,.1602],[.725,.001,.888,209,568,25,30,.5,.8747,.1657],[-.334,.882,.014,55,568,57,40,.0702,.975,.221]]},F8={file:"sky_barracks_l2.bf999904",w:640,h:768,v:1392,high:1.564,small:[[.259,.003,.093,227,549,44,40,.5,.849,.221],[.029,0,.053,176,549,23,41,.5,.9141,.2265],[.523,.004,.168,275,549,29,40,.5,.894,.221],[.507,.002,.45,137,596,35,31,.5,.84,.1713],[.862,.001,.853,422,596,25,28,.5,.8657,.1547],[.661,.001,.792,47,596,50,34,.5,.8012,.1878],[-.277,0,.105,176,596,32,29,.5,.8414,.1602],[-.033,1.526,-.264,513,479,59,44,.0678,.9773,.2431]]},O8={file:"sky_barracks_l3.ecaac93f",w:704,h:832,v:1656,high:1.588,small:[[.188,1.371,-.609,2,699,18,21,.5,.9524,.116],[.408,1.371,-.389,22,670,15,24,.5,.9583,.1326],[-.675,.001,.347,536,582,42,39,.5,.8513,.2154],[.171,.001,.833,251,670,17,23,.5,.8783,.1271],[.285,.001,.84,24,699,24,21,.5,.8267,.116],[.435,.004,.862,420,496,30,52,.5,.9162,.2873],[.658,0,.838,114,699,23,20,.5,.824,.1105],[.76,.005,.826,272,670,24,23,.5,.8417,.1271],[.153,.244,.175,396,582,34,43,.5,.8874,.2375],[-.231,.197,.153,52,699,22,21,.5,.8381,.116],[-.533,.234,.424,78,699,14,21,.5,.8838,.116],[-.053,.234,.92,626,670,14,22,.5,.8891,.1215],[.097,.245,.524,670,633,27,27,.5,.8519,.1492],[.281,1.55,-.484,602,582,53,38,.0755,.9737,.2099]]},k8={file:"sky_bathhouse_l1.cfe653af",w:512,h:544,v:576,high:.954,small:[[-.648,0,-.797,238,430,48,49,.5,.8669,.2707],[-.807,.004,-.115,304,357,54,58,.5,.8752,.3204],[-.855,.001,.386,362,357,74,52,.5,.8146,.2873],[-.334,0,-.17,447,430,23,32,.5,.89,.1768],[-.101,.002,-.11,290,430,60,45,.5,.8231,.2486],[.302,.004,-.099,440,357,46,51,.5,.8769,.2817],[.681,.003,-.126,474,430,20,27,.5,.883,.1492],[.548,.003,.475,415,430,28,36,.5,.8856,.1989],[-.383,.887,-.617,354,430,57,42,.9298,.9762,.232]]},B8={file:"sky_bathhouse_l2.7bc2d7b8",w:512,h:608,v:729,high:.957,small:[[-.845,.002,.833,162,474,27,35,.5,.8857,.1933],[.829,.003,.663,193,474,28,35,.5,.8823,.1933],[.88,0,.081,225,474,20,32,.5,.9013,.1768],[-.648,0,-.797,288,419,48,49,.5,.8669,.2707],[-.807,.004,-.115,329,346,54,58,.5,.8752,.3204],[-.855,.001,.386,429,346,74,52,.5,.8146,.2873],[-.334,0,-.17,249,474,23,32,.5,.89,.1768],[-.101,.002,-.11,340,419,60,45,.5,.8231,.2486],[.302,.004,-.099,2,419,46,51,.5,.8769,.2817],[.681,.003,-.126,418,474,20,27,.5,.883,.1492],[.548,.003,.475,130,474,28,36,.5,.8856,.1989],[-.383,.887,-.617,69,474,57,42,.9298,.9762,.232]]},z8={file:"sky_bathhouse_l3.7bddd749",w:640,h:736,v:2115,high:1.308,small:[[.639,.976,.415,536,581,10,16,.5,.875,.0884],[.134,.003,.077,416,519,28,26,.5,.8415,.1436],[.123,.004,.877,588,417,30,44,.5,.9009,.2431],[-.849,.001,-.905,502,262,17,75,.5,.9627,.4143],[.903,.002,.878,480,262,18,76,.5,.9616,.4198],[-.549,.004,-.826,300,474,30,36,.5,.8789,.1989],[-.717,.004,-.806,212,519,30,29,.5,.8497,.1602],[-.342,0,-.162,561,417,23,45,.5,.9218,.2486],[-.102,.004,-.097,494,417,63,47,.5,.823,.2596],[-.807,.004,-.115,396,353,54,59,.5,.8773,.3259],[-.863,.001,.394,454,353,74,54,.5,.8215,.2983],[-.828,.005,.816,81,519,31,32,.5,.86,.1768],[.305,0,-.109,532,353,48,54,.5,.8793,.2983],[.652,.128,.855,380,519,32,27,.5,.963,.1492],[.172,1.308,-.57,584,519,46,24,.087,.9583,.1326]]},G8={file:"sky_clinic_l1.7d912521",w:576,h:640,v:288,high:1.356,small:[[.09,1.046,.465,131,573,30,24,.5,.9583,.1326],[.078,.459,.563,266,503,62,50,.5,.98,.2762],[-.147,.002,.53,152,503,52,66,.5,.8939,.3646],[.29,.003,.593,332,503,36,48,.5,.8942,.2652],[-.513,.001,.462,2,573,25,33,.5,.8861,.1823],[-.353,.001,.482,474,503,33,35,.5,.8651,.1933],[-.664,.004,.199,511,503,39,35,.5,.8446,.1933],[.641,.002,.679,101,573,26,31,.5,.8748,.1713],[.516,.005,.52,31,573,31,33,.5,.8642,.1823],[.676,.004,.539,431,503,39,40,.5,.864,.221],[-.668,.005,-.367,66,573,31,32,.5,.86,.1768],[-.57,1.32,-.133,208,503,54,60,.0741,.9833,.3315]]},H8={file:"sky_clinic_l2.5c0bb675",w:576,h:704,v:459,high:1.372,small:[[.184,1.046,.371,438,615,30,24,.5,.4583,.1326],[.078,.459,.563,318,503,62,50,.5,.98,.2762],[-.147,.002,.53,152,503,52,66,.5,.8939,.3646],[.29,.003,.593,384,503,36,48,.5,.8942,.2652],[-.513,.001,.462,375,573,25,33,.5,.8861,.1823],[-.353,.001,.482,290,573,33,35,.5,.8651,.1933],[.641,.002,.679,37,615,26,31,.5,.8748,.1713],[.516,.005,.52,404,573,31,33,.5,.8642,.1823],[.676,.004,.539,533,503,39,40,.5,.864,.221],[-.668,.005,-.367,2,615,31,32,.5,.86,.1768],[-.668,.004,-.523,131,615,29,30,.5,.8587,.1657],[-.663,.003,.186,327,573,44,34,.5,.8224,.1878],[-.643,.004,.346,92,651,22,20,.5,.83,.1105],[.516,.002,.632,486,615,18,21,.5,.861,.116],[-.57,1.32,-.133,208,503,54,60,.0741,.9833,.3315]]},V8={file:"sky_clinic_l3.1972571d",w:576,h:704,v:861,high:1.658,small:[[.34,1.046,.215,291,614,30,24,.5,-.3333,.1326],[-.14,.002,.522,152,503,52,66,.5,.8939,.3646],[.298,.003,.585,314,503,36,48,.5,.8942,.2652],[-.505,.001,.455,321,573,25,33,.5,.8861,.1823],[-.345,.001,.474,111,573,33,35,.5,.8651,.1933],[-.656,.004,.192,148,573,39,35,.5,.8446,.1933],[.649,.002,.671,516,573,26,31,.5,.8748,.1713],[.523,.005,.512,350,573,31,33,.5,.8642,.1823],[.683,.004,.531,413,503,39,40,.5,.864,.221],[-.66,.005,-.375,385,573,31,32,.5,.86,.1768],[.032,1.626,-.032,456,503,50,39,.5,.9744,.2154],[-.566,.836,-.629,325,614,14,24,.5,.9583,.1326],[-.535,.861,.371,254,614,14,25,.5,.96,.1381],[.842,.804,.357,272,614,15,25,.5,.96,.1381],[-.652,.001,-.535,343,614,24,24,.5,.8483,.1326],[-.647,.004,.342,413,614,22,23,.5,.8522,.1271],[-.563,1.32,-.141,208,503,54,60,.0741,.9833,.3315]]},W8={file:"sky_depot_l1.f9a4c805",w:512,h:544,v:108,high:.971,small:[[.523,.765,-.227,115,262,58,85,.5,.9412,.4696],[-.812,.001,-.54,262,2,92,130,.5,.9092,.7182],[-.355,.002,-.552,280,466,26,37,.5,.8951,.2044],[-.16,.004,.5,186,466,47,38,.5,.8316,.2099],[.423,.002,.538,294,385,60,66,.5,.8794,.3646],[.683,.002,.548,374,466,27,34,.5,.8824,.1878],[-.852,.004,.684,237,466,39,38,.5,.8568,.2099],[-.831,.003,.846,310,466,28,35,.5,.8823,.1933],[-.682,.003,.854,342,466,28,35,.5,.8823,.1933],[-.586,.001,.953,425,466,16,29,.5,.9076,.1602],[-.359,.001,.961,405,466,16,30,.5,.9107,.1657],[.342,.004,.955,463,466,14,27,.5,.9096,.1492],[.576,.004,.955,445,466,14,29,.5,.9159,.1602],[-.281,.928,-.102,140,466,42,44,.0952,.9773,.2431]]},X8={file:"sky_depot_l2.0ff8b7be",w:512,h:640,v:558,high:1.556,small:[[-.508,.447,-.398,194,262,114,102,.5,.8922,.5635],[.059,1.556,-.02,53,453,44,52,.5,.9038,.2873],[.879,0,.082,446,262,40,82,.5,.9634,.453],[-.504,.001,.894,348,453,16,35,.5,.9234,.1933],[-.206,.002,.909,304,453,18,37,.5,.9211,.2044],[.157,.002,.913,326,453,18,36,.5,.9189,.1989],[.524,.001,.89,368,453,16,34,.5,.9212,.1878],[-.625,.001,-.586,27,510,24,25,.5,.8544,.1381],[-.618,.004,.231,2,510,21,26,.5,.8738,.1436],[-.424,.004,.268,101,453,46,52,.5,.8792,.2873],[-.088,.004,.276,55,510,22,25,.5,.864,.1381],[-.02,.005,.391,81,510,31,25,.5,.8208,.1381],[.301,.001,.34,116,510,24,21,.5,.8267,.116],[.39,.004,.364,424,453,29,30,.5,.8587,.1657],[.789,0,.312,457,453,32,29,.5,.8414,.1602],[.402,.919,-.02,2,453,47,53,.0851,.9811,.2928]]},q8={file:"sky_depot_l3.bc86cf31",w:576,h:640,v:1602,high:1.818,small:[[-.109,.293,-.453,153,424,58,38,.5,.9737,.2099],[-.475,.004,-.705,262,2,96,146,.5,.9159,.8065],[.631,0,.087,398,351,42,56,.5,.8964,.3094],[.792,.002,.267,444,351,9,52,.5,.9646,.2873],[-.824,.001,-.723,457,351,50,42,.5,.839,.232],[-.912,.001,-.624,422,534,17,18,.5,.8444,.0994],[-.893,.004,-.513,34,534,22,20,.5,.83,.1105],[-.928,0,-.373,160,534,15,19,.5,.8653,.105],[-.92,0,.244,443,534,15,18,.5,.8578,.0994],[-.908,0,.912,179,534,15,19,.5,.8653,.105],[.748,.004,.924,462,534,14,17,.5,.8565,.0939],[-.632,.001,-.344,431,504,16,22,.5,.8782,.1215],[-.908,.001,.459,456,466,33,30,.5,.8427,.1657],[-.894,0,.676,412,466,40,31,.5,.8206,.1713],[-.588,0,.185,60,534,15,20,.5,.872,.1105],[-.499,.003,.225,451,504,20,21,.5,.8495,.116],[.79,.002,.64,511,351,52,40,.5,.825,.221],[.718,0,.227,475,504,22,21,.5,.8381,.116],[-.316,.002,.941,289,504,34,23,.5,.7896,.1271],[-.601,0,.906,86,504,32,25,.5,.816,.1381],[.448,.002,.954,122,504,35,25,.5,.8016,.1381],[.021,.004,.979,499,534,14,15,.5,.8373,.0829],[.283,0,.978,480,534,15,16,.5,.84,.0884],[.406,.982,-.219,2,601,63,6,.0635,.8333,.0331]]},Y8={file:"sky_farm_l1.a2d0f59d",w:512,h:608,v:1638,high:.989,small:[[-.456,.001,.175,228,262,42,74,.5,.9216,.4088],[-.147,.003,.796,131,346,44,62,.5,.9026,.3425],[.024,.003,.874,42,467,44,41,.5,.8527,.2265],[-.546,.003,-.712,2,467,36,42,.5,.879,.232],[-.789,0,-.703,172,417,48,46,.5,.8583,.2541],[.469,.173,.726,183,467,32,28,.5,.8357,.1547],[.333,.002,.855,145,467,34,32,.5,.8488,.1768],[.44,.834,-.44,90,467,51,40,.0784,.975,.221]]},$8={file:"sky_farm_l2.5db36e84",w:640,h:736,v:3660,high:1.158,small:[[-.411,.59,-.136,192,262,30,73,.5,.8767,.4033],[.734,.663,.719,2,558,38,16,.5,.9375,.0884],[-.074,.561,.566,157,521,32,32,.5,.9063,.1768],[.102,.002,.765,114,358,76,58,.5,.8297,.3204],[-.72,.002,-.808,94,521,27,33,.5,.8788,.1823],[-.82,.002,-.579,474,480,34,34,.5,.8576,.1878],[-.557,.003,.073,125,521,28,33,.5,.8752,.1823],[-.409,.002,.097,193,521,26,31,.5,.8748,.1713],[-.227,.003,.122,463,425,45,40,.5,.846,.221],[-.87,.003,.698,512,480,28,34,.5,.8788,.1878],[-.862,.004,.877,556,425,38,38,.5,.86,.2099],[-.672,0,.867,512,425,40,39,.5,.8574,.2154],[.864,1.093,-.755,223,521,45,17,.0889,.9412,.0939]]},K8={file:"sky_farm_l3.08b67f79",w:640,h:768,v:4164,high:1.588,small:[[.043,1.512,-.488,79,530,36,25,.5,.96,.1381],[-.668,.447,-.371,58,434,72,48,.5,.9792,.2652],[.477,.836,-.211,268,262,74,88,.5,.9886,.4861],[.309,.74,.699,152,530,24,24,.5,.9583,.1326],[.637,.74,.652,130,488,40,34,.5,.9118,.1878],[-.176,.395,.152,2,434,52,50,.5,.98,.2762],[-.441,.089,.012,557,262,28,68,.5,.9559,.3757],[-.613,.005,.266,57,488,31,35,.5,.872,.1933],[-.469,0,.461,416,434,32,45,.5,.8978,.2486],[.566,0,.176,346,262,24,88,.5,.9545,.4861],[.436,.166,-.124,134,434,26,46,.5,.9157,.2541],[.607,.004,.096,366,530,22,18,.5,.8111,.0994],[.348,.002,.855,237,373,26,56,.5,.9307,.3094],[.769,.004,.852,267,373,21,54,.5,.9393,.2983],[-.751,.001,.037,383,488,25,31,.5,.8787,.1713],[-.603,0,.045,412,488,23,31,.5,.8865,.1713],[-.653,.004,.868,119,530,29,25,.5,.8304,.1381],[-.505,.002,.892,174,488,35,34,.5,.8541,.1878],[-.339,.002,.902,92,488,34,35,.5,.8617,.1933],[-.169,.001,.884,439,488,33,31,.5,.8477,.1713],[.457,1.183,-.535,2,488,51,38,.0784,.9737,.2099]]},Z8={file:"sky_fibreFarm_l1.3fe3b50a",w:512,h:608,v:285,high:.982,small:[[-.34,0,-.817,403,502,32,39,.5,.8821,.2154],[-.754,.001,-.746,353,262,74,80,.5,.8795,.4419],[-.409,.003,.815,130,432,94,66,.5,.8176,.3646],[-.855,.191,-.059,439,502,38,30,.5,.8,.1657],[-.834,.191,.166,202,557,29,23,.5,.7391,.1271],[-.839,.001,.558,262,432,58,52,.5,.8515,.2873],[-.089,.003,-.083,355,502,44,40,.5,.849,.221],[-.319,.606,-.73,319,502,32,51,.1156,.5029,.2817]]},J8={file:"sky_fibreFarm_l2.38fdf20a",w:576,h:608,v:372,high:.982,small:[[.549,.936,-.361,300,485,26,33,.5,.9697,.1823],[-.34,0,-.817,72,485,32,39,.5,.8821,.2154],[-.754,.001,-.746,258,262,74,80,.5,.8795,.4419],[-.409,.003,.815,408,353,94,66,.5,.8176,.3646],[-.895,.242,.559,506,353,52,52,.5,.75,.2873],[-.835,.003,.733,212,485,28,35,.5,.8823,.1933],[.601,.004,.918,145,485,29,37,.5,.8854,.2044],[.779,.004,.908,178,485,30,36,.5,.8789,.1989],[.248,.004,.908,44,540,30,31,.5,.8594,.1713],[.416,0,.924,273,485,23,34,.5,.8965,.1878],[.457,.708,.535,2,429,52,52,.5,.8846,.2873],[-.313,.191,-.922,38,485,30,50,.5,.82,.2762],[-.196,.003,-.081,330,485,37,33,.5,.8424,.1823],[.089,.002,-.233,371,485,35,33,.5,.8497,.1823],[-.039,0,.015,410,485,32,33,.5,.8606,.1823],[-.319,.606,-.73,2,485,32,51,.1156,.5029,.2817]]},Q8={file:"sky_fibreFarm_l3.9cab2627",w:576,h:640,v:888,high:1.375,small:[[.547,1.064,-.363,435,485,27,29,.5,.931,.1602],[.307,.872,-.494,506,353,30,58,.5,.9138,.3204],[-.34,0,-.817,500,429,32,39,.5,.8821,.2154],[-.754,.001,-.746,258,262,74,80,.5,.8795,.4419],[-.409,.003,.815,408,353,94,66,.5,.8176,.3646],[-.895,.242,.559,2,429,52,52,.5,.75,.2873],[-.835,.003,.733,69,485,28,35,.5,.8823,.1933],[.601,.004,.918,2,485,29,37,.5,.8854,.2044],[.779,.004,.908,35,485,30,36,.5,.8789,.1989],[.248,.004,.908,401,485,30,31,.5,.8594,.1713],[.416,0,.924,130,485,23,34,.5,.8965,.1878],[.457,.708,.535,58,429,52,52,.5,.8846,.2873],[-.313,.191,-.922,394,429,30,50,.5,.82,.2762],[-.155,.002,-.087,336,262,52,80,.5,.9125,.4419],[-.015,0,-.008,157,485,32,33,.5,.8606,.1823],[-.312,.001,-.274,466,485,24,26,.5,.86,.1436],[-.319,.606,-.73,358,429,32,51,.1156,.5029,.2817],[-.039,1.362,-.484,193,485,46,33,.087,.9697,.1823]]},j8={file:"sky_fireStation_l1.e17191a2",w:576,h:672,v:837,high:1.175,small:[[-.007,.002,.827,2,262,76,120,.5,.9177,.6629],[.67,.004,.83,80,555,38,39,.5,.8636,.2154],[.52,.002,.808,404,555,34,29,.5,.8331,.1602],[.318,.004,.323,366,386,38,96,.5,.9446,.5303],[-.565,.004,.362,75,600,22,25,.5,.864,.1381],[-.428,.004,.326,101,600,22,25,.5,.864,.1381],[-.253,.001,.456,332,487,42,54,.5,.8926,.2983],[-.497,1.098,-.339,378,487,50,52,.08,.9808,.2873]]},tm={file:"sky_fireStation_l2.e0be4ba0",w:576,h:704,v:1017,high:1.446,small:[[.098,1.121,-.25,346,600,21,20,.5,.95,.1105],[.001,.002,.82,2,262,76,120,.5,.9177,.6629],[.677,.004,.823,124,555,38,39,.5,.8636,.2154],[.528,.002,.8,2,600,34,29,.5,.8331,.1602],[.326,.004,.315,366,386,38,96,.5,.9446,.5303],[-.557,.004,.354,186,600,22,25,.5,.864,.1381],[-.42,.004,.319,212,600,22,25,.5,.864,.1381],[-.246,.001,.449,238,487,42,56,.5,.8964,.3094],[.044,.001,.425,432,487,42,50,.5,.884,.2762],[-.489,1.098,-.347,378,487,50,52,.08,.9808,.2873]]},em={file:"sky_fireStation_l3.5561ab64",w:640,h:672,v:951,high:1.508,small:[[.062,1.154,-.222,310,565,25,23,.5,.9565,.1271],[-.007,.002,.827,522,2,76,120,.5,.9177,.6629],[.67,.004,.83,515,464,38,39,.5,.8636,.2154],[.52,.002,.808,420,527,34,29,.5,.8331,.1602],[.318,.004,.323,184,363,38,96,.5,.9446,.5303],[-.565,.004,.362,2,565,22,25,.5,.864,.1381],[-.428,.004,.326,28,565,22,25,.5,.864,.1381],[-.253,.001,.456,112,464,42,56,.5,.8964,.3094],[.036,.001,.433,252,464,42,50,.5,.884,.2762],[-.558,.001,.808,42,464,66,58,.5,.8503,.3204],[-.588,.004,-.802,226,363,46,66,.5,.9048,.3646],[-.71,.002,-.594,489,565,26,21,.5,.8152,.116],[.302,.002,.839,519,565,26,20,.5,.806,.1105],[.115,1.492,-.279,557,464,46,35,.087,.9714,.1933]]},im={file:"sky_fishery_l1.e38bc348",w:512,h:640,v:180,high:1.033,small:[[-.457,0,-.598,262,2,130,180,.5,.8833,.9944],[-.805,0,-.672,350,393,90,74,.5,.8438,.4088],[-.839,.002,-.192,2,480,68,64,.5,.8606,.3536],[-.176,.004,-.374,76,548,29,41,.5,.8966,.2265],[-.145,.005,-.219,145,548,31,40,.5,.888,.221],[-.112,.003,.378,180,548,36,36,.5,.8589,.1989],[.172,0,.523,109,548,32,41,.5,.8878,.2265],[.36,0,.546,384,548,28,29,.5,.8579,.1602],[.538,.003,.575,262,548,37,34,.5,.8471,.1878],[-.854,.004,.229,220,548,38,36,.5,.8522,.1989],[-.885,.004,.666,422,262,88,90,.5,.8742,.4972],[-.651,.003,.948,460,548,44,25,.5,.7584,.1381],[.535,0,.949,416,548,40,29,.5,.8083,.1602],[-.233,-.014,.995,303,548,37,32,.5,.8375,.1768],[.237,-.008,.997,344,548,36,31,.5,.8361,.1713],[.458,.984,.385,2,548,70,54,.0571,.9815,.2983]]},nm={file:"sky_fishery_l2.d3d0fd25",w:640,h:768,v:456,high:1.413,small:[[.189,1.348,-.354,250,670,30,27,.5,.963,.1492],[-.449,0,-.605,262,2,130,212,.5,.9009,1.1711],[-.046,.001,-.555,2,462,58,80,.5,.9035,.4419],[-.805,0,-.672,146,462,90,74,.5,.8438,.4088],[-.835,.003,-.204,64,462,78,76,.5,.8668,.4198],[-.176,.004,-.374,275,616,29,41,.5,.8966,.2265],[-.145,.005,-.219,308,616,31,40,.5,.888,.221],[-.651,.003,.948,284,670,44,25,.5,.7584,.1381],[.535,0,.949,2,670,40,29,.5,.8083,.1602],[-.233,-.014,.995,536,616,37,32,.5,.8375,.1768],[.237,-.008,.997,577,616,36,31,.5,.8361,.1713],[-.12,.003,.386,438,616,36,36,.5,.8589,.1989],[-.028,.002,.524,343,616,27,37,.5,.8919,.2044],[.154,.004,.565,210,703,22,20,.5,.83,.1105],[.349,.004,.713,102,546,80,64,.5,.8381,.3536],[.273,.05,.453,572,546,38,52,.5,.8977,.2873],[-.776,.004,.213,2,546,96,66,.5,.8139,.3646],[-.503,.003,.362,374,616,28,37,.5,.8886,.2044],[-.874,.003,.741,406,616,28,37,.5,.8886,.2044],[-.874,.002,.851,94,703,18,21,.5,.861,.116],[-.786,.004,.844,332,670,21,23,.5,.8574,.1271],[.221,1.367,.443,2,616,61,50,.0656,.98,.2762]]},sm={file:"sky_fishery_l3.c4efe282",w:576,h:704,v:483,high:1.409,small:[[-.262,.37,-.871,179,262,96,126,.5,.9921,.6961],[-.582,.001,-.809,109,262,66,128,.5,.9322,.7071],[-.417,.863,-.177,2,599,26,32,.5,.8788,.1768],[-.88,.002,-.78,405,549,27,34,.5,.8824,.1878],[-.762,0,-.082,304,407,82,72,.5,.8528,.3977],[-.628,.002,.316,436,549,34,34,.5,.8576,.1878],[-.448,.003,.307,474,549,28,34,.5,.8788,.1878],[-.878,.003,.737,275,549,28,36,.5,.8856,.1989],[-.862,.004,.487,32,599,30,24,.5,.8183,.1326],[-.367,0,.808,101,599,17,23,.5,.8783,.1271],[.323,.003,.845,188,599,19,22,.5,.8618,.1215],[.822,0,.842,211,599,16,21,.5,.8724,.116],[-.76,0,.874,506,549,39,34,.5,.84,.1878],[-.89,.001,.851,249,599,16,20,.5,.866,.1105],[.384,.002,.515,121,485,76,58,.5,.8297,.3204],[.326,.004,.221,201,485,38,58,.5,.9083,.3204],[.094,.002,.32,307,549,26,36,.5,.8922,.1989],[.133,.001,.453,66,599,24,24,.5,.8483,.1326],[.665,0,.897,377,262,70,106,.5,.9136,.5856],[.513,1.304,.128,2,549,61,46,.0656,.9783,.2541]]},rm={file:"sky_fountain_l1.16de4440",w:512,h:576,v:738,high:.625,small:[[-.711,.293,.289,432,504,14,22,.5,.9545,.1215],[-.289,.293,.711,450,504,14,22,.5,.9545,.1215],[-.734,.293,-.281,468,504,14,22,.5,.9545,.1215],[.281,.293,.734,486,504,14,22,.5,.9545,.1215],[-.258,.293,-.758,2,535,14,22,.5,.9545,.1215],[.758,.293,.258,20,535,14,22,.5,.9545,.1215],[.016,.625,-.016,2,262,118,155,.5,.8194,.8563],[-.816,.002,-.762,431,262,34,59,.5,.918,.3259],[.762,.002,.816,469,262,34,59,.5,.918,.3259],[.016,.166,-.016,124,262,230,150,.5,1,.8286]]},am={file:"sky_garden_l1.9271d9e3",w:320,h:320,v:222,high:.255,small:[[-.084,0,.072,62,134,59,70,.5,.9714,.3867],[-.098,0,-.223,214,2,56,84,.5,.9762,.464],[.23,0,.105,2,134,56,82,.5,.9756,.453],[.328,0,-.328,148,2,62,85,.5,.9765,.4696],[-.081,.002,-.028,41,220,18,22,.5,.8673,.1215],[.017,.003,.132,125,134,20,34,.5,.9071,.1878]]},om={file:"sky_grandTemple_l1.0b42dd32",w:896,h:1024,v:1839,high:2.08,small:[[-1.408,.159,-.377,666,806,21,41,.5,.9512,.2265],[-1.404,.159,.393,691,806,17,40,.5,.95,.221],[-.436,.159,1.377,430,806,27,44,.5,.9318,.2431],[-.492,.159,-1.242,780,750,26,48,.5,.9375,.2652],[-.934,.004,-.445,480,856,21,29,.5,.8869,.1602],[-.928,.004,.342,779,856,22,28,.5,.8786,.1547],[-1.029,.001,1.025,461,806,41,43,.5,.8679,.2375],[-.633,1.773,-.57,602,806,60,42,.0667,.9762,.232]]},lm={file:"sky_grandTemple_l2.ba80358f",w:960,h:1184,v:2241,high:2.577,small:[[-.668,2.641,.082,188,968,14,34,.5,.9412,.1878],[-.27,.606,.246,528,704,36,87,.5,.9885,.4806],[-.047,.606,.375,104,704,58,97,.5,.9897,.5359],[.078,.606,.594,568,704,36,87,.5,.9885,.4806],[.105,.606,.84,608,704,36,87,.5,.9885,.4806],[-.789,.077,.789,823,806,34,50,.5,.8,.2762],[-1.398,.153,-1.305,48,968,16,37,.5,.973,.2044],[-1.402,.153,-.777,68,968,16,37,.5,.973,.2044],[-1.402,.153,.191,88,968,16,37,.5,.973,.2044],[-1.391,.153,1.391,108,968,16,37,.5,.973,.2044],[-.184,.153,1.41,128,968,16,37,.5,.973,.2044],[.805,.153,1.398,148,968,16,37,.5,.973,.2044],[1.305,.153,1.398,168,968,16,37,.5,.973,.2044],[-1.01,.004,-.803,683,968,22,26,.5,.8692,.1436],[-.995,.003,.104,380,968,20,27,.5,.883,.1492],[-1.385,.153,.615,856,968,19,23,.5,.913,.1271],[-.605,.153,1.395,879,968,20,23,.5,.913,.1271],[.222,.004,.914,709,968,21,26,.5,.8738,.1436],[.997,.003,.956,274,968,20,28,.5,.8871,.1547],[-.078,.001,.398,206,968,24,30,.5,.8787,.1657],[-.69,.004,.409,404,968,38,27,.5,.803,.1492],[-.307,.004,.791,446,968,38,27,.5,.803,.1492],[-.68,2.552,-.836,861,806,68,50,.0588,.98,.2762]]},cm={file:"sky_grandTemple_l3.560c2921",w:1024,h:1248,v:2709,high:3.024,small:[[-.352,.689,.242,738,719,36,83,.5,.988,.4585],[-.129,.689,.246,898,719,36,77,.5,.987,.4254],[.105,.689,.324,420,719,58,89,.5,.9888,.4917],[.188,.689,.594,818,719,36,81,.5,.9877,.4475],[.18,.689,.867,778,719,36,83,.5,.988,.4585],[-.945,.089,.945,938,719,38,72,.5,.8333,.3977],[-1.512,.134,-1.402,110,943,22,46,.5,.9783,.2541],[-.762,.134,-1.371,136,943,22,46,.5,.9783,.2541],[-1.5,.134,-.766,162,943,22,46,.5,.9783,.2541],[-1.512,.134,.598,188,943,22,46,.5,.9783,.2541],[-1.496,.134,1.488,214,943,22,46,.5,.9783,.2541],[-.621,.134,1.52,240,943,22,46,.5,.9783,.2541],[.105,.134,1.496,266,943,22,46,.5,.9783,.2541],[.781,.134,1.484,292,943,22,46,.5,.9783,.2541],[1.395,.134,1.504,318,943,22,46,.5,.9783,.2541],[-1.023,.001,-.969,511,1040,16,24,.5,.8883,.1326],[-.973,0,.153,901,1040,18,23,.5,.873,.1271],[-1.075,.004,.414,831,993,21,28,.5,.8829,.1547],[-.096,.003,.534,782,993,20,29,.5,.891,.1602],[.191,.004,1.039,806,993,21,29,.5,.8869,.1602],[.933,.004,1.094,126,1040,21,27,.5,.8785,.1492],[-1.058,.002,-1.301,531,1040,34,24,.5,.7983,.1326],[-.253,.002,.503,123,1071,34,20,.5,.758,.1105],[-.108,.003,.772,367,1040,36,25,.5,.7968,.1381],[1.306,.003,1.061,569,1040,36,24,.5,.7883,.1326],[-.672,2.756,-.766,348,993,52,34,.0769,.9706,.1878]]},hm={file:"sky_herbGarden_l1.b1f37448",w:576,h:704,v:375,high:1.15,small:[[.328,1.107,-.219,212,629,26,23,.5,.9565,.1271],[-.902,.102,-.465,2,522,84,57,.5,.8596,.3149],[-.786,.002,-.155,158,583,35,33,.5,.8497,.1823],[.172,.004,.801,281,583,39,29,.5,.8124,.1602],[.764,.001,.849,536,522,33,43,.5,.8902,.2375],[-.597,.003,.05,118,583,36,34,.5,.8506,.1878],[.026,.002,.095,79,583,35,35,.5,.8583,.1933],[-.043,.004,.524,2,448,71,70,.5,.8674,.3867],[.416,.004,.858,400,363,72,78,.5,.8795,.4309],[-.615,.077,.729,2,583,73,42,.5,.9286,.232],[-.873,.077,.721,131,448,75,62,.5,.9194,.3425],[-.618,1.094,-.499,282,522,58,49,.069,.9796,.2707]]},dm={file:"sky_herbGarden_l2.a2386e7b",w:640,h:736,v:1044,high:1.15,small:[[.328,1.107,-.219,206,606,26,23,.5,.9565,.1271],[-.889,.003,-.806,485,519,28,39,.5,.8944,.2154],[.029,.003,.831,64,519,62,48,.5,.8292,.2652],[.613,.37,.863,437,519,44,41,.5,.9512,.2265],[-.597,.003,.05,556,519,36,34,.5,.8506,.1878],[.026,.002,.095,517,519,35,35,.5,.8583,.1933],[-.043,.004,.524,564,363,71,70,.5,.8674,.3867],[.416,.004,.858,400,363,72,78,.5,.8795,.4309],[-.615,.077,.729,360,519,73,42,.5,.9286,.232],[-.873,.077,.721,62,448,75,62,.5,.9194,.3425],[-.618,1.094,-.499,2,519,58,49,.069,.9796,.2707]]},um={file:"sky_herbGarden_l3.25b25232",w:640,h:800,v:2148,high:1.557,small:[[.32,1.107,-.211,497,609,26,23,.5,.9565,.1271],[-.897,.003,-.798,532,519,28,39,.5,.8944,.2154],[.021,.003,.838,2,519,62,48,.5,.8292,.2652],[.605,.37,.871,421,519,44,41,.5,.9512,.2265],[-.381,.004,.873,199,571,30,30,.5,.8547,.1657],[-.604,.003,.057,2,571,36,34,.5,.8506,.1878],[.018,.002,.103,564,519,35,35,.5,.8583,.1933],[-.051,.004,.532,564,363,71,70,.5,.8674,.3867],[.408,.004,.865,400,363,72,78,.5,.8795,.4309],[-.623,.077,.736,298,519,73,42,.5,.9286,.232],[-.881,.077,.729,62,448,75,62,.5,.9194,.3425],[.797,.587,.422,375,519,42,42,.5,.9286,.232],[-.306,1.532,-.366,469,519,59,40,.0678,.975,.221]]},fm={file:"sky_house_t1.e41878ed",w:512,h:608,v:330,high:1.291,small:[[.226,.003,.528,324,494,45,41,.5,.8498,.2265],[.482,.004,.612,373,494,38,29,.5,.8166,.1602],[-.39,.523,-.231,269,494,51,54,.5,.8726,.2983],[-.358,.003,-.915,415,494,20,22,.5,.8564,.1215],[.919,.003,.362,439,494,20,22,.5,.8564,.1215],[-.948,.003,-.333,463,494,20,22,.5,.8564,.1215],[.333,.003,.948,487,494,20,22,.5,.8564,.1215],[-.944,.003,.342,2,554,20,22,.5,.8564,.1215],[-.342,.003,.944,26,554,20,22,.5,.8564,.1215],[-.887,0,.879,296,397,54,61,.0741,.9836,.337]]},pm={file:"sky_house_t2.29c84db8",w:640,h:704,v:1293,high:1.774,small:[[.525,1.217,-.072,565,262,58,48,.5,.6875,.2652],[-.41,1.207,-.063,360,262,75,67,.5,.9104,.3701],[.438,0,.554,46,362,32,40,.5,.885,.221],[.631,.001,.56,82,362,33,40,.5,.882,.221],[-.784,0,-.771,246,550,20,21,.5,.8495,.116],[.772,0,.787,270,550,19,21,.5,.8552,.116],[-.75,0,.75,439,262,68,65,.0588,.9846,.3591]]},mm={file:"sky_house_t3.c2eb5499",w:768,h:832,v:2118,high:1.997,small:[[-.197,1.525,-.229,473,453,105,55,.5,.9818,.3038],[.469,1.336,.055,161,453,70,64,.5,.9844,.3536],[-.798,.003,-.073,334,525,53,42,.5,.8305,.232],[-.66,.001,.675,643,525,50,30,.5,.7747,.1657],[-.293,.001,.324,697,525,24,28,.5,.87,.1547],[.481,.002,.581,725,525,26,27,.5,.8563,.1492],[.62,.001,.595,2,579,25,27,.5,.8607,.1492],[-.996,.587,-.387,583,525,20,33,.5,.9697,.1823],[-.125,.281,.547,391,525,22,38,.5,.9737,.2099],[.855,.255,.527,559,525,20,34,.5,.9706,.1878],[.464,0,-.792,471,579,30,23,.5,.8104,.1271]]},gm={file:"sky_house_t4.f9fd64d7",w:768,h:800,v:2232,high:1.859,small:[[.656,1.167,-.188,503,262,70,62,.5,.9839,.3425],[-.021,.587,-.943,433,262,45,74,.5,.9865,.4088],[.893,.663,.174,362,262,43,98,.5,.898,.5414],[-.313,.447,-.703,577,262,54,62,.5,.9839,.3425],[-.038,1.188,-.575,666,458,15,31,.5,.9174,.1713],[.177,.903,.456,580,395,24,48,.5,.9242,.2652],[.806,.532,.405,610,458,36,35,.5,.8549,.1933],[-.824,.167,-.762,487,395,28,53,.5,.9223,.2928],[-.559,.004,-.679,685,458,29,31,.5,.8632,.1713],[-.419,.001,.275,594,506,25,29,.5,.8703,.1602],[-.263,.001,.337,718,458,25,31,.5,.8787,.1713],[-.436,0,.643,226,571,35,26,.5,.8092,.1436],[.514,0,.521,613,571,23,23,.5,.847,.1271],[.718,.004,.583,580,571,29,24,.5,.8233,.1326],[-.545,0,.103,396,678,15,18,.5,.8578,.0994],[-.9,.234,-.241,62,602,14,22,.5,.8891,.1215],[-.888,.234,.209,80,602,14,22,.5,.8891,.1215],[-.216,.234,.881,98,602,14,22,.5,.8891,.1215],[.244,.234,.904,116,602,14,22,.5,.8891,.1215],[-.515,1.355,-.079,134,602,14,22,.5,.8891,.1215],[.55,1.037,.02,152,602,14,22,.5,.8891,.1215],[.111,1.354,-.557,519,395,50,49,.08,.9796,.2707]]},_m={file:"sky_house_t5.4188e7fa",w:768,h:864,v:2874,high:1.746,small:[[.051,1.11,-.668,130,262,98,82,.5,.9878,.453],[-.455,1.025,-.412,355,422,42,46,.5,.9783,.2541],[.174,1.092,.225,614,482,30,34,.5,.9706,.1878],[.672,1.186,-.078,449,422,42,44,.5,.9773,.2431],[-.581,.003,.018,131,563,20,25,.5,.8736,.1381],[-.34,.005,.195,688,527,31,28,.5,.84,.1547],[-.169,.002,.196,100,563,27,26,.5,.8462,.1436],[-.807,.17,.635,214,527,38,29,.5,.8166,.1602],[.748,.001,.474,155,563,33,25,.5,.8112,.1381],[.62,.168,.829,211,563,35,24,.5,.7933,.1326],[-.119,.166,.193,723,527,17,27,.5,.963,.1492],[-.492,.123,-.152,192,563,15,25,.5,.8976,.1381],[-.877,.221,-.873,230,643,14,20,.5,.878,.1105],[-.877,.221,.158,248,643,14,20,.5,.878,.1105],[-.877,.221,.877,266,643,14,20,.5,.878,.1105],[-.147,.221,.873,284,643,14,20,.5,.878,.1105],[.244,.221,.873,302,643,14,20,.5,.878,.1105],[.865,.221,.885,320,643,14,20,.5,.878,.1105],[.297,1.607,-.297,292,422,59,48,.0678,.9792,.2652]]},vm={file:"sky_inn_l1.b57cda05",w:576,h:672,v:357,high:1.325,small:[[-.546,.003,.35,309,554,28,35,.5,.8823,.1933],[-.499,.002,.57,423,554,26,26,.5,.8508,.1436],[-.257,.002,.718,453,554,26,26,.5,.8508,.1436],[-.233,0,.53,173,554,62,40,.5,.795,.221],[-.296,.002,.335,476,476,52,54,.5,.8704,.2983],[.28,.001,.349,2,554,49,46,.5,.8557,.2541],[.274,.002,.64,55,554,60,46,.5,.827,.2541],[.122,.002,.597,513,554,26,25,.5,.8448,.1381],[.302,.002,.839,483,554,26,26,.5,.8508,.1436],[.518,.002,.634,363,476,59,58,.5,.8648,.3204],[.797,0,.445,387,554,32,27,.5,.8296,.1492],[.758,.001,.797,341,554,24,30,.5,.8787,.1657],[-.698,.816,-.379,426,476,46,56,.1565,.5429,.3094]]},xm={file:"sky_inn_l2.86b93d1a",w:640,h:704,v:1209,high:1.571,small:[[-.449,.134,.504,413,478,44,44,.5,.8409,.2431],[-.521,.002,.251,59,550,27,36,.5,.8889,.1989],[-.389,.003,.757,207,550,28,34,.5,.8788,.1878],[-.1,.004,.451,90,550,64,36,.5,.7656,.1989],[-.219,.004,.661,270,593,21,21,.5,.8438,.116],[-.065,.004,.674,593,550,22,23,.5,.8522,.1271],[.33,0,.279,486,478,46,42,.5,.8505,.232],[.361,.004,.506,536,478,64,42,.5,.799,.232],[.655,.001,.271,428,550,25,29,.5,.8703,.1602],[.662,.004,.432,353,550,30,31,.5,.8594,.1713],[.742,.003,.653,387,550,37,31,.5,.8323,.1713],[.328,0,.773,220,478,48,48,.5,.8642,.2652],[.107,.004,.783,269,550,22,32,.5,.8938,.1768],[.625,.001,.804,295,550,24,32,.5,.8863,.1768],[.087,1.546,-.22,158,550,45,35,.0889,.9714,.1933]]},Mm={file:"sky_inn_l3.07a3e271",w:640,h:704,v:1203,high:1.571,small:[[-.25,1.177,-.398,363,619,22,16,.5,.8125,.0884],[-.457,.134,.512,413,478,44,44,.5,.8409,.2431],[-.528,.002,.259,59,550,27,36,.5,.8889,.1989],[-.397,.003,.764,207,550,28,34,.5,.8788,.1878],[-.108,.004,.459,90,550,64,36,.5,.7656,.1989],[-.227,.004,.668,257,593,21,21,.5,.8438,.116],[-.072,.004,.682,593,550,22,23,.5,.8522,.1271],[.322,0,.287,486,478,46,42,.5,.8505,.232],[.353,.004,.514,536,478,64,42,.5,.799,.232],[.647,.001,.279,428,550,25,29,.5,.8703,.1602],[.654,.004,.44,353,550,30,31,.5,.8594,.1713],[.734,.003,.661,387,550,37,31,.5,.8323,.1713],[.32,0,.781,220,478,48,48,.5,.8642,.2652],[.099,.004,.791,269,550,22,32,.5,.8938,.1768],[.617,.001,.812,295,550,24,32,.5,.8863,.1768],[.08,1.546,-.212,158,550,45,36,.0889,.9722,.1989]]},ym={file:"sky_landmark_l0.353afd54",w:1024,h:928,v:486,high:.23,small:[]},Sm={file:"sky_landmark_l1.bb3b991d",w:1024,h:1056,v:966,high:.651,small:[]},wm={file:"sky_landmark_l2.5a1b3591",w:1024,h:1184,v:2886,high:1.181,small:[]},bm={file:"sky_landmark_l3.714ea604",w:1024,h:1280,v:3276,high:1.773,small:[]},Em={file:"sky_landmark_l4.71c568cb",w:1088,h:1344,v:5940,high:2.558,small:[]},Tm={file:"sky_landmark_l5.f26a48de",w:1216,h:1344,v:5454,high:2.207,small:[[0,2.143,0,600,518,252,210,.5,1,1.1601],[-1.34,1.057,-1.34,470,965,54,64,.07407407407407407,1,.3536],[1.34,1.057,1.34,528,965,54,64,.07407407407407407,1,.3536],[1.34,1.133,-1.34,586,965,54,64,.07407407407407407,1,.3536],[-1.34,.942,1.34,644,965,54,64,.07407407407407407,1,.3536]]},Am={file:"sky_lantern_l1.b64929b3",w:256,h:256,v:102,high:.067,small:[[-.006,.064,.01,2,2,75,187,.5,.9198,1.033]]},Rm={file:"sky_market_l1.0d292acd",w:704,h:832,v:597,high:1.31,small:[[-.844,.172,.516,185,607,54,52,.5,.9808,.2873],[-.92,.004,.084,117,607,64,59,.5,.8569,.3259],[-.428,.004,.905,250,518,96,74,.5,.8341,.4088],[.013,.003,.471,243,607,78,50,.5,.7976,.2762],[.314,.004,.162,458,681,38,33,.5,.8388,.1823],[.619,0,.592,416,607,50,46,.5,.853,.2541],[.05,.003,1.071,579,607,37,43,.5,.8791,.2375],[.328,0,1.086,470,607,48,46,.5,.8583,.2541],[.628,.002,1.072,325,607,51,49,.5,.8596,.2707],[.878,.003,1.087,620,607,37,43,.5,.8791,.2375],[-.19,.003,-1.044,661,607,36,43,.5,.8819,.2375],[-1.088,.262,-.947,28,607,85,69,.5,.9855,.3812],[-1.074,.262,-.824,79,518,82,78,.5,.9231,.4309],[-1.096,.262,-.643,522,607,53,44,.5,.8864,.2431],[-.801,.262,-.66,2,681,34,40,.5,.875,.221],[-.156,1.193,-.469,165,518,81,75,.0494,.9867,.4143]]},Cm={file:"sky_market_l2.42872c9b",w:768,h:832,v:684,high:1.498,small:[[-.133,1.19,-.499,374,677,40,36,.5,.9444,.1989],[-.844,.172,.516,2,621,54,52,.5,.9808,.2873],[-.92,.004,.084,517,524,64,59,.5,.8569,.3259],[-.428,.004,.905,127,524,96,74,.5,.8341,.4088],[.013,.003,.471,60,621,78,50,.5,.7976,.2762],[.314,.004,.162,418,677,38,33,.5,.8388,.1823],[.619,0,.592,282,621,50,46,.5,.853,.2541],[.05,.003,1.071,445,621,37,43,.5,.8791,.2375],[.328,0,1.086,336,621,48,46,.5,.8583,.2541],[.628,.002,1.072,142,621,51,49,.5,.8596,.2707],[.878,.003,1.087,486,621,37,43,.5,.8791,.2375],[-.19,.003,-1.044,527,621,36,43,.5,.8819,.2375],[.477,.746,.68,390,2,122,158,.5,.9937,.8728],[.729,.97,.869,492,390,81,112,.5,.9911,.6187],[.434,.67,.84,567,621,72,42,.5,.881,.232],[-1.069,.004,-.83,35,524,88,84,.5,.8652,.464],[-1.087,.003,-.628,388,621,53,44,.5,.8382,.2431],[-.801,.003,-.624,643,621,37,42,.5,.8762,.232],[-.24,.001,-.827,494,677,33,29,.5,.8372,.1602],[-1.314,0,1.037,664,524,73,56,.5,.83,.3094],[-.716,.001,1.322,585,524,75,58,.5,.8317,.3204],[.298,1.466,-.439,197,621,81,49,.0494,.9796,.2707]]},Pm={file:"sky_market_l3.f8b6acc5",w:896,h:1056,v:1617,high:2.337,small:[[-.435,1.538,-.62,273,835,40,36,.5,.9444,.1989],[-.883,.172,.555,2,779,54,52,.5,.9808,.2873],[-.959,.004,.123,496,701,64,59,.5,.8569,.3259],[-.467,.004,.944,2,701,96,74,.5,.8341,.4088],[-.026,.003,.511,196,779,78,50,.5,.7976,.2762],[.275,.004,.202,573,835,38,33,.5,.8388,.1823],[.488,1.199,.629,184,390,122,158,.5,.9937,.8728],[.693,1.422,.85,239,567,81,112,.5,.9911,.6187],[.871,.721,1.105,310,390,122,158,.5,.9937,.8728],[1.17,.855,1.232,324,567,81,112,.5,.9911,.6187],[.176,.395,1.035,700,390,64,135,.5,.9926,.7458],[.422,1.123,.797,120,835,66,40,.5,.875,.221],[-1.222,.003,-1.028,707,567,86,82,.5,.8649,.453],[-1.241,.002,-.829,413,779,52,43,.5,.8372,.2375],[-.975,.003,-.814,331,779,36,44,.5,.8845,.2431],[-.563,.003,-1.324,469,779,37,43,.5,.8791,.2375],[-.583,.003,-1.14,510,779,37,43,.5,.8791,.2375],[-.607,.001,-.928,30,879,33,28,.5,.8314,.1547],[-.006,.004,1.092,551,779,38,42,.5,.8733,.232],[.687,.004,1.238,593,779,47,42,.5,.8476,.232],[.967,.001,1.24,278,779,49,48,.5,.8617,.2652],[1.205,.004,1.256,371,779,38,44,.5,.8791,.2431],[-1.338,0,1.076,775,701,73,56,.5,.83,.3094],[-.748,.001,1.337,564,701,75,58,.5,.8317,.3204],[.325,2.26,-.606,190,835,79,38,.0506,.9737,.2099]]},Lm={file:"sky_mine_l1.8db1d7bd",w:512,h:640,v:777,high:1.371,small:[[.447,.491,.182,455,503,23,31,.5,.9032,.1713],[.332,.001,.511,2,449,58,50,.5,.8456,.2762],[-.144,.001,.316,109,449,58,48,.5,.8392,.2652],[-.03,.088,.077,171,449,26,48,.5,.9192,.2652],[-.336,.001,.281,2,551,24,27,.5,.8652,.1492],[-.721,.004,-.669,148,503,46,44,.5,.8573,.2431],[-.491,.004,-.658,387,503,30,38,.5,.8853,.2099],[-.435,.002,.024,482,503,27,31,.5,.871,.1713],[-.83,0,.209,198,503,65,44,.5,.8055,.2431],[-.838,0,.545,275,449,65,46,.5,.8139,.2541],[-.331,.003,.831,201,449,70,48,.5,.8092,.2652],[.693,.004,.291,421,503,30,35,.5,.8754,.1933],[.681,.002,.796,390,367,60,54,.5,.8526,.2983],[-.397,.644,-.484,64,449,41,50,.1268,.548,.2762]]},Dm={file:"sky_mine_l2.6f855934",w:640,h:704,v:852,high:1.563,small:[[.538,.841,-.042,550,392,19,63,.5,.9524,.348],[.348,.128,.363,94,465,36,58,.5,.9828,.3204],[.262,.001,.113,398,262,58,98,.5,.9212,.5414],[.621,.051,.418,573,392,56,62,.5,.8871,.3425],[.002,.005,.053,326,528,56,40,.5,.813,.221],[-.708,.003,-.828,34,578,37,37,.5,.8595,.2044],[-.883,0,-.813,110,578,32,30,.5,.8467,.1657],[-.632,.001,-.703,190,619,16,20,.5,.866,.1105],[-.363,.001,-.012,386,528,42,40,.5,.855,.221],[-.838,.003,.167,214,528,62,44,.5,.8136,.2431],[-.615,.001,.189,467,578,33,27,.5,.8252,.1492],[-.331,.004,.409,362,465,54,48,.5,.8492,.2652],[-.592,.004,.881,420,465,64,48,.5,.8242,.2652],[-.256,.005,.889,100,528,56,46,.5,.8374,.2541],[.09,.005,.75,75,578,31,32,.5,.86,.1768],[.364,.001,.933,280,528,42,44,.5,.8682,.2431],[.68,.001,.906,146,578,24,29,.5,.8745,.1602],[.824,.001,.91,174,578,24,29,.5,.8745,.1602],[-.103,1.239,-.553,160,528,50,46,.08,.9783,.2541]]},Im={file:"sky_mine_l3.a5772a96",w:640,h:736,v:2115,high:1.336,small:[[.211,.447,-.086,435,560,26,28,.5,.9643,.1547],[-.124,.002,-.009,374,409,52,72,.5,.9028,.3977],[-.929,.002,-.829,202,409,60,88,.5,.9095,.4861],[-.875,0,-.508,362,560,32,29,.5,.8414,.1602],[-.884,.001,-.268,398,560,33,29,.5,.8372,.1602],[-.865,.001,-.061,487,560,33,27,.5,.8252,.1492],[-.716,.001,-.772,380,601,25,20,.5,.812,.1105],[-.701,.004,-.494,409,601,22,20,.5,.83,.1105],[-.663,.003,-.017,170,560,36,34,.5,.8506,.1878],[-.428,.003,-.017,222,601,28,21,.5,.8038,.116],[-.627,.001,.271,524,560,33,27,.5,.8252,.1492],[-.441,0,.269,561,560,32,27,.5,.8296,.1492],[-.272,.003,.608,435,601,28,20,.5,.794,.1105],[-.284,.003,.815,169,601,28,22,.5,.8127,.1215],[-.07,.005,.902,134,601,31,25,.5,.8208,.1381],[.191,.003,.899,597,560,37,27,.5,.8074,.1492],[.497,.002,.925,254,601,18,21,.5,.861,.116],[.6,.001,.919,201,601,17,22,.5,.8727,.1215],[.696,.002,.905,276,601,18,21,.5,.861,.116],[-.532,.003,.536,234,512,53,44,.5,.8382,.2431],[-.864,.003,.579,291,512,53,44,.5,.8382,.2431],[-.571,.003,.872,348,512,53,44,.5,.8382,.2431],[-.856,.003,.868,405,512,53,44,.5,.8382,.2431],[.429,1.289,-.429,2,560,47,37,.0851,.973,.2044]]},Nm={file:"sky_pestControl_l1.a6b5d2e2",w:640,h:672,v:1380,high:1.792,small:[[.309,1.186,.715,76,533,44,44,.5,.9773,.2431],[.375,0,.692,172,533,33,42,.5,.8876,.232],[.115,.004,.776,257,533,38,39,.5,.8636,.2154],[-.328,.001,.132,442,533,42,35,.5,.8343,.1933],[.637,.319,.73,2,533,28,50,.5,.98,.2762],[-.046,.003,.366,448,464,36,61,.5,.9167,.337],[-.069,.004,.561,34,533,38,48,.5,.8892,.2652],[-.101,.003,.14,209,533,44,42,.5,.8562,.232],[-.847,0,.66,280,377,82,74,.5,.8568,.4088],[-.597,.003,.831,124,533,44,44,.5,.8627,.2431],[-.429,1.058,-.493,548,464,66,52,.0606,.9808,.2873]]},Um={file:"sky_pestControl_l2.cf72f51d",w:640,h:736,v:1785,high:1.792,small:[[.309,1.186,.715,174,533,44,44,.5,.9773,.2431],[.531,1.091,.703,378,593,30,26,.5,.9615,.1436],[.644,.002,.821,146,262,27,96,.5,.9583,.5303],[-.326,.001,.119,532,533,49,37,.5,.8205,.2044],[.134,.003,.733,488,464,36,60,.5,.9153,.3315],[.373,.001,.693,270,533,33,42,.5,.8876,.232],[.34,1.512,.762,528,464,72,60,.5,.9167,.3315],[-.046,.003,.366,448,464,36,61,.5,.9167,.337],[-.069,.004,.561,132,533,38,48,.5,.8892,.2652],[-.101,.003,.14,307,533,44,42,.5,.8562,.232],[-.847,0,.66,250,377,82,74,.5,.8568,.4088],[-.597,.003,.831,222,533,44,44,.5,.8627,.2431],[-.429,1.058,-.493,62,533,66,52,.0606,.9808,.2873]]},Fm={file:"sky_pestControl_l3.a72455a7",w:640,h:800,v:2454,high:1.792,small:[[.309,1.186,.715,363,533,44,44,.5,.9773,.2431],[.531,1.091,.703,251,643,30,26,.5,.9615,.1436],[.644,.002,.821,146,262,27,96,.5,.9583,.5303],[-.326,.001,.119,242,598,49,37,.5,.8205,.2044],[.134,.003,.733,42,533,36,60,.5,.9153,.3315],[.373,.001,.693,507,533,33,42,.5,.8876,.232],[.34,1.512,.762,82,533,72,60,.5,.9167,.3315],[-.046,.003,.366,2,533,36,61,.5,.9167,.337],[-.069,.004,.561,321,533,38,48,.5,.8892,.2652],[-.101,.003,.14,544,533,44,42,.5,.8562,.232],[-.847,0,.66,406,377,82,74,.5,.8568,.4088],[-.597,.003,.831,411,533,44,44,.5,.8627,.2431],[-.733,.004,-.666,465,262,72,86,.5,.8907,.4751],[-.261,.003,.854,459,533,44,44,.5,.8627,.2431],[-.845,.002,.208,258,533,59,54,.5,.8548,.2983],[-.299,.004,.424,89,643,38,27,.5,.803,.1492],[-.547,.001,-.086,285,643,24,25,.5,.8544,.1381],[.629,1.595,.473,158,533,36,59,.5,.9831,.3259],[.17,1.595,.045,64,598,31,39,.5,.9744,.2154],[.529,.004,.721,295,598,22,32,.5,.8938,.1768],[-.155,1.419,-.431,2,598,58,41,.069,.9756,.2265]]},Om={file:"sky_plantation1_l1.4c07d4a9",w:512,h:576,v:378,high:.869,small:[[-.879,.115,.559,298,341,64,58,.5,.7759,.3204],[-.559,.115,.879,442,341,64,56,.5,.8036,.3094],[-.895,.128,-.488,156,404,68,54,.5,.7963,.2983],[.441,.115,.848,228,404,60,54,.5,.7222,.2983],[-.412,.004,.373,366,341,72,58,.5,.8379,.3204],[.224,.003,.417,331,262,86,68,.5,.8371,.3757],[.244,.004,-.158,316,462,22,23,.5,.8522,.1271],[.372,.002,-.184,189,462,26,28,.5,.8614,.1547],[-.226,.001,-.172,161,462,24,29,.5,.8745,.1602],[-.52,.004,-.312,219,462,29,25,.5,.8304,.1381],[-.541,.004,-.662,50,462,38,39,.5,.8636,.2154],[-.527,.002,-.458,123,462,34,32,.5,.8487,.1768],[.395,.185,-.34,92,462,27,38,.1481,.9737,.2099]]},km={file:"sky_plantation1_l2.9b9b3635",w:640,h:800,v:642,high:1.464,small:[[-.323,1.351,-.747,72,630,36,39,.5,.9231,.2154],[.059,.153,.637,88,564,80,60,.5,.9833,.3315],[.106,0,.441,172,564,82,58,.5,.8172,.3204],[-.246,0,.621,2,564,82,62,.5,.829,.3425],[.021,.003,.932,562,564,62,50,.5,.836,.2762],[-.158,.004,.877,246,630,30,31,.5,.8594,.1713],[.493,.002,.952,365,262,84,102,.5,.8937,.5635],[.048,.003,.053,182,630,28,33,.5,.8752,.1823],[-.514,.003,-.103,214,630,28,33,.5,.8752,.1823],[-.645,.004,-.265,598,630,29,25,.5,.8304,.1381],[-.265,.002,-.055,478,414,84,66,.5,.8358,.3646],[-.803,.004,.483,378,414,96,68,.5,.8194,.3757],[-.561,1.135,-.895,518,564,40,51,.1925,.4441,.2817]]},Bm={file:"sky_plantation1_l3.3dad7fa8",w:640,h:800,v:1614,high:1.538,small:[[.122,.001,.16,566,262,58,74,.5,.8957,.4088],[.051,.002,.386,168,638,34,28,.5,.8271,.1547],[-.846,.004,-.81,211,484,46,48,.5,.8692,.2652],[-.749,.003,-.149,233,590,44,40,.5,.849,.221],[-.737,.004,-.373,348,638,22,25,.5,.864,.1381],[-.635,.004,.01,292,638,22,27,.5,.8741,.1492],[-.269,.001,.05,302,590,42,36,.5,.8389,.1989],[-.164,0,.297,443,590,48,32,.5,.7963,.1768],[-.144,.002,.472,482,638,18,20,.5,.854,.1105],[.056,.003,.514,458,638,20,21,.5,.8495,.116],[.157,.001,.554,46,673,16,18,.5,.8511,.0994],[.306,.003,.593,79,590,44,44,.5,.8627,.2431],[.353,.002,.937,261,484,52,48,.5,.8542,.2652],[.728,.002,.905,127,590,52,44,.5,.8409,.2431],[.106,.002,.863,318,638,26,27,.5,.8563,.1492],[-.883,.001,.218,430,638,24,22,.5,.8345,.1215],[-.917,.002,.386,90,638,34,31,.5,.8439,.1713],[-.906,0,.648,450,409,48,56,.5,.8836,.3094],[-.889,.003,.882,128,638,36,31,.5,.8361,.1713],[-.666,.004,.901,502,409,46,52,.5,.8792,.2873],[-.284,.004,.909,183,590,46,42,.5,.8505,.232],[.073,1.513,-.425,495,590,50,32,.08,.9688,.1768]]},zm={file:"sky_plantation2_l1.35b220ed",w:512,h:544,v:372,high:.871,small:[[-.562,.001,-.493,86,334,92,60,.5,.8033,.3315],[-.383,.004,-.129,152,401,39,34,.5,.84,.1878],[-.769,.002,.159,219,401,34,29,.5,.8331,.1602],[-.761,.002,.355,450,401,34,27,.5,.8207,.1492],[-.538,.002,.39,56,401,52,38,.5,.8158,.2099],[-.246,.005,.383,80,445,31,25,.5,.8208,.1381],[-.528,.002,.79,257,401,43,29,.5,.7959,.1602],[-.3,.002,.753,304,401,34,29,.5,.8331,.1602],[.798,.002,.226,342,401,34,29,.5,.8331,.1602],[.733,.077,.502,2,445,34,27,.5,.8207,.1492],[.466,.077,.518,2,401,50,40,.5,.831,.221],[.564,.003,-.009,195,401,20,31,.5,.8981,.1713],[-.741,.003,.749,40,445,36,27,.5,.8119,.1492],[.254,.683,.108,112,401,36,37,.9528,-.1446,.2044]]},Gm={file:"sky_plantation2_l2.a75748df",w:576,h:576,v:633,high:.892,small:[[-.163,.003,.077,113,478,20,23,.5,.8626,.1271],[-.011,.002,.042,181,478,18,17,.5,.8282,.0939],[.407,.003,.116,505,442,36,27,.5,.8119,.1492],[.747,.002,.784,108,442,26,31,.5,.8748,.1713],[.795,.004,.908,155,478,22,20,.5,.83,.1105],[-.818,.005,.795,2,398,56,40,.5,.813,.221],[.419,.004,.815,62,398,54,40,.5,.819,.221],[-.562,.001,-.493,2,334,92,60,.5,.8033,.3315],[-.383,.004,-.129,420,398,39,34,.5,.84,.1878],[-.767,0,.158,162,442,34,29,.5,.8331,.1602],[-.759,0,.353,2,478,34,27,.5,.8207,.1492],[-.535,0,.387,324,398,52,38,.5,.8158,.2099],[-.24,0,.377,78,478,31,25,.5,.8208,.1381],[-.528,.002,.79,200,442,43,29,.5,.7959,.1602],[-.3,.002,.753,247,442,34,29,.5,.8331,.1602],[.798,.002,.226,285,442,34,29,.5,.8331,.1602],[.827,0,.407,40,478,34,27,.5,.8207,.1492],[.561,0,.424,120,398,50,40,.5,.831,.221],[.564,.003,-.009,138,442,20,31,.5,.8981,.1713],[.254,.683,.108,380,398,36,37,.9528,-.1446,.2044]]},Hm={file:"sky_plantation2_l3.8641bf5f",w:576,h:608,v:813,high:1.119,small:[[-.1,.843,-.673,353,478,24,21,.5,.5833,.116],[-.155,.003,.069,329,478,20,23,.5,.8626,.1271],[-.003,.002,.034,452,478,18,17,.5,.8282,.0939],[.415,.003,.108,2,478,36,27,.5,.8119,.1492],[.755,.002,.777,168,442,26,31,.5,.8748,.1713],[.803,.004,.901,399,478,22,20,.5,.83,.1105],[-.811,.005,.787,2,398,56,40,.5,.813,.221],[.427,.004,.807,62,398,54,40,.5,.819,.221],[-.554,.001,-.501,2,334,92,60,.5,.8033,.3315],[-.375,.004,-.137,512,398,39,34,.5,.84,.1878],[-.759,0,.15,222,442,34,29,.5,.8331,.1602],[-.751,0,.345,42,478,34,27,.5,.8207,.1492],[-.527,0,.379,374,398,52,38,.5,.8158,.2099],[-.233,0,.369,260,478,31,25,.5,.8208,.1381],[-.521,.002,.782,260,442,43,29,.5,.7959,.1602],[-.292,.002,.745,307,442,34,29,.5,.8331,.1602],[.805,.002,.218,345,442,34,29,.5,.8331,.1602],[.835,0,.4,80,478,34,27,.5,.8207,.1492],[.568,0,.416,120,398,50,40,.5,.831,.221],[.572,.003,-.017,198,442,20,31,.5,.8981,.1713],[.082,1.132,-.285,295,478,30,25,.5,.96,.1381],[-.876,.004,-.808,430,398,29,37,.5,.8854,.2044],[-.901,.004,-.552,174,398,46,40,.5,.843,.221],[-.861,0,-.416,425,478,23,20,.5,.824,.1105],[.15,.844,.014,463,398,45,35,.0889,.9714,.1933]]},Vm={file:"sky_quarry_l1.27475cc3",w:640,h:704,v:903,high:.934,small:[[-.07,.004,.309,262,2,89,180,.5,.9364,.9944],[.234,.261,.509,355,2,80,150,.5,.9309,.8286],[-.198,.004,-.349,2,326,54,46,.5,.8426,.2541],[-.604,.004,-.209,230,326,30,42,.5,.8962,.232],[-.868,.002,-.581,454,459,35,33,.5,.8497,.1823],[-.862,.004,-.42,28,567,22,26,.5,.8692,.1436],[-.828,.005,.348,439,2,81,62,.5,.831,.3425],[-.229,.003,.807,68,262,70,58,.5,.8421,.3204],[-.576,.005,.834,60,326,56,46,.5,.8374,.2541],[.326,.004,.846,147,326,46,44,.5,.8573,.2431],[.193,.004,.697,2,624,22,20,.5,.83,.1105],[.672,.001,.789,26,597,24,23,.5,.8417,.1271],[-.78,.666,-.462,168,419,48,36,.0833,.9722,.1989]]},Wm={file:"sky_quarry_l2.d3b2e143",w:640,h:800,v:1020,high:1.04,small:[[-.07,.004,.309,262,2,89,180,.5,.9364,.9944],[.234,.261,.509,355,2,80,150,.5,.9309,.8286],[-.168,.383,-.012,2,344,68,52,.5,.8654,.2873],[-.198,.004,-.349,566,344,54,46,.5,.8426,.2541],[-.604,.004,-.209,465,400,30,42,.5,.8962,.232],[-.868,.002,-.581,550,535,35,33,.5,.8497,.1823],[-.862,.004,-.42,2,643,22,26,.5,.8692,.1436],[-.828,.005,.348,98,262,81,62,.5,.831,.3425],[-.229,.003,.807,183,262,70,58,.5,.8421,.3204],[-.576,.005,.834,2,400,56,46,.5,.8374,.2541],[.326,.004,.846,89,400,46,44,.5,.8573,.2431],[.193,.004,.697,616,673,22,20,.5,.83,.1105],[.672,.001,.789,2,673,24,23,.5,.8417,.1271],[.482,.234,.698,2,262,92,78,.5,.8487,.4309],[.138,.004,.846,2,700,30,20,.5,.782,.1105],[-.55,.002,.394,291,494,34,36,.5,.8656,.1989],[-.783,.996,-.467,139,400,49,44,.0816,.9773,.2431]]},Xm={file:"sky_quarry_l3.4296d04e",w:704,h:768,v:1335,high:1.219,small:[[-.078,.004,.317,262,2,89,180,.5,.9364,.9944],[.267,.256,.522,355,2,92,152,.5,.9224,.8397],[.281,.756,-.172,91,262,122,91,.5,.8308,.5027],[-.711,.925,-.398,505,547,14,31,.5,.9677,.1713],[-.264,.925,-.357,32,547,13,33,.5,.9697,.1823],[-.197,.004,.057,217,262,14,78,.5,.9687,.4309],[-.881,0,.596,401,618,23,24,.5,.8533,.1326],[-.186,.003,-.165,629,618,20,23,.5,.8626,.1271],[-.132,.003,.936,429,647,28,21,.5,.8038,.116],[.844,0,.836,653,618,32,23,.5,.8,.1271],[-.924,.004,-.56,332,467,38,37,.5,.8562,.2044],[-.648,0,-.156,174,362,32,52,.5,.9115,.2873],[-.836,.005,.356,357,262,81,62,.5,.831,.3425],[-.237,.003,.815,442,262,70,58,.5,.8421,.3204],[-.584,.005,.842,561,362,56,46,.5,.8374,.2541],[.318,.004,.854,648,362,46,44,.5,.8573,.2431],[.185,.004,.705,628,647,22,20,.5,.83,.1105],[.664,.001,.797,2,647,24,23,.5,.8417,.1271],[.474,.234,.706,235,262,92,78,.5,.8487,.4309],[.131,.004,.854,654,647,30,20,.5,.782,.1105],[-.558,.002,.402,540,467,34,36,.5,.8656,.1989],[-.457,1.206,-.425,523,547,48,31,.0833,.9677,.1713]]},qm={file:"sky_shipyard_l1.bac03a34",w:576,h:640,v:1134,high:.785,small:[[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,342,418,34,29,.5,.8331,.1602],[.032,.001,.461,64,418,24,31,.5,.8826,.1713],[.431,.003,.467,92,418,20,31,.5,.8981,.1713],[-.905,.002,.335,342,357,60,42,.5,.8105,.232],[-.899,.004,.793,424,418,21,28,.5,.8829,.1547],[-.788,.003,.905,495,357,36,35,.5,.8549,.1933],[-.929,.001,.937,182,455,16,26,.5,.8969,.1436],[-.651,.003,.963,491,418,12,27,.5,.9185,.1492],[-.336,.001,.953,507,418,16,27,.5,.9007,.1492],[.256,.004,.963,527,418,14,27,.5,.9096,.1492],[.546,.003,.973,545,418,11,27,.5,.923,.1492],[.86,.001,.945,202,455,16,26,.5,.8969,.1436],[-.018,.004,.643,442,486,22,18,.5,.8111,.0994],[.15,.003,.764,523,455,28,23,.5,.8209,.1271],[.658,.003,.757,336,486,20,20,.5,.842,.1105],[.771,.004,.744,2,455,22,27,.5,.8741,.1492],[.904,.004,.549,555,455,14,23,.5,.8939,.1271],[.524,0,.687,116,418,32,31,.5,.8516,.1713],[.387,.002,-.481,152,418,34,31,.5,.8439,.1713],[-.139,.612,.225,28,455,24,27,.5,.8652,.1492],[-.085,.003,-.173,56,455,20,27,.5,.883,.1492],[-.177,-.011,.997,369,455,28,24,.5,.8283,.1326],[-.774,.004,-.285,222,455,29,26,.5,.8369,.1436],[-.914,0,.656,190,418,32,31,.5,.8516,.1713],[.099,.004,-.255,445,357,46,38,.5,.8347,.2099],[-.401,.704,-.224,535,357,38,34,.1053,.9706,.1878]]},Ym={file:"sky_shipyard_l2.43b00422",w:576,h:672,v:1257,high:.785,small:[[-.42,.714,-.514,211,459,19,27,.5,.8889,.1492],[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,2,459,34,29,.5,.8331,.1602],[.032,.001,.461,300,418,24,31,.5,.8826,.1713],[.431,.003,.467,328,418,20,31,.5,.8981,.1713],[.578,0,.429,457,357,32,39,.5,.8821,.2154],[-.905,.002,.335,298,357,60,42,.5,.8105,.232],[-.899,.004,.793,144,459,21,28,.5,.8829,.1547],[-.788,.003,.905,66,418,36,35,.5,.8549,.1933],[-.929,.001,.937,550,459,16,26,.5,.8969,.1436],[-.651,.003,.963,234,459,12,27,.5,.9185,.1492],[-.336,.001,.953,250,459,16,27,.5,.9007,.1492],[.256,.004,.963,270,459,14,27,.5,.9096,.1492],[.546,.003,.973,288,459,11,27,.5,.923,.1492],[.86,.001,.945,2,492,16,26,.5,.8969,.1436],[-.018,.004,.643,480,522,22,18,.5,.8111,.0994],[.15,.003,.764,290,492,28,23,.5,.8209,.1271],[.658,.003,.757,270,522,20,20,.5,.842,.1105],[.771,.004,.744,303,459,22,27,.5,.8741,.1492],[.904,.004,.549,322,492,14,23,.5,.8939,.1271],[.524,0,.687,352,418,32,31,.5,.8516,.1713],[.389,0,-.483,388,418,34,31,.5,.8439,.1713],[-.139,.612,.225,329,459,24,27,.5,.8652,.1492],[-.085,.003,-.173,357,459,20,27,.5,.883,.1492],[-.177,-.011,.997,136,492,28,24,.5,.8283,.1326],[-.91,0,.004,381,459,32,27,.5,.8296,.1492],[-.671,.002,.366,401,357,52,40,.5,.825,.221],[-.932,.004,.651,40,459,30,29,.5,.8497,.1602],[-.866,.003,-.829,417,459,20,27,.5,.883,.1492],[-.401,.704,-.224,106,418,38,34,.1053,.9706,.1878]]},$m={file:"sky_shipyard_l3.4e8d10c3",w:576,h:704,v:1926,high:1.074,small:[[-.478,.649,-.764,546,357,16,39,.5,.9744,.2154],[.305,.778,.148,150,262,74,83,.5,.9639,.4585],[-.113,.002,.331,84,461,34,29,.5,.8331,.1602],[.032,.001,.461,370,418,24,31,.5,.8826,.1713],[.431,.003,.467,398,418,20,31,.5,.8981,.1713],[.578,0,.429,2,418,32,39,.5,.8821,.2154],[-.905,.002,.335,387,357,60,42,.5,.8105,.232],[-.899,.004,.793,251,461,21,28,.5,.8829,.1547],[-.788,.003,.905,204,418,36,35,.5,.8549,.1933],[-.929,.001,.937,70,494,16,26,.5,.8969,.1436],[-.651,.003,.963,318,461,12,27,.5,.9185,.1492],[-.336,.001,.953,334,461,16,27,.5,.9007,.1492],[.256,.004,.963,354,461,14,27,.5,.9096,.1492],[.546,.003,.973,372,461,11,27,.5,.923,.1492],[.86,.001,.945,90,494,16,26,.5,.8969,.1436],[-.018,.004,.643,152,550,22,18,.5,.8111,.0994],[.15,.003,.764,421,494,28,23,.5,.8209,.1271],[.658,.003,.757,457,524,20,20,.5,.842,.1105],[.771,.004,.744,387,461,22,27,.5,.8741,.1492],[.904,.004,.549,453,494,14,23,.5,.8939,.1271],[.524,0,.687,422,418,32,31,.5,.8516,.1713],[.389,0,-.483,458,418,34,31,.5,.8439,.1713],[-.139,.612,.225,413,461,24,27,.5,.8652,.1492],[-.085,.003,-.173,441,461,20,27,.5,.883,.1492],[-.177,-.011,.997,267,494,28,24,.5,.8283,.1326],[-.91,0,.004,465,461,32,27,.5,.8296,.1492],[-.671,.002,.366,490,357,52,40,.5,.825,.221],[-.932,.004,.651,122,461,30,29,.5,.8497,.1602],[-.866,.003,-.829,501,461,20,27,.5,.883,.1492],[-.476,.003,.671,38,418,44,38,.5,.8411,.2099],[-.218,.001,.679,471,494,24,23,.5,.8417,.1271],[-.763,.003,-.226,212,524,19,21,.5,.8552,.116],[-.647,.003,-.111,481,524,20,20,.5,.842,.1105],[-.233,.003,-.103,235,524,20,21,.5,.8495,.116],[-.219,.004,.192,156,461,21,29,.5,.8869,.1602],[-.456,1.023,-.481,110,494,39,26,.1026,.9615,.1436]]},Km={file:"sky_shrine_l1.fd3919b5",w:512,h:576,v:270,high:1.836,small:[[.016,1.831,-.016,2,505,34,30,.5,.9333,.1657],[-.596,.004,.643,310,262,30,80,.5,.9455,.4419],[-.363,0,.613,351,441,48,36,.5,.8189,.1989],[.032,.003,.538,403,441,36,31,.5,.8361,.1713],[.572,1.057,.006,291,441,56,47,.0714,.9787,.2596]]},Zm={file:"sky_shrine_l2.67c3f4eb",w:640,h:736,v:807,high:1.977,small:[[.059,1.952,-.051,316,624,36,24,.5,.9583,.1326],[-.767,.001,-.307,570,375,17,65,.5,.9569,.3591],[-.732,.001,.322,316,456,17,62,.5,.9548,.3425],[-.671,.003,.475,37,624,36,32,.5,.8413,.1768],[-.669,.001,.728,77,624,33,32,.5,.8525,.1768],[.715,1.004,-.028,114,624,42,32,.0952,.9688,.1768]]},Jm={file:"sky_shrine_l3.d404a650",w:640,h:768,v:1218,high:2.449,small:[[-.357,.357,.408,280,472,59,58,.5,.9655,.3204],[-.624,.003,-.603,428,544,28,44,.5,.9064,.2431],[-.407,.004,.676,460,544,29,44,.5,.9036,.2431],[.474,.038,.67,493,544,31,44,.5,.8982,.2431],[-.784,.003,-.294,106,679,20,21,.5,.8495,.116],[-.743,.003,.372,68,679,19,23,.5,.8678,.1271],[-.643,.003,-.732,176,640,12,26,.5,.9154,.1436],[.271,.003,.745,354,640,12,24,.5,.9083,.1326],[.646,.003,.651,370,640,12,24,.5,.9083,.1326],[-.212,.003,.747,91,679,11,23,.5,.9096,.1271],[-.55,.002,.659,537,679,26,20,.5,.806,.1105],[-.412,.001,.814,130,679,25,21,.5,.821,.116],[.487,.001,.775,567,679,25,20,.5,.812,.1105],[.148,1.646,.117,194,706,29,13,.1379,.9231,.0718]]},Qm={file:"sky_smithy_l1.9190c818",w:576,h:672,v:468,high:1.41,small:[[.238,0,.355,309,382,82,96,.5,.8896,.5303],[.102,0,.851,386,488,78,70,.5,.8554,.3867],[.603,.004,.748,2,488,72,88,.5,.8932,.4861],[-.26,.003,.807,2,580,62,44,.5,.8136,.2431],[-.479,.003,.854,145,580,36,34,.5,.8506,.1878],[-.356,.004,.195,68,580,39,39,.5,.8605,.2154],[-.17,.004,.209,111,580,30,39,.5,.8882,.2154],[-.587,.002,-.097,257,580,35,27,.5,.8163,.1492],[-.58,.957,-.613,468,488,45,54,.0933,.2389,.2983]]},jm={file:"sky_smithy_l2.d251e437",w:576,h:672,v:633,high:1.177,small:[[.224,.002,.386,2,452,102,68,.5,.8088,.3757],[.259,.002,.843,300,365,76,74,.5,.8665,.4088],[.782,.002,.413,261,524,52,32,.5,.7813,.1768],[-.221,.004,.752,447,452,38,48,.5,.8892,.2652],[-.361,.001,.256,98,524,41,39,.5,.8544,.2154],[-.152,0,.246,143,524,32,38,.5,.8789,.2099],[-.682,.004,-.74,179,524,38,37,.5,.8562,.2044],[-.655,.003,-.556,221,524,36,37,.5,.8627,.2044],[-.423,.001,-.854,86,570,17,28,.5,.9,.1547],[-.89,.002,.647,489,452,52,44,.5,.8409,.2431],[-.838,.004,.87,317,524,46,31,.5,.7974,.1713],[-.582,0,.894,46,524,48,40,.5,.837,.221],[.728,.003,.827,231,570,20,25,.5,.8736,.1381],[-.6,.734,-.422,108,452,43,59,.1674,.5322,.3259]]},t6={file:"sky_smithy_l3.76138690",w:640,h:672,v:1170,high:1.497,small:[[.449,1.158,-.465,523,508,34,32,.5,.9688,.1768],[.455,1.238,-.103,443,554,24,27,.5,.75,.1492],[.224,.002,.386,534,365,102,68,.5,.8088,.3757],[.259,.002,.843,300,365,76,74,.5,.8665,.4088],[.782,.002,.413,561,508,52,32,.5,.7813,.1768],[-.221,.004,.752,338,452,38,48,.5,.8892,.2652],[-.361,.001,.256,214,508,41,39,.5,.8544,.2154],[-.152,0,.246,259,508,32,38,.5,.8789,.2099],[-.682,.004,-.74,295,508,38,37,.5,.8562,.2044],[-.655,.003,-.556,337,508,36,37,.5,.8627,.2044],[-.423,.001,-.854,298,554,17,28,.5,.9,.1547],[-.89,.002,.647,418,452,52,44,.5,.8409,.2431],[-.838,.004,.87,2,554,46,31,.5,.7974,.1713],[-.582,0,.894,60,508,48,40,.5,.837,.221],[.728,.003,.827,2,589,20,25,.5,.8736,.1381],[-.87,.004,-.771,2,508,54,42,.5,.8276,.232],[-.359,0,.476,112,508,40,40,.5,.861,.221],[-.014,0,.885,100,589,23,20,.5,.824,.1105],[.82,0,.812,294,452,40,52,.5,.8931,.2873],[-.197,1.471,-.28,156,508,54,40,.9259,.975,.221]]},e6={file:"sky_statue_l1.d1b2a05c",w:256,h:320,v:342,high:.488,small:[[-.059,.485,-.027,2,2,112,136,.5,.9044,.7513]]},i6={file:"sky_theatre_l1.339fb8be",w:768,h:928,v:1836,high:1.024,small:[[.109,.14,-.109,681,486,42,63,.5,.8889,.348],[-1.373,.004,-.259,116,619,38,41,.5,.8702,.2265],[-1.192,.004,.688,127,390,29,81,.5,.9477,.4475],[1.239,.002,-.755,89,390,34,84,.5,.9424,.464],[-.972,.001,.894,559,741,66,25,.5,.6528,.1381],[.657,.003,1.335,68,619,44,42,.5,.8562,.232],[-1.306,.001,.544,507,706,33,31,.5,.8477,.1713],[-1.27,.004,.657,666,774,21,21,.5,.8438,.116],[-.505,.097,-1.034,367,666,36,33,.5,.8461,.1823],[-.455,.062,-.908,331,741,25,27,.5,.8607,.1492],[.946,0,-.797,205,666,32,34,.5,.8647,.1878],[1.079,.003,1.069,703,741,28,23,.5,.8209,.1271],[.199,1.024,-1.23,649,556,59,44,.0678,.9773,.2431]]},n6={file:"sky_theatre_l2.167952d9",w:896,h:1120,v:2232,high:1.818,small:[[.26,.089,-.256,2,536,89,110,.5,.9364,.6077],[-1.167,.002,-1.02,818,822,34,42,.5,.8848,.232],[-1.248,.024,-.834,822,881,21,29,.5,.8869,.1602],[-1.15,0,.764,847,881,23,29,.5,.8786,.1602],[-1.039,0,.953,724,822,48,51,.5,.8722,.2817],[-.837,.002,1.091,148,926,43,28,.5,.7886,.1547],[.963,0,1.189,277,926,23,27,.5,.8696,.1492],[.801,.005,1.273,2,926,31,29,.5,.8455,.1602],[1.48,1.767,-.332,2,881,58,41,.069,.9756,.2265]]},s6={file:"sky_theatre_l3.665bc7fd",w:960,h:1184,v:4791,high:2.743,small:[[.141,.166,-.141,738,2,94,136,.5,.9485,.7513],[-1.077,.003,-1.056,905,529,44,92,.5,.9343,.5082],[1.01,0,1.193,2,648,38,92,.5,.9422,.5082],[-.936,.005,.85,44,648,56,68,.5,.89,.3757],[-1.408,.004,-.607,456,744,14,46,.5,.947,.2541],[-1.346,.004,-.264,200,744,14,48,.5,.9492,.2652],[-1.318,0,.158,474,744,15,46,.5,.9443,.2541],[-1.324,0,.492,182,803,17,38,.5,.9263,.2099],[-.955,.004,.549,395,803,22,36,.5,.9056,.1989],[-.515,.001,1.133,421,803,24,35,.5,.896,.1933],[-.232,.001,1.087,172,909,33,26,.5,.8185,.1436],[-1.221,0,-1.22,449,803,35,35,.5,.8583,.1933],[-1.143,.004,1.143,488,803,38,35,.5,.848,.1933],[.696,.001,1,367,803,24,37,.5,.9016,.2044],[.423,.004,1.116,209,909,38,26,.5,.7954,.1436],[-.922,.001,-.789,427,878,16,27,.5,.9007,.1492],[-.398,.001,1.234,750,968,16,21,.5,.8724,.116],[.781,0,1.219,173,996,18,19,.5,.8463,.105],[.164,2.679,-.148,845,803,60,30,.0833,.9667,.1657]]},r6={file:"sky_watchtower_l1.a7093e66",w:384,h:384,v:342,high:1.442,small:[[-.07,1.346,-.039,2,134,66,90,.5,.9667,.4972],[.16,1.346,.004,72,134,36,90,.5,.9889,.4972],[-.276,.003,.339,299,273,28,28,.5,.8529,.1547],[-.151,.004,.354,273,273,22,29,.5,.8828,.1602],[.008,0,.328,167,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,139,310,18,21,.5,.8571,.116],[.17,.287,.311,161,310,15,21,.5,.8571,.116],[.188,1.346,.156,112,134,51,53,.0784,.9811,.2928]]},a6={file:"sky_watchtower_l2.2aacdb98",w:384,h:448,v:486,high:1.442,small:[[-.07,1.346,-.039,134,2,66,90,.5,.9667,.4972],[.16,1.346,.004,204,2,36,90,.5,.9889,.4972],[-.276,.003,.339,313,288,28,28,.5,.8529,.1547],[-.151,.004,.354,287,288,22,29,.5,.8828,.1602],[.008,0,.328,155,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,341,325,18,21,.5,.8571,.116],[.17,.287,.311,363,325,15,21,.5,.8571,.116],[-.289,.001,-.219,113,325,24,27,.5,.8652,.1492],[.188,1.346,.156,100,134,51,53,.0784,.9811,.2928]]},o6={file:"sky_watchtower_l3.97e3f3a1",w:384,h:448,v:534,high:1.442,small:[[-.086,1.346,-.055,134,2,82,119,.5,.9748,.6574],[.189,1.346,.033,220,2,29,78,.5,.9872,.4309],[-.186,1.129,-.186,150,325,27,27,.5,.963,.1492],[.188,1.129,.188,297,288,26,29,.5,.9655,.1602],[-.276,.003,.339,353,288,28,28,.5,.8529,.1547],[-.151,.004,.354,327,288,22,29,.5,.8828,.1602],[.008,0,.328,155,134,32,45,.5,.8978,.2486],[-.305,.287,-.164,152,356,18,21,.5,.8571,.116],[.17,.287,.311,174,356,15,21,.5,.8571,.116],[-.289,.001,-.219,181,325,24,27,.5,.8652,.1492],[.188,1.346,.156,100,134,51,53,.0784,.9811,.2928]]},l6={file:"sky_weaver_l1.64413608",w:512,h:640,v:342,high:1.169,small:[[.506,1.123,-.689,65,587,19,20,.5,.95,.1105],[.207,.004,.039,339,531,47,46,.5,.8609,.2541],[-.432,.003,.854,204,463,78,58,.5,.8255,.3204],[.567,.002,.37,2,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,2,531,53,52,.5,.8631,.2873],[-.738,.001,-.45,215,531,50,49,.5,.862,.2707],[-.694,.003,-.235,390,531,44,40,.5,.849,.221],[-.83,.001,.599,438,531,49,40,.5,.834,.221],[-.85,.004,.311,286,463,80,56,.5,.815,.3094],[-.514,1.125,-.54,151,531,60,51,.0667,.9804,.2817]]},c6={file:"sky_weaver_l2.7afd834c",w:576,h:704,v:456,high:1.169,small:[[.506,1.123,-.689,214,587,19,27,.5,.963,.1492],[.789,0,.875,515,463,48,53,.5,.877,.2928],[.182,.001,.908,451,587,33,23,.5,.7948,.1271],[-.789,0,.812,516,531,40,31,.5,.8206,.1713],[-.423,.003,.442,352,463,69,55,.5,.8356,.3038],[-.398,.002,.89,204,463,60,64,.5,.8756,.3536],[.271,.003,.042,428,374,70,76,.5,.8795,.4198],[.567,.002,.37,2,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,2,531,53,52,.5,.8631,.2873],[-.738,.001,-.45,215,531,50,49,.5,.862,.2707],[-.694,.003,-.235,339,531,44,40,.5,.849,.221],[-.83,.001,.599,387,531,49,40,.5,.834,.221],[-.85,.004,.311,268,463,80,56,.5,.815,.3094],[-.514,1.125,-.54,151,531,60,51,.0667,.9804,.2817]]},h6={file:"sky_weaver_l3.6453c646",w:640,h:704,v:912,high:1.479,small:[[.789,0,.875,447,467,48,53,.5,.877,.2928],[.182,.001,.908,492,590,33,23,.5,.7948,.1271],[-.789,0,.812,2,590,40,31,.5,.8206,.1713],[-.423,.003,.442,284,467,69,55,.5,.8356,.3038],[-.398,.002,.89,136,467,60,64,.5,.8756,.3536],[.271,.003,.042,428,378,70,76,.5,.8795,.4198],[-.131,1.222,-.686,11,625,23,21,.5,.9524,.116],[.922,1.193,-.203,218,535,42,40,.5,.975,.221],[-.892,.002,-.823,583,535,27,33,.5,.8788,.1823],[.438,.002,.929,46,590,34,29,.5,.8331,.1602],[.721,.293,.486,2,262,95,112,.5,.9732,.6187],[.567,.002,.37,101,262,102,108,.5,.8796,.5966],[-.77,.003,-.687,499,467,53,52,.5,.8631,.2873],[-.738,.001,-.45,94,535,50,49,.5,.862,.2707],[-.694,.003,-.235,264,535,44,40,.5,.849,.221],[-.83,.001,.599,312,535,49,40,.5,.834,.221],[-.85,.004,.311,200,467,80,56,.5,.815,.3094],[.18,1.454,-.462,365,535,58,40,.069,.975,.221]]},d6={file:"sky_woodcutter_l1.30687f3a",w:512,h:512,v:180,high:.882,small:[[.46,.806,.403,295,422,25,39,.5,.9231,.2154],[-.481,0,.012,2,262,122,84,.5,.8167,.464],[-.784,.003,-.2,304,350,94,64,.5,.8119,.3536],[-.221,.003,.753,173,422,70,44,.5,.7918,.2431],[.028,.003,-.122,421,422,36,33,.5,.8461,.1823],[.243,.003,.655,381,422,36,34,.5,.8506,.1878],[.524,.003,.671,247,422,44,42,.5,.8562,.232],[.399,.822,-.399,324,422,53,37,.0755,.973,.2044]]},u6={file:"sky_woodcutter_l2.d46b2857",w:640,h:672,v:537,high:1.433,small:[[.425,1.414,-.191,42,586,30,31,.5,.6452,.1713],[.619,1.242,.553,580,524,46,36,.5,.9167,.1989],[-.59,.153,-.418,354,458,124,60,.5,.85,.3315],[-.835,.003,-.345,76,586,36,31,.5,.8361,.1713],[-.418,0,.105,206,381,98,66,.5,.8103,.3646],[-.874,.002,.304,308,381,84,64,.5,.8306,.3536],[-.48,0,.84,396,381,90,64,.5,.8194,.3536],[-.878,.003,-.747,210,622,28,25,.5,.8352,.1381],[-.042,.002,-.13,328,586,26,27,.5,.8563,.1492],[.084,.004,.088,530,524,46,38,.5,.8347,.2099],[.144,.004,.571,242,622,21,21,.5,.8438,.116],[.22,.003,.741,2,586,36,32,.5,.8413,.1768],[.497,.003,.815,2,524,94,58,.5,.7924,.3204],[.762,1.148,.639,276,524,36,49,.8694,-.099,.2707]]},f6={file:"sky_woodcutter_l3.6dd4d612",w:640,h:736,v:972,high:1.727,small:[[.256,1.131,.119,563,537,26,42,.5,.9286,.232],[.445,1.346,.461,172,262,78,88,.5,.9886,.4861],[-.691,.37,-.66,2,593,96,42,.5,.9762,.232],[-.847,.001,-.59,418,406,50,64,.5,.8944,.3536],[-.768,.003,-.185,556,406,78,58,.5,.8255,.3204],[-.484,.001,.351,2,406,108,66,.5,.7921,.3646],[-.05,.002,.331,102,593,34,36,.5,.8656,.1989],[-.043,.004,.102,363,593,29,27,.5,.843,.1492],[-.773,.001,.062,456,593,24,25,.5,.8544,.1381],[-.866,.004,.498,472,406,80,60,.5,.8273,.3315],[-.428,.004,.889,278,537,72,52,.5,.8192,.2873],[.252,0,.619,56,639,15,21,.5,.8781,.116],[.694,.001,.654,75,639,25,21,.5,.821,.116],[.763,.004,.846,140,593,46,34,.5,.8153,.1878],[.92,.408,.514,242,593,21,32,.5,.9063,.1768],[.28,1.714,-.116,190,593,48,34,.0833,.9706,.1878]]},p6={sky_barracks_l1:U8,sky_barracks_l2:F8,sky_barracks_l3:O8,sky_bathhouse_l1:k8,sky_bathhouse_l2:B8,sky_bathhouse_l3:z8,sky_clinic_l1:G8,sky_clinic_l2:H8,sky_clinic_l3:V8,sky_depot_l1:W8,sky_depot_l2:X8,sky_depot_l3:q8,sky_farm_l1:Y8,sky_farm_l2:$8,sky_farm_l3:K8,sky_fibreFarm_l1:Z8,sky_fibreFarm_l2:J8,sky_fibreFarm_l3:Q8,sky_fireStation_l1:j8,sky_fireStation_l2:tm,sky_fireStation_l3:em,sky_fishery_l1:im,sky_fishery_l2:nm,sky_fishery_l3:sm,sky_fountain_l1:rm,sky_garden_l1:am,sky_grandTemple_l1:om,sky_grandTemple_l2:lm,sky_grandTemple_l3:cm,sky_herbGarden_l1:hm,sky_herbGarden_l2:dm,sky_herbGarden_l3:um,sky_house_t1:fm,sky_house_t2:pm,sky_house_t3:mm,sky_house_t4:gm,sky_house_t5:_m,sky_inn_l1:vm,sky_inn_l2:xm,sky_inn_l3:Mm,sky_landmark_l0:ym,sky_landmark_l1:Sm,sky_landmark_l2:wm,sky_landmark_l3:bm,sky_landmark_l4:Em,sky_landmark_l5:Tm,sky_lantern_l1:Am,sky_market_l1:Rm,sky_market_l2:Cm,sky_market_l3:Pm,sky_mine_l1:Lm,sky_mine_l2:Dm,sky_mine_l3:Im,sky_pestControl_l1:Nm,sky_pestControl_l2:Um,sky_pestControl_l3:Fm,sky_plantation1_l1:Om,sky_plantation1_l2:km,sky_plantation1_l3:Bm,sky_plantation2_l1:zm,sky_plantation2_l2:Gm,sky_plantation2_l3:Hm,sky_quarry_l1:Vm,sky_quarry_l2:Wm,sky_quarry_l3:Xm,sky_shipyard_l1:qm,sky_shipyard_l2:Ym,sky_shipyard_l3:$m,sky_shrine_l1:Km,sky_shrine_l2:Zm,sky_shrine_l3:Jm,sky_smithy_l1:Qm,sky_smithy_l2:jm,sky_smithy_l3:t6,sky_statue_l1:e6,sky_theatre_l1:i6,sky_theatre_l2:n6,sky_theatre_l3:s6,sky_watchtower_l1:r6,sky_watchtower_l2:a6,sky_watchtower_l3:o6,sky_weaver_l1:l6,sky_weaver_l2:c6,sky_weaver_l3:h6,sky_woodcutter_l1:d6,sky_woodcutter_l2:u6,sky_woodcutter_l3:f6},m6=2048,g6=2048,_6={traders:{v:342,small:[[.806,.004,.388],[.499,.258,.832],[-.367,.004,.013],[-.903,.243,.927]]},market:{v:630,small:[[-.342,.048,-.168],[.171,.054,.329],[.327,0,1.178],[-1.188,.004,-.308],[-1.031,.002,-.322],[-1.069,.322,1.373],[-.92,.003,.648],[-.076,.719,.076]]},fishers:{v:168,small:[[-.782,.001,-.385],[.068,.002,.246],[-.325,.002,.041],[-.206,.002,.206],[.872,.883,-.356]]},timber:{v:336,small:[[-.167,.004,.682],[-.641,1.12,-.32]]},shrine:{v:348,small:[[.102,.36,.732]]},compound:{v:156,small:[[-.644,0,.442],[-.605,.002,.604],[.724,.002,.823]]},farm:{v:138,small:[[.01,.003,.719],[-.604,.004,.26],[-.761,.004,.228],[-.184,.003,.728],[.062,.004,.222],[-.726,.994,-.368]]},weaving:{v:258,small:[[-.034,0,.551],[-.059,.002,.025],[.092,.001,.818],[-.15,.005,.822]]},wharf:{v:138,small:[[.56,.129,.707],[.168,.129,.534],[-.23,.13,.463],[-.751,.002,-.495],[-.593,.001,-.321],[-.573,.003,.15],[-.579,.002,.286],[-.444,1.029,-.204]]},canoes:{v:258,small:[[-.841,0,.058],[-.463,.004,-.739],[-.803,.001,-.499],[-.207,.005,-.829]]},cottonfarm:{v:276,small:[[-.678,.004,-.455],[-.659,.002,-.309],[-.652,.001,.34],[-.649,.002,.481],[-.42,.004,.647],[-.465,.1,.305],[-.317,.099,.454],[-.517,.097,-.233],[-.287,.096,-.076],[.346,.004,.678]]}},v6={traders0:[751,1867,22,29,.4932,.8865,.1602],traders1:[1611,1823,19,34,.4947,.9089,.1878],traders2:[949,1867,19,26,.5053,.8734,.1436],traders3:[499,1607,52,54,.0962,.9815,.2983],market0:[291,1867,25,31,.51,.8548,.1713],market1:[812,1867,24,28,.5,.8431,.1547],market2:[1032,1461,31,63,.5048,.927,.348],market3:[349,1541,35,59,.5,.9103,.3259],market4:[265,1867,20,32,.4925,.9061,.1768],market5:[799,1724,60,41,.4992,.8,.2265],market6:[1324,1777,68,40,.5015,.7726,.221],market7:[1068,1823,53,36,.0755,.9722,.1989],fishers0:[77,1724,59,46,.5017,.8327,.2541],fishers1:[865,1724,63,41,.4952,.7829,.2265],fishers2:[1162,1823,36,35,.4903,.8573,.1933],fishers3:[1194,1867,36,23,.5,.7823,.1271],fishers4:[3,1724,68,47,.0735,.9787,.2596],timber0:[142,1724,40,46,.4987,.863,.2541],timber1:[883,1461,73,66,.0685,.9848,.3646],shrine0:[453,1607,40,55,.4938,.8909,.3038],compound0:[931,1823,34,38,.5029,.8528,.2099],compound1:[1236,1867,24,20,.4937,.8048,.1105],compound2:[1113,1177,65,91,.0462,.989,.5027],farm0:[1110,1607,70,53,.5036,.8283,.2928],farm1:[297,1724,36,45,.5014,.88,.2486],farm2:[842,1867,36,28,.4958,.8071,.1547],farm3:[163,1867,36,33,.4903,.8425,.1823],farm4:[1029,1823,33,37,.4939,.8541,.2044],farm5:[1698,1668,51,48,.9216,.9792,.2652],weaving0:[1755,1668,40,48,.5037,.8833,.2652],weaving1:[188,1724,38,46,.4921,.8717,.2541],weaving2:[934,1724,37,41,.5,.8608,.2265],weaving3:[1204,1823,44,35,.5,.8145,.1933],wharf0:[1387,935,70,110,.5036,.91,.6077],wharf1:[629,1607,58,54,.4966,.8556,.2983],wharf2:[971,1823,52,38,.4981,.8131,.2099],wharf3:[1069,1461,71,63,.5,.8411,.348],wharf4:[322,1867,20,31,.5,.8777,.1713],wharf5:[205,1867,26,33,.4942,.8727,.1823],wharf6:[884,1867,25,28,.498,.8571,.1547],wharf7:[1186,1607,59,52,.0847,.9808,.2873],canoes0:[1251,1607,74,52,.4966,.8172,.2873],canoes1:[915,1867,28,28,.5036,.8464,.1547],canoes2:[348,1867,41,31,.4963,.813,.1713],canoes3:[232,1724,59,46,.4983,.8153,.2541],cottonfarm0:[237,1867,22,33,.5,.897,.1823],cottonfarm1:[425,1867,34,30,.5,.8387,.1657],cottonfarm2:[395,1867,24,31,.5,.8826,.1713],cottonfarm3:[779,1867,27,29,.5,.8621,.1602],cottonfarm4:[1254,1823,38,35,.5,.848,.1933],cottonfarm5:[1298,1823,31,35,.5,.872,.1933],cottonfarm6:[1127,1823,29,36,.5,.8822,.1989],cottonfarm7:[457,1541,44,59,.5,.8976,.3259],cottonfarm8:[1446,1461,57,63,.5,.8794,.348],cottonfarm9:[962,1461,64,65,.5,.8702,.3591]},Ni={w:m6,h:g6,kinds:_6,frames:v6},O0=2048,xr=8,Ds="uniform highp sampler2DArray uSkins;",fi=(navigator.deviceMemory??8)<=4?.5:1,ti=s=>Math.ceil(s*fi),kc=s=>createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none",...fi<1?{resizeWidth:ti(s.width),resizeHeight:ti(s.height),resizeQuality:"high"}:{}});class x6{constructor(t){N(this,"map",{value:null});N(this,"rows",[]);N(this,"free",[]);N(this,"kept",new Map);this.renderer=t,t.domElement.addEventListener("webglcontextrestored",()=>{if(!this.map.value)return;if(this.map.value=this.stack(this.sheets),fi===1){this.fill([...this.kept.values()].map(n=>()=>this.lay(n.img,n.slot)));return}const e=[...this.kept.values()],i=this.map.value;Promise.all(e.map(n=>kc(n.img))).then(n=>{this.map.value===i&&this.fill(e.map((r,a)=>()=>this.lay(n[a],r.slot))),n.forEach(r=>r.close())})})}slot(t){var e;return(e=this.kept.get(t))==null?void 0:e.slot}get sheets(){var t;return((t=this.map.value)==null?void 0:t.image.depth)??0}add(t){const e=(o,l)=>l.img.height-o.img.height||l.img.width-o.img.width,i=t.filter(o=>!this.kept.has(o.name)).sort(e),n=this.map.value;if(!i.length)return!1;for(const{name:o,img:l}of i)this.kept.set(o,{img:l,slot:this.place(ti(l.width),ti(l.height))});if(n&&n.image.depth>=this.rows.length)return this.fill(i.map(o=>()=>this.lay(o.bits,this.slot(o.name)))),!1;const r=new Map([...this.kept].map(([o,l])=>[o,l.slot])),a=new Map(i.map(o=>[o.name,o.bits]));this.rows=[],this.free=[];for(const o of[...this.kept.values()].sort(e))o.slot=this.place(ti(o.img.width),ti(o.img.height));return this.map.value=this.stack(this.rows.length+1),this.fill([...this.kept].map(([o,l])=>()=>{const c=a.get(o),h=r.get(o);c?this.lay(c,l.slot):this.renderer.copyTextureToTexture(n,this.map.value,new ni(new k(h.x,h.y,h.layer),new k(h.x+h.w,h.y+h.h,h.layer+1)),new k(l.slot.x,l.slot.y,l.slot.layer))})),n==null||n.dispose(),!0}drop(t){const e=this.kept.get(t);e&&(this.free.push(e.slot),this.kept.delete(t))}place(t,e){var n;const i=this.free.filter(r=>r.w>=t&&r.h>=e).sort((r,a)=>r.w*r.h-a.w*a.h)[0];if(i)return this.free.splice(this.free.indexOf(i),1),i;for(let r=0;;r++){const a=(n=this.rows)[r]??(n[r]=[]),o=a.find(h=>h.h>=e&&h.x+t<=O0);if(o){const h=o.x;return o.x+=t+xr,{x:h,y:o.y,w:t,h:e,layer:r}}const l=a.at(-1),c=l?l.y+l.h+xr:0;if(c+e<=O0)return a.push({y:c,h:e,x:t+xr}),{x:0,y:c,w:t,h:e,layer:r}}}stack(t){const e=new Ba(null,O0,O0,t);return e.source.dataReady=!1,e.colorSpace=Ce,e.flipY=!0,e.unpackAlignment=4,e.anisotropy=8,e.magFilter=Ie,e.minFilter=gi,e.generateMipmaps=!0,e.needsUpdate=!0,e}fill(t){const e=this.map.value;this.renderer.initTexture(e),t.forEach((i,n)=>{e.generateMipmaps=n===t.length-1,i()}),e.generateMipmaps=!0}lay(t,e){this.renderer.copyTextureToTexture(new Ee(t),this.map.value,null,new k(e.x,e.y,e.layer))}}const M6=""+new URL("solid-Bh1Gps66.bin",import.meta.url).href,y6=""+new URL("solid-_RUwRSaq.webp",import.meta.url).href,ke=(s,t,e)=>Math.max(t,Math.min(e,s)),ue=(s,t,e)=>s+(t-s)*e,I0=(s,t,e)=>{const i=ke((s-t)/(e-t),0,1);return i*i*(3-2*i)},vn=(s,t)=>{const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Mr=(s,t)=>{const e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=n*n*(3-2*n),o=r*r*(3-2*r);return ue(ue(vn(e,i),vn(e+1,i),a),ue(vn(e,i+1),vn(e+1,i+1),a),o)},Is=(s,t)=>Mr(s,t)*.55+Mr(s*2.1+5,t*2.1)*.3+Mr(s*4.3,t*4.3+9)*.15,ie=(s,t,e)=>vn(s*1.31+e*7.7,t*1.73+e*3.1),te=4,Ll=.34,xa=-2.9;function Dl(s,t,e){const n=new Float32Array(t*e),r=Math.max(t,e),a=new Float32Array(r),o=new Int32Array(r),l=new Float32Array(r+1);for(let h=0;h<n.length;h++)n[h]=s[h]?0:1e9;const c=(h,p,u)=>{for(let m=0;m<u;m++)a[m]=n[h+m*p];let d=0;o[0]=0,l[0]=-1e9,l[1]=1e9;for(let m=1;m<u;m++){let x=(a[m]+m*m-a[o[d]]-o[d]*o[d])/(2*m-2*o[d]);for(;x<=l[d];)d--,x=(a[m]+m*m-a[o[d]]-o[d]*o[d])/(2*m-2*o[d]);d++,o[d]=m,l[d]=x,l[d+1]=1e9}d=0;for(let m=0;m<u;m++){for(;l[d+1]<m;)d++;const x=m-o[d];n[h+m*p]=x*x+a[o[d]]}};for(let h=0;h<t;h++)c(h,t,e);for(let h=0;h<e;h++)c(h*t,1,t);for(let h=0;h<n.length;h++)n[h]=Math.sqrt(n[h]);return n}function Il(s,t,e){const i=t*te,n=e*te,r=new Uint8Array(i*n),a=new Uint8Array(i*n);for(let c=0;c<n;c++)for(let h=0;h<i;h++){const p=s((c>>2)*t+(h>>2));r[c*i+h]=p?1:0,a[c*i+h]=p?0:1}const o=Dl(r,i,n),l=Dl(a,i,n);for(let c=0;c<o.length;c++)o[c]=(r[c]?l[c]-.5:.5-o[c])/te;return o}function Nl(s,t,e,i){const n=new Float32Array(s.length),r=(a,o,l,c,h,p)=>{for(let u=0;u<h;u++){const d=u*p;let m=a[d]*(i+1);for(let x=0;x<i;x++)m+=a[d+Math.min(c-1,x)*l];for(let x=0;x<c;x++)m+=a[d+Math.min(c-1,x+i)*l]-a[d+Math.max(0,x-i-1)*l],o[d+x*l]=m/(2*i+1)}};for(let a=0;a<2;a++)r(s,n,1,t,e,t),r(n,s,t,e,t,1)}class S6{constructor(t,e,i,n=!1){N(this,"W");N(this,"H");N(this,"raw");N(this,"table");this.w=e,this.h=i;const r=this.W=e*te,a=this.H=i*te,o=Il(h=>t[h]!=="sea",e,i),l=Il(h=>t[h]==="rock"||t[h]==="ore",e,i);Nl(o,r,a,1),Nl(l,r,a,1);const c=this.raw=new Float32Array(r*a);for(let h=0;h<a;h++)for(let p=0;p<r;p++){const u=h*r+p;let d=o[u];if(d<(n?-1.6:-9)){c[u]=n?xa:-2.65;continue}const m=p/te,x=h/te;d<1.4&&(d+=(Is(m*.7+20,x*.7)-.5)*.42);let f=n?ue(xa,Ll,I0(d,-.62,.02)*.93+.07*I0(d,-.1,.5)):Ll*I0(d,-.32,.8)-2.35*I0(-d,.22,6.5)-.3*I0(-d,-.05,.42);const g=l[u];g>-.35&&(f+=(.62*I0(g,-.3,.9)+.75*I0(g,.7,3))*(.55+Is(m*1.1,x*1.1)*.95)),c[u]=f}this.table=c.slice()}at(t,e){const i=ke(t*te-.5,0,this.W-1.001),n=ke(e*te-.5,0,this.H-1.001),r=Math.floor(i),a=Math.floor(n),o=i-r,l=n-a,c=a*this.W+r,h=this.table;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+this.W]*(1-o)+h[c+this.W+1]*o)*l}level(t){let e=0,i=0;for(let n=Math.floor(t.y*te);n<(t.y+t.size)*te;n++)for(let r=Math.floor(t.x*te);r<(t.x+t.size)*te;r++)e+=this.raw[n*this.W+r]??0,i++;return ke(e/Math.max(1,i),.24,.42)}lay(t){const{W:e,H:i,raw:n,table:r}=this;r.set(n);for(const a of t){const o=this.level(a),l=a.x+a.size,c=a.y+a.size;for(let h=Math.max(0,(a.y-1)*te);h<Math.min(i,(c+1)*te);h++)for(let p=Math.max(0,(a.x-1)*te);p<Math.min(e,(l+1)*te);p++){const u=(p+.5)/te,d=(h+.5)/te,m=Math.max(a.x-u,u-l,a.y-d,d-c),x=h*e+p,f=r[x];r[x]=ue(o,f,I0(m,.02,.6))}}}}class yr{constructor(t,e){N(this,"d");this.w=t,this.h=e,this.d=new Float32Array(t*te*e*te)}mark(t){const e=this.w*te,i=this.h*te;this.d.fill(1);for(const{x:n,y:r,size:a}of t)for(let o=Math.max(0,(r-1)*te);o<Math.min(i,(r+a+1)*te);o++)for(let l=Math.max(0,(n-1)*te);l<Math.min(e,(n+a+1)*te);l++){const c=(l+.5)/te,h=(o+.5)/te,p=Math.max(n-c,c-n-a,r-h,h-r-a),u=o*e+l;p<this.d[u]&&(this.d[u]=p)}}}const wt={time:{value:0},night:{value:0},sun:{value:new k(0,1,0)},top:{value:new Ot},horizon:{value:new Ot},glow:{value:new Ot},noise:{value:null},tiles:{value:null},mapSize:{value:new Dt(1,1)},mist:{value:new Ot},trees:{value:1}};{const t=new Uint8Array(65536),e=new Uint8Array(256*256*4);let i=7;for(let r=0;r<256*256;r++)i=Math.imul(i,1103515245)+12345&2147483647,t[r]=i>>12&255;for(let r=0;r<256;r++)for(let a=0;a<256;a++)e.set([t[r*256+a],t[(r+17&255)*256+(a+37&255)],0,255],(r*256+a)*4);const n=new Os(e,256,256);n.wrapS=n.wrapT=Ss,n.minFilter=n.magFilter=Ie,n.needsUpdate=!0,wt.noise.value=n}const Vi=`
uniform sampler2D uNoise;
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 t=texture2D(uNoise,((i.xy+vec2(37.,17.)*i.z)+f.xy+.5)/256.).rg; return mix(t.x,t.y,f.z); }`;function w6(){const s=new ks({vertexColors:!0,side:Ge});return s.onBeforeCompile=t=>{t.uniforms.uTime=wt.time,t.uniforms.uNight=wt.night,t.uniforms.uNoise=wt.noise,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLoc; attribute float aTex; varying vec3 vLoc, vWp; varying float vTex; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc = aLoc; vTex = aTex; vec4 wp0 = vec4(position,1.);
#ifdef USE_INSTANCING
wp0 = instanceMatrix*wp0;
#endif
vWp = (modelMatrix*wp0).xyz;
if (aTex > 4.5 && aTex < 5.5) { float k = position.y*position.y*.018; transformed.x += sin(uTime*1.3+vWp.x*.7+vWp.z*.5)*k + sin(uTime*3.7+vWp.x*5.)*.004; transformed.z += cos(uTime*1.1+vWp.z*.8)*k; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc, vWp; varying float vTex; uniform float uNight; ${Vi}`).replace("#include <color_fragment>",`#include <color_fragment>
int tx = int(vTex+.5); vec3 q = vLoc; vec3 dc = diffuseColor.rgb;
if (tx==1) dc *= .93 + vn(vWp*4.3)*.13 + (vn(vWp*31.)-.5)*.13;
else if (tx==2) { float g = vn(vec3(q.x*70.,q.y*6.,q.z*70.)); dc *= .95+(g-.5)*.42 - smoothstep(.64,.74,g)*.14; }
else if (tx==5) dc *= .9+vn(vWp*4.3)*.2;
diffuseColor.rgb = dc;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if (tx==5) normal = normalize(vNormal); // leaves are lit by the way they grow, not by which side shows`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (tx==5) totalEmissiveRadiance += diffuseColor.rgb*.16*(1.-uNight);`)},s}const dn=[[5,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85],[6.6,13,"#ffb27a",2.5,"#5f8fc0","#f3c6a0",.9,.95,.12],[9,38,"#ffe6c2",3.5,"#4b94cf","#cfe4e6",1.15,.92,0],[12.5,62,"#fff3df",3.8,"#3f8dcf","#c9e3ec",1.25,.88,0],[16,36,"#ffdcae",3.7,"#3f8fd6","#b9d8e6",1.15,.92,0],[18,14,"#ffb273",3.3,"#5f86b8","#f6c49a",1.25,1,.18],[19,9,"#e58a78",1.2,"#3a4f8a","#cf8b9a",1.15,1.02,.65],[20.2,40,"#86a6ff",1.5,"#182a58","#3d5b96",1.35,1.12,1],[22,50,"#86a6ff",1.6,"#142450","#38548c",1.4,1.12,1],[28,40,"#86a6ff",1.5,"#162754","#3a5690",1.35,1.12,1],[29,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85]],b6=new Ot,rs=new Ot,Sr=2048;class E6{constructor(t,e){N(this,"sun",new wu("#fff",3));N(this,"fill",new Mu("#fff","#a57a55",1));this.renderer=e,t.add(this.sun,this.sun.target,this.fill),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Sr,Sr),this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=2.2}set(t,e){let i=t<5?t+24:t,n=0;for(i=Math.min(i,29);n<dn.length-2&&dn[n+1][0]<i;)n++;const r=dn[n],a=dn[n+1],o=ke((i-r[0])/(a[0]-r[0]),0,1),l=dn[3],c=ue(r[8],a[8],o);e*=c;const h=m=>ue(ue(r[m],a[m],o),l[m],e),p=(m,x)=>m.copy(b6.set(r[x])).lerp(rs.set(a[x]),o).lerp(rs.set(l[x]),e),u=h(1)*Math.PI/180,d=i>28?ue(2.5,-.59,i-28):i>19.6?2.5:ue(-.35,2.75,(i-6)/13);wt.sun.value.set(Math.cos(d)*Math.cos(u),Math.sin(u),Math.sin(d)*Math.cos(u)*.75+.16).normalize(),p(this.sun.color,2),p(wt.top.value,4),p(wt.horizon.value,5),this.sun.intensity=h(3),wt.night.value=h(8),this.fill.color.copy(wt.top.value).lerp(wt.horizon.value,.55).lerp(rs.set("#ffffff"),.35),this.fill.groundColor.set("#a57a55").lerp(rs.set("#1d2c55"),wt.night.value),this.fill.intensity=h(6)*1.25,this.renderer.toneMappingExposure=h(7),wt.glow.value.copy(this.sun.color)}aim(t,e,i){const n=this.sun.shadow.camera,r=i*2/Sr,a=60+i*2;n.right!==i&&(n.left=n.bottom=-i,n.right=n.top=i,n.near=1,n.far=a*2,n.updateProjectionMatrix()),this.sun.target.position.set(Math.round(t/r)*r,0,Math.round(e/r)*r),this.sun.position.copy(this.sun.target.position).addScaledVector(wt.sun.value,a),this.sun.shadow.normalBias=r*1.6}}const Bc="vec3 normal = normalize((viewMatrix*vec4(normalize(uSunDir*vec3(.6,0.,.6)+vec3(0.,1.,0.)),0.)).xyz); vec3 nonPerturbedNormal = normal;",Ul=`
uniform vec3 uSunDir; attribute vec4 aAt; attribute vec4 aRect; attribute vec4 aSize; attribute vec4 aLook; attribute vec4 aSpin; varying vec2 vCard; varying float vSheet; varying vec4 vLook; uniform float uFade; // aSize: width, height, foot x, foot y. aLook: tint, then how solid. aSpin: turn, tiles towards the viewer, shift
vec2 cardOff() { vec2 o = vec2((uv.x-aSize.z)*aSize.x, (uv.y-1.+aSize.w)*aSize.y)*abs(aAt.w); float c = cos(aSpin.x), s = sin(aSpin.x); return vec2(o.x*c+o.y*s, o.y*c-o.x*s)+aSpin.zw; }
void cardUv() { vSheet = aSpin.w; vCard = aRect.xy+vec2(aAt.w<0. ? 1.-uv.x : uv.x,uv.y)*aRect.zw; vLook = vec4(aLook.rgb,aLook.a*uFade); }`,zc="float cl = max(0.,min(diffuseColor.r,diffuseColor.b)-diffuseColor.g); diffuseColor.rgb += (vCloth-vec3(1.,0.,1.))*cl;",Gc="vec3 clothOf(float c) { vec3 s = vec3(floor(c/65536.),floor(mod(c,65536.)/256.),mod(c,256.))/255.; return s*s*(s*.31+.69); }",as=new r0(1,1),Fl=["aAt","aRect","aSize","aLook","aSpin"];function T6(s,t,e){const i=!!e,n=i?"texture(uSkins, vec3(vCard, vSheet))":"texture2D(map, vCard)",r=l=>i?l.replace("+aSpin.zw; }","; }"):l,a=new ks({map:s,alphaTest:.45,alphaToCoverage:!0});a.onBeforeCompile=l=>{l.uniforms.uSunDir=wt.sun,l.uniforms.uFade=t,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${r(Ul)}${i?`varying vec3 vCloth; ${Gc}`:""}`).replace("#include <project_vertex>",`cardUv(); ${i?"vCloth = clothOf(aSpin.z);":""} vec4 foot = viewMatrix*vec4(aAt.xyz,1.); vec2 off = cardOff(); vec4 mvPosition = foot+vec4(off,0.,0.); gl_Position = projectionMatrix*mvPosition;
vec3 up = (viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 dq = projectionMatrix*vec4(mvPosition.xy, foot.z+up.z*max(off.y,0.)/max(up.y,.25)+max(-off.y,0.)*up.y/max(up.z,.2)+.04+aSpin.y, 1.); gl_Position.z = dq.z/dq.w*gl_Position.w;`).replace("#include <worldpos_vertex>","vec4 worldPosition = vec4(aAt.xyz+vec3(0.,max(off.y,0.),0.)+uSunDir*.3,1.); // a little towards the sun, out of its own shadow"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; uniform vec3 uSunDir;${i?` varying vec3 vCloth; varying float vSheet; ${Ds}`:""}`).replace("#include <map_fragment>",`diffuseColor *= ${n}; ${i?zc:""} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a; // the screen mixes in as much of what is behind`).replace("#include <normal_fragment_begin>",Bc)};const o=new Ya({map:s,alphaTest:.45,side:Ge});return o.onBeforeCompile=l=>{l.uniforms.uFade=t,l.uniforms.uSunDir=wt.sun,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${r(Ul)}`).replace("#include <project_vertex>","cardUv(); vec2 off = cardOff(); vec3 rt = normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); vec4 mvPosition = viewMatrix*vec4(aAt.xyz+rt*off.x+vec3(0.,off.y*1.1,0.),1.); gl_Position = projectionMatrix*mvPosition;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; ${i?`varying float vSheet; ${Ds}`:""}`).replace("#include <map_fragment>",`if (vLook.a < .5) discard; diffuseColor *= ${n};`)},a.customProgramCacheKey=()=>`card${i}`,o.customProgramCacheKey=()=>`card shade${i}`,{face:a,shade:o}}class p0{constructor(t,e,i={}){N(this,"mesh");N(this,"n",0);N(this,"room",0);N(this,"at");N(this,"rect");N(this,"size");N(this,"look");N(this,"spin");N(this,"mats");this.sheet=t,this.opts=i,this.mats=T6(t.map,i.fade??{value:1},i.skins),this.mesh=new ye(new vi,this.mats.face),this.mesh.customDepthMaterial=this.mats.shade,this.mesh.castShadow=i.cast??!0,this.mesh.receiveShadow=i.shaded??!0,this.mesh.frustumCulled=!1,this.grow(e)}get count(){return this.n}has(t){return t in this.sheet.frames}grow(t){const e=this.mesh.geometry,i=new vi,n=[this.at,this.rect,this.size,this.look,this.spin];i.index=as.index,i.setAttribute("position",as.attributes.position),i.setAttribute("uv",as.attributes.uv),i.setAttribute("normal",as.attributes.normal);const r=Fl.map((a,o)=>{const l=new Float32Array(t*4);return n[o]&&l.set(n[o]),i.setAttribute(a,new b0(l,4).setUsage(ei)),l});[this.at,this.rect,this.size,this.look,this.spin]=r,i.instanceCount=0,this.mesh.geometry=i,this.room=t,e==null||e.dispose()}begin(){return this.n=0,this}add(t,e,i,n,r={}){const a=this.sheet.frames[t];if(!a)return!1;this.n>=this.room&&this.grow(this.room*2);const o=this.n++*4,{w:l,h:c}=this.sheet,h=r.part??1,p=a[3]*h,u=a[6]*h,d=r.tint??16777215,m=x=>{const f=(d>>x&255)/255;return f*f*(f*.31+.69)};return this.at[o]=e,this.at[o+1]=i,this.at[o+2]=n,this.at[o+3]=(r.scale??1)*(r.flip?-1:1),this.rect[o]=a[0]/l,this.rect[o+1]=1-(a[1]+a[3])/c,this.rect[o+2]=a[2]/l,this.rect[o+3]=p/c,this.size[o]=a[6]*a[2]/a[3],this.size[o+1]=u,this.size[o+2]=r.flip?1-a[4]:a[4],this.size[o+3]=1-(1-a[5])/h,this.look[o]=m(16),this.look[o+1]=m(8),this.look[o+2]=m(0),this.look[o+3]=r.fade??1,this.spin[o]=r.angle??0,this.spin[o+1]=r.near??0,this.spin[o+2]=this.opts.skins?r.cloth??0:r.dx??0,this.spin[o+3]=this.opts.skins?r.sheet??0:r.dy??0,!0}end(){const t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(const e of Fl){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*4),i.needsUpdate=!0}}dispose(){this.mesh.geometry.dispose(),this.mats.face.dispose(),this.mats.shade.dispose()}}function Q0(s,t,e){return{back:s*Math.sin(e)+t*Math.cos(e)<-.01,left:s*Math.cos(e)-t*Math.sin(e)<-.01}}const $t=(s,t,e)=>new k(s,t,e),Ol={none:0,earth:1,wood:2,thatch:3,cloth:4,leaf:5,lit:6,weave:7},Hc=Math.PI*2;let _s=11;const A6=s=>{_s=s},V0=()=>(_s=_s*1103515245+12345&2147483647,_s/2147483647),n0=s=>(V0()-.5)*2*s,Pn={wall:["#bd6a49","earth"],wallLight:["#cc8b66","earth"],wallDark:["#8f4c36","earth"],relief:["#e0a97c","earth"],yard:["#c07a50","earth"],wood:["#80553a","wood"],woodDark:["#5c3b28","wood"],woodLight:["#a87a50","wood"],mat:["#c7a263","weave"],basket:["#b98d4f","weave"],clay:["#b3603a","earth"],clayDark:["#7d4229","earth"],sack:["#d3c19a","cloth"],dark:["#2c1c15","none"],lit:["#4a3020","lit"],indigo:["#34479b","cloth"],ochre:["#e0a530","cloth"],cream:["#efe3c8","cloth"],crimson:["#b5342f","cloth"],teal:["#2f8a83","cloth"],team:["#2f7fe0","cloth"],stone:["#a79684","earth"],leaf:["#6f9f3f","leaf"],leafDark:["#4f8236","leaf"],leafGold:["#8fa445","leaf"],palm:["#7aa845","leaf"],trunk:["#8d7359","wood"],skin:["#6b4029","none"],skinDark:["#4e2d1e","none"],fish:["#aab7bd","none"],yam:["#8a5a38","earth"],soil:["#7c482e","earth"]};class R6{constructor(){N(this,"pos",[]);N(this,"nor",[]);N(this,"col",[]);N(this,"loc",[]);N(this,"tex",[]);N(this,"stack",[new Zt])}at(t,e,i,n,r){this.stack.push(this.stack.at(-1).clone().multiply(new Zt().makeRotationY(n).setPosition(t,e,i))),r(),this.stack.pop()}put(t,e,{m:i,vary:n=.06,smooth:r=!1,tint:a}={}){const[o,l]=Pn[e],c=t.index?t.toNonIndexed():t;r||c.computeVertexNormals();const h=new Ot(a??o),p=1+n0(n),u=Ol[l],d=this.stack.at(-1).clone();i&&d.multiply(i);const m=new It().getNormalMatrix(d),x=c.attributes.position,f=c.attributes.normal,g=c.attributes.loc,_=$t(),E=$t();c.computeBoundingBox();const S=c.boundingBox.getSize($t()),A=S.x>=S.y&&S.x>=S.z?0:S.z>=S.y?2:1,w=V0()*9;for(let v=0;v<x.count;v++){if(_.fromBufferAttribute(x,v),E.fromBufferAttribute(f,v).applyMatrix3(m).normalize(),g)this.loc.push(g.getX(v),g.getY(v),g.getZ(v));else{const L=[_.x,_.y,_.z];this.loc.push(L[(A+1)%3]+w,L[A],L[(A+2)%3]+w)}_.applyMatrix4(d);const b=u===Ol.leaf?1:.7+.3*Vd.smoothstep(_.y,-.02,.22);this.pos.push(_.x,_.y,_.z),this.nor.push(E.x,E.y,E.z),this.col.push(h.r*p*b,h.g*p*b,h.b*p*b),this.tex.push(u)}}box(t,e,i,n,r,a,o,{taper:l=0,ry:c=0,rx:h=0,rz:p=0,...u}={}){const d=new Ji(n,r,a).translate(0,r/2,0);if(l){const m=d.attributes.position;for(let x=0;x<m.count;x++)m.getY(x)>r/2&&(m.setX(x,m.getX(x)-Math.sign(m.getX(x))*l),m.setZ(x,m.getZ(x)-Math.sign(m.getZ(x))*l))}this.put(d,o,{...u,m:new Zt().makeRotationFromEuler(new X0(h,c,p,"YXZ")).setPosition(t,e,i)})}rod(t,e,i,n,{seg:r=6,r2:a=i,...o}={}){const l=e.clone().sub(t),c=l.length();this.put(new Va(a,i,c,r).translate(0,c/2,0),n,{smooth:!0,...o,m:new Zt().compose(t,new Mi().setFromUnitVectors($t(0,1,0),l.normalize()),$t(1,1,1))})}post(t,e,i,n,r=.028,a="wood"){this.rod($t(t+n0(.006),e,i+n0(.006)),$t(t,e+n,i),r,a,{r2:r*.88})}lathe(t,e,i,n,r,a={}){this.put(new qa(n.map(([o,l])=>new Dt(o,l)),a.seg??12).translate(t,e,i),r,{smooth:!0,...a})}ball(t,e,i,n,r,a={}){this.put(new Xa(n,a.detail??1).scale(a.sx??1,a.sy??1,a.sz??1).translate(t,e,i),r,{smooth:!0,...a})}logs(t,e,i,n,r=3,a=.045,o=0){this.at(t,e,i,o,()=>{for(let l=0;l<r;l++)for(let c=0;c<r-l;c++)this.rod($t(-n/2+n0(.03),a+l*a*1.75,(c-(r-l-1)/2)*a*2.02),$t(n/2+n0(.03),a+l*a*1.75,(c-(r-l-1)/2)*a*2.02),a,"woodLight",{seg:7,vary:.12})})}build(){const t=new ge;for(const[e,i,n]of[["position",this.pos,3],["normal",this.nor,3],["color",this.col,3],["aLoc",this.loc,3],["aTex",this.tex,1]])t.setAttribute(e,new ne(i,n));return t}}const D0=(s,t)=>{A6(s);const e=new R6;return t(e),e.build()};function Ns(s,t,e,i,n,r=1){const a=$t(n0(1),n0(1),n0(1)).cross(e).normalize(),o=e.clone().cross(a),l=t.clone().addScaledVector(a,i).addScaledVector(e,i*.25),c=t.clone().addScaledVector(a,-i),h=t.clone().addScaledVector(o,i*.6),p=t.clone().addScaledVector(o,-i*.6),u=new ge;u.setAttribute("position",new ne([c,h,l,c,l,p].flatMap(d=>[d.x,d.y,d.z]),3)),u.setAttribute("normal",new ne(Array(6).fill([e.x,e.y,e.z]).flat(),3)),s.put(u,n,{smooth:!0,vary:.16,tint:"#"+new Ot(Pn[n][0]).multiplyScalar(r).getHexString()})}function C6(s,t,e,i,n,r=.12){s.ball(t.x,t.y,t.z,e*.8,"leafDark",{detail:1,tint:"#476f30",vary:.03});for(let a=0;a<i;a++){const o=1-(a+.5)/i*1.75,l=a*2.39996,c=Math.sqrt(Math.max(0,1-o*o)),h=$t(Math.cos(l)*c,o,Math.sin(l)*c);Ns(s,t.clone().addScaledVector(h,e*(.86+V0()*.2)),h.clone().add($t(0,.35,0)).normalize(),r*(.8+V0()*.5),n,.72+.34*(o+1)/2)}}const un=(s,t,e)=>{for(let i=0;i<t;i++)for(let n=0;n<s;n++)e(-.5+(n+.5)/s+n0(.02),-.5+(i+.5)/t+n0(.02))},wr=(s,t,e,i,n,r,a,o,l=7)=>{s.ball(t,i*.75,e,i*.85,n,{detail:0});for(let c=0;c<l;c++){const h=c*2.4+n0(.4),p=.3+.7*(c/l),u=Math.sqrt(1-p*p*.7);Ns(s,$t(t+Math.cos(h)*i*u,i*(.35+p),e+Math.sin(h)*i*u),$t(Math.cos(h),.7,Math.sin(h)).normalize(),i*.55,n==="leafDark"?"leaf":n)}for(let c=0;c<a;c++){const h=V0()*Hc,p=V0();s.ball(t+Math.cos(h)*i*.95,i*(.4+p*.9),e+Math.sin(h)*i*.95,o,r,{detail:0})}};Pn.cocoa=["#b8622c","earth"];Pn.gold=["#d9a730","earth"];Pn.herb=["#5d9c4a","leaf"];const vs={scaffold:()=>D0(97,s=>{for(const t of[-.86,0,.86])for(const e of[-.86,.86])s.post(t,0,e,1.75,.026,"woodLight");for(const t of[-.86,.86])s.post(t,0,0,1.75,.026,"woodLight");for(const t of[.62,1.25])for(const e of[-1,1])s.box(0,t,e*.86,1.86,.025,.17,"wood"),s.box(e*.86,t,0,.17,.025,1.86,"wood");for(const t of[-1,1])s.rod($t(-.86,.05,t*.88),$t(0,1.2,t*.88),.016,"wood"),s.rod($t(.86,.05,t*.88),$t(0,1.2,t*.88),.016,"wood"),s.rod($t(t*.88,.05,-.86),$t(t*.88,1.2,0),.016,"wood");for(const t of[.3,.46])s.rod($t(t,0,1.12),$t(t,1.3,.9),.014,"woodLight");for(let t=0;t<7;t++)s.rod($t(.3,.14+t*.17,1.1-t*.029),$t(.46,.14+t*.17,1.1-t*.029),.01,"woodLight");s.logs(-.45,0,1.05,.6)}),bush:()=>D0(67,s=>{for(const[t,e,i]of[[0,0,.17],[.14,.06,.12],[-.1,.1,.11]])C6(s,$t(t,i*.7,e),i,26,"leaf",.075)}),grass:()=>D0(73,s=>{for(let t=0;t<9;t++){const e=V0()*Hc,i=V0()*.08,n=.07+V0()*.09,r=Math.cos(e)*i,a=Math.sin(e)*i,o=.011,l=new ge;l.setAttribute("position",new ne([r-o*Math.sin(e),0,a+o*Math.cos(e),r+o*Math.sin(e),0,a-o*Math.cos(e),r+Math.cos(e)*n*.5,n,a+Math.sin(e)*n*.5],3)),l.setAttribute("normal",new ne([0,1,0,0,1,0,0,1,0],3)),s.put(l,"palm",{smooth:!0,vary:.2,tint:"#93a148"})}}),goat:()=>D0(83,s=>{s.ball(0,.13,0,.065,"cream",{sz:1.6}),s.ball(0,.19,.12,.034,"cream",{sz:1.4});for(const t of[-1,1]){for(const e of[-1,1])s.rod($t(t*.03,0,e*.06),$t(t*.03,.1,e*.055),.01,"wallLight",{seg:4});s.rod($t(t*.015,.21,.1),$t(t*.03,.25,.07),.006,"woodDark",{seg:4})}}),farm:()=>D0(41,s=>un(2,2,(t,e)=>{s.lathe(t,-.02,e,[[.17,0],[.13,.07],[.05,.12],[0,.125]],"soil",{seg:7,vary:.1}),s.post(t,.08,e,.36,.009,"woodLight");for(let i=0;i<6;i++){const n=i*2.4,r=.14+i*.045;Ns(s,$t(t+Math.cos(n)*.05,r,e+Math.sin(n)*.05),$t(Math.cos(n),.5,Math.sin(n)).normalize(),.055,i%3?"leaf":"palm")}})),fibreFarm:()=>D0(43,s=>un(3,2,(t,e)=>wr(s,t,e,.115,"leafDark","cream",5,.028,5))),herbGarden:()=>D0(45,s=>un(3,3,(t,e)=>{for(let i=0;i<6;i++){const n=i*1.05+n0(.3);Ns(s,$t(t+Math.cos(n)*.05,.06+i%2*.04,e+Math.sin(n)*.05),$t(Math.cos(n),1,Math.sin(n)).normalize(),.075,i%2?"herb":"leafDark")}})),plantation1:()=>D0(47,s=>un(2,2,(t,e)=>wr(s,t,e,.16,"leafDark","cocoa",5,.034))),plantation2:()=>D0(49,s=>un(2,2,(t,e)=>wr(s,t,e,.16,"leaf","gold",5,.03)))},z0=Ph,Vc="./assets/buildings/",kl=256/Math.SQRT2,Ma={coast_house_t1:"compound",coast_house_t2:"traders",coast_depot_l1:"wharf",coast_market_l1:"market",coast_farm_l1:"farm",coast_fishery_l1:"fishers",coast_woodcutter_l1:"timber",coast_shrine_l1:"shrine",coast_weaver_l1:"weaving",coast_shipyard_l1:"canoes",coast_fibreFarm_l1:"cottonfarm"},ya={coast:{info:Q4,bin:I3},sail:{info:I8,bin:j4},sky:{info:p6,bin:N8}},e0=Object.assign({},...Object.values(ya).map(s=>s.info)),P6="./assets/solid/",br=["fountain","garden","statue","lantern"],L6={fountain:.8,garden:.66,statue:.6,lantern:.62},Bl=42,Gi=Math.PI/2,fn=new Zt;function Za(s,t,e){if(t==="house"){const n=`${s}_house_t${e+1}`;return z0[n]?n:null}if(t==="landmark"){const n=`${s}_landmark_l${e}`;return z0[n]?n:null}const i=Math.max(1,e);for(let n=i;n>=1;n--)if(z0[`${s}_${t}_l${n}`])return`${s}_${t}_l${n}`;for(let n=i+1;n<=rh;n++)if(z0[`${s}_${t}_l${n}`])return`${s}_${t}_l${n}`;return null}const Wc=s=>`${Vc}${z0[s].file}.webp`,xs=(s,t,e)=>{const i=`${s}_landmark_l${Math.min(5,e)}`;return t==="landmark"&&i in e0?i:Za(s,t,e)},D6=(s,t,e)=>{const i=xs(s,t,e);return!!i&&(i in Ma||i in e0)},Ms=s=>new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error(`could not load ${s}`)),i.src=s}),Er=async s=>{const t=await fetch(s);if(!t.ok)throw new Error(`could not load ${s}`);return t.arrayBuffer()};async function Xc(s){const t=new Ee(await Ms(s));return t.colorSpace=Ce,t.anisotropy=8,t.needsUpdate=!0,t}function Tr(s){let t=0;return(e,i)=>{const n=new e(s,t,i);return t+=Math.ceil(i*e.BYTES_PER_ELEMENT/4)*4,n}}function zl(s,t){const e=new ks({map:t?null:s,alphaTest:.45,alphaToCoverage:!0,shadowSide:Ge});return e.onBeforeCompile=i=>{i.uniforms.uSunDir=wt.sun,t&&(i.uniforms.uSkins=t.map),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLook; attribute vec2 aCloth; varying vec4 vLook; varying vec3 vCloth, vSkin; ${Gc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLook = aLook; vCloth = clothOf(aCloth.x); vSkin = vec3(uv, aCloth.y);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; varying vec4 vLook; varying vec3 vCloth, vSkin; ${t?Ds:""}`).replace("#include <map_fragment>",`${t?"diffuseColor *= texture(uSkins, vSkin);":"#include <map_fragment>"}
${zc} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a;`).replace("#include <normal_fragment_begin>",Bc)},e.customProgramCacheKey=()=>`skin${!!t}`,e}function I6(s){const t=new Ya({alphaTest:.45,side:Ge});return t.onBeforeCompile=e=>{e.uniforms.uSkins=s.map,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCloth; varying vec3 vSkin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkin = vec3(uv, aCloth.y);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkin; ${Ds}`).replace("#include <map_fragment>","diffuseColor *= texture(uSkins, vSkin);")},t.customProgramCacheKey=()=>"skin shade",t}function Gl(s,t,e){const i=new ge,n=s.length/3;return i.setAttribute("position",new ne(Float32Array.from(s,r=>r/32767*e),3)),i.setAttribute("normal",new Me(new Int8Array(n*4).fill(90),4,!0)),i.setAttribute("uv",new Me(t,2,!0)),i}class Ar{constructor(t,e,i,n,r=0){N(this,"mesh");N(this,"ids",[]);N(this,"spots",[]);N(this,"room",0);N(this,"look");N(this,"cloth");this.geo=t,this.mat=e,this.group=i,this.shade=n,this.sheet=r,this.grow(n?4:8)}grow(t){const e=this.mesh,i=this.geo.clone();this.look=new b0(new Float32Array(t*4),4),i.setAttribute("aLook",this.look),this.cloth=new b0(new Float32Array(t*2),2),i.setAttribute("aCloth",this.cloth),this.mesh=new Cs(i,this.mat,t),this.mesh.castShadow=!0,this.shade&&(this.mesh.customDepthMaterial=this.shade),this.mesh.frustumCulled=!1,this.mesh.count=0,this.room=t,this.group.add(this.mesh),e&&(this.group.remove(e),e.geometry.dispose(),e.dispose())}begin(t){this.ids=[],this.spots=[],t>this.room&&this.grow(t*2)}add(t,e,{tint:i,fade:n,cloth:r}){const a=this.ids.length;this.ids.push(t),this.spots.push(e.elements[12],e.elements[14]),this.mesh.setMatrixAt(a,e);const o=l=>((i>>l&255)/255)**2;this.look.setXYZW(a,o(16),o(8),o(0),n),this.cloth.setXY(a,r,this.sheet)}end(){this.mesh.count=this.ids.length,this.mesh.visible=this.ids.length>0,this.mesh.boundingSphere=null,this.mesh.instanceMatrix.needsUpdate=!0,this.look.needsUpdate=this.cloth.needsUpdate=!0}cull(t){let e=!1;for(let i=0;i<this.spots.length&&!e;i+=2)e=t(this.spots[i],this.spots[i+1]);this.mesh.visible=e}dispose(){this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}}class N6{constructor(){N(this,"mesh");N(this,"n",0);this.mesh=new ye(new vi,new We({transparent:!0,depthWrite:!1,depthTest:!1,blending:Lr,uniforms:{uNight:wt.night},vertexShader:"attribute vec4 aAt; varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*(viewMatrix*vec4(aAt.xyz,1.)+vec4(position.xy*aAt.w,0.,0.)); }",fragmentShader:"uniform float uNight; varying vec2 u; void main(){ float d=max(0.,1.-length(u)); gl_FragColor=vec4(1.,.52,.16,d*d*(.35+d)*.62*uNight); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.onBeforeRender=()=>{this.mesh.geometry.instanceCount=wt.night.value>.04?this.n:0}}show(t,e=0){const i=t.filter(o=>o.part>=1&&!["garden","statue","fountain","watchtower"].includes(o.type)&&(o.type!=="landmark"||o.variant>=5)),n=new r0(1,1),r=new vi,a=new Float32Array(Math.max(1,i.length)*4);r.index=n.index,r.setAttribute("position",n.attributes.position),r.setAttribute("uv",n.attributes.uv),i.forEach((o,l)=>{const c=o.size/2,h=o.turn*Gi,p=o.type==="lantern";e&&o.type==="landmark"?a.set([o.x+c,o.height+e,o.y+c,5.5],l*4):a.set([o.x+c+Math.sin(h)*c*(p?0:.6),o.height+(p?e?.9:.5:.42),o.y+c+Math.cos(h)*c*(p?0:.6),p?2.6:o.type==="market"?3.4:2],l*4)}),r.setAttribute("aAt",new b0(a,4)),this.n=r.instanceCount=i.length,this.mesh.geometry.dispose(),this.mesh.geometry=r}}class U6{constructor(t,e,i){N(this,"group",new s0);N(this,"ghost",new s0);N(this,"kinds",new Map);N(this,"own",new Map);N(this,"skins");N(this,"ownFace");N(this,"ownShade");N(this,"ownSheet",{map:null,w:O0,h:O0,frames:{}});N(this,"ownSmall");N(this,"shapes",new Map);N(this,"missing",new Set);N(this,"last",new Map);N(this,"small");N(this,"ghostSmall");N(this,"solidSheet");N(this,"paintings",new Map);N(this,"decor",new Map);N(this,"decorGeo",new Map);N(this,"scaffold");N(this,"stands",[]);N(this,"lamps",new N6);N(this,"far",!1);N(this,"ghostKey","");N(this,"ghostPic","");N(this,"props",w6());N(this,"frames",[]);this.theme=t,this.changed=e,this.ghost.visible=!1,this.group.add(this.lamps.mesh),this.skins=new x6(i),this.ownFace=zl(null,this.skins),this.ownShade=I6(this.skins),this.ownSmall=new p0(this.ownSheet,256,{skins:this.skins.map,shaded:!1}),this.group.add(this.ownSmall.mesh),this.ownSmall.begin().end()}async load(t){const e=ya[this.theme]??ya.coast,i=this.theme==="coast",n=br.some(x=>!(`${this.theme}_${x}_l1`in e0)),[r,a,o,l]=await Promise.all([i?Xc(y6):new Ee,i?Er(M6):null,n?Er(D3):null,Er(e.bin)]),c=Tr(l);for(const[x,{v:f}]of Object.entries(e.info)){const g=c(Int16Array,f*3),_=c(Uint16Array,f*2);this.shapes.set(x,()=>Gl(g,_,4))}const h=zl(r),p=Ni.kinds,u=a&&Tr(a);if(u)for(const[x,{v:f}]of Object.entries(p)){const g=u(Int16Array,f*3),_=u(Uint16Array,f*2);this.kinds.set(x,new Ar(Gl(g,_,3),h,this.group))}this.solidSheet={map:r,w:Ni.w,h:Ni.h,frames:Ni.frames},this.small=new p0(this.solidSheet,256,{shaded:!1}),this.ghostSmall=new p0(this.solidSheet,16,{cast:!1}),this.group.add(this.small.mesh);const d=o&&Tr(o);if(d)for(const[x,{v:f,i:g,box:_}]of Object.entries(L3)){const E=d(Int16Array,f*3),S=d(Uint16Array,g),A=d(Int8Array,f*3),w=d(Uint8Array,f*3),v=new ge;v.setAttribute("position",new ne(Float32Array.from(E,b=>b/32767*_),3)),v.setAttribute("normal",new Me(A,3,!0)),v.setAttribute("color",new Me(w,3,!0)),v.setIndex(new Me(S,1)),v.setAttribute("aLoc",new ne(new Float32Array(f*3),3)),v.setAttribute("aTex",new ne(new Float32Array(f),1)),this.decorGeo.set(x,v)}this.scaffold=this.crowd(vs.scaffold(),24),window.addEventListener("online",()=>{this.missing.size&&(this.missing.clear(),this.show(this.stands))});const m=new Set(t.map(([x,f])=>xs(this.theme,x,f)).filter(x=>!!x&&x in e0));await this.fetch([...m])}solid(t){const e=this.own.get(t);return e===void 0&&this.fetch([t]),e??null}async fetch(t){for(const n of t)this.own.set(n,null);const e=(await Promise.all(t.map(async n=>{try{const r=await Ms(`${P6}${e0[n].file}.webp`);return{name:n,img:r,bits:await kc(r)}}catch{return this.own.delete(n),this.missing.add(n),null}}))).filter(n=>n!==null),i=this.skins.add(e);for(const n of e)n.bits.close();for(const n of i?[...e.map(r=>r.name),...[...this.own].filter(([,r])=>r).map(([r])=>r)]:e.map(r=>r.name)){const r=this.own.get(n);r&&(r.kind.dispose(),r.kind.geo.dispose());const a=e0[n],o=this.skins.slot(n),l=this.shapes.get(n)(),c=l.attributes.uv,h=ti(a.w),p=ti(a.h),u=O0-o.y-p,d=new Float32Array(c.count*2);for(let m=0;m<c.count;m++)d[m*2]=(o.x+c.getX(m)*h)/O0,d[m*2+1]=(o.y+c.getY(m)*p)/O0;l.setAttribute("uv",new Me(d,2)),a.small.forEach((m,x)=>{const f=m.slice(3);this.ownSheet.frames[`${n}${x}`]=[f[0]*fi+o.x,f[1]*fi+u,f[2]*fi,f[3]*fi,f[4],f[5],f[6]]}),this.own.set(n,{kind:new Ar(l,this.ownFace,this.group,this.ownShade,o.layer),info:a,sheet:o.layer})}this.show(this.stands),this.ghostKey="",this.changed()}look(t){const e=xs(this.theme,t.type,t.variant);return e&&this.missing.has(e)?Za(this.theme,t.type,t.variant):e}crowd(t,e){const i=new Cs(t,this.props,e);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,this.group.add(i),i}painting(t,e){const i=z0[t],n=i.mask?`${t}:${e}`:t,r=this.paintings.get(n);return r!==void 0?r:(this.paintings.set(n,null),(async()=>{const[a,o]=await Promise.all([Ms(Wc(t)),i.mask?Ms(`${Vc}${i.mask.file}.webp`):null]),l=document.createElement("canvas");l.width=i.w,l.height=i.h;const c=l.getContext("2d",{willReadFrequently:!0});if(c.drawImage(a,0,0),o&&i.mask){const E=document.createElement("canvas");E.width=i.mask.w,E.height=i.mask.h;const S=E.getContext("2d",{willReadFrequently:!0});S.drawImage(o,0,0),S.globalCompositeOperation="multiply",S.fillStyle=`#${e.toString(16).padStart(6,"0")}`,S.fillRect(0,0,E.width,E.height),S.globalCompositeOperation="destination-in",S.drawImage(o,0,0),c.drawImage(E,i.mask.x,i.mask.y)}const h=c.getImageData(0,0,i.w,i.h).data,p=i.w>>3,u=i.h>>3,d=new Uint8Array(p*u);for(let E=0;E<u;E++)for(let S=0;S<p;S++)d[E*p+S]=h[((E*8+4)*i.w+S*8+4)*4+3]>60?1:0;const m=new Zi(l);m.colorSpace=Ce,m.anisotropy=8;const x=t.split("_")[1],f=x==="house"?2:be[x].w,g=[0,0,i.w,i.h,i.ax/i.w,(i.ay-f*64)/i.h,i.h/kl],_=new p0({map:m,w:i.w,h:i.h,frames:{it:g}},8);this.group.add(_.mesh),this.paintings.set(n,{cards:_,list:[],mask:d,mw:p,mh:u,frame:g}),this.show(this.stands),this.ghostKey="",this.changed()})().catch(()=>{this.paintings.delete(n)}),null)}tidy(t){for(const[e,i]of this.own)!i||t.has(e)||e===this.ghostPic||(i.kind.dispose(),i.kind.geo.dispose(),this.skins.drop(e),this.own.delete(e));for(const[e,i]of this.paintings)!i||t.has(e)||e===this.ghostPic||(this.group.remove(i.cards.mesh),i.cards.dispose(),i.cards.mesh.material.map.dispose(),this.paintings.delete(e))}show(t){this.stands=t;const e=new Map,i=new Set,n=new Map,r=(l,c,h)=>{const p=l.get(c);p?p.push(h):l.set(c,[h])},a=(l,c)=>{const h=z0[l].mask?`${l}:${c.cloth}`:l;i.add(h);const p=this.painting(l,c.cloth);p&&p.list.push(c)};for(const l of this.paintings.values())l&&(l.list=[]);for(const l of t){let c=this.look(l);if(c&&c in e0&&!this.missing.has(c))if(i.add(c),this.solid(c))this.last.set(l.id,c);else{const p=this.last.get(l.id);c=p!=null&&p.startsWith(`${this.theme}_${l.type}_`)?p:null}else c&&this.last.set(l.id,c);const h=c&&Ma[c];if(br.includes(l.type)&&!this.far&&!(c&&c in e0)){r(n,l.type,l);continue}c&&c in e0&&!this.missing.has(c)?(i.add(c),this.solid(c)&&r(e,c,l)):h?r(e,h,l):c?a(c,l):l.type==="landmark"&&!this.look(l)&&r(n,"scaffold",l)}const o=Ni.kinds;this.small.begin();for(const[l,c]of this.kinds){const h=e.get(l)??[];c.begin(h.length);for(const p of h)c.add(p.id,this.matrix(p),p),p.part>=1&&this.smallThings(this.small,l,o[l].small,p);c.end()}this.small.end(),this.ownSmall.begin();for(const[l,c]of this.own)if(c){const h=e.get(l)??[];c.kind.begin(h.length);for(const p of h)c.kind.add(p.id,this.matrix(p),p),p.part>=1&&this.smallThings(this.ownSmall,l,c.info.small,p,c.sheet);c.kind.end()}this.ownSmall.end();for(const l of this.paintings.values())if(l){l.cards.begin();for(const c of l.list)l.cards.add("it",c.x+c.size/2,c.height+.02,c.y+c.size/2,{tint:c.tint,fade:c.fade,part:c.part});l.cards.end()}for(const l of br){const c=n.get(l)??[];let h=this.decor.get(l);if(c.length&&(!h||h.instanceMatrix.count<c.length)&&(h&&(this.group.remove(h),h.dispose()),h=this.crowd(this.decorGeo.get(l),c.length*2),this.decor.set(l,h)),!h)continue;const p=L6[l];c.forEach((u,d)=>{fn.makeRotationY(l==="garden"?u.id%4:u.turn*Gi).scale(new k(p,p*u.part,p)).setPosition(u.x+u.size/2,u.height+.004,u.y+u.size/2),h.setMatrixAt(d,fn)}),h.count=c.length,h.visible=!!c.length,h.instanceMatrix.needsUpdate=!0}this.sites(n.get("scaffold")??[]),this.lamps.show(t,{sail:2,sky:2.75,coast:0}[this.theme]),this.tidy(i)}scaffolds(t){this.frames=t,this.sites(this.stands.filter(e=>e.type==="landmark"&&!this.look(e)))}sites(t){const e=[...this.frames,...t];if(this.scaffold.instanceMatrix.count<e.length){const i=this.scaffold;this.group.remove(i),this.scaffold=this.crowd(i.geometry,e.length*2),i.dispose()}e.forEach((i,n)=>{const r=i.size/2;fn.makeRotationY(i.turn*Gi).scale(new k(r,i.type==="landmark"?.3+i.variant*.35:1,r)).setPosition(i.x+r,i.height,i.y+r),this.scaffold.setMatrixAt(n,fn)}),this.scaffold.count=e.length,this.scaffold.visible=!!e.length,this.scaffold.instanceMatrix.needsUpdate=!0}matrix(t){return fn.makeRotationY(t.turn*Gi).scale(new k(1,t.part,1)).setPosition(t.x+t.size/2,t.height+.015,t.y+t.size/2)}smallThings(t,e,i,n,r=0){const a=Math.cos(n.turn*Gi),o=Math.sin(n.turn*Gi);i.forEach((l,c)=>t.add(`${e}${c}`,n.x+n.size/2+l[0]*a+l[2]*o,n.height+.015+l[1],n.y+n.size/2-l[0]*o+l[2]*a,{tint:n.tint,fade:n.fade,cloth:n.cloth,sheet:r}))}cull(t){for(const e of this.solids())e.cull(t)}distance(t){const e=this.far?t>Bl-3:t>Bl;e!==this.far&&(this.far=e,this.show(this.stands))}preview(t){var a,o;const e=t?[t.type,t.variant,t.x,t.y,t.height,t.turn,t.tint].join():"";if(e===this.ghostKey)return;this.ghostKey=e;for(const l of[...this.ghost.children])this.ghost.remove(l),(o=(a=l.userData).done)==null||o.call(a);if(this.ghost.visible=!!t,!t)return;const i=this.look(t),n=i&&Ma[i],r=!!i&&i in e0&&!this.missing.has(i);if(this.ghostPic=r?i:i&&!n?z0[i].mask?`${i}:${t.cloth}`:i:"",n||r){const l=r?this.solid(i):null,c=(l==null?void 0:l.kind)??(n?this.kinds.get(n):void 0);if(!c){this.ghostKey="waiting";return}const h=new Ar(c.geo,c.mesh.material,this.ghost,void 0,l==null?void 0:l.sheet);h.begin(1),h.add(0,this.matrix(t),t),h.end(),h.mesh.castShadow=!1;const p=h.mesh;p.userData.done=()=>{p.geometry.dispose(),p.dispose()};const u=l?new p0(this.ownSheet,16,{cast:!1,skins:this.skins.map}):this.ghostSmall;u.begin(),this.smallThings(u,l?i:n,l?l.info.small:Ni.kinds[n].small,t,l==null?void 0:l.sheet),u.end(),l&&(u.mesh.userData.done=()=>u.dispose()),this.ghost.add(u.mesh)}else if(i){const l=this.painting(i,t.cloth);if(!l){this.ghostKey="waiting";return}const c=new p0({map:l.cards.mesh.material.map,w:l.frame[2],h:l.frame[3],frames:{it:l.frame}},1,{cast:!1});c.begin().add("it",t.x+t.size/2,t.height+.02,t.y+t.size/2,{tint:t.tint,fade:t.fade}),c.end(),c.mesh.userData.done=()=>c.dispose(),this.ghost.add(c.mesh)}}roof(t){const e=xs(this.theme,t.type,t.variant);return e?e in e0?e0[e].high+.05:(z0[e].ay-t.size*64)/kl/.88+.02:1.2}under(t,e,i){const n=new Eu;n.setFromCamera({x:t,y:e},i);let r=null,a=1/0;for(const c of this.solids())if(c.ids.length)for(const h of n.intersectObject(c.mesh,!1))h.distance<a&&(a=h.distance,r=c.ids[h.instanceId]);const o=new k,l=new k(t,e,.5).unproject(i).applyMatrix4(i.matrixWorldInverse);for(const c of this.paintings.values())if(c)for(const h of c.list){o.set(h.x+h.size/2,h.height+.02,h.y+h.size/2);const p=o.distanceTo(n.ray.origin);if(p>a)continue;o.applyMatrix4(i.matrixWorldInverse);const u=o.z/l.z,d=c.frame,m=d[6]*d[2]/d[3],x=(l.x*u-o.x)/m+d[4],f=d[5]-(l.y*u-o.y)/d[6];x<0||f<0||x>=1||f>=1||!c.mask[Math.floor(f*c.mh)*c.mw+Math.floor(x*c.mw)]||(a=p,r=h.id)}return r}*solids(){yield*this.kinds.values();for(const t of this.own.values())t&&(yield t.kind)}report(){let t=0,e=0,i=0;for(const n of this.solids())t+=n.ids.length;for(const n of this.paintings.values())n&&(e+=n.list.length,i++);return{solid:t,painted:e,pictures:i,skins:this.own.size,sheets:this.skins.sheets}}}const N0=12,Sa=3,Hi=N0*Sa,F6=-1.45,Hl=-5.5,He=s=>{const t=new Ot(s);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},O6={fresh:"#7f983f",dry:"#a8a44e",deep:"#5f8237",rock:"#9c7257",ore:"#6d4a3d",beach:"#ead0a0",wet:"#b99a6c",yard:"#b3714a",field:"#8f5638",road:"#d9a06c",worn:"#ecc08d"},k6={coast:O6,sky:{fresh:"#74b48c",dry:"#a6bd83",deep:"#4c8f7d",rock:"#8a8799",ore:"#3f9c93",beach:"#ded8cf",wet:"#b7afae",yard:"#b9aea6",field:"#6d5868",road:"#b9bfca",worn:"#d8dce2"},sail:{fresh:"#7da544",dry:"#a3b153",deep:"#4f8238",rock:"#96918a",ore:"#6b5648",beach:"#ecdaae",wet:"#b8a57c",yard:"#bd9f6d",field:"#8a6440",road:"#c4b196",worn:"#dccdb0"}},B6=(()=>{const s=new Uint16Array(Hi*Hi*6),t=Hi+1;let e=0;for(let i=0;i<Hi;i++)for(let n=0;n<Hi;n++){const r=i*t+n;s.set([r,r+t,r+1,r+1,r+t,r+t+1],e),e+=6}return new Me(s,1)})();function Rr(s,t,e){const i=new Os(s,t,e);return i.minFilter=i.magFilter=Ie,i.needsUpdate=!0,i}class z6{constructor(t,e,i){N(this,"group",new s0);N(this,"pieces",new Map);N(this,"sea");N(this,"clouds",null);N(this,"near");N(this,"nearPic");N(this,"depthPic");N(this,"tilePic");N(this,"material");N(this,"flatKey","");N(this,"grid",{value:0});this.land=t,this.theme=i;const{w:n,h:r,W:a,H:o}=t;this.near=[new yr(n,r),new yr(n,r),new yr(n,r)],this.nearPic=Rr(new Uint8Array(a*o*4).fill(255),a,o),this.depthPic=Rr(new Uint8Array(a*o*4),a,o),this.tilePic=Rr(new Uint8Array(n*r*4),n,r),wt.tiles.value=this.tilePic,wt.mapSize.value.set(n,r),wt.mist.value.set(e).convertLinearToSRGB(),this.material=this.landMaterial(),this.sea=this.floats?this.veil():this.water(),this.group.add(this.sea),this.floats&&this.group.add(this.clouds=this.cloudFloor())}get floats(){return this.theme==="sky"}tiles(t){const e=this.tilePic.image.data,{w:i,h:n,terrain:r}=t.s;for(let a=0;a<n;a++)for(let o=0;o<i;o++){const l=a*i+o,c=r[l],h=l*4;e[h]=t.isSeen(o,a)?255:0,e[h+1]=c==="forest"?255:0,e[h+2]=c==="rock"||c==="ore"?255:0,e[h+3]=c==="ore"?255:0}this.tilePic.needsUpdate=!0}lay(t){const{near:e,land:i}=this,n=this.nearPic.image.data;[t.roads,t.plots,t.fields].forEach((d,m)=>e[m].mark(d));const[r,a,o]=e.map(d=>d.d);for(let d=0,m=0;d<r.length;d++,m+=4)n[m]=r[d]*127+128,n[m+1]=a[d]*127+128,n[m+2]=o[d]*127+128;this.nearPic.needsUpdate=!0;const l=t.plots.map(d=>`${d.x},${d.y},${d.size}`).join(";");if(l===this.flatKey)return;this.flatKey=l,i.lay(t.plots);const c=this.depthPic.image.data,h=i.table;for(let d=0,m=0;d<h.length;d++,m+=4)c[m]=Math.max(0,Math.min(255,-h[d]/2.6*255)),c[m+1]=Math.max(0,Math.min(255,(.5-h[d]*1.2)*255));this.depthPic.needsUpdate=!0;const p=new Map,u=Math.ceil(i.w/N0);for(const d of t.plots)for(let m=Math.floor((d.y-1.2)/N0);m<=Math.floor((d.y+d.size+1.2)/N0);m++)for(let x=Math.floor((d.x-1.2)/N0);x<=Math.floor((d.x+d.size+1.2)/N0);x++){const f=m*u+x;p.set(f,`${p.get(f)??""}${d.x},${d.y};`)}for(let d=0;d*N0<i.h;d++)for(let m=0;m<u;m++){const x=d*u+m,f=this.pieces.get(x),g=p.get(x)??"";if((f==null?void 0:f.key)===g)continue;f!=null&&f.mesh&&(this.group.remove(f.mesh),f.mesh.geometry.dispose());const _=this.piece(m*N0,d*N0);_&&this.group.add(_),this.pieces.set(x,{mesh:_,key:g})}}piece(t,e){const{land:i}=this,n=Hi+1,r=new Float32Array(n*n*3),a=new Float32Array(n*n*3);let o=-9;for(let p=0,u=0;p<n;p++)for(let d=0;d<n;d++,u+=3){const m=t+d/Sa,x=e+p/Sa,f=i.at(m,x);r[u]=m,r[u+1]=f,r[u+2]=x,f>o&&(o=f)}if(o<(this.floats?xa+.05:F6))return null;const l=.17;for(let p=0;p<r.length;p+=3){const u=r[p],d=r[p+2],m=i.at(u-l,d)-i.at(u+l,d),x=i.at(u,d-l)-i.at(u,d+l),f=Math.hypot(m,2*l,x);a[p]=m/f,a[p+1]=2*l/f,a[p+2]=x/f}const c=new ge;c.setAttribute("position",new Me(r,3)),c.setAttribute("normal",new Me(a,3)),c.setIndex(B6);const h=new ye(c,this.material);return h.receiveShadow=!0,h}landMaterial(){const t=new ks,e=k6[this.theme];return t.onBeforeCompile=i=>{Object.assign(i.uniforms,{uNoise:wt.noise,uNear:{value:this.nearPic},uTiles:wt.tiles,uSize:wt.mapSize,uMist:wt.mist,uGrid:this.grid}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = position; vSlope = sqrt(max(0.,1./(normal.y*normal.y)-1.));`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope; uniform sampler2D uNear, uTiles; uniform vec2 uSize; uniform vec3 uMist; uniform float uGrid; ${Vi}`).replace("#include <map_fragment>",`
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
gl_FragColor.rgb = mix(uMist,gl_FragColor.rgb,smoothstep(.05,.8,tile.r));`)},t}water(){const{w:t,h:e}=this.land,i=new We({transparent:!0,uniforms:{uNoise:wt.noise,uDepth:{value:this.depthPic},uTiles:wt.tiles,uSize:wt.mapSize,uMist:wt.mist,uTime:wt.time,uTop:wt.top,uHor:wt.horizon,uSun:wt.sun,uGlow:wt.glow,uNight:wt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth, uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow,uMist; ${Vi}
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
}`}),n=160,r=new ye(new r0(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),i);return r.renderOrder=1,r}veil(){const{w:t,h:e}=this.land,i=new We({transparent:!0,depthWrite:!1,uniforms:{uNoise:wt.noise,uTiles:wt.tiles,uSize:wt.mapSize,uMist:wt.mist,uTime:wt.time,uNight:wt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uMist; ${Vi}
void main(){ vec2 uv=w.xz/uSize, a=w.xz; float out1=max(max(-uv.x,uv.x-1.),max(-uv.y,uv.y-1.)), k=smoothstep(.05,.8,texture2D(uTiles,uv).r*step(out1,0.));
  float wisp=vn(vec3(a*.16+vec2(uTime*.05,uTime*.02),uTime*.02))*.55+vn(vec3(a*vec2(.5,.36)+vec2(uTime*.09,0.),3.))*.3+vn(vec3(a*1.4+uTime*.05,5.))*.15; wisp=smoothstep(.56,.86,wisp)*.5;
  float m=vn(vec3(a*.22+uTime*.02,uTime*.03))*.6+vn(vec3(a*.6-uTime*.03,2.))*.4; vec3 mist=mix(uMist,uMist*1.9+.03,m*.55);
  gl_FragColor=vec4(mix(mist,mix(vec3(1.),vec3(.34,.42,.62),uNight),k),mix(1.,wisp,k));
}`}),n=160,r=new ye(new r0(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),i);return r.renderOrder=1,r}cloudFloor(){const{w:t,h:e}=this.land,i=new We({uniforms:{uNoise:wt.noise,uDepth:{value:this.depthPic},uSize:wt.mapSize,uTime:wt.time,uTop:wt.top,uHor:wt.horizon,uSun:wt.sun,uGlow:wt.glow,uNight:wt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow; ${Vi}
float puff(vec2 p){ float t=uTime*.03; return vn(vec3(p*.13+t,t))*.5+vn(vec3(p*.37-t*.7,t*1.7+4.))*.28+vn(vec3(p*.95+t,t*2.+7.))*.15+vn(vec3(p*2.6,t*3.+2.))*.07; }
float roof(vec2 q){ return (1.-texture2D(uDepth,q).r)*step(max(abs(q.x-.5),abs(q.y-.5)),.5); } // land overhead
void main(){ vec2 a=w.xz; float n=puff(a), lift=n-puff(a+normalize(uSun.xz+vec2(.001))*.9);
  float thick=smoothstep(.4,.62,n); vec2 up=(a+uSun.xz/max(uSun.y,.35)*${(-Hl).toFixed(1)})/uSize; float shade=0.; for(int i=0;i<9;i++){ float q=float(i); shade+=roof(up+vec2(cos(q*2.4),sin(q*2.4))*sqrt(q)*.42/uSize); } shade=smoothstep(.1,.95,shade/9.);
  vec3 light=mix(vec3(1.),uGlow,.45), white=mix(vec3(1.5,1.5,1.52)*light,vec3(.15,.2,.36),uNight), low=mix(uTop,uHor,.22)*mix(1.,.8,uNight);
  vec3 c=mix(low,white*(.86+clamp(lift*4.6,-.3,.3)),thick*.94); c*=1.-.34*shade*(1.-.6*uNight);
  c=mix(c,uHor,smoothstep(160.,520.,distance(cameraPosition,w))*.6);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`}),n=220;return new ye(new r0(t+n*2,e+n*2).rotateX(-Math.PI/2).translate(t/2,Hl,e/2),i)}dispose(){var t,e;(t=this.clouds)==null||t.geometry.dispose(),(e=this.clouds)==null||e.material.dispose();for(const{mesh:i}of this.pieces.values())i==null||i.geometry.dispose();this.sea.geometry.dispose(),this.sea.material.dispose(),this.material.dispose();for(const i of[this.nearPic,this.depthPic,this.tilePic])i.dispose()}}class Vl{constructor(t,e,i){N(this,"mesh");N(this,"pos",new Float32Array(3*6e3));N(this,"col",new Float32Array(4*6e3));N(this,"n",0);N(this,"colours",new Map);this.height=t,this.lift=e,this.mesh=new ye(new ge,new Ga({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!i,side:Ge,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=i?6:3,this.attach()}attach(){const t=this.mesh.geometry;t.dispose(),t.setAttribute("position",new Me(this.pos,3).setUsage(ei)),t.setAttribute("color",new Me(this.col,4).setUsage(ei))}begin(){return this.n=0,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,i]of[["position",3],["color",4]]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*i),n.needsUpdate=!0}}point(t,e,i,n,r){const a=this.n*3,o=this.n*4;this.n++,this.pos[a]=t,this.pos[a+1]=i,this.pos[a+2]=e,this.col[o]=n[0],this.col[o+1]=n[1],this.col[o+2]=n[2],this.col[o+3]=r}four(t,e,i,n,r,a){if((this.n+6)*3>this.pos.length){const u=new Float32Array(this.pos.length*2),d=new Float32Array(this.col.length*2);u.set(this.pos),d.set(this.col),this.pos=u,this.col=d;const m=this.mesh.geometry;this.mesh.geometry=new ge,m.dispose(),this.attach()}let o=this.colours.get(r);o||this.colours.set(r,o=[16,8,0].map(u=>((r>>u&255)/255)**2.2));const l=this.height(t[0],t[1])+this.lift,c=this.height(e[0],e[1])+this.lift,h=this.height(i[0],i[1])+this.lift,p=this.height(n[0],n[1])+this.lift;this.point(t[0],t[1],l,o,a),this.point(e[0],e[1],c,o,a),this.point(i[0],i[1],h,o,a),this.point(t[0],t[1],l,o,a),this.point(i[0],i[1],h,o,a),this.point(n[0],n[1],p,o,a)}square(t,e,i,n,r,a,o){for(let l=0;l<n;l++)for(let c=0;c<i;c++){const h=t+c+(c?0:r),p=t+c+1-(c===i-1?r:0),u=e+l+(l?0:r),d=e+l+1-(l===n-1?r:0);this.four([h,u],[p,u],[p,d],[h,d],a,o)}}frame(t,e,i,n,r,a,o,l){const c=t+r,h=t+i-r,p=e+r,u=e+n-r,d=a;for(let m=0;m<i;m++){const x=Math.max(c,t+m),f=Math.min(h,t+m+1);this.four([x,p],[f,p],[f,p+d],[x,p+d],o,l),this.four([x,u-d],[f,u-d],[f,u],[x,u],o,l)}for(let m=0;m<n;m++){const x=Math.max(p+d,e+m),f=Math.min(u-d,e+m+1);this.four([c,x],[c+d,x],[c+d,f],[c,f],o,l),this.four([h-d,x],[h,x],[h,f],[h-d,f],o,l)}}ring(t,e,i,n,r,a,o=72){for(let l=0;l<o;l++){const c=l/o*Math.PI*2,h=(l+1)/o*Math.PI*2,p=i-n/2,u=i+n/2;this.four([t+Math.cos(c)*p,e+Math.sin(c)*p],[t+Math.cos(h)*p,e+Math.sin(h)*p],[t+Math.cos(h)*u,e+Math.sin(h)*u],[t+Math.cos(c)*u,e+Math.sin(c)*u],r,a)}}disc(t,e,i,n,r){const a=Math.max(1,Math.min(9,Math.round(i))),o=48;for(let l=0;l<a;l++)this.ring(t,e,i*(l+.5)/a,i/a,n,r,o)}line(t,e,i,n,r,a,o){const l=Math.hypot(i-t,n-e)||1,c=-(n-e)/l*r/2,h=(i-t)/l*r/2;this.four([t+c,e+h],[i+c,n+h],[i-c,n-h],[t-c,e-h],a,o)}}const Ui=16,G6=46,H6=["farm","fibreFarm","herbGarden","plantation1","plantation2"];class V6{constructor(t,e,i){N(this,"group",new s0);N(this,"trees");N(this,"crops",new Map);N(this,"patches",new Map);N(this,"low",new s0);N(this,"geo",{grass:vs.grass(),bush:vs.bush()});N(this,"spot",new Xe);this.mat=e,this.land=i,this.trees=new p0(t,1200,{fade:wt.trees}),this.group.add(this.trees.mesh,this.low)}distance(t){this.low.visible=t<G6}sync(t){const{w:e,h:i,terrain:n}=t.s,r=this.land,a=[],o=new Uint8Array(e*i);for(const c of t.s.buildings){const h=be[c.type];for(let p=0;p<h.h;p++)for(let u=0;u<h.w;u++)o[(c.y+p)*e+c.x+u]=1}for(const c of H6){const h=[];for(const p of t.s.buildings)if(p.type===c&&p.owner===ae)for(const u of t.fieldsOf(p.id))o[u]||(o[u]=2,h.push(u),a.push({x:u%e,y:Math.floor(u/e),size:1}));this.crop(c,h,e)}const l=this.trees.begin();for(let c=0;c<n.length;c++){const h=n[c];if(h==="sea"||h==="grass"||o[c])continue;const p=c%e,u=Math.floor(c/e);if(!t.isSeen(p,u))continue;const d=ie(p,u,1),m=ie(p,u,2),x=ie(p,u,3),f=p+.22+d*.56,g=u+.22+m*.56,_=Math.floor(ie(p,u,4)*3),E=Math.round(224+ie(p,u,5)*31)*65793;if(h==="forest"){const S=Is(p*.3+7,u*.3+3)>.55;if(l.add(`tree${3+_}`,f,r.at(f,g)-.02,g,{scale:.95+x*.42,tint:S?14212303:E,flip:d>.5}),x>.68){const A=p+.2+m*.6,w=u+.2+d*.6;l.add(`tree${3+(_+1)%3}`,A,r.at(A,w)-.02,w,{scale:.75+d*.3,tint:E,flip:m>.5})}}else h==="coast"?x<.22&&r.at(f,g)>.12&&l.add(`tree${_}`,f,r.at(f,g)-.02,g,{scale:1+m*.35,tint:E,flip:d>.5}):x<(h==="ore"?.75:.36)&&l.add(`${h}${_}`,f,r.at(f,g)-.05,g,{scale:.5+m*.4,tint:E,flip:d>.5})}return l.end(),this.undergrowth(t,o),a}crop(t,e,i){let n=this.crops.get(t);if(!(!n&&!e.length)){if(!n||n.instanceMatrix.count<e.length){const r=(n==null?void 0:n.geometry)??vs[t]();n&&(this.group.remove(n),n.dispose()),n=new Cs(r,this.mat,e.length*2),n.frustumCulled=!1,n.castShadow=!1,n.receiveShadow=!0,this.crops.set(t,n),this.group.add(n)}e.forEach((r,a)=>{const o=r%i+.5,l=Math.floor(r/i)+.5;this.put(n,a,o,l,Math.floor(ie(o,l,6)*4)*Math.PI/2,1)}),n.count=e.length,n.visible=!!e.length,n.instanceMatrix.needsUpdate=!0}}put(t,e,i,n,r,a){const o=this.spot;o.position.set(i,this.land.at(i,n)-.005,n),o.rotation.set(0,r,0),o.scale.setScalar(a),o.updateMatrix(),t.setMatrixAt(e,o.matrix)}undergrowth(t,e){const{w:i,h:n,terrain:r}=t.s;for(let a=0;a*Ui<n;a++)for(let o=0;o*Ui<i;o++){const l=a*100+o,c=[];let h=0;for(let f=a*Ui;f<Math.min(n,(a+1)*Ui);f++)for(let g=o*Ui;g<Math.min(i,(o+1)*Ui);g++){const _=f*i+g;(r[_]==="grass"||r[_]==="forest")&&!e[_]&&t.isSeen(g,f)&&(c.push(_),h=Math.imul(h,31)+_|0)}const p=`${c.length}:${h}`,u=this.patches.get(l);if((u==null?void 0:u.key)===p)continue;if(u)for(const f of u.meshes)this.low.remove(f),f.dispose();const d=[],m=[];for(const f of c){const g=f%i,_=Math.floor(f/i),E=Is(g*.9,_*.9)>.42?4:1;for(let S=0;S<E;S++)d.push([g+ie(g,_,10+S),_+ie(g,_,20+S),ie(g,_,30+S)*6,.7+ie(g,_,40+S)*.8]);ie(g,_,50)<.16&&m.push([g+.2+ie(g,_,51)*.6,_+.2+ie(g,_,52)*.6,ie(g,_,53)*6,.5+ie(g,_,54)*.5])}const x=[["grass",d],["bush",m]].filter(([,f])=>f.length).map(([f,g])=>{const _=new Cs(this.geo[f],this.mat,g.length);return g.forEach(([E,S,A,w],v)=>this.put(_,v,E,S,A,w)),_.castShadow=f==="bush",_.receiveShadow=!0,_.computeBoundingSphere(),this.low.add(_),_});this.patches.set(l,{key:p,meshes:x})}}dispose(){this.trees.dispose();for(const t of this.crops.values())t.geometry.dispose(),t.dispose();for(const t of this.patches.values())for(const e of t.meshes)e.dispose();this.geo.grass.dispose(),this.geo.bush.dispose()}}const Fi=64,ui=76,pn=16,M0=1024,os=600;class W6{constructor(){N(this,"mesh");N(this,"canvas",document.createElement("canvas"));N(this,"ctx");N(this,"pic");N(this,"cells",new Map);N(this,"at",new Float32Array(os*4));N(this,"box",new Float32Array(os*4));N(this,"cell",new Float32Array(os*2));N(this,"screen",{value:new Dt(1,1)});N(this,"shown",[]);this.canvas.width=this.canvas.height=M0,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.pic=new Zi(this.canvas),this.pic.colorSpace=F0,this.pic.premultiplyAlpha=!0;const t=new r0(1,1),e=new vi;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),e.setAttribute("aAt",new b0(this.at,4).setUsage(ei)),e.setAttribute("aBox",new b0(this.box,4).setUsage(ei)),e.setAttribute("aCell",new b0(this.cell,2).setUsage(ei)),e.instanceCount=0,this.mesh=new ye(e,new We({transparent:!0,depthTest:!1,depthWrite:!1,blending:Ea,blendSrc:Ta,blendDst:Fs,uniforms:{map:{value:this.pic},uScreen:this.screen},vertexShader:`attribute vec4 aAt, aBox; attribute vec2 aCell; varying vec2 u; varying float al; uniform vec2 uScreen;
void main(){ u=vec2(aCell.x+uv.x*${(Fi/M0).toFixed(6)},1.-aCell.y-(1.-uv.y)*${(ui/M0).toFixed(6)}); al=aAt.w; vec4 p=projectionMatrix*viewMatrix*vec4(aAt.xyz,1.); p.xy+=(vec2(position.x*aBox.x,(position.y+.5)*aBox.y)+aBox.zw)*2./uScreen*p.w; gl_Position=p; }`,fragmentShader:"uniform sampler2D map; varying vec2 u; varying float al; void main(){ gl_FragColor=texture2D(map,u)*al; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}cellOf(t){let e=this.cells.get(t.key);if(e!==void 0)return e;this.cells.size>=pn*Math.floor(M0/ui)&&(this.cells.clear(),this.ctx.clearRect(0,0,M0,M0)),e=this.cells.size,this.cells.set(t.key,e);const i=this.ctx;return i.save(),i.translate(e%pn*Fi,Math.floor(e/pn)*ui),i.beginPath(),i.rect(0,0,Fi,ui),i.clip(),t.paint(i),i.restore(),this.pic.needsUpdate=!0,e}repaint(){this.cells.clear(),this.ctx.clearRect(0,0,M0,M0)}show(t,e,i){this.shown=t.slice(0,os),this.screen.value.set(e,i),this.shown.forEach((r,a)=>{const o=this.cellOf(r);this.at.set([r.x,r.h,r.y,r.alpha],a*4),this.box.set([Fi*r.size,ui*r.size,r.dx,r.dy],a*4),this.cell[a*2]=o%pn*Fi/M0,this.cell[a*2+1]=Math.floor(o/pn)*ui/M0});const n=this.mesh.geometry;n.instanceCount=this.shown.length,this.mesh.visible=this.shown.length>0;for(const r of["aAt","aBox","aCell"])n.attributes[r].needsUpdate=!0}under(t,e,i){for(let n=this.shown.length-1;n>=0;n--){if(this.shown[n].id<0)continue;const r=this.shown[n],a=i(r.x,r.h,r.y),o=a.x+r.dx,l=a.y-r.dy;if(Math.abs(t-o)<Fi*r.size/2&&e<l&&e>l-ui*r.size)return r.id}return null}}const Pe=32*Math.SQRT2,Wl=99,ls=Array.from({length:15},(s,t)=>[Math.cos(t/14*Math.PI*2),Math.sin(t/14*Math.PI*2)]);class X6{constructor(t){N(this,"mesh");N(this,"yaw",Math.PI/4);N(this,"thick",9);N(this,"room",6e3);N(this,"at",new Float32Array(this.room*3));N(this,"off",new Float32Array(this.room*3));N(this,"col",new Float32Array(this.room*4));N(this,"n",0);N(this,"foot",null);N(this,"fill",[1,1,1,1]);N(this,"pen",[1,1,1,1]);N(this,"width",1);N(this,"iso",(t,e)=>{const i=Math.cos(this.yaw),n=Math.sin(this.yaw);return{x:(t*i-e*n)*Pe,y:(t*n+e*i)*Pe/2}});N(this,"tile",(t,e)=>{const i=Math.cos(this.yaw),n=Math.sin(this.yaw),r=t/Pe,a=e*2/Pe;return{x:r*i+a*n,y:-r*n+a*i}});this.height=t,this.mesh=new ye(new ge,new We({transparent:!0,depthWrite:!1,side:Ge,vertexShader:`attribute vec3 aOff; attribute vec4 aCol; varying vec4 c;
void main(){ c=aCol; vec4 foot=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*(foot+vec4(aOff.xy,0.,0.));
if (aOff.z>50.) gl_Position.z=-.98*gl_Position.w;
else { vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 d=projectionMatrix*vec4(foot.xy,foot.z+up.z*max(aOff.y,0.)/max(up.y,.25)+max(-aOff.y,0.)*up.y/max(up.z,.2)+.05+aOff.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; } }`,fragmentShader:"varying vec4 c; void main(){ gl_FragColor=c; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.attach()}attach(){const t=this.mesh.geometry;for(const[e,i,n]of[["position",this.at,3],["aOff",this.off,3],["aCol",this.col,4]])t.setAttribute(e,new Me(i,n).setUsage(ei))}begin(){return this.n=0,this.foot=null,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,i]of[["position",3],["aOff",3],["aCol",4]]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*i),n.needsUpdate=!0}}upright(t,e,i,n={}){const r=this.tile(t,e),a=this.foot;this.foot={px:t,py:e,x:r.x,y:r.y,h:this.height(r.x,r.y),scale:n.scale??1,near:n.near==="over"?Wl:n.near??0},i(),this.foot=a}put(t,e,i){if(this.n>=this.room){this.room*=2;const o=(c,h)=>{const p=new Float32Array(this.room*h);return p.set(c),p};this.at=o(this.at,3),this.off=o(this.off,3),this.col=o(this.col,4);const l=this.mesh.geometry;this.mesh.geometry=new ge,l.dispose(),this.attach()}const n=this.n++*3,r=n/3*4,a=this.foot;if(a)this.at[n]=a.x,this.at[n+1]=a.h,this.at[n+2]=a.y,this.off[n]=(t-a.px)/Pe*a.scale,this.off[n+1]=(a.py-e)/Pe*a.scale,this.off[n+2]=a.near;else{const o=this.tile(t,e);this.at[n]=o.x,this.at[n+1]=0,this.at[n+2]=o.y,this.off[n]=this.off[n+1]=0,this.off[n+2]=Wl}this.col[r]=i[0],this.col[r+1]=i[1],this.col[r+2]=i[2],this.col[r+3]=i[3]}tri(t,e,i,n,r,a,o){o[3]<=.004||(this.put(t,e,o),this.put(i,n,o),this.put(r,a,o))}fillStyle(t,e=1){this.fill=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e]}lineStyle(t,e,i=1){this.width=Math.min(t,this.thick),this.pen=[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,i]}fillPoints(t){for(let e=2;e<t.length;e++)this.tri(t[0].x,t[0].y,t[e-1].x,t[e-1].y,t[e].x,t[e].y,this.fill)}fillRect(t,e,i,n){this.tri(t,e,t+i,e,t+i,e+n,this.fill),this.tri(t,e,t+i,e+n,t,e+n,this.fill)}fillEllipse(t,e,i,n){for(let r=0;r<14;r++){const a=ls[r],o=ls[r+1];this.tri(t,e,t+a[0]*i/2,e+a[1]*n/2,t+o[0]*i/2,e+o[1]*n/2,this.fill)}}strokeEllipse(t,e,i,n){for(let r=0;r<14;r++){const a=ls[r],o=ls[r+1];this.lineBetween(t+a[0]*i/2,e+a[1]*n/2,t+o[0]*i/2,e+o[1]*n/2)}}strokeCircle(t,e,i){this.strokeEllipse(t,e,i*2,i*2)}lineBetween(t,e,i,n){const r=Math.hypot(i-t,n-e)||1,a=-(n-e)/r*this.width/2,o=(i-t)/r*this.width/2;this.tri(t+a,e+o,i+a,n+o,i-a,n-o,this.pen),this.tri(t+a,e+o,i-a,n-o,t-a,e-o,this.pen)}}const q6={smoke:0,flame:1,glow:2};class Y6{constructor(){N(this,"mesh");N(this,"room",256);N(this,"n",0);N(this,"at");N(this,"col");N(this,"more");this.mesh=new ye(new vi,new We({transparent:!0,depthWrite:!1,blending:Ea,blendSrc:Ta,blendDst:Fs,uniforms:{uTime:wt.time,uNoise:wt.noise},vertexShader:`attribute vec4 aAt, aCol, aMore; varying vec2 u; varying vec4 c; varying vec2 k; // aAt: spot and width. aMore: kind, seed, tiles towards the viewer, height
void main(){ u=vec2(uv.x*2.-1.,uv.y); c=aCol; k=aMore.xy; vec4 foot=viewMatrix*vec4(aAt.xyz,1.); float y=aMore.x>.5&&aMore.x<1.5 ? uv.y : uv.y-.5;
vec2 off=vec2(position.x*aAt.w,y*aMore.w); gl_Position=projectionMatrix*(foot+vec4(off,0.,0.));
vec4 d=projectionMatrix*vec4(foot.xy,foot.z+aMore.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; varying vec2 u; varying vec4 c; varying vec2 k; ${Vi}
void main(){
if (k.x>1.5) { float d=max(0.,1.-length(vec2(u.x,u.y*2.-1.))); gl_FragColor=vec4(c.rgb*d*d*(.4+d)*c.a,0.); return; }
if (k.x>.5) { float n=vn(vec3(u.x*2.6+k.y*9.,u.y*2.6-uTime*2.4,k.y*17.+uTime*.6))*.6+vn(vec3(u.x*6.+k.y*5.,u.y*6.-uTime*4.2,k.y*3.))*.4;
 float w=u.x+(n-.5)*.9*u.y; float v=(1.-w*w*(1.2+u.y*2.2))*.95-u.y*1.25+n*1.75-.78; v*=smoothstep(0.,.16,u.y+.05*n-abs(u.x)*.12)*smoothstep(0.,.22,1.-abs(u.x)); float a=smoothstep(0.02,.2,v)*c.a;
 vec3 h=mix(vec3(.82,.16,.03),vec3(1.,.47,.07),smoothstep(.1,.42,v)); h=mix(h,vec3(1.,.83,.32),smoothstep(.4,.8,v)); h=mix(h,vec3(1.,.97,.8),smoothstep(.85,1.3,v)); gl_FragColor=vec4(h*a,a*.8); return; }
vec2 p=vec2(u.x,u.y*2.-1.); float n=vn(vec3(p*1.7+k.y*11.,uTime*.22+k.y*7.))*.6+vn(vec3(p*4.3+k.y*5.,uTime*.35))*.4; float a=smoothstep(.12,.85,(1.-length(p))*1.15+(n-.5)*.75)*c.a;
gl_FragColor=vec4(c.rgb*(.8+.4*n+p.y*.12)*a,a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.attach()}attach(){const t=new r0(1,1),e=new vi,i=[this.at,this.col,this.more],n=this.mesh.geometry;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),[this.at,this.col,this.more]=["aAt","aCol","aMore"].map((r,a)=>{const o=new Float32Array(this.room*4);return i[a]&&o.set(i[a]),e.setAttribute(r,new b0(o,4).setUsage(ei)),o}),e.instanceCount=0,this.mesh.geometry=e,n==null||n.dispose()}begin(){return this.n=0,this}add(t,e,i,n,r,a,o,l,c=0,h=0){if(l<=.01)return;this.n>=this.room&&(this.room*=2,this.attach());const p=this.n++*4;this.at.set([e,i,n,r],p),this.col.set([(o>>16&255)/255,(o>>8&255)/255,(o&255)/255,l],p),this.more.set([q6[t],c,h,a],p)}end(){const t=this.mesh.geometry;if(t.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(const e of["aAt","aCol","aMore"]){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*4),i.needsUpdate=!0}}}const ys=.72,$6=["hoe","axe","pick","hammer","basket","can","rod","sack","tongs"],K6=["anvil","loom","planks"],Z6=["ruins","hermit","crop","wreck","spring","hideout","dig"];class J6{constructor(t,e){N(this,"group",new s0);N(this,"puffs",new Y6);N(this,"air");N(this,"fights",new Lh);N(this,"props");N(this,"course",null);this.theme=t,this.air=new X6(e),this.props=new p0(Q6(t),64),this.group.add(this.puffs.mesh,this.air.mesh,this.props.mesh)}clear(){this.fights.clear(),this.course=null}tool(t,e,i,n,r,a,o,l,c){const h=r?-1:1,p=ys/Pe;this.props.add(`tool:${t}`,e,i,n,{flip:r,scale:ys,angle:a*h*Math.PI/180,dx:h*6*p,dy:(o+l)*p,near:c?-.03:.03})}begin(t,e){this.air.yaw=t,this.air.thick=2.8*e*Pe,this.air.begin(),this.puffs.begin(),this.props.begin()}end(){this.air.end(),this.puffs.end(),this.props.end()}draw(t,e,i,n){const{air:r}=this,{world:a}=t;if(!t.flat)for(const o of n.props(a))t.off(o.x,o.y)||this.props.add(`door:${o.kind}`,o.x,t.height(o.x,o.y),o.y,{scale:.8});n.draw(r,t.t*1e3,this.theme,r.iso,(o,l,c)=>r.upright(o,l,c,{scale:ys,near:.06}),o=>{const l=r.tile(o.x,o.y);return!t.off(l.x,l.y)}),i.drawWork(r,a,t.t*1e3,r.iso,(o,l,c)=>{const h=r.tile(o,l);t.off(h.x,h.y)||r.upright(o,l,c,{near:1.6})}),this.fights.draw({g:r,world:a,t:t.play,iso:r.iso,stood:(o,l)=>({x:o,y:l,s:1}),upright:(o,l,c)=>r.upright(o,l,c,{near:"over"}),left:(o,l)=>Q0(o,l,t.yaw).left,color:o=>t.owner(o),heading:o=>{const l=t.heading(o);return Math.atan2(l.y,l.x)},figure:o=>{if(t.off(o.x,o.y))return;const l=.9*(o.size??1),c={flip:o.flip,scale:l,fade:o.alpha??1,angle:(o.angle??0)*Math.PI/180,dy:(o.lift??0)*l/Pe,near:o.deck?.7:0};for(const[h,p]of[[o.frame,void 0],[`${o.frame}_flag`,t.owner(o.owner)]])e.add(h,o.x,t.height(o.x,o.y),o.y,{...c,tint:p,near:c.near+(p===void 0?0:.2)})}})}bar(t,e,i,n,r,a){const o=this.air.iso(t,e);this.air.upright(o.x,o.y,()=>{this.air.fillStyle(0,.5),this.air.fillRect(o.x-n/2-1,o.y-i-1,n+2,7),this.air.fillStyle(a,1),this.air.fillRect(o.x-n/2,o.y-i,n*Math.max(0,Math.min(1,r)),5)},{near:"over"})}flag(t,e,i){const{air:n}=this,r=n.iso(t,e);n.upright(r.x,r.y,()=>{n.lineStyle(3,5125166,1),n.lineBetween(r.x,r.y,r.x,r.y-40),n.fillStyle(i,1),n.fillPoints([{x:r.x,y:r.y-41},{x:r.x+24+Math.sin(wt.time.value*5)*1.5,y:r.y-33},{x:r.x,y:r.y-25}])},{near:"over"})}fire(t,e,i,n){const r=t.size,a=r/2,o=t.x+a,l=t.y+a,c=.8+.2*Math.sin(i*11+t.id)*Math.sin(i*7.3+t.id*2),h=Math.max(.35,e);for(let u=0,d=3+r*2;u<d;u++){const m=ie(t.x,t.y,u+40),x=ie(t.x,t.y,u+60),f=.62+.45*ie(t.x,t.y,u+80),g=o+(m-.5)*r*.72,_=l+(x-.5)*r*.72,E=u%3===0?.05:h*(.38+.32*ie(t.x,t.y,u+20));this.puffs.add("flame",g,t.height+E,_,f*1.15,f*(1.15+.15*Math.sin(i*3+u)),16777215,1,m*5+u,a*1.5)}this.puffs.add("glow",o,t.height+h*.5,l,r*2.6,r*2.6,16742946,(.2+.4*wt.night.value)*c,0,a*1.6);const p=n?4:9;for(let u=0;u<p;u++){const d=(i*.2+u/p)%1,m=.45+d*(.8+r*.45);this.puffs.add("smoke",o+d*d*1.5+(ie(u,t.x,5)-.5)*r*.4,t.height+h*.8+d*2.9,l-d*.5+(ie(u,t.y,6)-.5)*r*.4,m,m,2827811,.8*Math.min(1,d*7)*(1-d),u*1.7+t.id,.4)}}storm(t,e,i,n,r,a){i.disc(t.x,t.y,t.r,2503224,.34),i.ring(t.x,t.y,t.r,.09,15527921,.4,96);const{air:o,puffs:l}=this,c=(u,d)=>{const m=ie(u,d,1)*Math.PI*2+e*.02,x=Math.sqrt(ie(u,d,2))*t.r*.95;return{x:t.x+Math.cos(m)*x,y:t.y+Math.sin(m)*x}};for(let u=0,d=Math.round(t.r*(a?1.4:2.4));u<d;u++){const m=c(u,3),x=2.6+ie(u,4,3)*2.4;n(m.x,m.y)||l.add("smoke",m.x,3.4+ie(u,5,3),m.y,x*1.3,x*.75,u%3?4674140:6845565,.4*(1-.7*r),u,0)}o.lineStyle(1.1,14083826,.4*(1-.5*r));for(let u=0,d=a?90:200;u<d;u++){const m=e*2.4+ie(u,7,3),x=c(u+400+Math.floor(m)*13,7),f=m%1;if(n(x.x,x.y))continue;const g=o.iso(x.x,x.y),_=(1-f)*120;o.upright(g.x,g.y,()=>{o.lineBetween(g.x+_*.22,g.y-_,g.x+_*.22+3,g.y-_-15),f>.9&&!a&&o.strokeEllipse(g.x,g.y,(f-.9)*70,(f-.9)*35)})}const h=Math.floor(e/7),p=e-h*7-1;if(p>0&&p<.45){const u=c(h,11),d=o.iso(u.x,u.y),m=1-p/.45;if(n(u.x,u.y))return;o.upright(d.x,d.y,()=>{let x=d.x+14;o.lineStyle(2.6,16054527,m);for(let f=0;f<7;f++){const g=d.x+(ie(h,f,9)-.5)*30*(1-f/7);o.lineBetween(x,d.y-160+f*160/7,g,d.y-160+(f+1)*160/7),x=g}},{near:"over"}),l.add("glow",u.x,1.5,u.y,7,7,12375295,.4*m,0,3)}}sights(t,e,i){var m,x;const{world:n}=t,r=wa(n),a=.5+.5*Math.sin(t.t/.35),o=wt.night.value,l=(f,g,_,E)=>i.ring(f,g,_*(1+.08*a),.06,E,.35+.5*a,40),c=(f,g,_,E=1)=>this.props.add(`sight:${f}`,g,t.height(g,_),_,{fade:E,near:.9}),h=(f,g,_)=>this.puffs.add("glow",f,t.height(f,g)+.4,g,2.4,2.4,16747050,_*o,0,1);for(const f of r.finds)!((m=n.s.islands[f.island])!=null&&m.found)||!n.isSeen(f.x,f.y)||n.buildingAt(f.x,f.y)&&f.done||t.off(f.x,f.y)||(f.done||l(f.x+.5,f.y+.5,.88,16769154),c(f.kind,f.x+.5,f.y+.5,f.done?.75:1),f.kind==="hermit"&&h(f.x+.6,f.y+.6,.45));const p=r.captain.hideout;if(p&&n.isSeen(p.x,p.y)&&(l(p.x+.5,p.y+.5,1.12,15684432),c("hideout",p.x+.5,p.y+.5),h(p.x+.6,p.y+.6,.7)),r.mystery){const{x:f,y:g}=r.mystery;l(f+.5,g+.5,.68,10483174),this.puffs.add("glow",f+.5,.08,g+.5,2+a,1.1+a*.5,8384736,.75+a*.6,0,.6)}if(r.treasure){const f=r.treasure;if(f.clue>=3)c("dig",f.x+.5,f.y+.5);else if(f.clue===2){const g=(f.x*13+f.y*7)%6,_=f.x+Math.cos(g)*4,E=f.y+Math.sin(g)*4;i.disc(_,E,7,16769154,.1),i.ring(_,E,7,.09,16769154,.5+.4*a,80)}}if(r.season.phase!=="on"||this.theme==="sail")return;const u=n.s.buildings.find(f=>f.type==="depot"&&f.owner===ae&&n.islandOf(f)===n.s.home);if(!u)return;((x=this.course)==null?void 0:x.world)!==n&&(this.course={world:n,path:Dh(n,u.x,u.y)});const d=this.course.path;if(!(d.length<3)){if(this.theme==="sky"){const f=Ih(d,.85-.7*(r.season.until-n.s.tick)/(ah.season.days*$l));this.props.add("sight:isle",f.x,.6+Math.sin(t.t/.9)*.09,f.y,{scale:1.5});return}Nh(d,t.play).forEach((f,g)=>{const _=Q0(Math.cos(f.ang),Math.sin(f.ang),t.yaw),E=`warship${_.back?1:0}`,S=`${E}_row${Math.floor(t.play*10+g*1.7)%6}`;t.off(f.x,f.y)||e.add(e.has(S)?S:E,f.x,.02+Math.sin(t.t/.26+g)*.012,f.y,{flip:_.left,scale:.6})})}}}function Q6(s){const t=[...$6.map(p=>[`tool:${p}`,Fh(p)]),...K6.map(p=>[`door:${p}`,Oh(p,s)]),...Z6.map(p=>[`sight:${p}`,Mo(p,s)])];s==="sky"&&t.push(["sight:isle",Mo("isle",s)]),t.sort((p,u)=>u[1].h-p[1].h);const e=document.createElement("canvas"),i=e.getContext("2d",{willReadFrequently:!0}),n={},r=Uh,a=4;let o=0,l=0,c=0;e.width=1024,e.height=1024;for(const[p,u]of t){const d=Math.ceil(u.w*r),m=Math.ceil(u.h*r);o+d>e.width&&(o=0,l+=c+a,c=0),i.save(),i.translate(o,l),i.beginPath(),i.rect(0,0,d,m),i.clip(),i.scale(r,r),u.paint(i),i.restore(),n[p]=[o,l,d,m,u.ox/u.w,u.oy/u.h,u.h/Pe],o+=d+a,c=Math.max(c,m)}const h=new Zi(e);return h.colorSpace=Ce,{map:h,w:e.width,h:e.height,frames:n}}const Xl=Math.PI/2;class j6{constructor(t){N(this,"group",new s0);N(this,"labels",new Map);N(this,"world",null);N(this,"fog",-1);N(this,"yaw",0);this.name=t}clear(){for(const t of this.labels.values())this.drop(t);this.labels.clear()}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.map.dispose(),t.mesh.material.dispose()}update(t,e,i,n,r){t!==this.world&&(this.clear(),this.world=t,this.fog=-1);const a=t.fogVersion!==this.fog,o=Math.round((r-Math.PI/4)/Xl),l=(o%4+4)%4;this.fog=t.fogVersion,this.yaw=r;const c=ke(.5/n,.5,1.15);let h=!1;t.s.islands.forEach((p,u)=>{if(!p.found)return;const d=this.name(u);let m=this.labels.get(u);if(m&&m.name!==d&&(this.drop(m),m=void 0),m||(this.labels.set(u,m=e7(d,t.s.themeId==="sky")),this.group.add(m.mesh)),a&&(m.places=m.places.map(f=>f!=null&&f.sure?f:void 0)),!m.places[l]){if(h){m.mesh.visible=!1;return}h=!0;const f=Math.PI/4+l*Xl,g=Math.cos(f),_=Math.sin(f),E=(w,v)=>({x:(w*g-v*_)*Pe,y:(w*_+v*g)*Pe/2}),S=(w,v)=>{const b=w/Pe,L=v*2/Pe;return{x:b*g+L*_,y:-b*_+L*g}},A=kh(t,u,m.w*Pe*.62,E,S,92);m.places[l]={...S(A.x,A.y),sure:A.sure}}m.quarter!==l&&(m.shown-=i*4)<=0&&(m.quarter=l,m.shown=0),m.quarter===l&&(m.shown=Math.min(1,m.shown+i*2.5));const x=m.places[m.quarter];m.mesh.visible=!!x&&m.shown>0,x&&(m.mesh.position.set(x.x,.05,x.y),m.mesh.rotation.y=r,m.mesh.scale.set(m.w*c,1,m.h*c*2),m.mesh.material.opacity=m.shown*((t.s.themeId==="sky"?.8:.5)+.08*Math.sin(e/2.3+u)))})}at(t){const e=Math.cos(this.yaw),i=Math.sin(this.yaw);for(const[n,r]of this.labels){const a=r.mesh,o=t.x-a.position.x,l=t.y-a.position.z;if(a.visible&&Math.abs(o*e-l*i)<a.scale.x/2&&Math.abs(o*i+l*e)<a.scale.z/2)return n}return-1}}const t7=new r0(1,1).rotateX(-Math.PI/2);function e7(s,t){const e=document.createElement("canvas"),i=e.getContext("2d"),n="italic 52px Georgia, 'Times New Roman', serif",r=1.5,a=7;i.font=n;const o=[...s].reduce((u,d)=>u+i.measureText(d).width+a,24),l=68;e.width=Math.ceil(o*r),e.height=l*r,i.scale(r,r),i.font=n,i.fillStyle="#fff",i.textBaseline="middle",t&&(i.shadowColor="#23406b",i.shadowBlur=9);let c=12;for(const u of s){for(let d=0;d<(t?3:1);d++)i.fillText(u,c,l/2);c+=i.measureText(u).width+a}const h=new Zi(e);h.anisotropy=4;const p=new ye(t7.clone(),new Ga({map:h,transparent:!0,depthWrite:!1,toneMapped:!1}));return p.renderOrder=1,p.visible=!1,{mesh:p,name:s,w:o/Pe,h:l/Pe,places:[],quarter:-1,shown:0}}const Cr=.95,Oi=2;class i7{constructor(t){N(this,"group",new s0);N(this,"birds");N(this,"fish");N(this,"flocks",[]);N(this,"schools",[]);N(this,"leaps",[]);N(this,"clock",0);N(this,"nextFlock",2);N(this,"nextLeap",3);const e=(i,n)=>{const r=document.createElement("canvas"),a={};r.width=n.w*n.frames*Oi,r.height=n.h*Oi,Bh(r.getContext("2d",{willReadFrequently:!0}),i,t,Oi);for(let l=0;l<n.frames;l++)a[l]=[l*n.w*Oi,0,n.w*Oi,n.h*Oi,.5,.5,n.h/Pe];const o=new Zi(r);return o.colorSpace=Ce,new p0({map:o,w:r.width,h:r.height,frames:a},64,{cast:i==="bird"})};this.birds=e("bird",yo),this.fish=e("fish",Ws),this.group.add(this.birds.mesh,this.fish.mesh)}clear(){this.flocks=[],this.schools=[],this.leaps=[]}update(t,e,i,n,r,a){this.clock+=e;const o=(d,m)=>t.isSea(Math.floor(d),Math.floor(m))&&t.isSeen(Math.floor(d),Math.floor(m)),l=Math.cos(r.yaw),c=Math.sin(r.yaw),h=d=>{const m=Math.cos(d),x=Math.sin(d),f=m*l-x*c,g=(m*c+x*l)/2;return{flip:f<0,tip:Math.atan2(g,Math.abs(f))*(f<0?-1:1)}},p=this.birds.begin();this.clock>this.nextFlock&&this.flocks.length<3&&!a&&(this.nextFlock=this.clock+5+Math.random()*9,this.flocks.push(n7(i,Math.min(n,26)))),this.flocks=this.flocks.filter(d=>d.age<6||Math.hypot(d.x-i.x,d.y-i.y)<Math.min(n,40)*1.3+6);for(const d of this.flocks){d.age+=e,d.ang+=Math.sin(d.age*.5)*.12*e;const m=Math.cos(d.ang),x=Math.sin(d.ang),f=h(d.ang);if(d.x+=m*d.speed*e,d.y+=x*d.speed*e,!a)for(const g of d.birds){g.beat+=e;const _=g.back+Math.sin(d.age*.9+g.side)*.08,E=g.side+Math.sin(d.age*1.3+g.back)*.07,S=g.beat%3.4;p.add(String(S<2?Math.floor(S*14)%yo.frames:1),d.x-m*_-x*E,d.high+Math.sin(d.age*.8+g.side)*.08,d.y-x*_+m*E,{scale:g.size,flip:f.flip,angle:Math.max(-.35,Math.min(.35,f.tip*.6))})}}p.end();const u=this.fish.begin();if(this.schools.length<5&&!a){const d=Math.min(n,30)*.7,m=i.x+(Math.random()*2-1)*d,x=i.y+(Math.random()*2-1)*d;o(m,x)&&o(m+1,x)&&o(m-1,x)&&o(m,x+1)&&o(m,x-1)&&this.schools.push(s7(m,x))}this.schools=this.schools.filter(d=>d.age<d.life&&Math.hypot(d.x-i.x,d.y-i.y)<Math.min(n,40)+6);for(const d of this.schools){d.age+=e,d.ang+=(d.turn+Math.sin(d.age*.7)*.25)*e;const m=Math.cos(d.ang)*d.speed,x=Math.sin(d.ang)*d.speed;o(d.x+m*2.6,d.y+x*2.6)||(d.ang+=2.4*e*(d.turn<0?-1:1)),o(d.x+m*e,d.y+x*e)&&(d.x+=m*e,d.y+=x*e);const f=Math.max(0,Math.min(1,d.age/1.5,(d.life-d.age)/1.5)),g=h(d.ang);if(!a)for(const _ of d.fish){const E=d.x+_.dx+Math.sin(d.age*.8+_.off)*.1,S=d.y+_.dy+Math.cos(d.age+_.off)*.1;o(E,S)&&u.add(String(Math.floor(d.age*9+_.off*3)%Ws.frames),E,.01,S,{scale:_.size,flip:g.flip,angle:g.tip,tint:6263725,fade:.6*f})}}if(this.clock>this.nextLeap&&this.schools.length&&!a){this.nextLeap=this.clock+1.5+Math.random()*4;const d=this.schools[Math.floor(Math.random()*this.schools.length)],m=h(d.ang).flip?-1:1,x=.65+Math.random()*.35;o(d.x,d.y)&&o(d.x+l*m*x,d.y-c*m*x)&&this.leaps.push({x:d.x,y:d.y,dir:m,t:0,far:x})}for(const d of this.leaps){d.t+=e;const m=d.t/Cr,x=g=>({x:d.x+l*d.dir*g,y:d.y-c*d.dir*g}),f=x(d.far*m);m<1&&u.add(String(Math.floor(d.t*22)%Ws.frames),f.x,.02+Math.sin(m*Math.PI)*.6,f.y,{scale:.36,flip:d.dir<0,angle:(m-.5)*1.9*d.dir});for(const[g,_]of[[0,0],[d.far,Cr]]){const E=(d.t-_)/.9;if(E<0||E>1)continue;const S=x(g),A=r.iso(S.x,S.y);r.upright(A.x,A.y,()=>{r.lineStyle(1.5,16777215,.7*(1-E)),r.strokeEllipse(A.x,A.y,5+E*25,(5+E*25)*.5),r.fillStyle(16777215,.9*(1-E));for(let w=0;w<6;w++){const v=-.4-w*.46;r.fillEllipse(A.x+Math.cos(v)*E*12,A.y+Math.sin(v)*15*Math.sin(Math.min(1,E*1.4)*Math.PI),2.6,2.6)}})}}this.leaps=this.leaps.filter(d=>d.t<Cr+.9),u.end()}}function n7(s,t){const e=Math.random()*Math.PI*2,i=[];for(let n=0,r=2+Math.floor(Math.random()*6);n<r;n++){const a=Math.ceil(n/2);i.push({back:a*.5+Math.random()*.2,side:(n%2?1:-1)*a*.5+(Math.random()-.5)*.2,beat:Math.random()*3,size:.42+Math.random()*.1})}return{x:s.x+Math.cos(e)*(t+3),y:s.y+Math.sin(e)*(t+3),ang:e+Math.PI+(Math.random()-.5)*.9,speed:1.1+Math.random()*.6,high:2.6+Math.random()*1.1,birds:i,age:0}}function s7(s,t){const e=[];for(let i=0,n=3+Math.floor(Math.random()*6);i<n;i++)e.push({dx:(Math.random()-.5)*1.1,dy:(Math.random()-.5)*1.1,off:Math.random()*7,size:.2+Math.random()*.12});return{x:s,y:t,ang:Math.random()*Math.PI*2,turn:(Math.random()<.5?-1:1)*(.05+Math.random()*.12),speed:.25+Math.random()*.2,life:22+Math.random()*25,age:0,fish:e}}const ki=Math.PI/6,Bi=Math.tan(Math.PI/10),ql=Math.tan(9*Math.PI/360),cs=Math.PI/4,mn=Math.PI/2,r7=192,a7=64*.17,o7=256/Math.SQRT2,Pr=s=>s.type==="house"?s.tier:s.type==="landmark"?s.stage??0:s.level,l7=new Set(["depot","fishery","shipyard"]),c7={timber:1,stone:2,metal:2,staple:3,protein:4,remedy:4,luxury1:3,luxury2:4,fibre:3,cloth:4,tools:4},h7={scout:"scout",trader:"trader",warship:"warship",merchant:"trader",raider:"warship",rivalWarship:"warship",rivalTrader:"trader"},Yl=9,d7=24,u7=1500,f7=500;class p7 extends T3{constructor(e){const i=e;super(i);N(this,"renderer");N(this,"scene",new nu);N(this,"camera",new f0(20,1,1,900));N(this,"canvas",document.createElement("canvas"));N(this,"sky");N(this,"land");N(this,"ground",null);N(this,"nature",null);N(this,"buildings");N(this,"movers");N(this,"goods");N(this,"goodsCanvas",document.createElement("canvas"));N(this,"under");N(this,"over");N(this,"signs",new W6);N(this,"show");N(this,"wild");N(this,"names");N(this,"play",0);N(this,"folk",new zh);N(this,"workers",new Gh);N(this,"sheet");N(this,"eye",{x:0,y:0,yaw:cs,dist:30});N(this,"goal",{...this.eye});N(this,"spin",0);N(this,"hover",null);N(this,"hoverAt",null);N(this,"seenVersion",-1);N(this,"seenFog",-1);N(this,"stands",new Map);N(this,"standList",[]);N(this,"clear",0);N(this,"cover3",new Map);N(this,"signList",[]);N(this,"signsAt",0);N(this,"badges",[]);N(this,"slowAt",0);N(this,"scaffoldKey","");N(this,"was",new Map);N(this,"shipWas",new Map);N(this,"headings",new Map);N(this,"reach",null);N(this,"sharp",Math.min(2,window.devicePixelRatio||1));N(this,"frames",0);N(this,"framesFrom",0);N(this,"before",0);N(this,"shade",0);N(this,"drawn",0);N(this,"rate",0);N(this,"fixed",!1);N(this,"fingers",new Map);N(this,"down",null);N(this,"two",null);N(this,"right",null);N(this,"stirredAt",0);N(this,"pane",{wide:0,deep:0,c:1,s:0});N(this,"shadeEvery",2);N(this,"slowFor",0);N(this,"tooSlow",0);this.opened=e,this.renderer=new b3({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.sharp),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xn,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=Ra,this.sky=new E6(this.scene,this.renderer),this.buildings=new U6(i,()=>{this.shade=0},this.renderer),this.under=new Vl((n,r)=>this.height(n,r),.03,!1),this.over=new Vl((n,r)=>this.height(n,r),.05,!0),this.show=new J6(i,(n,r)=>this.height(n,r)),this.wild=new i7(i),this.names=new j6(n=>this.hud.islandLabel(n))}async open3d(){const e=this.world.s.themeId,i=oh.worlds[e];let n=0;const r=c=>c.then(h=>(vh(++n/3),h)),[a]=await Promise.all([r(Xc(`./assets/extras/${i.file}`)),r(this.buildings.load(this.world.s.buildings.filter(c=>this.world.isSeen(c.x,c.y)).map(c=>[c.type,Pr(c)]))),r(this.loadGoods(e))]),o={};for(const[c,h]of Object.entries(i.frames))o[c]=[h.x,h.y,h.w,h.h,h.ox,h.oy,h.h/o7];this.sheet={map:a,w:a.image.width,h:a.image.height,frames:o},this.movers=new p0(this.sheet,256),this.scene.add(this.buildings.group,this.buildings.ghost,this.movers.mesh,this.goods.mesh,this.under.mesh,this.over.mesh,this.signs.mesh,this.show.group,this.wild.group,this.names.group),document.getElementById("game").append(this.canvas),this.hud=new Hh(document.getElementById("hud"),this),this.makeMap(),this.bind(),this.size(),this.fit(),this.applyTheme(),this.watchPage(()=>{this.shade=0,this.before=0}),window.addEventListener("resize",()=>this.size()),lh()||this.hud.openTitle();const l=ch();l&&this.hud.toast(l),this.sky.set(21,0),this.renderer.compile(this.scene,this.camera),this.renderer.setAnimationLoop(c=>this.beat(c))}async loadGoods(e){const n=this.goodsCanvas;n.width=384,n.height=288;const r=n.getContext("2d",{willReadFrequently:!0}),a={};await Promise.all(_o.map(async(l,c)=>{a[l]=[c%4*96,Math.floor(c/4)*96,96,96,.5,.9,.34];const h=To(e,l);if(!h)return;const p=new Image;p.src=h;try{await p.decode()}catch{return}const u=Math.min(96/p.width,96/p.height)*.94;r.drawImage(p,a[l][0]+(96-p.width*u)/2,a[l][1]+(96-p.height*u)/2,p.width*u,p.height*u)}));const o=new Zi(n);o.colorSpace=Ce,this.goods=new p0({map:o,w:n.width,h:n.height,frames:a},128,{cast:!1})}makeMap(){this.ground&&(this.scene.remove(this.ground.group),this.ground.dispose()),this.nature&&(this.scene.remove(this.nature.group),this.nature.dispose());const{terrain:e,w:i,h:n}=this.world.s;this.land=new S6(e,i,n,this.world.s.themeId==="sky"),this.ground=new z6(this.land,this.theme.colors.fog,this.world.s.themeId),this.nature=new V6(this.sheet,this.buildings.props,this.land),this.scene.add(this.ground.group,this.nature.group),this.seenVersion=this.seenFog=-1,this.stands.clear(),this.was.clear(),this.shipWas.clear(),this.headings.clear(),this.folk.clear(),this.workers.clear(),this.show.clear(),this.wild.clear(),this.names.clear(),this.reach=null}changed(){this.makeMap(),this.applyTheme(),this.fit()}shows(e){return e===this.opened}reopen(){hh(this.world.s.themeId),dh()}applyTheme(){this.scene.background=wt.mist.value.clone().convertSRGBToLinear(),document.body.style.background=this.theme.colors.background,document.title=`Island Colony: ${this.theme.name}`,this.audio.setTheme(this.world.s.themeId)}standOf(e){const i=be[e.type],n=this.stands.get(e.id),r={x:e.x,y:e.y,size:i.w};e.facing??(e.facing=this.facing(e.type,e.x,e.y));const a=n??{id:e.id,type:e.type,variant:0,...r,height:0,turn:e.facing,part:1,fade:1,tint:16777215,cloth:0};return a.x=e.x,a.y=e.y,a.variant=Pr(e),a.height=this.land.level(r),a.cloth=this.ownerColor(e.owner),this.mood(a,e),a}mood(e,i){var l;const n=((l=i.work)==null?void 0:l.kind)==="build"?Math.min(1,.22+(1-i.work.left/i.work.total)*.8):1,r=this.modeV.kind==="move"&&this.modeV.id===i.id?.4:1,a=i.fire>0?13081222:i.enabled?16777215:10132122,o=Math.abs(n-e.part)<.02&&r===e.fade&&a===e.tint;return o||(e.part=n,e.fade=r,e.tint=a),!o}sync(){const e=this.world,i=[],n=[],r=new Map;for(const o of e.s.buildings){if(!e.isSeen(o.x,o.y))continue;const l=be[o.type],c={x:o.x,y:o.y,size:l.w};if(o.type==="road"){i.push(c);continue}n.push(c),r.set(o.id,this.standOf(o))}this.stands=r,this.standList=[...r.values()],this.ground.tiles(e);const a=[];for(const o of e.s.buildings)if(o.owner===ae&&be[o.type].crop)for(const l of e.fieldsOf(o.id))a.push({x:l%e.s.w,y:Math.floor(l/e.s.w),size:1});this.ground.lay({roads:i,plots:n,fields:a}),this.nature.sync(e),this.buildings.show(this.standList),this.seenVersion=e.version,this.seenFog=e.fogVersion,this.signsAt=0,this.shade=0}slow(){let e=!1;const i=[];for(const r of this.standList){const a=this.world.building(r.id);a&&(this.mood(r,a)&&(e=!0),a.work&&i.push(r))}e&&this.buildings.show(this.standList);const n=i.map(r=>r.id).join();n!==this.scaffoldKey&&(this.scaffoldKey=n,this.buildings.scaffolds(i))}turnAll(e){var n;let i=!1;for(const r of this.standList){const a=((n=this.world.building(r.id))==null?void 0:n.facing)??0;let o=((a-r.turn)%4+4)%4;if(o>2&&(o-=4),Math.abs(o)<.002){o?(r.turn=a,i=!0):r.turn!==a&&(r.turn=a);continue}r.turn+=o*(1-Math.exp(-e*8)),i=!0}i&&(this.buildings.show(this.standList),this.scaffoldKey&&(this.scaffoldKey="?"))}turnable(e,i){return D6(this.world.s.themeId,e,i?Pr(i):e==="house"?0:e==="landmark"?5:1)}facing(e,i,n,r){const a=this.world,o=be[e].w,l=l7.has(e),c=[0,0,0,0];for(let p=0;p<o;p++)[[i+p,n+o],[i+o,n+p],[i+p,n-1],[i-1,n+p]].forEach(([u,d],m)=>{var x;(l?a.isSea(u,d):((x=a.buildingAt(u,d))==null?void 0:x.type)==="road"&&a.buildingAt(u,d)!==r)&&c[m]++});const h=Math.max(...c);return h?[0,1,3,2].find(p=>c[p]===h):0}height(e,i){return Math.max(0,this.land.at(e,i))}per(e=this.eye){return 2*Bi*e.dist/window.innerHeight}zoom(e=this.eye){return Math.SQRT2/this.per(e)}distFor(e){return Math.SQRT2/ke(e,a7,r7)*window.innerHeight/(2*Bi)}flatAt(e,i,n){const r=this.per(n),a=(e-window.innerWidth/2)*r,o=(i-window.innerHeight/2)*r/Math.sin(ki),l=Math.cos(n.yaw),c=Math.sin(n.yaw);return{x:n.x+a*l+o*c,y:n.y-a*c+o*l}}posAt(e,i){const n=new k(e/window.innerWidth*2-1,1-i/window.innerHeight*2,.5).unproject(this.camera),r=this.camera.position,a=n.sub(r);let o=.3,l=0,c=0;for(let h=0;h<6;h++){const p=(o-r.y)/a.y;l=r.x+a.x*p,c=r.z+a.z*p,o=ue(o,this.height(l,c),.8)}return{x:l,y:c}}project(e,i,n){const r=new k(e,i,n).project(this.camera);return{x:(r.x+1)/2*window.innerWidth,y:(1-r.y)/2*window.innerHeight}}screenAt(e,i){return this.project(e,this.height(e,i),i)}view(){const e=window.innerWidth,i=window.innerHeight;return[[0,0],[e,0],[e,i],[0,i]].map(([n,r])=>this.flatAt(n,r,this.eye))}middle(){return{x:this.goal.x,y:this.goal.y}}focus(e,i){this.goal.x=e+1,this.goal.y=i+1,this.keepOn(),Math.hypot(this.goal.x-this.eye.x,this.goal.y-this.eye.y)>this.eye.dist&&(this.eye.x=this.goal.x,this.eye.y=this.goal.y)}keepOn(){const{w:e,h:i}=this.world.s;this.goal.x=ke(this.goal.x,0,e),this.goal.y=ke(this.goal.y,0,i)}fit(){const e=this.world.s.buildings.find(i=>i.type==="depot"&&i.owner===ae);this.goal.dist=this.distFor(ke(window.innerWidth/7,51,90)),this.goal.yaw=cs,this.spin=0,this.focus(e?e.x:this.world.s.w/2,e?e.y:this.world.s.h/2),Object.assign(this.eye,this.goal)}turnMap(e){this.goal.yaw=Math.round((this.goal.yaw-cs)/mn)*mn+cs+e*mn}zoomBy(e,i,n){const r=this.flatAt(i,n,this.goal);this.goal.dist=this.distFor(this.zoom(this.goal)*e);const a=this.flatAt(i,n,this.goal);this.goal.x+=r.x-a.x,this.goal.y+=r.y-a.y,this.keepOn(),this.reach&&(this.reach.set=-1)}followReach(){var d,m;const e=this.world,i=((d=this.sel)==null?void 0:d.kind)==="building"?e.building(this.sel.id):void 0,n=i&&i.owner===ae?e.def(i).serviceRadius??e.def(i).radius:void 0,r=!i&&this.cover?e.playerBuildings(this.currentIsland()).filter(x=>x.type==="house"):[],a=i&&n?i.id:this.cover?-1:0;if((((m=this.reach)==null?void 0:m.id)??0)===a)return;const o=this.reach,l=o&&o.set===this.goal.dist?o.back:this.goal.dist;if(this.reach=null,!a){o&&o.set===this.goal.dist&&(this.goal.dist=o.back);return}let c,h;if(i&&n)c=e.centre(i),h=n*2;else{if(!r.length){this.reach={id:a,back:l,set:l};return}const x=r.map(g=>g.x+1),f=r.map(g=>g.y+1);c={x:(Math.min(...x)+Math.max(...x))/2,y:(Math.min(...f)+Math.max(...f))/2},h=Math.hypot(Math.max(...x)-Math.min(...x),Math.max(...f)-Math.min(...f))+3}const p=Math.max(h/(window.innerWidth-24),h*Math.sin(ki)/Math.max(200,window.innerHeight-230)),u=Math.max(l,this.distFor(Math.SQRT2/p));(u>this.goal.dist+.01||Math.hypot(c.x-this.goal.x,c.y-this.goal.y)>this.per()*Math.min(window.innerWidth,window.innerHeight)*.35)&&(this.goal.x=c.x,this.goal.y=c.y),this.goal.dist=u,this.reach={id:a,back:l,set:u}}aim(){const e=this.eye,i=this.camera,n=e.dist*Bi/ql,r=Math.cos(ki)*n,a=.3;i.position.set(e.x+Math.sin(e.yaw)*r,a+Math.sin(ki)*n,e.y+Math.cos(e.yaw)*r),i.near=Math.max(1,n-e.dist*1.4-12),i.far=n+e.dist*1.4+12,i.lookAt(e.x,a,e.y),i.updateProjectionMatrix(),i.updateMatrixWorld();const o=Bi*e.dist,l=Math.hypot(o*i.aspect,o/Math.sin(ki));this.sky.aim(e.x,e.y,ke(Math.ceil(l*1.05+2),8,90))}size(){this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.fov=Math.atan(ql)*360/Math.PI,this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}bind(){const e=this.canvas,i=a=>({x:a.clientX,y:a.clientY}),n=()=>{const[a,o]=[...this.fingers.values()];return{d:Math.max(24,Math.hypot(a.x-o.x,a.y-o.y)),a:Math.atan2(o.y-a.y,o.x-a.x),x:(a.x+o.x)/2,y:(a.y+o.y)/2}};e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("pointerdown",a=>{var o;if(this.stirredAt=this.before,e.setPointerCapture(a.pointerId),this.touch=a.pointerType!=="mouse",a.button===2){this.right={x:a.clientX,moved:!1};return}this.fingers.set(a.pointerId,i(a)),this.fingers.size===1?this.down={at:i(a),dragging:!1,ghost:((o=this.pend)==null?void 0:o.kind)==="building"&&this.insidePending(this.posAt(a.clientX,a.clientY))}:(this.down=null,this.roadDrag=null,this.fingers.size===2&&(this.two={...n(),turned:0}))}),e.addEventListener("pointermove",a=>{this.stirredAt=this.before;const o=i(a);if(this.hoverAt=o,this.hover=this.posAt(o.x,o.y),this.right){const h=o.x-this.right.x;(this.right.moved||Math.abs(h)>Yl)&&(this.right.moved=!0,this.right.x=o.x,this.goal.yaw-=h*.007);return}const l=this.fingers.get(a.pointerId);if(!l)return;if(this.fingers.set(a.pointerId,o),this.two&&this.fingers.size>=2){this.pinch(n());return}const c=this.down;if(c){if(!c.dragging&&Math.hypot(o.x-c.at.x,o.y-c.at.y)>Yl&&(c.dragging=!0,this.isRoadMode())){this.pend=null;const h=this.posAt(c.at.x,c.at.y),p={x:Math.floor(h.x),y:Math.floor(h.y)};this.roadDrag={from:p,to:p}}c.dragging&&(c.ghost?this.slidePlan(this.hover):this.roadDrag?this.roadDrag.to={x:Math.floor(this.hover.x),y:Math.floor(this.hover.y)}:this.slide(l,o))}});const r=(a,o)=>{if(this.right&&a.button===2){!this.right.moved&&!o&&this.cancelOrExit(),this.right=null;return}if(!this.fingers.delete(a.pointerId))return;if(this.two){this.two=null;const[c]=this.fingers.values();this.down=c&&this.fingers.size===1?{at:c,dragging:!0,ghost:!1}:null;return}const l=this.down;if(this.down=null,this.roadDrag){const{from:c,to:h}=this.roadDrag;if(this.roadDrag=null,o)return;this.touch?(this.pend={kind:"road",from:c,to:h},this.hud.refresh()):this.buildRoad(c,h)}else l&&!l.dragging&&!o&&this.tap(this.posAt(a.clientX,a.clientY),this.buildingAt(a.clientX,a.clientY))};e.addEventListener("pointerup",a=>r(a,!1)),e.addEventListener("pointercancel",a=>r(a,!0)),e.addEventListener("pointerleave",()=>{this.hover=this.hoverAt=null}),e.addEventListener("wheel",a=>{a.preventDefault(),this.zoomBy(Math.exp(-a.deltaY*.0011),a.clientX,a.clientY)},{passive:!1}),window.addEventListener("keydown",a=>{if(!(a.target instanceof HTMLInputElement))switch(a.key){case" ":a.preventDefault(),this.setSpeed(this.speedV===0?1:0);break;case"Escape":this.cancelOrExit();break;case"Enter":this.confirmPending();break;case"r":case"R":this.turn();break;case"q":case"Q":this.turnMap(-1);break;case"e":case"E":this.turnMap(1);break}})}slide(e,i){const n=this.flatAt(e.x,e.y,this.eye),r=this.flatAt(i.x,i.y,this.eye),a=n.x-r.x,o=n.y-r.y;this.goal.x=this.eye.x+a,this.goal.y=this.eye.y+o,this.keepOn(),this.eye.x=this.goal.x,this.eye.y=this.goal.y}pinch(e){const i=this.two,n=this.goal;let r=e.a-i.a;r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2);const a=i.turned,o=h=>Math.sign(h)*Math.max(0,Math.abs(h)-.12);i.turned+=r;const l=this.flatAt(i.x,i.y,n);Math.abs(e.d/i.d-1)>.001&&this.reach&&(this.reach.set=-1),n.dist=this.distFor(this.zoom(n)*e.d/i.d),n.yaw+=o(i.turned)-o(a);const c=this.flatAt(e.x,e.y,n);n.x+=l.x-c.x,n.y+=l.y-c.y,this.keepOn(),this.eye.x=n.x,this.eye.y=n.y,this.eye.dist=n.dist,this.eye.yaw=n.yaw,this.spin=0,Object.assign(i,e)}buildingAt(e,i){if(this.isRoadMode())return;const n=this.signs.under(e,i,(r,a,o)=>this.project(r,a,o))??this.buildings.under(e/window.innerWidth*2-1,1-i/window.innerHeight*2,this.camera);return n===null?void 0:this.world.building(n)}buildingPic(e){const i=e==="road"?null:Za(this.world.s.themeId,e,e==="house"?0:1);return i?Wc(i):null}turn(){var r;super.turn();const e=!this.pend&&((r=this.sel)==null?void 0:r.kind)==="building"?this.world.building(this.sel.id):void 0;if(!e||window.innerWidth>700)return;const i=this.world.centre(e),n=this.flatAt(window.innerWidth/2,window.innerHeight*.25,this.goal);this.goal.x+=i.x-n.x,this.goal.y+=i.y-n.y,this.keepOn()}can3d(){return!0}is3d(){return!0}set3d(e){this.save(),uh(e)}snap(e,i){return this.renderer.render(this.scene,this.camera),Promise.resolve(Vh(this.canvas,e,i))}beat(e){this.keepPace(e);const i=this.eye,n=this.goal;(this.fingers.size||this.right||Math.hypot(n.x-i.x,n.y-i.y)>this.per()*.5||Math.abs(n.dist/i.dist-1)>.002||Math.abs(n.yaw-i.yaw)>.002)&&(this.stirredAt=e);const r=this.fixed||this.drawn<60?0:this.hud.titleOpen?f7:e-this.stirredAt>u7?d7:0;this.before&&e-this.before<r||this.frame(e)}onScreen(e,i,n){const r=this.pane,a=e-this.eye.x,o=i-this.eye.y,l=a*r.s+o*r.c;return Math.abs(a*r.c-o*r.s)<r.wide+n&&l>-r.deep-n&&l<r.deep+n+4}frame(e){const i=this.before?Math.min(250,e-this.before):16,n=Math.min(.1,i/1e3);this.before=e,wt.time.value=(wt.time.value+n)%3600,this.acc+i*this.speedV>=100&&this.remember();const r=this.run(i),a=this.world;(a.version!==this.seenVersion||a.fogVersion!==this.seenFog)&&this.sync(),e-this.slowAt>200&&(this.slowAt=e,this.slow()),this.turnAll(n);const o=this.eye,l=this.goal,c=1-Math.exp(-n*9);this.followReach(),o.x=ue(o.x,l.x,c),o.y=ue(o.y,l.y,c),o.dist=Math.exp(ue(Math.log(o.dist),Math.log(l.dist),c));for(let d=4,m=n/d;d--;)this.spin+=((l.yaw-o.yaw)*64-16*this.spin)*m,o.yaw+=this.spin*m;this.aim(),this.pane={wide:Bi*o.dist*this.camera.aspect,deep:Bi*o.dist/Math.sin(ki),c:Math.cos(o.yaw),s:Math.sin(o.yaw)};const h=this.modeV.kind!=="select"||!!this.pend&&this.pend.kind!=="settle"||!!this.cover,p=this.isRoadMode(),u=Math.min(1,n*5);this.clear+=((h?.75:this.reach?.35:0)-this.clear)*u,this.sky.set(this.hour(),this.clear),wt.trees.value+=((p?.3:h||this.reach?.45:1)-wt.trees.value)*u,this.ground.grid.value+=((this.modeV.kind==="build"||this.modeV.kind==="move"?1:0)-this.ground.grid.value)*u,this.buildings.group.visible=!p,this.buildings.distance(o.dist),this.nature.distance(o.dist),this.buildings.cull((d,m)=>this.onScreen(d,m,8)),this.play+=r,this.folk.update(a,r),this.workers.update(a,r),this.show.begin(o.yaw,this.per()),this.under.begin(),this.over.begin(),this.drawMovers(n,p),this.drawMarks(e),this.show.end(),this.names.update(a,e/1e3,n,this.zoom()/64,o.yaw),e-this.signsAt>500&&(this.signsAt=e,this.makeSigns()),this.showSignsNow(e,p),this.hud.pointHand(e),this.shade++,this.renderer.shadowMap.needsUpdate=this.shade%this.shadeEvery===1,this.renderer.render(this.scene,this.camera),++this.drawn===3?fh():this.drawn===40&&ph()}keepPace(e){if(this.frames++,e-this.framesFrom<1e3)return;this.rate=Math.round(this.frames*1e3/(e-this.framesFrom));const i=!!this.framesFrom&&this.rate<40&&this.rate>3&&this.drawn>240&&!this.fixed&&e-this.framesFrom<1500;this.slowFor=i?this.slowFor+1:0,this.slowFor>=2&&(this.slowFor=0,this.sharp>1?(this.sharp=Math.max(1,this.sharp-.25),this.renderer.setPixelRatio(this.sharp),this.size()):this.shadeEvery<4?this.shadeEvery=4:this.rate<20&&++this.tooSlow===5&&this.hud.toast("The 3D map runs slowly on this device. The painted map is lighter: Menu › Settings › 3D map.")),this.frames=0,this.framesFrom=e}remember(){for(const e of this.world.s.carts)this.was.set(e.id,[e.state,e.pos]);for(const e of this.world.s.ships)this.shipWas.set(e.id,{x:e.x,y:e.y})}ownerColor(e){var n;const i=this.theme.colors;return e===ae?((n=mh[wa(this.world).flag])==null?void 0:n.flag)||i.player:e===gh?i.raider:e===vo?i.merchant:i.rivals[(e-1)%i.rivals.length]}drawMovers(e,i){var g;const n=this.movers.begin(),r=this.world,a=r.s.w,o=this.eye.yaw,l=ke(this.acc/100,0,1),c=this.eye.dist*1.1+4,h=(_,E)=>!this.onScreen(_,E,3),p=this.show,u=wt.time.value,d=(_,E,S,A,w,v,b,L,T=0)=>{const C=Q0(A,w,o);return n.add(`person${_}_${(C.back?2:0)+v}`,E,this.height(E,S)+b*.014,S,{flip:C.left,scale:ys,fade:L,angle:T*Math.PI/180}),C};if(this.badges=[],this.eye.dist<90){for(const _ of this.folk.people())if(!h(_.x,_.y)&&(d(_.look,_.x,_.y,_.dx,_.dy,_.step,_.lift,_.alpha),_.badge&&this.photoHour===null)){const E=_.badge,S=So(E),A="good"in S?this.theme.goods[S.good].icon:S.icon;this.badges.push({id:-1,key:`sign:${E}:1`,x:_.x,y:_.y,h:this.height(_.x,_.y)+.44,size:.2,dx:0,dy:0,alpha:_.alpha,paint:w=>wo(w,E,A,"good"in S?this.goodArt(S.good):null)})}for(const _ of this.workers.people()){if(_.boat!==void 0){const S=Q0(Math.cos(_.boat),Math.sin(_.boat),o);h(_.x,_.y)||n.add(`scout${S.back?1:0}`,_.x,.01+_.lift*.01,_.y,{flip:S.left,scale:.6});continue}if(_.soldier){const S=Q0(_.dx,_.dy,o),A=this.height(_.x,_.y);if(!h(_.x,_.y))for(const w of[`soldier_${_.soldier}`,`soldier_${_.soldier}_flag`])n.add(w,_.x,A,_.y,{flip:S.left,scale:.72,near:w.endsWith("_flag")?.2:0,tint:w.endsWith("_flag")?this.ownerColor(ae):void 0});continue}if(h(_.x,_.y))continue;const E=d(_.look,_.x,_.y,_.dx,_.dy,_.step,_.lift,_.alpha,_.lean*(_.left?-1:1)*(Q0(_.dx,_.dy,o).left?-1:1));_.tool&&this.eye.dist<45&&p.tool(_.tool.kind,_.x,this.height(_.x,_.y),_.y,E.left,_.tool.angle,_.tool.held,_.lift,E.back)}}for(const _ of r.s.carts){if(_.state==="idle"||!_.path.length)continue;const E=this.was.get(_.id),S=E&&E[0]===_.state&&Math.abs(E[1]-_.pos)<1.5?ue(E[1],_.pos,l):_.pos,A=Math.min(_.path.length-1,Math.floor(S)),w=Math.min(_.path.length-1,A+1),v=w>A?A:Math.max(0,A-1),b=vt=>({x:vt%a+.5,y:Math.floor(vt/a)+.5}),L=b(_.path[A]),T=b(_.path[w]),C=b(_.path[v]),D=w+1<_.path.length?b(_.path[w+1]):null,I=(w>A?T.x-C.x:L.x-C.x)||0,O=(w>A?T.y-C.y:L.y-C.y)||(I?0:1),V=D?D.x-T.x:I,Y=D?D.y-T.y:O,G=S-A,J=I0(G,.5,1),X=ue(L.x,T.x,G)+ue(-O,-Y,J)*.18,j=ue(L.y,T.y,G)+ue(I,V,J)*.18;if(h(X,j))continue;const ft=Q0(ue(I,V,J),ue(O,Y,J),o);n.add(`cart${ft.back?1:0}_${_.load>0&&_.good?c7[_.good]:0}`,X,this.height(X,j),j,{flip:ft.left,scale:.86})}for(const _ of r.s.ships){if(_.owner!==ae&&!r.isSeen(Math.round(_.x),Math.round(_.y)))continue;const E=this.shipAt(_,l);if(_.path.length){const C=_.path[0]%a-_.x,D=Math.floor(_.path[0]/a)-_.y;Math.hypot(C,D)>.05&&this.headings.set(_.id,{x:C,y:D})}if(h(E.x,E.y))continue;const S=this.headings.get(_.id)??{x:1,y:0},A=Q0(S.x,S.y,o),w=`${h7[_.type]}${A.back?1:0}`,v=`${w}_row${Math.floor(wt.time.value*8+_.id*1.7)%6}`,b={flip:A.left,scale:.95+.08*((_.level??1)-1)},L=(this.world.s.themeId==="sky"?.22:.02)+Math.sin(wt.time.value*2+_.id)*(this.world.s.themeId==="sky"?.035:.012);n.add(_.path.length&&n.has(v)?v:w,E.x,L,E.y,b),n.add(`${w}_flag`,E.x,L,E.y,{...b,near:.9,tint:this.ownerColor(_.owner)});const T=_h[_.type].hp;_.hp<T&&_.owner!==vo&&p.bar(E.x,E.y,62,28,_.hp/T,_.hp/T<.35?15684432:6732650)}const m=this.eye.dist<70,x={world:r,t:u,play:this.play,dt:e,yaw:o,off:h,flat:i,height:(_,E)=>this.height(_,E),owner:_=>this.ownerColor(_),heading:_=>this.headings.get(_)??{x:1,y:0}};if(p.draw(x,n,this.folk,this.workers),p.sights(x,n,this.under),!i)for(const _ of this.standList)(((g=r.building(_.id))==null?void 0:g.fire)??0)>0&&this.onScreen(_.x,_.y,7)&&p.fire(_,this.buildings.roof(_),u,!m);r.s.storm&&p.storm(r.s.storm,u,this.under,h,ke(this.clear+(this.photoHour===null?0:.3),0,1),!m),this.wild.update(r,e,this.eye,c,p.air,this.eye.dist>110),n.end();const f=this.goods.begin();if(this.eye.dist<60&&this.buildings.group.visible)for(const _ of this.standList){const E=r.building(_.id),S=be[_.type].produces;if(!E||!S||E.buffer<1||E.owner!==ae||h(_.x,_.y))continue;const A=_.size/2,w=Math.cos(_.turn*mn),v=Math.sin(_.turn*mn);for(let b=0;b<Math.min(6,Math.floor(E.buffer));b++){const L=(-.55+b*.22)*A,T=.95*A;f.add(S,_.x+A+L*w+T*v,_.height+.02,_.y+A-L*v+T*w,{scale:.85})}}f.end()}shipAt(e,i){const n=this.shipWas.get(e.id);return n&&Math.hypot(n.x-e.x,n.y-e.y)<2?{x:ue(n.x,e.x,i)+.5,y:ue(n.y,e.y,i)+.5}:{x:e.x+.5,y:e.y+.5}}drawMarks(e){var S,A,w,v,b,L;const i=this.world,n=this.under,r=this.over,a=this.per(),o=Math.sin(e/180),l=i.s.w,c=(T,C,D,I,O,V)=>{n.disc(T,C,D,16777215,.15);for(const G of I)n.square(G%l,Math.floor(G/l),1,1,.08,13959002,.4);const Y=parseInt(bo(O).slice(1),16);for(const[G,J,X]of[[7,0,.3],[4.5,16777215,1],[2,Y,1]])r.ring(T,C,D,G*a*1.3,J,X,96);for(const G of V)r.square(G.x,G.y,2,2,.04,6942842,.3),r.frame(G.x,G.y,2,2,.02,.06,6942842,1)};for(const T of this.standList){const C=i.building(T.id);C&&C.owner>ae&&n.frame(T.x,T.y,T.size,T.size,.02,.07,this.ownerColor(C.owner),.9)}if(this.isRoadMode())for(const T of i.s.buildings)T.type==="road"&&i.isSeen(T.x,T.y)&&n.square(T.x,T.y,1,1,.04,16777215,.3);if(this.isRoadMode())for(const T of this.standList){const C=i.building(T.id);if(!C)continue;const D=C.owner===ae?parseInt(bo(T.type).slice(1),16):this.ownerColor(C.owner);n.square(T.x,T.y,T.size,T.size,.05,D,.35),n.frame(T.x,T.y,T.size,T.size,.05,.05,16777215,.95)}const h=((S=this.sel)==null?void 0:S.kind)==="building"?i.building(this.sel.id):void 0;if(h){const T=be[h.type],C=i.def(h).serviceRadius??i.def(h).radius;if(n.frame(h.x,h.y,T.w,T.h,-.06,.09,16777215,1),T.kind==="producer"&&h.owner===ae&&!h.work){const D=h.buffer/(T.maxBuffer??6);this.show.bar(h.x+T.w/2,h.y+T.h/2,-T.w*16-4,32,D,D>=1?16740419:16777215)}if(C&&h.owner===ae){const D=i.centre(h);c(D.x,D.y,C,i.fieldsOf(h.id),h.type,i.homesInReach(h.type,h.x,h.y,h.level))}}if(this.cover&&!h){const T=this.cover;if(T!=="all")for(const C of i.s.buildings){const D=i.def(C);if(C.owner!==ae||!D.serviceRadius||!(T==="market"?D.kind==="storage":C.type===T))continue;const I=i.centre(C);n.disc(I.x,I.y,D.serviceRadius,16777215,.09),r.ring(I.x,I.y,D.serviceRadius,5*a,0,.3,96),r.ring(I.x,I.y,D.serviceRadius,2.5*a,16777215,.95,96)}for(const[C,D]of this.cover3){const I=i.building(C);I&&(r.square(I.x,I.y,2,2,.05,Eo[D],.42),r.frame(I.x,I.y,2,2,.02,.07,Eo[D],1))}}const p=((A=this.sel)==null?void 0:A.kind)==="ship"?i.ship(this.sel.id):void 0,u=ke(this.acc/100,0,1);for(const T of i.s.ships)if(T===p||T.owner!==ae&&i.isSeen(Math.round(T.x),Math.round(T.y))){const C=this.shipAt(T,u);n.ring(C.x,C.y,.95,.07,T===p?16777215:this.ownerColor(T.owner),.9,40)}if(p!=null&&p.path.length){let T=this.shipAt(p,u);for(const C of p.path){const D={x:C%l+.5,y:Math.floor(C/l)+.5};n.line(T.x,T.y,D.x,D.y,.06,16777215,.6),T=D}n.ring(T.x,T.y,.4*(1+.15*o),.08,16777215,.95,32)}const d=(p==null?void 0:p.settle)??(((w=this.pend)==null?void 0:w.kind)==="settle"?{x:Math.floor(this.pend.x),y:Math.floor(this.pend.y)}:null);d&&(r.square(d.x,d.y,2,2,0,16766287,.35+.12*o),r.frame(d.x,d.y,2,2,0,.08,16777215,.95),this.show.flag(d.x+1,d.y+1,this.ownerColor(ae)));const m=this.roadDrag??(((v=this.pend)==null?void 0:v.kind)==="road"?this.pend:null);if(m){const T=i.roadRoute(m.from,m.to);if(T)for(const C of T.tiles){const D=((b=i.buildingAt(C.x,C.y))==null?void 0:b.type)==="road";r.square(C.x,C.y,1,1,.1,D?16777215:6732650,D?.3:.75)}else r.square(m.to.x,m.to.y,1,1,0,15684432,.6);r.ring(m.from.x+.5,m.from.y+.5,.3,.07,16777215,.95,24)}const x=this.modeV,f=x.kind==="move"?i.building(x.id):void 0,g=((L=this.pend)==null?void 0:L.kind)==="building"?this.pend:null;x.kind==="move"&&!f&&this.setMode({kind:"select"});let _=null;const E=(T,C,D,I)=>{const O=f?i.def(f):be[T],V=(f?i.canMove(f.id,C,D):i.canPlace(T,C,D)).ok,Y=O.serviceRadius??O.radius;if(r.square(C,D,O.w,O.h,0,V?6732650:15684432,g?.34+.1*o:.36),r.frame(C,D,O.w,O.h,0,.06,16777215,.9),this.turnable(T,f)){const J=(I%4+4)%4,X=J===0?[C,D+O.h,C+O.w,D+O.h]:J===1?[C+O.w,D,C+O.w,D+O.h]:J===2?[C,D,C+O.w,D]:[C,D,C,D+O.h];r.line(X[0],X[1],X[2],X[3],.16,16769658,1)}if(Y&&c(C+O.w/2,D+O.h/2,Y,i.freeResourceTiles(T,C,D,f),T,i.homesInReach(T,C,D,f==null?void 0:f.level)),T==="road")return;const G={x:C,y:D,size:O.w};_={id:0,type:T,variant:T==="house"?(f==null?void 0:f.tier)??0:T==="landmark"?(f==null?void 0:f.stage)??5:(f==null?void 0:f.level)??1,...G,height:i.inBounds(C,D)?this.land.level(G):.3,turn:I,part:1,fade:.8,tint:V?16777215:16752020,cloth:this.ownerColor(ae)}};if(f){const T=be[f.type];r.frame(f.x,f.y,T.w,T.h,0,.07,16777215,.9)}if(g)E(g.type,g.x,g.y,g.turn);else if(this.hover&&!this.touch&&!m&&(f||x.kind==="build")){const T=f?f.type:x.type,C=i.anchorFor(T,this.hover.x,this.hover.y);E(T,C.x,C.y,f?f.facing??0:T==="road"?0:this.turned??this.facing(T,C.x,C.y))}else if(x.kind==="demolish"&&this.hoverAt&&!this.touch){const T=this.buildingAt(this.hoverAt.x,this.hoverAt.y)??(this.hover?i.buildingAt(Math.floor(this.hover.x),Math.floor(this.hover.y)):void 0);if(T&&T.owner===ae){const C=be[T.type];r.square(T.x,T.y,C.w,C.h,0,15684432,.5)}}this.buildings.preview(_),n.end(),r.end()}nameAt(e){return this.names.at(e)}stale(){this.signsAt=0}goodArt(e){if(!To(this.world.s.themeId,e))return null;const i=_o.indexOf(e),n=document.createElement("canvas");return n.width=n.height=96,n.getContext("2d").drawImage(this.goodsCanvas,i%4*96,Math.floor(i/4)*96,96,96,0,0,96,96),n}makeSigns(){const e=this.world,i=this.theme,n=[];if(this.cover3.clear(),this.photoHour!==null){this.signList=[];return}if(this.cover)for(const o of e.playerBuildings())o.type==="house"&&this.cover3.set(o.id,Wh(e,o,this.cover));for(const o of this.standList){const l=e.building(o.id);if(!l||l.owner!==ae)continue;const c=be[l.type],h={id:l.id,x:o.x+o.size/2,y:o.y+o.size/2,h:o.height+this.buildings.roof(o),dx:0,dy:0,size:1,alpha:1},p=this.showSigns&&l.type!=="house"&&c.kind!=="decor";if(p){const m=So(l.type),x="good"in m?i.goods[m.good].icon:m.icon,f=l.level;n.push({...h,key:`sign:${l.type}:${f}`,alpha:l.enabled?1:.6,paint:g=>{wo(g,l.type,x,"good"in m?this.goodArt(m.good):null);for(let _=1;_<f;_++)g.fillStyle="#3a2a1c",g.beginPath(),g.arc(52-(_-1)*13,12,6.5,0,7),g.fill(),g.fillStyle="#ffd54f",g.beginPath(),g.arc(52-(_-1)*13,12,4.6,0,7),g.fill()}})}const u=l.fire>0?{icon:"🔥",urgent:!0}:Xh(e,i,l,this.cover,this.cover3.get(l.id));if(u){const m="good"in u?u.good:void 0;n.push({...h,key:`icon:${m??u.icon}:${u.urgent}`,dx:p?1:0,dy:u.urgent?2:1,paint:x=>qh(x,u.icon,u.urgent,m?this.goodArt(m):null)})}const d=l.work?1-l.work.left/l.work.total:l.type==="shipyard"&&l.job?l.progress:null;if(d!==null){const m=Math.round(ke(d,0,1)*12);n.push({...h,h:o.height,key:`bar:${m}:${l.work?1:0}`,dy:0,paint:x=>{x.fillStyle="rgba(0,0,0,0.55)",x.fillRect(6,58,52,12),x.fillStyle=l.work?"#ffca28":"#80deea",x.fillRect(8,60,48*m/12,8)}})}}const r=Math.sin(this.eye.yaw),a=Math.cos(this.eye.yaw);this.signList=n.sort((o,l)=>o.x*r+o.y*a-(l.x*r+l.y*a))}showSignsNow(e,i){if(i||this.photoHour!==null){this.signs.show([],1,1);return}const n=this.zoom()/64,r=ke(.42/n,.3,.8)*n,a=Math.max(.5*n,.42),o=this.eye.dist<45?this.badges.map(l=>({...l,size:l.size*n*1.1})):[];for(const l of this.signList){if(!this.onScreen(l.x,l.y,3))continue;const c=l.key[0];if(c==="s")o.push({...l,size:r});else if(c==="b")o.push({...l,size:Math.max(.5,Math.min(1,n)),dy:-14*n});else{const h=Math.sin(e/400+l.id)*2;o.push(l.dx?{...l,size:r*.8,dx:30*r,dy:34*r+h*.6}:{...l,size:a*(l.dy>1?1:.7),dy:h})}}this.signs.show(o,window.innerWidth,window.innerHeight)}}async function v7(s){await new p7(s).open3d()}export{p7 as Game3D,v7 as start};
