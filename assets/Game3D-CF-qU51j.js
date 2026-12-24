var qc=Object.defineProperty;var Yc=(s,t,e)=>t in s?qc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var N=(s,t,e)=>Yc(s,typeof t!="symbol"?t+"":t,e);import{l as h0,W as Gr,T as d0,a as Wl,s as u0,b as $c,d as Kc,c as f0,e as Zc,S as Jc,f as Qc,g as jc,P as ae,B as we,h as So,M as th,L as eh,i as nh,r as ih,t as sh,G as p0,j as rh,k as ah,m as oh,n as lh,o as ch,R as hh,p as dh,q as m0,u as uh,v as fh}from"./index-D6fN_2xc.js";import{r as ph,G as mh,m as Ji,T as gh,h as _h,e as vh,s as xh,A as Mh,l as Sh,c as yh,g as wh,a as bh,p as Qi,f as g0,b as Eh,F as Th,d as Ah,i as Rh,j as Ch,P as Ph,t as Lh,k as Dh,n as _0,o as Ih,B as v0,q as Hr,u as Uh,v as Nh,W as Fh,H as Oh,w as Bh,x as x0,y as M0,z as S0,C as y0,D as w0,E as kh,I as zh,J as Gh}from"./wildArt-C2VtM3fV.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yo="188",Hh=0,b0=1,Vh=2,ms=1,Wh=2,us=3,fi=0,He=1,Ge=2,zi=0,gs=1,Ca=2,E0=3,T0=4,wo=5,Oi=100,Xh=101,qh=102,Yh=103,$h=104,Kh=200,bo=201,Zh=202,Jh=203,Xl=204,Ur=205,Qh=206,jh=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,ad=214,Pa=0,La=1,Da=2,xs=3,Ia=4,Ua=5,Na=6,Fa=7,Eo=0,od=1,ld=2,Gn=0,ql=1,Yl=2,$l=3,To=4,Kl=5,Zl=6,Jl=7,Ql=300,ei=301,pi=302,or=303,lr=304,xr=1e3,Bn=1001,Oa=1002,me=1003,Vr=1004,A0=1005,Ie=1006,cd=1007,mi=1008,Ye=1009,jl=1010,tc=1011,Ms=1012,Ao=1013,En=1014,en=1015,Tn=1016,Ro=1017,Co=1018,Hi=1020,ec=35902,nc=35899,ic=1021,sc=1022,yn=1023,Wn=1026,Nn=1027,Po=1028,Lo=1029,gi=1030,Do=1031,Io=1033,cr=33776,hr=33777,dr=33778,ur=33779,Ba=35840,ka=35841,za=35842,Ga=35843,Ha=36196,Va=37492,Wa=37496,Xa=37488,qa=37489,Mr=37490,Ya=37491,$a=37808,Ka=37809,Za=37810,Ja=37811,Qa=37812,ja=37813,to=37814,eo=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,lo=36492,co=36494,ho=36495,uo=36283,fo=36284,Sr=36285,po=36286,hd=3200,mo=0,dd=1,Fn="",Re="srgb",yr="srgb-linear",wr="linear",jt="srgb",Wr=7680,ud=519,fd=512,pd=513,md=514,rc=515,gd=516,_d=517,ac=518,oc=519,vd=35044,ti=35048,R0="300 es",mn=2e3,Ss=2001;function xd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Md(){const s=br("canvas");return s.style.display="block",s}const C0={};function P0(...s){const t="THREE."+s.shift();console.log(t,...s)}function lc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=lc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Kt(...s){s=lc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function kn(...s){const t=s.join(" ");t in C0||(C0[t]=!0,Ut(...s))}function Sd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const yd={[Pa]:Pa,[Da]:Na,[Ia]:Ia,[xs]:Ua,[La]:La,[Na]:Da,[Fa]:Fa,[Ua]:xs};class vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let L0=1234567;const _s=Math.PI/180,ys=180/Math.PI;function Xi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ht(s,t,e){return Math.max(t,Math.min(e,s))}function Uo(s,t){return(s%t+t)%t}function wd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function bd(s,t,e){return s!==t?(e-s)/(t-s):0}function vs(s,t,e){return(1-e)*s+e*t}function Ed(s,t,e,n){return vs(s,t,1-Math.exp(-e*n))}function Td(s,t=1){return t-Math.abs(Uo(s,t*2)-t)}function Ad(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Rd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Cd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Pd(s,t){return s+Math.random()*(t-s)}function Ld(s){return s*(.5-Math.random())}function Dd(s){s!==void 0&&(L0=s);let t=L0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(s){return s*_s}function Ud(s){return s*ys}function Nd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fd(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Er(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Od(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function No(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=No(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function hc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=No(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Bd={DEG2RAD:_s,RAD2DEG:ys,generateUUID:Xi,clamp:Ht,euclideanModulo:Uo,mapLinear:wd,inverseLerp:bd,lerp:vs,damp:Ed,pingpong:Td,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Id,radToDeg:Ud,isPowerOfTwo:Nd,ceilPowerOfTwo:Fd,floorPowerOfTwo:Er,setQuaternionFromProperEuler:Od,normalize:hc,denormalize:cc},Ko=class Ko{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ko.prototype.isVector2=!0;let Dt=Ko;class xi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*x;p<0&&(u=-u,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const _=Math.acos(p),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+m*o,f=f*g+x*o;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zo=class Zo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(D0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(D0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xr.copy(this).projectOnVector(t),this.sub(Xr)}reflect(t){return this.sub(Xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ht(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zo.prototype.isVector3=!0;let B=Zo;const Xr=new B,D0=new xi,Jo=class Jo{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=i[0],p=i[3],g=i[6],_=i[1],E=i[4],y=i[7],A=i[2],w=i[5],v=i[8];return r[0]=a*x+o*_+l*A,r[3]=a*p+o*E+l*w,r[6]=a*g+o*y+l*v,r[1]=c*x+h*_+f*A,r[4]=c*p+h*E+f*w,r[7]=c*g+h*y+f*v,r[2]=u*x+d*_+m*A,r[5]=u*p+d*E+m*w,r[8]=u*g+d*y+m*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qr.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qr.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jo.prototype.isMatrix3=!0;let It=Jo;const qr=new It,I0=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){const s={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yr]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:I0,fromXYZ:U0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:I0,fromXYZ:U0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}const qt=kd();function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Mi;class zd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=br("canvas")),Mi.width=t.width,Mi.height=t.height;const i=Mi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=br("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gd=0;class Fo{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Yr(i[a].image)):r.push(Yr(i[a]))}else r=Yr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let Hd=0;const $r=new B;class be extends vi{constructor(t=be.DEFAULT_IMAGE,e=be.DEFAULT_MAPPING,n=Bn,i=Bn,r=Ie,a=mi,o=yn,l=Ye,c=be.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Xi(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($r).x}get height(){return this.source.getSize($r).y}get depth(){return this.source.getSize($r).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=Ql;be.DEFAULT_ANISOTROPY=1;const Qo=class Qo{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Ht(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,y=(d+1)/2,A=(g+1)/2,w=(h+u)/4,v=(f+x)/4,b=(m+p)/4;return E>y&&E>A?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=w/n,r=v/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=b/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=v/r,i=b/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ht(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qo.prototype.isVector4=!0;let oe=Qo;class Vd extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Vd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oo extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=me,this.minFilter=me,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wd extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=me,this.minFilter=me,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ir=class Ir{constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,m,x,p)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ir().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){const u=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,qd)}lookAt(t,e,n){const i=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Yn.crossVectors(n,Xe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Yn.crossVectors(n,Xe)),Yn.normalize(),Cs.crossVectors(Xe,Yn),i[0]=Yn.x,i[4]=Cs.x,i[8]=Xe.x,i[1]=Yn.y,i[5]=Cs.y,i[9]=Xe.y,i[2]=Yn.z,i[6]=Cs.z,i[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],E=n[7],y=n[11],A=n[15],w=i[0],v=i[4],b=i[8],L=i[12],T=i[1],C=i[5],D=i[9],I=i[13],O=i[2],V=i[6],Y=i[10],G=i[14],J=i[3],X=i[7],j=i[11],ft=i[15];return r[0]=a*w+o*T+l*O+c*J,r[4]=a*v+o*C+l*V+c*X,r[8]=a*b+o*D+l*Y+c*j,r[12]=a*L+o*I+l*G+c*ft,r[1]=h*w+f*T+u*O+d*J,r[5]=h*v+f*C+u*V+d*X,r[9]=h*b+f*D+u*Y+d*j,r[13]=h*L+f*I+u*G+d*ft,r[2]=m*w+x*T+p*O+g*J,r[6]=m*v+x*C+p*V+g*X,r[10]=m*b+x*D+p*Y+g*j,r[14]=m*L+x*I+p*G+g*ft,r[3]=_*w+E*T+y*O+A*J,r[7]=_*v+E*C+y*V+A*X,r[11]=_*b+E*D+y*Y+A*j,r[15]=_*L+E*I+y*G+A*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*d-c*u,E=o*d-c*f,y=o*u-l*f,A=a*d-c*h,w=a*u-l*h,v=a*f-o*h;return e*(x*_-p*E+g*y)-n*(m*_-p*A+g*w)+i*(m*E-x*A+g*v)-r*(m*y-x*w+p*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,E=e*l-i*a,y=e*c-r*a,A=n*l-i*o,w=n*c-r*o,v=i*c-r*l,b=h*x-f*m,L=h*p-u*m,T=h*g-d*m,C=f*p-u*x,D=f*g-d*x,I=u*g-d*p,O=_*I-E*D+y*C+A*T-w*L+v*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/O;return t[0]=(o*I-l*D+c*C)*V,t[1]=(i*D-n*I-r*C)*V,t[2]=(x*v-p*w+g*A)*V,t[3]=(u*w-f*v-d*A)*V,t[4]=(l*T-a*I-c*L)*V,t[5]=(e*I-i*T+r*L)*V,t[6]=(p*y-m*v-g*E)*V,t[7]=(h*v-u*y+d*E)*V,t[8]=(a*D-o*T+c*b)*V,t[9]=(n*T-e*D-r*b)*V,t[10]=(m*w-x*y+g*_)*V,t[11]=(f*y-h*w-d*_)*V,t[12]=(o*L-a*C-l*b)*V,t[13]=(e*C-n*L+i*b)*V,t[14]=(x*E-m*A-p*_)*V,t[15]=(h*A-f*E+u*_)*V,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,x=a*h,p=a*f,g=o*f,_=l*c,E=l*h,y=l*f,A=n.x,w=n.y,v=n.z;return i[0]=(1-(x+g))*A,i[1]=(d+y)*A,i[2]=(m-E)*A,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(u+g))*w,i[6]=(p+_)*w,i[7]=0,i[8]=(m+E)*v,i[9]=(p-_)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Si.set(i[0],i[1],i[2]).length();const o=Si.set(i[4],i[5],i[6]).length(),l=Si.set(i[8],i[9],i[10]).length();r<0&&(a=-a),cn.copy(this);const c=1/a,h=1/o,f=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=mn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===mn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ss)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i);let m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===mn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ss)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ir.prototype.isMatrix4=!0;let Zt=Ir;const Si=new B,cn=new Zt,Xd=new B(0,0,0),qd=new B(1,1,1),Yn=new B,Cs=new B,Xe=new B,N0=new Zt,F0=new xi;class Xn{constructor(t=0,e=0,n=0,i=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return N0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return F0.setFromEuler(this),this.setFromQuaternion(F0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Bo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yd=0;const O0=new B,yi=new xi,Rn=new Zt,Ps=new B,ji=new B,$d=new B,Kd=new xi,B0=new B(1,0,0),k0=new B(0,1,0),z0=new B(0,0,1),G0={type:"added"},Zd={type:"removed"},wi={type:"childadded",child:null},Kr={type:"childremoved",child:null};let Zr=!0,Jr=!0;class Ve extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new B,e=new Xn,n=new xi,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new It}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Zr,this.matrixWorldAutoUpdate=Jr,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(B0,t)}rotateY(t){return this.rotateOnAxis(k0,t)}rotateZ(t){return this.rotateOnAxis(z0,t)}translateOnAxis(t,e){return O0.copy(t).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(B0,t)}translateY(t){return this.translateOnAxis(k0,t)}translateZ(t){return this.translateOnAxis(z0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ps.copy(t):Ps.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ji,Ps,this.up):Rn.lookAt(Ps,ji,this.up),this.quaternion.setFromRotationMatrix(Rn),i&&(Rn.extractRotation(i.matrixWorld),yi.setFromRotationMatrix(Rn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(G0),wi.child=t,this.dispatchEvent(wi),wi.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),Kr.child=t,this.dispatchEvent(Kr),Kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(G0),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zr}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zr=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jr=t}}Ve.DEFAULT_UP=new B(0,1,0);class sn extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ai={h:0,s:0,l:0};function jr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Uo(t,1),e=Ht(e,0,1),n=Ht(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jr(a,r,t+1/3),this.g=jr(a,r,t),this.b=jr(a,r,t-1/3)}return qt.colorSpaceToWorking(this,i),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=dc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return qt.workingToColorSpace(Oe.copy(this),t),Math.round(Ht(Oe.r*255,0,255))*65536+Math.round(Ht(Oe.g*255,0,255))*256+Math.round(Ht(Oe.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,r=Oe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Re){qt.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(ai),hn.s===0&&(hn.h=ai.h),ai.s===0&&(ai.h=hn.h);const n=vs(hn.h,ai.h,e),i=vs(hn.s,ai.s,e),r=vs(hn.l,ai.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Ot;Ot.NAMES=dc;class Qd extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const dn=new B,Cn=new B,ta=new B,Pn=new B,bi=new B,Ei=new B,H0=new B,ea=new B,na=new B,ia=new B,sa=new oe,ra=new oe,aa=new oe;class jn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),Cn.subVectors(n,e),ta.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(Cn),l=dn.dot(ta),c=Cn.dot(Cn),h=Cn.dot(ta),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return sa.setScalar(0),ra.setScalar(0),aa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(sa,r.x),a.addScaledVector(ra,r.y),a.addScaledVector(aa,r.z),a}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Cn.subVectors(t,e),dn.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),dn.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;bi.subVectors(i,n),Ei.subVectors(r,n),ea.subVectors(t,n);const l=bi.dot(ea),c=Ei.dot(ea);if(l<=0&&c<=0)return e.copy(n);na.subVectors(t,i);const h=bi.dot(na),f=Ei.dot(na);if(h>=0&&f<=h)return e.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(bi,a);ia.subVectors(t,r);const d=bi.dot(ia),m=Ei.dot(ia);if(m>=0&&d<=m)return e.copy(r);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ei,o);const p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return H0.subVectors(r,i),o=(f-h)/(f-h+(d-m)),e.copy(i).addScaledVector(H0,o);const g=1/(p+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(bi,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ni{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ts),Ds.subVectors(this.max,ts),Ti.subVectors(t.a,ts),Ai.subVectors(t.b,ts),Ri.subVectors(t.c,ts),!oa(jd,Ti,Ai,Ri,Ds)))return!1;$n.subVectors(Ai,Ti),Kn.subVectors(Ri,Ai),oi.subVectors(Ti,Ri);let e=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-oi.z,oi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,oi.z,0,-oi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-oi.y,oi.x,0];return oa(e,Ti,Ai,Ri,Ds)?(Is.crossVectors($n,Kn),e=[Is.x,Is.y,Is.z],oa(e,Ti,Ai,Ri,Ds)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new B,new B,new B,new B,new B,new B,new B,new B],un=new B,Ls=new ni,Ti=new B,Ai=new B,Ri=new B,$n=new B,Kn=new B,oi=new B,ts=new B,Ds=new B,Is=new B,li=new B,jd=[1,0,0,0,1,0,0,0,1];function oa(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){li.fromArray(s,r);const o=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const xe=new B,Us=new Dt;let tu=0;class Me extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=t!==void 0?No(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hc(t,this.array)}}class uc extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fc extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}}const eu=new ni,es=new B,la=new B;class bs{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):eu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(es,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(la)),this.expandByPoint(es.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let nu=0;const Qe=new Zt,ca=new Ve,Ci=new B,qe=new ni,ns=new ni,_n=new B,Ns=new B,Fs=new B;class ge extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?fc:uc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ns.addVectors(this.boundingBox.min,qe.min),Fs.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ns),this.boundingBox.expandByPoint(Fs)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Ns.addVectors(qe.min,ns.min),Fs.addVectors(qe.max,ns.max),qe.expandByPoint(Ns),qe.expandByPoint(Fs)):(qe.expandByPoint(ns.min),qe.expandByPoint(ns.max))}qe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_n.fromBufferAttribute(o,c),l&&(Ci.fromBufferAttribute(t,c),_n.add(Ci)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new B,l[L]=new B;const h=new B,f=new B,u=new B,d=new Dt,m=new Dt,x=new Dt,p=new B,g=new B;function _(L,T,C){c[L]=c[T]=c[C]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),f.sub(h),u.sub(h),m.sub(d),x.sub(d);const D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(D),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(D),o[L].add(p),o[T].add(p),o[C].add(p),l[L].add(g),l[T].add(g),l[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,T=E.length;L<T;++L){const C=E[L],D=C.start,I=C.count;for(let O=D,V=Math.min(t.count,D+I);O<V;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new B,A=new B,w=new B,v=new B;function b(L){w.fromBufferAttribute(i,L),v.copy(w);const T=o[L];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),A.crossVectors(v,T);const D=A.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,T=n.count;L<T;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new Me(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ha=new B,iu=new B,su=new It;class Jn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ha.subVectors(n,e).cross(iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(ha),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||su.getNormalMatrix(t),i=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ru=0;class Es extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=gs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=Ur,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Dn=new B,da=new B,Os=new B,Bs=new B;class pc{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){da.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Bs.copy(this.origin).sub(da);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=Bs.dot(this.direction),l=-Bs.dot(Os),c=Bs.lengthSq(),h=Math.abs(1-a*a);let f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){const x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(da).addScaledVector(Os,u),d}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,E=n.z-a.z,y=Math.abs(l),A=Math.abs(c),w=Math.abs(h);let v,b,L,T,C,D,I,O,V,Y,G,J;if(y>=A&&y>=w?(L=l,D=f,V=m,J=g,l>=0?(v=c,b=h,T=u,C=d,I=x,O=p,Y=_,G=E):(v=h,b=c,T=d,C=u,I=p,O=x,Y=E,G=_)):A>=w?(L=c,D=u,V=x,J=_,c>=0?(v=h,b=l,T=d,C=f,I=p,O=m,Y=E,G=g):(v=l,b=h,T=f,C=d,I=m,O=p,Y=g,G=E)):(L=h,D=d,V=p,J=E,h>=0?(v=l,b=c,T=f,C=u,I=m,O=x,Y=g,G=_):(v=c,b=l,T=u,C=f,I=x,O=m,Y=_,G=g)),L===0)return null;const X=v/L,j=b/L,ft=1/L,vt=T-X*D,Vt=C-j*D,Z=I-X*V,mt=O-j*V,Mt=Y-X*J,Tt=G-j*J,gt=Mt*mt-Tt*Z,Ft=vt*Tt-Vt*Mt,_e=Z*Vt-mt*vt;if(i){if(gt<0||Ft<0||_e<0)return null}else if((gt<0||Ft<0||_e<0)&&(gt>0||Ft>0||_e>0))return null;const At=gt+Ft+_e;if(At===0)return null;const Qt=ft*(gt*D+Ft*V+_e*J);return(At>0?Qt<0:Qt>0)?null:this.at(Qt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ko extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const V0=new Zt,ci=new pc,ks=new bs,W0=new B,zs=new B,Gs=new B,Hs=new B,X0=new B,q0=new B,Y0=new B,Vs=new Dt,Ws=new Dt,Xs=new Dt,ua=new oe,qs=new oe,$0=new B,Ys=new B;class Pe extends Ve{constructor(t=new ge,e=new ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){qs.setScalar(0);for(let c=0,h=a.length;c<h;c++){const f=l[c];f!==0&&(ua.fromBufferAttribute(a[c],e),o?qs.addScaledVector(ua,f):qs.addScaledVector(ua.sub(n),f))}n.add(qs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),ci.copy(t.ray).recast(t.near),!(ks.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ks,W0)===null||ci.origin.distanceToSquared(W0)>(t.far-t.near)**2))&&(V0.copy(r).invert(),ci.copy(t.ray).applyMatrix4(V0),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,A=E;y<A;y+=3){const w=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);i=$s(this,g,t,n,c,h,f,w,v,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const _=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);i=$s(this,a,t,n,c,h,f,_,E,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const p=u[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,A=E;y<A;y+=3){const w=y,v=y+1,b=y+2;i=$s(this,g,t,n,c,h,f,w,v,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){const _=p,E=p+1,y=p+2;i=$s(this,a,t,n,c,h,f,_,E,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function au(s,t,e,n,i,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===fi,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ys);return c<e.near||c>e.far?null:{distance:c,point:Ys.clone(),object:s}}function $s(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,zs),s.getVertexAttribute("position",l,Gs),s.getVertexAttribute("position",c,Hs);const h=au(s,t,e,n,zs,Gs,Hs,$0);if(h){const f=new B;jn.getBarycoord($0,zs,Gs,Hs,f),i&&(s.getVertexAttribute("uv",o,Vs),s.getVertexAttribute("uv",l,Ws),s.getVertexAttribute("uv",c,Xs),h.uv=new Dt().addScaledVector(Vs,f.x).addScaledVector(Ws,f.y).addScaledVector(Xs,f.z)),r&&(s.getVertexAttribute("uv1",o,Vs),s.getVertexAttribute("uv1",l,Ws),s.getVertexAttribute("uv1",c,Xs),h.uv1=new Dt().addScaledVector(Vs,f.x).addScaledVector(Ws,f.y).addScaledVector(Xs,f.z)),a&&(s.getVertexAttribute("normal",o,X0),s.getVertexAttribute("normal",l,q0),s.getVertexAttribute("normal",c,Y0),h.normal=new B().addScaledVector(X0,f.x).addScaledVector(q0,f.y).addScaledVector(Y0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new B,materialIndex:0};jn.getNormal(zs,Gs,Hs,u.normal),h.face=u,h.barycoord=f}return h}class Nr extends be{constructor(t=null,e=1,n=1,i,r,a,o,l,c=me,h=me,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn extends Me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Pi=new Zt,K0=new Zt,Ks=[],Z0=new ni,ou=new Zt,is=new Pe,ss=new bs;class Tr extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ou)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),Z0.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Z0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),ss.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Pi),K0.multiplyMatrices(n,Pi),is.matrixWorld=K0,is.raycast(t,Ks);for(let a=0,o=Ks.length;a<o;a++){const l=Ks[a];l.instanceId=r,l.object=this,e.push(l)}Ks.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(i*this.count),i,this.count,Po,en));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const hi=new bs,lu=new Dt(.5,.5),Zs=new B;class ws{constructor(t=new Jn,e=new Jn,n=new Jn,i=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],E=r[13],y=r[14],A=r[15];if(i[0].setComponents(c-a,d-h,g-m,A-_).normalize(),i[1].setComponents(c+a,d+h,g+m,A+_).normalize(),i[2].setComponents(c+o,d+f,g+x,A+E).normalize(),i[3].setComponents(c-o,d-f,g-x,A-E).normalize(),n)i[4].setComponents(l,u,p,y).normalize(),i[5].setComponents(c-l,d-u,g-p,A-y).normalize();else if(i[4].setComponents(c-l,d-u,g-p,A-y).normalize(),e===mn)i[5].setComponents(c+l,d+u,g+p,A+y).normalize();else if(e===Ss)i[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);const e=lu.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Zs.x=i.normal.x>0?t.max.x:t.min.x,Zs.y=i.normal.y>0?t.max.y:t.min.y,Zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J0=new Zt;class zo{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];J0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ws),n[i].setFromProjectionMatrix(J0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ws),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new zo().copy(this)}}class mc extends be{constructor(t=[],e=ei,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qi extends be{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends be{constructor(t,e,n=En,i,r,a,o=me,l=me,c,h=Wn,f=1){if(h!==Wn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class gc extends Vi{constructor(t,e=En,n=ei,i,r,a=me,o=me,l,c=Wn){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class _c extends be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yi extends ge{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function m(x,p,g,_,E,y,A,w,v,b,L){const T=y/v,C=A/b,D=y/2,I=A/2,O=w/2,V=v+1,Y=b+1;let G=0,J=0;const X=new B;for(let j=0;j<Y;j++){const ft=j*C-I;for(let vt=0;vt<V;vt++){const Vt=vt*T-D;X[x]=Vt*_,X[p]=ft*E,X[g]=O,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(vt/v),f.push(1-j/b),G+=1}}for(let j=0;j<b;j++)for(let ft=0;ft<v;ft++){const vt=u+ft+V*j,Vt=u+ft+V*(j+1),Z=u+(ft+1)+V*(j+1),mt=u+(ft+1)+V*j;l.push(vt,Vt,mt),l.push(Vt,Z,mt),J+=6}o.addGroup(d,J,L),d+=J,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Go extends ge{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],u=[],d=[];let m=0;const x=[],p=n/2;let g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function _(){const y=new B,A=new B;let w=0;const v=(e-t)/n;for(let b=0;b<=r;b++){const L=[],T=b/r,C=T*(e-t)+t;for(let D=0;D<=i;D++){const I=D/i,O=I*l+o,V=Math.sin(O),Y=Math.cos(O);A.x=C*V,A.y=-T*n+p,A.z=C*Y,f.push(A.x,A.y,A.z),y.set(V,v,Y).normalize(),u.push(y.x,y.y,y.z),d.push(I,1-T),L.push(m++)}x.push(L)}for(let b=0;b<i;b++)for(let L=0;L<r;L++){const T=x[L][b],C=x[L+1][b],D=x[L+1][b+1],I=x[L][b+1];(t>0||L!==0)&&(h.push(T,C,I),w+=3),(e>0||L!==r-1)&&(h.push(C,D,I),w+=3)}c.addGroup(g,w,0),g+=w}function E(y){const A=m,w=new Dt,v=new B;let b=0;const L=y===!0?t:e,T=y===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,p*T,0),u.push(0,T,0),d.push(.5,.5),m++;const C=m;for(let D=0;D<=i;D++){const O=D/i*l+o,V=Math.cos(O),Y=Math.sin(O);v.x=L*Y,v.y=p*T,v.z=L*V,f.push(v.x,v.y,v.z),u.push(0,T,0),w.x=V*.5+.5,w.y=Y*.5*T+.5,d.push(w.x,w.y),m++}for(let D=0;D<i;D++){const I=A+D,O=C+D;y===!0?h.push(O,O+1,I):h.push(O+1,O,I),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ho extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new B,y=new B,A=new B;for(let w=0;w<e.length;w+=3)d(e[w+0],E),d(e[w+1],y),d(e[w+2],A),l(E,y,A,_)}function l(_,E,y,A){const w=A+1,v=[];for(let b=0;b<=w;b++){v[b]=[];const L=_.clone().lerp(y,b/w),T=E.clone().lerp(y,b/w),C=w-b;for(let D=0;D<=C;D++)D===0&&b===w?v[b][D]=L:v[b][D]=L.clone().lerp(T,D/C)}for(let b=0;b<w;b++)for(let L=0;L<2*(w-b)-1;L++){const T=Math.floor(L/2);L%2===0?(u(v[b][T+1]),u(v[b+1][T]),u(v[b][T])):(u(v[b][T+1]),u(v[b+1][T+1]),u(v[b+1][T]))}}function c(_){const E=new B;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(_),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){const _=new B;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const y=p(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(y,1-A)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){const E=a[_+0],y=a[_+2],A=a[_+4],w=Math.max(E,y,A),v=Math.min(E,y,A);w>.9&&v<.1&&(E<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,E){const y=_*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function m(){const _=new B,E=new B,y=new B,A=new B,w=new Dt,v=new Dt,b=new Dt;for(let L=0,T=0;L<r.length;L+=9,T+=6){_.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),w.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),A.copy(_).add(E).add(y).divideScalar(3);const C=p(A);x(w,T+0,_,C),x(v,T+2,E,C),x(b,T+4,y,C)}}function x(_,E,y,A){A<0&&_.x===1&&(a[E]=_.x-1),y.x===0&&y.z===0&&(a[E]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.vertices,t.indices,t.radius,t.detail)}}class Vo extends Ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vo(t.radius,t.detail)}}class Wo extends ge{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ht(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,f=new B,u=new Dt,d=new B,m=new B,x=new B;let p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){const E=n+_*h*i,y=Math.sin(E),A=Math.cos(E);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*y,f.y=t[w].y,f.z=t[w].x*A,a.push(f.x,f.y,f.z),u.x=_/e,u.y=w/(t.length-1),o.push(u.x,u.y);const v=l[3*w+0]*y,b=l[3*w+1],L=l[3*w+0]*A;c.push(v,b,L)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){const y=E+_*t.length,A=y,w=y+t.length,v=y+t.length+1,b=y+1;r.push(A,w,b),r.push(v,b,w)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.points,t.segments,t.phiStart,t.phiLength)}}class An extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const _=g*u-a;for(let E=0;E<c;E++){const y=E*f-r;m.push(y,-_,0),x.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const E=_+c*g,y=_+c*(g+1),A=_+1+c*(g+1),w=_+1+c*g;d.push(E,y,w),d.push(y,A,w)}this.setIndex(d),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.width,t.height,t.widthSegments,t.heightSegments)}}function Wi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Q0(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Q0(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ze(s){const t={};for(let e=0;e<s.length;e++){const n=Wi(s[e]);for(const i in n)t[i]=n[i]}return t}function Q0(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function cu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const hu={clone:Wi,merge:ze};var du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new It().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class fu extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fr extends Es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xo extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pu extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xc extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class mu extends xc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const fa=new Zt,j0=new B,tl=new B;class gu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;j0.setFromMatrixPosition(t.matrixWorld),e.position.copy(j0),tl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fa,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Js=new B,Qs=new xi,vn=new B;class Mc extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Js,Qs,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Qs,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Js,Qs,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Js,Qs,vn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const Zn=new B,el=new Dt,nl=new Dt;class fn extends Mc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,el,nl),e.subVectors(nl,el)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_s*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Sc extends Mc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _u extends gu{constructor(){super(new Sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vu extends xc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class _i extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Li=-90,Di=1;class qo extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fn(Li,Di,t,e);i.layers=this.layers,this.add(i);const r=new fn(Li,Di,t,e);r.layers=this.layers,this.add(r);const a=new fn(Li,Di,t,e);a.layers=this.layers,this.add(a);const o=new fn(Li,Di,t,e);o.layers=this.layers,this.add(o);const l=new fn(Li,Di,t,e);l.layers=this.layers,this.add(l);const c=new fn(Li,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class xu extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const il=new Zt;class Mu{constructor(t,e,n=0,i=1/0){this.ray=new pc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(il),this}intersectObject(t,e=!0,n=[]){return go(t,this,n,e),n.sort(sl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)go(t[i],this,n,e);return n.sort(sl),n}}function sl(s,t){return s.distance-t.distance}function go(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)go(r[a],t,e,!0)}}function rl(s,t,e,n){const i=Su(n);switch(e){case ic:return s*t;case Po:return s*t/i.components*i.byteLength;case Lo:return s*t/i.components*i.byteLength;case gi:return s*t*2/i.components*i.byteLength;case Do:return s*t*2/i.components*i.byteLength;case sc:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case Io:return s*t*4/i.components*i.byteLength;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case dr:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ga:return Math.max(s,16)*Math.max(t,8)/4;case Ba:case za:return Math.max(s,8)*Math.max(t,8)/2;case Ha:case Va:case Xa:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Mr:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case no:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case io:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ao:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case lo:case co:case ho:return Math.ceil(s/4)*Math.ceil(t/4)*16;case uo:case fo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sr:case po:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Su(s){switch(s){case Ye:case jl:return{byteLength:1,components:1};case Ms:case tc:case Tn:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case En:case Ao:case en:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yo}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yc(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function yu(s){const t=new WeakMap;function e(l,c){const h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let m=1;m<u.length;m++){const x=u[d],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){const p=u[m];s.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Au=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cu=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mf=`#ifdef USE_ANISOTROPY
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
#endif`,gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,Sf=`uniform sampler2D dfgLUT;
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
}`,yf=`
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,If=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Of=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform float backgroundBlurriness;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Kp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,Jp=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,t1=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:wu,alphahash_pars_fragment:bu,alphamap_fragment:Eu,alphamap_pars_fragment:Tu,alphatest_fragment:Au,alphatest_pars_fragment:Ru,aomap_fragment:Cu,aomap_pars_fragment:Pu,batching_pars_vertex:Lu,batching_vertex:Du,begin_vertex:Iu,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Fu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:Bu,clipping_planes_pars_fragment:ku,clipping_planes_pars_vertex:zu,clipping_planes_vertex:Gu,color_fragment:Hu,color_pars_fragment:Vu,color_pars_vertex:Wu,color_vertex:Xu,common:qu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:$u,displacementmap_vertex:Ku,emissivemap_fragment:Zu,emissivemap_pars_fragment:Ju,colorspace_fragment:Qu,colorspace_pars_fragment:ju,envmap_fragment:tf,envmap_common_pars_fragment:ef,envmap_pars_fragment:nf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:mf,envmap_vertex:rf,fog_vertex:af,fog_pars_vertex:of,fog_fragment:lf,fog_pars_fragment:cf,gradientmap_pars_fragment:hf,lightmap_pars_fragment:df,lights_lambert_fragment:uf,lights_lambert_pars_fragment:ff,lights_pars_begin:pf,lights_toon_fragment:gf,lights_toon_pars_fragment:_f,lights_phong_fragment:vf,lights_phong_pars_fragment:xf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:yf,lights_fragment_maps:wf,lights_fragment_end:bf,lightprobes_pars_fragment:Ef,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Af,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:Pf,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:If,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Ff,morphcolor_vertex:Of,morphnormal_vertex:Bf,morphtarget_pars_vertex:kf,morphtarget_vertex:zf,normal_fragment_begin:Gf,normal_fragment_maps:Hf,normal_pars_fragment:Vf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:Zf,opaque_fragment:Jf,packing:Qf,premultiplied_alpha_fragment:jf,project_vertex:tp,dithering_fragment:ep,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:ap,shadowmap_vertex:op,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:hp,skinning_vertex:dp,skinnormal_vertex:up,specularmap_fragment:fp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:_p,transmission_pars_fragment:vp,uv_pars_fragment:xp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:yp,background_vert:wp,background_frag:bp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:Ap,cube_frag:Rp,depth_vert:Cp,depth_frag:Pp,distance_vert:Lp,distance_frag:Dp,equirect_vert:Ip,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Fp,meshbasic_vert:Op,meshbasic_frag:Bp,meshlambert_vert:kp,meshlambert_frag:zp,meshmatcap_vert:Gp,meshmatcap_frag:Hp,meshnormal_vert:Vp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:$p,meshtoon_vert:Kp,meshtoon_frag:Zp,points_vert:Jp,points_frag:Qp,shadow_vert:jp,shadow_frag:t1,sprite_vert:e1,sprite_frag:n1};class Yo extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new mc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:zi});r.uniforms.tEquirect.value=e;const a=new Pe(i,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=Ie),new qo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class wc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qo(1,10,null),this._boxMesh=new Pe(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ei||t.mapping===pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=al(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ar(s,t,e){return new Yo(s,{minFilter:mi,generateMipmaps:t,type:Tn,colorSpace:yr,depthBuffer:e})}function $i(s,t,e){return new rn({name:s,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:He,blending:zi,depthTest:!1,depthWrite:!1})}function al(s){return $i(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ol(s){return $i(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const i1=256,ll=256,s1=512;class r1{constructor(t){this._cubeMapGenerator=new wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Er(6/r),16),i1),o=Math.min(2*a,ll),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ar(a,!1,!1),n.texture.minFilter=Ie);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=a1());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===ei||t.mapping===pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Er(i),ll),s1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ar(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function a1(){return $i("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const pt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Sn={basic:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:ze([pt.points,pt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:ze([pt.common,pt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:ze([pt.sprite,pt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:ze([pt.common,pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:ze([pt.lights,pt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Sn.physical={uniforms:ze([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const js={r:0,b:0,g:0},o1=new Zt,bc=new It;bc.set(-1,0,0,0,1,0,0,0,1);function l1(s,t,e,n,i,r){const a=new Ot(0);let o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function x(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){const v=w.mapping;(v===ei||v===pi||v===or||v===lr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(A):w=t.get(w)}return w}function p(A){const w=A.background;let v=d.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(A,v));const b=A.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==b){const L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new r1(s)),v.renderTarget=m.fromTexture(w,b,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function g(A){let w=!1;const v=x(A);v===null?E(a,o):v&&v.isColor&&(E(v,1),w=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(A,w){const v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new Pe(new Yi(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Wi(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(o1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bc),c.material.toneMapped=qt.getTransfer(v.colorSpace)!==jt,(h!==v||f!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Pe(new An(2,2),new rn({name:"BackgroundMaterial",uniforms:Wi(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qt.getTransfer(v.colorSpace)!==jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,w){A.getRGB(js,vc(s)),e.buffers.color.setClear(js.r,js.g,js.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:g,addToRenderList:_,dispose:y}}function c1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(C,D,I,O,V){let Y=!1;const G=f(C,O,I,D);r!==G&&(r=G,c(r.object)),Y=d(C,O,I,V),Y&&m(C,O,I,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(C,D,I,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function f(C,D,I,O){const V=O.wireframe===!0;let Y=n[D.id];Y===void 0&&(Y={},n[D.id]=Y);const G=C.isInstancedMesh===!0?C.id:0;let J=Y[G];J===void 0&&(J={},Y[G]=J);let X=J[I.id];X===void 0&&(X={},J[I.id]=X);let j=X[V];return j===void 0&&(j=u(l()),X[V]=j),j}function u(C){const D=[],I=[],O=[];for(let V=0;V<e;V++)D[V]=0,I[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:C,attributes:{},index:null}}function d(C,D,I,O){const V=r.attributes,Y=D.attributes;let G=0;const J=I.getAttributes();for(const X in J)if(J[X].location>=0){const ft=V[X];let vt=Y[X];if(vt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function m(C,D,I,O){const V={},Y=D.attributes;let G=0;const J=I.getAttributes();for(const X in J)if(J[X].location>=0){let ft=Y[X];ft===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor));const vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),V[X]=vt,G++}r.attributes=V,r.attributesNum=G,r.index=O}function x(){const C=r.newAttributes;for(let D=0,I=C.length;D<I;D++)C[D]=0}function p(C){g(C,0)}function g(C,D){const I=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;I[C]=1,O[C]===0&&(s.enableVertexAttribArray(C),O[C]=1),V[C]!==D&&(s.vertexAttribDivisor(C,D),V[C]=D)}function _(){const C=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==C[I]&&(s.disableVertexAttribArray(I),D[I]=0)}function E(C,D,I,O,V,Y,G){G===!0?s.vertexAttribIPointer(C,D,I,V,Y):s.vertexAttribPointer(C,D,I,O,V,Y)}function y(C,D,I,O){x();const V=O.attributes,Y=I.getAttributes(),G=D.defaultAttributeValues;for(const J in Y){const X=Y[J];if(X.location>=0){let j=V[J];if(j===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){const ft=j.normalized,vt=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;const Z=Vt.buffer,mt=Vt.type,Mt=Vt.bytesPerElement,Tt=mt===s.INT||mt===s.UNSIGNED_INT||j.gpuType===Ao;if(j.isInterleavedBufferAttribute){const gt=j.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,_e=j.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let At=0;At<X.locationSize;At++)g(X.location+At,gt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let At=0;At<X.locationSize;At++)p(X.location+At);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let At=0;At<X.locationSize;At++)E(X.location+At,vt/X.locationSize,mt,ft,Ft*Mt,(_e+vt/X.locationSize*At)*Mt,Tt)}else{if(j.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt,j.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<X.locationSize;gt++)p(X.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let gt=0;gt<X.locationSize;gt++)E(X.location+gt,vt/X.locationSize,mt,ft,vt*Mt,vt/X.locationSize*gt*Mt,Tt)}}else if(G!==void 0){const ft=G[J];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(X.location,ft);break;case 3:s.vertexAttrib3fv(X.location,ft);break;case 4:s.vertexAttrib4fv(X.location,ft);break;default:s.vertexAttrib1fv(X.location,ft)}}}}_()}function A(){L();for(const C in n){const D=n[C];for(const I in D){const O=D[I];for(const V in O){const Y=O[V];for(const G in Y)h(Y[G].object),delete Y[G];delete O[V]}}delete n[C]}}function w(C){if(n[C.id]===void 0)return;const D=n[C.id];for(const I in D){const O=D[I];for(const V in O){const Y=O[V];for(const G in Y)h(Y[G].object),delete Y[G];delete O[V]}}delete n[C.id]}function v(C){for(const D in n){const I=n[D];for(const O in I){const V=I[O];if(V[C.id]===void 0)continue;const Y=V[C.id];for(const G in Y)h(Y[G].object),delete Y[G];delete V[C.id]}}}function b(C){for(const D in n){const I=n[D],O=C.isInstancedMesh===!0?C.id:0,V=I[O];if(V!==void 0){for(const Y in V){const G=V[Y];for(const J in G)h(G[J].object),delete G[J];delete V[Y]}delete I[O],Object.keys(I).length===0&&delete n[D]}}}function L(){T(),a=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function h1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==yn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const b=v===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ye&&v!==en&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,maxSamples:A,samples:w}}function u1(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Jn,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,E=_*4;let y=g.clippingState||null;l.value=y,y=h(m,u,E,d);for(let A=0;A!==E;++A)y[A]=e[A];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,y=d;E!==x;++E,y+=4)a.copy(f[E]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}const cl=256,f1=3,p1=20,Ec=256,Tc=16,m1=3,g1=new B,_1=new Ot;class Rr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=g1}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_1));const p=new qo(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cl,Er(t))}_fromTexture(t,e){t.mapping===ei||t.mapping===pi?this._setSize(t.image.length===0?cl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Ar(t,!1,!1),n=Math.log2(t)-f1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ar(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=x1());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tc);for(let a=0;a<=n;a++){const o=Rr.lodToRoughness(a,n);if(a>n-m1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Ec*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M1());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function v1(){return $i("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ec}u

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
	`)}function x1(){return $i("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tc}},`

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
	`)}function M1(){return $i("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p1}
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
	`)}function S1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===or||d===lr)if(t.has(u)){const m=t.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const x=new Yo(m.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,m=d===or||d===lr,x=d===ei||d===pi;if(m||x){let p=e.get(u);const g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Rr(s)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Rr(s)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===or?u.mapping=ei:d===lr&&(u.mapping=pi),u}function l(u){let d=0;const m=6;for(let x=0;x<m;x++)u[x]!==void 0&&d++;return d===m}function c(u){const d=u.target;d.removeEventListener("dispose",c);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function y1(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&kn("WebGLRenderer: "+n+" extension not supported."),i}}}function w1(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);const x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)t.update(x[p],s.ARRAY_BUFFER)}function f(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const _=x!==null?x.count:p.count-1,E=p.count>=65535?fc:uc,y=new E(Math.ceil(_/3)*6,1),A=y.array;if(x!==null){const v=x.array;g=x.version;for(let b=0,L=0;b<_;b+=3){const T=v[b+0],C=v[b+1],D=v[b+2];A[L++]=T,A[L++]=C,A[L++]=C,A[L++]=D,A[L++]=D,A[L++]=T}}else{g=p.version;for(let v=0,b=0;v<_;v+=3){const L=v+0,T=v+1,C=v+2;A[b++]=L,A[b++]=T,A[b++]=T,A[b++]=C,A[b++]=C,A[b++]=L}}y.version=g;const w=r.get(m);w&&t.remove(w),r.set(m,y)}function u(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(const m in i){const x=i[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function b1(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function T1(s,t,e){const n=new WeakMap,i=new oe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let y=o.attributes.position.count*E,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const w=new Float32Array(y*A*4*f),v=new Oo(w,y,A,f);v.type=en,v.needsUpdate=!0;const b=E*4;for(let T=0;T<f;T++){const C=p[T],D=g[T],I=_[T],O=y*A*4*T;for(let V=0;V<C.count;V++){const Y=V*b;d===!0&&(i.fromBufferAttribute(C,V),w[O+Y+0]=i.x,w[O+Y+1]=i.y,w[O+Y+2]=i.z,w[O+Y+3]=0),m===!0&&(i.fromBufferAttribute(D,V),w[O+Y+4]=i.x,w[O+Y+5]=i.y,w[O+Y+6]=i.z,w[O+Y+7]=0),x===!0&&(i.fromBufferAttribute(I,V),w[O+Y+8]=i.x,w[O+Y+9]=i.y,w[O+Y+10]=i.z,w[O+Y+11]=I.itemSize===4?i.w:1)}}u={count:f,texture:v,size:new Dt(y,A)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function A1(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const R1={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function C1(s,t,e,n,i,r){const a=new wn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ge;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));const f=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(h,f),d=new Sc(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,_=null,E=[],y=!1,A=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let b=0;b<E.length;b++){const L=E[b];L.setSize&&L.setSize(w,v)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;const v=a.width,b=a.height;E.length>0&&o===null&&(o=new wn(v,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(v,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));const L=i===!0&&E.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Vi(v,b),r===!0&&(c.format=Nn,c.type=Hi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<E.length;T++){const C=E[T];C.setSize&&C.setSize(v,b),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,v){if(p||w.toneMapping===Gn&&E.length===0)return!1;if(_=v,v!==null){const b=v.width,L=v.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Gn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,p=!0;const v=performance.now(),b=(v-A)/1e3;A=v;let L=a,T=o;for(let C=0;C<E.length;C++){const D=E[C];D.enabled!==!1&&(D.render(w,T,L,b),D.needsSwap!==!1&&(L=T,T=T===o?l:o))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,f.defines={},qt.getTransfer(m)===jt&&(f.defines.SRGB_TRANSFER="");const C=R1[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(_),w.render(u,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const Ac=new be,Rc=new Vi(1,1),Cc=new gc(1),Pc=new Oo,Lc=new Wd,Dc=new mc,hl=[],dl=[],ul=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=hl[i];if(r===void 0&&(r=new Float32Array(i),hl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Or(s,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function P1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function L1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function D1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function I1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function U1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;pl.set(n),s.uniformMatrix2fv(this.addr,!1,pl),Te(e,n)}}function N1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;fl.set(n),s.uniformMatrix3fv(this.addr,!1,fl),Te(e,n)}}function F1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ul.set(n),s.uniformMatrix4fv(this.addr,!1,ul),Te(e,n)}}function O1(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function B1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function k1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function z1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function G1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function H1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function V1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function W1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function Br(s){return s.version===0&&(s.compareFunction=oc,s.needsUpdate=!0),s}function X1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Br(Rc):r=Ac,e.setTexture2D(t||r,i)}function q1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lc,i)}function Y1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Br(Cc):r=Dc,e.setTextureCube(t||r,i)}function $1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pc,i)}function K1(s){switch(s){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return I1;case 35674:return U1;case 35675:return N1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return k1;case 35669:case 35673:return z1;case 5125:return G1;case 36294:return H1;case 36295:return V1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return $1}}function Z1(s,t){s.uniform1fv(this.addr,t)}function J1(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function Q1(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function j1(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function t2(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function e2(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function n2(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function i2(s,t){s.uniform1iv(this.addr,t)}function s2(s,t){s.uniform2iv(this.addr,t)}function r2(s,t){s.uniform3iv(this.addr,t)}function a2(s,t){s.uniform4iv(this.addr,t)}function o2(s,t){s.uniform1uiv(this.addr,t)}function l2(s,t){s.uniform2uiv(this.addr,t)}function c2(s,t){s.uniform3uiv(this.addr,t)}function h2(s,t){s.uniform4uiv(this.addr,t)}function d2(s,t,e){const n=this.cache,i=t.length,r=Or(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Br(Rc):a=Ac;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function u2(s,t,e){const n=this.cache,i=t.length,r=Or(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Lc,r[a])}function f2(s,t,e){const n=this.cache,i=t.length,r=Or(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Br(Cc):a=Dc;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function p2(s,t,e){const n=this.cache,i=t.length,r=Or(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Pc,r[a])}function m2(s){switch(s){case 5126:return Z1;case 35664:return J1;case 35665:return Q1;case 35666:return j1;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return a2;case 5125:return o2;case 36294:return l2;case 36295:return c2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return p2}}class g2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K1(e.type)}}class _2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m2(e.type)}}class v2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function ml(s,t){s.seq.push(t),s.map[t.id]=t}function x2(s,t,e){const n=s.name,i=n.length;for(pa.lastIndex=0;;){const r=pa.exec(n),a=pa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ml(e,c===void 0?new g2(o,s,t):new _2(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new v2(o),ml(e,f)),e=f}}}class fr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);x2(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function gl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const M2=37297;let S2=0;function y2(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _l=new It;function w2(s){qt._getMatrix(_l,qt.workingColorSpace,s);const t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case wr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y2(s.getShaderSource(t),o)}else return r}function b2(s,t){const e=w2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const E2={[ql]:"Linear",[Yl]:"Reinhard",[$l]:"Cineon",[To]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[Kl]:"Custom"};function T2(s,t){const e=E2[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new B;function A2(){qt.getLuminanceCoefficients(tr);const s=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function C2(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P2(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function fs(s){return s!==""}function xl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ml(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const L2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _o(s){return s.replace(L2,D2)}function D2(s,t){const e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _o(e)}const I2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(s){return s.replace(I2,U2)}function U2(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const N2={[ms]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function F2(s){return N2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const O2={[pi]:"ENVMAP_MODE_REFRACTION"};function B2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":O2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const k2={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function z2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":k2[s.combine]||"ENVMAP_BLENDING_NONE"}function G2(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=F2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=B2(e),f=z2(e),u=R2(e),d=C2(r),m=i.createProgram();let x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fs).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(x=[yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?T2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,b2("linearToOutputTexel",e.outputColorSpace),A2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),a=_o(a),a=xl(a,e),a=Ml(a,e),o=_o(o),o=xl(o,e),o=Ml(o,e),a=Sl(a),o=Sl(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=g+x+a,E=g+p+o,y=gl(i,i.VERTEX_SHADER,_),A=gl(i,i.FRAGMENT_SHADER,E);i.attachShader(m,y),i.attachShader(m,A),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function w(T){if(s.debug.checkShaderErrors){const C=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(y)||"",I=i.getShaderInfoLog(A)||"",O=C.trim(),V=D.trim(),Y=I.trim();let G=!0,J=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,A);else{const X=vl(i,y,"vertex"),j=vl(i,A,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+X+`
`+j)}else O!==""?Ut("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(J=!1);J&&(T.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(y),i.deleteShader(A),v=new fr(i,m),b=P2(i,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(m,M2)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}let H2=0;class V2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new W2(t),e.set(t,n)),n}}class W2{constructor(t){this.id=H2++,this.code=t,this.usedTimes=0}}function X2(s){return s===gi||s===Mr||s===Sr}function q2(s,t,e,n,i,r){const a=new Bo,o=new V2,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,T,C,D){const I=T.fog,O=C.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||V,Y),J=u[v.type];let X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Ut("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=j!==void 0?j.length:0;let vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Vt,Z,mt,Mt;if(J){const ut=Sn[J];Vt=ut.vertexShader,Z=ut.fragmentShader}else{Vt=v.vertexShader,Z=v.fragmentShader;const ut=o.getVertexShaderStage(v),kt=o.getFragmentShaderStage(v);o.update(v,ut,kt),mt=ut.id,Mt=kt.id}const Tt=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),Ft=C.isInstancedMesh===!0,_e=C.isBatchedMesh===!0,At=!!v.map,Qt=!!v.matcap,le=!!G,Wt=le&&G.isPMREMTexture===!0,Le=!!v.aoMap,ue=!!v.lightMap,$e=!!v.bumpMap&&v.wireframe===!1,ce=!!v.normalMap,an=!!v.displacementMap,De=!!v.emissiveMap,We=!!v.metalnessMap,Ke=!!v.roughnessMap,Ze=v.anisotropy>0,F=v.clearcoat>0,Je=v.diffuseRoughness>0,he=v.dispersion>0,de=v.retroreflectivity>0,at=v.iridescence>0,Se=v.sheen>0,Rt=v.transmission>0,Nt=Ze&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,tt=Je&&!!v.diffuseRoughnessMap,Q=at&&!!v.iridescenceMap,st=at&&!!v.iridescenceThicknessMap,ot=Se&&!!v.sheenColorMap,$=Se&&!!v.sheenRoughnessMap,K=!!v.specularMap,rt=!!v.specularColorMap,xt=!!v.specularIntensityMap,P=Rt&&!!v.transmissionMap,q=Rt&&!!v.thicknessMap,et=!!v.gradientMap,it=!!v.alphaMap,ht=v.alphaTest>0,dt=!!v.alphaHash,Ct=!!v.extensions;let nt=Gn;v.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(nt=s.toneMapping);const Bt=Wt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,bt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:Z,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:_e,batchingColor:_e&&C._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&C.instanceColor!==null,instancingMorph:Ft&&C.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:At,matcap:Qt,envMap:le,envMapMode:le&&G.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Bt.length-1:null,envMapSize:Wt?Bt[0].width:null,aoMap:Le,lightMap:ue,bumpMap:$e,normalMap:ce,displacementMap:an,emissiveMap:De,normalMapObjectSpace:ce&&v.normalMapType===dd,normalMapTangentSpace:ce&&v.normalMapType===mo,packedNormalMap:ce&&v.normalMapType===mo&&X2(v.normalMap.format),metalnessMap:We,roughnessMap:Ke,anisotropy:Ze,anisotropyMap:Nt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Je,diffuseRoughnessMap:tt,dispersion:he,retroreflection:de,iridescence:at,iridescenceMap:Q,iridescenceThicknessMap:st,sheen:Se,sheenColorMap:ot,sheenRoughnessMap:$,specularMap:K,specularColorMap:rt,specularIntensityMap:xt,transmission:Rt,transmissionMap:P,thicknessMap:q,gradientMap:et,opaque:v.transparent===!1&&v.blending===gs&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:dt,combine:v.combine,mapUv:At&&d(v.map.channel),aoMapUv:Le&&d(v.aoMap.channel),lightMapUv:ue&&d(v.lightMap.channel),bumpMapUv:$e&&d(v.bumpMap.channel),normalMapUv:ce&&d(v.normalMap.channel),displacementMapUv:an&&d(v.displacementMap.channel),emissiveMapUv:De&&d(v.emissiveMap.channel),metalnessMapUv:We&&d(v.metalnessMap.channel),roughnessMapUv:Ke&&d(v.roughnessMap.channel),anisotropyMapUv:Nt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:rt&&d(v.specularColorMap.channel),specularIntensityMapUv:xt&&d(v.specularIntensityMap.channel),transmissionMapUv:P&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:it&&d(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ce||Ze),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(At||it),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:At&&v.map.isVideoTexture===!0&&qt.getTransfer(v.map.colorSpace)===jt,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&qt.getTransfer(v.emissiveMap.colorSpace)===jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ge,flipSided:v.side===He,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ct&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&v.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function x(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(b,v),g(b,v)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const b=u[v.type];let L;if(b){const T=Sn[b];L=hu.clone(T.uniforms)}else L=v.uniforms;return L}function E(v,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new G2(s,b,v,i),c.push(L),h.set(b,L)),L}function y(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:w}}function Y2(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function $2(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function wl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function bl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,x,p,g){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=m,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=g),t++,_}function l(u,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);const E=o(u,d,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?i.push(E):e.push(E)}function c(u,d,m,x,p,g){const _=o(u,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||$2),n.length>1&&n.sort(d||wl),i.length>1&&i.sort(d||wl)}function f(){for(let u=t,d=s.length;u<d;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function K2(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new bl,s.set(n,[a])):i>=r.length?(a=new bl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Z2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ot};break;case"SpotLight":e={position:new B,direction:new B,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function J2(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Q2=0;function j2(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tm(s){const t=new Z2,e=J2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new Zt,a=new Zt;function o(c){let h=0,f=0,u=0,d=0,m=0,x=0,p=0,g=0,_=0,E=0,y=0,A=0,w=0,v=0,b=0,L=0;c.sort(j2);for(let C=0,D=c.length;C<D;C++){const I=c[C],O=I.color,V=I.intensity,Y=I.distance;let G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gi?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*V,f+=O.g*V,u+=O.b*V;else if(I.isSunLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=G;const ft=X.getViewportCount();for(let vt=0;vt<ft;vt++)n.sunShadowMatrix[x+vt]=X.getMatrix(vt),n.sunShadowCascade[x+vt]=X._cascadeData[vt];x+=ft,m++}n.sun[d]=J,d++}else if(I.isDirectionalLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=J,p++}else if(I.isSpotLight){const J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(O).multiplyScalar(V),J.distance=Y,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[_]=J;const X=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,X.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=X.matrix,I.castShadow){const j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=G,v++}_++}else if(I.isRectAreaLight){const J=t.get(I);J.color.copy(O).multiplyScalar(V),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=J,E++}else if(I.isPointLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=J,g++}else if(I.isHemisphereLight){const J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(V),J.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[y]=J,y++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const T=n.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==E||T.hemiLength!==y||T.numSunShadows!==m||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==v||T.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,T.sunLength=d,T.directionalLength=p,T.pointLength=g,T.spotLength=_,T.rectAreaLength=E,T.hemiLength=y,T.numSunShadows=m,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=v,T.numSpotMaps=b,n.version=Q2++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){const y=c[_];if(y.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),f++}else if(y.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),u++}else if(y.isSpotLight){const A=n.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function El(s){const t=new tm(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function em(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new El(s),t.set(i,[o])):r>=a.length?(o=new El(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,im=`uniform sampler2D shadow_pass;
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
}`,sm=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],rm=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Tl=new Zt,rs=new B,ma=new B;function am(s,t,e){let n=new ws;const i=new Dt,r=new Dt,a=new oe,o=new Xo,l=new pu,c={},h=e.maxTextureSize,f={[fi]:He,[He]:fi,[Ge]:Ge},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:nm,fragmentShader:im}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ge;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let g=this.type;this.render=function(w,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Wh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);const L=s.getRenderTarget(),T=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(zi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const I=g!==this.type;I&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=w.length;O<V;O++){const Y=w[O],G=Y.shadow;if(G===void 0){Ut("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const J=G.getFrameExtents();i.multiply(J),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,G.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||I===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===us){if(Y.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new wn(i.x,i.y,{format:gi,type:Tn,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Vi(i.x,i.y,en),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Wn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=me,G.map.depthTexture.magFilter=me}else Y.isPointLight?(G.map=new Yo(i.x),G.map.depthTexture=new gc(i.x,En)):(G.map=new wn(i.x,i.y),G.map.depthTexture=new Vi(i.x,i.y,En)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Wn,this.type===ms?(G.map.depthTexture.compareFunction=X?ac:rc,G.map.depthTexture.minFilter=Ie,G.map.depthTexture.magFilter=Ie):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=me,G.map.depthTexture.magFilter=me);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,b);const ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let vt=0;vt<j;vt++){const Vt=G.getCamera(vt);if(Y.isPointLight){const Z=G.camera,mt=G.matrix,Mt=Y.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),rs.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(rs),ma.copy(Z.position),ma.add(sm[vt]),Z.up.copy(rm[vt]),Z.lookAt(ma),Z.updateMatrixWorld(),mt.makeTranslation(-rs.x,-rs.y,-rs.z),Tl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Tl,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(G.map),s.clear());const Z=G.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}n=G.getFrustum(vt),y(v,b,Vt,Y,ft,this.type)}G.isPointLightShadow!==!0&&this.type===us&&_(G,b),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(L,T,C)};function _(w,v){const b=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new wn(i.x,i.y,{format:gi,type:Tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,b,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,b,d,x,null)}function E(w,v,b,L){let T=null;const C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=b.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const D=T.uuid,I=v.uuid;let O=c[D];O===void 0&&(O={},c[D]=O);let V=O[I];V===void 0&&(V=T.clone(),O[I]=V,v.addEventListener("dispose",A)),T=V}if(T.visible=v.visible,T.wireframe=v.wireframe,L===us?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const D=s.properties.get(T);D.light=b}return T}function y(w,v,b,L,T,C){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===us)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const O=t.update(w),V=w.material;if(Array.isArray(V)){const Y=O.groups;for(let G=0,J=Y.length;G<J;G++){const X=Y[G],j=V[X.materialIndex];if(j&&j.visible){const ft=E(w,j,L,C);w.onBeforeShadow(s,w,v,b,O,ft,X),s.renderBufferDirect(b,null,O,ft,w,X),w.onAfterShadow(s,w,v,b,O,ft,X)}}}else if(V.visible){const Y=E(w,V,L,C);w.onBeforeShadow(s,w,v,b,O,Y,null),s.renderBufferDirect(b,null,O,Y,w,null),w.onAfterShadow(s,w,v,b,O,Y,null)}}const I=w.children;for(let O=0,V=I.length;O<V;O++)y(I[O],v,b,L,T,C)}function A(w){w.target.removeEventListener("dispose",A);for(const b in c){const L=c[b],T=w.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function om(s,t){function e(){let P=!1;const q=new oe;let et=null;const it=new oe(0,0,0,0);return{setMask:function(ht){et!==ht&&!P&&(s.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){P=ht},setClear:function(ht,dt,Ct,nt,Bt){Bt===!0&&(ht*=nt,dt*=nt,Ct*=nt),q.set(ht,dt,Ct,nt),it.equals(q)===!1&&(s.clearColor(ht,dt,Ct,nt),it.copy(q))},reset:function(){P=!1,et=null,it.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,et=null,it=null,ht=null;return{setReversed:function(dt){if(q!==dt){const Ct=t.get("EXT_clip_control");dt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),q=dt;const nt=ht;ht=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(dt){dt?gt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(dt){et!==dt&&!P&&(s.depthMask(dt),et=dt)},setFunc:function(dt){if(q&&(dt=yd[dt]),it!==dt){switch(dt){case Pa:s.depthFunc(s.NEVER);break;case La:s.depthFunc(s.ALWAYS);break;case Da:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case Ia:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=dt}},setLocked:function(dt){P=dt},setClear:function(dt){ht!==dt&&(ht=dt,q&&(dt=1-dt),s.clearDepth(dt))},reset:function(){P=!1,et=null,it=null,ht=null,q=!1}}}function i(){let P=!1,q=null,et=null,it=null,ht=null,dt=null,Ct=null,nt=null,Bt=null;return{setTest:function(bt){P||(bt?gt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(bt){q!==bt&&!P&&(s.stencilMask(bt),q=bt)},setFunc:function(bt,ut,kt){(et!==bt||it!==ut||ht!==kt)&&(s.stencilFunc(bt,ut,kt),et=bt,it=ut,ht=kt)},setOp:function(bt,ut,kt){(dt!==bt||Ct!==ut||nt!==kt)&&(s.stencilOp(bt,ut,kt),dt=bt,Ct=ut,nt=kt)},setLocked:function(bt){P=bt},setClear:function(bt){Bt!==bt&&(s.clearStencil(bt),Bt=bt)},reset:function(){P=!1,q=null,et=null,it=null,ht=null,dt=null,Ct=null,nt=null,Bt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,E=null,y=null,A=null,w=null,v=null,b=new Ot(0,0,0),L=0,T=!1,C=null,D=null,I=null,O=null,V=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=J>=2);let j=null,ft={};const vt=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),Z=new oe().fromArray(vt),mt=new oe().fromArray(Vt);function Mt(P,q,et,it){const ht=new Uint8Array(4),dt=s.createTexture();s.bindTexture(P,dt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<et;Ct++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(q+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return dt}const Tt={};Tt[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(xs),ce(!1),an(b0),gt(s.CULL_FACE),ue(zi);function gt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ft(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function _e(P,q){return P===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===q&&u[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),u[s.DRAW_FRAMEBUFFER]=q,u[s.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(s.bindFramebuffer(P,q),u[P]=q,!0)}function At(P){return P===s.FRAMEBUFFER&&(P=s.DRAW_FRAMEBUFFER),u[P]||null}function Qt(P,q){let et=m,it=!1;if(P){et=d.get(q),et===void 0&&(et=[],d.set(q,et));const ht=P.textures;if(et.length!==ht.length||et[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Ct=ht.length;dt<Ct;dt++)et[dt]=s.COLOR_ATTACHMENT0+dt;et.length=ht.length,it=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,it=!0);it&&s.drawBuffers(et)}function le(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const Wt={[Oi]:s.FUNC_ADD,[Xh]:s.FUNC_SUBTRACT,[qh]:s.FUNC_REVERSE_SUBTRACT};Wt[Yh]=s.MIN,Wt[$h]=s.MAX;const Le={[Kh]:s.ZERO,[bo]:s.ONE,[Zh]:s.SRC_COLOR,[Xl]:s.SRC_ALPHA,[nd]:s.SRC_ALPHA_SATURATE,[td]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[Ur]:s.ONE_MINUS_SRC_ALPHA,[ed]:s.ONE_MINUS_DST_COLOR,[jh]:s.ONE_MINUS_DST_ALPHA,[id]:s.CONSTANT_COLOR,[sd]:s.ONE_MINUS_CONSTANT_COLOR,[rd]:s.CONSTANT_ALPHA,[ad]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(P,q,et,it,ht,dt,Ct,nt,Bt,bt){if(P===zi){p===!0&&(Ft(s.BLEND),p=!1);return}if(p===!1&&(gt(s.BLEND),p=!0),P!==wo){if(P!==g||bt!==T){if((_!==Oi||A!==Oi)&&(s.blendEquation(s.FUNC_ADD),_=Oi,A=Oi),bt)switch(P){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ca:s.blendFunc(s.ONE,s.ONE);break;case E0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case T0:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Kt("WebGLState: Invalid blending: ",P);break}else switch(P){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ca:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case E0:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case T0:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",P);break}E=null,y=null,w=null,v=null,b.set(0,0,0),L=0,g=P,T=bt}return}ht=ht||q,dt=dt||et,Ct=Ct||it,(q!==_||ht!==A)&&(s.blendEquationSeparate(Wt[q],Wt[ht]),_=q,A=ht),(et!==E||it!==y||dt!==w||Ct!==v)&&(s.blendFuncSeparate(Le[et],Le[it],Le[dt],Le[Ct]),E=et,y=it,w=dt,v=Ct),(nt.equals(b)===!1||Bt!==L)&&(s.blendColor(nt.r,nt.g,nt.b,Bt),b.copy(nt),L=Bt),g=P,T=!1}function $e(P,q){P.side===Ge?Ft(s.CULL_FACE):gt(s.CULL_FACE);let et=P.side===He;q&&(et=!et),ce(et),P.blending===gs&&P.transparent===!1?ue(zi):ue(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),We(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(P){C!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),C=P)}function an(P){P!==Hh?(gt(s.CULL_FACE),P!==D&&(P===b0?s.cullFace(s.BACK):P===Vh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),D=P}function De(P){P!==I&&(G&&s.lineWidth(P),I=P)}function We(P,q,et){P?(gt(s.POLYGON_OFFSET_FILL),(O!==q||V!==et)&&(O=q,V=et,a.getReversed()&&(q=-q,et=-et),s.polygonOffset(q,et))):Ft(s.POLYGON_OFFSET_FILL)}function Ke(P){P?gt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function Ze(P){P===void 0&&(P=s.TEXTURE0+Y-1),j!==P&&(s.activeTexture(P),j=P)}function F(P,q,et){et===void 0&&(j===null?et=s.TEXTURE0+Y-1:et=j);let it=ft[et];it===void 0&&(it={type:void 0,texture:void 0},ft[et]=it),(it.type!==P||it.texture!==q)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(P,q||Tt[P]),it.type=P,it.texture=q)}function Je(){const P=ft[j];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function he(){try{s.compressedTexImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function at(){try{s.texSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Se(){try{s.texSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Rt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function R(){try{s.texStorage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function M(){try{s.texStorage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function k(){try{s.texImage2D(...arguments)}catch(P){Kt("WebGLState:",P)}}function tt(){try{s.texImage3D(...arguments)}catch(P){Kt("WebGLState:",P)}}function Q(P){return f[P]!==void 0?f[P]:s.getParameter(P)}function st(P,q){f[P]!==q&&(s.pixelStorei(P,q),f[P]=q)}function ot(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){mt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),mt.copy(P))}function K(P,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let it=et.get(P);it===void 0&&(it=s.getUniformBlockIndex(q,P.name),s.uniformBlockBinding(q,it,it),et.set(P,it))}function rt(P,q,et){const ht=c.get(q).get(P);l[ht]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,et),l[ht]=et)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,ft={},u={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,E=null,y=null,A=null,w=null,v=null,b=new Ot(0,0,0),L=0,T=!1,C=null,D=null,I=null,O=null,V=null,Z.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ft,bindFramebuffer:_e,getBoundFramebuffer:At,drawBuffers:Qt,useProgram:le,setBlending:ue,setMaterial:$e,setFlipSided:ce,setCullFace:an,setLineWidth:De,setPolygonOffset:We,setScissorTest:Ke,activeTexture:Ze,bindTexture:F,unbindTexture:Je,compressedTexImage2D:he,compressedTexImage3D:de,texImage2D:k,texImage3D:tt,pixelStorei:st,getParameter:Q,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:R,texStorage3D:M,texSubImage2D:at,texSubImage3D:Se,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Nt,scissor:ot,viewport:$,reset:xt}}function lm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):br("canvas")}function _(R,M,k){let tt=1;const Q=Nt(R);if((Q.width>k||Q.height>k)&&(tt=k/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const st=Math.floor(tt*Q.width),ot=Math.floor(tt*Q.height);u===void 0&&(u=g(st,ot));const $=M?g(st,ot):u;return $.width=st,$.height=ot,$.getContext("2d").drawImage(R,0,0,st,ot),Ut("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+st+"x"+ot+")."),$}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function E(R){return R.type===en&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,M,k,tt,Q,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ot;tt&&(ot=t.get("EXT_texture_norm16"),ot||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(k===s.FLOAT&&($=s.R32F),k===s.HALF_FLOAT&&($=s.R16F),k===s.UNSIGNED_BYTE&&($=s.R8),k===s.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),k===s.SHORT&&ot&&($=ot.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.R8UI),k===s.UNSIGNED_SHORT&&($=s.R16UI),k===s.UNSIGNED_INT&&($=s.R32UI),k===s.BYTE&&($=s.R8I),k===s.SHORT&&($=s.R16I),k===s.INT&&($=s.R32I)),M===s.RG&&(k===s.FLOAT&&($=s.RG32F),k===s.HALF_FLOAT&&($=s.RG16F),k===s.UNSIGNED_BYTE&&($=s.RG8),k===s.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),k===s.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RG8UI),k===s.UNSIGNED_SHORT&&($=s.RG16UI),k===s.UNSIGNED_INT&&($=s.RG32UI),k===s.BYTE&&($=s.RG8I),k===s.SHORT&&($=s.RG16I),k===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGB8UI),k===s.UNSIGNED_SHORT&&($=s.RGB16UI),k===s.UNSIGNED_INT&&($=s.RGB32UI),k===s.BYTE&&($=s.RGB8I),k===s.SHORT&&($=s.RGB16I),k===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&($=s.RGBA8UI),k===s.UNSIGNED_SHORT&&($=s.RGBA16UI),k===s.UNSIGNED_INT&&($=s.RGBA32UI),k===s.BYTE&&($=s.RGBA8I),k===s.SHORT&&($=s.RGBA16I),k===s.INT&&($=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),k===s.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){const K=st?wr:qt.getTransfer(Q);k===s.FLOAT&&($=s.RGBA32F),k===s.HALF_FLOAT&&($=s.RGBA16F),k===s.UNSIGNED_BYTE&&($=K===jt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),k===s.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,M){let k;return R?M===null||M===En||M===Hi?k=s.DEPTH24_STENCIL8:M===en?k=s.DEPTH32F_STENCIL8:M===Ms&&(k=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===En||M===Hi?k=s.DEPTH_COMPONENT24:M===en?k=s.DEPTH_COMPONENT32F:M===Ms&&(k=s.DEPTH_COMPONENT16),k}function b(R,M){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==me&&R.minFilter!==Ie?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){const M=new WeakRef(R);n.get(R).__ref=M,m.add(M),x.register(R,M,M)}function T(R){const M=n.get(R).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function C(R){I(R.target)}function D(R){O(R.target)}function I(R){R.removeEventListener("dispose",C),T(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function O(R){R.removeEventListener("dispose",D),T(R),J(R)}function V(){for(const R of m){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):I(M))}m.clear(),f.clear()}function Y(R){const M=n.get(R);if(M.__webglInit===void 0)return;const k=R.source,tt=d.get(k);if(tt){const Q=tt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(R),Object.keys(tt).length===0&&d.delete(k)}n.remove(R)}function G(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const k=R.source,tt=d.get(k);delete tt[M.__cacheKey],a.memory.textures--}function J(R){const M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=R.depthTexture;if(k&&k.renderTarget===R&&I(k),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let st=0;st<M.__webglFramebuffer[Q].length;st++)s.deleteFramebuffer(M.__webglFramebuffer[Q][st]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const tt=R.textures;for(let Q=0,st=tt.length;Q<st;Q++){const ot=n.get(tt[Q]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(tt[Q])}n.remove(R)}let X=0;function j(){X=0}function ft(){return X}function vt(R){X=R}function Vt(){const R=X;return R>=i.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function Z(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function mt(R,M){const k=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const tt=R.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function Mt(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ue(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function Tt(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ue(k,R,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function gt(R,M){const k=n.get(R);if(R.version>0&&k.__version!==R.version){$e(k,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}const Ft={[xr]:s.REPEAT,[Bn]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},_e={[me]:s.NEAREST,[Vr]:s.NEAREST_MIPMAP_NEAREST,[A0]:s.NEAREST_MIPMAP_LINEAR,[Ie]:s.LINEAR,[cd]:s.LINEAR_MIPMAP_NEAREST,[mi]:s.LINEAR_MIPMAP_LINEAR},At={[fd]:s.NEVER,[oc]:s.ALWAYS,[pd]:s.LESS,[rc]:s.LEQUAL,[md]:s.EQUAL,[ac]:s.GEQUAL,[gd]:s.GREATER,[_d]:s.NOTEQUAL};function Qt(R,M){let k=M.magFilter,tt=M.minFilter;if(M.type===en&&M.format!==Wn&&M.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((k!==me||tt!==me&&tt!==Vr)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=me,tt=tt!==me&&tt!==Ie&&M.mipmaps.length>0?Vr:me),s.texParameteri(R,s.TEXTURE_WRAP_S,Ft[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ft[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ft[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,_e[k]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,_e[tt]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,At[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===me||M.minFilter!==A0&&M.minFilter!==mi||M.type===en&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function le(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C),L(M));const tt=M.source;let Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));const st=Z(M);if(st!==R.__cacheKey){Q[st]===void 0&&(Q[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[st].usedTimes++;const ot=Q[R.__cacheKey];ot!==void 0&&(Q[R.__cacheKey].usedTimes--,ot.usedTimes===0&&G(M)),R.__cacheKey=st,R.__webglTexture=Q[st].texture}return k}function Wt(R,M,k){return Math.floor(Math.floor(R/k)/M)}function Le(R,M,k,tt){const st=R.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,tt,M.data);else{st.sort((xt,P)=>xt.start-P.start);let ot=0;for(let xt=1;xt<st.length;xt++){const P=st[ot],q=st[xt],et=P.start+P.count,it=Wt(q.start,M.width,4),ht=Wt(P.start,M.width,4);q.start<=et+1&&it===ht&&Wt(q.start+q.count-1,M.width,4)===it?P.count=Math.max(P.count,q.start+q.count-P.start):(++ot,st[ot]=q)}st.length=ot+1;const $=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),rt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let xt=0,P=st.length;xt<P;xt++){const q=st[xt],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),ht=et%M.width,dt=Math.floor(et/M.width),Ct=it,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(s.TEXTURE_2D,0,ht,dt,Ct,nt,k,tt,M.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,rt)}}function ue(R,M,k){let tt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=s.TEXTURE_3D);const Q=le(R,M),st=M.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+k);const ot=n.get(st);if(st.version!==ot.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const nt=qt.getPrimaries(qt.workingColorSpace),Bt=M.colorSpace===Fn?null:qt.getPrimaries(M.colorSpace),bt=M.colorSpace===Fn||nt===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=_(M.image,!1,i.maxTextureSize);K=Rt(M,K);const rt=r.convert(M.format,M.colorSpace),xt=r.convert(M.type);let P=w(M.internalFormat,rt,xt,M.normalized,M.colorSpace,M.isVideoTexture);Qt(tt,M);let q;const et=M.mipmaps,it=M.isVideoTexture!==!0,ht=ot.__version===void 0||Q===!0,dt=st.dataReady,Ct=b(M,K);if(M.isDepthTexture)P=v(M.format===Nn,M.type),ht&&(it?e.texStorage2D(s.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,rt,xt,null));else if(M.isDataTexture)if(et.length>0){it&&ht&&e.texStorage2D(s.TEXTURE_2D,Ct,P,et[0].width,et[0].height);for(let nt=0,Bt=et.length;nt<Bt;nt++)q=et[nt],it?dt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,rt,xt,q.data):e.texImage2D(s.TEXTURE_2D,nt,P,q.width,q.height,0,rt,xt,q.data);M.generateMipmaps=!1}else it?(ht&&e.texStorage2D(s.TEXTURE_2D,Ct,P,K.width,K.height),dt&&Le(M,K,rt,xt)):e.texImage2D(s.TEXTURE_2D,0,P,K.width,K.height,0,rt,xt,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){it&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,P,et[0].width,et[0].height,K.depth);for(let nt=0,Bt=et.length;nt<Bt;nt++)if(q=et[nt],M.format!==yn)if(rt!==null)if(it){if(dt)if(M.layerUpdates.size>0){const bt=rl(q.width,q.height,M.format,M.type);for(const ut of M.layerUpdates){const kt=q.data.subarray(ut*bt/q.data.BYTES_PER_ELEMENT,(ut+1)*bt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,ut,q.width,q.height,1,rt,kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,rt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,P,q.width,q.height,K.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,rt,xt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,P,q.width,q.height,K.depth,0,rt,xt,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(s.TEXTURE_2D,Ct,P,et[0].width,et[0].height);for(let nt=0,Bt=et.length;nt<Bt;nt++)q=et[nt],M.format!==yn?rt!==null?it?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,P,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?dt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,rt,xt,q.data):e.texImage2D(s.TEXTURE_2D,nt,P,q.width,q.height,0,rt,xt,q.data)}else if(M.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,P,K.width,K.height,K.depth),dt)if(M.layerUpdates.size>0){const nt=rl(K.width,K.height,M.format,M.type);for(const Bt of M.layerUpdates){const bt=K.data.subarray(Bt*nt/K.data.BYTES_PER_ELEMENT,(Bt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,K.width,K.height,1,rt,xt,bt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,xt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,rt,xt,K.data);else if(M.isData3DTexture)it?(ht&&e.texStorage3D(s.TEXTURE_3D,Ct,P,K.width,K.height,K.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,xt,K.data)):e.texImage3D(s.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,rt,xt,K.data);else if(M.isFramebufferTexture){if(ht)if(it)e.texStorage2D(s.TEXTURE_2D,Ct,P,K.width,K.height);else{let nt=K.width,Bt=K.height;for(let bt=0;bt<Ct;bt++)e.texImage2D(s.TEXTURE_2D,bt,P,nt,Bt,0,rt,xt,null),nt>>=1,Bt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),f.add(M),nt.onpaint=kt=>{const ve=kt.changedElements;for(const on of f)ve.includes(on.image)&&(on.needsUpdate=!0)},nt.requestPaint();return}let Bt;try{Bt=nt.getElementImageDefaultSize(K)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;nt.requestPaint();return}const bt=Math.ceil(Bt.width),ut=Math.ceil(Bt.height);if(bt===0||ut===0)return;(ht||R.__width!==bt||R.__height!==ut)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,bt,ut,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=bt,R.__height=ut),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:bt,height:ut}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){const nt=Nt(et[0]);e.texStorage2D(s.TEXTURE_2D,Ct,P,nt.width,nt.height)}for(let nt=0,Bt=et.length;nt<Bt;nt++)q=et[nt],it?dt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,rt,xt,q):e.texImage2D(s.TEXTURE_2D,nt,P,rt,xt,q);M.generateMipmaps=!1}else if(it){if(ht){const nt=Nt(K);e.texStorage2D(s.TEXTURE_2D,Ct,P,nt.width,nt.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,xt,K)}else e.texImage2D(s.TEXTURE_2D,0,P,rt,xt,K);E(M)&&M.mipmapsAutoUpdate===!0&&y(tt),ot.__version=st.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function $e(R,M,k){if(M.image.length!==6)return;const tt=le(R,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);const st=n.get(Q);if(Q.version!==st.__version||tt===!0){e.activeTexture(s.TEXTURE0+k);const ot=qt.getPrimaries(qt.workingColorSpace),$=M.colorSpace===Fn?null:qt.getPrimaries(M.colorSpace),K=M.colorSpace===Fn||ot===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const rt=M.isCompressedTexture||M.image[0].isCompressedTexture,xt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let ut=0;ut<6;ut++)!rt&&!xt?P[ut]=_(M.image[ut],!0,i.maxCubemapSize):P[ut]=xt?M.image[ut].image:M.image[ut],P[ut]=Rt(M,P[ut]);const q=P[0],et=r.convert(M.format,M.colorSpace),it=r.convert(M.type);let ht=w(M.internalFormat,et,it,M.normalized,M.colorSpace);const dt=M.isVideoTexture!==!0,Ct=st.__version===void 0||tt===!0,nt=Q.dataReady;let Bt=b(M,q);Qt(s.TEXTURE_CUBE_MAP,M);let bt;if(M.isDepthTexture){if(ht=v(M.format===Nn,M.type),Ct)if(dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let ut=0;ut<6;ut++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,q.width,q.height,0,et,it,null)}else if(rt){dt&&Ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ht,q.width,q.height);for(let ut=0;ut<6;ut++){bt=P[ut].mipmaps;for(let kt=0;kt<bt.length;kt++){const ve=bt[kt];M.format!==yn?et!==null?dt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,ve.width,ve.height,et,ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,ht,ve.width,ve.height,0,ve.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,ve.width,ve.height,et,it,ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,ht,ve.width,ve.height,0,et,it,ve.data)}}}else{if(bt=M.mipmaps,dt&&Ct){bt.length>0&&Bt++;const ut=Nt(P[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,ht,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,P[ut].width,P[ut].height,et,it,P[ut].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,P[ut].width,P[ut].height,0,et,it,P[ut].data);for(let kt=0;kt<bt.length;kt++){const on=bt[kt].image[ut].image;dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,on.width,on.height,et,it,on.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,ht,on.width,on.height,0,et,it,on.data)}}else{dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,et,it,P[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,et,it,P[ut]);for(let kt=0;kt<bt.length;kt++){const ve=bt[kt];dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,et,it,ve.image[ut]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,ht,et,it,ve.image[ut])}}}E(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),st.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ce(R,M,k,tt,Q,st){const ot=r.convert(k.format,k.colorSpace),$=r.convert(k.type),K=w(k.internalFormat,ot,$,k.normalized,k.colorSpace),rt=n.get(M),xt=n.get(k);if(xt.__renderTarget=M,!rt.__hasExternalTextures){const P=Math.max(1,M.width>>st),q=Math.max(1,M.height>>st);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,st,K,P,q,M.depth,0,ot,$,null):e.texImage2D(Q,st,K,P,q,0,ot,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Q,xt.__webglTexture,0,de(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Q,xt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function an(R,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const tt=M.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,st=v(M.stencilBuffer,Q),ot=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),st,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),st,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,st,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,R)}else{const tt=M.textures;for(let Q=0;Q<tt.length;Q++){const st=tt[Q],ot=r.convert(st.format,st.colorSpace),$=r.convert(st.type),K=w(st.internalFormat,ot,$,st.normalized,st.colorSpace);at(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),K,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(R,M,k){const tt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(M.depthTexture);Q.__renderTarget=M;const st=tt?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||st.width!==M.width||st.height!==M.height)&&(st.width=M.width,st.height=M.height,M.depthTexture.needsUpdate=!0),tt?gt(M.depthTexture,0):mt(M.depthTexture,0);const ot=Q.__webglTexture,$=de(M),K=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,rt=M.depthTexture.format===Nn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Wn)at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,K,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,rt,K,ot,0);else if(M.depthTexture.format===Nn)at(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,K,ot,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,rt,K,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(R){const M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),tt){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=tt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)De(M.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?De(M.__webglFramebuffer[0],R,0):De(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]===void 0)M.__webglDepthbuffer[tt]=s.createRenderbuffer(),an(M.__webglDepthbuffer[tt],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,st)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),an(M.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(R,M,k){const tt=n.get(R);M!==void 0&&ce(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&We(R)}function Ze(R){const M=R.texture,k=n.get(R),tt=n.get(M);R.addEventListener("dispose",D),L(R);const Q=R.textures,st=R.isWebGLCubeRenderTarget===!0,ot=Q.length>1;if(ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=M.version,a.memory.textures++),st){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[$][K]=s.createFramebuffer()}else k.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)k.__webglFramebuffer[$]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ot)for(let $=0,K=Q.length;$<K;$++){const rt=n.get(Q[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&at(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const K=Q[$];k.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[$]);const rt=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),P=w(K.internalFormat,rt,xt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),q=de(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,P,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,k.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),an(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ce(k.__webglFramebuffer[$][K],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ce(k.__webglFramebuffer[$],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let $=0,K=Q.length;$<K;$++){const rt=Q[$],xt=n.get(rt);let P=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(P,xt.__webglTexture),Qt(P,rt),ce(k.__webglFramebuffer,R,rt,s.COLOR_ATTACHMENT0+$,P,0),E(rt)&&y(P)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),Qt($,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ce(k.__webglFramebuffer[K],R,M,s.COLOR_ATTACHMENT0,$,K);else ce(k.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,$,0);E(M)?y($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&We(R)}function F(R){const M=R.textures;for(let k=0,tt=M.length;k<tt;k++){const Q=M[k];if(E(Q)&&Q.mipmapsAutoUpdate===!0){const st=A(R),ot=n.get(Q).__webglTexture;e.bindTexture(st,ot),y(st),e.unbindTexture()}}}const Je=[];function he(R){if(R.samples>0){if(at(R)===!1){const M=R.textures,k=R.width,tt=R.height;let Q=s.COLOR_BUFFER_BIT;const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=n.get(R),$=M.length>1;if($)for(let rt=0;rt<M.length;rt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<M.length;rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const xt=n.get(M[rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,k,tt,0,0,k,tt,Q,s.NEAREST),l===!0&&(Je.length=0,Je.push(s.COLOR_ATTACHMENT0+rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Je.push(st),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<M.length;rt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);const xt=n.get(M[rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function de(R){return Math.min(i.maxSamples,R.samples)}function at(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(R){const M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Rt(R,M){const k=R.colorSpace,tt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==yr&&k!==Fn&&(qt.getTransfer(k)===jt?(tt!==yn||Q!==Ye)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",k)),M}function Nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=ft,this.setTextureUnits=vt,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=Tt,this.setTextureCube=gt,this.rebindTextures=Ke,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=at,this.dispose=V}function cm(s,t){function e(n,i=Fn){let r;const a=qt.getTransfer(i);if(n===Ye)return s.UNSIGNED_BYTE;if(n===Ro)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return s.BYTE;if(n===tc)return s.SHORT;if(n===Ms)return s.UNSIGNED_SHORT;if(n===Ao)return s.INT;if(n===En)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===ic)return s.ALPHA;if(n===sc)return s.RGB;if(n===yn)return s.RGBA;if(n===Wn)return s.DEPTH_COMPONENT;if(n===Nn)return s.DEPTH_STENCIL;if(n===Po)return s.RED;if(n===Lo)return s.RED_INTEGER;if(n===gi)return s.RG;if(n===Do)return s.RG_INTEGER;if(n===Io)return s.RGBA_INTEGER;if(n===cr||n===hr||n===dr||n===ur)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===ka||n===za||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Mr||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Va)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mr)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$a||n===Ka||n===Za||n===Ja||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===co||n===ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lo)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===fo||n===Sr||n===po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dm=`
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

}`;class um{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new _c(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rn({vertexShader:hm,fragmentShader:dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fm extends vi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",p=new um,g={},_=e.getContextAttributes();let E=null,y=null;const A=[],w=[],v=new Dt;let b=null,L=null;const T=new fn;T.viewport=new oe;const C=new fn;C.viewport=new oe;const D=[T,C],I=new xu;let O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let mt=A[Z];return mt===void 0&&(mt=new Qr,A[Z]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let mt=A[Z];return mt===void 0&&(mt=new Qr,A[Z]=mt),mt.getGripSpace()},this.getHand=function(Z){let mt=A[Z];return mt===void 0&&(mt=new Qr,A[Z]=mt),mt.getHandSpace()};function Y(Z){const mt=w.indexOf(Z.inputSource);if(mt===-1)return;const Mt=A[mt];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||a),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let Z=0;Z<A.length;Z++){const mt=w[Z];mt!==null&&(w[Z]=null,A[Z].disconnect(mt))}O=null,V=null,p.reset();for(const Z in g)delete g[Z];if(t.setRenderTarget(E),d=null,u=null,f=null,i=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Tt=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?Nn:Wn,Tt=_.stencil?Hi:En);const Ft={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new wn(u.textureWidth,u.textureHeight,{format:yn,type:Ye,depthTexture:new Vi(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(Z){for(let mt=0;mt<Z.removed.length;mt++){const Mt=Z.removed[mt],Tt=w.indexOf(Mt);Tt>=0&&(w[Tt]=null,A[Tt].disconnect(Mt))}for(let mt=0;mt<Z.added.length;mt++){const Mt=Z.added[mt];let Tt=w.indexOf(Mt);if(Tt===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=w.length){w.push(Mt),Tt=Ft;break}else if(w[Ft]===null){w[Ft]=Mt,Tt=Ft;break}if(Tt===-1)break}const gt=A[Tt];gt&&gt.connect(Mt)}}function X(Z,mt){mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let mt=Z.near,Mt=Z.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),I.near=C.near=T.near=mt,I.far=C.far=T.far=Mt,(O!==I.near||V!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,V=I.far),I.layers.mask=Z.layers.mask|6,T.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;const Tt=Z.parent,gt=I.cameras;X(I,Tt);for(let Ft=0;Ft<gt.length;Ft++)X(gt[Ft],Tt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,I,Tt)};function j(Z,mt,Mt){Mt===null?Z.matrix.copy(mt.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(mt.projectionMatrix),Z.projectionMatrixInverse.copy(mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ys*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let ft=null;function vt(Z,mt){if(h=mt.getViewerPose(c||a),m=mt,h!==null){const Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Tt=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Tt=!0);for(let At=0;At<Mt.length;At++){const Qt=Mt[At];let le=null;if(d!==null)le=d.getViewport(Qt);else{const Le=f.getViewSubImage(u,Qt);le=Le.viewport,At===0&&(t.setRenderTargetTextures(y,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(y))}let Wt=D[At];Wt===void 0&&(Wt=new fn,Wt.layers.enable(At),Wt.viewport=new oe,D[At]=Wt),Wt.matrix.fromArray(Qt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Qt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(le.x,le.y,le.width,le.height),At===0&&(I.matrix.copy(Wt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Tt===!0&&I.cameras.push(Wt)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const At=f.getDepthInformation(Mt[0]);At&&At.isValid&&At.texture&&p.init(At,i.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let At=0;At<Mt.length;At++){const Qt=Mt[At].camera;if(Qt){let le=g[Qt];le||(le=new _c,g[Qt]=le);const Wt=f.getCameraImage(Qt);le.sourceTexture=Wt}}}}for(let Mt=0;Mt<A.length;Mt++){const Tt=w[Mt],gt=A[Mt];Tt!==null&&gt!==void 0&&gt.update(Tt,mt,c||a)}ft&&ft(Z,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),m=null}const Vt=new yc;Vt.setAnimationLoop(vt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}}const pm=new Zt,Ic=new It;Ic.set(-1,0,0,0,1,0,0,0,1);function mm(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,vc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===He&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===He&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=t.get(g),E=_.envMap,y=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(pm.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ic),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===He&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gm(s,t,e,n){let i={},r={};function a(_,E){const y=E.program;n.uniformBlockBinding(_,y,i[_.id])}function o(_,E){let y=i[_.id];y===void 0&&(m(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",p));const A=E.program;n.updateUBOMapping(_,A);const w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const E=s.createBuffer(),y=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,y,A),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(_){const E=i[_.id],y=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,v=y.length;w<v;w++){const b=y[w];if(Array.isArray(b))for(let L=0,T=b.length;L<T;L++)h(b[L],w,L,A);else h(b,w,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,y,A){if(u(_,E,y,A)===!0){const w=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){const T=v[L],C=x(T,!0);f(T,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function f(_,E,y){typeof _=="number"||typeof _=="boolean"?E[y]=_:_.isMatrix3?(E[y]=_.elements[0],E[y+1]=_.elements[1],E[y+2]=_.elements[2],E[y+3]=0,E[y+4]=_.elements[3],E[y+5]=_.elements[4],E[y+6]=_.elements[5],E[y+7]=0,E[y+8]=_.elements[6],E[y+9]=_.elements[7],E[y+10]=_.elements[8],E[y+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-y),y):_.toArray(E,y)}function u(_,E,y,A){const w=_.value,v=E+"_"+y;if(Array.isArray(w)){A[v]===void 0&&(A[v]=[]);const b=A[v];let L=!1;for(let T=0;T<w.length;T++)d(w[T],b,T)===!0&&(L=!0);return L}return d(w,A,v)}function d(_,E,y){if(E[y]===void 0)return typeof _=="number"||typeof _=="boolean"?E[y]=_:ArrayBuffer.isView(_)?E[y]=_.slice():E[y]=_.clone(),!0;{const A=E[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){const E=_.uniforms;let y=0;const A=16;for(let v=0,b=E.length;v<b;v++){const L=Array.isArray(E[v])?E[v]:[E[v]];for(let T=0,C=L.length;T<C;T++){const D=L[T],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(E[v])||Array.isArray(D.value);let V=y;for(let G=0,J=I.length;G<J;G++){const X=I[G],j=x(X,O),ft=y%A,vt=ft%j.boundary,Vt=ft+vt;y+=vt,Vt!==0&&A-Vt<j.storage&&(y+=A-Vt),G===0&&(V=y),y+=j.storage}const Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((y-V)/Float32Array.BYTES_PER_ELEMENT),D.__offset=V}}const w=y%A;return w>0&&(y+=A-w),_.__size=y,_.__cache={},this}function x(_,E){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){const E=_.target;E.removeEventListener("dispose",p),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}const _m=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xn=null;function vm(){return xn===null&&(xn=new Nr(_m,16,16,gi,Tn),xn.name="DFG_LUT",xn.minFilter=Ie,xn.magFilter=Ie,xn.wrapS=Bn,xn.wrapT=Bn,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}class xm{constructor(t={}){const{canvas:e=Md(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Ye}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=d,p=new Set([Io,Do,Lo]),g=new Set([Ye,En,Ms,Hi,Ro,Co]),_=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,w=null;const v=[],b=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,D=null,I=null,O=null,V=null;this._outputColorSpace=Re;let Y=0,G=0,J=null,X=-1,j=null;const ft=new oe,vt=new oe;let Vt=null;const Z=new Ot(0);let mt=0,Mt=e.width,Tt=e.height,gt=1,Ft=null,_e=null;const At=new oe(0,0,Mt,Tt),Qt=new oe(0,0,Mt,Tt);let le=!1;const Wt=new ws,Le=new zo;let ue=!1,$e=!1;const ce=new Zt,an=new B,De=new oe,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Ze(){return J===null?gt:1}let F=n;function Je(S,U){return e.getContext(S,U)}let he,de,at,Se,Rt,Nt,R,M,k,tt,Q,st,ot,$,K,rt,xt,P,q,et,it,ht,dt;try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yo}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){const U="webgl2";if(F=Je(U,S),F===null)throw Je(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(S){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Kt("WebGLRenderer: "+S.message),S}function Ct(){he=new y1(F),he.init(),it=new cm(F,he),de=new d1(F,he,t,it),at=new om(F,he),de.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),I=F.createFramebuffer(),O=F.createFramebuffer(),V=F.createFramebuffer(),Se=new E1(F),Rt=new Y2,Nt=new lm(F,he,at,Rt,de,it,Se),R=new S1(T),M=new yu(F),ht=new c1(F,M),k=new w1(F,M,Se,ht),tt=new A1(F,k,M,ht,Se),P=new T1(F,de,Nt),K=new u1(Rt),Q=new q2(T,R,he,de,ht,K),st=new mm(T,Rt),ot=new K2,$=new em(he),xt=new l1(T,R,at,tt,m,l),rt=new am(T,tt,de),dt=new gm(F,Se,de,at),q=new h1(F,he,Se),et=new b1(F,he,Se),Se.programs=Q.programs,T.capabilities=de,T.extensions=he,T.properties=Rt,T.renderLists=ot,T.shadowMap=rt,T.state=at,T.info=Se}x!==Ye&&(L=new C1(x,e.width,e.height,o,i,r));const nt=new fm(T,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(S){S===void 0||S===gt||(gt=S,this.setSize(Mt,Tt,!1))},this.getSize=function(S){return S.set(Mt,Tt)},this.setSize=function(S,U,W=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=S,Tt=U,e.width=Math.floor(S*gt),e.height=Math.floor(U*gt),W===!0&&(e.style.width=S+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Mt*gt,Tt*gt).floor()},this.setDrawingBufferSize=function(S,U,W){Mt=S,Tt=U,gt=W,e.width=Math.floor(S*W),e.height=Math.floor(U*W),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(x===Ye){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ft)},this.getViewport=function(S){return S.copy(At)},this.setViewport=function(S,U,W,z){S.isVector4?At.set(S.x,S.y,S.z,S.w):At.set(S,U,W,z),at.viewport(ft.copy(At).multiplyScalar(Ze()).round())},this.getScissor=function(S){return S.copy(Qt)},this.setScissor=function(S,U,W,z){S.isVector4?Qt.set(S.x,S.y,S.z,S.w):Qt.set(S,U,W,z),at.scissor(vt.copy(Qt).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(S){at.setScissorTest(le=S)},this.setOpaqueSort=function(S){Ft=S},this.setTransparentSort=function(S){_e=S},this.getClearColor=function(S){return S.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,W=!0){let z=0;if(S){let H=!1;if(J!==null){const lt=J.texture.format;H=p.has(lt)}if(H){const lt=J.texture.type,St=g.has(lt),ct=xt.getClearColor(),_t=xt.getClearAlpha(),Et=ct.r,Lt=ct.g,Xt=ct.b;St?(_[0]=Et,_[1]=Lt,_[2]=Xt,_[3]=_t,F.clearBufferuiv(F.COLOR,0,_)):(E[0]=Et,E[1]=Lt,E[2]=Xt,E[3]=_t,F.clearBufferiv(F.COLOR,0,E))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),D=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),L!==null&&L.dispose(),xt.dispose(),ot.dispose(),$.dispose(),Nt.dispose(),Rt.dispose(),R.dispose(),tt.dispose(),k.dispose(),ht.dispose(),dt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",t0),nt.removeEventListener("sessionend",e0),ii.stop()};function Bt(S){S.preventDefault(),P0("WebGLRenderer: Context Lost."),C=!0}function bt(){P0("WebGLRenderer: Context Restored."),C=!1;const S=Se.autoReset,U=rt.enabled,W=rt.autoUpdate,z=rt.needsUpdate,H=rt.type;Ct(),Se.autoReset=S,rt.enabled=U,rt.autoUpdate=W,rt.needsUpdate=z,rt.type=H}function ut(S){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){const U=S.target;U.removeEventListener("dispose",kt),ve(U)}function ve(S){on(S),Rt.remove(S)}function on(S){const U=Rt.get(S).programs;U!==void 0&&(U.forEach(function(W){Q.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,W,z,H,lt){U===null&&(U=We);const St=H.isMesh&&H.matrixWorld.determinantAffine()<0,ct=Vc(S,U,W,z,H);at.setMaterial(z,St);let _t=W.index,Et=1;if(z.wireframe===!0){if(_t=k.getWireframeAttribute(W),_t===void 0)return;Et=2}const Lt=W.drawRange,Xt=W.attributes.position;let wt=Lt.start*Et,Gt=(Lt.start+Lt.count)*Et;lt!==null&&(wt=Math.max(wt,lt.start*Et),Gt=Math.min(Gt,(lt.start+lt.count)*Et)),_t!==null?(wt=Math.max(wt,0),Gt=Math.min(Gt,_t.count)):Xt!=null&&(wt=Math.max(wt,0),Gt=Math.min(Gt,Xt.count));const fe=Gt-wt;if(fe<0||fe===1/0)return;ht.setup(H,z,ct,W,_t);let se,ee=q;if(_t!==null&&(se=M.get(_t),ee=et,ee.setIndex(se)),H.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*Ze()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(H.isLine){let Ue=z.linewidth;Ue===void 0&&(Ue=1),at.setLineWidth(Ue*Ze()),H.isLineSegments?ee.setMode(F.LINES):H.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else H.isPoints?ee.setMode(F.POINTS):H.isSprite&&ee.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(he.get("WEBGL_multi_draw"))ee.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ue=H._multiDrawStarts,yt=H._multiDrawCounts,ke=H._multiDrawCount,Jt=_t?M.get(_t).bytesPerElement:1,si=Rt.get(z).currentProgram.getUniforms();for(let Ne=0;Ne<ke;Ne++)si.setValue(F,"_gl_DrawID",Ne),ee.render(Ue[Ne]/Jt,yt[Ne])}else if(H.isInstancedMesh)ee.renderInstances(wt,fe,H.count);else if(W.isInstancedBufferGeometry){const Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,yt=Math.min(W.instanceCount,Ue);ee.renderInstances(wt,fe,yt)}else ee.render(wt,fe)};function jo(S,U,W,z){D!==null&&S.isNodeMaterial&&D.setObject(z,S),ue===!0&&K.setState(S,W,!1),S.transparent===!0&&S.side===Ge&&S.forceSinglePass===!1?(S.side=He,S.needsUpdate=!0,Zi(S,U,z),S.side=fi,S.needsUpdate=!0,Zi(S,U,z),S.side=Ge):Zi(S,U,z)}this.compile=function(S,U,W=null){W===null&&(W=S),D!==null&&D.renderStart(S,U,W),w=$.get(W),w.init(U),b.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),S!==W&&S.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),$e=this.localClippingEnabled,ue=K.init(this.clippingPlanes,$e),ue===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&rt.render(w.state.shadowsArray,W,U);const z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const lt=H.material;if(lt)if(Array.isArray(lt))for(let St=0;St<lt.length;St++){const ct=lt[St];jo(ct,W,U,H),z.add(ct)}else jo(lt,W,U,H),z.add(lt)}),w=b.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(S,U,W=null){const z=this.compile(S,U,W);return new Promise(H=>{function lt(){if(z.forEach(function(St){const _t=Rt.get(St).currentProgram;(_t===void 0||_t.isReady())&&z.delete(St)}),z.size===0){H(S);return}setTimeout(lt,10)}he.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let kr=null;function Gc(S){kr&&kr(S)}function t0(){ii.stop()}function e0(){ii.start()}const ii=new yc;ii.setAnimationLoop(Gc),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(S){kr=S,nt.setAnimationLoop(S),S===null?ii.stop():ii.start()},nt.addEventListener("sessionstart",t0),nt.addEventListener("sessionend",e0),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(S,U);const W=nt.enabled===!0&&nt.isPresenting===!0,z=L!==null&&(J===null||W)&&L.begin(T,J);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,U,J),w=$.get(S,b.length),w.init(U),w.state.textureUnits=Nt.getTextureUnits(),b.push(w),ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Le.setFromArrayCamera(U):Wt.setFromProjectionMatrix(ce,mn,U.reversedDepth),$e=this.localClippingEnabled,ue=K.init(this.clippingPlanes,$e),A=ot.get(S,v.length),A.init(),v.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){const St=T.xr.getDepthSensingMesh();St!==null&&zr(St,U,-1/0,T.sortObjects)}zr(S,U,0,T.sortObjects),A.finish(),D!==null&&D.updateLights(w.state.lightsArray),T.sortObjects===!0&&A.sort(Ft,_e),Ke=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ke&&xt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),ue===!0&&K.beginShadows();const H=w.state.shadowsArray;if(rt.render(H,S,U),ue===!0&&K.endShadows(),(z&&L.hasRenderPass())===!1){const St=A.opaque,ct=A.transmissive;if(w.setupLights(),U.isArrayCamera){const _t=U.cameras;if(ct.length>0)for(let Et=0,Lt=_t.length;Et<Lt;Et++){const Xt=_t[Et];i0(St,ct,S,Xt)}Ke&&xt.render(S);for(let Et=0,Lt=_t.length;Et<Lt;Et++){const Xt=_t[Et];n0(A,S,Xt,Xt.viewport)}}else ct.length>0&&i0(St,ct,S,U),Ke&&xt.render(S),n0(A,S,U)}J!==null&&G===0&&(Nt.updateMultisampleRenderTarget(J),Nt.updateRenderTargetMipmap(J)),z&&L.end(T),S.isScene===!0&&S.onAfterRender(T,S,U),ht.resetDefaultState(),X=-1,j=null,b.pop(),b.length>0?(w=b[b.length-1],Nt.setTextureUnits(w.state.textureUnits),ue===!0&&K.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,D!==null&&D.renderEnd()};function zr(S,U,W,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const St=U.isArrayCamera?Le:Wt;if(!S.frustumCulled||S.intersectsFrustum(St)){z&&De.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ce);const ct=tt.update(S),_t=S.material;_t.visible&&A.push(S,ct,_t,W,De.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){const St=U.isArrayCamera?Le:Wt;if(!S.frustumCulled||S.intersectsFrustum(St)){const ct=tt.update(S),_t=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),De.copy(S.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),De.copy(ct.boundingSphere.center)),De.applyMatrix4(S.matrixWorld).applyMatrix4(ce)),Array.isArray(_t)){const Et=ct.groups;for(let Lt=0,Xt=Et.length;Lt<Xt;Lt++){const wt=Et[Lt],Gt=_t[wt.materialIndex];Gt&&Gt.visible&&A.push(S,ct,Gt,W,De.z,wt,U)}}else _t.visible&&A.push(S,ct,_t,W,De.z,null,U)}}}const lt=S.children;for(let St=0,ct=lt.length;St<ct;St++)zr(lt[St],U,W,z)}function n0(S,U,W,z){const{opaque:H,transmissive:lt,transparent:St}=S;w.setupLightsView(W),ue===!0&&K.setGlobalState(T.clippingPlanes,W),z&&at.viewport(ft.copy(z)),H.length>0&&As(H,U,W),lt.length>0&&As(lt,U,W),St.length>0&&As(St,U,W),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function i0(S,U,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const wt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:wt?Tn:Ye,minFilter:mi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}const lt=w.state.transmissionRenderTarget[z.id],St=z.viewport||ft;lt.setSize(St.z*T.transmissionResolutionScale,St.w*T.transmissionResolutionScale);const ct=T.getRenderTarget(),_t=T.getActiveCubeFace(),Et=T.getActiveMipmapLevel();T.setRenderTarget(lt),T.getClearColor(Z),mt=T.getClearAlpha(),mt<1&&T.setClearColor(16777215,.5),T.clear(),Ke&&xt.render(W);const Lt=T.toneMapping;T.toneMapping=Gn;const Xt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ue===!0&&K.setGlobalState(T.clippingPlanes,z),As(S,W,z),Nt.updateMultisampleRenderTarget(lt),Nt.updateRenderTargetMipmap(lt),he.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Gt=0,fe=U.length;Gt<fe;Gt++){const se=U[Gt],{object:ee,geometry:Ue,material:yt,group:ke}=se;if(yt.side===Ge&&ee.layers.test(z.layers)){const Jt=yt.side;yt.side=He,yt.needsUpdate=!0,s0(ee,W,z,Ue,yt,ke),yt.side=Jt,yt.needsUpdate=!0,wt=!0}}wt===!0&&(Nt.updateMultisampleRenderTarget(lt),Nt.updateRenderTargetMipmap(lt))}T.setRenderTarget(ct,_t,Et),T.setClearColor(Z,mt),Xt!==void 0&&(z.viewport=Xt),T.toneMapping=Lt}function As(S,U,W){const z=U.isScene===!0?U.overrideMaterial:null;for(let H=0,lt=S.length;H<lt;H++){const St=S[H],{object:ct,geometry:_t,group:Et}=St;let Lt=St.material;Lt.allowOverride===!0&&z!==null&&(Lt=z),ct.layers.test(W.layers)&&s0(ct,U,W,_t,Lt,Et)}}function s0(S,U,W,z,H,lt){D!==null&&H.isNodeMaterial&&D.setObject(S,H),S.onBeforeRender(T,U,W,z,H,lt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(T,U,W,z,S,lt),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=He,H.needsUpdate=!0,T.renderBufferDirect(W,U,z,H,S,lt),H.side=fi,H.needsUpdate=!0,T.renderBufferDirect(W,U,z,H,S,lt),H.side=Ge):T.renderBufferDirect(W,U,z,H,S,lt),S.onAfterRender(T,U,W,z,H,lt)}function r0(S){let U=0;for(const W of S)W.texture!==null&&U++;return U}function Zi(S,U,W){U.isScene!==!0&&(U=We);const z=Rt.get(S),H=w.state.lights,lt=w.state.shadowsArray,St=H.state.version,ct=Q.getParameters(S,H.state,lt,U,W,w.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ct);let Et=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const Lt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=R.get(S.envMap||z.environment,Lt),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",kt),Et=new Map,z.programs=Et,z.programVariants=new Map);let Xt=Et.get(_t);if(Xt!==void 0){if(z.currentProgram===Xt&&z.lightsStateVersion===St)return o0(S,ct),Xt}else ct.uniforms=Q.getUniforms(S),D!==null&&S.isNodeMaterial&&D.build(S,W,ct),S.onBeforeCompile(ct,T),Xt=Q.acquireProgram(ct,_t),Et.set(_t,Xt),z.uniforms=ct.uniforms;const wt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=K.uniform),o0(S,ct),z.needsLights=Xc(S),z.lightsStateVersion=St,z.needsLights&&(wt.ambientLightColor.value=H.state.ambient,wt.sunLights.value=H.state.sun,wt.sunLightShadows.value=H.state.sunShadow,wt.directionalLights.value=H.state.directional,wt.directionalLightShadows.value=H.state.directionalShadow,wt.spotLights.value=H.state.spot,wt.spotLightShadows.value=H.state.spotShadow,wt.rectAreaLights.value=H.state.rectArea,wt.ltc_1.value=H.state.rectAreaLTC1,wt.ltc_2.value=H.state.rectAreaLTC2,wt.pointLights.value=H.state.point,wt.pointLightShadows.value=H.state.pointShadow,wt.hemisphereLights.value=H.state.hemi,wt.sunShadowMatrix.value=H.state.sunShadowMatrix,wt.sunShadowCascade.value=H.state.sunShadowCascade,wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,wt.spotLightMatrix.value=H.state.spotLightMatrix,wt.spotLightMap.value=H.state.spotLightMap,wt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=r0(w.state.lightProbeGridArray),z.currentProgram=Xt,z.uniformsList=null,Xt}function Hc(S,U,W,z,H){const lt=Rt.get(S),St=lt.currentProgram.id+","+z+","+H;let ct=lt.programVariants.get(St);return ct===void 0?(ct=Zi(S,U,W),lt.programVariants.set(St,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=z,lt.toneMapping=H),ct}function a0(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=fr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function o0(S,U){const W=Rt.get(S);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function Vc(S,U,W,z,H){U.isScene!==!0&&(U=We),Nt.resetTextureUnits();const lt=U.fog,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ct=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:qt.workingColorSpace,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Et=R.get(z.envMap||St,_t),Lt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!W.morphAttributes.position,Gt=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color;let se=Gn;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(se=T.toneMapping);const ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ue=ee!==void 0?ee.length:0,yt=Rt.get(z),ke=w.state.lights;if(ue===!0&&($e===!0||S!==j)){const re=S===j&&z.id===X;K.setState(z,S,re)}let Jt=!1,si=!1;z.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==ke.state.version||H.isBatchedMesh&&yt.batching===!1||!H.isBatchedMesh&&yt.batching===!0||H.isBatchedMesh&&yt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&yt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&yt.instancing===!1||!H.isInstancedMesh&&yt.instancing===!0||H.isSkinnedMesh&&yt.skinning===!1||!H.isSkinnedMesh&&yt.skinning===!0||H.isInstancedMesh&&yt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&yt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&yt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&yt.instancingMorph===!1&&H.morphTexture!==null||yt.envMap!==Et||z.fog===!0&&yt.fog!==lt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==K.numPlanes||yt.numIntersection!==K.numIntersection)||yt.vertexAlphas!==Lt||yt.vertexTangents!==Xt||yt.morphTargets!==wt||yt.morphNormals!==Gt||yt.morphColors!==fe||yt.morphTargetsCount!==Ue||yt.numLightProbeGrids!==r0(w.state.lightProbeGridArray)?Jt=!0:(yt.outputColorSpace!==ct||yt.toneMapping!==se)&&(si=!0):(Jt=!0,yt.__version=z.version);let Ne=yt.currentProgram;(Jt===!0||si===!0)&&(Ne=si===!0?Hc(z,U,H,ct,se):Zi(z,U,H),D&&z.isNodeMaterial&&D.onUpdateProgram(z,Ne,yt));let Rs=!1,qn=!1,ri=!1;const Yt=Ne.getUniforms(),Ae=yt.uniforms;if(at.useProgram(Ne.program)&&(Rs=!0,qn=!0,ri=!0),z.id!==X&&(X=z.id,qn=!0),Rs||j!==S){at.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Yt.setValue(F,"projectionMatrix",S.projectionMatrix),Yt.setValue(F,"viewMatrix",S.matrixWorldInverse);const ye=Yt.map.cameraPosition;ye!==void 0&&ye.setValue(F,an.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&Yt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Yt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,qn=!0,ri=!0)}if(yt.needsLights&&(ke.state.sunShadowMap.length>0&&Yt.setValue(F,"sunShadowMap",ke.state.sunShadowMap,Nt),ke.state.directionalShadowMap.length>0&&Yt.setValue(F,"directionalShadowMap",ke.state.directionalShadowMap,Nt),ke.state.spotShadowMap.length>0&&Yt.setValue(F,"spotShadowMap",ke.state.spotShadowMap,Nt),ke.state.pointShadowMap.length>0&&Yt.setValue(F,"pointShadowMap",ke.state.pointShadowMap,Nt)),H.isSkinnedMesh){Yt.setOptional(F,H,"bindMatrix"),Yt.setOptional(F,H,"bindMatrixInverse");const re=H.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Yt.setValue(F,"boneTexture",re.boneTexture,Nt))}H.isBatchedMesh&&(Yt.setOptional(F,H,"batchingTexture"),Yt.setValue(F,"batchingTexture",H._matricesTexture,Nt),Yt.setOptional(F,H,"batchingIdTexture"),Yt.setValue(F,"batchingIdTexture",H._indirectTexture,Nt),Yt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Yt.setValue(F,"batchingColorTexture",H._colorsTexture,Nt));const ln=W.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&P.update(H,W,Ne),(qn||yt.receiveShadow!==H.receiveShadow)&&(yt.receiveShadow=H.receiveShadow,Yt.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(Ae.envMapIntensity.value=U.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=vm()),qn){if(Yt.setValue(F,"toneMappingExposure",T.toneMappingExposure),yt.needsLights&&Wc(Ae,ri),lt&&z.fog===!0&&st.refreshFogUniforms(Ae,lt),st.refreshMaterialUniforms(Ae,z,gt,Tt,w.state.transmissionRenderTarget[S.id]),yt.needsLights&&yt.numLightProbeGrids>0){const re=y;let ye=0;for(const gn of w.state.lightProbeGridArray)gn.texture!==null&&(re.textures[ye]=gn.texture,re.min[ye]=gn.boundingBox.min,re.max[ye]=gn.boundingBox.max,re.resolution[ye]=gn.resolution,re.intensity[ye]=gn.intensity,ye++);for(const gn in re)re[gn].length=ye;Ae.probesSH.value=re.textures,Ae.probesMin.value=re.min,Ae.probesMax.value=re.max,Ae.probesResolution.value=re.resolution,Ae.probesIntensity.value=re.intensity}fr.upload(F,a0(yt),Ae,Nt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fr.upload(F,a0(yt),Ae,Nt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Yt.setValue(F,"center",H.center),Yt.setValue(F,"modelViewMatrix",H.modelViewMatrix),Yt.setValue(F,"normalMatrix",H.normalMatrix),Yt.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){const re=z.uniformsGroups;for(let ye=0,gn=re.length;ye<gn;ye++){const c0=re[ye];dt.update(c0,Ne),dt.bind(c0,Ne)}}return Ne}function Wc(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Xc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(S,U,W){const z=Rt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Rt.get(S.texture).__webglTexture=U,Rt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const W=Rt.get(S);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,W=0){J=S,Y=U,G=W;let z=null,H=!1,lt=!1;if(S){const ct=Rt.get(S);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),ft.copy(S.viewport),vt.copy(S.scissor),Vt=S.scissorTest,at.viewport(ft),at.scissor(vt),at.setScissorTest(Vt),X=-1;return}else if(ct.__webglFramebuffer===void 0)Nt.setupRenderTarget(S);else if(ct.__hasExternalTextures)Nt.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Lt=S.depthTexture;if(ct.__boundDepthTexture!==Lt){if(Lt!==null&&Rt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(S)}}const _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(lt=!0);const Et=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[U])?z=Et[U][W]:z=Et[U],H=!0):S.samples>0&&Nt.useMultisampledRTT(S)===!1?z=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?z=Et[W]:z=Et,ft.copy(S.viewport),vt.copy(S.scissor),Vt=S.scissorTest}else ft.copy(At).multiplyScalar(gt).round(),vt.copy(Qt).multiplyScalar(gt).round(),Vt=le;if(W!==0&&(z=I),at.bindFramebuffer(F.FRAMEBUFFER,z)&&at.drawBuffers(S,z),at.viewport(ft),at.scissor(vt),at.setScissorTest(Vt),H){const ct=Rt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ct.__webglTexture,W)}else if(lt){const ct=U;for(let _t=0;_t<S.textures.length;_t++){const Et=Rt.get(S.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,Et.__webglTexture,W,ct)}}else if(S!==null&&W!==0){const ct=Rt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,W)}X=-1};function l0(S){const U=Rt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=de.textureFormatReadable(S.format),U.__typeReadable=de.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,W,z,H,lt,St,ct=0){if(!(S&&S.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){const Et=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,_t);try{const Lt=S.textures[ct],Xt=Lt.format,wt=Lt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);const Gt=l0(Lt);if(Gt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&W>=0&&W<=S.height-H&&F.readPixels(U,W,z,H,it.convert(Xt),it.convert(wt),lt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,U,W,z,H,lt,St,ct=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(U>=0&&U<=S.width-z&&W>=0&&W<=S.height-H){const Et=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,_t);const Lt=S.textures[ct],Xt=Lt.format,wt=Lt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);const Gt=l0(Lt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(U,W,z,H,it.convert(Xt),it.convert(wt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Et);const se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sd(F,se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,fe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(fe),F.deleteSync(se),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,W=0){const z=Math.pow(2,-W),H=Math.floor(S.image.width*z),lt=Math.floor(S.image.height*z),St=U!==null?U.x:0,ct=U!==null?U.y:0;Nt.setTexture2D(S,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,St,ct,H,lt),at.unbindTexture()},this.copyTextureToTexture=function(S,U,W=null,z=null,H=0,lt=0){let St,ct,_t,Et,Lt,Xt,wt,Gt,fe;const se=S.isCompressedTexture?S.mipmaps[lt]:S.image;if(W!==null)St=W.max.x-W.min.x,ct=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Et=W.min.x,Lt=W.min.y,Xt=W.isBox3?W.min.z:0;else{const Yt=Math.pow(2,-H);St=Math.floor(S.width*Yt),ct=Math.floor(S.height*Yt),S.isDataArrayTexture?_t=se.depth:S.isData3DTexture?_t=Math.floor(se.depth*Yt):_t=1,Et=0,Lt=0,Xt=0}z!==null?(wt=z.x,Gt=z.y,fe=z.z):(wt=0,Gt=0,fe=0);const ee=it.convert(U.format),Ue=it.convert(U.type);let yt;U.isData3DTexture?(Nt.setTexture3D(U,0),yt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Nt.setTexture2DArray(U,0),yt=F.TEXTURE_2D_ARRAY):(Nt.setTexture2D(U,0),yt=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const ke=at.getParameter(F.UNPACK_ROW_LENGTH),Jt=at.getParameter(F.UNPACK_IMAGE_HEIGHT),si=at.getParameter(F.UNPACK_SKIP_PIXELS),Ne=at.getParameter(F.UNPACK_SKIP_ROWS),Rs=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,se.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,se.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),at.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),at.pixelStorei(F.UNPACK_SKIP_IMAGES,Xt);const qn=S.isDataArrayTexture||S.isData3DTexture,ri=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const Yt=Rt.get(S),Ae=Rt.get(U),ln=Rt.get(Yt.__renderTarget),re=Rt.get(Ae.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let ye=0;ye<_t;ye++)qn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,H,Xt+ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,lt,fe+ye)),F.blitFramebuffer(Et,Lt,Et+St,Lt+ct,wt,Gt,wt+St,Gt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Rt.has(S)){const Yt=Rt.get(S),Ae=Rt.get(U);at.bindFramebuffer(F.READ_FRAMEBUFFER,O),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let ln=0;ln<_t;ln++)qn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.__webglTexture,H,Xt+ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yt.__webglTexture,H),ri?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.__webglTexture,lt,fe+ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,lt),H!==0?F.blitFramebuffer(Et,Lt,Et+St,Lt+ct,wt,Gt,wt+St,Gt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):ri?F.copyTexSubImage3D(yt,lt,wt,Gt,fe+ln,Et,Lt,St,ct):F.copyTexSubImage2D(yt,lt,wt,Gt,Et,Lt,St,ct);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ri?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(yt,lt,wt,Gt,fe,St,ct,_t,ee,Ue,se.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(yt,lt,wt,Gt,fe,se.width,se.height,_t,ee,se.data):F.texSubImage3D(yt,lt,wt,Gt,fe,St,ct,_t,ee,Ue,se):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,lt,wt,Gt,St,ct,ee,Ue,se.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,lt,wt,Gt,se.width,se.height,ee,se.data):F.texSubImage2D(F.TEXTURE_2D,lt,wt,Gt,St,ct,ee,Ue,se);at.pixelStorei(F.UNPACK_ROW_LENGTH,ke),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Jt),at.pixelStorei(F.UNPACK_SKIP_PIXELS,si),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),at.pixelStorei(F.UNPACK_SKIP_IMAGES,Rs),lt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(yt),at.unbindTexture()},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&Nt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Nt.setTextureCube(S,0):S.isData3DTexture?Nt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Nt.setTexture2DArray(S,0):Nt.setTexture2D(S,0),at.unbindTexture()},this.resetState=function(){Y=0,G=0,J=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const Al="islandColony.showSigns",Mm=3e4,ga=()=>Math.floor(Math.random()*2**31);class Sm{constructor(t){N(this,"world");N(this,"modeV",{kind:"select"});N(this,"speedV",1);N(this,"sel",null);N(this,"pend",null);N(this,"roadDrag",null);N(this,"cover",null);N(this,"touch",!1);N(this,"showSigns",ph(Al,!0));N(this,"photoHour",null);N(this,"hud");N(this,"audio",new mh);N(this,"acc",0);N(this,"turned",null);N(this,"fixing",!1);N(this,"played");N(this,"session");N(this,"hiddenAt",0);N(this,"sinceSave",0);const e=h0(t);this.world=e??Gr.newGame(ga(),t),this.played=!!e,this.session=Ji(this.world)}get theme(){return gh[this.world.s.themeId]}mode(){return this.modeV}setMode(t){this.modeV=t,this.pend=null,this.fixing=!1,this.roadDrag=null,t.kind!=="select"&&(this.cover=null,this.sel=null),this.hud.refresh()}speed(){return this.speedV}setSpeed(t){this.speedV=t,this.hud.refresh()}selected(){return this.sel}select(t){var e;((e=this.pend)==null?void 0:e.kind)==="settle"&&!((t==null?void 0:t.kind)==="ship"&&t.id===this.pend.ship)&&(this.pend=null),this.sel=t,this.hud.refresh()}coverage(){return this.cover}setCoverage(t){t&&(this.sel=null,this.modeV.kind!=="select"&&this.setMode({kind:"select"})),this.cover=t,this.stale(),this.hud.refresh()}signsOn(){return this.showSigns}setSigns(t){this.showSigns=t;try{localStorage.setItem(Al,t?"1":"0")}catch{}this.stale()}sfx(t){this.audio.sfx(t)}audioLevel(t){return this.audio.settings[t]}setAudioLevel(t,e){this.audio.unlock(),this.audio.setLevel(t,e)}setPhoto(t){this.photoHour=t?this.hour():null,t&&(this.select(null),this.setCoverage(null)),this.stale()}photoAt(){return this.photoHour??0}setPhotoHour(t){this.photoHour=t}hour(){return this.photoHour??_h((this.world.s.tick+this.acc*d0/1e3)/Wl)}canTilt(){return!1}tilted(){return!1}toggleTilt(){}run(t){var i;let e=0;const n=this.world;if(this.speedV>0&&!this.hud.waiting&&!n.s.gameOver&&!((i=n.s.campaign)!=null&&i.dialogue)){this.acc+=t*this.speedV;const r=1e3/d0;let a=0;for(;this.acc>=r&&a<40;)n.tick(),this.acc-=r,a++;a>=40&&(this.acc=0),e=Math.min(.25,t/1e3)*this.speedV}if(n.events.length){for(const r of n.events){this.hud.onEvent(r);const a=vh(r);a&&this.audio.sfx(a)}n.events=[]}return this.sinceSave+=t,this.sinceSave>Mm&&this.save(),e}save(){if(this.played){u0(this.world.s.themeId,this.world);const t=Ji(this.world);t.tick>this.session.tick&&xh(this.world.s.themeId,{from:this.session,to:t,at:Date.now(),news:this.hud.newsTexts()})}this.sinceSave=0}watchPage(t){window.addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){this.save(),this.hiddenAt=Date.now();return}t();const e=this.played&&this.hiddenAt&&Date.now()-this.hiddenAt>Mh&&!this.hud.titleOpen?Sh(this.world.s.themeId):null;e&&(this.hud.showRecap(e),this.session=Ji(this.world)),this.hiddenAt=0})}progress(t){return t!==this.world.s.themeId?$c(t):this.played?{day:this.world.day(),population:this.world.population()}:null}newGame(t,e=this.world.s.themeId){e!==this.world.s.themeId&&this.save(),Kc(e),this.open(Gr.newGame(ga(),e,t))}switchWorld(t){if(t===this.world.s.themeId){f0(t);return}this.save(),this.open(h0(t)??Gr.newGame(ga(),t))}loadSlot(t){const e=Zc(this.world.s.themeId,t);return!e||e.s.themeId!==this.world.s.themeId?!1:(this.open(e),!0)}growIslands(){if(!yh(this.world))return 0;const t=this.world.s.themeId,e=Array.from({length:Jc},(i,r)=>r+1).find(i=>!Qc(t,i))??0,n=e&&jc(t,e,this.world)?e:0;return this.open(wh(this.world)),n}open(t){if(this.world=t,this.played=!0,f0(t.s.themeId),!this.shows(t.s.themeId)){this.session=Ji(t),u0(t.s.themeId,t),this.played=!1,this.reopen();return}this.session=Ji(t),this.cover=null,this.sel=null,this.acc=0,this.hud.worldChanged(),this.changed(),this.setMode({kind:"select"}),this.save()}currentIsland(){var a,o;const t=this.world;if(((a=this.sel)==null?void 0:a.kind)==="building"){const l=t.building(this.sel.id);if(l&&l.owner===ae)return t.islandOf(l)}if(((o=this.sel)==null?void 0:o.kind)==="ship"){const l=t.ship(this.sel.id),c=l?t.dockedIsland(l):-1;if(c>=0)return c}const e=this.middle(),n=t.islandAt(Math.floor(e.x),Math.floor(e.y));if(n>=0&&t.colony(n))return n;let i=t.s.home,r=1/0;for(const l of t.s.colonies){const c=t.islandCentre(l.island),h=Math.hypot(c.x-e.x,c.y-e.y);h<r&&(r=h,i=l.island)}return i}doFix(t){const e=this.world;if(t.kind==="panel"||t.kind==="locked")return;const n=e.building(t.id);if(!n)return;const i=(a,o)=>{this.focus(a-1,o-1),this.hud.refresh()};if(t.kind==="select"){this.select({kind:"building",id:n.id}),this.focus(n.x,n.y);return}if(t.kind==="move"){this.setMode({kind:"move",id:n.id,type:n.type}),this.focus(n.x,n.y);return}if(t.kind==="road"){const a=e.roadToJoin(n.id);if(!a){this.focus(n.x,n.y),this.hud.toast(e.isConnected(n.id)?"It is joined now.":"A road can’t get there. Try moving the building.");return}this.setMode({kind:"build",type:"road"}),this.pend={kind:"road",...a},this.fixing=!0,i((a.from.x+a.to.x+1)/2,(a.from.y+a.to.y+1)/2);return}const r=bh(e,t.type,e.islandOf(n),t.id);if(this.setMode({kind:"build",type:t.type}),!r){this.hud.toast("There is no good free spot for it here. Clear some room, or pick a place yourself."),this.focus(n.x,n.y);return}this.planAt(t.type,r.x,r.y),this.fixing=!0,i(r.x+we[t.type].w/2,r.y+we[t.type].h/2)}planAt(t,e,n,i){const r=i?this.world.building(i):void 0;this.pend={kind:"building",type:t,x:e,y:n,move:i,turn:r?r.facing??0:this.turned??this.facing(t,e,n)}}slidePlan(t){var n;if(((n=this.pend)==null?void 0:n.kind)!=="building")return;const e=this.world.anchorFor(this.pend.type,t.x,t.y);e.x===this.pend.x&&e.y===this.pend.y||(this.pend={...this.pend,x:e.x,y:e.y,turn:this.pend.move||this.turned!==null?this.pend.turn:this.facing(this.pend.type,e.x,e.y)},this.hud.refresh())}canTurn(){var n;const t=this.pend,e=((n=this.sel)==null?void 0:n.kind)==="building"?this.world.building(this.sel.id):void 0;return(t==null?void 0:t.kind)==="building"?this.turnable(t.type,t.move?this.world.building(t.move):void 0):!!e&&e.owner===ae&&this.turnable(e.type,e)}turn(){var t;if(this.canTurn()){if(((t=this.pend)==null?void 0:t.kind)==="building")this.pend={...this.pend,turn:this.pend.turn+1},this.pend.move||(this.turned=this.pend.turn%4);else if(this.sel){const e=this.world.building(this.sel.id);e.facing=((e.facing??0)+1)%4}this.hud.refresh()}}undo(){const t=this.world.undoable();if(!t||!this.world.undo())return;const e=this.theme.buildings[t.type].name;this.sel=null,this.audio.sfx("demolish"),this.hud.toast(t.kind==="move"?`The ${e} is back where it was.`:`Took back the ${e}${t.n>1?` (${t.n})`:""}. You got the full price back.`),this.hud.refresh()}isRoadMode(){return this.modeV.kind==="build"&&this.modeV.type==="road"}cancelOrExit(){if(this.pend){this.cancelPending();return}this.setMode({kind:"select"}),this.select(null)}insidePending(t){const e=this.pend;if(!e||e.kind!=="building")return!1;const n=we[e.type],i=n.w===1?.6:.25;return t.x>=e.x-i&&t.x<e.x+n.w+i&&t.y>=e.y-i&&t.y<e.y+n.h+i}buildRoad(t,e){const n=this.world,i=n.roadRoute(t,e);if(!i)return this.hud.toast("A road can’t reach there."),this.audio.sfx("error"),0;let r=0;return n.asOneStep("road",t.x,t.y,()=>{var a;for(const o of i.tiles){if(((a=n.buildingAt(o.x,o.y))==null?void 0:a.type)==="road")continue;const l=n.place("road",o.x,o.y);if(l.ok)r++;else{this.hud.toast(Qi(this.theme,l.code,l.good)),this.audio.sfx("error");break}}}),r&&(this.audio.sfx("build"),this.hud.refresh()),r}pending(){const t=this.pend,e=this.world;if(!t)return null;if(t.kind==="settle"){const r=e.ship(t.ship);return r?{kind:"settle",ok:!0,island:t.island,ship:r.id}:null}if(t.kind==="road"){const r=e.roadRoute(t.from,t.to),a=((r==null?void 0:r.newTiles)??0)*(we.road.cost.gold??0);return{kind:"road",ok:!!r&&r.newTiles>0&&e.s.gold>=a,tiles:(r==null?void 0:r.newTiles)??0,cost:{gold:a},reason:r?e.s.gold<a?`Not enough ${this.theme.gold}.`:void 0:"A road can’t reach there."}}const n=t.move?e.building(t.move):void 0;if(t.move&&!n)return null;const i=n?e.canMove(n.id,t.x,t.y):e.canPlace(t.type,t.x,t.y);return{kind:"building",type:t.type,ok:i.ok,move:!!n,cost:n?{}:we[t.type].cost,reason:i.ok?void 0:Qi(this.theme,i.code,i.good),efficiency:e.estimateEfficiency(t.type,t.x,t.y,n),homes:we[t.type].serviceRadius?e.homesInReach(t.type,t.x,t.y,n==null?void 0:n.level).length:null,island:e.islandAt(t.x,t.y),warn:g0(e,this.theme,t.type,t.x,t.y,t.move)}}confirmPending(){const t=this.pend,e=this.world;if(t){if(t.kind==="settle")this.pend=null,e.settle(t.ship,t.x,t.y)?this.hud.toast(`Setting sail for ${this.hud.islandLabel(t.island)}.`):(this.hud.toast("Your ship can’t land there any more."),this.audio.sfx("error"));else if(t.kind==="road"){if(this.pend=null,this.buildRoad(t.from,t.to),this.fixing){this.setMode({kind:"select"});return}}else if(t.move){const n=e.building(t.move),i=e.move(t.move,t.x,t.y);if(this.audio.sfx(i.ok?"build":"error"),!i.ok){this.hud.toast(Qi(this.theme,i.code,i.good));return}n&&(n.facing=t.turn%4),this.setMode({kind:"select"});return}else{const n=e.place(t.type,t.x,t.y);if(this.audio.sfx(n.ok?"build":"error"),!n.ok){this.hud.toast(Qi(this.theme,n.code,n.good));return}if(e.building(n.id).facing=t.turn%4,this.pend=null,t.type==="depot"||this.fixing){const i=this.fixing&&we[t.type].kind!=="shipyard"&&!e.isConnected(n.id);this.setMode({kind:"select"}),i&&e.roadToJoin(n.id)&&this.doFix({kind:"road",id:n.id});return}}this.hud.refresh()}}askSettle(t,e,n){const i=this.world.settleSpot(t,e,n);return i?(this.pend={kind:"settle",ship:t,x:i.x+.5,y:i.y+.5,island:i.island},this.hud.refresh(),!0):!1}cancelPending(){if(this.pend=null,this.fixing){this.setMode({kind:"select"});return}this.hud.refresh()}tap(t,e){var h,f,u,d,m;const n=this.world,i=this.modeV,r={x:Math.floor(t.x),y:Math.floor(t.y)};if(i.kind==="build"){if(i.type==="road"){if(!this.touch){this.buildRoad(r,r);return}const p=this.pend;this.pend=(p==null?void 0:p.kind)==="road"?{kind:"road",from:p.from,to:r}:{kind:"road",from:r,to:r},this.hud.refresh();return}const x=n.anchorFor(i.type,t.x,t.y);if(!this.touch&&!this.pend){const p=g0(n,this.theme,i.type,x.x,x.y),g=this.turned??this.facing(i.type,x.x,x.y),_=n.place(i.type,x.x,x.y);this.audio.sfx(_.ok?"build":"error"),_.ok&&(n.building(_.id).facing=g),_.ok?p?this.hud.toast(p):i.type==="depot"&&this.setMode({kind:"select"}):this.hud.toast(Qi(this.theme,_.code,_.good)),this.hud.refresh();return}if(this.insidePending(t)){this.confirmPending();return}this.planAt(i.type,x.x,x.y),this.hud.refresh();return}if(i.kind==="move"){if(this.insidePending(t)){this.confirmPending();return}const x=n.anchorFor(i.type,t.x,t.y),p=((h=this.pend)==null?void 0:h.kind)==="building"?this.pend.turn:void 0;this.planAt(i.type,x.x,x.y,i.id),p!==void 0&&((f=this.pend)==null?void 0:f.kind)==="building"&&(this.pend.turn=p),this.hud.refresh();return}const a=e??(n.isSeen(r.x,r.y)?n.buildingAt(r.x,r.y):void 0);if(i.kind==="demolish"){if(!a||a.owner!==ae)return;if(a.type==="depot"){this.hud.toast("The depot cannot be demolished.");return}const x=()=>{n.demolish(a.id)&&this.audio.sfx("demolish")};a.type==="road"?x():this.hud.askDemolish(a,x);return}const o=n.shipAt(t.x,t.y);if(o){const x=((u=this.sel)==null?void 0:u.kind)==="ship"?n.ship(this.sel.id):void 0;if((x==null?void 0:x.owner)===ae&&x.type==="warship"&&(o.type==="raider"||o.type==="rivalWarship")&&n.moveShip(x.id,Math.round(o.x),Math.round(o.y))){this.hud.toast(o.type==="raider"&&((d=n.s.raider)==null?void 0:d.status)==="demand"?"Sailing up to them. The fight starts once you refuse to pay.":"Sailing in to fight."),this.hud.refresh();return}this.select({kind:"ship",id:o.id});return}const l=((m=this.sel)==null?void 0:m.kind)==="ship"?n.ship(this.sel.id):void 0;if(l&&n.battleOf(l)){this.hud.toast("Its soldiers are fighting ashore. Retreat first to sail away.");return}if(l&&l.owner===ae){this.pend=null;const x=(p,g,_)=>n.moveShip(l.id,p,g)?(this.hud.toast(_),this.hud.refresh(),!0):!1;if((a==null?void 0:a.type)==="depot"&&a.owner===ae){if(x(a.x,a.y,`Sailing to ${this.hud.islandLabel(n.islandOf(a))}.`))return}else if(!a||a.type==="road"){if(this.askSettle(l.id,t.x,t.y))return;const p=n.isSeen(r.x,r.y)?n.islandAt(r.x,r.y):-1,g=p>=0&&!n.colony(p)&&!n.rivalOn(p);if(x(t.x,t.y,g&&l.type!=="trader"?`Sailing there. Only a ${this.theme.ships.trader.name} can settle a new island.`:"Sailing there."))return;if(n.isSea(r.x,r.y)){this.hud.toast("Your ship can’t find a way there.");return}}}if(!a&&!this.sel){const x=So(n),p=(_,E)=>!!_&&Math.hypot(_.x+.5-t.x,_.y+.5-t.y)<E,g=p(x.mystery,1.6)?"Something is glowing under the water. Sail a ship there to find out what.":p(x.captain.hideout,1.8)?`The raiders’ hideout. Sail a ${this.theme.ships.warship.name} with soldiers next to it and attack.`:x.treasure&&x.treasure.clue>=3&&p(x.treasure,1.4)?"The treasure is buried here. Send any ship close by.":x.finds.some(_=>!_.done&&n.isSeen(_.x,_.y)&&p(_,1.5))?"There is something here. Sail any ship close to this shore to look.":"";if(g){this.hud.toast(g);return}}const c=!a&&!this.sel&&n.isSea(r.x,r.y)?this.nameAt(t):-1;if(c>=0){this.hud.askRename(c);return}this.select(a&&a.type!=="road"?{kind:"building",id:a.id}:null)}}const ym={v:7957,i:34221,box:1.5},wm={v:7503,i:40086,box:1.5},bm={v:3473,i:16803,box:1.5},Em={v:4056,i:18483,box:1.5},Tm={fountain:ym,garden:wm,lantern:bm,statue:Em},Am=""+new URL("decor-DORLDSMt.bin",import.meta.url).href,Rm=""+new URL("kinds-coast-D2KnszJZ.bin",import.meta.url).href,Cm={file:"coast_barracks_l1.c5dbf710",w:512,h:640,v:420,high:.75,small:[[-.398,.002,-.688,2,262,68,90,.5,.9009,.4972],[.062,.004,-.636,74,262,71,90,.5,.8969,.4972],[.203,0,.242,2,457,48,34,.5,.8082,.1878],[-.068,0,.619,2,415,59,38,.5,.9737,.2099],[-.488,0,.543,369,262,62,64,.5,.9844,.3536],[.367,0,.43,2,594,22,25,.5,.92,.1381],[.279,.003,-.451,482,561,20,28,.5,.8871,.1547],[.209,0,-.299,28,594,23,25,.5,.8592,.1381],[-.144,.001,-.294,162,356,42,52,.5,.8885,.2873],[.601,.003,.466,452,356,53,40,.5,.822,.221]]},Pm={file:"coast_barracks_l2.6681144e",w:640,h:736,v:948,high:.914,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,65,473,48,34,.5,.8082,.1878],[-.068,0,.619,2,473,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,163,623,22,25,.5,.92,.1381],[.279,.003,-.451,108,623,20,28,.5,.8871,.1547],[.209,0,-.299,189,623,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,132,623,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.344,.855,-.063,337,333,38,46,.1053,.9783,.2541]]},Lm={file:"coast_barracks_l3.0d8900c3",w:640,h:736,v:1062,high:1.097,small:[[-.398,.002,-.688,369,2,68,90,.5,.9009,.4972],[.062,.004,-.636,441,2,71,90,.5,.8969,.4972],[.203,0,.242,2,471,48,34,.5,.8082,.1878],[-.068,0,.619,489,428,59,38,.5,.9737,.2099],[-.488,0,.543,244,262,62,64,.5,.9844,.3536],[.367,0,.43,189,617,22,25,.5,.92,.1381],[.279,.003,-.451,559,581,20,28,.5,.8871,.1547],[.209,0,-.299,215,617,23,25,.5,.8592,.1381],[-.089,.002,-.301,310,262,34,52,.5,.9069,.2873],[-.194,.004,.108,374,262,38,50,.5,.8936,.2762],[.499,.002,-.714,158,617,27,26,.5,.8462,.1436],[.61,.001,.476,416,262,58,48,.5,.8392,.2652],[.648,1.104,-.07,583,581,35,28,.1143,.9643,.1547]]},Dm={file:"coast_bathhouse_l1.9908c04f",w:512,h:640,v:654,high:.804,small:[[-.023,.002,-.548,220,332,34,42,.5,.8848,.232],[-.162,.001,-.577,217,547,25,29,.5,.8703,.1602],[-.003,.003,-.404,246,547,20,23,.5,.8626,.1271],[.416,.001,-.53,434,506,49,34,.5,.8047,.1878]]},Im={file:"coast_bathhouse_l2.3d5aab55",w:576,h:672,v:756,high:1.029,small:[[-.159,.002,-.669,304,2,52,81,.5,.9136,.4475],[-.116,.002,-.454,73,597,18,23,.5,.873,.1271],[.377,.004,-.306,366,262,46,50,.5,.8744,.2762],[.641,.001,-.336,223,556,16,24,.5,.8883,.1326],[.767,.004,-.228,416,262,46,50,.5,.8744,.2762],[.588,.001,.095,526,597,25,19,.5,.8021,.105],[.81,0,.252,198,624,16,18,.5,.8511,.0994],[.506,.294,.779,481,597,41,20,.5,.716,.1105],[-.317,0,-.816,95,597,18,21,.5,.861,.116],[.91,.37,-.402,199,556,20,35,.5,.9429,.1933]]},Um={file:"coast_bathhouse_l3.daf6603c",w:640,h:672,v:864,high:1.033,small:[[-.822,0,-.596,132,580,23,26,.5,.8646,.1436],[-.803,.003,-.486,294,610,20,19,.5,.8337,.105],[-.807,.004,-.162,416,468,30,36,.5,.8789,.1989],[-.808,.002,.402,59,468,34,37,.5,.8692,.2044],[-.834,.004,.623,11,468,30,38,.5,.8853,.2099],[.05,.055,-.421,159,580,17,23,.5,.8783,.1271],[.098,.001,-.348,318,610,16,19,.5,.8589,.105],[.188,.002,-.306,568,580,18,21,.5,.861,.116],[.376,.003,.866,97,468,28,37,.5,.8886,.2044],[.508,.001,.859,575,468,24,35,.5,.896,.1933],[.675,.002,.837,82,510,27,31,.5,.871,.1713],[.025,.003,.842,180,580,20,23,.5,.8626,.1271],[.12,.003,.86,590,580,19,21,.5,.8552,.116],[-.55,.001,.863,449,262,42,52,.5,.8885,.2873],[-.226,0,.875,188,362,40,51,.5,.891,.2817],[.672,1.091,-.672,271,547,61,28,.0656,.9643,.1547]]},Nm={file:"coast_clinic_l1.919e74f3",w:576,h:672,v:285,high:.887,small:[[-.818,0,-.201,80,568,23,23,.5,.847,.1271],[-.827,.002,-.102,174,568,18,17,.5,.8282,.0939],[-.684,.004,.29,491,512,29,39,.5,.8913,.2154],[.112,0,.002,57,568,19,24,.5,.8733,.1326],[.208,.003,.839,129,568,20,21,.5,.8495,.116],[.563,.002,.851,107,568,18,23,.5,.873,.1271],[-.586,.07,-.098,153,568,17,21,.5,.8667,.116],[-.649,.069,-.097,196,568,15,15,.5,.8293,.0829],[-.086,.069,-.023,354,512,42,40,.5,.855,.221],[-.035,.073,.578,298,450,71,55,.5,.8313,.3038],[.719,.804,-.438,2,568,51,31,.0784,.9677,.1713]]},Fm={file:"coast_clinic_l2.451b36d0",w:640,h:736,v:537,high:1.161,small:[[-.826,0,-.193,249,617,23,23,.5,.847,.1271],[-.835,.002,-.095,223,649,18,17,.5,.8282,.0939],[-.688,0,.293,445,568,29,39,.5,.8913,.2154],[.104,0,.009,226,617,19,24,.5,.8733,.1326],[.201,.003,.846,178,649,20,21,.5,.8495,.116],[.556,.002,.859,276,617,18,23,.5,.873,.1271],[-.593,.07,-.09,202,649,17,21,.5,.8667,.116],[-.657,.069,-.089,245,649,15,15,.5,.8293,.0829],[-.094,.069,-.016,308,568,42,40,.5,.855,.221],[-.042,.073,.585,487,450,71,55,.5,.8313,.3038],[-.91,.001,-.387,50,568,58,42,.5,.8162,.232],[.711,.804,-.43,478,568,51,31,.0784,.9677,.1713]]},Om={file:"coast_clinic_l3.aa185f3d",w:640,h:768,v:801,high:1.161,small:[[-.811,0,-.209,527,617,23,23,.5,.847,.1271],[-.819,.002,-.11,574,658,18,17,.5,.8282,.0939],[-.672,0,.277,596,568,29,39,.5,.8913,.2154],[.119,0,-.006,504,617,19,24,.5,.8733,.1326],[.216,.003,.831,410,658,20,21,.5,.8495,.116],[.571,.002,.843,554,617,18,23,.5,.873,.1271],[-.078,.069,-.031,458,568,42,40,.5,.855,.221],[.063,0,.48,487,450,71,55,.5,.8313,.3038],[-.894,.001,-.403,137,568,58,42,.5,.8162,.232],[.727,.804,-.445,149,617,51,30,.0784,.9667,.1657]]},Bm={file:"coast_depot_l2.929c0e25",w:640,h:640,v:534,high:1.107,small:[[-.483,.003,.116,312,511,28,31,.5,.8671,.1713],[-.306,.001,.138,124,463,41,42,.5,.8648,.232],[-.055,.004,.122,384,511,21,29,.5,.8869,.1602],[.059,.002,.144,154,511,26,32,.5,.8788,.1768],[.217,.004,.143,120,511,30,33,.5,.8679,.1823],[.437,.115,.141,12,549,18,22,.5,.8673,.1215],[.535,.113,.161,489,511,16,24,.5,.8883,.1326],[.428,.114,.337,509,511,24,24,.5,.8483,.1326],[.538,.115,.556,2,511,34,34,.5,.8576,.1878],[.689,.115,.534,398,463,27,40,.5,.9,.221],[.698,.116,.794,40,511,36,34,.5,.8506,.1878],[.463,.117,.826,184,511,44,32,.5,.8113,.1768],[-.381,.115,.623,537,511,26,24,.5,.8383,.1326],[-.148,.115,.636,334,2,67,103,.5,.9146,.569],[-.102,1.104,-.383,65,408,49,47,.0816,.9787,.2596]]},km={file:"coast_depot_l3.c3b9e3fa",w:640,h:736,v:903,high:1.462,small:[[.784,.129,.732,262,2,82,117,.5,.9094,.6463],[-.696,.004,-.753,42,640,21,24,.5,.8633,.1326],[-.517,.001,-.792,67,640,17,24,.5,.8833,.1326],[-.733,.004,-.619,82,604,22,27,.5,.8741,.1492],[-.767,.003,-.058,154,640,19,22,.5,.8618,.1215],[-.682,.004,.104,88,640,22,24,.5,.8583,.1326],[-.559,.004,.149,110,553,29,42,.5,.899,.232],[-.549,.004,.268,142,604,22,26,.5,.8692,.1436],[-.498,.001,.369,168,604,25,26,.5,.8554,.1436],[-.158,0,.182,537,553,54,34,.5,.7871,.1878],[-.238,.129,.863,2,604,50,32,.5,.7888,.1768],[.392,.129,.901,263,553,49,40,.5,.834,.221],[.713,.133,.315,197,604,29,25,.5,.8304,.1381],[.703,.133,.508,108,604,30,27,.5,.8385,.1492],[.309,.133,.566,56,604,22,29,.5,.8828,.1602],[.199,1.422,-.441,316,553,39,39,.1026,.9744,.2154]]},zm={file:"coast_farm_l2.96a7da2f",w:640,h:736,v:732,high:1.21,small:[[-.539,.004,.199,82,578,39,40,.5,.864,.221],[-.722,.002,.191,193,624,34,28,.5,.8271,.1547],[.101,.004,.184,330,578,29,33,.5,.8715,.1823],[-.133,.003,.684,289,578,37,34,.5,.8471,.1878],[-.643,0,.701,396,517,71,44,.5,.9773,.2431],[.018,.002,.649,529,360,85,74,.5,.8519,.4088],[-.11,.002,.489,471,517,27,44,.5,.9091,.2431],[-.699,1.014,-.418,502,517,48,43,.9167,.9767,.2375]]},Gm={file:"coast_farm_l3.79385731",w:640,h:768,v:870,high:1.238,small:[[-.539,.004,.199,196,542,39,40,.5,.864,.221],[-.758,0,.227,38,626,36,28,.5,.9643,.1547],[.093,.004,.192,391,542,29,34,.5,.8753,.1878],[-.129,0,.68,212,589,37,33,.5,.8424,.1823],[.011,.002,.657,189,461,85,74,.5,.8519,.4088],[-.103,.002,.481,602,461,27,44,.5,.9091,.2431],[.637,.982,-.41,2,542,46,43,.087,.9767,.2375]]},Hm={file:"coast_fibreFarm_l2.c4482a58",w:576,h:704,v:522,high:1.171,small:[[-.84,.004,-.757,439,506,29,46,.5,.9078,.2541],[-.803,.003,-.611,499,559,28,32,.5,.8712,.1768],[-.793,.001,-.192,143,600,24,30,.5,.8787,.1657],[-.779,.001,-.085,109,635,17,20,.5,.86,.1105],[-.673,.003,.005,419,600,19,21,.5,.8552,.116],[-.874,.002,.601,443,439,60,52,.5,.8469,.2873],[-.59,.003,.618,45,559,37,36,.5,.8556,.1989],[-.848,.003,.86,528,506,37,39,.5,.8667,.2154],[-.166,.004,.01,365,600,22,24,.5,.8583,.1326],[-.14,.001,.429,391,600,24,23,.5,.8417,.1271],[.549,.001,.447,278,600,25,29,.5,.8703,.1602],[.059,.001,.863,307,600,24,28,.5,.87,.1547],[.204,.002,.866,335,600,26,28,.5,.8614,.1547],[.574,.004,.859,2,559,39,37,.5,.853,.2044],[.819,.003,.872,442,600,19,21,.5,.8552,.116],[-.554,.002,.015,86,559,18,36,.5,.9189,.1989],[-.511,.002,.901,472,506,52,42,.5,.8333,.232],[.058,.003,.22,242,506,69,49,.5,.8155,.2707],[.059,.001,.66,315,506,74,48,.5,.7992,.2652],[.54,.001,.64,393,506,42,47,.5,.8766,.2596]]},Vm={file:"coast_fibreFarm_l3.56c067c5",w:640,h:704,v:732,high:1.253,small:[[-.802,.002,-.764,69,350,51,62,.5,.889,.3425],[-.849,.001,-.592,558,524,33,31,.5,.8477,.1713],[-.858,.004,-.4,595,524,30,31,.5,.8594,.1713],[-.836,0,-.203,484,524,32,33,.5,.8606,.1823],[-.656,0,-.508,440,524,40,34,.5,.8365,.1878],[-.616,.002,-.36,379,599,18,22,.5,.8673,.1215],[-.565,.004,-.107,322,599,22,23,.5,.8522,.1271],[-.418,0,-.051,319,420,48,44,.5,.8518,.2431],[-.205,0,-.057,401,599,23,22,.5,.84,.1215],[.148,.003,-.034,570,626,19,19,.5,.84,.105],[.156,.003,.192,329,565,37,25,.5,.792,.1381],[.147,.001,.592,247,524,49,36,.5,.8156,.1989],[.366,.002,.856,348,599,27,23,.5,.8261,.1271],[.527,.004,.875,352,524,39,35,.5,.8446,.1933],[.719,.002,.898,370,565,26,25,.5,.8448,.1381],[-.859,.002,.32,520,524,34,32,.5,.8488,.1768],[-.607,.002,.4,264,420,51,45,.5,.8471,.2486],[-.908,.001,.568,395,524,41,35,.5,.8377,.1933],[-.854,.004,.823,422,420,46,43,.5,.854,.2375],[-.653,.004,.852,371,420,47,44,.5,.8545,.2431],[-.465,.004,.743,2,350,63,66,.5,.8739,.3646],[-.258,0,.875,400,565,32,25,.5,.816,.1381],[.359,1.199,-.5,300,524,48,36,.0833,.9722,.1989]]},Wm={file:"coast_fireStation_l1.0e86e874",w:576,h:608,v:486,high:1.533,small:[[.031,.714,-.313,350,432,56,46,.5,.9783,.2541],[-.582,.001,-.45,262,2,66,154,.5,.9436,.8507],[-.699,.004,.242,234,262,97,80,.5,.845,.4419],[-.603,.001,.56,477,432,33,41,.5,.8849,.2265],[-.436,0,-.311,179,500,33,40,.5,.975,.221],[-.426,.005,.703,464,500,31,34,.5,.8682,.1878],[-.225,.003,.718,424,500,36,35,.5,.8549,.1933],[.44,.002,.79,282,353,85,75,.5,.8539,.4143],[-.09,1.518,-.105,410,432,63,46,.0635,.9783,.2541]]},Xm={file:"coast_fireStation_l2.b46d3bce",w:576,h:672,v:648,high:1.765,small:[[-.666,.005,-.318,262,2,56,184,.5,.9593,1.0165],[-.297,.005,.066,281,262,31,87,.5,.9485,.4806],[-.604,.003,-.146,340,262,36,84,.5,.9395,.464],[-.25,.004,.129,160,563,21,26,.5,.8738,.1436],[-.349,.001,.376,434,507,25,29,.5,.8703,.1602],[-.161,.079,.329,168,594,19,21,.5,.8552,.116],[-.325,.003,.493,191,594,19,21,.5,.8552,.116],[.485,.001,.507,137,440,66,60,.5,.8553,.3315],[.871,.004,.281,207,440,39,59,.5,.9078,.3259],[.499,.002,.833,56,359,85,74,.5,.8519,.4088],[.291,.542,-.209,551,563,19,23,.5,.9565,.1271],[.375,.542,-.188,318,507,22,34,.5,.9706,.1878],[.5,.542,-.156,408,507,22,31,.5,.9677,.1713],[.098,1.678,-.34,463,507,50,29,.08,.9655,.1602]]},qm={file:"coast_fireStation_l3.95d96c3f",w:640,h:672,v:900,high:1.607,small:[[-.844,.004,.176,2,451,47,43,.5,.8512,.2375],[-.881,.005,.561,540,397,56,44,.5,.83,.2431],[-.881,0,-.608,484,574,15,19,.5,.8653,.105],[-.894,.001,-.356,486,397,50,46,.5,.853,.2541],[.243,.001,.843,134,599,16,18,.5,.8511,.0994],[.326,0,.849,277,599,15,17,.5,.8494,.0939],[.539,.004,.856,315,599,13,16,.5,.855,.0884],[.642,.004,.85,332,599,14,15,.5,.8373,.0829],[-.345,.001,.865,441,536,41,27,.5,.7896,.1492],[-.48,0,-.105,438,574,20,20,.5,.95,.1105],[-.477,0,.023,462,574,18,20,.5,.95,.1105],[-.479,0,.146,290,574,19,21,.5,.9524,.116],[-.48,0,.27,313,574,20,21,.5,.9524,.116],[-.479,0,.381,154,599,19,18,.5,.9444,.0994],[-.169,.002,.29,20,536,59,34,.5,.7694,.1878],[.134,.004,-.049,486,536,30,26,.5,.8323,.1436],[.361,0,-.115,296,599,15,17,.5,.8494,.0939],[.414,.395,-.352,267,536,50,32,.5,.9688,.1768],[-.686,.395,-.592,529,536,21,23,.5,.9565,.1271],[-.563,.395,-.578,554,536,18,23,.5,.9565,.1271],[.541,.395,-.1,53,451,41,42,.5,.9286,.232],[.59,.395,.184,397,451,42,35,.5,.9143,.1933],[.203,.395,-.328,337,574,16,21,.5,.9524,.116],[-.529,.395,-.217,357,574,17,21,.5,.9524,.116],[-.211,1.601,-.414,98,451,49,42,.0816,.9762,.232]]},Ym={file:"coast_fishery_l2.65549b09",w:576,h:640,v:594,high:.947,small:[[-.42,.001,-.381,182,403,49,51,.5,.8698,.2817],[-.854,.004,.01,222,459,46,48,.5,.8692,.2652],[-.735,.004,-.637,262,2,97,102,.5,.8784,.5635],[-.881,.004,-.377,432,511,38,29,.5,.8166,.1602],[-.293,.004,-.195,526,459,21,41,.5,.92,.2265],[.248,0,-.041,235,403,23,50,.5,.9296,.2762],[-.175,.003,-.028,514,511,36,28,.5,.8186,.1547],[-.303,.004,-.08,293,555,22,20,.5,.83,.1105],[.46,.003,.466,240,555,19,21,.5,.8552,.116],[.665,.002,.812,2,403,68,52,.5,.8285,.2873],[-.816,.001,.425,376,262,58,61,.5,.8734,.337],[-.865,.004,.623,2,511,64,40,.5,.789,.221],[-.733,.004,.772,72,555,22,24,.5,.8583,.1326],[-.859,.002,.804,263,555,26,21,.5,.8152,.116],[-.183,0,.746,438,341,90,54,.5,.7859,.2983],[.656,.906,-.531,474,511,36,29,.1111,.9655,.1602]]},$m={file:"coast_fishery_l3.b9c8f7f1",w:576,h:672,v:726,high:1.228,small:[[.785,.657,-.34,129,348,58,67,.5,.9104,.3701],[-.829,.002,-.714,492,262,51,75,.5,.9083,.4143],[-.539,.004,-.722,78,348,47,69,.5,.9072,.3812],[-.364,.002,-.686,2,423,35,55,.5,.9098,.3038],[-.756,.004,-.158,408,262,80,76,.5,.8637,.4198],[-.748,.004,.178,2,348,72,71,.5,.8676,.3922],[-.827,.002,.398,388,423,60,44,.5,.8191,.2431],[-.861,.001,.552,297,566,17,21,.5,.8667,.116],[-.799,.003,.768,452,423,62,44,.5,.8136,.2431],[-.522,.004,.78,191,348,80,65,.5,.8406,.3591],[-.099,.001,-.045,476,529,25,25,.5,.8496,.1381],[.06,.003,-.076,318,566,20,21,.5,.8495,.116],[-.079,.004,-.214,538,482,29,34,.5,.8753,.1878],[-.13,.001,-.358,140,423,17,50,.5,.944,.2762],[-.231,.003,-.663,182,566,19,24,.5,.8733,.1326],[.371,.001,-.059,269,566,24,23,.5,.8417,.1271],[.502,.001,-.022,228,529,33,31,.5,.8477,.1713],[.368,.002,.374,390,529,34,28,.5,.8271,.1547],[.545,.001,.396,345,529,41,30,.5,.8107,.1657],[.829,.003,.366,428,529,44,26,.5,.7677,.1436],[.841,.081,.8,275,348,38,62,.5,.9142,.3425],[.527,1.193,-.535,436,566,43,19,.093,.9474,.105]]},Km={file:"coast_grandTemple_l1.c96c1006",w:832,h:960,v:840,high:1.792,small:[[-.044,.002,-.632,558,2,27,150,.5,.9733,.8286],[.028,.002,.722,528,2,26,152,.5,.9745,.8397],[-.194,.003,-.236,94,844,28,29,.5,.8579,.1602],[-.185,.002,.274,126,844,27,29,.5,.8621,.1602],[-.403,.002,-1.116,9,844,27,30,.5,.8667,.1657],[-.253,.003,-1.107,714,801,28,35,.5,.8823,.1933],[-.528,.002,-.85,458,617,93,50,.5,.7616,.2762],[-.504,0,.902,637,617,48,48,.5,.9792,.2652]]},Zm={file:"coast_grandTemple_l2.33055dd4",w:896,h:1056,v:834,high:1.968,small:[[-.379,.001,-.543,583,390,24,93,.5,.9609,.5138],[-.397,.003,.389,551,390,28,95,.5,.9566,.5248],[-.079,.129,-.46,546,879,32,41,.5,.8878,.2265],[.067,0,.215,618,879,32,39,.5,.8821,.2154],[.448,.001,.517,642,929,25,26,.5,.8554,.1436],[-1.031,0,.625,582,879,32,40,.5,.975,.221],[-1.006,0,.838,654,879,33,38,.5,.9737,.2099],[-.875,0,1.031,468,929,32,30,.5,.9667,.1657],[-.645,0,1.09,245,657,42,57,.5,.9825,.3149],[-.369,0,1.131,822,513,41,62,.5,.9839,.3425],[.379,1.276,-.465,671,929,54,24,.9259,.9583,.1326]]},Jm={file:"coast_grandTemple_l3.457b087d",w:896,h:1120,v:1626,high:1.946,small:[[-1.292,.019,-.462,539,482,17,72,.5,.9611,.3977],[-1.291,.046,.295,132,482,17,73,.5,.9616,.4033],[.154,.004,-.529,634,853,14,42,.5,.9419,.232],[.074,.004,.266,671,853,13,41,.5,.9434,.2265],[-.392,0,.287,652,853,15,42,.5,.939,.232],[.411,.003,-1.021,188,1015,20,28,.5,.8871,.1547],[.468,.003,-.917,212,1015,19,27,.5,.8874,.1492],[.382,.004,.356,379,1015,21,26,.5,.8738,.1436],[.485,.218,-.524,440,1015,24,24,.5,.8483,.1326],[.533,.217,.322,666,1015,23,23,.5,.847,.1271],[.316,.004,-.523,424,853,29,45,.5,.9058,.2486],[.004,0,-.906,487,853,37,44,.5,.8818,.2431],[-.237,.004,-.951,120,946,22,32,.5,.8938,.1768],[.408,.004,.147,768,853,30,39,.5,.8882,.2154],[-.313,0,.656,152,853,38,49,.5,.9796,.2707],[0,0,.656,528,853,36,43,.5,.9767,.2375],[.977,1.952,-.195,654,906,60,34,.0667,.9706,.1878]]},Qm={file:"coast_herbGarden_l1.6a4d8c3e",w:512,h:608,v:474,high:1.148,small:[[.258,.415,.258,135,446,22,47,.5,.9787,.2596],[.254,.491,.41,187,446,16,45,.5,.9778,.2486],[.414,.357,.852,161,446,22,46,.5,.9783,.2541],[.547,.319,.859,111,446,20,50,.5,.98,.2762],[.688,.344,.859,207,446,16,44,.5,.9773,.2431],[-.788,.002,-.329,418,446,26,32,.5,.8788,.1768],[-.382,.003,.077,57,535,28,30,.5,.8627,.1657],[-.093,.001,.195,33,446,74,79,.5,.878,.4364],[-.15,.002,.857,366,262,101,89,.5,.8553,.4917],[-.468,.003,.71,346,446,36,36,.5,.8589,.1989],[-.456,.003,.878,386,446,28,35,.5,.8823,.1933],[-.178,.003,.889,298,535,28,20,.5,.794,.1105],[.392,.004,.194,260,446,38,39,.5,.8636,.2154],[.629,0,.215,302,446,40,39,.5,.8574,.2154],[.38,.002,.87,2,535,26,31,.5,.8748,.1713],[.515,.004,.879,273,535,21,28,.5,.8829,.1547],[.609,.004,.707,32,535,21,31,.5,.8942,.1713],[.644,.004,.852,227,446,29,40,.5,.894,.221],[-.246,1.155,-.496,448,446,59,32,.0678,.9688,.1768]]},jm={file:"coast_herbGarden_l2.ead28512",w:576,h:640,v:327,high:1.089,small:[[-.762,.005,-.664,486,2,81,105,.5,.9002,.58],[-.924,.004,-.154,181,368,72,73,.5,.8712,.4033],[-.421,.001,-.383,342,518,42,35,.5,.8343,.1933],[-.374,.002,-.196,207,569,18,21,.5,.861,.116],[-.227,.004,-.003,480,518,29,28,.5,.8486,.1547],[-.06,.002,-.007,513,518,27,28,.5,.8571,.1547],[.096,0,-.006,544,518,23,28,.5,.8743,.1547],[.107,0,.412,2,569,23,27,.5,.8696,.1492],[.12,.003,.517,77,569,19,23,.5,.8678,.1271],[.273,.004,.559,29,569,21,25,.5,.8688,.1381],[.386,.004,.563,100,569,21,23,.5,.8574,.1271],[.237,.003,.79,229,569,19,21,.5,.8552,.116],[.323,.003,.86,252,569,19,21,.5,.8552,.116],[.506,.001,.873,286,456,49,55,.5,.8793,.3038],[-.841,.003,.587,2,368,95,84,.5,.8552,.464],[-.847,.003,.878,440,518,36,31,.5,.8361,.1713],[-.631,0,.791,54,569,19,24,.5,.9583,.1326],[.715,1.04,-.348,388,518,48,34,.0833,.9706,.1878]]},t3={file:"coast_herbGarden_l3.1703b715",w:704,h:800,v:1260,high:1.426,small:[[-.332,0,.652,2,418,64,59,.5,.9831,.3259],[-.325,.003,.102,536,481,53,34,.5,.7906,.1878],[-.623,0,.393,477,528,53,30,.5,.9667,.1657],[-.414,.079,-.226,47,683,14,21,.5,.8838,.116],[-.543,.004,-.132,474,709,21,16,.5,.795,.0884],[-.472,.002,.003,619,683,18,18,.5,.8378,.0994],[.381,.004,.088,606,654,30,24,.5,.8183,.1326],[.211,.035,.097,65,683,17,21,.5,.8667,.116],[.794,.003,.346,506,654,20,25,.5,.8736,.1381],[.314,.198,.862,418,528,27,31,.5,.871,.1713],[.661,0,.667,449,528,24,31,.5,.8826,.1713],[.619,.194,.849,441,563,24,27,.5,.8652,.1492],[.176,.001,.949,530,654,16,25,.5,.8928,.1381],[.27,.002,.948,86,683,18,21,.5,.861,.116],[-.398,.002,.937,641,683,18,18,.5,.8378,.0994],[-.312,.001,.945,2,683,16,22,.5,.8782,.1215],[-.784,.002,-.138,108,683,18,21,.5,.861,.116],[-.883,.196,-.656,666,654,20,23,.5,.8626,.1271],[-.903,.198,-.5,22,683,21,22,.5,.8509,.1215],[-.891,.196,-.39,535,683,16,20,.5,.866,.1105],[-.879,.196,-.281,499,709,23,16,.5,.78,.0884],[-.547,.004,-.464,130,683,21,21,.5,.8438,.116],[-.572,.004,-.256,640,654,22,24,.5,.8583,.1326],[.631,.005,.213,322,418,56,58,.5,.871,.3204],[.496,1.263,-.488,389,563,48,29,.0833,.9655,.1602]]},e3={file:"coast_house_t3.99bdfb5f",w:704,h:832,v:858,high:1.6,small:[[-.982,.287,-.475,187,741,23,23,.5,.847,.1271],[-.54,.002,-.753,182,569,27,39,.5,.8974,.2154],[.268,.352,.962,270,741,25,22,.5,.8291,.1215],[.46,.288,.919,2,741,25,29,.5,.8703,.1602],[.526,.287,.986,299,741,23,21,.5,.8324,.116]]},n3={file:"coast_house_t4.78262274",w:640,h:704,v:465,high:1.238,small:[[-.606,0,-.758,108,604,33,31,.5,.8477,.1713],[-.596,0,-.541,49,639,23,21,.5,.8324,.116],[.055,.002,-.079,424,566,26,33,.5,.8824,.1823],[.091,.002,.019,76,639,18,18,.5,.8378,.0994],[-.556,0,.415,413,604,26,25,.5,.8448,.1381],[-.338,0,.588,223,510,50,48,.5,.8592,.2652],[.03,0,.68,410,377,72,69,.5,.8638,.3812],[.449,1.18,.637,277,510,44,46,.0909,.9783,.2541]]},i3={file:"coast_house_t5.910a353d",w:704,h:832,v:870,high:1.582,small:[[-.849,.262,-.464,575,712,22,21,.5,.8381,.116],[-.848,.262,-.359,601,712,17,21,.5,.8667,.116],[.072,.003,-.033,504,712,20,27,.5,.883,.1492],[-.006,.004,-.064,366,750,14,14,.5,.8257,.0773],[.247,.07,-.094,211,750,17,20,.5,.86,.1105],[.078,0,.465,528,712,21,26,.5,.8738,.1436],[.126,.002,.694,553,712,18,23,.5,.873,.1271],[.5,1.588,-.5,551,554,64,45,.0625,.9778,.2486]]},s3={file:"coast_inn_l1.06f4b465",w:576,h:704,v:276,high:1.324,small:[[-.788,.002,-.704,335,594,26,29,.5,.8662,.1602],[-.498,.053,-.588,244,594,52,42,.5,.8333,.232],[-.408,0,-.369,110,594,73,48,.5,.8017,.2652],[-.581,.059,.437,187,594,53,44,.5,.8382,.2431],[-.053,.004,.827,440,502,54,60,.5,.8793,.3315],[.262,.005,.797,300,594,31,30,.5,.8507,.1657],[.471,.005,.818,498,502,56,60,.5,.8753,.3315]]},r3={file:"coast_inn_l2.6001af74",w:640,h:800,v:648,high:1.542,small:[[-.781,.002,-.712,505,666,26,29,.5,.8662,.1602],[-.49,.053,-.596,454,615,52,42,.5,.8333,.232],[-.4,0,-.377,513,560,73,48,.5,.8017,.2652],[-.573,.059,.429,397,615,53,44,.5,.8382,.2431],[-.045,.004,.819,226,470,54,60,.5,.8793,.3315],[.269,.005,.789,470,666,31,30,.5,.8507,.1657],[.478,.005,.811,284,470,56,60,.5,.8753,.3315]]},a3={file:"coast_inn_l3.e6583b07",w:704,h:800,v:828,high:1.765,small:[[-.781,.002,-.712,344,696,26,29,.5,.8662,.1602],[-.49,.053,-.596,170,649,52,42,.5,.8333,.232],[-.4,0,-.377,549,544,73,48,.5,.8017,.2652],[-.573,.059,.429,156,599,53,44,.5,.8382,.2431],[-.045,.004,.819,216,475,54,60,.5,.8793,.3315],[.269,.005,.789,309,696,31,30,.5,.8507,.1657],[.478,.005,.811,274,475,56,60,.5,.8753,.3315],[.145,1.754,-.137,374,696,56,29,.0714,.9655,.1602]]},o3={file:"coast_landmark_l0.9cb31889",w:960,h:1152,v:348,high:.217,small:[]},l3={file:"coast_landmark_l1.79ffe5f4",w:960,h:1120,v:228,high:.344,small:[]},c3={file:"coast_landmark_l2.7e593774",w:1024,h:1152,v:1332,high:.765,small:[]},h3={file:"coast_landmark_l3.996d6218",w:1088,h:1248,v:1410,high:1.084,small:[]},d3={file:"coast_landmark_l4.6e122e50",w:1152,h:1280,v:2064,high:1.684,small:[]},u3={file:"coast_landmark_l5.544e6aaf",w:1152,h:1312,v:2268,high:1.684,small:[[.5,1.659,0,1042,1018,54,64,.07407407407407407,1,.3536],[-1.08,1.129,-1.22,2,1097,54,64,.07407407407407407,1,.3536],[1.2,1.129,1.2,60,1097,54,64,.07407407407407407,1,.3536],[-1.14,1.129,1.16,118,1097,54,64,.07407407407407407,1,.3536]]},f3={file:"coast_market_l2.8dab18f1",w:768,h:960,v:1902,high:.651,small:[[.479,.002,-.889,687,510,59,39,.5,.799,.2154],[1.108,.001,-1.166,576,455,49,45,.5,.8524,.2486],[1.248,0,-1.104,359,820,23,24,.5,.8533,.1326],[1.085,.003,-1.05,217,848,19,21,.5,.8552,.116],[1.095,.002,-.946,240,848,18,21,.5,.861,.116],[.773,.004,-.91,416,820,21,23,.5,.8574,.1271],[.915,.002,-.485,170,557,60,37,.5,.7849,.2044],[.123,.001,-.869,611,557,49,36,.5,.8156,.1989],[-.195,.005,-.832,262,848,31,21,.5,.7867,.116],[-.459,.004,-.892,2,557,54,38,.5,.8095,.2099],[-.746,0,-1.281,158,705,37,27,.5,.8074,.1492],[-1.278,.194,-1.038,448,705,27,25,.5,.84,.1381],[-.92,0,-1.259,210,873,16,17,.5,.8424,.0939],[-1.386,.001,-.285,479,705,24,25,.5,.8544,.1381],[-1.369,.001,-.174,297,848,17,21,.5,.8667,.116],[-1.373,.004,.475,318,848,22,21,.5,.8381,.116],[.834,.004,-.256,703,848,22,20,.5,.83,.1105],[.823,.001,-.124,344,848,25,21,.5,.821,.116],[.927,.002,-.13,386,820,26,24,.5,.8383,.1326],[.87,.002,.142,373,848,35,21,.5,.7638,.116],[.812,.003,.317,729,848,19,20,.5,.848,.1105],[.902,0,.496,60,557,52,38,.5,.8158,.2099],[1.262,0,.785,711,599,40,31,.5,.8206,.1713],[1.031,.196,1.27,436,672,39,28,.5,.8057,.1547],[-.789,0,.898,597,820,22,22,.5,.9545,.1215],[-.764,0,1.018,230,873,25,17,.5,.9412,.0939],[-1.057,0,.912,412,848,23,21,.5,.9524,.116],[-.99,0,1.025,259,873,19,17,.5,.9412,.0939],[-.008,.651,.008,507,705,42,25,.0952,.96,.1381]]},p3={file:"coast_market_l3.ca116833",w:896,h:1024,v:2682,high:1.014,small:[[-.015,.137,-.219,462,816,40,28,.5,.8014,.1547],[-.038,.003,-.392,282,849,28,24,.5,.8283,.1326],[-.279,.001,-.272,632,816,25,27,.5,.8607,.1492],[-.324,.001,-.051,584,742,42,32,.5,.8187,.1768],[-.309,.004,.102,537,905,21,20,.5,.836,.1105],[.229,.138,-.026,133,878,26,23,.5,.8313,.1271],[.376,.003,-.009,661,816,28,27,.5,.8474,.1492],[.303,0,.139,314,849,23,24,.5,.8533,.1326],[.3,.004,.274,786,905,21,19,.5,.8274,.105],[-.111,.001,.271,61,905,25,21,.5,.821,.116],[.044,.001,.3,238,742,42,34,.5,.8294,.1878],[-.247,.002,-.741,90,905,27,21,.5,.8095,.116],[-.039,.004,-.738,121,905,21,21,.5,.8438,.116],[.085,.003,-.753,163,878,19,23,.5,.8678,.1271],[-.449,.004,-.867,538,781,39,30,.5,.8187,.1657],[.482,.004,-.748,186,878,22,23,.5,.8522,.1271],[.588,.001,-.749,811,905,17,19,.5,.8526,.105],[.74,.004,-.349,693,816,22,27,.5,.8741,.1492],[.755,.003,-.255,538,878,20,22,.5,.8564,.1215],[.773,.004,-.097,832,905,21,19,.5,.8274,.105],[.752,.004,.131,719,816,30,27,.5,.8385,.1492],[.275,.004,.983,146,905,22,21,.5,.8381,.116],[.264,.001,1.162,172,905,25,21,.5,.821,.116],[.273,.004,1.309,2,849,29,25,.5,.8304,.1381],[-1.11,.003,-.167,212,878,19,23,.5,.8678,.1271],[-.912,.213,1.291,235,878,21,23,.5,.8574,.1271],[-.895,0,1.059,201,905,42,21,.5,.9524,.116],[1.105,.95,-1.098,581,781,49,30,.0816,.9667,.1657]]},m3={file:"coast_mine_l1.4ca0e9a5",w:512,h:576,v:474,high:1.086,small:[[-.788,.003,-.564,424,472,36,38,.5,.8663,.2099],[-.798,.003,-.308,295,472,53,40,.5,.822,.221],[-.765,.001,.163,71,526,42,33,.5,.8242,.1823],[-.418,.004,.336,385,349,55,55,.5,.8662,.3038],[-.733,.003,.444,317,526,44,26,.5,.7677,.1436],[-.513,.002,.556,176,526,43,29,.5,.7959,.1602],[.047,.001,.351,365,526,24,21,.5,.8267,.116],[-.085,.002,.78,352,472,68,40,.5,.777,.221],[.482,.004,.502,115,472,130,50,.5,.6728,.2762],[.232,0,.74,112,414,73,52,.5,.8169,.2873],[.661,0,.042,148,526,24,31,.5,.8826,.1713],[.727,.001,.203,255,526,58,28,.5,.7243,.1547],[.073,.002,-.171,117,526,27,32,.5,.875,.1768],[-.527,.001,-.067,249,472,42,47,.5,.8766,.2596],[.621,.995,-.238,2,526,65,36,.0615,.9722,.1989]]},g3={file:"coast_mine_l2.324832ed",w:512,h:640,v:774,high:.906,small:[[-.668,.004,-.07,222,565,21,21,.5,.8438,.116],[-.541,0,-.08,80,565,23,28,.5,.8743,.1547],[-.811,.003,-.181,182,469,36,44,.5,.8845,.2431],[-.85,.003,-.595,190,565,28,22,.5,.8127,.1215],[-.732,.001,-.6,107,565,25,27,.5,.8607,.1492],[-.173,.001,.13,310,262,67,71,.5,.8761,.3922],[-.165,.003,.419,381,262,69,71,.5,.8727,.3922],[-.878,.003,.628,302,410,70,51,.5,.8204,.2817],[-.607,.001,.65,136,565,25,26,.5,.8554,.1436],[-.628,.002,.925,376,410,60,48,.5,.8342,.2652],[-.877,.004,.877,346,519,38,30,.5,.8227,.1657],[.203,.004,.551,165,565,21,23,.5,.8574,.1271],[.348,0,.59,228,519,40,31,.5,.8206,.1713],[.196,.001,.89,272,519,24,31,.5,.8826,.1713],[.031,.005,.879,388,519,31,30,.5,.8507,.1657],[.411,.001,.871,300,519,42,31,.5,.8129,.1713],[.68,.001,.796,182,519,42,32,.5,.8187,.1768],[-.637,.842,-.559,440,410,50,47,.08,.9787,.2596]]},_3={file:"coast_mine_l3.6804c5d4",w:640,h:768,v:1350,high:1.249,small:[[.475,.593,.584,334,349,69,82,.5,.9268,.453],[.326,.593,-.08,429,349,31,57,.5,.9825,.3149],[-.829,.002,.489,346,2,101,132,.5,.9024,.7292],[-.797,0,.43,347,586,40,34,.5,.8365,.1878],[-.393,.004,.565,256,544,54,37,.5,.8043,.2044],[-.826,0,.853,494,494,57,39,.5,.8051,.2154],[-.489,.004,.907,519,435,63,47,.5,.823,.2596],[-.534,.003,-.185,519,625,20,24,.5,.8683,.1326],[-.781,0,-.211,424,494,40,44,.5,.8736,.2431],[-.869,.004,-.443,485,625,30,25,.5,.8256,.1381],[-.846,.004,-.654,314,544,38,37,.5,.8562,.2044],[.22,.003,.819,356,544,44,36,.5,.8322,.1989],[.472,.003,.821,58,625,45,32,.5,.8075,.1768],[.687,.003,.817,298,586,45,35,.5,.824,.1933],[.112,.002,.462,404,544,43,36,.5,.8356,.1989],[.185,.004,.596,468,494,22,41,.5,.9171,.2265],[.039,0,-.141,391,586,40,33,.5,.8315,.1823],[.072,.003,-.001,543,625,28,22,.5,.8127,.1215],[.402,1.199,-.395,107,625,46,29,.087,.9655,.1602]]},v3={file:"coast_pestControl_l1.c4b92a2d",w:576,h:640,v:1398,high:1.199,small:[[-.658,0,-.373,477,404,42,46,.5,.8739,.2541],[-.345,0,-.405,86,496,42,33,.5,.8242,.1823],[-.654,0,-.096,427,404,46,47,.5,.8664,.2596],[-.403,0,-.078,523,404,37,44,.5,.8818,.2431],[-.69,.004,.143,157,496,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,170,455,30,37,.5,.8822,.2044],[-.035,0,.426,241,496,32,29,.5,.8414,.1602],[.172,.001,-.149,406,533,24,27,.5,.8652,.1492],[.211,0,-.028,132,496,21,33,.5,.9006,.1823],[.492,0,.765,191,496,32,31,.5,.8516,.1713],[.652,.005,.719,277,496,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},x3={file:"coast_pestControl_l2.7fe9f001",w:576,h:704,v:1590,high:1.199,small:[[-.658,0,-.373,2,455,42,46,.5,.8739,.2541],[-.345,0,-.405,170,505,42,33,.5,.8242,.1823],[-.654,0,-.096,512,404,46,47,.5,.8664,.2596],[-.403,0,-.078,48,455,37,44,.5,.8818,.2431],[-.69,.004,.143,255,505,30,31,.5,.8594,.1713],[-.559,.004,.258,262,2,55,115,.5,.936,.6353],[-.033,.004,.268,257,455,30,37,.5,.8822,.2044],[-.035,0,.426,429,505,32,29,.5,.8414,.1602],[.172,.001,-.149,22,573,24,27,.5,.8652,.1492],[.211,0,-.028,216,505,21,33,.5,.9006,.1823],[.492,0,.765,289,505,32,31,.5,.8516,.1713],[.652,.005,.719,465,505,31,28,.5,.84,.1547],[-.059,.004,.633,453,2,39,78,.5,.9303,.4309]]},M3={file:"coast_pestControl_l3.96f62bf0",w:704,h:800,v:2820,high:1.352,small:[[-.666,0,-.366,120,457,42,46,.5,.8739,.2541],[-.353,0,-.397,547,508,42,33,.5,.8242,.1823],[-.662,0,-.088,70,457,46,47,.5,.8664,.2596],[-.411,0,-.07,180,457,37,44,.5,.8818,.2431],[-.698,.004,.151,20,550,30,31,.5,.8594,.1713],[-.567,.004,.266,262,2,55,115,.5,.936,.6353],[-.041,.004,.276,215,508,30,37,.5,.8822,.2044],[-.043,0,.433,557,550,32,29,.5,.8414,.1602],[.164,.001,-.141,128,617,24,27,.5,.8652,.1492],[.203,0,-.02,593,508,21,33,.5,.9006,.1823],[-.021,.001,.627,54,550,33,31,.5,.8477,.1713],[.11,.001,.773,91,550,24,31,.5,.8826,.1713],[.692,0,.808,133,550,32,30,.5,.8467,.1657],[.85,0,.732,593,550,23,29,.5,.8786,.1602],[-.678,.004,-.846,318,617,22,25,.5,.864,.1381],[-.773,.001,-.797,162,675,16,21,.5,.8724,.116],[-.774,.003,-.706,182,675,19,21,.5,.8552,.116],[-.642,0,-.729,344,617,23,25,.5,.8592,.1381],[.531,1.104,.438,218,585,43,28,.093,.9643,.1547]]},S3={file:"coast_plantation1_l1.d58e6fef",w:512,h:608,v:234,high:.935,small:[[-.799,.004,-.341,302,511,38,36,.5,.8522,.1989],[-.592,.004,-.384,344,511,30,33,.5,.8679,.1823],[-.274,.004,-.425,470,511,21,27,.5,.8785,.1492],[-.314,.001,.068,257,511,41,37,.5,.8465,.2044],[-.313,.004,.223,67,565,21,21,.5,.8438,.116],[-.142,.001,.318,2,565,33,26,.5,.8185,.1436],[.075,.001,.378,203,511,50,46,.5,.853,.2541],[-.571,.002,.872,74,440,85,61,.5,.8203,.337],[-.878,.002,.409,163,440,84,61,.5,.8223,.337],[-.74,0,-.514,2,262,123,92,.5,.8313,.5082],[.525,.004,.873,378,511,38,31,.5,.8284,.1713],[.703,.001,.883,39,565,24,25,.5,.8544,.1381],[.522,0,.389,443,511,23,29,.5,.8786,.1602],[.347,.003,.415,420,511,19,31,.5,.9019,.1713]]},y3={file:"coast_plantation1_l2.2b160e45",w:576,h:704,v:312,high:1.091,small:[[-.799,.004,-.341,382,584,38,36,.5,.8522,.1989],[-.592,.004,-.384,424,584,30,33,.5,.8679,.1823],[-.274,.004,-.425,226,637,21,27,.5,.8785,.1492],[-.314,.001,.068,337,584,41,37,.5,.8465,.2044],[-.313,.004,.223,323,637,21,21,.5,.8438,.116],[-.142,.001,.318,286,637,33,26,.5,.8185,.1436],[.075,.001,.378,176,584,50,46,.5,.853,.2541],[-.571,.002,.872,448,454,85,61,.5,.8203,.337],[-.74,0,-.514,135,262,123,92,.5,.8313,.5082],[-.895,.005,-.609,251,637,31,27,.5,.8341,.1492],[-.899,.002,.435,359,454,85,63,.5,.826,.348],[-.872,.003,.712,458,584,37,31,.5,.8323,.1713],[.038,.003,.778,230,584,53,42,.5,.8305,.232],[.255,.004,.791,287,584,46,41,.5,.8468,.2265],[.525,.004,.873,527,584,38,29,.5,.8166,.1602],[.703,.001,.883,499,584,24,30,.5,.8787,.1657],[.66,.005,.523,200,524,81,52,.5,.7985,.2873]]},w3={file:"coast_plantation1_l3.b99a2386",w:576,h:704,v:426,high:1.182,small:[[-.791,.004,-.349,111,585,38,36,.5,.8522,.1989],[-.584,.004,-.392,207,585,30,33,.5,.8679,.1823],[-.266,.004,-.433,514,585,21,27,.5,.8785,.1492],[-.306,.001,.06,20,585,41,37,.5,.8465,.2044],[-.305,.004,.215,323,627,21,21,.5,.8438,.116],[-.134,.001,.31,44,627,33,26,.5,.8185,.1436],[.083,.001,.371,313,532,50,46,.5,.853,.2541],[-.564,.002,.864,412,387,85,61,.5,.8203,.337],[-.87,.002,.402,2,467,84,61,.5,.8223,.337],[-.74,0,-.514,262,2,123,127,.5,.8778,.7016],[-.886,.001,.73,65,585,42,37,.5,.8432,.2044],[-.859,.002,.898,81,627,34,26,.5,.8138,.1436],[.138,.003,.706,2,532,70,49,.5,.8131,.2707],[.075,.001,.878,468,585,42,28,.5,.7929,.1547],[.287,.001,.888,119,627,41,26,.5,.7815,.1436],[.533,.004,.866,2,627,38,27,.5,.803,.1492],[.711,.001,.875,241,585,24,31,.5,.8826,.1713],[.826,.004,.893,164,627,22,25,.5,.864,.1381],[.608,0,.631,476,467,65,54,.5,.8415,.2983],[.082,1.148,-.277,153,585,36,35,.1111,.9714,.1933]]},b3={file:"coast_plantation2_l1.65943b65",w:512,h:576,v:222,high:1.266,small:[[.169,.002,.128,81,437,84,57,.5,.8098,.3149],[-.607,.51,-.607,185,501,27,45,.5,.9778,.2486],[-.807,0,-.486,47,358,73,71,.5,.8659,.3922],[-.262,.004,-.554,216,501,47,44,.5,.8545,.2431],[-.697,.001,-.018,2,358,41,75,.5,.9243,.4143],[-.706,.004,.346,169,437,54,49,.5,.8522,.2707],[.374,.003,.567,227,437,53,48,.5,.8517,.2652],[.71,.002,.544,130,501,51,46,.5,.8504,.2541],[.418,0,.832,267,501,40,40,.5,.861,.221],[.638,.004,.83,311,501,38,40,.5,.867,.221],[-.34,0,.902,124,358,98,61,.5,.7948,.337]]},E3={file:"coast_plantation2_l2.f85273df",w:640,h:736,v:534,high:1.346,small:[[-.836,.004,-.801,442,572,39,43,.5,.8735,.2375],[-.882,.003,-.595,485,572,44,40,.5,.849,.221],[-.887,.003,-.382,235,630,37,33,.5,.8424,.1823],[-.653,.002,-.601,204,630,27,34,.5,.8824,.1878],[-.464,.003,-.505,428,630,28,30,.5,.8627,.1657],[-.292,.002,-.505,92,671,26,28,.5,.8614,.1547],[-.375,.001,-.617,87,353,74,84,.5,.8852,.464],[-.462,.001,.06,122,671,25,24,.5,.8433,.1326],[.281,.005,.473,2,353,81,85,.5,.8767,.4696],[.271,.003,.667,460,630,44,30,.5,.7987,.1657],[.586,.004,.918,237,442,89,58,.5,.8028,.3204],[-.53,.004,.709,165,353,80,82,.5,.8737,.453],[-.877,.004,.362,90,630,38,35,.5,.848,.1933],[-.645,.003,.407,508,630,37,29,.5,.8207,.1602],[-.875,.004,.582,276,630,39,32,.5,.83,.1768],[-.63,.002,.892,319,630,51,32,.5,.785,.1768],[-.355,.001,.886,374,630,50,32,.5,.7888,.1768]]},T3={file:"coast_plantation2_l3.2a69db30",w:640,h:736,v:660,high:1.295,small:[[.712,.231,.171,188,589,34,35,.5,.8617,.1933],[.72,.234,.412,226,540,38,44,.5,.8791,.2431],[.306,.002,.077,463,477,68,49,.5,.818,.2707],[.817,.001,.542,314,540,42,40,.5,.855,.221],[.688,.002,.898,330,408,84,62,.5,.8252,.3425],[.202,.001,.865,235,408,91,64,.5,.8175,.3536],[-.441,0,.879,109,262,82,69,.5,.8464,.3812],[-.628,.003,.659,70,631,36,29,.5,.8248,.1602],[-.704,.004,.895,110,631,29,29,.5,.8538,.1602],[-.872,.004,.868,143,631,29,29,.5,.8538,.1602],[-.868,.004,.7,360,540,29,40,.5,.894,.221],[-.108,.004,.209,24,477,64,53,.5,.8408,.2928],[-.642,0,.224,262,2,107,104,.5,.8692,.5745],[-.947,.004,-.506,527,2,72,75,.5,.8747,.4143],[-.897,.003,-.876,475,589,20,30,.5,.8947,.1657],[-.415,.009,-.452,268,540,42,42,.5,.8619,.232],[-.9,0,-.143,92,477,57,51,.5,.851,.2817],[.52,1.097,-.277,226,589,37,33,.1081,.9697,.1823]]},A3={file:"coast_quarry_l1.209c148c",w:576,h:640,v:420,high:.785,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,246,262,42,67,.5,.9134,.3701],[.122,.001,.847,200,262,42,70,.5,.9171,.3867],[.071,.13,-.189,449,386,36,38,.5,.8663,.2099],[.43,.129,-.282,366,262,92,57,.5,.793,.3149],[.527,.132,.969,462,262,81,54,.5,.8059,.2983],[-.342,.001,.744,388,432,49,25,.5,.7344,.1381],[-.497,.004,.915,279,472,29,22,.5,.8073,.1215],[-.628,.003,.878,368,500,20,17,.5,.8141,.0939],[-.995,.11,-.603,293,432,29,29,.5,.8538,.1602],[-.996,.101,-.352,396,386,49,40,.5,.834,.221],[-.774,.13,-.112,110,432,27,34,.5,.8824,.1878],[-.23,.129,-.427,358,432,26,26,.5,.8508,.1436],[-.249,.131,-.259,326,432,28,28,.5,.8529,.1547],[-.137,.702,-.434,489,386,39,38,.1026,.9737,.2099]]},R3={file:"coast_quarry_l2.796b37ce",w:576,h:640,v:300,high:.78,small:[[.48,.128,.371,120,262,76,85,.5,.8118,.4696],[-.66,.001,.378,80,386,42,67,.5,.9134,.3701],[.122,.001,.847,508,262,42,70,.5,.9171,.3867],[.071,.13,-.189,61,460,36,38,.5,.8663,.2099],[-.994,.108,.431,2,386,74,70,.5,.8623,.3867],[-.994,.073,.741,2,460,55,39,.5,.8113,.2154],[-.608,.002,.913,412,386,60,47,.5,.8306,.2596],[-.932,.132,-.287,232,503,22,21,.5,.8381,.116],[-.305,.131,-.128,316,503,21,20,.5,.836,.1105],[.334,.128,-.611,258,503,23,21,.5,.8324,.116],[.539,.128,.969,318,386,90,57,.5,.7972,.3149],[.274,.055,.987,285,503,27,21,.5,.8095,.116],[.408,.059,.987,199,503,29,23,.5,.8157,.1271],[-.993,.074,-.53,356,460,44,34,.5,.8224,.1878],[.43,.129,-.282,412,262,92,77,.5,.8468,.4254],[-.137,.702,-.434,101,460,39,38,.1026,.9737,.2099]]},C3={file:"coast_quarry_l3.b86b2aa9",w:576,h:672,v:426,high:1.008,small:[[.473,.128,.379,120,262,76,85,.5,.8118,.4696],[-.667,.001,.386,183,386,42,67,.5,.9134,.3701],[.114,.001,.855,59,386,42,70,.5,.9171,.3867],[-1.002,.108,.439,105,386,74,70,.5,.8623,.3867],[-1.002,.073,.748,251,463,55,39,.5,.8113,.2154],[-.616,.002,.921,2,463,60,47,.5,.8306,.2596],[-.94,.132,-.279,510,514,22,21,.5,.8381,.116],[-.313,.131,-.121,83,547,21,20,.5,.836,.1105],[.326,.128,-.604,536,514,23,21,.5,.8324,.116],[.531,.128,.976,318,386,90,57,.5,.7972,.3149],[.267,.055,.995,2,547,27,21,.5,.8095,.116],[.4,.059,.995,451,514,29,23,.5,.8157,.1271],[-1.001,.074,-.523,390,463,44,34,.5,.8224,.1878],[.248,.523,-.111,229,386,85,63,.5,.9841,.348],[.586,.132,.621,355,463,31,37,.5,.8789,.2044],[.029,.132,-.154,108,547,22,20,.5,.83,.1105],[-.434,.97,-.434,310,463,41,38,.0976,.9737,.2099]]},P3={file:"coast_shipyard_l2.afd7531b",w:512,h:576,v:666,high:.772,small:[[-.512,0,.215,363,2,90,65,.5,.8222,.3591],[.304,.003,.325,125,262,69,52,.5,.8262,.2873],[-.936,.003,.194,397,329,70,43,.5,.787,.2375],[.716,.003,.3,214,329,78,48,.5,.7892,.2652],[.773,.004,-.144,185,473,21,25,.5,.8688,.1381],[-.887,.004,-.742,210,473,21,25,.5,.8688,.1381],[-.866,.003,-.626,303,510,28,21,.5,.8038,.116],[-.894,.001,.519,235,473,24,25,.5,.8544,.1381],[-.863,.001,.644,335,510,24,21,.5,.8267,.116],[.211,.005,-.144,299,473,31,22,.5,.7964,.1215],[.424,0,-.209,471,510,15,18,.5,.8578,.0994],[-.69,.004,.846,110,384,54,42,.5,.8276,.232],[.52,.504,-.621,126,473,55,27,.0727,.963,.1492]]},L3={file:"coast_shipyard_l3.7c4d5aee",w:576,h:640,v:876,high:.979,small:[[-.072,.005,.182,262,2,106,114,.5,.8818,.6298],[-.019,.002,.347,163,262,110,69,.5,.7977,.3812],[-.801,0,.394,277,262,98,64,.5,.8044,.3536],[-.537,0,.346,308,391,65,44,.5,.8055,.2431],[-.524,.004,.043,379,529,21,24,.5,.8633,.1326],[-.939,0,-.026,372,443,57,39,.5,.8051,.2154],[-.84,0,-.567,283,529,40,29,.5,.8083,.1602],[-.81,0,-.428,480,529,15,19,.5,.8653,.105],[-.652,.001,-.317,38,566,16,18,.5,.8511,.0994],[-.77,.003,-.843,437,529,19,23,.5,.8678,.1271],[-.363,.001,-.278,58,566,24,18,.5,.7978,.0994],[-.247,.004,-.242,404,529,29,24,.5,.8233,.1326],[-.918,.004,.43,86,566,21,18,.5,.8178,.0994],[-.163,.003,.421,111,566,20,18,.5,.8244,.0994],[.469,.001,.039,460,529,16,21,.5,.8724,.116],[.502,0,-.209,319,566,15,15,.5,.8293,.0829],[.406,.004,.348,2,529,47,33,.5,.8061,.1823],[.704,.003,.741,298,443,70,40,.5,.771,.221],[-.121,.012,-.352,226,487,15,38,.5,.9326,.2099],[-.328,.957,-.547,226,338,41,49,.0976,.9796,.2707]]},D3={file:"coast_shrine_l2.1070fdb3",w:576,h:704,v:588,high:1.269,small:[[-.215,.004,.774,533,262,21,73,.5,.9551,.4033],[.15,.004,.764,310,356,22,70,.5,.9514,.3867],[-.422,0,.078,129,431,14,54,.5,.9815,.2983],[-.203,0,.422,154,587,14,34,.5,.9706,.1878],[.529,.003,.065,50,491,12,46,.5,.9522,.2541],[.379,.001,.074,406,626,24,27,.5,.8652,.1492],[.374,.004,.254,434,626,29,21,.5,.7981,.116],[.378,.003,.399,22,659,19,15,.5,.7973,.0829],[-.232,.001,.009,467,626,17,21,.5,.8667,.116],[-.136,.002,.011,488,626,18,21,.5,.861,.116],[.539,.004,.262,78,431,47,56,.5,.8857,.3094]]},I3={file:"coast_shrine_l3.54920fb9",w:640,h:672,v:804,high:1.269,small:[[-.215,.004,.774,394,262,21,73,.5,.9551,.4033],[.15,.004,.764,156,345,22,70,.5,.9514,.3867],[-.422,0,.078,515,345,14,54,.5,.9815,.2983],[-.203,0,.422,554,520,14,34,.5,.9706,.1878],[.529,.003,.065,390,420,12,46,.5,.9522,.2541],[.379,.001,.074,485,596,24,27,.5,.8652,.1492],[.374,.004,.254,513,596,29,21,.5,.7981,.116],[.378,.003,.399,42,629,19,15,.5,.7973,.0829],[-.232,.001,.009,546,596,17,21,.5,.8667,.116],[-.136,.002,.011,567,596,18,21,.5,.861,.116],[.539,.004,.262,464,345,47,56,.5,.8857,.3094],[.191,1.263,-.496,144,596,29,29,.1379,.9655,.1602]]},U3={file:"coast_smithy_l1.44cd77ff",w:576,h:640,v:480,high:1.241,small:[[-.736,.001,-.338,2,444,75,61,.5,.84,.337],[-.67,.005,.287,513,262,56,76,.5,.9016,.4198],[-.45,.004,.68,481,371,79,63,.5,.8375,.348],[.032,.002,.679,407,262,102,85,.5,.8471,.4696],[.52,.001,-.129,236,562,58,36,.5,.7856,.1989],[.014,0,-.291,74,562,23,38,.5,.9074,.2099],[.637,.004,.656,2,262,89,105,.5,.891,.58]]},N3={file:"coast_smithy_l2.59a54d6b",w:576,h:704,v:690,high:1.403,small:[[-.843,.001,-.758,2,438,50,63,.5,.8927,.348],[-.58,.015,-.678,197,639,32,26,.5,.8231,.1436],[-.683,.001,-.52,524,602,42,30,.5,.8067,.1657],[-.791,.004,-.287,32,639,46,28,.5,.7757,.1547],[-.512,.004,-.132,334,505,63,50,.5,.8336,.2762],[-.895,.004,.485,425,362,79,66,.5,.8448,.3646],[-.393,.004,.393,56,438,46,62,.5,.8987,.3425],[.087,.002,.249,337,559,34,36,.5,.8656,.1989],[-.244,.001,.841,296,438,67,54,.5,.837,.2983],[.165,.003,.843,2,362,86,72,.5,.8461,.3977],[.721,0,.791,306,262,73,85,.5,.888,.4696],[.669,.002,.315,281,559,52,38,.5,.8158,.2099],[.39,.004,-.105,82,639,21,28,.5,.8829,.1547]]},F3={file:"coast_smithy_l3.e9588c29",w:640,h:800,v:972,high:1.99,small:[[-.843,.001,-.758,145,436,50,63,.5,.8927,.348],[-.58,.015,-.678,329,693,32,26,.5,.8231,.1436],[-.683,.001,-.52,34,693,42,30,.5,.8067,.1657],[-.791,.004,-.287,110,693,46,28,.5,.7757,.1547],[-.512,.004,-.132,2,562,63,50,.5,.8336,.2762],[-.895,.004,.485,2,436,79,66,.5,.8448,.3646],[-.393,.004,.393,199,436,46,62,.5,.8987,.3425],[.087,.002,.249,354,616,34,36,.5,.8656,.1989],[-.244,.001,.841,515,436,67,54,.5,.837,.2983],[.165,.003,.843,478,262,86,72,.5,.8461,.3977],[.721,0,.791,232,262,73,85,.5,.888,.4696],[.669,.002,.315,365,562,52,38,.5,.8158,.2099],[.39,.004,-.105,160,693,21,28,.5,.8829,.1547],[-.803,.004,.858,299,436,72,57,.5,.8351,.3149],[-.54,.004,.934,365,693,29,24,.5,.8233,.1326],[.394,.005,.305,392,616,31,36,.5,.8756,.1989],[.137,1.926,-.285,237,506,69,51,.058,.9804,.2817]]},O3={file:"coast_theatre_l1.f8bd224a",w:768,h:960,v:774,high:1.274,small:[[.26,.001,-.764,546,493,33,57,.5,.9172,.3149],[.224,.003,-.583,612,793,28,39,.5,.8944,.2154],[.681,.004,.623,712,609,30,45,.5,.9031,.2486],[.86,0,.664,583,493,32,55,.5,.9164,.3038],[.337,.003,.249,264,836,28,33,.5,.8752,.1823],[.346,.001,.384,564,877,25,22,.5,.8291,.1215],[.561,0,.521,327,836,23,30,.5,.8827,.1657],[.508,.196,-.535,385,836,31,26,.5,.8277,.1436],[.769,.196,-.148,130,836,47,36,.5,.8222,.1989],[.519,.194,.259,354,836,27,28,.5,.8571,.1547],[-.958,.001,-1.202,161,877,25,24,.5,.8433,.1326],[-.837,.002,-1.175,296,836,27,33,.5,.8788,.1823],[-.648,.002,-.876,483,390,34,59,.5,.918,.3259],[-.474,.001,-.702,619,493,33,53,.5,.9109,.2928],[-.974,0,-.404,180,493,65,58,.5,.8524,.3204],[-.713,0,-.33,2,555,57,50,.5,.848,.2762],[-.879,.004,.485,611,609,97,46,.5,.7304,.2541],[-.616,.003,.358,644,793,78,38,.5,.7337,.2099],[-.258,.004,.715,181,836,79,36,.5,.7156,.1989],[-.413,.001,.937,2,662,92,41,.5,.7122,.2265],[.243,.002,.906,63,555,76,50,.5,.8024,.2762],[.623,.005,-1.092,364,390,56,69,.5,.8916,.3812],[1.176,.004,.821,424,390,55,67,.5,.8901,.3701]]},B3={file:"coast_theatre_l2.76011e02",w:832,h:928,v:1152,high:1.084,small:[[-.977,0,-1.164,573,2,80,92,.5,.9348,.5082],[-.859,0,.859,592,390,112,54,.5,.9815,.2983],[-.215,.001,-.379,451,786,24,29,.5,.8745,.1602],[-.083,.002,-.343,390,786,27,34,.5,.8824,.1878],[.033,.004,-.259,2,742,30,40,.5,.891,.221],[-.018,.003,.378,440,506,44,49,.5,.8767,.2707],[-.191,.005,.375,479,786,31,29,.5,.8455,.1602],[-.299,.003,.362,242,854,20,20,.5,.842,.1105],[-.382,.002,.296,360,824,18,23,.5,.873,.1271],[-.393,0,-.354,247,824,23,25,.5,.8592,.1381],[.403,.002,-.325,382,824,26,23,.5,.8313,.1271],[.401,.001,.22,274,824,25,24,.5,.8433,.1326],[.423,.002,.366,421,786,26,34,.5,.8859,.1878],[.9,.004,.639,303,824,22,24,.5,.8583,.1326],[.562,.002,-1.229,329,824,27,24,.5,.8333,.1326],[.581,.001,-1.1,769,824,25,21,.5,.821,.116],[.739,.168,-.364,377,854,18,16,.5,.8175,.0884],[.501,.145,.448,266,854,19,18,.5,.8311,.0994],[.812,.168,.442,412,824,19,22,.5,.8618,.1215],[.653,.168,.081,708,390,44,54,.5,.8881,.2983],[.018,.001,.009,708,697,49,41,.5,.838,.2265],[.424,.004,-.431,290,506,30,52,.5,.9162,.2873],[.918,1.065,.027,606,742,41,37,.0976,.973,.2044]]},k3={file:"coast_theatre_l3.9a763f35",w:896,h:1056,v:2274,high:.954,small:[[-.194,.004,-.33,596,717,22,32,.5,.8938,.1768],[.301,.001,-.364,846,717,24,31,.5,.8826,.1713],[.263,.004,.19,622,717,22,32,.5,.8938,.1768],[-.186,.004,.162,544,717,22,33,.5,.897,.1823],[.678,.09,-.424,808,883,15,23,.5,.8887,.1271],[.721,.094,-.26,346,789,22,28,.5,.8786,.1547],[.747,.091,-.059,178,883,34,24,.5,.7983,.1326],[.758,.09,.093,147,911,16,20,.5,.866,.1105],[.778,.091,.331,216,883,18,24,.5,.8783,.1326],[.69,.09,.322,344,937,15,18,.5,.8578,.0994],[.845,.002,-.977,238,883,18,24,.5,.8783,.1326],[.784,.003,-.851,475,911,19,19,.5,.84,.105],[.696,.002,-.72,167,911,18,20,.5,.854,.1105],[.071,.003,-.392,94,853,36,26,.5,.8046,.1436],[.013,.004,.237,372,789,38,28,.5,.81,.1547],[1.191,.874,-.059,642,671,41,37,.0976,.973,.2044]]},z3={file:"coast_watchtower_l1.76bb1037",w:320,h:384,v:276,high:1.525,small:[[-.293,1.014,.098,153,134,20,40,.5,.8,.221],[-.113,.002,.331,274,266,26,27,.5,.8563,.1492],[-.199,.001,.293,22,309,16,18,.5,.8511,.0994],[.254,.001,.23,42,309,16,18,.5,.8511,.0994],[-.234,.001,-.258,2,309,16,21,.5,.8724,.116],[-.287,0,.174,63,134,23,65,.5,.9458,.3591]]},G3={file:"coast_watchtower_l2.a010c7b7",w:384,h:384,v:564,high:1.525,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,272,258,26,27,.5,.8563,.1492],[-.199,.001,.293,106,296,16,18,.5,.8511,.0994],[.231,.02,.253,126,296,16,18,.5,.8511,.0994],[-.257,.02,-.235,60,296,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,80,296,22,19,.5,.8211,.105]]},H3={file:"coast_watchtower_l3.8b2b8eea",w:384,h:416,v:612,high:1.633,small:[[-.293,1.014,.098,100,203,20,40,.5,.8,.221],[-.113,.002,.331,171,258,26,27,.5,.8563,.1492],[-.199,.001,.293,290,294,16,18,.5,.8511,.0994],[.231,.02,.253,310,294,16,18,.5,.8511,.0994],[-.257,.02,-.235,244,294,16,21,.5,.8724,.116],[-.287,0,.174,2,134,23,65,.5,.9458,.3591],[.041,.004,.311,264,294,22,19,.5,.8211,.105]]},V3={file:"coast_weaver_l2.8a46741d",w:640,h:672,v:324,high:1.482,small:[[.613,.125,.664,372,2,113,111,.5,.871,.6132],[.071,.122,.375,142,592,24,36,.5,.8989,.1989],[.231,.123,.363,170,592,26,34,.5,.8859,.1878],[.427,.123,.323,366,592,26,28,.5,.8614,.1547],[.291,.125,.545,2,592,30,40,.5,.891,.221],[.069,.122,.732,60,592,33,38,.5,.8758,.2099],[.291,.125,.748,200,592,30,34,.5,.8718,.1878],[.413,.123,.794,482,592,17,20,.5,.86,.1105],[.188,.122,.789,462,636,16,16,.5,.8325,.0884],[.079,.124,.585,436,592,20,21,.5,.8495,.116],[-.128,.124,.706,396,592,36,28,.5,.8186,.1547],[-.085,.123,.28,460,592,18,21,.5,.861,.116],[-.322,.001,.466,97,592,41,37,.5,.8465,.2044],[-.333,.003,.735,402,531,45,42,.5,.8533,.232],[-.698,.002,-.458,263,365,110,77,.5,.8187,.4254],[-.339,.001,-.27,158,451,58,63,.5,.8775,.348],[.012,.002,-.403,328,592,34,30,.5,.8387,.1657],[.035,.031,-.164,503,592,15,20,.5,.872,.1105],[.457,1.34,.254,344,531,54,50,.0741,.98,.2762]]},W3={file:"coast_weaver_l3.655984da",w:704,h:800,v:618,high:1.729,small:[[.648,.123,.633,262,2,112,159,.5,.9107,.8784],[.08,.121,.365,308,640,24,33,.5,.8897,.1823],[.225,.121,.368,429,640,26,32,.5,.8788,.1768],[.421,.121,.329,459,640,26,27,.5,.8563,.1492],[.308,.124,.528,617,592,30,39,.5,.8882,.2154],[.062,.122,.739,651,592,33,39,.5,.879,.2154],[.292,.124,.747,336,640,30,33,.5,.8679,.1823],[.406,.122,.801,182,711,17,20,.5,.86,.1105],[.181,.121,.796,318,735,16,16,.5,.8325,.0884],[.081,.123,.584,296,683,20,23,.5,.8626,.1271],[-.135,.124,.713,489,640,36,27,.5,.8119,.1492],[-.084,.122,.279,203,711,18,20,.5,.854,.1105],[-.322,.001,.466,75,640,41,36,.5,.8422,.1989],[-.309,.003,.712,2,640,45,39,.5,.8421,.2154],[-.698,.002,-.458,2,455,110,72,.5,.8061,.3977],[-.355,.001,-.223,544,531,66,53,.5,.8362,.2928],[.038,.056,-.406,225,711,28,20,.5,.794,.1105],[.035,.018,-.164,257,711,15,19,.5,.8653,.105],[.25,1.799,.016,370,640,55,33,.0727,.9697,.1823]]},X3={file:"coast_woodcutter_l2.e89b5670",w:576,h:640,v:510,high:1.218,small:[[.569,.002,.544,2,350,85,71,.5,.8456,.3922],[.649,.003,.874,368,350,94,59,.5,.7959,.3259],[.245,.003,.329,169,581,19,24,.5,.8733,.1326],[.198,.002,.595,108,581,27,28,.5,.8571,.1547],[.208,.002,.792,139,581,26,26,.5,.8508,.1436],[-.163,.003,.874,451,540,44,33,.5,.817,.1823],[.194,.002,.935,241,581,27,17,.5,.7647,.0939],[-.175,.001,.644,212,425,50,55,.5,.8771,.3038],[-.729,.004,.682,376,262,72,75,.5,.8747,.4143],[-.741,.003,.014,91,350,28,62,.5,.9335,.3425],[-.902,.001,-.364,123,350,74,62,.5,.8445,.3425],[-.431,0,.076,112,540,23,35,.5,.8994,.1933],[-.249,0,-.11,369,425,86,50,.5,.7784,.2762],[.327,.002,-.011,201,350,85,62,.5,.8232,.3425],[-.676,1.174,-.285,290,350,74,60,.0541,.9833,.3315]]},q3={file:"coast_woodcutter_l3.31c775ee",w:640,h:640,v:792,high:1.544,small:[[.569,.002,.544,502,262,85,71,.5,.8456,.3922],[.649,.003,.874,169,354,94,59,.5,.7959,.3259],[.245,.003,.329,513,565,19,24,.5,.8733,.1326],[.198,.002,.595,102,565,27,28,.5,.8571,.1547],[.208,.002,.792,133,565,26,26,.5,.8508,.1436],[-.163,.003,.874,460,524,44,33,.5,.817,.1823],[.194,.002,.935,2,600,27,17,.5,.7647,.0939],[-.175,.001,.644,50,420,50,55,.5,.8771,.3038],[-.729,.004,.682,426,262,72,75,.5,.8747,.4143],[-.741,.003,.014,605,262,28,62,.5,.9335,.3425],[-.902,.001,-.364,2,354,74,62,.5,.8445,.3425],[-.431,0,.076,121,524,23,35,.5,.8994,.1933],[-.249,0,-.11,104,420,86,50,.5,.7784,.2762],[.327,.002,-.011,80,354,85,62,.5,.8232,.3425],[.875,0,.453,470,2,106,100,.5,.99,.5524],[-.016,1.531,-.234,57,524,60,36,.0667,.9722,.1989]]},Y3={coast_barracks_l1:Cm,coast_barracks_l2:Pm,coast_barracks_l3:Lm,coast_bathhouse_l1:Dm,coast_bathhouse_l2:Im,coast_bathhouse_l3:Um,coast_clinic_l1:Nm,coast_clinic_l2:Fm,coast_clinic_l3:Om,coast_depot_l2:Bm,coast_depot_l3:km,coast_farm_l2:zm,coast_farm_l3:Gm,coast_fibreFarm_l2:Hm,coast_fibreFarm_l3:Vm,coast_fireStation_l1:Wm,coast_fireStation_l2:Xm,coast_fireStation_l3:qm,coast_fishery_l2:Ym,coast_fishery_l3:$m,coast_grandTemple_l1:Km,coast_grandTemple_l2:Zm,coast_grandTemple_l3:Jm,coast_herbGarden_l1:Qm,coast_herbGarden_l2:jm,coast_herbGarden_l3:t3,coast_house_t3:e3,coast_house_t4:n3,coast_house_t5:i3,coast_inn_l1:s3,coast_inn_l2:r3,coast_inn_l3:a3,coast_landmark_l0:o3,coast_landmark_l1:l3,coast_landmark_l2:c3,coast_landmark_l3:h3,coast_landmark_l4:d3,coast_landmark_l5:u3,coast_market_l2:f3,coast_market_l3:p3,coast_mine_l1:m3,coast_mine_l2:g3,coast_mine_l3:_3,coast_pestControl_l1:v3,coast_pestControl_l2:x3,coast_pestControl_l3:M3,coast_plantation1_l1:S3,coast_plantation1_l2:y3,coast_plantation1_l3:w3,coast_plantation2_l1:b3,coast_plantation2_l2:E3,coast_plantation2_l3:T3,coast_quarry_l1:A3,coast_quarry_l2:R3,coast_quarry_l3:C3,coast_shipyard_l2:P3,coast_shipyard_l3:L3,coast_shrine_l2:D3,coast_shrine_l3:I3,coast_smithy_l1:U3,coast_smithy_l2:N3,coast_smithy_l3:F3,coast_theatre_l1:O3,coast_theatre_l2:B3,coast_theatre_l3:k3,coast_watchtower_l1:z3,coast_watchtower_l2:G3,coast_watchtower_l3:H3,coast_weaver_l2:V3,coast_weaver_l3:W3,coast_woodcutter_l2:X3,coast_woodcutter_l3:q3},$3=""+new URL("kinds-sail-kfMH5Oqh.bin",import.meta.url).href,K3={file:"sail_barracks_l1.70e9a271",w:512,h:640,v:210,high:1.059,small:[[-.734,.005,-.652,139,262,81,92,.5,.8861,.5082],[-.776,.004,-.255,156,473,46,55,.5,.8858,.3038],[-.862,.003,.393,82,549,36,46,.5,.8896,.2541],[-.854,.003,.682,122,549,36,46,.5,.8896,.2541],[-.675,.003,.846,229,549,28,34,.5,.8788,.1878],[-.523,.002,.859,261,549,26,33,.5,.8824,.1823],[.58,.004,.522,162,549,30,37,.5,.8822,.2044],[.738,.004,.586,196,549,29,35,.5,.8789,.1933],[-.057,.004,.541,2,473,88,72,.5,.8428,.3977],[-.32,.848,-.195,94,473,58,70,.069,.9857,.3867]]},Z3={file:"sail_barracks_l2.90b58a01",w:576,h:640,v:618,high:1.295,small:[[.506,1.241,-.244,107,576,21,20,.5,.625,.1105],[-.808,.002,-.724,350,262,60,82,.5,.9029,.453],[-.433,.002,-.692,414,262,60,81,.5,.9017,.4475],[-.881,.004,-.377,436,479,30,45,.5,.9031,.2486],[-.662,.004,-.33,470,479,30,45,.5,.9031,.2486],[-.822,.001,.873,158,479,83,51,.5,.7898,.2817],[-.358,.003,.85,530,479,28,41,.5,.8995,.2265],[-.166,.004,.401,61,537,30,31,.5,.8594,.1713],[.007,.004,.403,124,537,21,28,.5,.8829,.1547],[.091,.002,.534,245,479,34,51,.5,.9051,.2817],[.198,.001,.673,95,537,25,29,.5,.8703,.1602],[.637,.002,.628,398,479,34,46,.5,.8948,.2541],[-.289,1.212,-.148,346,479,48,47,.0833,.9787,.2596]]},J3={file:"sail_barracks_l3.8df84b4e",w:640,h:704,v:1059,high:1.582,small:[[-.879,.004,-.781,249,262,47,57,.5,.8877,.3149],[-.863,.001,-.45,512,262,50,54,.5,.8748,.2983],[-.64,.001,-.196,477,537,16,23,.5,.8835,.1271],[-.634,.001,-.096,497,537,17,23,.5,.8783,.1271],[.111,.003,.788,431,537,20,26,.5,.8785,.1436],[.208,.002,.808,455,537,18,25,.5,.8832,.1381],[.364,.002,.792,218,578,26,21,.5,.8152,.116],[.609,.004,.973,2,262,71,66,.5,.8594,.3646],[-.295,0,.635,608,492,15,38,.5,.9326,.2099],[-.37,.131,.893,160,537,16,32,.5,.9162,.1768],[-.322,.004,.463,43,537,22,37,.5,.9081,.2044],[-.623,0,.588,69,537,23,37,.5,.9049,.2044],[-.554,0,.769,244,537,13,31,.5,.9252,.1713],[-.769,0,.308,313,537,28,29,.5,.8579,.1602],[-.784,0,.542,345,537,28,27,.5,.8474,.1492],[-.813,0,.126,560,537,18,22,.5,.8673,.1215],[.219,1.569,-.219,377,537,50,27,.08,.963,.1492]]},Q3={file:"sail_bathhouse_l1.1e29915a",w:576,h:608,v:564,high:1.247,small:[[-.245,.004,.479,67,527,54,43,.5,.8316,.2375],[-.535,.005,.406,162,527,31,40,.5,.888,.221],[-.002,.001,.459,125,527,33,41,.5,.8849,.2265],[.17,.001,.599,197,527,25,29,.5,.8703,.1602],[-.578,1.167,-.281,194,463,59,53,.8983,.9811,.2928]]},j3={file:"sail_bathhouse_l2.7c6923b1",w:576,h:672,v:801,high:1.422,small:[[-.506,.004,-.611,370,491,54,46,.5,.8426,.2541],[-.542,.002,-.848,336,549,34,31,.5,.8439,.1713],[-.504,.092,-.3,83,595,22,24,.5,.8583,.1326],[-.554,.003,.39,288,549,44,32,.5,.8112,.1768],[-.363,.002,.456,200,549,26,34,.5,.8859,.1878],[-.371,.001,.605,55,595,24,26,.5,.86,.1436],[.249,.002,.646,374,549,27,29,.5,.8621,.1602],[-.44,.091,.19,109,595,26,23,.5,.8313,.1271],[-.32,1.352,-.211,155,549,41,36,.122,.9722,.1989]]},t5={file:"sail_bathhouse_l3.d8882a7c",w:704,h:768,v:1359,high:1.948,small:[[-.381,1.126,-.693,152,715,23,15,.5,.7,.0829],[.15,1.171,.463,264,686,21,18,.5,.8611,.0994],[-.681,.001,-.518,202,648,41,33,.5,.8279,.1823],[-.698,.002,-.739,186,686,18,19,.5,.8463,.105],[-.674,.004,-.326,160,686,22,20,.5,.83,.1105],[-.547,.004,.348,549,648,39,30,.5,.8187,.1657],[-.402,0,.543,158,648,40,34,.5,.8365,.1878],[-.041,.001,.779,247,648,41,33,.5,.8279,.1823],[.201,0,.771,678,648,23,26,.5,.8646,.1436],[.349,.004,.729,652,648,22,28,.5,.8786,.1547],[-.042,1.935,.042,292,648,45,32,.0889,.9688,.1768]]},e5={file:"sail_clinic_l1.f4ffa686",w:576,h:544,v:300,high:1.175,small:[[.396,.004,.588,108,442,30,38,.5,.8853,.2099],[.532,.001,.633,179,442,24,26,.5,.86,.1436],[-.698,.004,.026,2,360,96,78,.5,.8426,.4309],[-.4,.001,.56,142,442,33,31,.5,.8477,.1713],[-.22,.002,.583,2,442,51,58,.5,.8814,.3204],[-.522,.676,-.227,57,442,47,58,.1745,.4638,.3204]]},n5={file:"sail_clinic_l2.af41037c",w:576,h:544,v:414,high:1.175,small:[[.396,.004,.588,208,432,30,38,.5,.8853,.2099],[.532,.001,.633,502,432,24,26,.5,.86,.1436],[-.683,.001,-.161,115,432,58,43,.5,.8205,.2375],[-.675,.001,.144,53,432,58,44,.5,.8245,.2431],[-.495,.002,-.458,530,432,26,25,.5,.8448,.1381],[-.547,.004,.301,273,432,29,35,.5,.8789,.1933],[-.458,.002,.736,477,360,93,60,.5,.8013,.3315],[-.522,.676,-.227,2,432,47,58,.1745,.4638,.3204]]},i5={file:"sail_clinic_l3.53fa2a34",w:640,h:704,v:744,high:1.896,small:[[-.535,.721,-.27,275,512,68,40,.5,.875,.221],[-.436,.004,.428,347,413,64,56,.5,.8493,.3094],[.014,.002,.458,382,512,51,38,.5,.8189,.2099],[-.393,.003,.847,249,413,94,60,.5,.7993,.3315],[.575,.003,.534,2,566,28,33,.5,.8752,.1823],[.838,.004,.545,196,512,30,49,.5,.911,.2707],[.633,.005,.699,347,512,31,39,.5,.8851,.2154],[-.248,1.18,-.418,230,512,41,41,.0902,.5402,.2265]]},s5={file:"sail_depot_l1.e7131049",w:512,h:544,v:300,high:1.037,small:[[-.674,.004,-.482,151,360,80,73,.5,.8581,.4033],[-.604,.004,.291,141,437,38,40,.5,.867,.221],[-.512,.004,.43,237,437,29,37,.5,.8854,.2044],[-.296,.003,.46,270,437,28,36,.5,.8856,.1989],[.852,.97,-.258,75,437,62,49,.0645,.9796,.2707]]},r5={file:"sail_depot_l2.ca54762d",w:640,h:800,v:483,high:1.636,small:[[-.887,.003,-.57,554,565,53,61,.5,.8833,.337],[-.867,0,-.328,81,698,40,34,.5,.8365,.1878],[-.402,.005,-.039,453,636,31,36,.5,.8756,.1989],[-.354,.004,.119,419,636,30,38,.5,.8853,.2099],[-.143,.004,.284,125,698,38,34,.5,.8435,.1878],[-.871,0,.84,108,488,82,71,.5,.8507,.3922],[-.308,.064,.917,2,636,74,58,.5,.8338,.3204],[.616,.003,.356,326,401,69,76,.5,.8811,.4198],[.699,.004,.844,262,2,121,160,.5,.9045,.8839],[.273,1.563,.195,218,636,47,55,.1064,.9818,.3038]]},a5={file:"sail_depot_l3.3eebe72e",w:768,h:832,v:882,high:1.486,small:[[-.752,0,.1,730,658,23,32,.5,.89,.1768],[-.619,0,.107,254,711,23,29,.5,.8786,.1602],[-.524,.002,.216,223,711,27,30,.5,.8667,.1657],[-.196,.002,.185,409,711,27,25,.5,.84,.1381],[-.887,.004,-.039,2,711,39,32,.5,.83,.1768],[-.645,.003,.626,681,658,45,42,.5,.8533,.232],[-.865,.005,.576,621,658,56,44,.5,.83,.2431],[-.86,.003,-.636,337,598,53,56,.5,.8729,.3094],[-.069,.004,.326,512,711,22,24,.5,.8583,.1326],[.719,.001,.617,45,711,24,32,.5,.8863,.1768],[.302,.004,.932,262,2,138,165,.5,.895,.9115],[1.063,1.072,-.344,573,658,44,46,.1136,.9783,.2541]]},o5={file:"sail_farm_l1.003e389a",w:576,h:640,v:309,high:1.4,small:[[-.664,.001,-.532,490,480,24,35,.5,.896,.1933],[-.698,.002,-.38,518,480,26,35,.5,.8891,.1933],[-.551,.003,-.703,449,480,37,50,.5,.896,.2762],[-.03,.004,.788,461,374,96,72,.5,.8294,.3977],[.47,.002,.773,233,480,60,60,.5,.8673,.3315],[-.486,.001,.49,56,480,25,70,.5,.9463,.3867],[-.586,1.25,-.102,185,480,44,65,.0909,.9846,.3591]]},l5={file:"sail_farm_l2.eda85696",w:640,h:672,v:681,high:1.4,small:[[-.664,.001,-.532,240,556,24,35,.5,.896,.1933],[-.698,.002,-.38,268,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,564,480,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,605,480,18,49,.5,.9404,.2707],[.723,.002,.808,210,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},c5={file:"sail_farm_l3.c0dcef7c",w:640,h:704,v:861,high:1.4,small:[[-.238,1.174,-.785,2,611,28,34,.5,.9706,.1878],[-.664,.001,-.532,271,556,24,35,.5,.896,.1933],[-.698,.002,-.38,299,556,26,35,.5,.8891,.1933],[-.551,.003,-.703,166,556,37,50,.5,.896,.2762],[-.03,.004,.788,2,480,96,72,.5,.8294,.3977],[.47,.002,.773,342,480,60,60,.5,.8673,.3315],[-.486,.001,.49,165,480,25,70,.5,.9463,.3867],[-.027,.002,.417,207,556,18,49,.5,.9404,.2707],[.876,.003,.46,507,611,28,23,.5,.8209,.1271],[.723,.002,.808,241,556,26,37,.5,.8951,.2044],[-.586,1.25,-.102,294,480,44,65,.0909,.9846,.3591]]},h5={file:"sail_fibreFarm_l1.2f41c0a0",w:512,h:608,v:450,high:1.021,small:[[.001,.002,.116,194,431,60,54,.5,.8526,.2983],[.057,0,.724,384,431,46,35,.5,.8206,.1933],[.407,.002,.288,162,349,68,64,.5,.8606,.3536],[.67,.001,.521,304,431,33,41,.5,.8849,.2265],[.72,0,.666,341,431,39,36,.5,.8489,.1989],[-.289,.976,-.492,258,431,42,52,.0952,.9808,.2873]]},d5={file:"sail_fibreFarm_l2.877ff34d",w:576,h:640,v:501,high:1.132,small:[[.248,.306,.061,249,516,39,32,.5,.9688,.1768],[-.318,.002,.126,386,447,59,42,.5,.8133,.232],[-.846,.003,-.497,106,447,62,60,.5,.8633,.3315],[-.695,0,-.047,67,516,40,36,.5,.8456,.1989],[-.736,.005,.689,146,356,106,70,.5,.8074,.3867],[-.429,0,.719,292,516,32,32,.5,.8562,.1768],[-.39,0,.867,376,516,32,30,.5,.8467,.1657],[.044,.004,.784,328,447,54,47,.5,.846,.2596],[-.574,1.091,-.402,280,447,44,50,.0909,.98,.2762]]},u5={file:"sail_fibreFarm_l3.bd79a3df",w:640,h:704,v:1236,high:1.67,small:[[-.701,.472,-.154,80,560,31,27,.5,.963,.1492],[.266,.004,.473,508,262,89,83,.5,.8622,.4585],[.56,.004,.877,2,379,64,70,.5,.8794,.3867],[-.415,.002,-.175,419,453,51,42,.5,.8362,.232],[-.293,.004,-.023,467,515,21,29,.5,.8869,.1602],[.189,.004,.115,115,560,22,27,.5,.8741,.1492],[.353,1.667,-.361,83,515,44,37,.0909,.973,.2044]]},f5={file:"sail_fireStation_l1.030dccbf",w:576,h:640,v:294,high:1.781,small:[[-.58,0,-.564,28,262,65,108,.5,.9444,.5966],[-.374,.001,-.243,428,394,100,82,.5,.8444,.453],[-.631,.004,.483,2,262,22,128,.5,.9734,.7071],[-.493,.004,.528,97,262,29,107,.5,.9604,.5911],[-.381,.004,.748,386,394,38,90,.5,.9409,.4972],[-.577,.002,.757,271,570,34,35,.5,.8617,.1933],[-.188,.005,.785,309,570,31,35,.5,.872,.1933],[-.786,.002,.423,400,497,43,38,.5,.8442,.2099],[.205,1.772,.357,346,497,50,53,.08,.9811,.2928]]},p5={file:"sail_fireStation_l2.47097bd9",w:768,h:800,v:669,high:2.233,small:[[-.648,0,-.695,398,454,38,76,.5,.9474,.4198],[-.746,.001,-.52,2,371,100,79,.5,.8385,.4364],[-.629,.003,-.062,618,271,37,82,.5,.9366,.453],[-.698,.002,-.161,677,271,10,80,.5,.9755,.4419],[-.79,.002,.263,106,371,77,78,.5,.8718,.4309],[-.686,.004,.522,659,271,14,82,.5,.9702,.453],[-.28,.004,.756,664,454,54,68,.5,.8935,.3757],[-.505,.002,.72,128,665,27,33,.5,.8788,.1823],[.731,.001,.676,398,665,24,29,.5,.8745,.1602],[.834,.001,.779,159,665,25,33,.5,.8861,.1823],[.531,.004,.723,634,665,29,27,.5,.843,.1492],[-.007,.001,.75,511,710,16,22,.5,.8782,.1215],[.223,2.226,.191,2,665,42,41,.0952,.9756,.2265]]},m5={file:"sail_fireStation_l3.4f288f86",w:704,h:864,v:840,high:2.137,small:[[-.761,.003,-.802,572,262,78,87,.5,.8837,.4806],[-.893,.004,-.638,106,729,46,41,.5,.8468,.2265],[-.766,.003,-.261,481,262,87,88,.5,.8727,.4861],[-.484,.005,-.543,268,366,31,80,.5,.944,.4419],[-.813,.004,.223,342,535,71,60,.5,.8453,.3315],[-.429,.002,-.141,304,535,34,70,.5,.9309,.3867],[-.517,.001,.333,303,366,17,76,.5,.9632,.4198],[-.289,0,.516,263,729,40,37,.5,.8497,.2044],[-.05,.002,.472,70,366,26,81,.5,.9521,.4475],[-.008,.001,.625,477,774,24,23,.5,.8417,.1271],[-.756,-.023,.994,388,262,89,89,.5,.8715,.4917],[-1,0,.68,408,672,56,49,.5,.8473,.2707],[-.248,-.004,.998,209,729,50,38,.5,.8221,.2099],[.598,.004,.633,518,672,39,44,.5,.8764,.2431],[.526,.001,.939,156,729,49,40,.5,.834,.221],[.779,.004,.893,2,366,64,87,.5,.903,.4806],[.531,2.131,.063,561,672,34,44,.1176,.9773,.2431]]},g5={file:"sail_fishery_l1.a0e7e925",w:512,h:640,v:510,high:.946,small:[[-.901,.003,-.443,2,262,86,116,.5,.9045,.6408],[-.846,.003,.128,314,382,70,73,.5,.8745,.4033],[-.284,.003,-.154,206,530,28,33,.5,.8752,.1823],[-.053,.003,.124,289,530,28,32,.5,.8712,.1768],[.118,.001,.187,160,530,42,34,.5,.8294,.1878],[.354,.002,.173,129,530,27,35,.5,.8857,.1933],[.73,.004,.329,238,530,29,33,.5,.8715,.1823],[-.397,.004,.748,183,462,72,55,.5,.8291,.3038],[.294,0,.757,132,462,47,59,.5,.8915,.3259],[-.199,.816,-.402,388,382,49,66,.0816,.9848,.3646]]},_5={file:"sail_fishery_l2.5b0303d9",w:576,h:576,v:615,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,506,422,28,33,.5,.8752,.1823],[-.053,.003,.124,20,480,28,32,.5,.8712,.1768],[.118,.001,.187,460,422,42,34,.5,.8294,.1878],[.357,0,.17,429,422,27,35,.5,.8857,.1933],[.73,.004,.329,538,422,29,33,.5,.8715,.1823],[-.397,.004,.748,466,342,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},v5={file:"sail_fishery_l3.05497ee4",w:576,h:608,v:759,high:.946,small:[[-.901,.003,-.443,472,2,86,116,.5,.9045,.6408],[-.846,.003,.128,158,342,70,73,.5,.8745,.4033],[-.284,.003,-.154,526,422,28,33,.5,.8752,.1823],[-.053,.003,.124,2,481,28,32,.5,.8712,.1768],[.118,.001,.187,480,422,42,34,.5,.8294,.1878],[.417,.002,.11,153,481,27,27,.5,.8519,.1492],[.794,.002,.472,34,481,34,32,.5,.8487,.1768],[.661,.001,.918,466,342,58,56,.5,.8621,.3094],[.373,0,.912,128,517,23,20,.5,.824,.1105],[-.909,.003,.097,304,481,36,23,.5,.7791,.1271],[.502,.004,.428,404,422,72,51,.5,.8157,.2817],[-.397,.004,.748,2,422,72,55,.5,.8291,.3038],[.294,0,.757,415,342,47,59,.5,.8915,.3259],[-.199,.816,-.402,232,342,49,66,.0816,.9848,.3646]]},x5={file:"sail_fountain_l1.1fe5d23d",w:512,h:576,v:678,high:1.001,small:[[0,1.001,0,330,416,22,31,.5,.8387,.1713],[-.81,.002,-.788,440,262,51,63,.5,.8908,.348],[.802,.002,.808,2,416,52,62,.5,.8871,.3425],[0,.153,0,2,262,200,150,.5,1,.8286],[0,.715,0,206,262,130,110,.5,1,.6077]]},M5={file:"sail_garden_l1.aa99ba3a",w:320,h:320,v:246,high:.287,small:[[-.199,0,-.262,2,134,52,54,.5,.963,.2983],[-.127,0,.107,58,134,69,45,.5,.9778,.2486],[.252,0,.189,245,2,51,61,.5,.9508,.337],[.17,0,-.096,148,2,93,81,.5,.9877,.4475]]},S5={file:"sail_grandTemple_l1.6ed9f636",w:768,h:928,v:300,high:2.731,small:[[-1.017,.002,-.401,512,822,59,49,.5,.84,.2707],[-1.026,.004,.51,454,822,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,729,33,89,.5,.947,.4917],[-1.004,0,.785,708,599,32,90,.5,.9489,.4972],[-.476,.002,.827,575,822,52,39,.5,.8205,.2154],[.106,.002,.815,631,822,52,39,.5,.8205,.2154],[.651,.002,.861,320,822,59,61,.5,.8715,.337],[-.482,2.725,-.01,383,822,67,59,.0597,.9831,.3259]]},y5={file:"sail_grandTemple_l2.b9e08755",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,134,882,59,49,.5,.84,.2707],[-1.026,.004,.51,2,882,54,55,.5,.8684,.3038],[-1.087,.001,-.737,822,585,33,89,.5,.947,.4917],[-1.004,0,.785,786,585,32,90,.5,.9489,.4972],[-.476,.002,.827,223,882,52,39,.5,.8205,.2154],[.106,.002,.815,279,882,52,39,.5,.8205,.2154],[.651,.002,.861,348,807,59,61,.5,.8715,.337],[-.734,.935,-.742,64,807,24,67,.5,.9851,.3701],[-.734,.989,.641,102,807,24,66,.5,.9848,.3646],[-.172,1.001,.672,60,882,22,51,.5,.9804,.2817],[.391,1.206,.672,197,882,22,43,.5,.9767,.2375],[.992,1.062,.672,482,807,22,58,.5,.9828,.3204],[-.482,2.725,-.01,411,807,67,59,.0597,.9831,.3259]]},w5={file:"sail_grandTemple_l3.092a8141",w:896,h:1056,v:1134,high:2.712,small:[[-1.017,.002,-.401,132,883,59,49,.5,.84,.2707],[-1.026,.004,.51,2,883,54,55,.5,.8684,.3038],[-1.087,.001,-.737,2,715,33,89,.5,.947,.4917],[-1.004,0,.785,846,585,32,90,.5,.9489,.4972],[-.476,.002,.827,247,883,52,39,.5,.8205,.2154],[.106,.002,.815,303,883,52,39,.5,.8205,.2154],[.651,.002,.861,354,808,59,61,.5,.8715,.337],[-.734,.97,-.734,816,585,26,94,.5,.9894,.5193],[-.734,1.314,-.406,60,883,20,50,.5,.98,.2762],[-.734,1.001,.641,484,585,26,100,.5,.99,.5524],[-.164,1.1,.672,221,883,22,48,.5,.9792,.2652],[.391,1.218,.672,488,808,22,58,.5,.9828,.3204],[.969,1.199,.672,195,883,22,49,.5,.9796,.2707],[-.482,2.725,-.01,417,808,67,59,.0597,.9831,.3259]]},b5={file:"sail_herbGarden_l1.cfbaf4b5",w:512,h:608,v:228,high:1.175,small:[[-.24,.004,.608,150,509,72,61,.5,.8459,.337],[.212,.002,.624,78,509,68,66,.5,.8648,.3646],[.635,.001,.455,291,509,33,34,.5,.8612,.1878],[.544,.002,.675,328,509,26,28,.5,.8614,.1547],[-.522,.676,-.227,226,509,47,58,.1745,.4638,.3204]]},E5={file:"sail_herbGarden_l2.ca9362cb",w:576,h:576,v:363,high:1.175,small:[[-.24,.004,.608,2,436,72,61,.5,.8459,.337],[.212,.002,.624,432,360,68,66,.5,.8648,.3646],[.635,.001,.455,485,436,33,34,.5,.8612,.1878],[.544,.002,.675,136,501,26,28,.5,.8614,.1547],[-.602,.004,-.285,201,436,47,48,.5,.8667,.2652],[-.594,.004,.348,252,436,47,45,.5,.8578,.2486],[-.435,.002,-.757,58,501,35,29,.5,.829,.1602],[.194,.002,.778,97,501,35,29,.5,.829,.1602],[-.522,.676,-.227,78,436,47,58,.1745,.4638,.3204]]},T5={file:"sail_herbGarden_l3.42324edb",w:576,h:672,v:615,high:1.412,small:[[-.09,1.08,-.64,371,589,23,22,.5,.7045,.1215],[.346,1.196,-.717,449,589,21,21,.5,.7857,.116],[-.817,.004,-.578,400,465,79,55,.5,.8138,.3038],[-.902,.001,-.317,2,540,42,45,.5,.8711,.2486],[-.638,.003,.071,156,376,61,85,.5,.9049,.4696],[-.58,.004,.237,492,540,22,28,.5,.8786,.1547],[-.618,.004,.59,265,465,79,65,.5,.8425,.3591],[-.244,.001,.669,56,465,75,70,.5,.8606,.3867],[.695,.004,.778,135,465,63,70,.5,.8811,.3867],[.548,.002,.804,518,540,18,27,.5,.8919,.1492],[.246,1.18,.402,48,540,46,43,.087,.9767,.2375]]},A5={file:"sail_house_t1.f1163f90",w:512,h:544,v:240,high:1.238,small:[[.23,.003,.532,127,448,37,41,.5,.8732,.2265],[.489,.001,.542,73,448,50,45,.5,.8498,.2486],[-.859,0,-.844,180,355,63,75,.1746,.9867,.4143]]},R5={file:"sail_house_t2.ff29da40",w:640,h:704,v:579,high:1.751,small:[[-.581,.003,-.497,181,561,44,45,.5,.8658,.2486],[-.489,.002,-.218,440,561,27,31,.5,.871,.1713],[-.423,.002,-.104,409,561,27,32,.5,.875,.1768],[.188,1.595,.5,2,561,61,56,.082,.9821,.3094]]},C5={file:"sail_house_t3.926ebc91",w:640,h:768,v:594,high:1.805,small:[[-.746,.005,-.555,598,542,31,44,.5,.8982,.2431],[-.73,.002,-.27,534,542,60,50,.5,.8408,.2762],[-.829,.002,.896,313,542,35,74,.5,.933,.4088],[.758,.989,.32,510,713,42,6,.0952,.8333,.0331]]},P5={file:"sail_house_t4.ec34cbf5",w:704,h:768,v:903,high:1.852,small:[[-.437,1.821,-.063,329,702,28,22,.5,.4773,.1215],[.503,1.833,-.085,195,702,29,24,.5,.5417,.1326],[-.763,.002,.118,104,627,27,36,.5,.8889,.1989],[-.799,.004,.315,566,554,30,42,.5,.8962,.232],[-.613,.001,.504,135,627,24,36,.5,.8989,.1989],[-.857,.002,.931,625,262,35,94,.5,.9472,.5193],[.735,.002,.476,561,702,34,17,.5,.7153,.0939],[-.642,.002,-.683,597,627,27,30,.5,.8667,.1657],[.75,1.531,-.094,202,472,56,70,.1071,.9857,.3867]]},L5={file:"sail_house_t5.c0d9fb4f",w:640,h:800,v:1281,high:1.775,small:[[-.431,1.468,-.272,538,676,26,21,.5,.7143,.116],[.908,1.423,-.244,422,676,26,22,.5,.7386,.1215],[-.924,.23,-.221,567,480,19,37,.5,.8919,.2044],[.229,.23,.932,590,480,19,37,.5,.8919,.2044],[-.893,.176,-.626,568,676,23,21,.5,.8324,.116],[-.709,0,-.67,595,676,23,21,.5,.8324,.116],[-.563,.002,-.308,479,586,27,26,.5,.8462,.1436],[-.789,.176,.207,333,545,43,34,.5,.8259,.1878],[-.388,.002,.306,46,545,43,36,.5,.8356,.1989],[-.156,.001,.304,180,586,24,30,.5,.8787,.1657],[-.752,.181,.814,285,586,62,28,.5,.7071,.1547],[.807,0,.33,208,586,23,30,.5,.8827,.1657],[.758,0,.609,2,545,40,37,.5,.8497,.2044],[.654,.004,.315,510,586,30,26,.5,.8323,.1436],[.182,1.769,-.189,346,480,51,45,.0784,.9778,.2486]]},D5={file:"sail_inn_l1.491ae566",w:576,h:576,v:363,high:1.099,small:[[-.604,.002,-.255,257,446,52,42,.5,.8333,.232],[-.195,.001,.718,140,358,100,66,.5,.8067,.3646],[.21,.004,.512,435,446,29,35,.5,.8789,.1933],[.474,.004,.698,313,446,38,40,.5,.867,.221],[-.394,.002,-.684,468,446,18,35,.5,.9166,.1933],[-.514,.606,-.258,80,446,48,52,.1917,.3538,.2873]]},I5={file:"sail_inn_l2.c4165321",w:576,h:640,v:432,high:1.416,small:[[.451,1.397,-.283,83,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,531,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,124,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,90,555,30,31,.5,.8594,.1713],[-.414,0,.391,373,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,282,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,62,555,24,33,.5,.8897,.1823],[-.522,.003,.046,483,493,44,36,.5,.8322,.1989],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},U5={file:"sail_inn_l3.f17bf793",w:576,h:672,v:582,high:1.416,small:[[.451,1.397,-.283,327,594,17,20,.5,.95,.1105],[-.453,.236,-.75,262,424,46,63,.5,.9841,.348],[-.603,.001,-.627,547,493,25,35,.5,.8926,.1933],[-.36,.004,-.746,218,555,21,29,.5,.8869,.1602],[-.596,.004,-.482,184,555,30,31,.5,.8594,.1713],[-.414,0,.391,437,493,40,47,.5,.8817,.2596],[-.476,.002,.64,2,555,26,35,.5,.8891,.1933],[-.256,.004,.655,156,493,80,54,.5,.8081,.2983],[.253,.003,.618,346,493,87,48,.5,.7667,.2652],[.608,0,.61,32,555,26,35,.5,.8891,.1933],[.641,.001,.742,156,555,24,33,.5,.8897,.1823],[-.314,1.314,-.471,394,594,17,19,.5,.7368,.105],[-.515,.002,.163,126,555,26,34,.5,.8859,.1878],[-.89,.002,.335,282,493,60,52,.5,.8469,.2873],[-.561,.931,-.301,240,493,38,53,.15,.484,.2928]]},N5={file:"sail_landmark_l0.0e7b904d",w:960,h:1152,v:378,high:.23,small:[]},F5={file:"sail_landmark_l1.d0379d33",w:1024,h:1088,v:1650,high:.523,small:[]},O5={file:"sail_landmark_l2.ad83fd67",w:1024,h:1216,v:2340,high:.919,small:[]},B5={file:"sail_landmark_l3.def46265",w:1024,h:1280,v:2340,high:1.365,small:[]},k5={file:"sail_landmark_l4.21b14b5f",w:1088,h:1280,v:3048,high:2.124,small:[]},z5={file:"sail_landmark_l5.ffdc9cb1",w:1088,h:1312,v:3198,high:2.347,small:[[0,2.328,0,146,992,54,64,.07407407407407407,1,.3536],[-1.24,.816,-1.24,204,992,54,64,.07407407407407407,1,.3536],[1.24,.816,1.24,262,992,54,64,.07407407407407407,1,.3536]]},G5={file:"sail_lantern_l1.2f2664b8",w:256,h:256,v:162,high:.121,small:[[0,.089,0,2,2,84,184,.5,.9837,1.0165]]},H5={file:"sail_market_l1.80412910",w:832,h:992,v:738,high:2.268,small:[[-.764,.166,.729,644,390,81,103,.5,.8983,.569],[.902,.091,.731,729,390,78,101,.5,.8998,.558],[-1.096,.003,-.685,91,850,28,40,.5,.897,.221],[-1.309,.003,-.194,288,785,61,53,.5,.8475,.2928],[-1.265,0,.601,55,850,32,42,.5,.8905,.232],[-1.045,.001,.869,2,850,49,44,.5,.8491,.2431],[-.59,.004,1.024,555,710,79,67,.5,.8472,.3701],[.459,.001,.951,366,850,33,33,.5,.857,.1823],[.676,.001,1.011,483,785,58,50,.5,.8456,.2762],[1.008,.001,1.015,123,850,42,40,.5,.855,.221],[-.989,.003,-1.046,545,785,53,46,.5,.8452,.2541],[-1.144,.2,-.149,2,710,57,71,.5,.893,.3922],[-1.131,.214,.405,78,785,62,60,.5,.8633,.3315],[.232,.215,.721,2,785,72,61,.5,.8459,.337],[.709,.211,.342,313,850,49,35,.5,.8103,.1933],[.242,.95,.834,638,710,44,67,.7909,.4164,.3701]]},V5={file:"sail_market_l2.3bacb569",w:896,h:1088,v:891,high:2.597,small:[[-.764,.166,.729,2,513,81,103,.5,.8983,.569],[.902,.091,.731,87,513,78,101,.5,.8998,.558],[-1.096,.003,-.685,707,867,28,40,.5,.897,.221],[-1.309,.003,-.194,68,867,61,53,.5,.8475,.2928],[-1.265,0,.601,671,867,32,42,.5,.8905,.232],[-1.045,.001,.869,583,867,49,44,.5,.8491,.2431],[-.59,.004,1.024,156,794,79,67,.5,.8472,.3701],[.459,.001,.951,236,931,33,33,.5,.857,.1823],[.676,.001,1.011,133,867,58,50,.5,.8456,.2762],[1.008,.001,1.015,739,867,42,40,.5,.855,.221],[-.989,.003,-1.046,303,867,53,46,.5,.8452,.2541],[-1.144,.2,-.149,378,715,57,71,.5,.893,.3922],[-1.131,.214,.405,2,867,62,60,.5,.8633,.3315],[.232,.215,.721,627,794,72,61,.5,.8459,.337],[.709,.211,.342,183,931,49,35,.5,.8103,.1933],[.242,.95,.834,239,794,44,67,.7909,.4164,.3701]]},W5={file:"sail_market_l3.e127526a",w:896,h:1056,v:867,high:2.61,small:[[-.748,.166,.713,2,513,81,103,.5,.8983,.569],[.917,.091,.716,87,513,78,101,.5,.8998,.558],[-1.081,.003,-.7,421,865,28,40,.5,.897,.221],[-1.294,.003,-.21,760,794,61,53,.5,.8475,.2928],[-1.25,0,.586,243,865,32,42,.5,.8905,.232],[-1.029,.001,.853,190,865,49,44,.5,.8491,.2431],[-.575,.004,1.008,269,794,79,67,.5,.8472,.3701],[.475,.001,.935,210,915,33,33,.5,.857,.1823],[.692,.001,.996,825,794,58,50,.5,.8456,.2762],[1.024,.001,.999,453,865,42,40,.5,.855,.221],[-.973,.003,-1.062,2,865,53,46,.5,.8452,.2541],[-1.129,.2,-.164,172,715,57,71,.5,.893,.3922],[-1.116,.214,.389,550,794,62,60,.5,.8633,.3315],[.248,.215,.705,474,794,72,61,.5,.8459,.337],[.725,.211,.326,795,865,49,35,.5,.8103,.1933],[.172,1.148,.719,248,620,58,87,.069,.9885,.4806]]},X5={file:"sail_mine_l1.86e24c5e",w:512,h:640,v:294,high:.867,small:[[-.346,.004,.284,405,434,54,52,.5,.8608,.2873],[-.84,.001,.215,254,507,74,49,.5,.8033,.2707],[.084,.004,-.052,132,560,30,35,.5,.8754,.1933],[.242,0,.891,332,507,40,39,.5,.8574,.2154],[.036,.002,.62,283,560,26,25,.5,.8448,.1381],[.602,.001,.843,226,560,24,31,.5,.8826,.1713],[.764,.001,.849,254,560,25,31,.5,.8787,.1713],[.16,.81,.363,294,434,57,63,.0702,.9841,.348]]},q5={file:"sail_mine_l2.16f76984",w:640,h:704,v:459,high:1.308,small:[[-.188,0,-.406,262,2,146,206,.5,.9903,1.138],[-.566,.001,.113,214,535,50,46,.5,.853,.2541],[-.57,0,.437,268,535,48,45,.5,.8551,.2486],[-.162,.004,-.205,83,634,30,29,.5,.8497,.1602],[-.172,0,.023,501,589,40,38,.5,.8537,.2099],[-.754,.001,-.746,474,473,74,57,.5,.8309,.3149],[-.014,.004,.631,2,634,22,31,.5,.8903,.1713],[-.01,0,.764,590,589,23,32,.5,.89,.1768],[.873,0,.818,117,634,23,29,.5,.8786,.1602],[-.147,.004,.467,183,634,22,22,.5,.8455,.1215],[-.051,.925,.184,545,589,41,38,.0976,.9737,.2099]]},Y5={file:"sail_mine_l3.6814c35c",w:576,h:640,v:453,high:1.18,small:[[.039,.395,-.414,262,2,110,147,.5,.966,.8121],[-.515,.001,.164,376,2,108,123,.5,.8885,.6795],[-.919,.002,-.132,141,552,35,32,.5,.845,.1768],[-.726,0,.094,180,552,32,32,.5,.8562,.1768],[-.721,.004,.283,274,552,30,30,.5,.8547,.1657],[-.417,.002,-.63,308,552,34,30,.5,.8387,.1657],[-.55,.002,-.309,52,552,34,33,.5,.8533,.1823],[-.42,.004,.819,242,453,80,50,.5,.7928,.2762],[.039,.001,.875,326,453,66,45,.5,.8071,.2486],[.476,.004,.903,90,552,47,33,.5,.8061,.1823],[-.764,.004,-.838,160,508,64,38,.5,.7779,.2099],[.256,.004,.604,420,552,30,27,.5,.8385,.1492],[.787,.004,.87,216,552,54,32,.5,.7737,.1768],[.52,1.174,.098,454,552,35,27,.1143,.963,.1492]]},$5={file:"sail_pestControl_l1.c4e52937",w:512,h:640,v:228,high:1.182,small:[[-.632,.002,.28,313,506,60,54,.5,.8526,.2983],[-.382,.002,.562,2,581,26,30,.5,.8707,.1657],[-.173,.001,.646,242,506,67,58,.5,.8483,.3204],[.419,.001,.691,286,412,92,85,.5,.8612,.4696],[-.5,0,-.664,440,506,32,45,.5,.8978,.2486],[-.617,0,-.438,32,581,32,24,.5,.8083,.1326],[-.496,1.072,-.105,377,506,59,48,.8983,.9792,.2652]]},K5={file:"sail_pestControl_l2.6d896d90",w:576,h:576,v:333,high:1.175,small:[[-.489,.003,.719,2,360,87,72,.5,.8444,.3977],[-.56,.001,.337,289,436,33,33,.5,.857,.1823],[-.617,.004,-.285,203,436,47,41,.5,.8439,.2265],[-.465,.005,-.555,254,436,31,37,.5,.8789,.2044],[.163,0,.634,397,360,76,64,.5,.8456,.3536],[.467,.004,.69,135,436,30,45,.5,.9031,.2486],[-.522,.676,-.227,84,436,47,58,.1745,.4638,.3204]]},Z5={file:"sail_pestControl_l3.80d0aa3d",w:512,h:608,v:258,high:1.568,small:[[-.396,.472,-.396,154,429,55,56,.5,.9643,.3094],[-.645,.004,.297,262,490,39,53,.5,.8974,.2928],[-.465,.004,.493,355,490,29,46,.5,.9078,.2541],[-.151,.003,.417,437,262,62,85,.5,.9035,.4696],[.22,.004,.444,305,490,46,51,.5,.8769,.2817],[.473,0,.449,388,490,40,46,.5,.8791,.2541],[.503,.003,.79,2,262,95,96,.5,.8733,.5303],[-.444,.004,-.596,432,490,22,33,.5,.897,.1823],[.759,.003,.296,282,548,20,26,.5,.8785,.1436],[.166,1.562,-.166,306,548,46,25,.087,.96,.1381]]},J5={file:"sail_plantation1_l1.cc8834a1",w:576,h:608,v:282,high:1.326,small:[[-.659,.002,-.731,145,518,34,32,.5,.8487,.1768],[-.627,.004,-.513,521,452,38,39,.5,.8636,.2154],[-.577,.004,.147,69,518,38,37,.5,.8562,.2044],[-.524,.004,.34,308,518,29,26,.5,.8369,.1436],[-.421,.002,-.837,183,518,26,32,.5,.8788,.1768],[-.228,0,.42,2,452,73,62,.5,.8465,.3425],[.078,.004,.411,2,518,29,39,.5,.8913,.2154],[-.79,.002,.919,314,358,85,73,.5,.8499,.4033],[-.401,.004,.916,111,518,30,34,.5,.8718,.1878],[.834,.004,.791,35,518,30,39,.5,.8882,.2154],[.663,.002,.81,277,518,27,27,.5,.8519,.1492],[.505,.002,.527,192,358,118,80,.5,.8135,.4419],[-.418,1.059,-.324,383,452,48,56,.0833,.9821,.3094]]},Q5={file:"sail_plantation1_l2.fe163c7a",w:512,h:640,v:321,high:1.462,small:[[-.591,.002,-.429,148,457,43,62,.5,.9045,.3425],[-.563,.004,-.292,471,526,29,27,.5,.843,.1492],[-.54,.002,.263,264,526,27,28,.5,.8571,.1547],[-.53,.003,.413,2,573,20,25,.5,.8736,.1381],[-.469,.003,.645,2,526,45,43,.5,.8567,.2375],[.121,0,.598,154,363,148,81,.5,.7714,.4475],[-.015,.001,.758,236,526,24,29,.5,.8745,.1602],[.247,.002,.753,136,573,26,22,.5,.8236,.1215],[.443,.004,.76,110,573,22,23,.5,.8522,.1271],[.65,.004,.733,82,526,22,30,.5,.8867,.1657],[-.53,.689,-.211,195,457,44,62,.1864,.4742,.3425]]},j5={file:"sail_plantation1_l3.34bcc01b",w:640,h:768,v:534,high:1.959,small:[[-.955,.005,-.701,64,576,56,49,.5,.8473,.2707],[-.765,.001,-.727,229,576,50,47,.5,.8562,.2596],[-.792,.002,-.458,330,669,26,21,.5,.8152,.116],[-.688,.004,.098,70,629,21,33,.5,.9006,.1823],[-.678,0,.221,95,629,23,33,.5,.8933,.1823],[-.947,.004,.713,555,509,64,60,.5,.8593,.3315],[-.8,.002,.941,450,629,26,27,.5,.8563,.1492],[-.984,.001,.992,584,629,24,25,.5,.8544,.1381],[-.409,.004,.924,505,418,88,64,.5,.8231,.3536],[.082,.004,.868,124,576,63,49,.5,.8302,.2707],[.609,.004,.973,300,418,71,72,.5,.8711,.3977],[.147,1.963,-.139,571,576,48,40,.0833,.975,.221]]},tg={file:"sail_plantation2_l1.ca144d78",w:576,h:608,v:420,high:1.139,small:[[-.726,.003,-.298,2,262,94,111,.5,.8915,.6132],[-.343,.002,.257,166,377,84,77,.5,.8592,.4254],[-.479,.004,.604,278,464,72,58,.5,.8379,.3204],[.396,.004,.573,527,464,30,33,.5,.8679,.1823],[.592,.001,.568,2,527,33,31,.5,.8477,.1713],[.413,.002,.716,170,527,27,25,.5,.84,.1381],[.764,.002,.552,466,377,43,64,.5,.9075,.3536],[-.808,.001,-.535,299,527,24,24,.5,.8483,.1326],[-.806,.001,-.237,39,527,25,26,.5,.8554,.1436],[-.644,.002,.019,418,464,52,37,.5,.8108,.2044],[.324,1.084,.449,354,464,60,38,.0667,.9737,.2099]]},eg={file:"sail_plantation2_l2.4ea9df27",w:576,h:608,v:414,high:1.175,small:[[-.79,.002,.013,2,360,101,91,.5,.8585,.5027],[-.789,.001,.687,118,455,74,59,.5,.8366,.3259],[-.268,.004,.643,411,360,72,67,.5,.8597,.3701],[-.334,.004,.826,94,519,30,26,.5,.8323,.1436],[-.086,.004,.778,383,455,29,30,.5,.8587,.1657],[.393,.066,.584,512,455,28,28,.5,.8529,.1547],[.564,.004,.678,306,455,38,33,.5,.8388,.1823],[.648,.005,.434,348,455,31,31,.5,.8555,.1713],[-.533,0,.35,128,519,23,25,.5,.8592,.1381],[-.522,.676,-.227,196,455,47,58,.1745,.4638,.3204]]},ng={file:"sail_plantation2_l3.7b9fd0f5",w:576,h:640,v:678,high:1.352,small:[[-.718,.003,-.306,2,262,94,111,.5,.8915,.6132],[-.335,.002,.249,166,377,84,77,.5,.8592,.4254],[-.471,.004,.596,278,464,72,58,.5,.8379,.3204],[.404,.004,.565,527,464,30,33,.5,.8679,.1823],[.6,.001,.56,2,527,33,31,.5,.8477,.1713],[.421,.002,.708,170,527,27,25,.5,.84,.1381],[.772,.002,.544,490,377,43,64,.5,.9075,.3536],[-.801,.001,-.543,355,527,24,24,.5,.8483,.1326],[-.798,.001,-.245,39,527,25,26,.5,.8554,.1436],[-.636,.002,.011,418,464,52,37,.5,.8108,.2044],[.332,1.084,.441,354,464,60,38,.0667,.9737,.2099]]},ig={file:"sail_quarry_l1.6c5dc7ea",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},sg={file:"sail_quarry_l2.35bc4ccc",w:512,h:640,v:258,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,296,362,92,67,.5,.8239,.3701],[-.825,.003,.743,392,362,95,65,.5,.8129,.3591],[-.321,.004,.918,416,438,71,47,.5,.8026,.2596],[-.042,.004,.495,40,503,54,44,.5,.8355,.2431],[-.111,.001,.13,274,438,75,54,.5,.8193,.2983],[-.094,0,-.211,155,552,32,35,.5,.8686,.1933],[.6,.001,.81,277,552,25,31,.5,.8787,.1713],[.749,.001,.802,306,552,25,31,.5,.8787,.1713],[.602,.434,.772,2,503,34,45,.8765,.4644,.2486]]},rg={file:"sail_quarry_l3.25ffe9e1",w:576,h:608,v:513,high:.785,small:[[-.588,.004,-.193,262,2,104,105,.5,.8739,.58],[-.843,.001,.195,120,339,92,67,.5,.8239,.3701],[-.825,.003,.743,216,339,95,65,.5,.8129,.3591],[-.321,.004,.918,280,410,71,47,.5,.8026,.2596],[-.042,.004,.495,393,410,54,44,.5,.8355,.2431],[-.111,.001,.13,138,410,75,54,.5,.8193,.2983],[-.094,0,-.211,443,475,32,35,.5,.8686,.1933],[.6,.001,.81,31,520,25,31,.5,.8787,.1713],[.749,.001,.802,60,520,25,31,.5,.8787,.1713],[.602,.434,.772,355,410,34,45,.8765,.4644,.2486]]},ag={file:"sail_shipyard_l1.2c6241b9",w:512,h:512,v:396,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,356,82,50,.5,.788,.2762],[.723,.001,-.192,435,356,66,47,.5,.8153,.2596],[-.585,.003,-.329,472,421,28,29,.5,.8579,.1602],[-.287,.005,-.111,286,421,56,42,.5,.8219,.232],[-.856,.004,.305,368,356,63,50,.5,.8336,.2762],[-.714,.003,.511,402,421,28,32,.5,.8712,.1768],[-.683,.002,-.63,434,421,34,31,.5,.8439,.1713],[-.014,0,.744,2,262,123,90,.5,.8276,.4972],[.543,.663,-.566,346,421,52,35,.0962,.9714,.1933]]},og={file:"sail_shipyard_l2.8e147ce6",w:512,h:576,v:570,high:.794,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,149,475,28,29,.5,.8579,.1602],[-.287,.005,-.111,334,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,91,475,28,32,.5,.8712,.1768],[-.784,.004,-.544,394,428,54,38,.5,.8095,.2099],[-.219,0,.844,340,2,150,100,.5,.98,.5524],[.543,.663,-.566,452,428,52,35,.0962,.9714,.1933]]},lg={file:"sail_shipyard_l3.82d79070",w:576,h:576,v:672,high:1.026,small:[[.653,.001,.347,262,2,74,113,.5,.9147,.6242],[.723,0,.73,282,363,82,50,.5,.788,.2762],[.723,.001,-.192,435,363,66,47,.5,.8153,.2596],[-.585,.003,-.329,499,428,28,29,.5,.8579,.1602],[-.287,.005,-.111,233,428,56,42,.5,.8219,.232],[-.856,.004,.305,368,363,63,50,.5,.8336,.2762],[-.714,.003,.511,441,428,28,32,.5,.8712,.1768],[-.784,.004,-.544,293,428,54,38,.5,.8095,.2099],[-.188,0,.938,340,2,186,111,.5,.982,.6132],[.543,.663,-.566,351,428,52,35,.0962,.9714,.1933]]},cg={file:"sail_shrine_l1.9dce47c8",w:512,h:640,v:588,high:1.602,small:[[-.323,1.135,-.059,442,524,22,27,.5,.8889,.1492],[-.625,.001,-.321,272,524,24,33,.5,.8897,.1823],[-.577,.002,.335,300,524,26,33,.5,.8824,.1823],[-.246,.004,.586,232,451,55,54,.5,.8637,.2983],[-.284,1.594,-.02,359,451,59,45,.0847,.9778,.2486]]},hg={file:"sail_shrine_l2.bd5e2100",w:576,h:640,v:699,high:1.624,small:[[-.33,1.187,-.049,193,558,21,27,.5,.6667,.1492],[-.718,.002,-.743,283,452,52,48,.5,.8542,.2652],[-.63,.002,-.327,436,516,27,32,.5,.875,.1768],[-.575,.002,.337,467,516,27,32,.5,.875,.1768],[-.262,.003,.587,158,452,53,50,.5,.8576,.2762],[-.297,1.627,-.015,339,452,55,45,.0727,.9778,.2486]]},dg={file:"sail_shrine_l3.b2c8dbd4",w:576,h:704,v:702,high:1.81,small:[[-.322,1.258,-.069,2,621,22,27,.5,.2222,.1492],[-.984,.153,-.375,140,621,18,22,.5,.8182,.1215],[-.986,.153,.514,162,621,17,22,.5,.8182,.1215],[-.702,.004,-.759,338,454,54,53,.5,.8634,.2928],[-.619,.001,-.331,428,581,25,32,.5,.8825,.1768],[-.567,.002,.329,457,581,27,32,.5,.875,.1768],[-.25,.004,.598,396,454,55,53,.5,.8611,.2928],[.581,.001,.603,488,581,25,32,.5,.8825,.1768],[-.279,1.794,-.026,517,581,47,31,.1064,.9677,.1713]]},ug={file:"sail_smithy_l1.09d288a2",w:576,h:640,v:360,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,521,454,38,48,.5,.8892,.2652],[.208,.003,.807,438,531,28,33,.5,.8752,.1823],[.446,.002,.905,282,454,52,62,.5,.8871,.3425],[.809,.001,.488,2,531,50,46,.5,.853,.2541],[.701,.004,.315,536,531,22,25,.5,.864,.1381],[.816,.004,.743,2,581,21,25,.5,.8688,.1381],[-.876,.003,-.667,338,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,214,531,26,37,.5,.8951,.2044],[-.531,0,-.68,56,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,470,531,44,33,.5,.817,.1823],[-.191,.001,.253,459,454,58,50,.5,.8456,.2762],[-.522,.689,-.563,411,454,44,54,.1636,.4333,.2983]]},fg={file:"sail_smithy_l2.8506abb8",w:576,h:672,v:417,high:1.182,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,106,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,354,454,52,62,.5,.8871,.3425],[.809,.001,.488,179,531,50,46,.5,.853,.2541],[.701,.004,.315,535,589,22,25,.5,.864,.1381],[.816,.004,.743,2,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,488,454,69,54,.5,.8326,.2983],[-.558,.002,-.833,391,531,26,37,.5,.8951,.2044],[-.531,0,-.68,233,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,489,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,410,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,2,531,52,54,.5,.8704,.2983],[-.522,.689,-.563,58,531,44,54,.1636,.4333,.2983]]},pg={file:"sail_smithy_l3.6c9383e0",w:576,h:704,v:495,high:1.333,small:[[.175,.004,.274,360,262,79,92,.5,.8887,.5082],[-.104,.004,.698,131,531,38,48,.5,.8892,.2652],[.208,.003,.807,96,589,28,33,.5,.8752,.1823],[.446,.002,.905,414,454,52,62,.5,.8871,.3425],[.809,.001,.488,204,531,50,46,.5,.853,.2541],[.701,.004,.315,80,627,22,25,.5,.864,.1381],[.816,.004,.743,106,627,21,25,.5,.8688,.1381],[-.876,.003,-.667,2,531,69,54,.5,.8326,.2983],[-.558,.002,-.833,416,531,26,37,.5,.8951,.2044],[-.531,0,-.68,258,531,40,44,.5,.8736,.2431],[-.573,.003,-.474,128,589,44,33,.5,.817,.1823],[-.386,.001,.152,541,589,24,27,.5,.8652,.1492],[-.209,0,.283,324,361,65,82,.5,.8956,.453],[-.894,.001,.426,470,454,74,60,.5,.8393,.3315],[-.86,.003,.692,176,589,45,33,.5,.8133,.1823],[-.554,.002,.843,75,531,52,54,.5,.8704,.2983],[-.449,1.123,-.434,354,454,56,63,.0714,.9841,.348]]},mg={file:"sail_statue_l1.4df79f3e",w:320,h:352,v:144,high:.517,small:[[.006,.517,.1,2,2,115,164,.5,.9573,.906]]},gg={file:"sail_theatre_l1.70a1db8b",w:704,h:864,v:393,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,111,733,43,48,.1442,.425,.2652]]},_g={file:"sail_theatre_l2.240a3020",w:704,h:864,v:411,high:.785,small:[[-1.293,.004,.555,2,390,29,83,.5,.9489,.4585],[-1.28,.004,-.431,35,390,30,80,.5,.9455,.4419],[-1.366,.003,-.579,2,618,44,56,.5,.8921,.3094],[-.884,.002,-.987,2,733,51,49,.5,.8596,.2707],[.715,0,1.098,632,554,40,60,.5,.9073,.3315],[-.968,.003,.772,136,618,86,54,.5,.7948,.2983],[-.898,0,1.187,50,618,82,56,.5,.8107,.3094],[-1.12,.466,-.207,57,733,43,48,.1442,.425,.2652]]},vg={file:"sail_theatre_l3.da64b9ac",w:768,h:800,v:651,high:1.027,small:[[-1.293,.004,.555,680,2,29,83,.5,.9489,.4585],[-1.28,.004,-.431,713,2,30,80,.5,.9455,.4419],[-1.366,.003,-.579,424,536,44,56,.5,.8921,.3094],[-.884,.002,-.987,395,655,51,49,.5,.8596,.2707],[.715,0,1.098,380,536,40,60,.5,.9073,.3315],[-.968,.003,.772,558,536,86,54,.5,.7948,.2983],[-.898,0,1.187,472,536,82,56,.5,.8107,.3094],[-1.12,.466,-.207,450,655,43,48,.1442,.425,.2652]]},xg={file:"sail_watchtower_l1.d8cc94fe",w:384,h:448,v:324,high:1.684,small:[[.203,.001,.304,230,328,24,33,.5,.8897,.1823],[-.006,0,.26,2,2,43,186,.5,.9839,1.0275],[.047,1.671,-.047,258,328,53,31,.0755,.9677,.1713]]},Mg={file:"sail_watchtower_l2.007db83b",w:384,h:352,v:324,high:1.684,small:[[.203,.001,.304,230,245,24,33,.5,.8897,.1823],[.058,.002,.282,315,245,27,30,.5,.8667,.1657],[.047,1.671,-.047,258,245,53,31,.0755,.9677,.1713]]},Sg={file:"sail_watchtower_l3.9b9a8d39",w:384,h:352,v:294,high:1.684,small:[[.059,.002,.284,168,247,26,28,.5,.8614,.1547],[.203,.001,.304,140,247,24,31,.5,.8826,.1713],[.055,1.671,-.055,83,247,53,32,.0755,.9688,.1768]]},yg={file:"sail_weaver_l1.b81461e4",w:576,h:608,v:288,high:1.193,small:[[.77,0,.785,359,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,41,527,30,33,.5,.8679,.1823],[-.317,.004,.188,266,452,55,64,.5,.885,.3536],[-.165,.002,.403,2,527,35,35,.5,.8583,.1933],[-.862,.004,.502,376,452,46,58,.5,.8917,.3204],[-.828,.004,.801,325,452,47,61,.5,.8951,.337],[-.556,.002,.857,501,452,43,40,.5,.852,.221],[.507,.003,.387,196,359,87,84,.5,.8667,.464],[-.5,1.123,-.406,426,452,51,46,.0784,.9783,.2541]]},wg={file:"sail_weaver_l2.3201e3c9",w:576,h:672,v:489,high:1.212,small:[[.77,0,.785,433,359,44,79,.5,.9235,.4364],[-.643,.004,-.654,529,533,30,33,.5,.8679,.1823],[-.317,.004,.188,396,452,55,64,.5,.885,.3536],[-.165,.002,.403,490,533,35,35,.5,.8583,.1933],[-.862,.004,.502,506,452,46,58,.5,.8917,.3204],[-.828,.004,.801,455,452,47,61,.5,.8951,.337],[-.556,.002,.857,369,533,43,40,.5,.852,.221],[.507,.003,.387,270,359,87,84,.5,.8667,.464],[-.811,.003,-.79,196,359,70,85,.5,.8922,.4696],[-.162,.004,.873,2,533,72,58,.5,.8379,.3204],[-.5,1.123,-.406,160,533,51,46,.0784,.9783,.2541]]},bg={file:"sail_weaver_l3.2a42da26",w:640,h:672,v:753,high:1.492,small:[[.778,0,.777,433,359,44,79,.5,.9235,.4364],[-.635,.004,-.662,323,527,30,33,.5,.8679,.1823],[-.309,.004,.18,266,452,55,64,.5,.885,.3536],[-.157,.002,.396,284,527,35,35,.5,.8583,.1933],[-.854,.004,.495,376,452,46,58,.5,.8917,.3204],[-.821,.004,.793,325,452,47,61,.5,.8951,.337],[-.548,.002,.849,108,527,43,40,.5,.852,.221],[.515,.003,.379,270,359,87,84,.5,.8667,.464],[-.803,.003,-.798,196,359,70,85,.5,.8922,.4696],[-.154,.004,.865,426,452,72,58,.5,.8379,.3204],[.196,1.489,-.345,229,527,51,37,.098,.973,.2044]]},Eg={file:"sail_woodcutter_l1.8475f471",w:512,h:608,v:186,high:1.091,small:[[-.754,.004,-.531,356,357,105,74,.5,.8195,.4088],[-.18,0,.266,68,516,40,40,.5,.861,.221],[.031,.005,.254,112,516,31,38,.5,.8821,.2099],[-.759,.003,.559,42,444,69,66,.5,.863,.3646],[-.25,.004,.817,395,444,89,58,.5,.8028,.3204],[.407,.001,.585,260,357,92,76,.5,.8447,.4198],[-.328,.957,-.359,2,516,62,58,.0806,.9828,.3204]]},Tg={file:"sail_woodcutter_l2.b5c83d3d",w:576,h:640,v:381,high:1.091,small:[[-.818,.001,-.608,356,357,99,71,.5,.822,.3922],[-.546,.002,-.54,126,514,68,49,.5,.818,.2707],[-.318,.001,-.905,238,572,33,25,.5,.8112,.1381],[-.836,0,-.109,198,514,48,44,.5,.8518,.2431],[-.831,.004,.284,475,514,46,32,.5,.8038,.1768],[-.759,.003,.559,2,444,69,66,.5,.863,.3646],[-.23,0,.793,421,444,90,58,.5,.8007,.3204],[-.169,.003,.29,250,514,37,41,.5,.8732,.2265],[.035,.005,.258,384,514,31,39,.5,.8851,.2154],[.414,0,.203,291,514,48,41,.5,.841,.2265],[.415,.001,.593,260,357,92,72,.5,.8361,.3977],[.563,.002,.866,2,514,76,54,.5,.817,.2983],[-.328,.97,-.359,75,444,62,59,.0806,.9831,.3259]]},Ag={file:"sail_woodcutter_l3.2ae291c3",w:576,h:640,v:507,high:1.088,small:[[-.849,.001,-.576,166,357,99,70,.5,.8194,.3867],[-.577,.002,-.509,2,507,68,46,.5,.8061,.2541],[-.334,.001,-.889,85,557,33,27,.5,.8252,.1492],[-.844,.004,-.105,114,507,47,42,.5,.8476,.232],[-.854,.004,.291,300,507,46,32,.5,.8038,.1768],[-.774,.003,.575,349,357,69,66,.5,.863,.3646],[-.246,0,.808,68,443,90,58,.5,.8007,.3204],[-.19,.004,.299,258,507,38,39,.5,.8636,.2154],[.018,.001,.275,221,507,33,40,.5,.882,.221],[.369,0,.53,422,357,116,66,.5,.7776,.3646],[.532,.002,.898,482,443,76,50,.5,.8024,.2762],[-.391,1.008,-.297,2,443,62,60,.0806,.9833,.3315]]},Rg={sail_barracks_l1:K3,sail_barracks_l2:Z3,sail_barracks_l3:J3,sail_bathhouse_l1:Q3,sail_bathhouse_l2:j3,sail_bathhouse_l3:t5,sail_clinic_l1:e5,sail_clinic_l2:n5,sail_clinic_l3:i5,sail_depot_l1:s5,sail_depot_l2:r5,sail_depot_l3:a5,sail_farm_l1:o5,sail_farm_l2:l5,sail_farm_l3:c5,sail_fibreFarm_l1:h5,sail_fibreFarm_l2:d5,sail_fibreFarm_l3:u5,sail_fireStation_l1:f5,sail_fireStation_l2:p5,sail_fireStation_l3:m5,sail_fishery_l1:g5,sail_fishery_l2:_5,sail_fishery_l3:v5,sail_fountain_l1:x5,sail_garden_l1:M5,sail_grandTemple_l1:S5,sail_grandTemple_l2:y5,sail_grandTemple_l3:w5,sail_herbGarden_l1:b5,sail_herbGarden_l2:E5,sail_herbGarden_l3:T5,sail_house_t1:A5,sail_house_t2:R5,sail_house_t3:C5,sail_house_t4:P5,sail_house_t5:L5,sail_inn_l1:D5,sail_inn_l2:I5,sail_inn_l3:U5,sail_landmark_l0:N5,sail_landmark_l1:F5,sail_landmark_l2:O5,sail_landmark_l3:B5,sail_landmark_l4:k5,sail_landmark_l5:z5,sail_lantern_l1:G5,sail_market_l1:H5,sail_market_l2:V5,sail_market_l3:W5,sail_mine_l1:X5,sail_mine_l2:q5,sail_mine_l3:Y5,sail_pestControl_l1:$5,sail_pestControl_l2:K5,sail_pestControl_l3:Z5,sail_plantation1_l1:J5,sail_plantation1_l2:Q5,sail_plantation1_l3:j5,sail_plantation2_l1:tg,sail_plantation2_l2:eg,sail_plantation2_l3:ng,sail_quarry_l1:ig,sail_quarry_l2:sg,sail_quarry_l3:rg,sail_shipyard_l1:ag,sail_shipyard_l2:og,sail_shipyard_l3:lg,sail_shrine_l1:cg,sail_shrine_l2:hg,sail_shrine_l3:dg,sail_smithy_l1:ug,sail_smithy_l2:fg,sail_smithy_l3:pg,sail_statue_l1:mg,sail_theatre_l1:gg,sail_theatre_l2:_g,sail_theatre_l3:vg,sail_watchtower_l1:xg,sail_watchtower_l2:Mg,sail_watchtower_l3:Sg,sail_weaver_l1:yg,sail_weaver_l2:wg,sail_weaver_l3:bg,sail_woodcutter_l1:Eg,sail_woodcutter_l2:Tg,sail_woodcutter_l3:Ag},Cg=2048,Pg=2048,Lg={traders:{v:342,small:[[.806,.004,.388],[.499,.258,.832],[-.367,.004,.013],[-.903,.243,.927]]},market:{v:630,small:[[-.342,.048,-.168],[.171,.054,.329],[.327,0,1.178],[-1.188,.004,-.308],[-1.031,.002,-.322],[-1.069,.322,1.373],[-.92,.003,.648],[-.076,.719,.076]]},fishers:{v:168,small:[[-.782,.001,-.385],[.068,.002,.246],[-.325,.002,.041],[-.206,.002,.206],[.872,.883,-.356]]},timber:{v:336,small:[[-.167,.004,.682],[-.641,1.12,-.32]]},shrine:{v:348,small:[[.102,.36,.732]]},compound:{v:156,small:[[-.644,0,.442],[-.605,.002,.604],[.724,.002,.823]]},farm:{v:138,small:[[.01,.003,.719],[-.604,.004,.26],[-.761,.004,.228],[-.184,.003,.728],[.062,.004,.222],[-.726,.994,-.368]]},weaving:{v:258,small:[[-.034,0,.551],[-.059,.002,.025],[.092,.001,.818],[-.15,.005,.822]]},wharf:{v:138,small:[[.56,.129,.707],[.168,.129,.534],[-.23,.13,.463],[-.751,.002,-.495],[-.593,.001,-.321],[-.573,.003,.15],[-.579,.002,.286],[-.444,1.029,-.204]]},canoes:{v:258,small:[[-.841,0,.058],[-.463,.004,-.739],[-.803,.001,-.499],[-.207,.005,-.829]]},cottonfarm:{v:276,small:[[-.678,.004,-.455],[-.659,.002,-.309],[-.652,.001,.34],[-.649,.002,.481],[-.42,.004,.647],[-.465,.1,.305],[-.317,.099,.454],[-.517,.097,-.233],[-.287,.096,-.076],[.346,.004,.678]]}},Dg={traders0:[751,1867,22,29,.4932,.8865,.1602],traders1:[1611,1823,19,34,.4947,.9089,.1878],traders2:[949,1867,19,26,.5053,.8734,.1436],traders3:[499,1607,52,54,.0962,.9815,.2983],market0:[291,1867,25,31,.51,.8548,.1713],market1:[812,1867,24,28,.5,.8431,.1547],market2:[1032,1461,31,63,.5048,.927,.348],market3:[349,1541,35,59,.5,.9103,.3259],market4:[265,1867,20,32,.4925,.9061,.1768],market5:[799,1724,60,41,.4992,.8,.2265],market6:[1324,1777,68,40,.5015,.7726,.221],market7:[1068,1823,53,36,.0755,.9722,.1989],fishers0:[77,1724,59,46,.5017,.8327,.2541],fishers1:[865,1724,63,41,.4952,.7829,.2265],fishers2:[1162,1823,36,35,.4903,.8573,.1933],fishers3:[1194,1867,36,23,.5,.7823,.1271],fishers4:[3,1724,68,47,.0735,.9787,.2596],timber0:[142,1724,40,46,.4987,.863,.2541],timber1:[883,1461,73,66,.0685,.9848,.3646],shrine0:[453,1607,40,55,.4938,.8909,.3038],compound0:[931,1823,34,38,.5029,.8528,.2099],compound1:[1236,1867,24,20,.4937,.8048,.1105],compound2:[1113,1177,65,91,.0462,.989,.5027],farm0:[1110,1607,70,53,.5036,.8283,.2928],farm1:[297,1724,36,45,.5014,.88,.2486],farm2:[842,1867,36,28,.4958,.8071,.1547],farm3:[163,1867,36,33,.4903,.8425,.1823],farm4:[1029,1823,33,37,.4939,.8541,.2044],farm5:[1698,1668,51,48,.9216,.9792,.2652],weaving0:[1755,1668,40,48,.5037,.8833,.2652],weaving1:[188,1724,38,46,.4921,.8717,.2541],weaving2:[934,1724,37,41,.5,.8608,.2265],weaving3:[1204,1823,44,35,.5,.8145,.1933],wharf0:[1387,935,70,110,.5036,.91,.6077],wharf1:[629,1607,58,54,.4966,.8556,.2983],wharf2:[971,1823,52,38,.4981,.8131,.2099],wharf3:[1069,1461,71,63,.5,.8411,.348],wharf4:[322,1867,20,31,.5,.8777,.1713],wharf5:[205,1867,26,33,.4942,.8727,.1823],wharf6:[884,1867,25,28,.498,.8571,.1547],wharf7:[1186,1607,59,52,.0847,.9808,.2873],canoes0:[1251,1607,74,52,.4966,.8172,.2873],canoes1:[915,1867,28,28,.5036,.8464,.1547],canoes2:[348,1867,41,31,.4963,.813,.1713],canoes3:[232,1724,59,46,.4983,.8153,.2541],cottonfarm0:[237,1867,22,33,.5,.897,.1823],cottonfarm1:[425,1867,34,30,.5,.8387,.1657],cottonfarm2:[395,1867,24,31,.5,.8826,.1713],cottonfarm3:[779,1867,27,29,.5,.8621,.1602],cottonfarm4:[1254,1823,38,35,.5,.848,.1933],cottonfarm5:[1298,1823,31,35,.5,.872,.1933],cottonfarm6:[1127,1823,29,36,.5,.8822,.1989],cottonfarm7:[457,1541,44,59,.5,.8976,.3259],cottonfarm8:[1446,1461,57,63,.5,.8794,.348],cottonfarm9:[962,1461,64,65,.5,.8702,.3591]},Ii={w:Cg,h:Pg,kinds:Lg,frames:Dg},On=2048,_a=8,Cr="uniform highp sampler2DArray uSkins;",Ig=s=>createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});class Ug{constructor(t){N(this,"map",{value:null});N(this,"rows",[]);N(this,"free",[]);N(this,"kept",new Map);this.renderer=t,t.domElement.addEventListener("webglcontextrestored",()=>{this.map.value&&(this.map.value=this.stack(this.sheets),this.fill([...this.kept.values()].map(e=>()=>this.lay(e.img,e.slot))))})}slot(t){var e;return(e=this.kept.get(t))==null?void 0:e.slot}get sheets(){var t;return((t=this.map.value)==null?void 0:t.image.depth)??0}add(t){const e=(o,l)=>l.img.height-o.img.height||l.img.width-o.img.width,n=t.filter(o=>!this.kept.has(o.name)).sort(e),i=this.map.value;if(!n.length)return!1;for(const{name:o,img:l}of n)this.kept.set(o,{img:l,slot:this.place(l.width,l.height)});if(i&&i.image.depth>=this.rows.length)return this.fill(n.map(o=>()=>this.lay(o.bits,this.slot(o.name)))),!1;const r=new Map([...this.kept].map(([o,l])=>[o,l.slot])),a=new Map(n.map(o=>[o.name,o.bits]));this.rows=[],this.free=[];for(const o of[...this.kept.values()].sort(e))o.slot=this.place(o.img.width,o.img.height);return this.map.value=this.stack(this.rows.length+1),this.fill([...this.kept].map(([o,l])=>()=>{const c=a.get(o),h=r.get(o);c?this.lay(c,l.slot):this.renderer.copyTextureToTexture(i,this.map.value,new ni(new B(h.x,h.y,h.layer),new B(h.x+h.w,h.y+h.h,h.layer+1)),new B(l.slot.x,l.slot.y,l.slot.layer))})),i==null||i.dispose(),!0}drop(t){const e=this.kept.get(t);e&&(this.free.push(e.slot),this.kept.delete(t))}place(t,e){var i;const n=this.free.filter(r=>r.w>=t&&r.h>=e).sort((r,a)=>r.w*r.h-a.w*a.h)[0];if(n)return this.free.splice(this.free.indexOf(n),1),n;for(let r=0;;r++){const a=(i=this.rows)[r]??(i[r]=[]),o=a.find(h=>h.h>=e&&h.x+t<=On);if(o){const h=o.x;return o.x+=t+_a,{x:h,y:o.y,w:t,h:e,layer:r}}const l=a.at(-1),c=l?l.y+l.h+_a:0;if(c+e<=On)return a.push({y:c,h:e,x:t+_a}),{x:0,y:c,w:t,h:e,layer:r}}}stack(t){const e=new Oo(null,On,On,t);return e.source.dataReady=!1,e.colorSpace=Re,e.flipY=!0,e.unpackAlignment=4,e.anisotropy=8,e.magFilter=Ie,e.minFilter=mi,e.generateMipmaps=!0,e.needsUpdate=!0,e}fill(t){const e=this.map.value;this.renderer.initTexture(e),t.forEach((n,i)=>{e.generateMipmaps=i===t.length-1,n()}),e.generateMipmaps=!0}lay(t,e){this.renderer.copyTextureToTexture(new be(t),this.map.value,null,new B(e.x,e.y,e.layer))}}const Ng=""+new URL("solid-Bh1Gps66.bin",import.meta.url).href,Fg=""+new URL("solid-_RUwRSaq.webp",import.meta.url).href,Be=(s,t,e)=>Math.max(t,Math.min(e,s)),pe=(s,t,e)=>s+(t-s)*e,ui=(s,t,e)=>{const n=Be((s-t)/(e-t),0,1);return n*n*(3-2*n)},ps=(s,t)=>{const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},va=(s,t)=>{const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r);return pe(pe(ps(e,n),ps(e+1,n),a),pe(ps(e,n+1),ps(e+1,n+1),a),o)},Pr=(s,t)=>va(s,t)*.55+va(s*2.1+5,t*2.1)*.3+va(s*4.3,t*4.3+9)*.15,ne=(s,t,e)=>ps(s*1.31+e*7.7,t*1.73+e*3.1),te=4,Og=.34;function Rl(s,t,e){const i=new Float32Array(t*e),r=Math.max(t,e),a=new Float32Array(r),o=new Int32Array(r),l=new Float32Array(r+1);for(let h=0;h<i.length;h++)i[h]=s[h]?0:1e9;const c=(h,f,u)=>{for(let m=0;m<u;m++)a[m]=i[h+m*f];let d=0;o[0]=0,l[0]=-1e9,l[1]=1e9;for(let m=1;m<u;m++){let x=(a[m]+m*m-a[o[d]]-o[d]*o[d])/(2*m-2*o[d]);for(;x<=l[d];)d--,x=(a[m]+m*m-a[o[d]]-o[d]*o[d])/(2*m-2*o[d]);d++,o[d]=m,l[d]=x,l[d+1]=1e9}d=0;for(let m=0;m<u;m++){for(;l[d+1]<m;)d++;const x=m-o[d];i[h+m*f]=x*x+a[o[d]]}};for(let h=0;h<t;h++)c(h,t,e);for(let h=0;h<e;h++)c(h*t,1,t);for(let h=0;h<i.length;h++)i[h]=Math.sqrt(i[h]);return i}function Cl(s,t,e){const n=t*te,i=e*te,r=new Uint8Array(n*i),a=new Uint8Array(n*i);for(let c=0;c<i;c++)for(let h=0;h<n;h++){const f=s((c>>2)*t+(h>>2));r[c*n+h]=f?1:0,a[c*n+h]=f?0:1}const o=Rl(r,n,i),l=Rl(a,n,i);for(let c=0;c<o.length;c++)o[c]=(r[c]?l[c]-.5:.5-o[c])/te;return o}function Pl(s,t,e,n){const i=new Float32Array(s.length),r=(a,o,l,c,h,f)=>{for(let u=0;u<h;u++){const d=u*f;let m=a[d]*(n+1);for(let x=0;x<n;x++)m+=a[d+Math.min(c-1,x)*l];for(let x=0;x<c;x++)m+=a[d+Math.min(c-1,x+n)*l]-a[d+Math.max(0,x-n-1)*l],o[d+x*l]=m/(2*n+1)}};for(let a=0;a<2;a++)r(s,i,1,t,e,t),r(i,s,t,e,t,1)}class Bg{constructor(t,e,n){N(this,"W");N(this,"H");N(this,"raw");N(this,"table");this.w=e,this.h=n;const i=this.W=e*te,r=this.H=n*te,a=Cl(c=>t[c]!=="sea",e,n),o=Cl(c=>t[c]==="rock"||t[c]==="ore",e,n);Pl(a,i,r,1),Pl(o,i,r,1);const l=this.raw=new Float32Array(i*r);for(let c=0;c<r;c++)for(let h=0;h<i;h++){const f=c*i+h;let u=a[f];if(u<-9){l[f]=-2.65;continue}const d=h/te,m=c/te;u<1.4&&(u+=(Pr(d*.7+20,m*.7)-.5)*.42);let x=Og*ui(u,-.32,.8)-2.35*ui(-u,.22,6.5)-.3*ui(-u,-.05,.42);const p=o[f];p>-.35&&(x+=(.62*ui(p,-.3,.9)+.75*ui(p,.7,3))*(.55+Pr(d*1.1,m*1.1)*.95)),l[f]=x}this.table=l.slice()}at(t,e){const n=Be(t*te-.5,0,this.W-1.001),i=Be(e*te-.5,0,this.H-1.001),r=Math.floor(n),a=Math.floor(i),o=n-r,l=i-a,c=a*this.W+r,h=this.table;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+this.W]*(1-o)+h[c+this.W+1]*o)*l}level(t){let e=0,n=0;for(let i=Math.floor(t.y*te);i<(t.y+t.size)*te;i++)for(let r=Math.floor(t.x*te);r<(t.x+t.size)*te;r++)e+=this.raw[i*this.W+r]??0,n++;return Be(e/Math.max(1,n),.24,.42)}lay(t){const{W:e,H:n,raw:i,table:r}=this;r.set(i);for(const a of t){const o=this.level(a),l=a.x+a.size,c=a.y+a.size;for(let h=Math.max(0,(a.y-1)*te);h<Math.min(n,(c+1)*te);h++)for(let f=Math.max(0,(a.x-1)*te);f<Math.min(e,(l+1)*te);f++){const u=(f+.5)/te,d=(h+.5)/te,m=Math.max(a.x-u,u-l,a.y-d,d-c),x=h*e+f,p=r[x];r[x]=pe(o,p,ui(m,.02,.6))}}}}class xa{constructor(t,e){N(this,"d");this.w=t,this.h=e,this.d=new Float32Array(t*te*e*te)}mark(t){const e=this.w*te,n=this.h*te;this.d.fill(1);for(const{x:i,y:r,size:a}of t)for(let o=Math.max(0,(r-1)*te);o<Math.min(n,(r+a+1)*te);o++)for(let l=Math.max(0,(i-1)*te);l<Math.min(e,(i+a+1)*te);l++){const c=(l+.5)/te,h=(o+.5)/te,f=Math.max(i-c,c-i-a,r-h,h-r-a),u=o*e+l;f<this.d[u]&&(this.d[u]=f)}}}const Pt={time:{value:0},night:{value:0},sun:{value:new B(0,1,0)},top:{value:new Ot},horizon:{value:new Ot},glow:{value:new Ot},noise:{value:null},tiles:{value:null},mapSize:{value:new Dt(1,1)},mist:{value:new Ot},trees:{value:1}};{const t=new Uint8Array(65536),e=new Uint8Array(256*256*4);let n=7;for(let r=0;r<256*256;r++)n=Math.imul(n,1103515245)+12345&2147483647,t[r]=n>>12&255;for(let r=0;r<256;r++)for(let a=0;a<256;a++)e.set([t[r*256+a],t[(r+17&255)*256+(a+37&255)],0,255],(r*256+a)*4);const i=new Nr(e,256,256);i.wrapS=i.wrapT=xr,i.minFilter=i.magFilter=Ie,i.needsUpdate=!0,Pt.noise.value=i}const Lr=`
uniform sampler2D uNoise;
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 t=texture2D(uNoise,((i.xy+vec2(37.,17.)*i.z)+f.xy+.5)/256.).rg; return mix(t.x,t.y,f.z); }`;function kg(){const s=new Fr({vertexColors:!0,side:Ge});return s.onBeforeCompile=t=>{t.uniforms.uTime=Pt.time,t.uniforms.uNight=Pt.night,t.uniforms.uNoise=Pt.noise,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLoc; attribute float aTex; varying vec3 vLoc, vWp; varying float vTex; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLoc = aLoc; vTex = aTex; vec4 wp0 = vec4(position,1.);
#ifdef USE_INSTANCING
wp0 = instanceMatrix*wp0;
#endif
vWp = (modelMatrix*wp0).xyz;
if (aTex > 4.5 && aTex < 5.5) { float k = position.y*position.y*.018; transformed.x += sin(uTime*1.3+vWp.x*.7+vWp.z*.5)*k + sin(uTime*3.7+vWp.x*5.)*.004; transformed.z += cos(uTime*1.1+vWp.z*.8)*k; }`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLoc, vWp; varying float vTex; uniform float uNight; ${Lr}`).replace("#include <color_fragment>",`#include <color_fragment>
int tx = int(vTex+.5); vec3 q = vLoc; vec3 dc = diffuseColor.rgb;
if (tx==1) dc *= .93 + vn(vWp*4.3)*.13 + (vn(vWp*31.)-.5)*.13;
else if (tx==2) { float g = vn(vec3(q.x*70.,q.y*6.,q.z*70.)); dc *= .95+(g-.5)*.42 - smoothstep(.64,.74,g)*.14; }
else if (tx==5) dc *= .9+vn(vWp*4.3)*.2;
diffuseColor.rgb = dc;`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if (tx==5) normal = normalize(vNormal); // leaves are lit by the way they grow, not by which side shows`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (tx==5) totalEmissiveRadiance += diffuseColor.rgb*.16*(1.-uNight);`)},s}const as=[[5,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85],[6.6,13,"#ffb27a",2.5,"#5f8fc0","#f3c6a0",.9,.95,.12],[9,38,"#ffe6c2",3.5,"#4b94cf","#cfe4e6",1.15,.92,0],[12.5,62,"#fff3df",3.8,"#3f8dcf","#c9e3ec",1.25,.88,0],[16,36,"#ffdcae",3.7,"#3f8fd6","#b9d8e6",1.15,.92,0],[18,14,"#ffb273",3.3,"#5f86b8","#f6c49a",1.25,1,.18],[19,9,"#e58a78",1.2,"#3a4f8a","#cf8b9a",1.15,1.02,.65],[20.2,40,"#86a6ff",1.5,"#182a58","#3d5b96",1.35,1.12,1],[22,50,"#86a6ff",1.6,"#142450","#38548c",1.4,1.12,1],[28,40,"#86a6ff",1.5,"#162754","#3a5690",1.35,1.12,1],[29,8,"#8fa6d8",.7,"#16264a","#4d587d",.5,.95,.85]],zg=new Ot,er=new Ot,Ma=2048;class Gg{constructor(t,e){N(this,"sun",new vu("#fff",3));N(this,"fill",new mu("#fff","#a57a55",1));this.renderer=e,t.add(this.sun,this.sun.target,this.fill),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(Ma,Ma),this.sun.shadow.bias=-6e-4,this.sun.shadow.radius=2.2}set(t,e){let n=t<5?t+24:t,i=0;for(n=Math.min(n,29);i<as.length-2&&as[i+1][0]<n;)i++;const r=as[i],a=as[i+1],o=Be((n-r[0])/(a[0]-r[0]),0,1),l=as[3],c=pe(r[8],a[8],o);e*=c;const h=m=>pe(pe(r[m],a[m],o),l[m],e),f=(m,x)=>m.copy(zg.set(r[x])).lerp(er.set(a[x]),o).lerp(er.set(l[x]),e),u=h(1)*Math.PI/180,d=n>28?pe(2.5,-.59,n-28):n>19.6?2.5:pe(-.35,2.75,(n-6)/13);Pt.sun.value.set(Math.cos(d)*Math.cos(u),Math.sin(u),Math.sin(d)*Math.cos(u)*.75+.16).normalize(),f(this.sun.color,2),f(Pt.top.value,4),f(Pt.horizon.value,5),this.sun.intensity=h(3),Pt.night.value=h(8),this.fill.color.copy(Pt.top.value).lerp(Pt.horizon.value,.55).lerp(er.set("#ffffff"),.35),this.fill.groundColor.set("#a57a55").lerp(er.set("#1d2c55"),Pt.night.value),this.fill.intensity=h(6)*1.25,this.renderer.toneMappingExposure=h(7),Pt.glow.value.copy(this.sun.color)}aim(t,e,n){const i=this.sun.shadow.camera,r=n*2/Ma,a=60+n*2;i.right!==n&&(i.left=i.bottom=-n,i.right=i.top=n,i.near=1,i.far=a*2,i.updateProjectionMatrix()),this.sun.target.position.set(Math.round(t/r)*r,0,Math.round(e/r)*r),this.sun.position.copy(this.sun.target.position).addScaledVector(Pt.sun.value,a),this.sun.shadow.normalBias=r*1.6}}const Uc="vec3 normal = normalize((viewMatrix*vec4(normalize(uSunDir*vec3(.6,0.,.6)+vec3(0.,1.,0.)),0.)).xyz); vec3 nonPerturbedNormal = normal;",Ll=`
uniform vec3 uSunDir; attribute vec4 aAt; attribute vec4 aRect; attribute vec4 aSize; attribute vec4 aLook; attribute vec4 aSpin; varying vec2 vCard; varying float vSheet; varying vec4 vLook; uniform float uFade; // aSize: width, height, foot x, foot y. aLook: tint, then how solid. aSpin: turn, tiles towards the viewer, shift
vec2 cardOff() { vec2 o = vec2((uv.x-aSize.z)*aSize.x, (uv.y-1.+aSize.w)*aSize.y)*abs(aAt.w); float c = cos(aSpin.x), s = sin(aSpin.x); return vec2(o.x*c+o.y*s, o.y*c-o.x*s)+aSpin.zw; }
void cardUv() { vSheet = aSpin.w; vCard = aRect.xy+vec2(aAt.w<0. ? 1.-uv.x : uv.x,uv.y)*aRect.zw; vLook = vec4(aLook.rgb,aLook.a*uFade); }`,Nc="float cl = max(0.,min(diffuseColor.r,diffuseColor.b)-diffuseColor.g); diffuseColor.rgb += (vCloth-vec3(1.,0.,1.))*cl;",Fc="vec3 clothOf(float c) { vec3 s = vec3(floor(c/65536.),floor(mod(c,65536.)/256.),mod(c,256.))/255.; return s*s*(s*.31+.69); }",nr=new An(1,1),Dl=["aAt","aRect","aSize","aLook","aSpin"];function Hg(s,t,e){const n=!!e,i=n?"texture(uSkins, vec3(vCard, vSheet))":"texture2D(map, vCard)",r=l=>n?l.replace("+aSpin.zw; }","; }"):l,a=new Fr({map:s,alphaTest:.45,alphaToCoverage:!0});a.onBeforeCompile=l=>{l.uniforms.uSunDir=Pt.sun,l.uniforms.uFade=t,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${r(Ll)}${n?`varying vec3 vCloth; ${Fc}`:""}`).replace("#include <project_vertex>",`cardUv(); ${n?"vCloth = clothOf(aSpin.z);":""} vec4 foot = viewMatrix*vec4(aAt.xyz,1.); vec2 off = cardOff(); vec4 mvPosition = foot+vec4(off,0.,0.); gl_Position = projectionMatrix*mvPosition;
vec3 up = (viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 dq = projectionMatrix*vec4(mvPosition.xy, foot.z+up.z*max(off.y,0.)/max(up.y,.25)+max(-off.y,0.)*up.y/max(up.z,.2)+.04+aSpin.y, 1.); gl_Position.z = dq.z/dq.w*gl_Position.w;`).replace("#include <worldpos_vertex>","vec4 worldPosition = vec4(aAt.xyz+vec3(0.,max(off.y,0.),0.)+uSunDir*.3,1.); // a little towards the sun, out of its own shadow"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; uniform vec3 uSunDir;${n?` varying vec3 vCloth; varying float vSheet; ${Cr}`:""}`).replace("#include <map_fragment>",`diffuseColor *= ${i}; ${n?Nc:""} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a; // the screen mixes in as much of what is behind`).replace("#include <normal_fragment_begin>",Uc)};const o=new Xo({map:s,alphaTest:.45,side:Ge});return o.onBeforeCompile=l=>{l.uniforms.uFade=t,l.uniforms.uSunDir=Pt.sun,e&&(l.uniforms.uSkins=e),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${r(Ll)}`).replace("#include <project_vertex>","cardUv(); vec2 off = cardOff(); vec3 rt = normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); vec4 mvPosition = viewMatrix*vec4(aAt.xyz+rt*off.x+vec3(0.,off.y*1.1,0.),1.); gl_Position = projectionMatrix*mvPosition;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vCard; varying vec4 vLook; ${n?`varying float vSheet; ${Cr}`:""}`).replace("#include <map_fragment>",`if (vLook.a < .5) discard; diffuseColor *= ${i};`)},a.customProgramCacheKey=()=>`card${n}`,o.customProgramCacheKey=()=>`card shade${n}`,{face:a,shade:o}}class pn{constructor(t,e,n={}){N(this,"mesh");N(this,"n",0);N(this,"room",0);N(this,"at");N(this,"rect");N(this,"size");N(this,"look");N(this,"spin");N(this,"mats");this.sheet=t,this.opts=n,this.mats=Hg(t.map,n.fade??{value:1},n.skins),this.mesh=new Pe(new _i,this.mats.face),this.mesh.customDepthMaterial=this.mats.shade,this.mesh.castShadow=n.cast??!0,this.mesh.receiveShadow=n.shaded??!0,this.mesh.frustumCulled=!1,this.grow(e)}get count(){return this.n}has(t){return t in this.sheet.frames}grow(t){const e=this.mesh.geometry,n=new _i,i=[this.at,this.rect,this.size,this.look,this.spin];n.index=nr.index,n.setAttribute("position",nr.attributes.position),n.setAttribute("uv",nr.attributes.uv),n.setAttribute("normal",nr.attributes.normal);const r=Dl.map((a,o)=>{const l=new Float32Array(t*4);return i[o]&&l.set(i[o]),n.setAttribute(a,new bn(l,4).setUsage(ti)),l});[this.at,this.rect,this.size,this.look,this.spin]=r,n.instanceCount=0,this.mesh.geometry=n,this.room=t,e==null||e.dispose()}begin(){return this.n=0,this}add(t,e,n,i,r={}){const a=this.sheet.frames[t];if(!a)return!1;this.n>=this.room&&this.grow(this.room*2);const o=this.n++*4,{w:l,h:c}=this.sheet,h=r.part??1,f=a[3]*h,u=a[6]*h,d=r.tint??16777215,m=x=>{const p=(d>>x&255)/255;return p*p*(p*.31+.69)};return this.at[o]=e,this.at[o+1]=n,this.at[o+2]=i,this.at[o+3]=(r.scale??1)*(r.flip?-1:1),this.rect[o]=a[0]/l,this.rect[o+1]=1-(a[1]+a[3])/c,this.rect[o+2]=a[2]/l,this.rect[o+3]=f/c,this.size[o]=a[6]*a[2]/a[3],this.size[o+1]=u,this.size[o+2]=r.flip?1-a[4]:a[4],this.size[o+3]=1-(1-a[5])/h,this.look[o]=m(16),this.look[o+1]=m(8),this.look[o+2]=m(0),this.look[o+3]=r.fade??1,this.spin[o]=r.angle??0,this.spin[o+1]=r.near??0,this.spin[o+2]=this.opts.skins?r.cloth??0:r.dx??0,this.spin[o+3]=this.opts.skins?r.sheet??0:r.dy??0,!0}end(){const t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(const e of Dl){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*4),n.needsUpdate=!0}}dispose(){this.mesh.geometry.dispose(),this.mats.face.dispose(),this.mats.shade.dispose()}}function Qn(s,t,e){return{back:s*Math.sin(e)+t*Math.cos(e)<-.01,left:s*Math.cos(e)-t*Math.sin(e)<-.01}}const $t=(s,t,e)=>new B(s,t,e),Il={none:0,earth:1,wood:2,thatch:3,cloth:4,leaf:5,lit:6,weave:7},Oc=Math.PI*2;let pr=11;const Vg=s=>{pr=s},Vn=()=>(pr=pr*1103515245+12345&2147483647,pr/2147483647),nn=s=>(Vn()-.5)*2*s,Ts={wall:["#bd6a49","earth"],wallLight:["#cc8b66","earth"],wallDark:["#8f4c36","earth"],relief:["#e0a97c","earth"],yard:["#c07a50","earth"],wood:["#80553a","wood"],woodDark:["#5c3b28","wood"],woodLight:["#a87a50","wood"],mat:["#c7a263","weave"],basket:["#b98d4f","weave"],clay:["#b3603a","earth"],clayDark:["#7d4229","earth"],sack:["#d3c19a","cloth"],dark:["#2c1c15","none"],lit:["#4a3020","lit"],indigo:["#34479b","cloth"],ochre:["#e0a530","cloth"],cream:["#efe3c8","cloth"],crimson:["#b5342f","cloth"],teal:["#2f8a83","cloth"],team:["#2f7fe0","cloth"],stone:["#a79684","earth"],leaf:["#6f9f3f","leaf"],leafDark:["#4f8236","leaf"],leafGold:["#8fa445","leaf"],palm:["#7aa845","leaf"],trunk:["#8d7359","wood"],skin:["#6b4029","none"],skinDark:["#4e2d1e","none"],fish:["#aab7bd","none"],yam:["#8a5a38","earth"],soil:["#7c482e","earth"]};class Wg{constructor(){N(this,"pos",[]);N(this,"nor",[]);N(this,"col",[]);N(this,"loc",[]);N(this,"tex",[]);N(this,"stack",[new Zt])}at(t,e,n,i,r){this.stack.push(this.stack.at(-1).clone().multiply(new Zt().makeRotationY(i).setPosition(t,e,n))),r(),this.stack.pop()}put(t,e,{m:n,vary:i=.06,smooth:r=!1,tint:a}={}){const[o,l]=Ts[e],c=t.index?t.toNonIndexed():t;r||c.computeVertexNormals();const h=new Ot(a??o),f=1+nn(i),u=Il[l],d=this.stack.at(-1).clone();n&&d.multiply(n);const m=new It().getNormalMatrix(d),x=c.attributes.position,p=c.attributes.normal,g=c.attributes.loc,_=$t(),E=$t();c.computeBoundingBox();const y=c.boundingBox.getSize($t()),A=y.x>=y.y&&y.x>=y.z?0:y.z>=y.y?2:1,w=Vn()*9;for(let v=0;v<x.count;v++){if(_.fromBufferAttribute(x,v),E.fromBufferAttribute(p,v).applyMatrix3(m).normalize(),g)this.loc.push(g.getX(v),g.getY(v),g.getZ(v));else{const L=[_.x,_.y,_.z];this.loc.push(L[(A+1)%3]+w,L[A],L[(A+2)%3]+w)}_.applyMatrix4(d);const b=u===Il.leaf?1:.7+.3*Bd.smoothstep(_.y,-.02,.22);this.pos.push(_.x,_.y,_.z),this.nor.push(E.x,E.y,E.z),this.col.push(h.r*f*b,h.g*f*b,h.b*f*b),this.tex.push(u)}}box(t,e,n,i,r,a,o,{taper:l=0,ry:c=0,rx:h=0,rz:f=0,...u}={}){const d=new Yi(i,r,a).translate(0,r/2,0);if(l){const m=d.attributes.position;for(let x=0;x<m.count;x++)m.getY(x)>r/2&&(m.setX(x,m.getX(x)-Math.sign(m.getX(x))*l),m.setZ(x,m.getZ(x)-Math.sign(m.getZ(x))*l))}this.put(d,o,{...u,m:new Zt().makeRotationFromEuler(new Xn(h,c,f,"YXZ")).setPosition(t,e,n)})}rod(t,e,n,i,{seg:r=6,r2:a=n,...o}={}){const l=e.clone().sub(t),c=l.length();this.put(new Go(a,n,c,r).translate(0,c/2,0),i,{smooth:!0,...o,m:new Zt().compose(t,new xi().setFromUnitVectors($t(0,1,0),l.normalize()),$t(1,1,1))})}post(t,e,n,i,r=.028,a="wood"){this.rod($t(t+nn(.006),e,n+nn(.006)),$t(t,e+i,n),r,a,{r2:r*.88})}lathe(t,e,n,i,r,a={}){this.put(new Wo(i.map(([o,l])=>new Dt(o,l)),a.seg??12).translate(t,e,n),r,{smooth:!0,...a})}ball(t,e,n,i,r,a={}){this.put(new Vo(i,a.detail??1).scale(a.sx??1,a.sy??1,a.sz??1).translate(t,e,n),r,{smooth:!0,...a})}logs(t,e,n,i,r=3,a=.045,o=0){this.at(t,e,n,o,()=>{for(let l=0;l<r;l++)for(let c=0;c<r-l;c++)this.rod($t(-i/2+nn(.03),a+l*a*1.75,(c-(r-l-1)/2)*a*2.02),$t(i/2+nn(.03),a+l*a*1.75,(c-(r-l-1)/2)*a*2.02),a,"woodLight",{seg:7,vary:.12})})}build(){const t=new ge;for(const[e,n,i]of[["position",this.pos,3],["normal",this.nor,3],["color",this.col,3],["aLoc",this.loc,3],["aTex",this.tex,1]])t.setAttribute(e,new ie(n,i));return t}}const In=(s,t)=>{Vg(s);const e=new Wg;return t(e),e.build()};function Dr(s,t,e,n,i,r=1){const a=$t(nn(1),nn(1),nn(1)).cross(e).normalize(),o=e.clone().cross(a),l=t.clone().addScaledVector(a,n).addScaledVector(e,n*.25),c=t.clone().addScaledVector(a,-n),h=t.clone().addScaledVector(o,n*.6),f=t.clone().addScaledVector(o,-n*.6),u=new ge;u.setAttribute("position",new ie([c,h,l,c,l,f].flatMap(d=>[d.x,d.y,d.z]),3)),u.setAttribute("normal",new ie(Array(6).fill([e.x,e.y,e.z]).flat(),3)),s.put(u,i,{smooth:!0,vary:.16,tint:"#"+new Ot(Ts[i][0]).multiplyScalar(r).getHexString()})}function Xg(s,t,e,n,i,r=.12){s.ball(t.x,t.y,t.z,e*.8,"leafDark",{detail:1,tint:"#476f30",vary:.03});for(let a=0;a<n;a++){const o=1-(a+.5)/n*1.75,l=a*2.39996,c=Math.sqrt(Math.max(0,1-o*o)),h=$t(Math.cos(l)*c,o,Math.sin(l)*c);Dr(s,t.clone().addScaledVector(h,e*(.86+Vn()*.2)),h.clone().add($t(0,.35,0)).normalize(),r*(.8+Vn()*.5),i,.72+.34*(o+1)/2)}}const os=(s,t,e)=>{for(let n=0;n<t;n++)for(let i=0;i<s;i++)e(-.5+(i+.5)/s+nn(.02),-.5+(n+.5)/t+nn(.02))},Sa=(s,t,e,n,i,r,a,o,l=7)=>{s.ball(t,n*.75,e,n*.85,i,{detail:0});for(let c=0;c<l;c++){const h=c*2.4+nn(.4),f=.3+.7*(c/l),u=Math.sqrt(1-f*f*.7);Dr(s,$t(t+Math.cos(h)*n*u,n*(.35+f),e+Math.sin(h)*n*u),$t(Math.cos(h),.7,Math.sin(h)).normalize(),n*.55,i==="leafDark"?"leaf":i)}for(let c=0;c<a;c++){const h=Vn()*Oc,f=Vn();s.ball(t+Math.cos(h)*n*.95,n*(.4+f*.9),e+Math.sin(h)*n*.95,o,r,{detail:0})}};Ts.cocoa=["#b8622c","earth"];Ts.gold=["#d9a730","earth"];Ts.herb=["#5d9c4a","leaf"];const mr={scaffold:()=>In(97,s=>{for(const t of[-.86,0,.86])for(const e of[-.86,.86])s.post(t,0,e,1.75,.026,"woodLight");for(const t of[-.86,.86])s.post(t,0,0,1.75,.026,"woodLight");for(const t of[.62,1.25])for(const e of[-1,1])s.box(0,t,e*.86,1.86,.025,.17,"wood"),s.box(e*.86,t,0,.17,.025,1.86,"wood");for(const t of[-1,1])s.rod($t(-.86,.05,t*.88),$t(0,1.2,t*.88),.016,"wood"),s.rod($t(.86,.05,t*.88),$t(0,1.2,t*.88),.016,"wood"),s.rod($t(t*.88,.05,-.86),$t(t*.88,1.2,0),.016,"wood");for(const t of[.3,.46])s.rod($t(t,0,1.12),$t(t,1.3,.9),.014,"woodLight");for(let t=0;t<7;t++)s.rod($t(.3,.14+t*.17,1.1-t*.029),$t(.46,.14+t*.17,1.1-t*.029),.01,"woodLight");s.logs(-.45,0,1.05,.6)}),bush:()=>In(67,s=>{for(const[t,e,n]of[[0,0,.17],[.14,.06,.12],[-.1,.1,.11]])Xg(s,$t(t,n*.7,e),n,26,"leaf",.075)}),grass:()=>In(73,s=>{for(let t=0;t<9;t++){const e=Vn()*Oc,n=Vn()*.08,i=.07+Vn()*.09,r=Math.cos(e)*n,a=Math.sin(e)*n,o=.011,l=new ge;l.setAttribute("position",new ie([r-o*Math.sin(e),0,a+o*Math.cos(e),r+o*Math.sin(e),0,a-o*Math.cos(e),r+Math.cos(e)*i*.5,i,a+Math.sin(e)*i*.5],3)),l.setAttribute("normal",new ie([0,1,0,0,1,0,0,1,0],3)),s.put(l,"palm",{smooth:!0,vary:.2,tint:"#93a148"})}}),goat:()=>In(83,s=>{s.ball(0,.13,0,.065,"cream",{sz:1.6}),s.ball(0,.19,.12,.034,"cream",{sz:1.4});for(const t of[-1,1]){for(const e of[-1,1])s.rod($t(t*.03,0,e*.06),$t(t*.03,.1,e*.055),.01,"wallLight",{seg:4});s.rod($t(t*.015,.21,.1),$t(t*.03,.25,.07),.006,"woodDark",{seg:4})}}),farm:()=>In(41,s=>os(2,2,(t,e)=>{s.lathe(t,-.02,e,[[.17,0],[.13,.07],[.05,.12],[0,.125]],"soil",{seg:7,vary:.1}),s.post(t,.08,e,.36,.009,"woodLight");for(let n=0;n<6;n++){const i=n*2.4,r=.14+n*.045;Dr(s,$t(t+Math.cos(i)*.05,r,e+Math.sin(i)*.05),$t(Math.cos(i),.5,Math.sin(i)).normalize(),.055,n%3?"leaf":"palm")}})),fibreFarm:()=>In(43,s=>os(3,2,(t,e)=>Sa(s,t,e,.115,"leafDark","cream",5,.028,5))),herbGarden:()=>In(45,s=>os(3,3,(t,e)=>{for(let n=0;n<6;n++){const i=n*1.05+nn(.3);Dr(s,$t(t+Math.cos(i)*.05,.06+n%2*.04,e+Math.sin(i)*.05),$t(Math.cos(i),1,Math.sin(i)).normalize(),.075,n%2?"herb":"leafDark")}})),plantation1:()=>In(47,s=>os(2,2,(t,e)=>Sa(s,t,e,.16,"leafDark","cocoa",5,.034))),plantation2:()=>In(49,s=>os(2,2,(t,e)=>Sa(s,t,e,.16,"leaf","gold",5,.03)))},zn=Eh,Bc="./assets/buildings/",Ul=256/Math.SQRT2,vo={coast_house_t1:"compound",coast_house_t2:"traders",coast_depot_l1:"wharf",coast_market_l1:"market",coast_farm_l1:"farm",coast_fishery_l1:"fishers",coast_woodcutter_l1:"timber",coast_shrine_l1:"shrine",coast_weaver_l1:"weaving",coast_shipyard_l1:"canoes",coast_fibreFarm_l1:"cottonfarm"},xo={coast:{info:Y3,bin:Rm},sail:{info:Rg,bin:$3}},tn=Object.assign({},...Object.values(xo).map(s=>s.info)),qg="./assets/solid/",ya=["fountain","garden","statue","lantern"],Yg={fountain:.8,garden:.66,statue:.6,lantern:.62},Nl=42,Bi=Math.PI/2,ls=new Zt;function $o(s,t,e){if(t==="house"){const i=`${s}_house_t${e+1}`;return zn[i]?i:null}if(t==="landmark"){const i=`${s}_landmark_l${e}`;return zn[i]?i:null}const n=Math.max(1,e);for(let i=n;i>=1;i--)if(zn[`${s}_${t}_l${i}`])return`${s}_${t}_l${i}`;for(let i=n+1;i<=th;i++)if(zn[`${s}_${t}_l${i}`])return`${s}_${t}_l${i}`;return null}const kc=s=>`${Bc}${zn[s].file}.webp`,gr=(s,t,e)=>{const n=`${s}_landmark_l${Math.min(5,e)}`;return t==="landmark"&&n in tn?n:$o(s,t,e)},$g=(s,t,e)=>{const n=gr(s,t,e);return!!n&&(n in vo||n in tn)},_r=s=>new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error(`could not load ${s}`)),n.src=s}),wa=async s=>{const t=await fetch(s);if(!t.ok)throw new Error(`could not load ${s}`);return t.arrayBuffer()};async function zc(s){const t=new be(await _r(s));return t.colorSpace=Re,t.anisotropy=8,t.needsUpdate=!0,t}function ba(s){let t=0;return(e,n)=>{const i=new e(s,t,n);return t+=Math.ceil(n*e.BYTES_PER_ELEMENT/4)*4,i}}function Fl(s,t){const e=new Fr({map:t?null:s,alphaTest:.45,alphaToCoverage:!0,shadowSide:Ge});return e.onBeforeCompile=n=>{n.uniforms.uSunDir=Pt.sun,t&&(n.uniforms.uSkins=t.map),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLook; attribute vec2 aCloth; varying vec4 vLook; varying vec3 vCloth, vSkin; ${Fc}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLook = aLook; vCloth = clothOf(aCloth.x); vSkin = vec3(uv, aCloth.y);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir; varying vec4 vLook; varying vec3 vCloth, vSkin; ${t?Cr:""}`).replace("#include <map_fragment>",`${t?"diffuseColor *= texture(uSkins, vSkin);":"#include <map_fragment>"}
${Nc} diffuseColor.rgb *= vLook.rgb;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
diffuseColor.a *= vLook.a;`).replace("#include <normal_fragment_begin>",Uc)},e.customProgramCacheKey=()=>`skin${!!t}`,e}function Kg(s){const t=new Xo({alphaTest:.45,side:Ge});return t.onBeforeCompile=e=>{e.uniforms.uSkins=s.map,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aCloth; varying vec3 vSkin;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSkin = vec3(uv, aCloth.y);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSkin; ${Cr}`).replace("#include <map_fragment>","diffuseColor *= texture(uSkins, vSkin);")},t.customProgramCacheKey=()=>"skin shade",t}function Ol(s,t,e){const n=new ge,i=s.length/3;return n.setAttribute("position",new ie(Float32Array.from(s,r=>r/32767*e),3)),n.setAttribute("normal",new Me(new Int8Array(i*4).fill(90),4,!0)),n.setAttribute("uv",new Me(t,2,!0)),n}class Ea{constructor(t,e,n,i,r=0){N(this,"mesh");N(this,"ids",[]);N(this,"room",0);N(this,"look");N(this,"cloth");this.geo=t,this.mat=e,this.group=n,this.shade=i,this.sheet=r,this.grow(i?4:8)}grow(t){const e=this.mesh,n=this.geo.clone();this.look=new bn(new Float32Array(t*4),4),n.setAttribute("aLook",this.look),this.cloth=new bn(new Float32Array(t*2),2),n.setAttribute("aCloth",this.cloth),this.mesh=new Tr(n,this.mat,t),this.mesh.castShadow=!0,this.shade&&(this.mesh.customDepthMaterial=this.shade),this.mesh.frustumCulled=!1,this.mesh.count=0,this.room=t,this.group.add(this.mesh),e&&(this.group.remove(e),e.geometry.dispose(),e.dispose())}begin(t){this.ids=[],t>this.room&&this.grow(t*2)}add(t,e,{tint:n,fade:i,cloth:r}){const a=this.ids.length;this.ids.push(t),this.mesh.setMatrixAt(a,e);const o=l=>((n>>l&255)/255)**2;this.look.setXYZW(a,o(16),o(8),o(0),i),this.cloth.setXY(a,r,this.sheet)}end(){this.mesh.count=this.ids.length,this.mesh.visible=this.ids.length>0,this.mesh.boundingSphere=null,this.mesh.instanceMatrix.needsUpdate=!0,this.look.needsUpdate=this.cloth.needsUpdate=!0}dispose(){this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}}class Zg{constructor(){N(this,"mesh");N(this,"n",0);this.mesh=new Pe(new _i,new rn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ca,uniforms:{uNight:Pt.night},vertexShader:"attribute vec4 aAt; varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*(viewMatrix*vec4(aAt.xyz,1.)+vec4(position.xy*aAt.w,0.,0.)); }",fragmentShader:"uniform float uNight; varying vec2 u; void main(){ float d=max(0.,1.-length(u)); gl_FragColor=vec4(1.,.52,.16,d*d*(.35+d)*.62*uNight); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.mesh.onBeforeRender=()=>{this.mesh.geometry.instanceCount=Pt.night.value>.04?this.n:0}}show(t,e=0){const n=t.filter(o=>o.part>=1&&!["garden","statue","fountain","watchtower"].includes(o.type)&&(o.type!=="landmark"||o.variant>=5)),i=new An(1,1),r=new _i,a=new Float32Array(Math.max(1,n.length)*4);r.index=i.index,r.setAttribute("position",i.attributes.position),r.setAttribute("uv",i.attributes.uv),n.forEach((o,l)=>{const c=o.size/2,h=o.turn*Bi,f=o.type==="lantern";e&&o.type==="landmark"?a.set([o.x+c,o.height+e,o.y+c,5.5],l*4):a.set([o.x+c+Math.sin(h)*c*(f?0:.6),o.height+(f?e?.9:.5:.42),o.y+c+Math.cos(h)*c*(f?0:.6),f?2.6:o.type==="market"?3.4:2],l*4)}),r.setAttribute("aAt",new bn(a,4)),this.n=r.instanceCount=n.length,this.mesh.geometry.dispose(),this.mesh.geometry=r}}class Jg{constructor(t,e,n){N(this,"group",new sn);N(this,"ghost",new sn);N(this,"kinds",new Map);N(this,"own",new Map);N(this,"skins");N(this,"ownFace");N(this,"ownShade");N(this,"ownSheet",{map:null,w:On,h:On,frames:{}});N(this,"ownSmall");N(this,"shapes",new Map);N(this,"missing",new Set);N(this,"last",new Map);N(this,"small");N(this,"ghostSmall");N(this,"solidSheet");N(this,"paintings",new Map);N(this,"decor",new Map);N(this,"decorGeo",new Map);N(this,"scaffold");N(this,"stands",[]);N(this,"lamps",new Zg);N(this,"far",!1);N(this,"ghostKey","");N(this,"ghostPic","");N(this,"props",kg());N(this,"frames",[]);this.theme=t,this.changed=e,this.ghost.visible=!1,this.group.add(this.lamps.mesh),this.skins=new Ug(n),this.ownFace=Fl(null,this.skins),this.ownShade=Kg(this.skins),this.ownSmall=new pn(this.ownSheet,256,{skins:this.skins.map,shaded:!1}),this.group.add(this.ownSmall.mesh),this.ownSmall.begin().end()}async load(t){const e=xo[this.theme]??xo.coast,n=this.theme==="coast",i=ya.some(x=>!(`${this.theme}_${x}_l1`in tn)),[r,a,o,l]=await Promise.all([n?zc(Fg):new be,n?wa(Ng):null,i?wa(Am):null,wa(e.bin)]),c=ba(l);for(const[x,{v:p}]of Object.entries(e.info)){const g=c(Int16Array,p*3),_=c(Uint16Array,p*2);this.shapes.set(x,()=>Ol(g,_,4))}const h=Fl(r),f=Ii.kinds,u=a&&ba(a);if(u)for(const[x,{v:p}]of Object.entries(f)){const g=u(Int16Array,p*3),_=u(Uint16Array,p*2);this.kinds.set(x,new Ea(Ol(g,_,3),h,this.group))}this.solidSheet={map:r,w:Ii.w,h:Ii.h,frames:Ii.frames},this.small=new pn(this.solidSheet,256,{shaded:!1}),this.ghostSmall=new pn(this.solidSheet,16,{cast:!1}),this.group.add(this.small.mesh);const d=o&&ba(o);if(d)for(const[x,{v:p,i:g,box:_}]of Object.entries(Tm)){const E=d(Int16Array,p*3),y=d(Uint16Array,g),A=d(Int8Array,p*3),w=d(Uint8Array,p*3),v=new ge;v.setAttribute("position",new ie(Float32Array.from(E,b=>b/32767*_),3)),v.setAttribute("normal",new Me(A,3,!0)),v.setAttribute("color",new Me(w,3,!0)),v.setIndex(new Me(y,1)),v.setAttribute("aLoc",new ie(new Float32Array(p*3),3)),v.setAttribute("aTex",new ie(new Float32Array(p),1)),this.decorGeo.set(x,v)}this.scaffold=this.crowd(mr.scaffold(),24),window.addEventListener("online",()=>{this.missing.size&&(this.missing.clear(),this.show(this.stands))});const m=new Set(t.map(([x,p])=>gr(this.theme,x,p)).filter(x=>!!x&&x in tn));await this.fetch([...m])}solid(t){const e=this.own.get(t);return e===void 0&&this.fetch([t]),e??null}async fetch(t){for(const i of t)this.own.set(i,null);const e=(await Promise.all(t.map(async i=>{try{const r=await _r(`${qg}${tn[i].file}.webp`);return{name:i,img:r,bits:await Ig(r)}}catch{return this.own.delete(i),this.missing.add(i),null}}))).filter(i=>i!==null),n=this.skins.add(e);for(const i of e)i.bits.close();for(const i of n?[...e.map(r=>r.name),...[...this.own].filter(([,r])=>r).map(([r])=>r)]:e.map(r=>r.name)){const r=this.own.get(i);r&&(r.kind.dispose(),r.kind.geo.dispose());const a=tn[i],o=this.skins.slot(i),l=this.shapes.get(i)(),c=l.attributes.uv,h=On-o.y-a.h,f=new Float32Array(c.count*2);for(let u=0;u<c.count;u++)f[u*2]=(o.x+c.getX(u)*a.w)/On,f[u*2+1]=(o.y+c.getY(u)*a.h)/On;l.setAttribute("uv",new Me(f,2)),a.small.forEach((u,d)=>{const m=u.slice(3);this.ownSheet.frames[`${i}${d}`]=[m[0]+o.x,m[1]+h,m[2],m[3],m[4],m[5],m[6]]}),this.own.set(i,{kind:new Ea(l,this.ownFace,this.group,this.ownShade,o.layer),info:a,sheet:o.layer})}this.show(this.stands),this.ghostKey="",this.changed()}look(t){const e=gr(this.theme,t.type,t.variant);return e&&this.missing.has(e)?$o(this.theme,t.type,t.variant):e}crowd(t,e){const n=new Tr(t,this.props,e);return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,this.group.add(n),n}painting(t,e){const n=zn[t],i=n.mask?`${t}:${e}`:t,r=this.paintings.get(i);return r!==void 0?r:(this.paintings.set(i,null),(async()=>{const[a,o]=await Promise.all([_r(kc(t)),n.mask?_r(`${Bc}${n.mask.file}.webp`):null]),l=document.createElement("canvas");l.width=n.w,l.height=n.h;const c=l.getContext("2d",{willReadFrequently:!0});if(c.drawImage(a,0,0),o&&n.mask){const E=document.createElement("canvas");E.width=n.mask.w,E.height=n.mask.h;const y=E.getContext("2d",{willReadFrequently:!0});y.drawImage(o,0,0),y.globalCompositeOperation="multiply",y.fillStyle=`#${e.toString(16).padStart(6,"0")}`,y.fillRect(0,0,E.width,E.height),y.globalCompositeOperation="destination-in",y.drawImage(o,0,0),c.drawImage(E,n.mask.x,n.mask.y)}const h=c.getImageData(0,0,n.w,n.h).data,f=n.w>>3,u=n.h>>3,d=new Uint8Array(f*u);for(let E=0;E<u;E++)for(let y=0;y<f;y++)d[E*f+y]=h[((E*8+4)*n.w+y*8+4)*4+3]>60?1:0;const m=new qi(l);m.colorSpace=Re,m.anisotropy=8;const x=t.split("_")[1],p=x==="house"?2:we[x].w,g=[0,0,n.w,n.h,n.ax/n.w,(n.ay-p*64)/n.h,n.h/Ul],_=new pn({map:m,w:n.w,h:n.h,frames:{it:g}},8);this.group.add(_.mesh),this.paintings.set(i,{cards:_,list:[],mask:d,mw:f,mh:u,frame:g}),this.show(this.stands),this.ghostKey="",this.changed()})().catch(()=>{this.paintings.delete(i)}),null)}tidy(t){for(const[e,n]of this.own)!n||t.has(e)||e===this.ghostPic||(n.kind.dispose(),n.kind.geo.dispose(),this.skins.drop(e),this.own.delete(e));for(const[e,n]of this.paintings)!n||t.has(e)||e===this.ghostPic||(this.group.remove(n.cards.mesh),n.cards.dispose(),n.cards.mesh.material.map.dispose(),this.paintings.delete(e))}show(t){this.stands=t;const e=new Map,n=new Set,i=new Map,r=(l,c,h)=>{const f=l.get(c);f?f.push(h):l.set(c,[h])},a=(l,c)=>{const h=zn[l].mask?`${l}:${c.cloth}`:l;n.add(h);const f=this.painting(l,c.cloth);f&&f.list.push(c)};for(const l of this.paintings.values())l&&(l.list=[]);for(const l of t){let c=this.look(l);if(c&&c in tn&&!this.missing.has(c))if(n.add(c),this.solid(c))this.last.set(l.id,c);else{const f=this.last.get(l.id);c=f!=null&&f.startsWith(`${this.theme}_${l.type}_`)?f:null}else c&&this.last.set(l.id,c);const h=c&&vo[c];if(ya.includes(l.type)&&!this.far&&!(c&&c in tn)){r(i,l.type,l);continue}c&&c in tn&&!this.missing.has(c)?(n.add(c),this.solid(c)&&r(e,c,l)):h?r(e,h,l):c?a(c,l):l.type==="landmark"&&!this.look(l)&&r(i,"scaffold",l)}const o=Ii.kinds;this.small.begin();for(const[l,c]of this.kinds){const h=e.get(l)??[];c.begin(h.length);for(const f of h)c.add(f.id,this.matrix(f),f),f.part>=1&&this.smallThings(this.small,l,o[l].small,f);c.end()}this.small.end(),this.ownSmall.begin();for(const[l,c]of this.own)if(c){const h=e.get(l)??[];c.kind.begin(h.length);for(const f of h)c.kind.add(f.id,this.matrix(f),f),f.part>=1&&this.smallThings(this.ownSmall,l,c.info.small,f,c.sheet);c.kind.end()}this.ownSmall.end();for(const l of this.paintings.values())if(l){l.cards.begin();for(const c of l.list)l.cards.add("it",c.x+c.size/2,c.height+.02,c.y+c.size/2,{tint:c.tint,fade:c.fade,part:c.part});l.cards.end()}for(const l of ya){const c=i.get(l)??[];let h=this.decor.get(l);if(c.length&&(!h||h.instanceMatrix.count<c.length)&&(h&&(this.group.remove(h),h.dispose()),h=this.crowd(this.decorGeo.get(l),c.length*2),this.decor.set(l,h)),!h)continue;const f=Yg[l];c.forEach((u,d)=>{ls.makeRotationY(l==="garden"?u.id%4:u.turn*Bi).scale(new B(f,f*u.part,f)).setPosition(u.x+u.size/2,u.height+.004,u.y+u.size/2),h.setMatrixAt(d,ls)}),h.count=c.length,h.visible=!!c.length,h.instanceMatrix.needsUpdate=!0}this.sites(i.get("scaffold")??[]),this.lamps.show(t,this.theme==="sail"?2:0),this.tidy(n)}scaffolds(t){this.frames=t,this.sites(this.stands.filter(e=>e.type==="landmark"&&!this.look(e)))}sites(t){const e=[...this.frames,...t];if(this.scaffold.instanceMatrix.count<e.length){const n=this.scaffold;this.group.remove(n),this.scaffold=this.crowd(n.geometry,e.length*2),n.dispose()}e.forEach((n,i)=>{const r=n.size/2;ls.makeRotationY(n.turn*Bi).scale(new B(r,n.type==="landmark"?.3+n.variant*.35:1,r)).setPosition(n.x+r,n.height,n.y+r),this.scaffold.setMatrixAt(i,ls)}),this.scaffold.count=e.length,this.scaffold.visible=!!e.length,this.scaffold.instanceMatrix.needsUpdate=!0}matrix(t){return ls.makeRotationY(t.turn*Bi).scale(new B(1,t.part,1)).setPosition(t.x+t.size/2,t.height+.015,t.y+t.size/2)}smallThings(t,e,n,i,r=0){const a=Math.cos(i.turn*Bi),o=Math.sin(i.turn*Bi);n.forEach((l,c)=>t.add(`${e}${c}`,i.x+i.size/2+l[0]*a+l[2]*o,i.height+.015+l[1],i.y+i.size/2-l[0]*o+l[2]*a,{tint:i.tint,fade:i.fade,cloth:i.cloth,sheet:r}))}distance(t){const e=this.far?t>Nl-3:t>Nl;e!==this.far&&(this.far=e,this.show(this.stands))}preview(t){var a,o;const e=t?[t.type,t.variant,t.x,t.y,t.height,t.turn,t.tint].join():"";if(e===this.ghostKey)return;this.ghostKey=e;for(const l of[...this.ghost.children])this.ghost.remove(l),(o=(a=l.userData).done)==null||o.call(a);if(this.ghost.visible=!!t,!t)return;const n=this.look(t),i=n&&vo[n],r=!!n&&n in tn&&!this.missing.has(n);if(this.ghostPic=r?n:n&&!i?zn[n].mask?`${n}:${t.cloth}`:n:"",i||r){const l=r?this.solid(n):null,c=(l==null?void 0:l.kind)??(i?this.kinds.get(i):void 0);if(!c){this.ghostKey="waiting";return}const h=new Ea(c.geo,c.mesh.material,this.ghost,void 0,l==null?void 0:l.sheet);h.begin(1),h.add(0,this.matrix(t),t),h.end(),h.mesh.castShadow=!1;const f=h.mesh;f.userData.done=()=>{f.geometry.dispose(),f.dispose()};const u=l?new pn(this.ownSheet,16,{cast:!1,skins:this.skins.map}):this.ghostSmall;u.begin(),this.smallThings(u,l?n:i,l?l.info.small:Ii.kinds[i].small,t,l==null?void 0:l.sheet),u.end(),l&&(u.mesh.userData.done=()=>u.dispose()),this.ghost.add(u.mesh)}else if(n){const l=this.painting(n,t.cloth);if(!l){this.ghostKey="waiting";return}const c=new pn({map:l.cards.mesh.material.map,w:l.frame[2],h:l.frame[3],frames:{it:l.frame}},1,{cast:!1});c.begin().add("it",t.x+t.size/2,t.height+.02,t.y+t.size/2,{tint:t.tint,fade:t.fade}),c.end(),c.mesh.userData.done=()=>c.dispose(),this.ghost.add(c.mesh)}}roof(t){const e=gr(this.theme,t.type,t.variant);return e?e in tn?tn[e].high+.05:(zn[e].ay-t.size*64)/Ul/.88+.02:1.2}under(t,e,n){const i=new Mu;i.setFromCamera({x:t,y:e},n);let r=null,a=1/0;for(const c of this.solids())if(c.ids.length)for(const h of i.intersectObject(c.mesh,!1))h.distance<a&&(a=h.distance,r=c.ids[h.instanceId]);const o=new B,l=new B(t,e,.5).unproject(n).applyMatrix4(n.matrixWorldInverse);for(const c of this.paintings.values())if(c)for(const h of c.list){o.set(h.x+h.size/2,h.height+.02,h.y+h.size/2);const f=o.distanceTo(i.ray.origin);if(f>a)continue;o.applyMatrix4(n.matrixWorldInverse);const u=o.z/l.z,d=c.frame,m=d[6]*d[2]/d[3],x=(l.x*u-o.x)/m+d[4],p=d[5]-(l.y*u-o.y)/d[6];x<0||p<0||x>=1||p>=1||!c.mask[Math.floor(p*c.mh)*c.mw+Math.floor(x*c.mw)]||(a=f,r=h.id)}return r}*solids(){yield*this.kinds.values();for(const t of this.own.values())t&&(yield t.kind)}report(){let t=0,e=0,n=0;for(const i of this.solids())t+=i.ids.length;for(const i of this.paintings.values())i&&(e+=i.list.length,n++);return{solid:t,painted:e,pictures:n,skins:this.own.size,sheets:this.skins.sheets}}}const Un=12,Mo=3,ki=Un*Mo,Qg=-1.45,je=s=>{const t=new Ot(s);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},Bl={fresh:"#7f983f",dry:"#a8a44e",deep:"#5f8237",rock:"#9c7257",ore:"#6d4a3d",beach:"#ead0a0",wet:"#b99a6c",yard:"#b3714a",field:"#8f5638",road:"#d9a06c",worn:"#ecc08d"},jg={coast:Bl,sky:Bl,sail:{fresh:"#7da544",dry:"#a3b153",deep:"#4f8238",rock:"#96918a",ore:"#6b5648",beach:"#ecdaae",wet:"#b8a57c",yard:"#bd9f6d",field:"#8a6440",road:"#c4b196",worn:"#dccdb0"}},t4=(()=>{const s=new Uint16Array(ki*ki*6),t=ki+1;let e=0;for(let n=0;n<ki;n++)for(let i=0;i<ki;i++){const r=n*t+i;s.set([r,r+t,r+1,r+1,r+t,r+t+1],e),e+=6}return new Me(s,1)})();function Ta(s,t,e){const n=new Nr(s,t,e);return n.minFilter=n.magFilter=Ie,n.needsUpdate=!0,n}class e4{constructor(t,e,n){N(this,"group",new sn);N(this,"pieces",new Map);N(this,"sea");N(this,"near");N(this,"nearPic");N(this,"depthPic");N(this,"tilePic");N(this,"material");N(this,"flatKey","");N(this,"grid",{value:0});this.land=t,this.theme=n;const{w:i,h:r,W:a,H:o}=t;this.near=[new xa(i,r),new xa(i,r),new xa(i,r)],this.nearPic=Ta(new Uint8Array(a*o*4).fill(255),a,o),this.depthPic=Ta(new Uint8Array(a*o*4),a,o),this.tilePic=Ta(new Uint8Array(i*r*4),i,r),Pt.tiles.value=this.tilePic,Pt.mapSize.value.set(i,r),Pt.mist.value.set(e).convertLinearToSRGB(),this.material=this.landMaterial(),this.sea=this.water(),this.group.add(this.sea)}tiles(t){const e=this.tilePic.image.data,{w:n,h:i,terrain:r}=t.s;for(let a=0;a<i;a++)for(let o=0;o<n;o++){const l=a*n+o,c=r[l],h=l*4;e[h]=t.isSeen(o,a)?255:0,e[h+1]=c==="forest"?255:0,e[h+2]=c==="rock"||c==="ore"?255:0,e[h+3]=c==="ore"?255:0}this.tilePic.needsUpdate=!0}lay(t){const{near:e,land:n}=this,i=this.nearPic.image.data;[t.roads,t.plots,t.fields].forEach((d,m)=>e[m].mark(d));const[r,a,o]=e.map(d=>d.d);for(let d=0,m=0;d<r.length;d++,m+=4)i[m]=r[d]*127+128,i[m+1]=a[d]*127+128,i[m+2]=o[d]*127+128;this.nearPic.needsUpdate=!0;const l=t.plots.map(d=>`${d.x},${d.y},${d.size}`).join(";");if(l===this.flatKey)return;this.flatKey=l,n.lay(t.plots);const c=this.depthPic.image.data,h=n.table;for(let d=0,m=0;d<h.length;d++,m+=4)c[m]=Math.max(0,Math.min(255,-h[d]/2.6*255)),c[m+1]=Math.max(0,Math.min(255,(.5-h[d]*1.2)*255));this.depthPic.needsUpdate=!0;const f=new Map,u=Math.ceil(n.w/Un);for(const d of t.plots)for(let m=Math.floor((d.y-1.2)/Un);m<=Math.floor((d.y+d.size+1.2)/Un);m++)for(let x=Math.floor((d.x-1.2)/Un);x<=Math.floor((d.x+d.size+1.2)/Un);x++){const p=m*u+x;f.set(p,`${f.get(p)??""}${d.x},${d.y};`)}for(let d=0;d*Un<n.h;d++)for(let m=0;m<u;m++){const x=d*u+m,p=this.pieces.get(x),g=f.get(x)??"";if((p==null?void 0:p.key)===g)continue;p!=null&&p.mesh&&(this.group.remove(p.mesh),p.mesh.geometry.dispose());const _=this.piece(m*Un,d*Un);_&&this.group.add(_),this.pieces.set(x,{mesh:_,key:g})}}piece(t,e){const{land:n}=this,i=ki+1,r=new Float32Array(i*i*3),a=new Float32Array(i*i*3);let o=-9;for(let f=0,u=0;f<i;f++)for(let d=0;d<i;d++,u+=3){const m=t+d/Mo,x=e+f/Mo,p=n.at(m,x);r[u]=m,r[u+1]=p,r[u+2]=x,p>o&&(o=p)}if(o<Qg)return null;const l=.17;for(let f=0;f<r.length;f+=3){const u=r[f],d=r[f+2],m=n.at(u-l,d)-n.at(u+l,d),x=n.at(u,d-l)-n.at(u,d+l),p=Math.hypot(m,2*l,x);a[f]=m/p,a[f+1]=2*l/p,a[f+2]=x/p}const c=new ge;c.setAttribute("position",new Me(r,3)),c.setAttribute("normal",new Me(a,3)),c.setIndex(t4);const h=new Pe(c,this.material);return h.receiveShadow=!0,h}landMaterial(){const t=new Fr,e=jg[this.theme];return t.onBeforeCompile=n=>{Object.assign(n.uniforms,{uNoise:Pt.noise,uNear:{value:this.nearPic},uTiles:Pt.tiles,uSize:Pt.mapSize,uMist:Pt.mist,uGrid:this.grid}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = position; vSlope = sqrt(max(0.,1./(normal.y*normal.y)-1.));`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying float vSlope; uniform sampler2D uNear, uTiles; uniform vec2 uSize; uniform vec3 uMist; uniform float uGrid; ${Lr}`).replace("#include <map_fragment>",`
vec2 uv = vWp.xz/uSize; vec4 tile = texture2D(uTiles, uv); if (tile.r < .03) discard;
vec3 near = texture2D(uNear, uv).rgb*2.-1.; float y = vWp.y; vec2 p = vWp.xz;
float n = vn(vec3(p*.7,0.))*.6+vn(vec3(p*1.9,3.))*.4, n3 = vn(vec3(p*.45+40.,5.))*.65+vn(vec3(p*1.3,6.))*.35, f = vn(vec3(p*3.1,1.)), e = f-.5;
vec3 c = mix(mix(${je(e.fresh)},${je(e.dry)},smoothstep(.42,.68,n)),${je(e.deep)},max(smoothstep(.52,.7,n3),tile.g*.55));
float stony = max(smoothstep(.3,.75,tile.b+e*.5), step(.5,y)*smoothstep(.75,1.25,vSlope+e*.4));
c = mix(c,mix(${je(e.rock)},${je(e.ore)},smoothstep(.3,.7,tile.a+e*.7))*(.82+f*.36),stony);
if (y < .6) {
  float land = smoothstep(.1,.2,y); c = mix(c,${je(e.beach)},1.-smoothstep(.15,.25,y+e*.09));
  float road = near.r+(vn(vec3(p*2.3,2.))-.5)*.22, yard = near.g+e*.3, crop = near.b+e*.12;
  c = mix(c,${je(e.yard)},(1.-smoothstep(-.05,.42,yard))*land); c = mix(c,${je(e.field)},(1.-smoothstep(0.,.12,crop))*land);
  c *= 1.-.34*(1.-smoothstep(.02,.16,abs(road+.02))); c = mix(c,mix(${je(e.road)},${je(e.worn)},smoothstep(-.2,-.5,road)),1.-smoothstep(-.13,-.02,road)); // trodden pale in the middle, with a worn edge
  c *= 1.-.28*(1.-smoothstep(0.,.28,abs(yard+.1))); // things sit in a soft shade
  c = mix(c,${je(e.wet)},1.-smoothstep(.015,.075,y)); if (y < 0.) c = mix(c,${je("#8a9a78")},smoothstep(.1,.9,-y));
}
float gr = smoothstep(.0,.12,c.g-c.r*.82), fine = vn(vec3(p*26.,1.)), tuft = vn(vec3(p.x*60.,p.y*19.,2.)), hair = vn(vec3(p.x*150.,p.y*46.,4.));
c *= .9+fine*.2+gr*((tuft-.5)*.34+(hair-.5)*.34);
if (uGrid > .01) { vec2 g = abs(fract(p-.5)-.5)/fwidth(p); c *= 1.-.3*uGrid*(1.-min(min(g.x,g.y)/1.4,1.)); }
diffuseColor.rgb = c;`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
gl_FragColor.rgb = mix(uMist,gl_FragColor.rgb,smoothstep(.05,.8,tile.r));`)},t}water(){const{w:t,h:e}=this.land,n=new rn({transparent:!0,uniforms:{uNoise:Pt.noise,uDepth:{value:this.depthPic},uTiles:Pt.tiles,uSize:Pt.mapSize,uMist:Pt.mist,uTime:Pt.time,uTop:Pt.top,uHor:Pt.horizon,uSun:Pt.sun,uGlow:Pt.glow,uNight:Pt.night},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform sampler2D uDepth, uTiles; uniform vec2 uSize; uniform float uTime,uNight; uniform vec3 uTop,uHor,uSun,uGlow,uMist; ${Lr}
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
}`}),i=160,r=new Pe(new An(t+i*2,e+i*2).rotateX(-Math.PI/2).translate(t/2,0,e/2),n);return r.renderOrder=1,r}dispose(){for(const{mesh:t}of this.pieces.values())t==null||t.geometry.dispose();this.sea.geometry.dispose(),this.sea.material.dispose(),this.material.dispose();for(const t of[this.nearPic,this.depthPic,this.tilePic])t.dispose()}}class kl{constructor(t,e,n){N(this,"mesh");N(this,"pos",new Float32Array(3*6e3));N(this,"col",new Float32Array(4*6e3));N(this,"n",0);N(this,"colours",new Map);this.height=t,this.lift=e,this.mesh=new Pe(new ge,new ko({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!n,side:Ge,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:3,this.attach()}attach(){const t=this.mesh.geometry;t.dispose(),t.setAttribute("position",new Me(this.pos,3).setUsage(ti)),t.setAttribute("color",new Me(this.col,4).setUsage(ti))}begin(){return this.n=0,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,n]of[["position",3],["color",4]]){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*n),i.needsUpdate=!0}}point(t,e,n,i,r){const a=this.n*3,o=this.n*4;this.n++,this.pos[a]=t,this.pos[a+1]=n,this.pos[a+2]=e,this.col[o]=i[0],this.col[o+1]=i[1],this.col[o+2]=i[2],this.col[o+3]=r}four(t,e,n,i,r,a){if((this.n+6)*3>this.pos.length){const u=new Float32Array(this.pos.length*2),d=new Float32Array(this.col.length*2);u.set(this.pos),d.set(this.col),this.pos=u,this.col=d;const m=this.mesh.geometry;this.mesh.geometry=new ge,m.dispose(),this.attach()}let o=this.colours.get(r);o||this.colours.set(r,o=[16,8,0].map(u=>((r>>u&255)/255)**2.2));const l=this.height(t[0],t[1])+this.lift,c=this.height(e[0],e[1])+this.lift,h=this.height(n[0],n[1])+this.lift,f=this.height(i[0],i[1])+this.lift;this.point(t[0],t[1],l,o,a),this.point(e[0],e[1],c,o,a),this.point(n[0],n[1],h,o,a),this.point(t[0],t[1],l,o,a),this.point(n[0],n[1],h,o,a),this.point(i[0],i[1],f,o,a)}square(t,e,n,i,r,a,o){for(let l=0;l<i;l++)for(let c=0;c<n;c++){const h=t+c+(c?0:r),f=t+c+1-(c===n-1?r:0),u=e+l+(l?0:r),d=e+l+1-(l===i-1?r:0);this.four([h,u],[f,u],[f,d],[h,d],a,o)}}frame(t,e,n,i,r,a,o,l){const c=t+r,h=t+n-r,f=e+r,u=e+i-r,d=a;for(let m=0;m<n;m++){const x=Math.max(c,t+m),p=Math.min(h,t+m+1);this.four([x,f],[p,f],[p,f+d],[x,f+d],o,l),this.four([x,u-d],[p,u-d],[p,u],[x,u],o,l)}for(let m=0;m<i;m++){const x=Math.max(f+d,e+m),p=Math.min(u-d,e+m+1);this.four([c,x],[c+d,x],[c+d,p],[c,p],o,l),this.four([h-d,x],[h,x],[h,p],[h-d,p],o,l)}}ring(t,e,n,i,r,a,o=72){for(let l=0;l<o;l++){const c=l/o*Math.PI*2,h=(l+1)/o*Math.PI*2,f=n-i/2,u=n+i/2;this.four([t+Math.cos(c)*f,e+Math.sin(c)*f],[t+Math.cos(h)*f,e+Math.sin(h)*f],[t+Math.cos(h)*u,e+Math.sin(h)*u],[t+Math.cos(c)*u,e+Math.sin(c)*u],r,a)}}disc(t,e,n,i,r){const a=Math.max(1,Math.min(9,Math.round(n))),o=48;for(let l=0;l<a;l++)this.ring(t,e,n*(l+.5)/a,n/a,i,r,o)}line(t,e,n,i,r,a,o){const l=Math.hypot(n-t,i-e)||1,c=-(i-e)/l*r/2,h=(n-t)/l*r/2;this.four([t+c,e+h],[n+c,i+h],[n-c,i-h],[t-c,e-h],a,o)}}const Ui=16,n4=46,i4=["farm","fibreFarm","herbGarden","plantation1","plantation2"];class s4{constructor(t,e,n){N(this,"group",new sn);N(this,"trees");N(this,"crops",new Map);N(this,"patches",new Map);N(this,"low",new sn);N(this,"geo",{grass:mr.grass(),bush:mr.bush()});N(this,"spot",new Ve);this.mat=e,this.land=n,this.trees=new pn(t,1200,{fade:Pt.trees}),this.group.add(this.trees.mesh,this.low)}distance(t){this.low.visible=t<n4}sync(t){const{w:e,h:n,terrain:i}=t.s,r=this.land,a=[],o=new Uint8Array(e*n);for(const c of t.s.buildings){const h=we[c.type];for(let f=0;f<h.h;f++)for(let u=0;u<h.w;u++)o[(c.y+f)*e+c.x+u]=1}for(const c of i4){const h=[];for(const f of t.s.buildings)if(f.type===c&&f.owner===ae)for(const u of t.fieldsOf(f.id))o[u]||(o[u]=2,h.push(u),a.push({x:u%e,y:Math.floor(u/e),size:1}));this.crop(c,h,e)}const l=this.trees.begin();for(let c=0;c<i.length;c++){const h=i[c];if(h==="sea"||h==="grass"||o[c])continue;const f=c%e,u=Math.floor(c/e);if(!t.isSeen(f,u))continue;const d=ne(f,u,1),m=ne(f,u,2),x=ne(f,u,3),p=f+.22+d*.56,g=u+.22+m*.56,_=Math.floor(ne(f,u,4)*3),E=Math.round(224+ne(f,u,5)*31)*65793;if(h==="forest"){const y=Pr(f*.3+7,u*.3+3)>.55;if(l.add(`tree${3+_}`,p,r.at(p,g)-.02,g,{scale:.95+x*.42,tint:y?14212303:E,flip:d>.5}),x>.68){const A=f+.2+m*.6,w=u+.2+d*.6;l.add(`tree${3+(_+1)%3}`,A,r.at(A,w)-.02,w,{scale:.75+d*.3,tint:E,flip:m>.5})}}else h==="coast"?x<.22&&r.at(p,g)>.12&&l.add(`tree${_}`,p,r.at(p,g)-.02,g,{scale:1+m*.35,tint:E,flip:d>.5}):x<(h==="ore"?.75:.36)&&l.add(`${h}${_}`,p,r.at(p,g)-.05,g,{scale:.5+m*.4,tint:E,flip:d>.5})}return l.end(),this.undergrowth(t,o),a}crop(t,e,n){let i=this.crops.get(t);if(!(!i&&!e.length)){if(!i||i.instanceMatrix.count<e.length){const r=(i==null?void 0:i.geometry)??mr[t]();i&&(this.group.remove(i),i.dispose()),i=new Tr(r,this.mat,e.length*2),i.frustumCulled=!1,i.castShadow=!1,i.receiveShadow=!0,this.crops.set(t,i),this.group.add(i)}e.forEach((r,a)=>{const o=r%n+.5,l=Math.floor(r/n)+.5;this.put(i,a,o,l,Math.floor(ne(o,l,6)*4)*Math.PI/2,1)}),i.count=e.length,i.visible=!!e.length,i.instanceMatrix.needsUpdate=!0}}put(t,e,n,i,r,a){const o=this.spot;o.position.set(n,this.land.at(n,i)-.005,i),o.rotation.set(0,r,0),o.scale.setScalar(a),o.updateMatrix(),t.setMatrixAt(e,o.matrix)}undergrowth(t,e){const{w:n,h:i,terrain:r}=t.s;for(let a=0;a*Ui<i;a++)for(let o=0;o*Ui<n;o++){const l=a*100+o,c=[];let h=0;for(let p=a*Ui;p<Math.min(i,(a+1)*Ui);p++)for(let g=o*Ui;g<Math.min(n,(o+1)*Ui);g++){const _=p*n+g;(r[_]==="grass"||r[_]==="forest")&&!e[_]&&t.isSeen(g,p)&&(c.push(_),h=Math.imul(h,31)+_|0)}const f=`${c.length}:${h}`,u=this.patches.get(l);if((u==null?void 0:u.key)===f)continue;if(u)for(const p of u.meshes)this.low.remove(p),p.dispose();const d=[],m=[];for(const p of c){const g=p%n,_=Math.floor(p/n),E=Pr(g*.9,_*.9)>.42?4:1;for(let y=0;y<E;y++)d.push([g+ne(g,_,10+y),_+ne(g,_,20+y),ne(g,_,30+y)*6,.7+ne(g,_,40+y)*.8]);ne(g,_,50)<.16&&m.push([g+.2+ne(g,_,51)*.6,_+.2+ne(g,_,52)*.6,ne(g,_,53)*6,.5+ne(g,_,54)*.5])}const x=[["grass",d],["bush",m]].filter(([,p])=>p.length).map(([p,g])=>{const _=new Tr(this.geo[p],this.mat,g.length);return g.forEach(([E,y,A,w],v)=>this.put(_,v,E,y,A,w)),_.castShadow=p==="bush",_.receiveShadow=!0,_.computeBoundingSphere(),this.low.add(_),_});this.patches.set(l,{key:f,meshes:x})}}dispose(){this.trees.dispose();for(const t of this.crops.values())t.geometry.dispose(),t.dispose();for(const t of this.patches.values())for(const e of t.meshes)e.dispose();this.geo.grass.dispose(),this.geo.bush.dispose()}}const Ni=64,di=76,cs=16,Mn=1024,ir=600;class r4{constructor(){N(this,"mesh");N(this,"canvas",document.createElement("canvas"));N(this,"ctx");N(this,"pic");N(this,"cells",new Map);N(this,"at",new Float32Array(ir*4));N(this,"box",new Float32Array(ir*4));N(this,"cell",new Float32Array(ir*2));N(this,"screen",{value:new Dt(1,1)});N(this,"shown",[]);this.canvas.width=this.canvas.height=Mn,this.ctx=this.canvas.getContext("2d",{willReadFrequently:!0}),this.pic=new qi(this.canvas),this.pic.colorSpace=Fn,this.pic.premultiplyAlpha=!0;const t=new An(1,1),e=new _i;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),e.setAttribute("aAt",new bn(this.at,4).setUsage(ti)),e.setAttribute("aBox",new bn(this.box,4).setUsage(ti)),e.setAttribute("aCell",new bn(this.cell,2).setUsage(ti)),e.instanceCount=0,this.mesh=new Pe(e,new rn({transparent:!0,depthTest:!1,depthWrite:!1,blending:wo,blendSrc:bo,blendDst:Ur,uniforms:{map:{value:this.pic},uScreen:this.screen},vertexShader:`attribute vec4 aAt, aBox; attribute vec2 aCell; varying vec2 u; varying float al; uniform vec2 uScreen;
void main(){ u=vec2(aCell.x+uv.x*${(Ni/Mn).toFixed(6)},1.-aCell.y-(1.-uv.y)*${(di/Mn).toFixed(6)}); al=aAt.w; vec4 p=projectionMatrix*viewMatrix*vec4(aAt.xyz,1.); p.xy+=(vec2(position.x*aBox.x,(position.y+.5)*aBox.y)+aBox.zw)*2./uScreen*p.w; gl_Position=p; }`,fragmentShader:"uniform sampler2D map; varying vec2 u; varying float al; void main(){ gl_FragColor=texture2D(map,u)*al; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}cellOf(t){let e=this.cells.get(t.key);if(e!==void 0)return e;this.cells.size>=cs*Math.floor(Mn/di)&&(this.cells.clear(),this.ctx.clearRect(0,0,Mn,Mn)),e=this.cells.size,this.cells.set(t.key,e);const n=this.ctx;return n.save(),n.translate(e%cs*Ni,Math.floor(e/cs)*di),n.beginPath(),n.rect(0,0,Ni,di),n.clip(),t.paint(n),n.restore(),this.pic.needsUpdate=!0,e}repaint(){this.cells.clear(),this.ctx.clearRect(0,0,Mn,Mn)}show(t,e,n){this.shown=t.slice(0,ir),this.screen.value.set(e,n),this.shown.forEach((r,a)=>{const o=this.cellOf(r);this.at.set([r.x,r.h,r.y,r.alpha],a*4),this.box.set([Ni*r.size,di*r.size,r.dx,r.dy],a*4),this.cell[a*2]=o%cs*Ni/Mn,this.cell[a*2+1]=Math.floor(o/cs)*di/Mn});const i=this.mesh.geometry;i.instanceCount=this.shown.length,this.mesh.visible=this.shown.length>0;for(const r of["aAt","aBox","aCell"])i.attributes[r].needsUpdate=!0}under(t,e,n){for(let i=this.shown.length-1;i>=0;i--){if(this.shown[i].id<0)continue;const r=this.shown[i],a=n(r.x,r.h,r.y),o=a.x+r.dx,l=a.y-r.dy;if(Math.abs(t-o)<Ni*r.size/2&&e<l&&e>l-di*r.size)return r.id}return null}}const Ce=32*Math.SQRT2,zl=99,sr=Array.from({length:15},(s,t)=>[Math.cos(t/14*Math.PI*2),Math.sin(t/14*Math.PI*2)]);class a4{constructor(t){N(this,"mesh");N(this,"yaw",Math.PI/4);N(this,"thick",9);N(this,"room",6e3);N(this,"at",new Float32Array(this.room*3));N(this,"off",new Float32Array(this.room*3));N(this,"col",new Float32Array(this.room*4));N(this,"n",0);N(this,"foot",null);N(this,"fill",[1,1,1,1]);N(this,"pen",[1,1,1,1]);N(this,"width",1);N(this,"iso",(t,e)=>{const n=Math.cos(this.yaw),i=Math.sin(this.yaw);return{x:(t*n-e*i)*Ce,y:(t*i+e*n)*Ce/2}});N(this,"tile",(t,e)=>{const n=Math.cos(this.yaw),i=Math.sin(this.yaw),r=t/Ce,a=e*2/Ce;return{x:r*n+a*i,y:-r*i+a*n}});this.height=t,this.mesh=new Pe(new ge,new rn({transparent:!0,depthWrite:!1,side:Ge,vertexShader:`attribute vec3 aOff; attribute vec4 aCol; varying vec4 c;
void main(){ c=aCol; vec4 foot=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*(foot+vec4(aOff.xy,0.,0.));
if (aOff.z>50.) gl_Position.z=-.98*gl_Position.w;
else { vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; vec4 d=projectionMatrix*vec4(foot.xy,foot.z+up.z*max(aOff.y,0.)/max(up.y,.25)+max(-aOff.y,0.)*up.y/max(up.z,.2)+.05+aOff.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; } }`,fragmentShader:"varying vec4 c; void main(){ gl_FragColor=c; }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.attach()}attach(){const t=this.mesh.geometry;for(const[e,n,i]of[["position",this.at,3],["aOff",this.off,3],["aCol",this.col,4]])t.setAttribute(e,new Me(n,i).setUsage(ti))}begin(){return this.n=0,this.foot=null,this}end(){const t=this.mesh.geometry;if(t.setDrawRange(0,this.n),this.mesh.visible=this.n>0,!!this.n)for(const[e,n]of[["position",3],["aOff",3],["aCol",4]]){const i=t.attributes[e];i.clearUpdateRanges(),i.addUpdateRange(0,this.n*n),i.needsUpdate=!0}}upright(t,e,n,i={}){const r=this.tile(t,e),a=this.foot;this.foot={px:t,py:e,x:r.x,y:r.y,h:this.height(r.x,r.y),scale:i.scale??1,near:i.near==="over"?zl:i.near??0},n(),this.foot=a}put(t,e,n){if(this.n>=this.room){this.room*=2;const o=(c,h)=>{const f=new Float32Array(this.room*h);return f.set(c),f};this.at=o(this.at,3),this.off=o(this.off,3),this.col=o(this.col,4);const l=this.mesh.geometry;this.mesh.geometry=new ge,l.dispose(),this.attach()}const i=this.n++*3,r=i/3*4,a=this.foot;if(a)this.at[i]=a.x,this.at[i+1]=a.h,this.at[i+2]=a.y,this.off[i]=(t-a.px)/Ce*a.scale,this.off[i+1]=(a.py-e)/Ce*a.scale,this.off[i+2]=a.near;else{const o=this.tile(t,e);this.at[i]=o.x,this.at[i+1]=0,this.at[i+2]=o.y,this.off[i]=this.off[i+1]=0,this.off[i+2]=zl}this.col[r]=n[0],this.col[r+1]=n[1],this.col[r+2]=n[2],this.col[r+3]=n[3]}tri(t,e,n,i,r,a,o){o[3]<=.004||(this.put(t,e,o),this.put(n,i,o),this.put(r,a,o))}fillStyle(t,e=1){this.fill=[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255,e]}lineStyle(t,e,n=1){this.width=Math.min(t,this.thick),this.pen=[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,n]}fillPoints(t){for(let e=2;e<t.length;e++)this.tri(t[0].x,t[0].y,t[e-1].x,t[e-1].y,t[e].x,t[e].y,this.fill)}fillRect(t,e,n,i){this.tri(t,e,t+n,e,t+n,e+i,this.fill),this.tri(t,e,t+n,e+i,t,e+i,this.fill)}fillEllipse(t,e,n,i){for(let r=0;r<14;r++){const a=sr[r],o=sr[r+1];this.tri(t,e,t+a[0]*n/2,e+a[1]*i/2,t+o[0]*n/2,e+o[1]*i/2,this.fill)}}strokeEllipse(t,e,n,i){for(let r=0;r<14;r++){const a=sr[r],o=sr[r+1];this.lineBetween(t+a[0]*n/2,e+a[1]*i/2,t+o[0]*n/2,e+o[1]*i/2)}}strokeCircle(t,e,n){this.strokeEllipse(t,e,n*2,n*2)}lineBetween(t,e,n,i){const r=Math.hypot(n-t,i-e)||1,a=-(i-e)/r*this.width/2,o=(n-t)/r*this.width/2;this.tri(t+a,e+o,n+a,i+o,n-a,i-o,this.pen),this.tri(t+a,e+o,n-a,i-o,t-a,e-o,this.pen)}}const o4={smoke:0,flame:1,glow:2};class l4{constructor(){N(this,"mesh");N(this,"room",256);N(this,"n",0);N(this,"at");N(this,"col");N(this,"more");this.mesh=new Pe(new _i,new rn({transparent:!0,depthWrite:!1,blending:wo,blendSrc:bo,blendDst:Ur,uniforms:{uTime:Pt.time,uNoise:Pt.noise},vertexShader:`attribute vec4 aAt, aCol, aMore; varying vec2 u; varying vec4 c; varying vec2 k; // aAt: spot and width. aMore: kind, seed, tiles towards the viewer, height
void main(){ u=vec2(uv.x*2.-1.,uv.y); c=aCol; k=aMore.xy; vec4 foot=viewMatrix*vec4(aAt.xyz,1.); float y=aMore.x>.5&&aMore.x<1.5 ? uv.y : uv.y-.5;
vec2 off=vec2(position.x*aAt.w,y*aMore.w); gl_Position=projectionMatrix*(foot+vec4(off,0.,0.));
vec4 d=projectionMatrix*vec4(foot.xy,foot.z+aMore.z,1.); gl_Position.z=d.z/d.w*gl_Position.w; }`,fragmentShader:`uniform float uTime; varying vec2 u; varying vec4 c; varying vec2 k; ${Lr}
void main(){
if (k.x>1.5) { float d=max(0.,1.-length(vec2(u.x,u.y*2.-1.))); gl_FragColor=vec4(c.rgb*d*d*(.4+d)*c.a,0.); return; }
if (k.x>.5) { float n=vn(vec3(u.x*2.6+k.y*9.,u.y*2.6-uTime*2.4,k.y*17.+uTime*.6))*.6+vn(vec3(u.x*6.+k.y*5.,u.y*6.-uTime*4.2,k.y*3.))*.4;
 float w=u.x+(n-.5)*.9*u.y; float v=(1.-w*w*(1.2+u.y*2.2))*.95-u.y*1.25+n*1.75-.78; v*=smoothstep(0.,.16,u.y+.05*n-abs(u.x)*.12)*smoothstep(0.,.22,1.-abs(u.x)); float a=smoothstep(0.02,.2,v)*c.a;
 vec3 h=mix(vec3(.82,.16,.03),vec3(1.,.47,.07),smoothstep(.1,.42,v)); h=mix(h,vec3(1.,.83,.32),smoothstep(.4,.8,v)); h=mix(h,vec3(1.,.97,.8),smoothstep(.85,1.3,v)); gl_FragColor=vec4(h*a,a*.8); return; }
vec2 p=vec2(u.x,u.y*2.-1.); float n=vn(vec3(p*1.7+k.y*11.,uTime*.22+k.y*7.))*.6+vn(vec3(p*4.3+k.y*5.,uTime*.35))*.4; float a=smoothstep(.12,.85,(1.-length(p))*1.15+(n-.5)*.75)*c.a;
gl_FragColor=vec4(c.rgb*(.8+.4*n+p.y*.12)*a,a); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.attach()}attach(){const t=new An(1,1),e=new _i,n=[this.at,this.col,this.more],i=this.mesh.geometry;e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv),[this.at,this.col,this.more]=["aAt","aCol","aMore"].map((r,a)=>{const o=new Float32Array(this.room*4);return n[a]&&o.set(n[a]),e.setAttribute(r,new bn(o,4).setUsage(ti)),o}),e.instanceCount=0,this.mesh.geometry=e,i==null||i.dispose()}begin(){return this.n=0,this}add(t,e,n,i,r,a,o,l,c=0,h=0){if(l<=.01)return;this.n>=this.room&&(this.room*=2,this.attach());const f=this.n++*4;this.at.set([e,n,i,r],f),this.col.set([(o>>16&255)/255,(o>>8&255)/255,(o&255)/255,l],f),this.more.set([o4[t],c,h,a],f)}end(){const t=this.mesh.geometry;if(t.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(const e of["aAt","aCol","aMore"]){const n=t.attributes[e];n.clearUpdateRanges(),n.addUpdateRange(0,this.n*4),n.needsUpdate=!0}}}const vr=.72,c4=["hoe","axe","pick","hammer","basket","can","rod","sack","tongs"],h4=["anvil","loom","planks"],d4=["ruins","hermit","crop","wreck","spring","hideout","dig"];class u4{constructor(t,e){N(this,"group",new sn);N(this,"puffs",new l4);N(this,"air");N(this,"fights",new Th);N(this,"props");N(this,"course",null);this.theme=t,this.air=new a4(e),this.props=new pn(f4(t),64),this.group.add(this.puffs.mesh,this.air.mesh,this.props.mesh)}clear(){this.fights.clear(),this.course=null}tool(t,e,n,i,r,a,o,l,c){const h=r?-1:1,f=vr/Ce;this.props.add(`tool:${t}`,e,n,i,{flip:r,scale:vr,angle:a*h*Math.PI/180,dx:h*6*f,dy:(o+l)*f,near:c?-.03:.03})}begin(t,e){this.air.yaw=t,this.air.thick=2.8*e*Ce,this.air.begin(),this.puffs.begin(),this.props.begin()}end(){this.air.end(),this.puffs.end(),this.props.end()}draw(t,e,n,i){const{air:r}=this,{world:a}=t;if(!t.flat)for(const o of i.props(a))t.off(o.x,o.y)||this.props.add(`door:${o.kind}`,o.x,t.height(o.x,o.y),o.y,{scale:.8});i.draw(r,t.t*1e3,this.theme,r.iso,(o,l,c)=>r.upright(o,l,c,{scale:vr,near:.06}),o=>{const l=r.tile(o.x,o.y);return!t.off(l.x,l.y)}),n.drawWork(r,a,t.t*1e3,r.iso,(o,l,c)=>{const h=r.tile(o,l);t.off(h.x,h.y)||r.upright(o,l,c,{near:1.6})}),this.fights.draw({g:r,world:a,t:t.play,iso:r.iso,stood:(o,l)=>({x:o,y:l,s:1}),upright:(o,l,c)=>r.upright(o,l,c,{near:"over"}),left:(o,l)=>Qn(o,l,t.yaw).left,color:o=>t.owner(o),heading:o=>{const l=t.heading(o);return Math.atan2(l.y,l.x)},figure:o=>{if(t.off(o.x,o.y))return;const l=.9*(o.size??1),c={flip:o.flip,scale:l,fade:o.alpha??1,angle:(o.angle??0)*Math.PI/180,dy:(o.lift??0)*l/Ce,near:o.deck?.7:0};for(const[h,f]of[[o.frame,void 0],[`${o.frame}_flag`,t.owner(o.owner)]])e.add(h,o.x,t.height(o.x,o.y),o.y,{...c,tint:f,near:c.near+(f===void 0?0:.2)})}})}bar(t,e,n,i,r,a){const o=this.air.iso(t,e);this.air.upright(o.x,o.y,()=>{this.air.fillStyle(0,.5),this.air.fillRect(o.x-i/2-1,o.y-n-1,i+2,7),this.air.fillStyle(a,1),this.air.fillRect(o.x-i/2,o.y-n,i*Math.max(0,Math.min(1,r)),5)},{near:"over"})}flag(t,e,n){const{air:i}=this,r=i.iso(t,e);i.upright(r.x,r.y,()=>{i.lineStyle(3,5125166,1),i.lineBetween(r.x,r.y,r.x,r.y-40),i.fillStyle(n,1),i.fillPoints([{x:r.x,y:r.y-41},{x:r.x+24+Math.sin(Pt.time.value*5)*1.5,y:r.y-33},{x:r.x,y:r.y-25}])},{near:"over"})}fire(t,e,n,i){const r=t.size,a=r/2,o=t.x+a,l=t.y+a,c=.8+.2*Math.sin(n*11+t.id)*Math.sin(n*7.3+t.id*2),h=Math.max(.35,e);for(let u=0,d=3+r*2;u<d;u++){const m=ne(t.x,t.y,u+40),x=ne(t.x,t.y,u+60),p=.62+.45*ne(t.x,t.y,u+80),g=o+(m-.5)*r*.72,_=l+(x-.5)*r*.72,E=u%3===0?.05:h*(.38+.32*ne(t.x,t.y,u+20));this.puffs.add("flame",g,t.height+E,_,p*1.15,p*(1.15+.15*Math.sin(n*3+u)),16777215,1,m*5+u,a*1.5)}this.puffs.add("glow",o,t.height+h*.5,l,r*2.6,r*2.6,16742946,(.2+.4*Pt.night.value)*c,0,a*1.6);const f=i?4:9;for(let u=0;u<f;u++){const d=(n*.2+u/f)%1,m=.45+d*(.8+r*.45);this.puffs.add("smoke",o+d*d*1.5+(ne(u,t.x,5)-.5)*r*.4,t.height+h*.8+d*2.9,l-d*.5+(ne(u,t.y,6)-.5)*r*.4,m,m,2827811,.8*Math.min(1,d*7)*(1-d),u*1.7+t.id,.4)}}storm(t,e,n,i,r,a){n.disc(t.x,t.y,t.r,2503224,.34),n.ring(t.x,t.y,t.r,.09,15527921,.4,96);const{air:o,puffs:l}=this,c=(u,d)=>{const m=ne(u,d,1)*Math.PI*2+e*.02,x=Math.sqrt(ne(u,d,2))*t.r*.95;return{x:t.x+Math.cos(m)*x,y:t.y+Math.sin(m)*x}};for(let u=0,d=Math.round(t.r*(a?1.4:2.4));u<d;u++){const m=c(u,3),x=2.6+ne(u,4,3)*2.4;i(m.x,m.y)||l.add("smoke",m.x,3.4+ne(u,5,3),m.y,x*1.3,x*.75,u%3?4674140:6845565,.4*(1-.7*r),u,0)}o.lineStyle(1.1,14083826,.4*(1-.5*r));for(let u=0,d=a?90:200;u<d;u++){const m=e*2.4+ne(u,7,3),x=c(u+400+Math.floor(m)*13,7),p=m%1;if(i(x.x,x.y))continue;const g=o.iso(x.x,x.y),_=(1-p)*120;o.upright(g.x,g.y,()=>{o.lineBetween(g.x+_*.22,g.y-_,g.x+_*.22+3,g.y-_-15),p>.9&&!a&&o.strokeEllipse(g.x,g.y,(p-.9)*70,(p-.9)*35)})}const h=Math.floor(e/7),f=e-h*7-1;if(f>0&&f<.45){const u=c(h,11),d=o.iso(u.x,u.y),m=1-f/.45;if(i(u.x,u.y))return;o.upright(d.x,d.y,()=>{let x=d.x+14;o.lineStyle(2.6,16054527,m);for(let p=0;p<7;p++){const g=d.x+(ne(h,p,9)-.5)*30*(1-p/7);o.lineBetween(x,d.y-160+p*160/7,g,d.y-160+(p+1)*160/7),x=g}},{near:"over"}),l.add("glow",u.x,1.5,u.y,7,7,12375295,.4*m,0,3)}}sights(t,e,n){var m,x;const{world:i}=t,r=So(i),a=.5+.5*Math.sin(t.t/.35),o=Pt.night.value,l=(p,g,_,E)=>n.ring(p,g,_*(1+.08*a),.06,E,.35+.5*a,40),c=(p,g,_,E=1)=>this.props.add(`sight:${p}`,g,t.height(g,_),_,{fade:E,near:.9}),h=(p,g,_)=>this.puffs.add("glow",p,t.height(p,g)+.4,g,2.4,2.4,16747050,_*o,0,1);for(const p of r.finds)!((m=i.s.islands[p.island])!=null&&m.found)||!i.isSeen(p.x,p.y)||i.buildingAt(p.x,p.y)&&p.done||t.off(p.x,p.y)||(p.done||l(p.x+.5,p.y+.5,.88,16769154),c(p.kind,p.x+.5,p.y+.5,p.done?.75:1),p.kind==="hermit"&&h(p.x+.6,p.y+.6,.45));const f=r.captain.hideout;if(f&&i.isSeen(f.x,f.y)&&(l(f.x+.5,f.y+.5,1.12,15684432),c("hideout",f.x+.5,f.y+.5),h(f.x+.6,f.y+.6,.7)),r.mystery){const{x:p,y:g}=r.mystery;l(p+.5,g+.5,.68,10483174),this.puffs.add("glow",p+.5,.08,g+.5,2+a,1.1+a*.5,8384736,.75+a*.6,0,.6)}if(r.treasure){const p=r.treasure;if(p.clue>=3)c("dig",p.x+.5,p.y+.5);else if(p.clue===2){const g=(p.x*13+p.y*7)%6,_=p.x+Math.cos(g)*4,E=p.y+Math.sin(g)*4;n.disc(_,E,7,16769154,.1),n.ring(_,E,7,.09,16769154,.5+.4*a,80)}}if(r.season.phase!=="on"||this.theme==="sail")return;const u=i.s.buildings.find(p=>p.type==="depot"&&p.owner===ae&&i.islandOf(p)===i.s.home);if(!u)return;((x=this.course)==null?void 0:x.world)!==i&&(this.course={world:i,path:Ah(i,u.x,u.y)});const d=this.course.path;if(!(d.length<3)){if(this.theme==="sky"){const p=Rh(d,.85-.7*(r.season.until-i.s.tick)/(eh.season.days*Wl));this.props.add("sight:isle",p.x,.6+Math.sin(t.t/.9)*.09,p.y,{scale:1.5});return}Ch(d,t.play).forEach((p,g)=>{const _=Qn(Math.cos(p.ang),Math.sin(p.ang),t.yaw),E=`warship${_.back?1:0}`,y=`${E}_row${Math.floor(t.play*10+g*1.7)%6}`;t.off(p.x,p.y)||e.add(e.has(y)?y:E,p.x,.02+Math.sin(t.t/.26+g)*.012,p.y,{flip:_.left,scale:.6})})}}}function f4(s){const t=[...c4.map(f=>[`tool:${f}`,Lh(f)]),...h4.map(f=>[`door:${f}`,Dh(f,s)]),...d4.map(f=>[`sight:${f}`,_0(f,s)])];s==="sky"&&t.push(["sight:isle",_0("isle",s)]),t.sort((f,u)=>u[1].h-f[1].h);const e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0}),i={},r=Ph,a=4;let o=0,l=0,c=0;e.width=1024,e.height=1024;for(const[f,u]of t){const d=Math.ceil(u.w*r),m=Math.ceil(u.h*r);o+d>e.width&&(o=0,l+=c+a,c=0),n.save(),n.translate(o,l),n.beginPath(),n.rect(0,0,d,m),n.clip(),n.scale(r,r),u.paint(n),n.restore(),i[f]=[o,l,d,m,u.ox/u.w,u.oy/u.h,u.h/Ce],o+=d+a,c=Math.max(c,m)}const h=new qi(e);return h.colorSpace=Re,{map:h,w:e.width,h:e.height,frames:i}}const Gl=Math.PI/2;class p4{constructor(t){N(this,"group",new sn);N(this,"labels",new Map);N(this,"world",null);N(this,"fog",-1);N(this,"yaw",0);this.name=t}clear(){for(const t of this.labels.values())this.drop(t);this.labels.clear()}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.map.dispose(),t.mesh.material.dispose()}update(t,e,n,i,r){t!==this.world&&(this.clear(),this.world=t,this.fog=-1);const a=t.fogVersion!==this.fog,o=Math.round((r-Math.PI/4)/Gl),l=(o%4+4)%4;this.fog=t.fogVersion,this.yaw=r;const c=Be(.5/i,.5,1.15);let h=!1;t.s.islands.forEach((f,u)=>{if(!f.found)return;const d=this.name(u);let m=this.labels.get(u);if(m&&m.name!==d&&(this.drop(m),m=void 0),m||(this.labels.set(u,m=g4(d)),this.group.add(m.mesh)),a&&(m.places=m.places.map(p=>p!=null&&p.sure?p:void 0)),!m.places[l]){if(h){m.mesh.visible=!1;return}h=!0;const p=Math.PI/4+l*Gl,g=Math.cos(p),_=Math.sin(p),E=(w,v)=>({x:(w*g-v*_)*Ce,y:(w*_+v*g)*Ce/2}),y=(w,v)=>{const b=w/Ce,L=v*2/Ce;return{x:b*g+L*_,y:-b*_+L*g}},A=Ih(t,u,m.w*Ce*.62,E,y);m.places[l]={...y(A.x,A.y),sure:A.sure}}m.quarter!==l&&(m.shown-=n*4)<=0&&(m.quarter=l,m.shown=0),m.quarter===l&&(m.shown=Math.min(1,m.shown+n*2.5));const x=m.places[m.quarter];m.mesh.visible=!!x&&m.shown>0,x&&(m.mesh.position.set(x.x,.05,x.y),m.mesh.rotation.y=r,m.mesh.scale.set(m.w*c,1,m.h*c*2),m.mesh.material.opacity=m.shown*(.5+.08*Math.sin(e/2.3+u)))})}at(t){const e=Math.cos(this.yaw),n=Math.sin(this.yaw);for(const[i,r]of this.labels){const a=r.mesh,o=t.x-a.position.x,l=t.y-a.position.z;if(a.visible&&Math.abs(o*e-l*n)<a.scale.x/2&&Math.abs(o*n+l*e)<a.scale.z/2)return i}return-1}}const m4=new An(1,1).rotateX(-Math.PI/2);function g4(s){const t=document.createElement("canvas"),e=t.getContext("2d"),n="italic 52px Georgia, 'Times New Roman', serif",i=1.5,r=7;e.font=n;const a=[...s].reduce((f,u)=>f+e.measureText(u).width+r,24),o=68;t.width=Math.ceil(a*i),t.height=o*i,e.scale(i,i),e.font=n,e.fillStyle="#fff",e.textBaseline="middle";let l=12;for(const f of s)e.fillText(f,l,o/2),l+=e.measureText(f).width+r;const c=new qi(t);c.anisotropy=4;const h=new Pe(m4.clone(),new ko({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return h.renderOrder=1,h.visible=!1,{mesh:h,name:s,w:a/Ce,h:o/Ce,places:[],quarter:-1,shown:0}}const Aa=.95,Fi=2;class _4{constructor(t){N(this,"group",new sn);N(this,"birds");N(this,"fish");N(this,"flocks",[]);N(this,"schools",[]);N(this,"leaps",[]);N(this,"clock",0);N(this,"nextFlock",2);N(this,"nextLeap",3);const e=(n,i)=>{const r=document.createElement("canvas"),a={};r.width=i.w*i.frames*Fi,r.height=i.h*Fi,Uh(r.getContext("2d",{willReadFrequently:!0}),n,t,Fi);for(let l=0;l<i.frames;l++)a[l]=[l*i.w*Fi,0,i.w*Fi,i.h*Fi,.5,.5,i.h/Ce];const o=new qi(r);return o.colorSpace=Re,new pn({map:o,w:r.width,h:r.height,frames:a},64,{cast:n==="bird"})};this.birds=e("bird",v0),this.fish=e("fish",Hr),this.group.add(this.birds.mesh,this.fish.mesh)}clear(){this.flocks=[],this.schools=[],this.leaps=[]}update(t,e,n,i,r,a){this.clock+=e;const o=(d,m)=>t.isSea(Math.floor(d),Math.floor(m))&&t.isSeen(Math.floor(d),Math.floor(m)),l=Math.cos(r.yaw),c=Math.sin(r.yaw),h=d=>{const m=Math.cos(d),x=Math.sin(d),p=m*l-x*c,g=(m*c+x*l)/2;return{flip:p<0,tip:Math.atan2(g,Math.abs(p))*(p<0?-1:1)}},f=this.birds.begin();this.clock>this.nextFlock&&this.flocks.length<3&&!a&&(this.nextFlock=this.clock+5+Math.random()*9,this.flocks.push(v4(n,Math.min(i,26)))),this.flocks=this.flocks.filter(d=>d.age<6||Math.hypot(d.x-n.x,d.y-n.y)<Math.min(i,40)*1.3+6);for(const d of this.flocks){d.age+=e,d.ang+=Math.sin(d.age*.5)*.12*e;const m=Math.cos(d.ang),x=Math.sin(d.ang),p=h(d.ang);if(d.x+=m*d.speed*e,d.y+=x*d.speed*e,!a)for(const g of d.birds){g.beat+=e;const _=g.back+Math.sin(d.age*.9+g.side)*.08,E=g.side+Math.sin(d.age*1.3+g.back)*.07,y=g.beat%3.4;f.add(String(y<2?Math.floor(y*14)%v0.frames:1),d.x-m*_-x*E,d.high+Math.sin(d.age*.8+g.side)*.08,d.y-x*_+m*E,{scale:g.size,flip:p.flip,angle:Math.max(-.35,Math.min(.35,p.tip*.6))})}}f.end();const u=this.fish.begin();if(this.schools.length<5&&!a){const d=Math.min(i,30)*.7,m=n.x+(Math.random()*2-1)*d,x=n.y+(Math.random()*2-1)*d;o(m,x)&&o(m+1,x)&&o(m-1,x)&&o(m,x+1)&&o(m,x-1)&&this.schools.push(x4(m,x))}this.schools=this.schools.filter(d=>d.age<d.life&&Math.hypot(d.x-n.x,d.y-n.y)<Math.min(i,40)+6);for(const d of this.schools){d.age+=e,d.ang+=(d.turn+Math.sin(d.age*.7)*.25)*e;const m=Math.cos(d.ang)*d.speed,x=Math.sin(d.ang)*d.speed;o(d.x+m*2.6,d.y+x*2.6)||(d.ang+=2.4*e*(d.turn<0?-1:1)),o(d.x+m*e,d.y+x*e)&&(d.x+=m*e,d.y+=x*e);const p=Math.max(0,Math.min(1,d.age/1.5,(d.life-d.age)/1.5)),g=h(d.ang);if(!a)for(const _ of d.fish){const E=d.x+_.dx+Math.sin(d.age*.8+_.off)*.1,y=d.y+_.dy+Math.cos(d.age+_.off)*.1;o(E,y)&&u.add(String(Math.floor(d.age*9+_.off*3)%Hr.frames),E,.01,y,{scale:_.size,flip:g.flip,angle:g.tip,tint:6263725,fade:.6*p})}}if(this.clock>this.nextLeap&&this.schools.length&&!a){this.nextLeap=this.clock+1.5+Math.random()*4;const d=this.schools[Math.floor(Math.random()*this.schools.length)],m=h(d.ang).flip?-1:1,x=.65+Math.random()*.35;o(d.x,d.y)&&o(d.x+l*m*x,d.y-c*m*x)&&this.leaps.push({x:d.x,y:d.y,dir:m,t:0,far:x})}for(const d of this.leaps){d.t+=e;const m=d.t/Aa,x=g=>({x:d.x+l*d.dir*g,y:d.y-c*d.dir*g}),p=x(d.far*m);m<1&&u.add(String(Math.floor(d.t*22)%Hr.frames),p.x,.02+Math.sin(m*Math.PI)*.6,p.y,{scale:.36,flip:d.dir<0,angle:(m-.5)*1.9*d.dir});for(const[g,_]of[[0,0],[d.far,Aa]]){const E=(d.t-_)/.9;if(E<0||E>1)continue;const y=x(g),A=r.iso(y.x,y.y);r.upright(A.x,A.y,()=>{r.lineStyle(1.5,16777215,.7*(1-E)),r.strokeEllipse(A.x,A.y,5+E*25,(5+E*25)*.5),r.fillStyle(16777215,.9*(1-E));for(let w=0;w<6;w++){const v=-.4-w*.46;r.fillEllipse(A.x+Math.cos(v)*E*12,A.y+Math.sin(v)*15*Math.sin(Math.min(1,E*1.4)*Math.PI),2.6,2.6)}})}}this.leaps=this.leaps.filter(d=>d.t<Aa+.9),u.end()}}function v4(s,t){const e=Math.random()*Math.PI*2,n=[];for(let i=0,r=2+Math.floor(Math.random()*6);i<r;i++){const a=Math.ceil(i/2);n.push({back:a*.5+Math.random()*.2,side:(i%2?1:-1)*a*.5+(Math.random()-.5)*.2,beat:Math.random()*3,size:.42+Math.random()*.1})}return{x:s.x+Math.cos(e)*(t+3),y:s.y+Math.sin(e)*(t+3),ang:e+Math.PI+(Math.random()-.5)*.9,speed:1.1+Math.random()*.6,high:2.6+Math.random()*1.1,birds:n,age:0}}function x4(s,t){const e=[];for(let n=0,i=3+Math.floor(Math.random()*6);n<i;n++)e.push({dx:(Math.random()-.5)*1.1,dy:(Math.random()-.5)*1.1,off:Math.random()*7,size:.2+Math.random()*.12});return{x:s,y:t,ang:Math.random()*Math.PI*2,turn:(Math.random()<.5?-1:1)*(.05+Math.random()*.12),speed:.25+Math.random()*.2,life:22+Math.random()*25,age:0,fish:e}}const hs=Math.PI/6,rr=Math.tan(Math.PI/10),Hl=Math.tan(9*Math.PI/360),ar=Math.PI/4,ds=Math.PI/2,M4=192,S4=64*.17,y4=256/Math.SQRT2,Ra=s=>s.type==="house"?s.tier:s.type==="landmark"?s.stage??0:s.level,w4=new Set(["depot","fishery","shipyard"]),b4={timber:1,stone:2,metal:2,staple:3,protein:4,remedy:4,luxury1:3,luxury2:4,fibre:3,cloth:4,tools:4},E4={scout:"scout",trader:"trader",warship:"warship",merchant:"trader",raider:"warship",rivalWarship:"warship",rivalTrader:"trader"},Vl=9;class T4 extends Sm{constructor(e){const n=e;super(n);N(this,"renderer");N(this,"scene",new Qd);N(this,"camera",new fn(20,1,1,900));N(this,"canvas",document.createElement("canvas"));N(this,"sky");N(this,"land");N(this,"ground",null);N(this,"nature",null);N(this,"buildings");N(this,"movers");N(this,"goods");N(this,"goodsCanvas",document.createElement("canvas"));N(this,"under");N(this,"over");N(this,"signs",new r4);N(this,"show");N(this,"wild");N(this,"names");N(this,"play",0);N(this,"folk",new Nh);N(this,"workers",new Fh);N(this,"sheet");N(this,"eye",{x:0,y:0,yaw:ar,dist:30});N(this,"goal",{...this.eye});N(this,"spin",0);N(this,"hover",null);N(this,"hoverAt",null);N(this,"seenVersion",-1);N(this,"seenFog",-1);N(this,"stands",new Map);N(this,"standList",[]);N(this,"clear",0);N(this,"cover3",new Map);N(this,"signList",[]);N(this,"signsAt",0);N(this,"badges",[]);N(this,"slowAt",0);N(this,"scaffoldKey","");N(this,"was",new Map);N(this,"shipWas",new Map);N(this,"headings",new Map);N(this,"reach",null);N(this,"sharp",Math.min(2,window.devicePixelRatio||1));N(this,"frames",0);N(this,"framesFrom",0);N(this,"before",0);N(this,"shade",0);N(this,"drawn",0);N(this,"rate",0);N(this,"fixed",!1);N(this,"fingers",new Map);N(this,"down",null);N(this,"two",null);N(this,"right",null);this.opened=e,this.renderer=new xm({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.sharp),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ms,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=To,this.sky=new Gg(this.scene,this.renderer),this.buildings=new Jg(n,()=>{this.shade=0},this.renderer),this.under=new kl((i,r)=>this.height(i,r),.03,!1),this.over=new kl((i,r)=>this.height(i,r),.05,!0),this.show=new u4(n,(i,r)=>this.height(i,r)),this.wild=new _4(n),this.names=new p4(i=>this.hud.islandLabel(i))}async open3d(){const e=this.world.s.themeId,n=nh.worlds[e];let i=0;const r=c=>c.then(h=>(fh(++i/3),h)),[a]=await Promise.all([r(zc(`./assets/extras/${n.file}`)),r(this.buildings.load(this.world.s.buildings.filter(c=>this.world.isSeen(c.x,c.y)).map(c=>[c.type,Ra(c)]))),r(this.loadGoods(e))]),o={};for(const[c,h]of Object.entries(n.frames))o[c]=[h.x,h.y,h.w,h.h,h.ox,h.oy,h.h/y4];this.sheet={map:a,w:a.image.width,h:a.image.height,frames:o},this.movers=new pn(this.sheet,256),this.scene.add(this.buildings.group,this.buildings.ghost,this.movers.mesh,this.goods.mesh,this.under.mesh,this.over.mesh,this.signs.mesh,this.show.group,this.wild.group,this.names.group),document.getElementById("game").append(this.canvas),this.hud=new Oh(document.getElementById("hud"),this),this.makeMap(),this.bind(),this.size(),this.fit(),this.applyTheme(),this.watchPage(()=>{this.shade=0,this.before=0}),window.addEventListener("resize",()=>this.size()),ih()||this.hud.openTitle();const l=sh();l&&this.hud.toast(l),this.sky.set(21,0),this.renderer.compile(this.scene,this.camera),this.renderer.setAnimationLoop(c=>this.frame(c))}async loadGoods(e){const i=this.goodsCanvas;i.width=384,i.height=288;const r=i.getContext("2d",{willReadFrequently:!0}),a={};await Promise.all(p0.map(async(l,c)=>{a[l]=[c%4*96,Math.floor(c/4)*96,96,96,.5,.9,.34];const h=w0(e,l);if(!h)return;const f=new Image;f.src=h;try{await f.decode()}catch{return}const u=Math.min(96/f.width,96/f.height)*.94;r.drawImage(f,a[l][0]+(96-f.width*u)/2,a[l][1]+(96-f.height*u)/2,f.width*u,f.height*u)}));const o=new qi(i);o.colorSpace=Re,this.goods=new pn({map:o,w:i.width,h:i.height,frames:a},128,{cast:!1})}makeMap(){this.ground&&(this.scene.remove(this.ground.group),this.ground.dispose()),this.nature&&(this.scene.remove(this.nature.group),this.nature.dispose());const{terrain:e,w:n,h:i}=this.world.s;this.land=new Bg(e,n,i),this.ground=new e4(this.land,this.theme.colors.fog,this.world.s.themeId),this.nature=new s4(this.sheet,this.buildings.props,this.land),this.scene.add(this.ground.group,this.nature.group),this.seenVersion=this.seenFog=-1,this.stands.clear(),this.was.clear(),this.shipWas.clear(),this.headings.clear(),this.folk.clear(),this.workers.clear(),this.show.clear(),this.wild.clear(),this.names.clear(),this.reach=null}changed(){this.makeMap(),this.applyTheme(),this.fit()}shows(e){return e===this.opened}reopen(){rh(this.world.s.themeId),ah()}applyTheme(){this.scene.background=Pt.mist.value.clone().convertSRGBToLinear(),document.body.style.background=this.theme.colors.background,document.title=`Island Colony: ${this.theme.name}`,this.audio.setTheme(this.world.s.themeId)}standOf(e){const n=we[e.type],i=this.stands.get(e.id),r={x:e.x,y:e.y,size:n.w};e.facing??(e.facing=this.facing(e.type,e.x,e.y));const a=i??{id:e.id,type:e.type,variant:0,...r,height:0,turn:e.facing,part:1,fade:1,tint:16777215,cloth:0};return a.x=e.x,a.y=e.y,a.variant=Ra(e),a.height=this.land.level(r),a.cloth=this.ownerColor(e.owner),this.mood(a,e),a}mood(e,n){var l;const i=((l=n.work)==null?void 0:l.kind)==="build"?Math.min(1,.22+(1-n.work.left/n.work.total)*.8):1,r=this.modeV.kind==="move"&&this.modeV.id===n.id?.4:1,a=n.fire>0?13081222:n.enabled?16777215:10132122,o=Math.abs(i-e.part)<.02&&r===e.fade&&a===e.tint;return o||(e.part=i,e.fade=r,e.tint=a),!o}sync(){const e=this.world,n=[],i=[],r=new Map;for(const o of e.s.buildings){if(!e.isSeen(o.x,o.y))continue;const l=we[o.type],c={x:o.x,y:o.y,size:l.w};if(o.type==="road"){n.push(c);continue}i.push(c),r.set(o.id,this.standOf(o))}this.stands=r,this.standList=[...r.values()],this.ground.tiles(e);const a=[];for(const o of e.s.buildings)if(o.owner===ae&&we[o.type].crop)for(const l of e.fieldsOf(o.id))a.push({x:l%e.s.w,y:Math.floor(l/e.s.w),size:1});this.ground.lay({roads:n,plots:i,fields:a}),this.nature.sync(e),this.buildings.show(this.standList),this.seenVersion=e.version,this.seenFog=e.fogVersion,this.signsAt=0,this.shade=0}slow(){let e=!1;const n=[];for(const r of this.standList){const a=this.world.building(r.id);a&&(this.mood(r,a)&&(e=!0),a.work&&n.push(r))}e&&this.buildings.show(this.standList);const i=n.map(r=>r.id).join();i!==this.scaffoldKey&&(this.scaffoldKey=i,this.buildings.scaffolds(n))}turnAll(e){var i;let n=!1;for(const r of this.standList){const a=((i=this.world.building(r.id))==null?void 0:i.facing)??0;let o=((a-r.turn)%4+4)%4;if(o>2&&(o-=4),Math.abs(o)<.002){o?(r.turn=a,n=!0):r.turn!==a&&(r.turn=a);continue}r.turn+=o*(1-Math.exp(-e*8)),n=!0}n&&(this.buildings.show(this.standList),this.scaffoldKey&&(this.scaffoldKey="?"))}turnable(e,n){return $g(this.world.s.themeId,e,n?Ra(n):e==="house"?0:e==="landmark"?5:1)}facing(e,n,i,r){const a=this.world,o=we[e].w,l=w4.has(e),c=[0,0,0,0];for(let f=0;f<o;f++)[[n+f,i+o],[n+o,i+f],[n+f,i-1],[n-1,i+f]].forEach(([u,d],m)=>{var x;(l?a.isSea(u,d):((x=a.buildingAt(u,d))==null?void 0:x.type)==="road"&&a.buildingAt(u,d)!==r)&&c[m]++});const h=Math.max(...c);return h?[0,1,3,2].find(f=>c[f]===h):0}height(e,n){return Math.max(0,this.land.at(e,n))}per(e=this.eye){return 2*rr*e.dist/window.innerHeight}zoom(e=this.eye){return Math.SQRT2/this.per(e)}distFor(e){return Math.SQRT2/Be(e,S4,M4)*window.innerHeight/(2*rr)}flatAt(e,n,i){const r=this.per(i),a=(e-window.innerWidth/2)*r,o=(n-window.innerHeight/2)*r/Math.sin(hs),l=Math.cos(i.yaw),c=Math.sin(i.yaw);return{x:i.x+a*l+o*c,y:i.y-a*c+o*l}}posAt(e,n){const i=new B(e/window.innerWidth*2-1,1-n/window.innerHeight*2,.5).unproject(this.camera),r=this.camera.position,a=i.sub(r);let o=.3,l=0,c=0;for(let h=0;h<6;h++){const f=(o-r.y)/a.y;l=r.x+a.x*f,c=r.z+a.z*f,o=pe(o,this.height(l,c),.8)}return{x:l,y:c}}project(e,n,i){const r=new B(e,n,i).project(this.camera);return{x:(r.x+1)/2*window.innerWidth,y:(1-r.y)/2*window.innerHeight}}screenAt(e,n){return this.project(e,this.height(e,n),n)}view(){const e=window.innerWidth,n=window.innerHeight;return[[0,0],[e,0],[e,n],[0,n]].map(([i,r])=>this.flatAt(i,r,this.eye))}middle(){return{x:this.goal.x,y:this.goal.y}}focus(e,n){this.goal.x=e+1,this.goal.y=n+1,this.keepOn(),Math.hypot(this.goal.x-this.eye.x,this.goal.y-this.eye.y)>this.eye.dist&&(this.eye.x=this.goal.x,this.eye.y=this.goal.y)}keepOn(){const{w:e,h:n}=this.world.s;this.goal.x=Be(this.goal.x,0,e),this.goal.y=Be(this.goal.y,0,n)}fit(){const e=this.world.s.buildings.find(n=>n.type==="depot"&&n.owner===ae);this.goal.dist=this.distFor(Be(window.innerWidth/7,51,90)),this.goal.yaw=ar,this.spin=0,this.focus(e?e.x:this.world.s.w/2,e?e.y:this.world.s.h/2),Object.assign(this.eye,this.goal)}turnMap(e){this.goal.yaw=Math.round((this.goal.yaw-ar)/ds)*ds+ar+e*ds}zoomBy(e,n,i){const r=this.flatAt(n,i,this.goal);this.goal.dist=this.distFor(this.zoom(this.goal)*e);const a=this.flatAt(n,i,this.goal);this.goal.x+=r.x-a.x,this.goal.y+=r.y-a.y,this.keepOn(),this.reach&&(this.reach.set=-1)}followReach(){var d,m;const e=this.world,n=((d=this.sel)==null?void 0:d.kind)==="building"?e.building(this.sel.id):void 0,i=n&&n.owner===ae?e.def(n).serviceRadius??e.def(n).radius:void 0,r=!n&&this.cover?e.playerBuildings(this.currentIsland()).filter(x=>x.type==="house"):[],a=n&&i?n.id:this.cover?-1:0;if((((m=this.reach)==null?void 0:m.id)??0)===a)return;const o=this.reach,l=o&&o.set===this.goal.dist?o.back:this.goal.dist;if(this.reach=null,!a){o&&o.set===this.goal.dist&&(this.goal.dist=o.back);return}let c,h;if(n&&i)c=e.centre(n),h=i*2;else{if(!r.length){this.reach={id:a,back:l,set:l};return}const x=r.map(g=>g.x+1),p=r.map(g=>g.y+1);c={x:(Math.min(...x)+Math.max(...x))/2,y:(Math.min(...p)+Math.max(...p))/2},h=Math.hypot(Math.max(...x)-Math.min(...x),Math.max(...p)-Math.min(...p))+3}const f=Math.max(h/(window.innerWidth-24),h*Math.sin(hs)/Math.max(200,window.innerHeight-230)),u=Math.max(l,this.distFor(Math.SQRT2/f));(u>this.goal.dist+.01||Math.hypot(c.x-this.goal.x,c.y-this.goal.y)>this.per()*Math.min(window.innerWidth,window.innerHeight)*.35)&&(this.goal.x=c.x,this.goal.y=c.y),this.goal.dist=u,this.reach={id:a,back:l,set:u}}aim(){const e=this.eye,n=this.camera,i=e.dist*rr/Hl,r=Math.cos(hs)*i,a=.3;n.position.set(e.x+Math.sin(e.yaw)*r,a+Math.sin(hs)*i,e.y+Math.cos(e.yaw)*r),n.near=Math.max(1,i-e.dist*1.4-12),n.far=i+e.dist*1.4+12,n.lookAt(e.x,a,e.y),n.updateProjectionMatrix(),n.updateMatrixWorld();const o=rr*e.dist,l=Math.hypot(o*n.aspect,o/Math.sin(hs));this.sky.aim(e.x,e.y,Be(Math.ceil(l*1.05+2),8,90))}size(){this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.camera.fov=Math.atan(Hl)*360/Math.PI,this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()}bind(){const e=this.canvas,n=a=>({x:a.clientX,y:a.clientY}),i=()=>{const[a,o]=[...this.fingers.values()];return{d:Math.max(24,Math.hypot(a.x-o.x,a.y-o.y)),a:Math.atan2(o.y-a.y,o.x-a.x),x:(a.x+o.x)/2,y:(a.y+o.y)/2}};e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("pointerdown",a=>{var o;if(e.setPointerCapture(a.pointerId),this.touch=a.pointerType!=="mouse",a.button===2){this.right={x:a.clientX,moved:!1};return}this.fingers.set(a.pointerId,n(a)),this.fingers.size===1?this.down={at:n(a),dragging:!1,ghost:((o=this.pend)==null?void 0:o.kind)==="building"&&this.insidePending(this.posAt(a.clientX,a.clientY))}:(this.down=null,this.roadDrag=null,this.fingers.size===2&&(this.two={...i(),turned:0}))}),e.addEventListener("pointermove",a=>{const o=n(a);if(this.hoverAt=o,this.hover=this.posAt(o.x,o.y),this.right){const h=o.x-this.right.x;(this.right.moved||Math.abs(h)>Vl)&&(this.right.moved=!0,this.right.x=o.x,this.goal.yaw-=h*.007);return}const l=this.fingers.get(a.pointerId);if(!l)return;if(this.fingers.set(a.pointerId,o),this.two&&this.fingers.size>=2){this.pinch(i());return}const c=this.down;if(c){if(!c.dragging&&Math.hypot(o.x-c.at.x,o.y-c.at.y)>Vl&&(c.dragging=!0,this.isRoadMode())){this.pend=null;const h=this.posAt(c.at.x,c.at.y),f={x:Math.floor(h.x),y:Math.floor(h.y)};this.roadDrag={from:f,to:f}}c.dragging&&(c.ghost?this.slidePlan(this.hover):this.roadDrag?this.roadDrag.to={x:Math.floor(this.hover.x),y:Math.floor(this.hover.y)}:this.slide(l,o))}});const r=(a,o)=>{if(this.right&&a.button===2){!this.right.moved&&!o&&this.cancelOrExit(),this.right=null;return}if(!this.fingers.delete(a.pointerId))return;if(this.two){this.two=null;const[c]=this.fingers.values();this.down=c&&this.fingers.size===1?{at:c,dragging:!0,ghost:!1}:null;return}const l=this.down;if(this.down=null,this.roadDrag){const{from:c,to:h}=this.roadDrag;if(this.roadDrag=null,o)return;this.touch?(this.pend={kind:"road",from:c,to:h},this.hud.refresh()):this.buildRoad(c,h)}else l&&!l.dragging&&!o&&this.tap(this.posAt(a.clientX,a.clientY),this.buildingAt(a.clientX,a.clientY))};e.addEventListener("pointerup",a=>r(a,!1)),e.addEventListener("pointercancel",a=>r(a,!0)),e.addEventListener("pointerleave",()=>{this.hover=this.hoverAt=null}),e.addEventListener("wheel",a=>{a.preventDefault(),this.zoomBy(Math.exp(-a.deltaY*.0011),a.clientX,a.clientY)},{passive:!1}),window.addEventListener("keydown",a=>{if(!(a.target instanceof HTMLInputElement))switch(a.key){case" ":a.preventDefault(),this.setSpeed(this.speedV===0?1:0);break;case"Escape":this.cancelOrExit();break;case"Enter":this.confirmPending();break;case"r":case"R":this.turn();break;case"q":case"Q":this.turnMap(-1);break;case"e":case"E":this.turnMap(1);break}})}slide(e,n){const i=this.flatAt(e.x,e.y,this.eye),r=this.flatAt(n.x,n.y,this.eye),a=i.x-r.x,o=i.y-r.y;this.goal.x=this.eye.x+a,this.goal.y=this.eye.y+o,this.keepOn(),this.eye.x=this.goal.x,this.eye.y=this.goal.y}pinch(e){const n=this.two,i=this.goal;let r=e.a-n.a;r>Math.PI&&(r-=Math.PI*2),r<-Math.PI&&(r+=Math.PI*2);const a=n.turned,o=h=>Math.sign(h)*Math.max(0,Math.abs(h)-.12);n.turned+=r;const l=this.flatAt(n.x,n.y,i);Math.abs(e.d/n.d-1)>.001&&this.reach&&(this.reach.set=-1),i.dist=this.distFor(this.zoom(i)*e.d/n.d),i.yaw+=o(n.turned)-o(a);const c=this.flatAt(e.x,e.y,i);i.x+=l.x-c.x,i.y+=l.y-c.y,this.keepOn(),this.eye.x=i.x,this.eye.y=i.y,this.eye.dist=i.dist,this.eye.yaw=i.yaw,this.spin=0,Object.assign(n,e)}buildingAt(e,n){if(this.isRoadMode())return;const i=this.signs.under(e,n,(r,a,o)=>this.project(r,a,o))??this.buildings.under(e/window.innerWidth*2-1,1-n/window.innerHeight*2,this.camera);return i===null?void 0:this.world.building(i)}buildingPic(e){const n=e==="road"?null:$o(this.world.s.themeId,e,e==="house"?0:1);return n?kc(n):null}turn(){var r;super.turn();const e=!this.pend&&((r=this.sel)==null?void 0:r.kind)==="building"?this.world.building(this.sel.id):void 0;if(!e||window.innerWidth>700)return;const n=this.world.centre(e),i=this.flatAt(window.innerWidth/2,window.innerHeight*.25,this.goal);this.goal.x+=n.x-i.x,this.goal.y+=n.y-i.y,this.keepOn()}can3d(){return!0}is3d(){return!0}set3d(e){this.save(),oh(e)}snap(e,n){return this.renderer.render(this.scene,this.camera),Promise.resolve(Bh(this.canvas,e,n))}frame(e){const n=this.before?Math.min(250,e-this.before):16,i=Math.min(.1,n/1e3);this.before=e,Pt.time.value=(Pt.time.value+i)%3600,this.acc+n*this.speedV>=100&&this.remember();const r=this.run(n),a=this.world;(a.version!==this.seenVersion||a.fogVersion!==this.seenFog)&&this.sync(),e-this.slowAt>200&&(this.slowAt=e,this.slow()),this.turnAll(i);const o=this.eye,l=this.goal,c=1-Math.exp(-i*9);this.followReach(),o.x=pe(o.x,l.x,c),o.y=pe(o.y,l.y,c),o.dist=Math.exp(pe(Math.log(o.dist),Math.log(l.dist),c));for(let d=4,m=i/d;d--;)this.spin+=((l.yaw-o.yaw)*64-16*this.spin)*m,o.yaw+=this.spin*m;this.aim();const h=this.modeV.kind!=="select"||!!this.pend&&this.pend.kind!=="settle"||!!this.cover,f=this.isRoadMode(),u=Math.min(1,i*5);this.clear+=((h?.75:this.reach?.35:0)-this.clear)*u,this.sky.set(this.hour(),this.clear),Pt.trees.value+=((f?.3:h||this.reach?.45:1)-Pt.trees.value)*u,this.ground.grid.value+=((this.modeV.kind==="build"||this.modeV.kind==="move"?1:0)-this.ground.grid.value)*u,this.buildings.group.visible=!f,this.buildings.distance(o.dist),this.nature.distance(o.dist),this.play+=r,this.folk.update(a,r),this.workers.update(a,r),this.show.begin(o.yaw,this.per()),this.under.begin(),this.over.begin(),this.drawMovers(i,f),this.drawMarks(e),this.show.end(),this.names.update(a,e/1e3,i,this.zoom()/64,o.yaw),e-this.signsAt>500&&(this.signsAt=e,this.makeSigns()),this.showSignsNow(e,f),this.hud.pointHand(e),this.shade++,this.renderer.shadowMap.needsUpdate=this.shade%2===1,this.renderer.render(this.scene,this.camera),++this.drawn===3?lh():this.drawn===40&&ch(),this.keepPace(e)}keepPace(e){this.frames++,!(e-this.framesFrom<1e3)&&(this.rate=Math.round(this.frames*1e3/(e-this.framesFrom)),this.framesFrom&&this.rate<40&&this.rate>3&&this.sharp>1&&this.drawn>240&&!this.fixed&&e-this.framesFrom<1500&&(this.sharp=Math.max(1,this.sharp-.25),this.renderer.setPixelRatio(this.sharp),this.size()),this.frames=0,this.framesFrom=e)}remember(){for(const e of this.world.s.carts)this.was.set(e.id,[e.state,e.pos]);for(const e of this.world.s.ships)this.shipWas.set(e.id,{x:e.x,y:e.y})}ownerColor(e){var i;const n=this.theme.colors;return e===ae?((i=hh[So(this.world).flag])==null?void 0:i.flag)||n.player:e===dh?n.raider:e===m0?n.merchant:n.rivals[(e-1)%n.rivals.length]}drawMovers(e,n){var g;const i=this.movers.begin(),r=this.world,a=r.s.w,o=this.eye.yaw,l=Be(this.acc/100,0,1),c=this.eye.dist*1.1+4,h=(_,E)=>Math.abs(_-this.eye.x)>c||Math.abs(E-this.eye.y)>c,f=this.show,u=Pt.time.value,d=(_,E,y,A,w,v,b,L,T=0)=>{const C=Qn(A,w,o);return i.add(`person${_}_${(C.back?2:0)+v}`,E,this.height(E,y)+b*.014,y,{flip:C.left,scale:vr,fade:L,angle:T*Math.PI/180}),C};if(this.badges=[],this.eye.dist<90){for(const _ of this.folk.people())if(!h(_.x,_.y)&&(d(_.look,_.x,_.y,_.dx,_.dy,_.step,_.lift,_.alpha),_.badge&&this.photoHour===null)){const E=_.badge,y=x0(E),A="good"in y?this.theme.goods[y.good].icon:y.icon;this.badges.push({id:-1,key:`sign:${E}:1`,x:_.x,y:_.y,h:this.height(_.x,_.y)+.44,size:.2,dx:0,dy:0,alpha:_.alpha,paint:w=>M0(w,E,A,"good"in y?this.goodArt(y.good):null)})}for(const _ of this.workers.people()){if(_.boat!==void 0){const y=Qn(Math.cos(_.boat),Math.sin(_.boat),o);h(_.x,_.y)||i.add(`scout${y.back?1:0}`,_.x,.01+_.lift*.01,_.y,{flip:y.left,scale:.6});continue}if(_.soldier){const y=Qn(_.dx,_.dy,o),A=this.height(_.x,_.y);if(!h(_.x,_.y))for(const w of[`soldier_${_.soldier}`,`soldier_${_.soldier}_flag`])i.add(w,_.x,A,_.y,{flip:y.left,scale:.72,near:w.endsWith("_flag")?.2:0,tint:w.endsWith("_flag")?this.ownerColor(ae):void 0});continue}if(h(_.x,_.y))continue;const E=d(_.look,_.x,_.y,_.dx,_.dy,_.step,_.lift,_.alpha,_.lean*(_.left?-1:1)*(Qn(_.dx,_.dy,o).left?-1:1));_.tool&&this.eye.dist<45&&f.tool(_.tool.kind,_.x,this.height(_.x,_.y),_.y,E.left,_.tool.angle,_.tool.held,_.lift,E.back)}}for(const _ of r.s.carts){if(_.state==="idle"||!_.path.length)continue;const E=this.was.get(_.id),y=E&&E[0]===_.state&&Math.abs(E[1]-_.pos)<1.5?pe(E[1],_.pos,l):_.pos,A=Math.min(_.path.length-1,Math.floor(y)),w=Math.min(_.path.length-1,A+1),v=w>A?A:Math.max(0,A-1),b=vt=>({x:vt%a+.5,y:Math.floor(vt/a)+.5}),L=b(_.path[A]),T=b(_.path[w]),C=b(_.path[v]),D=w+1<_.path.length?b(_.path[w+1]):null,I=(w>A?T.x-C.x:L.x-C.x)||0,O=(w>A?T.y-C.y:L.y-C.y)||(I?0:1),V=D?D.x-T.x:I,Y=D?D.y-T.y:O,G=y-A,J=ui(G,.5,1),X=pe(L.x,T.x,G)+pe(-O,-Y,J)*.18,j=pe(L.y,T.y,G)+pe(I,V,J)*.18;if(h(X,j))continue;const ft=Qn(pe(I,V,J),pe(O,Y,J),o);i.add(`cart${ft.back?1:0}_${_.load>0&&_.good?b4[_.good]:0}`,X,this.height(X,j),j,{flip:ft.left,scale:.86})}for(const _ of r.s.ships){if(_.owner!==ae&&!r.isSeen(Math.round(_.x),Math.round(_.y)))continue;const E=this.shipAt(_,l);if(_.path.length){const C=_.path[0]%a-_.x,D=Math.floor(_.path[0]/a)-_.y;Math.hypot(C,D)>.05&&this.headings.set(_.id,{x:C,y:D})}if(h(E.x,E.y))continue;const y=this.headings.get(_.id)??{x:1,y:0},A=Qn(y.x,y.y,o),w=`${E4[_.type]}${A.back?1:0}`,v=`${w}_row${Math.floor(Pt.time.value*8+_.id*1.7)%6}`,b={flip:A.left,scale:.95+.08*((_.level??1)-1)},L=.02+Math.sin(Pt.time.value*2+_.id)*.012;i.add(_.path.length&&i.has(v)?v:w,E.x,L,E.y,b),i.add(`${w}_flag`,E.x,L,E.y,{...b,near:.9,tint:this.ownerColor(_.owner)});const T=uh[_.type].hp;_.hp<T&&_.owner!==m0&&f.bar(E.x,E.y,62,28,_.hp/T,_.hp/T<.35?15684432:6732650)}const m=this.eye.dist<70,x={world:r,t:u,play:this.play,dt:e,yaw:o,off:h,flat:n,height:(_,E)=>this.height(_,E),owner:_=>this.ownerColor(_),heading:_=>this.headings.get(_)??{x:1,y:0}};if(f.draw(x,i,this.folk,this.workers),f.sights(x,i,this.under),!n)for(const _ of this.standList)(((g=r.building(_.id))==null?void 0:g.fire)??0)>0&&!h(_.x,_.y)&&f.fire(_,this.buildings.roof(_),u,!m);r.s.storm&&f.storm(r.s.storm,u,this.under,h,Be(this.clear+(this.photoHour===null?0:.3),0,1),!m),this.wild.update(r,e,this.eye,c,f.air,this.eye.dist>110),i.end();const p=this.goods.begin();if(this.eye.dist<60&&this.buildings.group.visible)for(const _ of this.standList){const E=r.building(_.id),y=we[_.type].produces;if(!E||!y||E.buffer<1||E.owner!==ae||h(_.x,_.y))continue;const A=_.size/2,w=Math.cos(_.turn*ds),v=Math.sin(_.turn*ds);for(let b=0;b<Math.min(6,Math.floor(E.buffer));b++){const L=(-.55+b*.22)*A,T=.95*A;p.add(y,_.x+A+L*w+T*v,_.height+.02,_.y+A-L*v+T*w,{scale:.85})}}p.end()}shipAt(e,n){const i=this.shipWas.get(e.id);return i&&Math.hypot(i.x-e.x,i.y-e.y)<2?{x:pe(i.x,e.x,n)+.5,y:pe(i.y,e.y,n)+.5}:{x:e.x+.5,y:e.y+.5}}drawMarks(e){var y,A,w,v,b,L;const n=this.world,i=this.under,r=this.over,a=this.per(),o=Math.sin(e/180),l=n.s.w,c=(T,C,D,I,O,V)=>{i.disc(T,C,D,16777215,.15);for(const G of I)i.square(G%l,Math.floor(G/l),1,1,.08,13959002,.4);const Y=parseInt(S0(O).slice(1),16);for(const[G,J,X]of[[7,0,.3],[4.5,16777215,1],[2,Y,1]])r.ring(T,C,D,G*a*1.3,J,X,96);for(const G of V)r.square(G.x,G.y,2,2,.04,6942842,.3),r.frame(G.x,G.y,2,2,.02,.06,6942842,1)};for(const T of this.standList){const C=n.building(T.id);C&&C.owner>ae&&i.frame(T.x,T.y,T.size,T.size,.02,.07,this.ownerColor(C.owner),.9)}if(this.isRoadMode())for(const T of n.s.buildings)T.type==="road"&&n.isSeen(T.x,T.y)&&i.square(T.x,T.y,1,1,.04,16777215,.3);if(this.isRoadMode())for(const T of this.standList){const C=n.building(T.id);if(!C)continue;const D=C.owner===ae?parseInt(S0(T.type).slice(1),16):this.ownerColor(C.owner);i.square(T.x,T.y,T.size,T.size,.05,D,.35),i.frame(T.x,T.y,T.size,T.size,.05,.05,16777215,.95)}const h=((y=this.sel)==null?void 0:y.kind)==="building"?n.building(this.sel.id):void 0;if(h){const T=we[h.type],C=n.def(h).serviceRadius??n.def(h).radius;if(i.frame(h.x,h.y,T.w,T.h,-.06,.09,16777215,1),T.kind==="producer"&&h.owner===ae&&!h.work){const D=h.buffer/(T.maxBuffer??6);this.show.bar(h.x+T.w/2,h.y+T.h/2,-T.w*16-4,32,D,D>=1?16740419:16777215)}if(C&&h.owner===ae){const D=n.centre(h);c(D.x,D.y,C,n.fieldsOf(h.id),h.type,n.homesInReach(h.type,h.x,h.y,h.level))}}if(this.cover&&!h){const T=this.cover;if(T!=="all")for(const C of n.s.buildings){const D=n.def(C);if(C.owner!==ae||!D.serviceRadius||!(T==="market"?D.kind==="storage":C.type===T))continue;const I=n.centre(C);i.disc(I.x,I.y,D.serviceRadius,16777215,.09),r.ring(I.x,I.y,D.serviceRadius,5*a,0,.3,96),r.ring(I.x,I.y,D.serviceRadius,2.5*a,16777215,.95,96)}for(const[C,D]of this.cover3){const I=n.building(C);I&&(r.square(I.x,I.y,2,2,.05,y0[D],.42),r.frame(I.x,I.y,2,2,.02,.07,y0[D],1))}}const f=((A=this.sel)==null?void 0:A.kind)==="ship"?n.ship(this.sel.id):void 0,u=Be(this.acc/100,0,1);for(const T of n.s.ships)if(T===f||T.owner!==ae&&n.isSeen(Math.round(T.x),Math.round(T.y))){const C=this.shipAt(T,u);i.ring(C.x,C.y,.95,.07,T===f?16777215:this.ownerColor(T.owner),.9,40)}if(f!=null&&f.path.length){let T=this.shipAt(f,u);for(const C of f.path){const D={x:C%l+.5,y:Math.floor(C/l)+.5};i.line(T.x,T.y,D.x,D.y,.06,16777215,.6),T=D}i.ring(T.x,T.y,.4*(1+.15*o),.08,16777215,.95,32)}const d=(f==null?void 0:f.settle)??(((w=this.pend)==null?void 0:w.kind)==="settle"?{x:Math.floor(this.pend.x),y:Math.floor(this.pend.y)}:null);d&&(r.square(d.x,d.y,2,2,0,16766287,.35+.12*o),r.frame(d.x,d.y,2,2,0,.08,16777215,.95),this.show.flag(d.x+1,d.y+1,this.ownerColor(ae)));const m=this.roadDrag??(((v=this.pend)==null?void 0:v.kind)==="road"?this.pend:null);if(m){const T=n.roadRoute(m.from,m.to);if(T)for(const C of T.tiles){const D=((b=n.buildingAt(C.x,C.y))==null?void 0:b.type)==="road";r.square(C.x,C.y,1,1,.1,D?16777215:6732650,D?.3:.75)}else r.square(m.to.x,m.to.y,1,1,0,15684432,.6);r.ring(m.from.x+.5,m.from.y+.5,.3,.07,16777215,.95,24)}const x=this.modeV,p=x.kind==="move"?n.building(x.id):void 0,g=((L=this.pend)==null?void 0:L.kind)==="building"?this.pend:null;x.kind==="move"&&!p&&this.setMode({kind:"select"});let _=null;const E=(T,C,D,I)=>{const O=p?n.def(p):we[T],V=(p?n.canMove(p.id,C,D):n.canPlace(T,C,D)).ok,Y=O.serviceRadius??O.radius;if(r.square(C,D,O.w,O.h,0,V?6732650:15684432,g?.34+.1*o:.36),r.frame(C,D,O.w,O.h,0,.06,16777215,.9),this.turnable(T,p)){const J=(I%4+4)%4,X=J===0?[C,D+O.h,C+O.w,D+O.h]:J===1?[C+O.w,D,C+O.w,D+O.h]:J===2?[C,D,C+O.w,D]:[C,D,C,D+O.h];r.line(X[0],X[1],X[2],X[3],.16,16769658,1)}if(Y&&c(C+O.w/2,D+O.h/2,Y,n.freeResourceTiles(T,C,D,p),T,n.homesInReach(T,C,D,p==null?void 0:p.level)),T==="road")return;const G={x:C,y:D,size:O.w};_={id:0,type:T,variant:T==="house"?(p==null?void 0:p.tier)??0:T==="landmark"?(p==null?void 0:p.stage)??5:(p==null?void 0:p.level)??1,...G,height:n.inBounds(C,D)?this.land.level(G):.3,turn:I,part:1,fade:.8,tint:V?16777215:16752020,cloth:this.ownerColor(ae)}};if(p){const T=we[p.type];r.frame(p.x,p.y,T.w,T.h,0,.07,16777215,.9)}if(g)E(g.type,g.x,g.y,g.turn);else if(this.hover&&!this.touch&&!m&&(p||x.kind==="build")){const T=p?p.type:x.type,C=n.anchorFor(T,this.hover.x,this.hover.y);E(T,C.x,C.y,p?p.facing??0:T==="road"?0:this.turned??this.facing(T,C.x,C.y))}else if(x.kind==="demolish"&&this.hoverAt&&!this.touch){const T=this.buildingAt(this.hoverAt.x,this.hoverAt.y)??(this.hover?n.buildingAt(Math.floor(this.hover.x),Math.floor(this.hover.y)):void 0);if(T&&T.owner===ae){const C=we[T.type];r.square(T.x,T.y,C.w,C.h,0,15684432,.5)}}this.buildings.preview(_),i.end(),r.end()}nameAt(e){return this.names.at(e)}stale(){this.signsAt=0}goodArt(e){if(!w0(this.world.s.themeId,e))return null;const n=p0.indexOf(e),i=document.createElement("canvas");return i.width=i.height=96,i.getContext("2d").drawImage(this.goodsCanvas,n%4*96,Math.floor(n/4)*96,96,96,0,0,96,96),i}makeSigns(){const e=this.world,n=this.theme,i=[];if(this.cover3.clear(),this.photoHour!==null){this.signList=[];return}if(this.cover)for(const o of e.playerBuildings())o.type==="house"&&this.cover3.set(o.id,kh(e,o,this.cover));for(const o of this.standList){const l=e.building(o.id);if(!l||l.owner!==ae)continue;const c=we[l.type],h={id:l.id,x:o.x+o.size/2,y:o.y+o.size/2,h:o.height+this.buildings.roof(o),dx:0,dy:0,size:1,alpha:1},f=this.showSigns&&l.type!=="house"&&c.kind!=="decor";if(f){const m=x0(l.type),x="good"in m?n.goods[m.good].icon:m.icon,p=l.level;i.push({...h,key:`sign:${l.type}:${p}`,alpha:l.enabled?1:.6,paint:g=>{M0(g,l.type,x,"good"in m?this.goodArt(m.good):null);for(let _=1;_<p;_++)g.fillStyle="#3a2a1c",g.beginPath(),g.arc(52-(_-1)*13,12,6.5,0,7),g.fill(),g.fillStyle="#ffd54f",g.beginPath(),g.arc(52-(_-1)*13,12,4.6,0,7),g.fill()}})}const u=l.fire>0?{icon:"🔥",urgent:!0}:zh(e,n,l,this.cover,this.cover3.get(l.id));if(u){const m="good"in u?u.good:void 0;i.push({...h,key:`icon:${m??u.icon}:${u.urgent}`,dx:f?1:0,dy:u.urgent?2:1,paint:x=>Gh(x,u.icon,u.urgent,m?this.goodArt(m):null)})}const d=l.work?1-l.work.left/l.work.total:l.type==="shipyard"&&l.job?l.progress:null;if(d!==null){const m=Math.round(Be(d,0,1)*12);i.push({...h,h:o.height,key:`bar:${m}:${l.work?1:0}`,dy:0,paint:x=>{x.fillStyle="rgba(0,0,0,0.55)",x.fillRect(6,58,52,12),x.fillStyle=l.work?"#ffca28":"#80deea",x.fillRect(8,60,48*m/12,8)}})}}const r=Math.sin(this.eye.yaw),a=Math.cos(this.eye.yaw);this.signList=i.sort((o,l)=>o.x*r+o.y*a-(l.x*r+l.y*a))}showSignsNow(e,n){if(n||this.photoHour!==null){this.signs.show([],1,1);return}const i=this.zoom()/64,r=Be(.42/i,.3,.8)*i,a=Math.max(.5*i,.42),o=this.eye.dist*1.1+4,l=this.eye.dist<45?this.badges.map(c=>({...c,size:c.size*i*1.1})):[];for(const c of this.signList){if(Math.abs(c.x-this.eye.x)>o||Math.abs(c.y-this.eye.y)>o)continue;const h=c.key[0];if(h==="s")l.push({...c,size:r});else if(h==="b")l.push({...c,size:Math.max(.5,Math.min(1,i)),dy:-14*i});else{const f=Math.sin(e/400+c.id)*2;l.push(c.dx?{...c,size:r*.8,dx:30*r,dy:34*r+f*.6}:{...c,size:a*(c.dy>1?1:.7),dy:f})}}this.signs.show(l,window.innerWidth,window.innerHeight)}}async function P4(s){await new T4(s).open3d()}export{T4 as Game3D,P4 as start};
