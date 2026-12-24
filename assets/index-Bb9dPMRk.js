(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e,t,n,r,i,a,o,s,c,l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,ee=1022,M=1023,te=1026,ne=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,le=33777,ue=33778,de=33779,fe=35840,pe=35841,me=35842,he=35843,ge=36196,_e=37492,ve=37496,ye=37488,be=37489,xe=37490,Se=37491,Ce=37808,we=37809,Te=37810,Ee=37811,et=37812,tt=37813,nt=37814,rt=37815,it=37816,at=37817,ot=37818,st=37819,ct=37820,lt=37821,N=36492,ut=36494,dt=36495,ft=36283,P=36284,pt=36285,mt=36286,ht=2300,gt=2301,_t=2302,vt=2303,yt=2400,bt=2401,xt=2402,St=3200,Ct=`srgb`,wt=`srgb-linear`,Tt=`linear`,Et=`srgb`,en=7680,tn=35044,nn=2e3;function rn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function an(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function on(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sn(){let e=on(`canvas`);return e.style.display=`block`,e}var cn={};function ln(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function un(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dn(...e){let t=e.join(` `);t in cn||(cn[t]=!0,F(...e))}function fn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gn=Math.PI/180,_n=180/Math.PI;function vn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hn[e&255]+hn[e>>8&255]+hn[e>>16&255]+hn[e>>24&255]+`-`+hn[t&255]+hn[t>>8&255]+`-`+hn[t>>16&15|64]+hn[t>>24&255]+`-`+hn[n&63|128]+hn[n>>8&255]+`-`+hn[n>>16&255]+hn[n>>24&255]+hn[r&255]+hn[r>>8&255]+hn[r>>16&255]+hn[r>>24&255]).toLowerCase()}function yn(e,t,n){return Math.max(t,Math.min(n,e))}function bn(e,t){return(e%t+t)%t}function xn(e,t,n){return(1-n)*e+n*t}function Sn(e){return 2**Math.floor(Math.log2(e))}function Cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function wn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Tn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}o=Symbol.iterator;var L=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yn(this.x,e.x,t.x),this.y=yn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yn(this.x,e,t),this.y=yn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=L,e.prototype.isVector2=!0;var En=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var R=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yn(this.x,e.x,t.x),this.y=yn(this.y,e.y,t.y),this.z=yn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yn(this.x,e,t),this.y=yn(this.y,e,t),this.z=yn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return er.copy(this).projectOnVector(e),this.sub(er)}reflect(e){return this.sub(er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=R,t.prototype.isVector3=!0;var er=new R,tr=new En,nr=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(rr.makeScale(e,t)),this}rotate(e){return dn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(rr.makeRotation(-e)),this}translate(e,t){return dn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=nr,n.prototype.isMatrix3=!0;var rr=new nr,ir=new nr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ar=new nr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),or=function(){let e={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wt]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:r,transfer:Et,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),e}();function sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lr,ur=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=on(`canvas`)),lr.width=e.width,lr.height=e.height;let t=lr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=on(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sr(t[e]/255)*255):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dr=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pr(r[t].image)):e.push(pr(r[t]))}else e=pr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ur.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}var mr=0,hr=new R,gr=class e extends mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=M,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=vn(),this.name=``,this.source=new fr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null,gr.DEFAULT_MAPPING=300,gr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var _r=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yn(this.x,e.x,t.x),this.y=yn(this.y,e.y,t.y),this.z=yn(this.z,e.z,t.z),this.w=yn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yn(this.x,e,t),this.y=yn(this.y,e,t),this.z=yn(this.z,e,t),this.w=yn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=_r,r.prototype.isVector4=!0;var vr=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _r(0,0,e,t),this.scissorTest=!1,this.viewport=new _r(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=class extends vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xr=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Sr=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Cr.setFromMatrixColumn(e,0).length(),i=1/Cr.setFromMatrixColumn(e,1).length(),a=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tr,e,Er)}lookAt(e,t,n){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ei.crossVectors(n,ni),ei.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ei.crossVectors(n,ni)),ei.normalize(),ti.crossVectors(ni,ei),r[0]=ei.x,r[4]=ti.x,r[8]=ni.x,r[1]=ei.y,r[5]=ti.y,r[9]=ni.y,r[2]=ei.z,r[6]=ti.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Cr.set(r[0],r[1],r[2]).length(),o=Cr.set(r[4],r[5],r[6]).length(),s=Cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wr.copy(this);let c=1/a,l=1/o,u=1/s;return wr.elements[0]*=c,wr.elements[1]*=c,wr.elements[2]*=c,wr.elements[4]*=l,wr.elements[5]*=l,wr.elements[6]*=l,wr.elements[8]*=u,wr.elements[9]*=u,wr.elements[10]*=u,t.setFromRotationMatrix(wr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=nn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=nn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=Sr,i.prototype.isMatrix4=!0;var Cr=new R,wr=new Sr,Tr=new R(0,0,0),Er=new R(1,1,1),ei=new R,ti=new R,ni=new R,ri=new Sr,ii=new En,ai=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ri.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ri,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ii.setFromEuler(this),this.setFromQuaternion(ii,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER=`XYZ`;var oi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},si=0,ci=new R,li=new En,ui=new Sr,di=new R,fi=new R,pi=new R,mi=new En,hi=new R(1,0,0),gi=new R(0,1,0),_i=new R(0,0,1),vi={type:`added`},yi={type:`removed`},bi={type:`childadded`,child:null},xi={type:`childremoved`,child:null},Si=!0,Ci=!0,wi=class e extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=vn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new ai,r=new En,i=new R(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Sr},normalMatrix:{value:new nr}}),this.matrix=new Sr,this.matrixWorld=new Sr,this.matrixAutoUpdate=Si,this.matrixWorldAutoUpdate=Ci,this.matrixWorldNeedsUpdate=!1,this.layers=new oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(hi,e)}rotateY(e){return this.rotateOnAxis(gi,e)}rotateZ(e){return this.rotateOnAxis(_i,e)}translateOnAxis(e,t){return ci.copy(e).applyQuaternion(this.quaternion),this.position.add(ci.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hi,e)}translateY(e){return this.translateOnAxis(gi,e)}translateZ(e){return this.translateOnAxis(_i,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?di.copy(e):di.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(fi,di,this.up):ui.lookAt(di,fi,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),li.setFromRotationMatrix(ui),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(I(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yi),xi.child=e,this.dispatchEvent(xi),xi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fi,e,pi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fi,mi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ci=e}};wi.DEFAULT_UP=new R(0,1,0);var z=class extends wi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ti={type:`move`},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new z;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ta={h:0,s:0,l:0},na={h:0,s:0,l:0};function ra(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ia=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,or.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=or.workingColorSpace){return this.r=e,this.g=t,this.b=n,or.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=or.workingColorSpace){if(e=bn(e,1),t=yn(t,0,1),n=yn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ra(i,r,e+1/3),this.g=ra(i,r,e),this.b=ra(i,r,e-1/3)}return or.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=ea[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return or.workingToColorSpace(aa.copy(this),e),Math.round(yn(aa.r*255,0,255))*65536+Math.round(yn(aa.g*255,0,255))*256+Math.round(yn(aa.b*255,0,255))}getHexString(e=Ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=or.workingColorSpace){or.workingToColorSpace(aa.copy(this),t);let n=aa.r,r=aa.g,i=aa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=or.workingColorSpace){return or.workingToColorSpace(aa.copy(this),t),e.r=aa.r,e.g=aa.g,e.b=aa.b,e}getStyle(e=Ct){or.workingToColorSpace(aa.copy(this),e);let t=aa.r,n=aa.g,r=aa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+t,ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ta),e.getHSL(na),ta.s===0&&(ta.h=na.h),na.s===0&&(na.h=ta.h);let n=xn(ta.h,na.h,t),r=xn(ta.s,na.s,t),i=xn(ta.l,na.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},aa=new ia;ia.NAMES=ea;var oa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new ia(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sa=class extends wi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ca=new R,la=new R,ua=new R,da=new R,fa=new R,pa=new R,ma=new R,ha=new R,ga=new R,_a=new R,va=new _r,ya=new _r,ba=new _r,xa=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ca.subVectors(e,t),r.cross(ca);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ca.subVectors(r,t),la.subVectors(n,t),ua.subVectors(e,t);let a=ca.dot(ca),o=ca.dot(la),s=ca.dot(ua),c=la.dot(la),l=la.dot(ua),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,da)!==null&&da.x>=0&&da.y>=0&&da.x+da.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,da)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,da.x),s.addScaledVector(a,da.y),s.addScaledVector(o,da.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return va.setScalar(0),ya.setScalar(0),ba.setScalar(0),va.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(va,i.x),a.addScaledVector(ya,i.y),a.addScaledVector(ba,i.z),a}static isFrontFacing(e,t,n,r){return ca.subVectors(n,t),la.subVectors(e,t),ca.cross(la).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ca.subVectors(this.c,this.b),la.subVectors(this.a,this.b),ca.cross(la).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fa.subVectors(r,n),pa.subVectors(i,n),ha.subVectors(e,n);let s=fa.dot(ha),c=pa.dot(ha);if(s<=0&&c<=0)return t.copy(n);ga.subVectors(e,r);let l=fa.dot(ga),u=pa.dot(ga);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fa,a);_a.subVectors(e,i);let f=fa.dot(_a),p=pa.dot(_a);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ma.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ma,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sa=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wa):wa.fromBufferAttribute(r,t),wa.applyMatrix4(e.matrixWorld),this.expandByPoint(wa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,wa),wa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ao),oo.subVectors(this.max,ao),Ea.subVectors(e.a,ao),eo.subVectors(e.b,ao),to.subVectors(e.c,ao),!uo(lo,Ea,eo,to,oo)))return!1;no.subVectors(eo,Ea),ro.subVectors(to,eo),io.subVectors(Ea,to);let t=[0,-no.z,no.y,0,-ro.z,ro.y,0,-io.z,io.y,no.z,0,-no.x,ro.z,0,-ro.x,io.z,0,-io.x,-no.y,no.x,0,-ro.y,ro.x,0,-io.y,io.x,0];return uo(t,Ea,eo,to,oo)?(so.crossVectors(no,ro),t=[so.x,so.y,so.z],uo(t,Ea,eo,to,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ca=[new R,new R,new R,new R,new R,new R,new R,new R],wa=new R,Ta=new Sa,Ea=new R,eo=new R,to=new R,no=new R,ro=new R,io=new R,ao=new R,oo=new R,so=new R,co=new R,lo=[1,0,0,0,1,0,0,0,1];function uo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){co.fromArray(e,a);let o=i.x*Math.abs(co.x)+i.y*Math.abs(co.y)+i.z*Math.abs(co.z),s=t.dot(co),c=n.dot(co),l=r.dot(co);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fo=new R,po=new L,mo=0,ho=class extends mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tn,this.updateRanges=[],this.gpuType=w,this.version=0,this._normalizationScale=e===void 0?void 0:Cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix4(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyNormalMatrix(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.transformDirection(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.array):Math.round(e*t)}},go=class extends ho{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_o=class extends ho{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vo=class extends ho{constructor(e,t,n){super(new Float32Array(e),t,n)}},yo=new Sa,bo=new R,xo=new R,So=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(xo)),this.expandByPoint(bo.copy(e.center).sub(xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Co=0,wo=new Sr,To=new wi,Eo=new R,es=new Sa,ts=new Sa,ns=new R,rs=new R,is=new R,as=class e extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=vn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(rn(e)?_o:go)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new nr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wo.makeRotationFromQuaternion(e),this.applyMatrix4(wo),this}rotateX(e){return wo.makeRotationX(e),this.applyMatrix4(wo),this}rotateY(e){return wo.makeRotationY(e),this.applyMatrix4(wo),this}rotateZ(e){return wo.makeRotationZ(e),this.applyMatrix4(wo),this}translate(e,t,n){return wo.makeTranslation(e,t,n),this.applyMatrix4(wo),this}scale(e,t,n){return wo.makeScale(e,t,n),this.applyMatrix4(wo),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];es.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(this.boundingBox.min,es.min),is.addVectors(this.boundingBox.max,es.max),this.boundingBox.expandByPoint(rs),this.boundingBox.expandByPoint(is)):(this.boundingBox.expandByPoint(es.min),this.boundingBox.expandByPoint(es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(es.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ts.setFromBufferAttribute(n),this.morphTargetsRelative?(rs.addVectors(es.min,ts.min),is.addVectors(es.max,ts.max),es.expandByPoint(rs),es.expandByPoint(is)):(es.expandByPoint(ts.min),es.expandByPoint(ts.max))}es.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ns.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ns));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ns.fromBufferAttribute(a,t),o&&(Eo.fromBufferAttribute(e,t),ns.add(Eo)),r=Math.max(r,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ho(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new L,p=new L,m=new L,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ho(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ns.fromBufferAttribute(e,t),ns.normalize(),e.setXYZ(t,ns.x,ns.y,ns.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ho(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tn,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ss(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ss(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=vn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var cs=new R,ls=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix4(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyNormalMatrix(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.transformDirection(e),this.setXYZ(t,cs.x,cs.y,cs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ln(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ho(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ln(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?wn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Tn(e,this.data.array):Math.round(e*t)}},us=new R,ds=new R,fs=new nr,ps=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=us.subVectors(n,t).cross(ds.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(us),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fs.getNormalMatrix(e),r=this.coplanarPoint(us).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ms=0,hs=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=vn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ia(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ia().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ps().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new L().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new L().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},gs=class extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new ia(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_s,vs=new R,ys=new R,bs=new R,xs=new L,Ss=new L,Cs=new Sr,ws=new R,Ts=new R,Es=new R,ec=new L,tc=new L,nc=new L,rc=class extends wi{constructor(e=new gs){if(super(),this.isSprite=!0,this.type=`Sprite`,_s===void 0){_s=new as;let e=new os(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute(`position`,new ls(e,3,0,!1)),_s.setAttribute(`uv`,new ls(e,2,3,!1))}this.geometry=_s,this.material=e,this.center=new L(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ys.setFromMatrixScale(this.matrixWorld),Cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-bs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ic(ws.set(-.5,-.5,0),bs,a,ys,r,i),ic(Ts.set(.5,-.5,0),bs,a,ys,r,i),ic(Es.set(.5,.5,0),bs,a,ys,r,i),ec.set(0,0),tc.set(1,0),nc.set(1,1);let o=e.ray.intersectTriangle(ws,Ts,Es,!1,vs);if(o===null&&(ic(Ts.set(-.5,.5,0),bs,a,ys,r,i),tc.set(0,1),(o=e.ray.intersectTriangle(ws,Es,Ts,!1,vs))===null))return;let s=e.ray.origin.distanceTo(vs);s<e.near||s>e.far||t.push({distance:s,point:vs.clone(),uv:xa.getInterpolation(vs,ws,Ts,Es,ec,tc,nc,new L),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ic(e,t,n,r,i,a){xs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ss.copy(xs):(Ss.x=a*xs.x-i*xs.y,Ss.y=i*xs.x+a*xs.y),e.copy(t),e.x+=Ss.x,e.y+=Ss.y,e.applyMatrix4(Cs)}var ac=new R,oc=new R,sc=new R,cc=new R,lc=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ac)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ac.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ac.copy(this.origin).addScaledVector(this.direction,t),ac.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oc.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(oc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(sc),o=cc.dot(this.direction),s=-cc.dot(sc),c=cc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oc).addScaledVector(sc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ac.subVectors(e.center,this.origin);let n=ac.dot(this.direction),r=ac.dot(ac)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ac)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uc=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ia(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dc=new Sr,fc=new lc,pc=new So,mc=new R,hc=new R,gc=new R,_c=new R,vc=new R,yc=new R,bc=new R,xc=new L,Sc=new L,Cc=new L,wc=new _r,Tc=new _r,Ec=new R,el=new R,B=class extends wi{constructor(e=new as,t=new uc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Tc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(wc.fromBufferAttribute(a[e],t),o?Tc.addScaledVector(wc,r):Tc.addScaledVector(wc.sub(n),r))}n.add(Tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(i),fc.copy(e.ray).recast(e.near),pc.containsPoint(fc.origin)===!1&&(fc.intersectSphere(pc,mc)===null||fc.origin.distanceToSquared(mc)>(e.far-e.near)**2)||(dc.copy(i).invert(),fc.copy(e.ray).applyMatrix4(dc),(n.boundingBox===null||fc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function tl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;el.copy(s),el.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(el);return c<n.near||c>n.far?null:{distance:c,point:el.clone(),object:e}}function nl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hc),e.getVertexAttribute(`position`,c,gc),e.getVertexAttribute(`position`,l,_c);let u=tl(e,t,n,r,hc,gc,_c,Ec);if(u){let t=new R;xa.getBarycoord(Ec,hc,gc,_c,t),i&&(e.getVertexAttribute(`uv`,s,xc),e.getVertexAttribute(`uv`,c,Sc),e.getVertexAttribute(`uv`,l,Cc),u.uv=new L().addScaledVector(xc,t.x).addScaledVector(Sc,t.y).addScaledVector(Cc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xc),e.getVertexAttribute(`uv1`,c,Sc),e.getVertexAttribute(`uv1`,l,Cc),u.uv1=new L().addScaledVector(xc,t.x).addScaledVector(Sc,t.y).addScaledVector(Cc,t.z)),o&&(e.getVertexAttribute(`normal`,s,vc),e.getVertexAttribute(`normal`,c,yc),e.getVertexAttribute(`normal`,l,bc),u.normal=new R().addScaledVector(vc,t.x).addScaledVector(yc,t.y).addScaledVector(bc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new R,materialIndex:0};xa.getNormal(hc,gc,_c,n.normal),u.face=n,u.barycoord=t}return u}var rl=class extends gr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},il=new So,al=new L(.5,.5),ol=new R,sl=class{constructor(e=new ps,t=new ps,n=new ps,r=new ps,i=new ps,a=new ps){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),il.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),il.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(il)}intersectsSprite(e){return il.center.set(0,0,0),il.radius=.7071067811865476+al.distanceTo(e.center),il.applyMatrix4(e.matrixWorld),this.intersectsSphere(il)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ol.x=r.normal.x>0?e.max.x:e.min.x,ol.y=r.normal.y>0?e.max.y:e.min.y,ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cl=new Sr,ll=class e{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sl),n[e].setFromProjectionMatrix(cl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ul=class extends gr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends gr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fl=class extends gr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pl=class extends fl{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ml=class extends gr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hl=class e extends as{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vo(c,3)),this.setAttribute(`normal`,new vo(l,3)),this.setAttribute(`uv`,new vo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gl=class e extends as{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new R,g=new R;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new vo(o,3)),this.setAttribute(`normal`,new vo(s,3)),this.setAttribute(`uv`,new vo(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_l=class e extends as{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new vo(a,3)),this.setAttribute(`normal`,new vo(o,3)),this.setAttribute(`uv`,new vo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vl=class e extends as{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new vo(u,3)),this.setAttribute(`normal`,new vo(d,3)),this.setAttribute(`uv`,new vo(f,2));function _(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class e extends vl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends as{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new R,r=new R,i=new R;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new R;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new R;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new vo(i,3)),this.setAttribute(`normal`,new vo(i.slice(),3)),this.setAttribute(`uv`,new vo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new R,t=new R,n=new R,r=new R,o=new L,s=new L,c=new L;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xl=class e extends bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sl=class e extends bl{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cl=class e extends as{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vo(p,3)),this.setAttribute(`normal`,new vo(m,3)),this.setAttribute(`uv`,new vo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wl=class e extends as{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new vo(p,3)),this.setAttribute(`normal`,new vo(m,3)),this.setAttribute(`uv`,new vo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tl=class e extends as{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new R,f=new R,p=new R;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vo(c,3)),this.setAttribute(`normal`,new vo(l,3)),this.setAttribute(`uv`,new vo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function El(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tu(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function eu(e){let t={};for(let n=0;n<e.length;n++){let r=El(e[n]);for(let e in r)t[e]=r[e]}return t}function tu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ru(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:or.workingColorSpace}var iu={clone:El,merge:eu},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,su=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=El(e.uniforms),this.uniformsGroups=nu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ia().setHex(r.value);break;case`v2`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _r().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cu=class extends su{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lu=class extends hs{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new ia(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ia(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=class extends hs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new ia(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ia(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},du=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=St,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fu=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gu=class extends hu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yt,endingEnd:yt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bt:i=e,o=2*t-n;break;case xt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case bt:a=e,s=2*n-t;break;case xt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_u=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vu=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yu=class extends hu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Su(n,t,g,y,r);i[p]=bu(x,o,_,b,m)}return i}};function bu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Su(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pu(t,this.TimeBufferType),this.values=pu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pu(e.times,Array),values:pu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mu(e.settings)&&(n.settings={inTangents:pu(e.settings.inTangents,Array),outTangents:pu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ht:t=this.InterpolantFactoryMethodDiscrete;break;case gt:t=this.InterpolantFactoryMethodLinear;break;case _t:t=this.InterpolantFactoryMethodSmooth;break;case vt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ht;case this.InterpolantFactoryMethodLinear:return gt;case this.InterpolantFactoryMethodSmooth:return _t;case this.InterpolantFactoryMethodBezier:return vt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mu(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mu(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&an(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_t,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cu.prototype.ValueTypeName=``,Cu.prototype.TimeBufferType=Float32Array,Cu.prototype.ValueBufferType=Float32Array,Cu.prototype.DefaultInterpolation=gt;var Eu=class extends Cu{constructor(e,t,n){super(e,t,n)}};Eu.prototype.ValueTypeName=`bool`,Eu.prototype.ValueBufferType=Array,Eu.prototype.DefaultInterpolation=ht,Eu.prototype.InterpolantFactoryMethodLinear=void 0,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};ed.prototype.ValueTypeName=`color`;var td=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`number`;var nd=class extends hu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)En.slerpFlat(i,0,a,c-o,a,c,s);return i}},rd=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}};rd.prototype.ValueTypeName=`quaternion`,rd.prototype.InterpolantFactoryMethodSmooth=void 0;var id=class extends Cu{constructor(e,t,n){super(e,t,n)}};id.prototype.ValueTypeName=`string`,id.prototype.ValueBufferType=Array,id.prototype.DefaultInterpolation=ht,id.prototype.InterpolantFactoryMethodLinear=void 0,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends Cu{constructor(e,t,n,r){super(e,t,n,r)}};ad.prototype.ValueTypeName=`vector`;var od=class extends wi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ia(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sd=class extends od{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ia(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cd=new Sr,ld=new R,ud=new R,dd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=v,this.map=null,this.mapPass=null,this.matrix=new Sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new _r(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fd=new R,pd=new En,md=new R,hd=class extends wi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Sr,this.projectionMatrix=new Sr,this.projectionMatrixInverse=new Sr,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fd,pd,md),md.x===1&&md.y===1&&md.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fd,pd,md.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fd,pd,md),md.x===1&&md.y===1&&md.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fd,pd,md.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gd=new R,_d=new L,vd=new L,yd=class extends hd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_n*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _n*2*Math.atan(Math.tan(gn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gd.x,gd.y).multiplyScalar(-e/gd.z),gd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gd.x,gd.y).multiplyScalar(-e/gd.z)}getViewSize(e,t){return this.getViewBounds(e,_d,vd),t.subVectors(vd,_d)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bd=class extends dd{constructor(){super(new yd(90,1,.5,500)),this.isPointLightShadow=!0}},xd=class extends od{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sd=class extends hd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends dd{constructor(){super(new Sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wd=class extends od{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Td=-90,Ed=1,ef=class extends wi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yd(Td,Ed,e,t);r.layers=this.layers,this.add(r);let i=new yd(Td,Ed,e,t);i.layers=this.layers,this.add(i);let a=new yd(Td,Ed,e,t);a.layers=this.layers,this.add(a);let o=new yd(Td,Ed,e,t);o.layers=this.layers,this.add(o);let s=new yd(Td,Ed,e,t);s.layers=this.layers,this.add(s);let c=new yd(Td,Ed,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tf=class extends yd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nf=RegExp(`[\\[\\]\\.:\\/]`,`g`),rf=`[^\\[\\]\\.:\\/]`,af=`((?:WC+[\\/:])*)`.replace(`WC`,rf),of=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rf),sf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rf),cf=RegExp(`^`+af+`([^\\[\\]:\\/]+)?`+of+sf+`$`),lf=[`material`,`materials`,`bones`,`map`],uf=[`__proto__`,`constructor`,`prototype`],df=class{constructor(e,t,n){let r=n||ff.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ff=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nf,``)}static parseTrackName(e){let t=cf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uf.includes(r)||uf.includes(n.objectIndex)||uf.includes(i)||uf.includes(a)){I(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){I(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ff.Composite=df,ff.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ff.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ff.prototype.GetterByBindingType=[ff.prototype._getValue_direct,ff.prototype._getValue_array,ff.prototype._getValue_arrayElement,ff.prototype._getValue_toArray],ff.prototype.SetterByBindingTypeAndVersioning=[[ff.prototype._setValue_direct,ff.prototype._setValue_direct_setNeedsUpdate,ff.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_array,ff.prototype._setValue_array_setNeedsUpdate,ff.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_arrayElement,ff.prototype._setValue_arrayElement_setNeedsUpdate,ff.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ff.prototype._setValue_fromArray,ff.prototype._setValue_fromArray_setNeedsUpdate,ff.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0;function pf(e,t,n,r){let i=mf(r);switch(n){case j:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case ee:return e*t*3/i.components*i.byteLength;case M:case se:return e*t*4/i.components*i.byteLength;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:case he:return Math.max(e,16)*Math.max(t,8)/4;case fe:case me:return Math.max(e,8)*Math.max(t,8)/2;case ge:case _e:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case xe:case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case N:case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ft:case P:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mf(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var _f={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},vf=class extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ul(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hl(5,5,5),i=new su({name:`CubemapFromEquirect`,uniforms:El(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new ef(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},yf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ef(1,10,null),this._boxMesh=new B(new hl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bf(e,t,n){return new vf(e,{minFilter:_,generateMipmaps:t,type:T,colorSpace:wt,depthBuffer:n})}function xf(e,t,n){return new su({name:e,uniforms:t,vertexShader:_f.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sf(e){return xf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cf(e){return xf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wf=256,Tf=256,Ef=512,ep=class{constructor(e){this._cubeMapGenerator=new yf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Sn(6/i),16),wf),o=Math.min(2*a,Tf),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bf(a,!1,!1),n.texture.minFilter=h);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tp());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sn(n),Tf),Ef);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tp(){return xf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var V={common:{diffuse:{value:new ia(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new nr},alphaMap:{value:null},alphaMapTransform:{value:new nr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nr}},envmap:{envMap:{value:null},envMapRotation:{value:new nr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nr},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ia(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ia(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nr},alphaTest:{value:0},uvTransform:{value:new nr}},sprite:{diffuse:{value:new ia(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nr},alphaMap:{value:null},alphaMapTransform:{value:new nr},alphaTest:{value:0}}},np={basic:{uniforms:eu([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:_f.meshbasic_vert,fragmentShader:_f.meshbasic_frag},lambert:{uniforms:eu([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new ia(0)},envMapIntensity:{value:1}}]),vertexShader:_f.meshlambert_vert,fragmentShader:_f.meshlambert_frag},phong:{uniforms:eu([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new ia(0)},specular:{value:new ia(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_f.meshphong_vert,fragmentShader:_f.meshphong_frag},standard:{uniforms:eu([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new ia(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_f.meshphysical_vert,fragmentShader:_f.meshphysical_frag},toon:{uniforms:eu([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new ia(0)}}]),vertexShader:_f.meshtoon_vert,fragmentShader:_f.meshtoon_frag},matcap:{uniforms:eu([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:_f.meshmatcap_vert,fragmentShader:_f.meshmatcap_frag},points:{uniforms:eu([V.points,V.fog]),vertexShader:_f.points_vert,fragmentShader:_f.points_frag},dashed:{uniforms:eu([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_f.linedashed_vert,fragmentShader:_f.linedashed_frag},depth:{uniforms:eu([V.common,V.displacementmap]),vertexShader:_f.depth_vert,fragmentShader:_f.depth_frag},normal:{uniforms:eu([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:_f.meshnormal_vert,fragmentShader:_f.meshnormal_frag},sprite:{uniforms:eu([V.sprite,V.fog]),vertexShader:_f.sprite_vert,fragmentShader:_f.sprite_frag},background:{uniforms:{uvTransform:{value:new nr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_f.background_vert,fragmentShader:_f.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nr}},vertexShader:_f.backgroundCube_vert,fragmentShader:_f.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_f.cube_vert,fragmentShader:_f.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_f.equirect_vert,fragmentShader:_f.equirect_frag},distance:{uniforms:eu([V.common,V.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_f.distance_vert,fragmentShader:_f.distance_frag},shadow:{uniforms:eu([V.lights,V.fog,{color:{value:new ia(0)},opacity:{value:1}}]),vertexShader:_f.shadow_vert,fragmentShader:_f.shadow_frag}};np.physical={uniforms:eu([np.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nr},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nr},sheen:{value:0},sheenColor:{value:new ia(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nr},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nr},attenuationDistance:{value:0},attenuationColor:{value:new ia(0)},specularColor:{value:new ia(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nr},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nr}}]),vertexShader:_f.meshphysical_vert,fragmentShader:_f.meshphysical_frag};var rp={r:0,b:0,g:0},ip=new Sr,ap=new nr;ap.set(-1,0,0,0,1,0,0,0,1);function op(e,t,n,r,i,a){let o=new ia(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ep(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(rp,ru(e)),n.buffers.color.setClear(rp.r,rp.g,rp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new B(new hl(1,1,1),new su({name:`BackgroundCubeMaterial`,uniforms:El(np.backgroundCube.uniforms),vertexShader:np.backgroundCube.vertexShader,fragmentShader:np.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ap),l.material.toneMapped=or.getTransfer(i.colorSpace)!==Et,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new B(new Cl(2,2),new su({name:`BackgroundMaterial`,uniforms:El(np.background.uniforms),vertexShader:np.background.vertexShader,fragmentShader:np.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=or.getTransfer(i.colorSpace)!==Et,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function cp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(F(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function up(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ps,s=new nr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dp=256,fp=3,pp=20,mp=256,hp=16,gp=3,_p=new R,vp=new ia,yp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_p}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vp));let h=new ef(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dp,Sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-fp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bp(),this._integrationMaterial=xp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bp(){return xf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function xp(){return xf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function Sp(){return xf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pp}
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
	`)}function Cp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new vf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new yp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_o:go)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ep(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function em(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}}}function tm(e,t,n){let r=new WeakMap,i=new _r;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new br(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new L(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function im(e,t,n,r,i,a){let o=new yr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new as;u.setAttribute(`position`,new vo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vo([0,2,0,0,2,0],2));let d=new cu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new B(u,d),p=new Sd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new yr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fl(t,n),a===!0&&(l.format=ne,l.type=O)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},or.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var am=new gr,om=new fl(1,1),sm=new pl(1),cm=new br,lm=new xr,um=new ul,dm=[],fm=[],pm=new Float32Array(16),mm=new Float32Array(9),hm=new Float32Array(4);function gm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dm[i];if(a===void 0&&(a=new Float32Array(i),dm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _m(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ym(e,t){let n=fm[t];n===void 0&&(n=new Int32Array(t),fm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_m(n,t))return;e.uniform2fv(this.addr,t),vm(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_m(n,t))return;e.uniform3fv(this.addr,t),vm(n,t)}}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_m(n,t))return;e.uniform4fv(this.addr,t),vm(n,t)}}function wm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_m(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vm(n,t)}else{if(_m(n,r))return;hm.set(r),e.uniformMatrix2fv(this.addr,!1,hm),vm(n,r)}}function Tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_m(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vm(n,t)}else{if(_m(n,r))return;mm.set(r),e.uniformMatrix3fv(this.addr,!1,mm),vm(n,r)}}function Em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_m(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vm(n,t)}else{if(_m(n,r))return;pm.set(r),e.uniformMatrix4fv(this.addr,!1,pm),vm(n,r)}}function eh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_m(n,t))return;e.uniform2iv(this.addr,t),vm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_m(n,t))return;e.uniform3iv(this.addr,t),vm(n,t)}}function rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_m(n,t))return;e.uniform4iv(this.addr,t),vm(n,t)}}function ih(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_m(n,t))return;e.uniform2uiv(this.addr,t),vm(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_m(n,t))return;e.uniform3uiv(this.addr,t),vm(n,t)}}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_m(n,t))return;e.uniform4uiv(this.addr,t),vm(n,t)}}function ch(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ch(om):am,n.setTexture2D(t||a,i)}function uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lm,i)}function dh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ch(sm):um,n.setTextureCube(t||a,i)}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cm,i)}function ph(e){switch(e){case 5126:return bm;case 35664:return xm;case 35665:return Sm;case 35666:return Cm;case 35674:return wm;case 35675:return Tm;case 35676:return Em;case 5124:case 35670:return eh;case 35667:case 35671:return th;case 35668:case 35672:return nh;case 35669:case 35673:return rh;case 5125:return ih;case 36294:return ah;case 36295:return oh;case 36296:return sh;case 35678:case 36198:case 36298:case 36306:case 35682:return lh;case 35679:case 36299:case 36307:return uh;case 35680:case 36300:case 36308:case 36293:return dh;case 36289:case 36303:case 36311:case 36292:return fh}}function mh(e,t){e.uniform1fv(this.addr,t)}function hh(e,t){let n=gm(t,this.size,2);e.uniform2fv(this.addr,n)}function gh(e,t){let n=gm(t,this.size,3);e.uniform3fv(this.addr,n)}function _h(e,t){let n=gm(t,this.size,4);e.uniform4fv(this.addr,n)}function vh(e,t){let n=gm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yh(e,t){let n=gm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bh(e,t){let n=gm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xh(e,t){e.uniform1iv(this.addr,t)}function Sh(e,t){e.uniform2iv(this.addr,t)}function Ch(e,t){e.uniform3iv(this.addr,t)}function wh(e,t){e.uniform4iv(this.addr,t)}function Th(e,t){e.uniform1uiv(this.addr,t)}function Eh(e,t){e.uniform2uiv(this.addr,t)}function eg(e,t){e.uniform3uiv(this.addr,t)}function tg(e,t){e.uniform4uiv(this.addr,t)}function ng(e,t,n){let r=this.cache,i=t.length,a=ym(n,i),o;_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ch(om):am;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rg(e,t,n){let r=this.cache,i=t.length,a=ym(n,i);_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lm,a[e])}function ig(e,t,n){let r=this.cache,i=t.length,a=ym(n,i),o;_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ch(sm):um;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ag(e,t,n){let r=this.cache,i=t.length,a=ym(n,i);_m(r,a)||(e.uniform1iv(this.addr,a),vm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cm,a[e])}function og(e){switch(e){case 5126:return mh;case 35664:return hh;case 35665:return gh;case 35666:return _h;case 35674:return vh;case 35675:return yh;case 35676:return bh;case 5124:case 35670:return xh;case 35667:case 35671:return Sh;case 35668:case 35672:return Ch;case 35669:case 35673:return wh;case 5125:return Th;case 36294:return Eh;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return ag}}var sg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ph(t.type)}},cg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=og(t.type)}},lg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ug=/(\w+)(\])?(\[|\.)?/g;function dg(e,t){e.seq.push(t),e.map[t.id]=t}function fg(e,t,n){let r=e.name,i=r.length;for(ug.lastIndex=0;;){let a=ug.exec(r),o=ug.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dg(n,l===void 0?new sg(s,e,t):new cg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lg(s),dg(n,e)),n=e}}}var pg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hg=37297,gg=0;function _g(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vg=new nr;function yg(e){or._getMatrix(vg,or.workingColorSpace,e);let t=`mat3( ${vg.elements.map(e=>e.toFixed(4))} )`;switch(or.getTransfer(e)){case Tt:return[t,`LinearTransferOETF`];case Et:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_g(e.getShaderSource(t),r)}return i}var xg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Sg=new R;function Cg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tg(e){return e!==``}function Eg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function n_(e){return e.replace(t_,r_)}function r_(e,t){let n=_f[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n_(n)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a_(e){return e.replace(i_,o_)}function o_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l_={302:`ENVMAP_MODE_REFRACTION`},u_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:l_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:u_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tg).join(`
`),p=Cg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tg).join(`
`)).length>0&&(g+=`
`)):(h=[s_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tg).join(`
`),g=[s_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_f.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=xg[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_f.colorspace_pars_fragment,function(e,t){let n=yg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(or.getLuminanceCoefficients(Sg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sg.x.toFixed(4)}, ${Sg.y.toFixed(4)}, ${Sg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tg).join(`
`)),o=n_(o),o=Eg(o,n),o=e_(o,n),s=n_(s),s=Eg(s,n),s=e_(s,n),o=a_(o),s=a_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mg(i,i.VERTEX_SHADER,v),x=mg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bg(i,b,`vertex`),n=bg(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pg(i,m),w=wg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f_=0,p_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m_(e),t.set(e,n)),n}},m_=class{constructor(e){this.id=f_++,this.code=e,this.usedTimes=0}};function h_(e,t,n,r,i,a){let o=new oi,s=new p_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=np[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,N=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,P=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(P=e.toneMapping);let pt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:or.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?pt.length-1:null,envMapSize:ae?pt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:N,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:N&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||N),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&or.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&or.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=np[t];n=iu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function __(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||__),r.length>1&&r.sort(t||v_),i.length>1&&i.sort(t||v_)}}}function b_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y_,e.set(t,[i])):n>=r.length?(i=new y_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new ia};break;case`SpotLight`:n={position:new R,direction:new R,color:new ia,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new ia,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new ia,groundColor:new ia};break;case`RectAreaLight`:n={color:new ia,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function S_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var C_=0;function w_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function T_(e){let t=new x_,n=S_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new R,a=new Sr,o=new Sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(w_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=C_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function E_(e){let t=new T_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new E_(e),t.set(n,[a])):r>=i.length?(a=new E_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,r1=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],i1=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],a1=new Sr,o1=new R,s1=new R;function c1(e,t,n){let r=new sl,i=new L,a=new L,o=new _r,s=new du,c=new fu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new su({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new as;g.setAttribute(`position`,new ho(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new B(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){F(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yr(i.x,i.y,{format:ae,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fl(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new vf(i.x),d.map.depthTexture=new pl(i.x,C)):(d.map=new yr(i.x,i.y),d.map.depthTexture=new fl(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o1.setFromMatrixPosition(l.matrixWorld),e.position.copy(o1),s1.copy(e.position),s1.add(r1[t]),e.up.copy(i1[t]),e.lookAt(s1),e.updateMatrixWorld(),n.makeTranslation(-o1.x,-o1.y,-o1.z),a1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(a1,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new yr(i.x,i.y,{format:ae,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l1(e,t){let n=new function(){let t=!1,n=new _r,r=null,i=new _r(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ia(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new _r().fromArray(ne),ae=new _r().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new ia(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):on(`canvas`)}function D(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tt:or.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),re(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),re(e),ue(e)}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function me(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let he={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ge={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=f,s=s!==1003&&s!==1006&&a.mipmaps.length>0?p:f),e.texParameteri(n,e.TEXTURE_WRAP_S,he[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=fe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ye(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=it(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);ve(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=M(o,r);if(o.isDepthTexture)m=ee(o.format===ne,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&xe(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=pf(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=pf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=at(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=at(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ye(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=it(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h),C;if(ve(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=ee(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=at(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,nt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?me(i.depthTexture,0):pe(i.depthTexture,0);let u=c.__webglTexture,d=nt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(i.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(or.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=de;return e>=i.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=me,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&rt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ve(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ve(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ve(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function d1(e,t){return{convert:function(n,r=``){let i,a=or.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,m1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new su({vertexShader:f1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new Cl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h1=class extends mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new m1,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new L,T=null,E=null,D=new yd;D.viewport=new _r;let k=new yd;k.viewport=new _r;let A=[D,k],j=new tf,ee=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Ei,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Ei,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Ei,x[e]=t),t.getHandSpace()};function ie(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,re=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ne:te,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new yr(d.textureWidth,d.textureHeight,{format:M,type:v,depthTexture:new fl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new yr(f.framebufferWidth,f.framebufferHeight,{format:M,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(ee!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,re=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_n*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let le=null,ue=new hf;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new yd,o.layers.enable(n),o.viewport=new _r,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ml,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},g1=new Sr,_1=new nr;_1.set(-1,0,0,0,1,0,0,0,1);function v1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ru(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function y1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x1=null;function S1(){return x1===null&&(x1=new rl(b1,16,16,ae,T),x1.name=`DFG_LUT`,x1.minFilter=h,x1.magFilter=h,x1.wrapS=u,x1.wrapT=u,x1.generateMipmaps=!1,x1.needsUpdate=!0),x1}var C1=class{constructor(e={}){let{canvas:t=sn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([se,oe,ie]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,k=null,A=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,ne=null,re=null,ae=null,ce=null;this._outputColorSpace=Ct;let le=0,ue=0,de=null,fe=-1,pe=null,me=new _r,he=new _r,ge=null,_e=new ia(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new _r(0,0,ye,be),Te=new _r(0,0,ye,be),Ee=!1,et=new sl,tt=new ll,nt=!1,rt=!1,it=new Sr,at=new R,ot=new _r,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,wt,Tt,Et,en,tn,rn,an,on,cn,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mn,!1),t.addEventListener(`webglcontextrestored`,hn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),I(`WebGLRenderer: `+e.message),e}function dn(){dt=new wp(N),dt.init(),on=new d1(N,dt),ft=new lp(N,dt,e,on),P=new l1(N,dt),ft.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),re=N.createFramebuffer(),ae=N.createFramebuffer(),ce=N.createFramebuffer(),pt=new em(N),mt=new g_,ht=new u1(N,dt,P,mt,ft,on,pt),gt=new Cp(M),_t=new gf(N),cn=new sp(N,_t),vt=new Tp(N,_t,pt,cn),yt=new nm(N,vt,_t,cn,pt),tn=new tm(N,ft,ht),Tt=new up(mt),bt=new h_(M,gt,dt,ft,cn,Tt),xt=new v1(M,mt),St=new b_,wt=new e1(dt),en=new op(M,gt,P,yt,p,s),Et=new c1(M,yt,ft),un=new y1(N,pt,ft,P),rn=new cp(N,dt,pt),an=new Ep(N,dt,pt),pt.programs=bt.programs,M.capabilities=ft,M.extensions=dt,M.properties=mt,M.renderLists=St,M.shadowMap=Et,M.state=P,M.info=pt}m!==1009&&(ee=new im(m,t.width,t.height,o,r,i));let pn=new h1(M,N);this.xr=pn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){pn.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=h.has(t)}if(e){let e=de.texture.type,t=g.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,N.clearBufferuiv(N.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,N.clearBufferiv(N.COLOR,0,b))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mn,!1),t.removeEventListener(`webglcontextrestored`,hn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),ee!==null&&ee.dispose(),en.dispose(),St.dispose(),wt.dispose(),ht.dispose(),mt.dispose(),gt.dispose(),yt.dispose(),vt.dispose(),cn.dispose(),un.dispose(),bt.dispose(),pn.dispose(),pn.removeEventListener(`sessionstart`,bn),pn.removeEventListener(`sessionend`,xn),Sn.stop()};function mn(e){e.preventDefault(),ln(`WebGLRenderer: Context Lost.`),te=!0}function hn(){ln(`WebGLRenderer: Context Restored.`),te=!1;let e=pt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;dn(),pt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function gn(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=mt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),mt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ar(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=_t.get(c),(g=an).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_t.get(c).bytesPerElement:1,o=mt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),nt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),k=wt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ne!==null&&ne.updateLights(k.state.lightsArray),rt=this.localClippingEnabled,(nt=Tt.init(this.clippingPlanes,rt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ne!==null&&Et.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),k=j.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=mt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new hf;Sn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){yn=e,pn.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},pn.addEventListener(`sessionstart`,bn),pn.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=pn.enabled===!0&&pn.isPresenting===!0,r=ee!==null&&(de===null||n)&&ee.begin(M,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pn.enabled===!0&&pn.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(pn.cameraAutoUpdate===!0&&pn.updateCamera(t),t=pn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,de),k=wt.get(e,j.length),k.init(t),k.state.textureUnits=ht.getTextureUnits(),j.push(k),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,nn,t.reversedDepth),rt=this.localClippingEnabled,nt=Tt.init(this.clippingPlanes,rt),w=St.get(e,A.length),w.init(),A.push(w),this.info.render.frame++,pn.enabled===!0&&pn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,M.sortObjects)}Cn(e,t,0,M.sortObjects),w.finish(),ne!==null&&ne.updateLights(k.state.lightsArray),M.sortObjects===!0&&w.sort(Se,Ce),(ct=pn.enabled===!1||pn.isPresenting===!1||pn.hasDepthSensing()===!1)&&en.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Tt.beginShadows();let i=k.state.shadowsArray;if(Et.render(i,e,t),nt===!0&&Tt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tn(n,r,e,i[t]);ct&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wn(w,e,n,n.viewport)}}else r.length>0&&Tn(n,r,e,t),ct&&en.render(e),wn(w,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),cn.resetDefaultState(),fe=-1,pe=null,j.pop(),j.length>0?(k=j[j.length-1],ht.setTextureUnits(k.state.textureUnits),nt===!0&&Tt.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,ne!==null&&ne.renderEnd()};function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,ot.z,s,t)}}else a.visible&&w.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function wn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),nt===!0&&Tt.setGlobalState(M.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&L(i,t,n),a.length>0&&L(a,t,n),o.length>0&&L(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new yr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:or.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),(ve=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ct&&en.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),nt===!0&&Tt.setGlobalState(M.clippingPlanes,r),L(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),M.toneMapping=u}function L(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=st);let r=mt.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=bt.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,M),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e,t,n,r,i){let a=mt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=mt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?M.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:or.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=gt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=mt.get(r),y=k.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===er(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?nr(r,t,i,s,h):tr(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,C,v));let w=!1,T=!1,E=!1,D=C.getUniforms(),O=v.uniforms;if(P.useProgram(C.program)&&(E=T=w=!0),r.id!==fe&&(fe=r.id,T=!0),w||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(N,`projectionMatrix`,e.projectionMatrix),D.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(N,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&D.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(N,`sunShadowMap`,y.state.sunShadowMap,ht),y.state.directionalShadowMap.length>0&&D.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,ht),y.state.spotShadowMap.length>0&&D.setValue(N,`spotShadowMap`,y.state.spotShadowMap,ht),y.state.pointShadowMap.length>0&&D.setValue(N,`pointShadowMap`,y.state.pointShadowMap,ht)),i.isSkinnedMesh){D.setOptional(N,i,`bindMatrix`),D.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(N,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(D.setOptional(N,i,`batchingTexture`),D.setValue(N,`batchingTexture`,i._matricesTexture,ht),D.setOptional(N,i,`batchingIdTexture`),D.setValue(N,`batchingIdTexture`,i._indirectTexture,ht),D.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(N,`batchingColorTexture`,i._colorsTexture,ht));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&tn.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=S1()),T){if(D.setValue(N,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&sr(O,E),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}pg.upload(N,rr(v),O,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pg.upload(N,rr(v),O,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(N,`center`,i.center),D.setValue(N,`modelViewMatrix`,i.modelViewMatrix),D.setValue(N,`normalMatrix`,i.normalMatrix),D.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,C),un.bind(n,C)}}return C}function sr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=mt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),mt.get(e.texture).__webglTexture=t,mt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=mt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=mt.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,mt.get(e.texture).__webglTexture,mt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&mt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=mt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?mt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=re),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=mt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=mt.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=mt.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function cr(e){let t=mt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=mt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=cr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await fn(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=mt.get(e),r=mt.get(t),h=mt.get(n.__renderTarget),g=mt.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mt.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||mt.has(e)){let n=mt.get(e),r=mt.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ae),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){mt.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,P.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=or._getDrawingBufferColorSpace(e),t.unpackColorSpace=or._getUnpackColorSpace()}};function w1(e){"@babel/helpers - typeof";return w1=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},w1(e)}function T1(e,t){if(w1(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(w1(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function H(e,t,n){return(t=function(e){var t=T1(e,`string`);return w1(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var E1=class{constructor(e){H(this,`touchMode`,!1),H(this,`canvas`,void 0),H(this,`keys`,new Set),H(this,`just`,new Set),H(this,`lookDx`,0),H(this,`lookDy`,0),H(this,`fireHeld`,!1),H(this,`aimHeld`,!1),H(this,`canLock`,!1),H(this,`joyPointer`,null),H(this,`joyX`,0),H(this,`joyY`,0),H(this,`joyEl`,void 0),H(this,`nubEl`,void 0),H(this,`joyRect`,null),H(this,`btnUpHeld`,!1),H(this,`btnDownHeld`,!1),H(this,`lookPointer`,null),H(this,`lastX`,0),H(this,`lastY`,0),H(this,`lastTouchT`,-1e9),H(this,`onAnyGesture`,null),this.canvas=e,this.joyEl=document.getElementById(`joy`),this.nubEl=document.getElementById(`joy-nub`),this.touchMode=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches||`ontouchstart`in window,this.touchMode&&document.body.classList.add(`touch`),window.addEventListener(`keydown`,e=>this.onKeyDown(e)),window.addEventListener(`keyup`,e=>this.onKeyUp(e)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.fireHeld=!1,this.aimHeld=!1,this.btnUpHeld=!1,this.btnDownHeld=!1}),document.addEventListener(`pointerlockerror`,()=>{}),e.addEventListener(`mousedown`,e=>this.onMouseDown(e)),window.addEventListener(`mouseup`,e=>this.onMouseUp(e)),e.addEventListener(`mousemove`,e=>this.onMouseMove(e)),e.addEventListener(`pointerdown`,e=>this.onLookDown(e)),e.addEventListener(`pointermove`,e=>this.onLookMove(e)),e.addEventListener(`pointerup`,e=>this.onLookUp(e)),e.addEventListener(`pointercancel`,e=>this.onLookUp(e)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),this.joyEl.addEventListener(`pointerdown`,e=>this.onJoyDown(e)),this.joyEl.addEventListener(`pointermove`,e=>this.onJoyMove(e)),this.joyEl.addEventListener(`pointerup`,e=>this.onJoyUp(e)),this.joyEl.addEventListener(`pointercancel`,e=>this.onJoyUp(e));let t=document.getElementById(`btn-act`),n=document.getElementById(`btn-jump`);t.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onAnyGesture?.(),this.just.add(`interact`)}),n.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onAnyGesture?.(),this.just.add(`jump`),this.btnUpHeld=!0});let r=()=>{this.btnUpHeld=!1};n.addEventListener(`pointerup`,r),n.addEventListener(`pointercancel`,r),n.addEventListener(`pointerleave`,r);let i=document.getElementById(`btn-fire`),a=document.getElementById(`btn-swap`),o=document.getElementById(`minimap-wrap`);i.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onAnyGesture?.(),this.just.add(`fire`),this.fireHeld=!0,this.aimHeld=!0});let s=()=>{this.fireHeld=!1,this.aimHeld=!1};i.addEventListener(`pointerup`,s),i.addEventListener(`pointercancel`,s),i.addEventListener(`pointerleave`,s),a.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onAnyGesture?.(),this.just.add(`swap`),this.btnDownHeld=!0});let c=()=>{this.btnDownHeld=!1};a.addEventListener(`pointerup`,c),a.addEventListener(`pointercancel`,c),a.addEventListener(`pointerleave`,c),o.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onAnyGesture?.(),this.just.add(`map`)})}onKeyDown(e){let t=e.code;(t===`Space`||t===`ArrowUp`||t===`ArrowDown`||t===`ArrowLeft`||t===`ArrowRight`)&&e.preventDefault(),this.onAnyGesture?.(),e.repeat||(this.keys.add(t),t===`KeyE`||t===`Enter`?t===`KeyE`&&this.just.add(`interact`):t===`KeyF`?this.just.add(`punch`):t===`Space`?this.just.add(`jump`):t===`KeyR`?this.just.add(`reload`):t===`KeyQ`?this.just.add(`swap`):t===`KeyM`?this.just.add(`map`):t===`KeyT`?this.just.add(`taxi`):t===`KeyG`?this.just.add(`gigs`):t===`Digit1`||t===`Numpad1`?this.just.add(`w1`):t===`Digit2`||t===`Numpad2`?this.just.add(`w2`):t===`Digit3`||t===`Numpad3`?this.just.add(`w3`):(t===`Digit4`||t===`Numpad4`)&&this.just.add(`w4`))}onKeyUp(e){this.keys.delete(e.code)}onMouseDown(e){e.sourceCapabilities?.firesTouchEvents||performance.now()-this.lastTouchT<800||(e.button===2?(this.onAnyGesture?.(),this.aimHeld=!0):e.button===0&&(this.onAnyGesture?.(),this.canLock&&this.requestLock(),this.just.add(`fire`),this.fireHeld=!0))}onMouseUp(e){e.button===0?this.fireHeld=!1:e.button===2&&(this.aimHeld=!1)}onMouseMove(e){performance.now()-this.lastTouchT<800||(this.locked||this.canLock&&document.fullscreenElement)&&(this.lookDx+=e.movementX,this.lookDy+=e.movementY)}onLookDown(e){if(e.pointerType!==`mouse`&&(this.lastTouchT=performance.now()),this.onAnyGesture?.(),this.lookPointer===null){this.lookPointer=e.pointerId,this.lastX=e.clientX,this.lastY=e.clientY;try{this.canvas.setPointerCapture(e.pointerId)}catch{}}}onLookMove(e){if(e.pointerType===`mouse`||e.pointerId!==this.lookPointer)return;let t=e.clientX-this.lastX,n=e.clientY-this.lastY;this.lastX=e.clientX,this.lastY=e.clientY,this.lookDx+=t,this.lookDy+=n}onLookUp(e){e.pointerId===this.lookPointer&&(this.lookPointer=null)}onJoyDown(e){if(e.preventDefault(),this.onAnyGesture?.(),this.joyPointer===null){this.joyPointer=e.pointerId,this.joyRect=this.joyEl.getBoundingClientRect();try{this.joyEl.setPointerCapture(e.pointerId)}catch{}this.updateJoy(e.clientX,e.clientY)}}onJoyMove(e){e.pointerId===this.joyPointer&&this.updateJoy(e.clientX,e.clientY)}onJoyUp(e){e.pointerId===this.joyPointer&&(this.joyPointer=null,this.joyX=0,this.joyY=0,this.nubEl.style.transform=`translate(0px, 0px)`)}updateJoy(e,t){let n=this.joyRect;if(!n)return;let r=n.left+n.width/2,i=n.top+n.height/2,a=n.width*.34,o=e-r,s=t-i,c=Math.hypot(o,s);c>a&&(o=o/c*a,s=s/c*a),this.nubEl.style.transform=`translate(${o}px, ${s}px)`,this.joyX=o/a,this.joyY=-s/a}get locked(){return document.pointerLockElement===this.canvas}requestLock(){if(!(this.locked||this.touchMode))try{let e=this.canvas.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}setLockAllowed(e){if(e!==this.canLock&&(this.canLock=e,!e&&this.locked))try{document.exitPointerLock()}catch{}}get forward(){if(this.joyPointer!==null)return this.joyY;let e=0;return(this.keys.has(`KeyW`)||this.keys.has(`ArrowUp`))&&(e+=1),(this.keys.has(`KeyS`)||this.keys.has(`ArrowDown`))&&--e,e}get strafe(){if(this.joyPointer!==null)return this.joyX;let e=0;return(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`))&&(e+=1),(this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`))&&--e,e}get wantsRun(){return!!(this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||this.joyPointer!==null&&Math.hypot(this.joyX,this.joyY)>.82)}get isJoyActive(){return this.joyPointer!==null}get flyUp(){return this.keys.has(`Space`)||this.btnUpHeld}get flyDown(){return this.btnDownHeld||this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)||this.keys.has(`ControlLeft`)||this.keys.has(`ControlRight`)||this.keys.has(`KeyC`)}consume(e){return this.just.has(e)?(this.just.delete(e),!0):!1}takeLook(){let e={dx:this.lookDx,dy:this.lookDy};return this.lookDx=0,this.lookDy=0,e}endFrame(){this.just.clear()}},e0={A2:110,D3:146.83,A4:440,C5:523.25,D5:587.33,E5:659.25,Fs5:739.99,A5:880,B5:987.77,D6:1174.66,E6:1318.51},t0={bike:{wave:`triangle`,wave2:`sine`,mix2:.7,base:66,range:122,sub:.5,lp:760,lpRange:1300,vol:.05,volRange:.07,trem:.22,tremHz:12,tremRange:16,nz:.012,nzLp:1500,nzQ:.7},scooter:{wave:`triangle`,wave2:`sine`,mix2:.6,base:104,range:180,sub:2,lp:1250,lpRange:1600,vol:.035,volRange:.055,trem:.05,tremHz:38,tremRange:46,nz:.01,nzLp:3200,nzQ:.9},auto:{wave:`triangle`,wave2:`triangle`,mix2:.55,base:52,range:68,sub:.5,lp:640,lpRange:560,vol:.048,volRange:.06,trem:.26,tremHz:8,tremRange:8,nz:.012,nzLp:950,nzQ:.8},car:{wave:`triangle`,wave2:`sine`,mix2:.75,base:68,range:114,sub:.5,lp:600,lpRange:1e3,vol:.042,volRange:.065,trem:.04,tremHz:26,tremRange:28,nz:.008,nzLp:1600,nzQ:.6},van:{wave:`triangle`,wave2:`sine`,mix2:.75,base:52,range:78,sub:.5,lp:480,lpRange:640,vol:.044,volRange:.06,trem:.1,tremHz:13,tremRange:12,nz:.014,nzLp:850,nzQ:.7},muscle:{wave:`triangle`,wave2:`sawtooth`,mix2:.24,base:50,range:124,sub:.5,lp:540,lpRange:1250,vol:.052,volRange:.1,trem:.16,tremHz:12,tremRange:24,nz:.012,nzLp:750,nzQ:.6},sport:{wave:`triangle`,wave2:`sawtooth`,mix2:.2,base:76,range:186,sub:.5,lp:820,lpRange:1750,vol:.045,volRange:.095,trem:.03,tremHz:34,tremRange:45,nz:.008,nzLp:2e3,nzQ:.6},super:{wave:`triangle`,wave2:`sawtooth`,mix2:.24,base:90,range:228,sub:.5,lp:950,lpRange:2050,vol:.045,volRange:.105,trem:.03,tremHz:44,tremRange:55,nz:.01,nzLp:2400,nzQ:.6},truck:{wave:`triangle`,wave2:`sawtooth`,mix2:.16,base:42,range:56,sub:.5,lp:440,lpRange:500,vol:.05,volRange:.065,trem:.12,tremHz:10,tremRange:9,nz:.018,nzLp:650,nzQ:.7},tractor:{wave:`triangle`,wave2:`triangle`,mix2:.5,base:34,range:42,sub:.5,lp:430,lpRange:340,vol:.05,volRange:.055,trem:.3,tremHz:6,tremRange:5,nz:.01,nzLp:520,nzQ:.7},cart:{wave:`triangle`,wave2:`sine`,mix2:.6,base:175,range:210,sub:2,lp:1300,lpRange:900,vol:.026,volRange:.045,trem:.03,tremHz:55,tremRange:35,nz:0,nzLp:1e3,nzQ:1},heli:{wave:`triangle`,wave2:`sine`,mix2:.6,base:60,range:24,sub:.5,lp:380,lpRange:300,vol:.06,volRange:.055,trem:.5,tremHz:12,tremRange:8,nz:.05,nzLp:460,nzQ:.5}},n0=60,r0=.5,i0=6,a0=class{constructor(){H(this,`ctx`,null),H(this,`master`,null),H(this,`noiseBuf`,null),H(this,`loopBuf`,null),H(this,`engine`,null),H(this,`engOn`,!1),H(this,`trafficVoices`,new Map),H(this,`wind`,null)}ensure(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.55,this.master.connect(this.ctx.destination);let t=Math.floor(this.ctx.sampleRate*.4),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;this.noiseBuf=n;let i=Math.floor(this.ctx.sampleRate*2.4),a=this.ctx.createBuffer(1,i,this.ctx.sampleRate),o=a.getChannelData(0);for(let e=0;e<i;e++)o[e]=Math.random()*2-1;this.loopBuf=a}this.ctx.state===`suspended`&&this.ctx.resume()}tone(e,t,n,r,i,a,o){let s=this.ctx;if(!s||!this.master)return;let c=s.createOscillator(),l=s.createGain();c.type=r,c.frequency.setValueAtTime(e,t),a!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+n),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(i,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l),l.connect(o??this.master),c.start(t),c.stop(t+n+.04)}noise(e,t,n,r,i=1,a){let o=this.ctx;if(!o||!this.master||!this.noiseBuf)return;let s=o.createBufferSource();s.buffer=this.noiseBuf;let c=o.createBiquadFilter();c.type=`bandpass`,c.frequency.setValueAtTime(r,e),a!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(40,a),e+t),c.Q.value=i;let l=o.createGain();l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c),c.connect(l),l.connect(this.master),s.start(e),s.stop(e+t+.02)}kick(e,t=.5){this.tone(130,e,.16,`sine`,t,42)}sfx(e){let t=this.ctx;if(!t)return;let n=t.currentTime+.005;switch(e){case`click`:this.tone(620,n,.06,`triangle`,.16,520);break;case`cash`:this.tone(e0.B5,n,.09,`triangle`,.22),this.tone(e0.E6,n+.07,.2,`triangle`,.22);break;case`pickup`:this.tone(e0.C5,n,.1,`triangle`,.2),this.tone(e0.A5,n+.08,.16,`triangle`,.2);break;case`deliver`:this.tone(e0.D5,n,.09,`triangle`,.2),this.tone(e0.D5,n+.1,.09,`triangle`,.2),this.tone(e0.A5,n+.2,.22,`triangle`,.24);break;case`punch`:this.noise(n,.12,.35,900,.8),this.tone(160,n,.14,`sine`,.4,55);break;case`hit`:this.tone(220,n,.16,`square`,.2,70),this.noise(n,.08,.25,1400,1);break;case`hurt`:this.tone(330,n,.2,`sawtooth`,.18,110);break;case`jump`:this.tone(280,n,.14,`triangle`,.16,520);break;case`talk`:this.tone(440,n,.05,`triangle`,.12,480);break;case`pistol`:this.noise(n,.14,.5,1700,.6),this.noise(n,.05,.35,4200,1.2),this.tone(210,n,.13,`sine`,.5,55);break;case`smg`:this.noise(n,.07,.32,2300,.8),this.tone(260,n,.07,`square`,.2,85);break;case`shotgun`:this.noise(n,.3,.7,800,.4),this.noise(n,.06,.4,3500,1),this.tone(130,n,.26,`sine`,.65,36);break;case`reload`:this.tone(760,n,.035,`square`,.1,520),this.noise(n,.04,.14,2600,1.5);break;case`empty`:this.tone(180,n,.04,`square`,.14,130),this.noise(n,.03,.12,3e3,2);break;case`switch`:this.tone(520,n,.07,`triangle`,.14,760),this.noise(n,.04,.12,2200,1.5);break;case`bell`:this.tone(1568,n,.5,`triangle`,.15),this.tone(2093,n+.008,.42,`sine`,.09),this.tone(1568,n+.17,.55,`triangle`,.12),this.tone(2093,n+.178,.45,`sine`,.07)}}playJingle(){let e=this.ctx;if(!e)return;let t=.42,n=e.currentTime+.06,r=e=>n+e*t,i=[[e0.D5,0,.22],[e0.D5,.25,.22],[e0.D5,.5,.22],[e0.E5,.75,.22],[e0.D5,1,.45],[e0.A4,1.5,.22],[e0.C5,1.75,.22],[e0.D5,2,.22],[e0.D5,2.25,.22],[e0.D5,2.5,.22],[e0.Fs5,2.75,.22],[e0.E5,3,.45],[e0.D5,3.5,.22],[e0.C5,3.75,.22],[e0.A4,4,.22],[e0.C5,4.25,.22],[e0.D5,4.5,.45],[e0.D5,5,.95]];for(let[e,n,a]of i)this.tone(e,r(n),a*t,`triangle`,.26),this.tone(e*1.005,r(n),a*t*.8,`square`,.05);let a=[[e0.D3,0,.8],[e0.D3,1,.8],[e0.A2,2,.8],[e0.D3,3,.8],[e0.A2,4,.8],[e0.D3,5,1.25]];for(let[e,n,i]of a)this.tone(e,r(n),i*t,`sawtooth`,.11),this.tone(e/2,r(n),i*t,`sine`,.14);for(let e of[0,.75,1.5,2,2.75,3.5,4,4.75,5.5])this.kick(r(e),.42);for(let e of[.5,1.25,2.5,3.25,4.5,5.25,6])this.noise(r(e),.05,.14,3200,1.5)}buildVoice(e,t,n){let r=this.ctx;if(!r)return null;let i=t0[e],a=r.createOscillator();a.type=i.wave,a.frequency.value=i.base;let o=r.createOscillator();o.type=i.wave2,o.frequency.value=i.base*i.sub;let s=r.createGain();s.gain.value=i.mix2;let c=r.createBiquadFilter();c.type=`lowpass`,c.frequency.value=i.lp,c.Q.value=.6;let l=r.createGain();l.gain.value=1-i.trem*.5;let u=r.createGain();u.gain.value=0;let d=r.createOscillator();d.type=`sine`,d.frequency.value=i.tremHz;let f=r.createGain();f.gain.value=i.trem*.5,d.connect(f),f.connect(l.gain),a.connect(c),o.connect(s),s.connect(c),c.connect(l),l.connect(u);let p=null;n&&typeof r.createStereoPanner==`function`?(p=r.createStereoPanner(),u.connect(p),p.connect(t)):u.connect(t);let m=null,h=null,g=null;return i.nz>0&&this.loopBuf&&(m=r.createBufferSource(),m.buffer=this.loopBuf,m.loop=!0,h=r.createBiquadFilter(),h.type=`bandpass`,h.frequency.value=i.nzLp,h.Q.value=i.nzQ,g=r.createGain(),g.gain.value=0,m.connect(h),h.connect(g),g.connect(l)),a.start(),o.start(),d.start(),m&&m.start(),{kind:e,o1:a,o2:o,o2g:s,lp:c,trem:l,out:u,pan:p,lfo:d,lfoGain:f,nz:m,nzF:h,nzG:g}}disposeVoice(e){if(!e)return;let t=e=>{try{e.stop()}catch{}};t(e.o1),t(e.o2),t(e.lfo),e.nz&&t(e.nz);try{e.lp.disconnect(),e.o2g.disconnect(),e.trem.disconnect(),e.out.disconnect(),e.lfoGain.disconnect(),e.pan&&e.pan.disconnect(),e.nzF&&e.nzF.disconnect(),e.nzG&&e.nzG.disconnect()}catch{}}driveVoice(e,t,n,r,i,a){let o=t0[e.kind],s=Math.min(1,Math.abs(n)),c=o.base+t*o.range+s*o.range*.07;e.o1.frequency.setTargetAtTime(c,a,.07),e.o2.frequency.setTargetAtTime(c*o.sub,a,.07),e.lp.frequency.setTargetAtTime(o.lp+t*o.lpRange+s*o.lpRange*.15,a,.08),e.lfo.frequency.setTargetAtTime(o.tremHz+t*o.tremRange+s*o.tremRange*.15,a,.09),e.nzF&&e.nzF.frequency.setTargetAtTime(o.nzLp*(.75+.5*t+.2*s),a,.1),e.nzG&&e.nzG.gain.setTargetAtTime(r?o.nz*(.35+.65*t+.4*s)*i:0,a,.08),e.out.gain.setTargetAtTime(r?(o.vol+t*o.volRange+s*o.volRange*.25)*i:0,a,.09)}engineStart(e){this.ctx&&this.master&&(this.engine&&this.engine.kind===e||(this.disposeVoice(this.engine),this.engine=this.buildVoice(e,this.master,!1)),this.engOn=!0)}engineSet(e,t){let n=this.ctx;if(!n||!this.engine)return;let r=Math.min(1.2,Math.max(0,e));this.driveVoice(this.engine,r,t,this.engOn,1,n.currentTime)}engineStop(){this.engOn=!1;let e=this.ctx,t=this.engine;if(this.engine=null,!t||!e)return;let n=e.currentTime;t.out.gain.setTargetAtTime(0,n,.08),t.nzG&&t.nzG.gain.setTargetAtTime(0,n,.08),window.setTimeout(()=>this.disposeVoice(t),450)}updateTraffic(e,t,n,r){let i=this.ctx;if(!i||!this.master)return;let a=i.currentTime,o=Math.cos(r),s=-Math.sin(r),c=[];for(let r of e)for(let e of r){let r=e.x-t,i=e.z-n,a=Math.hypot(r,i);if(a>n0)continue;let l=a>.5?1/a:0;c.push({e,d:a,pan:(r*o+i*s)*l})}c.sort((e,t)=>e.d-t.d);let l=new Set,u=Math.min(c.length,i0);for(let e=0;e<u;e++){let{e:t,d:n,pan:r}=c[e],i=this.trafficVoices.get(t.key);if(i&&i.kind!==t.kind&&(this.disposeVoice(i),this.trafficVoices.delete(t.key),i=void 0),!i){let e=this.buildVoice(t.kind,this.master,!0);if(!e)continue;this.trafficVoices.set(t.key,e),i=e}l.add(i);let o=Math.max(0,1-n/n0),s=o*o*r0,u=Math.min(1,Math.max(0,t.speed/Math.max(1,t.top)));this.driveVoice(i,u,.35,!0,s,a),i.pan&&i.pan.pan.setTargetAtTime(Math.max(-.85,Math.min(.85,r*.85)),a,.08)}for(let e of this.trafficVoices.values())l.has(e)||(e.out.gain.setTargetAtTime(0,a,.12),e.nzG&&e.nzG.gain.setTargetAtTime(0,a,.12))}ensureWind(){let e=this.ctx;if(!e||!this.master||!this.loopBuf||this.wind)return;let t=e.createBufferSource();t.buffer=this.loopBuf,t.loop=!0;let n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=320,n.Q.value=.5;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=1100,r.Q.value=.5;let i=e.createGain();i.gain.value=0;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=950,a.Q.value=1.1;let o=e.createGain();o.gain.value=0,t.connect(n),n.connect(r),r.connect(i),i.connect(this.master),n.connect(a),a.connect(o),o.connect(this.master),t.start(0,1.1),this.wind={src:t,hp:n,lp:r,g:i,bp:a,g2:o}}updateWind(e,t){let n=this.ctx;if(!n)return;this.ensureWind();let r=this.wind;if(!r)return;let i=Math.max(0,Math.min(2,t)),a=n.currentTime,o=.74+.18*Math.sin(e*.37)+.12*Math.sin(e*.83+1.7)+.06*Math.sin(e*1.7+.6);r.g.gain.setTargetAtTime((.05*i+.02*i*i)*o,a,.3),r.lp.frequency.setTargetAtTime(900+900*Math.min(1.2,i)+150*Math.sin(e*.31),a,.3),r.bp.frequency.setTargetAtTime(950+600*i,a,.3),r.g2.gain.setTargetAtTime(Math.max(0,i-.6)*.035*o,a,.3)}footstep(e,t=1,n=!1){let r=this.ctx;if(!r||!this.master)return;let i=r.currentTime+.004,a=.86+Math.random()*.28;switch(e){case`concrete`:this.noise(i,.055,.17*t,1900*a,1.1),this.tone(122*a,i,.055,`sine`,.15*t,68);break;case`grass`:this.noise(i,.12,.1*t,640*a,.5,480*a),this.noise(i+.02,.07,.06*t,1550*a,.8),this.tone(92,i,.06,`sine`,.06*t,55);break;case`dirt`:this.noise(i,.09,.14*t,840*a,.7,560*a),this.tone(88,i,.07,`sine`,.09*t,50);break;case`sand`:this.noise(i,.15,.12*t,1300*a,.4,700*a),this.noise(i+.03,.09,.07*t,660*a,.6);break;case`gravel`:this.noise(i,.075,.15*t,1050*a,.8),this.noise(i+.025,.055,.1*t,2450*a,1.4),this.tone(96,i,.05,`sine`,.075*t,60)}n&&(this.tone(84,i,.13,`sine`,.24*t,40),this.noise(i,.085,.12*t,700,.6))}};function o0(e,t,n){return e<t?t:e>n?n:e}function U(e,t,n,r){return e+(t-e)*(1-Math.exp(-n*r))}function s0(e,t,n,r){let i=(t-e)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),e+i*(1-Math.exp(-n*r))}function c0(e,t,n){let r=!1;for(let i=0;i<n.length;i++){let a=n[i],o=o0(e.x,a.minX,a.maxX),s=o0(e.z,a.minZ,a.maxZ),c=e.x-o,l=e.z-s,u=c*c+l*l;if(!(u>=t*t)){if(r=!0,u>1e-6){let n=Math.sqrt(u),r=t-n;e.x+=c/n*r,e.z+=l/n*r}else{let n=e.x-a.minX,r=a.maxX-e.x,i=e.z-a.minZ,o=a.maxZ-e.z,s=Math.min(n,r,i,o);s===n?e.x=a.minX-t:s===r?e.x=a.maxX+t:e.z=s===i?a.minZ-t:a.maxZ+t}}}return r}function l0(e,t,n,r,i,a){let o=0,s=a;if(Math.abs(n)<1e-8){if(e<i.minX||e>i.maxX)return 1/0}else{let t=(i.minX-e)/n,r=(i.maxX-e)/n;if(t>r){let e=t;t=r,r=e}if(t>o&&(o=t),r<s&&(s=r),o>s)return 1/0}if(Math.abs(r)<1e-8){if(t<i.minZ||t>i.maxZ)return 1/0}else{let e=(i.minZ-t)/r,n=(i.maxZ-t)/r;if(e>n){let t=e;e=n,n=t}if(e>o&&(o=e),n<s&&(s=n),o>s)return 1/0}return o}function u0(e,t,n,r,i,a,o,s,c,l){let u=e-o,d=t-s,f=n-c,p=u*r+d*i+f*a,m=u*u+d*d+f*f-l*l;if(m>0&&p>0)return 1/0;let h=p*p-m;if(h<0)return 1/0;let g=-p-Math.sqrt(h);return g<0?0:g}function d0(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function f0(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function p0(e,t=!1){let n=new dl(e);return n.colorSpace=Ct,n.anisotropy=4,t&&(n.wrapS=l,n.wrapT=l),n}function m0(){let e=new rl(new Uint8Array([72,132,198,255]),4,1,re);return e.minFilter=f,e.magFilter=f,e.needsUpdate=!0,e}function h0(){let[e,t]=f0(64,512),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`#27489e`),n.addColorStop(.3,`#6b7fd2`),n.addColorStop(.48,`#f09c5e`),n.addColorStop(.6,`#ffd08a`),n.addColorStop(.78,`#ffb877`),n.addColorStop(1,`#e08a52`),t.fillStyle=n,t.fillRect(0,0,64,512);let r=p0(e);return r.wrapS=l,r}function g0(){let[e,t]=f0(128,128),n=t.createRadialGradient(64,64,2,64,64,64);return n.addColorStop(0,`rgba(255,255,240,1)`),n.addColorStop(.25,`rgba(255,235,180,0.75)`),n.addColorStop(.6,`rgba(255,190,110,0.25)`),n.addColorStop(1,`rgba(255,170,80,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),p0(e)}var _0=2048,W=_0/480,G=e=>(e+240)*W,v0=192;function y0(){let[e,t]=f0(_0,_0),n=d0(77),r=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(G(e),G(n),(r-e)*W,(i-n)*W)},i=(e,n,r,i,a=r)=>{t.fillStyle=i,t.beginPath(),t.ellipse(G(e),G(n),r*W,a*W,0,0,Math.PI*2),t.fill()};r(-240,-240,240,240,`#c9a97f`);for(let e=0;e<2e4;e++){t.fillStyle=n()<.5?`rgba(90,60,30,0.06)`:`rgba(255,240,210,0.06)`;let e=1+n()*3;t.fillRect(n()*_0,n()*_0,e,e)}r(-216,-216,-122.5,-122.5,`#39415c`),r(-190,-190,-150,-150,`#4a5578`),i(-140,-198,7,`#2a6f97`),t.strokeStyle=`#7fb8d8`,t.lineWidth=2,t.beginPath(),t.arc(G(-140),G(-198),7*W,0,Math.PI*2),t.stroke(),r(-101.5,-216,-10.5,-122.5,`#4f7d4a`),r(-66,-150,-46,-122.5,`#8d8a80`),r(-80,-176,-32,-150,`#8d8a80`),r(-79,-186,-33,-176,`#123326`),r(10.5,-216,101.5,-122.5,`#6f757d`),i(76,-186,15,`#8a9098`),t.strokeStyle=`#ffd93d`,t.lineWidth=2,t.beginPath(),t.arc(G(76),G(-186),14*W,0,Math.PI*2),t.stroke(),r(13,-204,53,-176,`#7c828a`),r(12,-169,42,-137,`#62686f`),r(122.5,-216,v0,-122.5,`#848a91`),r(129,-208,191,-170,`#747a82`),r(123.5,-164,131.5,-132,`#9aa0a8`),i(158,-145,20.5,`#343941`,18.5),i(158,-145,15,`#5a8f52`,13.5),t.strokeStyle=`rgba(255,255,255,0.35)`,t.lineWidth=1.5,t.setLineDash([2.2*W,2.2*W]),t.beginPath(),t.ellipse(G(158),G(-145),17.75*W,16*W,0,0,Math.PI*2),t.stroke(),t.setLineDash([]),r(-216,-101.5,-122.5,-10.5,`#cbb88f`),r(-192,-78,-150,-42,`#b9a67e`),r(-151,-80,-125,-40,`#ddcaa2`),i(-143,-48,3.4,`#8fd0e6`),i(-143,-72,3.4,`#8fd0e6`),r(-216,10.5,-122.5,101.5,`#5f8a50`),r(-200,14,-140,52,`#e3cfa8`),r(-174,52,-166,60,`#e3cfa8`),i(-170,78,20,`#4a7a44`),i(-186,88,4.5,`#2a6f97`),r(-216,122.5,-122.5,216,`#8b95a1`),i(-160,160,20,`#2f6fd6`),i(-160,160,9,`#4a86ea`),t.strokeStyle=`rgba(255,255,255,0.45)`,t.lineWidth=2,t.beginPath(),t.arc(G(-160),G(160),15*W,0,Math.PI*2),t.stroke(),r(-101.5,122.5,-10.5,216,`#b9a37a`),r(-80,130,-32,172,`#cdb78a`),r(-25,138,-12,168,`#d9c56a`),t.fillStyle=`#1b1b1b`;for(let e=140;e<168;e+=4)t.save(),t.translate(G(-25),G(e)),t.rotate(-.5),t.fillRect(0,0,.7*W,5*W),t.restore();r(-86,180,-26,208,`#d3c096`),r(10.5,122.5,101.5,216,`#4f8a4f`),i(56,171,36,`#62a85c`,29.5),t.save(),t.beginPath(),t.ellipse(G(56),G(171),35*W,28.5*W,0,0,Math.PI*2),t.clip();for(let e=22;e<92;e+=8)t.fillStyle=`rgba(255,255,255,0.07)`,t.fillRect(G(e),G(138),4*W,66*W);t.restore(),r(54.4,163.5,57.6,178.5,`#d9b877`),t.strokeStyle=`rgba(255,255,255,0.75)`,t.lineWidth=1.5,t.beginPath(),t.moveTo(G(54.4),G(166.5)),t.lineTo(G(57.6),G(166.5)),t.moveTo(G(54.4),G(175.5)),t.lineTo(G(57.6),G(175.5)),t.stroke(),r(122.5,-101.5,v0,-10.5,`#b8b5aa`),r(122.5,10.5,v0,101.5,`#b8b5aa`),r(122.5,122.5,v0,216,`#b8b5aa`),r(148,-96,151,-16,`#a5a298`),r(148,16,151,96,`#a5a298`),r(146,126,149,212,`#a5a298`);let a=(e,n,r,i)=>{if(t.fillStyle=`#ddc9a2`,t.fillRect(G(e),G(n),(r-e)*W,(i-n)*W),t.strokeStyle=`rgba(120,90,60,0.28)`,t.lineWidth=1.5,Math.abs(r-e)>Math.abs(i-n))for(let a=Math.ceil(e/2)*2;a<r;a+=2)t.beginPath(),t.moveTo(G(a),G(n)),t.lineTo(G(a),G(i)),t.stroke();else for(let a=Math.ceil(n/2)*2;a<i;a+=2)t.beginPath(),t.moveTo(G(e),G(a)),t.lineTo(G(r),G(a)),t.stroke()};a(-240,7,v0,10.5),a(-240,-10.5,v0,-7),a(6,-240,9.5,240),a(-9.5,-240,-6,240),a(-240,101.5,v0,105),a(-240,119,v0,122.5),a(-240,-105,v0,-101.5),a(-240,-122.5,v0,-119),a(101.5,-240,105,240),a(119,-240,122.5,240),a(-105,-240,-101.5,240),a(-122.5,-240,-119,240);let o=t.createLinearGradient(G(v0),0,G(240),0);o.addColorStop(0,`#2f82ad`),o.addColorStop(.45,`#227099`),o.addColorStop(1,`#174f78`),t.fillStyle=o,t.fillRect(G(v0),0,_0-G(v0),_0);for(let e=0;e<320;e++){let e=-240+n()*480,r=193.4+n()*45,i=2+n()*7;t.strokeStyle=n()<.5?`rgba(255,255,255,0.16)`:`rgba(8,36,64,0.25)`,t.lineWidth=1.5+n()*1.5,t.beginPath(),t.moveTo(G(r),G(e)),t.quadraticCurveTo(G(r+i/2),G(e-.8),G(r+i),G(e)),t.stroke()}t.fillStyle=`rgba(232,247,255,0.6)`,t.fillRect(G(v0),0,1.3*W,_0),r(190,-240,v0,240,`#d9d6cc`),r(190,-240,190.5,240,`#b0aca0`);let s=(e,r,i,a)=>{t.fillStyle=`#3f434c`,t.fillRect(G(e),G(r),(i-e)*W,(a-r)*W);let o=(i-e)*(a-r),s=Math.round(o*.62);for(let o=0;o<s;o++){t.fillStyle=n()<.5?`rgba(0,0,0,0.10)`:`rgba(255,255,255,0.045)`;let o=1+n()*2.5;t.fillRect(G(e)+n()*(i-e)*W,G(r)+n()*(a-r)*W,o,o)}};s(-240,105,v0,119),s(-240,-119,v0,-105),s(105,-240,119,240),s(-119,-240,-105,240),s(-240,-7,v0,7),s(-6,-240,6,240),t.fillStyle=`#efdfc0`,t.fillRect(G(-240),G(7)-3,432*W,4),t.fillRect(G(-240),G(-7)-1,432*W,4),t.fillRect(G(-240),G(105)-3,432*W,4),t.fillRect(G(-240),G(119)-1,432*W,4),t.fillRect(G(-240),G(-119)-3,432*W,4),t.fillRect(G(-240),G(-105)-1,432*W,4);for(let e of[-119,-105,105,119])t.fillRect(G(e)-2,-3,4,2054);t.fillRect(G(6)-3,-3,4,2054),t.fillRect(G(-6)-1,-3,4,2054),t.fillStyle=`rgba(255,215,107,0.9)`;for(let e=-236;e<190;e+=6)Math.abs(e)<17||Math.abs(Math.abs(e)-112)<8||t.fillRect(G(e),G(-.18),3*W,.36*W);for(let e=-236;e<236;e+=6)Math.abs(e)<17||Math.abs(Math.abs(e)-112)<8||t.fillRect(G(-.18),G(e),.36*W,3*W);for(let e of[-112,112])for(let n=-236;n<190;n+=6)Math.abs(n)<9||Math.abs(Math.abs(n)-112)<9||t.fillRect(G(n),G(e-.18),3*W,.36*W);for(let e of[-112,112])for(let n=-236;n<236;n+=6)Math.abs(n)<9||Math.abs(Math.abs(n)-112)<9||t.fillRect(G(e-.18),G(n),.36*W,3*W);let c=e=>{t.fillStyle=`rgba(245,240,225,0.9)`;for(let n=-6.1;n<6;n+=1.45)t.fillRect(G(e),G(n),3.6*W,.75*W)},l=e=>{t.fillStyle=`rgba(245,240,225,0.9)`;for(let n=-5.1;n<5;n+=1.45)t.fillRect(G(n),G(e),.75*W,3.6*W)};c(11.2),c(-14.8),l(11.2),l(-14.8);let u=G(0),d=G(0),f=t.createRadialGradient(u,d,10,u,d,16*W);f.addColorStop(0,`#e6bb82`),f.addColorStop(1,`#cc9359`),t.fillStyle=f,t.beginPath(),t.arc(u,d,16*W,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(240,205,150,0.85)`,t.lineWidth=.42*W;for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.beginPath(),t.moveTo(u+Math.cos(n)*5.6*W,d+Math.sin(n)*5.6*W),t.lineTo(u+Math.cos(n)*11.4*W,d+Math.sin(n)*11.4*W),t.stroke()}t.strokeStyle=`rgba(165,110,60,0.55)`,t.lineWidth=.5*W;for(let e of[5.2,11.6,15.5])t.beginPath(),t.arc(u,d,e*W,0,Math.PI*2),t.stroke();t.fillStyle=`#efcb92`,t.beginPath(),t.arc(u,d,5*W,0,Math.PI*2),t.fill(),t.strokeStyle=`#b07a41`,t.lineWidth=.45*W,t.stroke(),t.fillStyle=`rgba(255,201,60,0.9)`,t.beginPath(),t.arc(u,d,2.1*W,0,Math.PI*2),t.fill(),t.fillStyle=`#ff922e`;for(let e=0;e<28;e++){let n=e/28*Math.PI*2;t.beginPath(),t.arc(u+Math.cos(n)*13.9*W,d+Math.sin(n)*13.9*W,.45*W,0,Math.PI*2),t.fill()}let p=p0(e);return p.anisotropy=8,p}var b0=[`#e07a5f`,`#e9b44c`,`#3ea391`,`#d9779f`,`#7fb3d5`,`#efe0c2`,`#9bc48d`,`#b48ecb`,`#c96f4a`,`#a8c256`,`#f2a65a`,`#6fb3a0`];function x0(e,t){let n=d0(t),[r,i]=f0(160,160);i.fillStyle=e,i.fillRect(0,0,160,160);let a=i.createLinearGradient(0,0,0,160);a.addColorStop(0,`rgba(255,255,255,0.14)`),a.addColorStop(.6,`rgba(255,255,255,0)`),a.addColorStop(1,`rgba(0,0,0,0.16)`),i.fillStyle=a,i.fillRect(0,0,160,160),i.fillStyle=`rgba(0,0,0,0.16)`,i.fillRect(0,154,160,6),i.fillStyle=`rgba(255,255,255,0.10)`,i.fillRect(0,0,160,2);let o=(e,t,r,a)=>{i.fillStyle=`#3a2d24`,i.fillRect(e-3,t-3,r+6,a+6);let o=n()<.45;if(o){let e=i.createLinearGradient(0,t,0,t+a);e.addColorStop(0,`#ffe2a0`),e.addColorStop(1,`#f0a94e`),i.fillStyle=e}else i.fillStyle=`#25313d`;i.fillRect(e,t,r,a),o||(i.fillStyle=`rgba(160,200,230,0.16)`,i.beginPath(),i.moveTo(e,t+a*.65),i.lineTo(e+r,t),i.lineTo(e+r,t+a*.3),i.lineTo(e,t+a),i.closePath(),i.fill()),i.fillStyle=`#3a2d24`,i.fillRect(e+r/2-1,t,2,a),i.fillRect(e,t+a/2-1,r,2),i.fillStyle=`rgba(0,0,0,0.28)`,i.fillRect(e-5,t+a+3,r+10,3)};if(o(26,26,36,64),o(98,26,36,64),n()<.5){i.fillStyle=`rgba(0,0,0,0.14)`,i.fillRect(14,104,132,22),i.strokeStyle=`rgba(40,28,20,0.6)`,i.lineWidth=2,i.beginPath(),i.moveTo(14,104),i.lineTo(146,104),i.stroke();for(let e=18;e<=142;e+=9)i.beginPath(),i.moveTo(e,104),i.lineTo(e,126),i.stroke()}if(n()<.45){let e=n()<.5?66:10;i.fillStyle=`#cfd4d8`,i.fillRect(e,112,22,16),i.fillStyle=`#8f979c`;for(let t=0;t<4;t++)i.fillRect(e+2,114+t*3.5,18,1.5)}return p0(r,!0)}function K(e,t,n,r,i,a,o,s={}){let c=s.weight??900,l=s.font??`Impact, 'Arial Black', 'Segoe UI', sans-serif`;e.textAlign=s.align??`center`,e.textBaseline=`middle`;let u=a;do e.font=`${c} ${u}px ${l}`,u-=4;while(e.measureText(t).width>i&&u>18);s.stroke&&(e.lineJoin=`round`,e.lineWidth=s.lw??10,e.strokeStyle=s.stroke,e.strokeText(t,n,r)),e.fillStyle=o,e.fillText(t,n,r)}function S0(e){let[t,n]=f0(1024,512),r=d0(e.length*991+5);switch(e){case`mota`:{let e=n.createLinearGradient(0,0,1024,512);e.addColorStop(0,`#0e8f9c`),e.addColorStop(1,`#12b3a6`),n.fillStyle=e,n.fillRect(0,0,1024,512),n.save(),n.translate(760,260),n.fillStyle=`rgba(255,214,64,0.85)`;for(let e=0;e<12;e++)n.rotate(Math.PI/6),n.beginPath(),n.moveTo(0,0),n.lineTo(360,-34),n.lineTo(360,34),n.closePath(),n.fill();n.restore(),n.fillStyle=`#17323a`,n.beginPath(),n.arc(790,232,128,0,Math.PI*2),n.fill(),n.fillStyle=`#f2c9a0`,n.beginPath(),n.arc(790,232,112,0,Math.PI*2),n.fill(),n.fillStyle=`#1d1d1d`,n.beginPath(),n.ellipse(790,292,74,30,0,0,Math.PI*2),n.fill(),n.fillStyle=`#f2c9a0`,n.beginPath(),n.arc(790,274,22,0,Math.PI*2),n.fill(),n.fillStyle=`#1d1d1d`,n.fillRect(700,196,180,30),n.fillStyle=`#f2c9a0`,n.fillRect(714,206,62,22),n.fillRect(804,206,62,22),n.fillStyle=`#17323a`,n.fillRect(718,210,24,14),n.fillRect(838,210,24,14),K(n,`MOTA TELECOM`,380,180,680,128,`#ffd93d`,{stroke:`#0a3a40`,lw:18}),K(n,`GHOP GHOP 6G — SABSE TEZ, SABSE GHOP!`,430,300,660,46,`#ffffff`,{stroke:`#0a3a40`,lw:8}),K(n,`MOTA BHAI KE LIYE SAB KUCH GHOP`,430,388,640,36,`#d8fff9`,{weight:800,font:`'Segoe UI', sans-serif`}),n.strokeStyle=`#ffd93d`,n.lineWidth=9,n.beginPath(),n.moveTo(120,460),n.lineTo(190,330),n.lineTo(260,460),n.moveTo(140,420),n.lineTo(240,420),n.stroke(),n.beginPath(),n.arc(190,316,30,Math.PI*1.15,Math.PI*1.85),n.stroke(),n.beginPath(),n.arc(190,316,54,Math.PI*1.15,Math.PI*1.85),n.stroke();break}case`nividiya`:n.fillStyle=`#0c1a0f`,n.fillRect(0,0,1024,512);for(let e=0;e<60;e++)n.fillStyle=`rgba(118,185,0,${.05+r()*.1})`,n.fillRect(r()*1024,r()*512,2+r()*5,2+r()*5);n.fillStyle=`#76b900`,n.fillRect(50,60,150,150),K(n,`N`,125,138,130,130,`#0c1a0f`,{font:`'Segoe UI', sans-serif`}),K(n,`NIVIDIYA`,620,140,700,150,`#76b900`,{stroke:`#04120a`,lw:14}),K(n,`AI KA ASLI DAD`,620,286,700,86,`#ffffff`,{stroke:`#04120a`,lw:10}),K(n,`vada-pav shaped chips • 100% ghop`,620,378,720,36,`#b9e37f`,{weight:800,font:`'Segoe UI', sans-serif`}),K(n,`The more you buy, the more you save, beta.`,512,458,900,34,`#e9ffd0`,{weight:700,font:`'Segoe UI', sans-serif`});break;case`tuskx`:n.fillStyle=`#0e1018`,n.fillRect(0,0,1024,512);for(let e=0;e<120;e++)n.fillStyle=`rgba(255,255,255,${.25+r()*.6})`,n.fillRect(r()*1024,r()*512,2.2,2.2);n.save(),n.translate(160,250),n.rotate(-.5),n.fillStyle=`#f4f4f4`,n.beginPath(),n.ellipse(0,0,42,130,0,0,Math.PI*2),n.fill(),n.fillStyle=`#e33b2e`,n.beginPath(),n.moveTo(-42,-80),n.quadraticCurveTo(0,-190,42,-80),n.closePath(),n.fill(),n.fillStyle=`#e33b2e`,n.beginPath(),n.moveTo(-40,70),n.lineTo(-86,150),n.lineTo(-36,120),n.closePath(),n.fill(),n.beginPath(),n.moveTo(40,70),n.lineTo(86,150),n.lineTo(36,120),n.closePath(),n.fill(),n.fillStyle=`#7fd4ff`,n.beginPath(),n.arc(0,-20,20,0,Math.PI*2),n.fill(),n.fillStyle=`#ffb02e`,n.beginPath(),n.moveTo(-26,128),n.quadraticCurveTo(0,250,26,128),n.closePath(),n.fill(),n.restore(),K(n,`TUSKX`,650,150,620,170,`#ffffff`,{stroke:`#3d4a5c`,lw:14}),K(n,`MARS PE GHOP GHOP!`,650,300,660,78,`#ff8a2a`,{stroke:`#2a1200`,lw:10}),K(n,`Book your seat: sirf 1 Ĝ$ · 3AM launch`,650,392,640,34,`#9fd8ff`,{weight:800,font:`'Segoe UI', sans-serif`}),K(n,`ELON RUSK APPROVED (he posted it himself)`,512,462,880,28,`#c9c9d6`,{weight:700,font:`'Segoe UI', sans-serif`});break;case`duck`:n.fillStyle=`#12234a`,n.fillRect(0,0,1024,512),n.strokeStyle=`#e8b53a`,n.lineWidth=14,n.strokeRect(18,18,988,476),n.fillStyle=`#ffb02e`,n.beginPath(),n.arc(160,250,96,0,Math.PI*2),n.fill(),n.fillStyle=`#f5d76e`,n.beginPath(),n.ellipse(180,170,100,46,-.25,0,Math.PI*2),n.fill(),n.fillStyle=`#ff8a1f`,n.beginPath(),n.ellipse(252,270,54,26,.1,0,Math.PI*2),n.fill(),n.fillStyle=`#14161a`,n.fillRect(136,212,30,26),n.fillRect(190,206,30,26),K(n,`DUCK TOWER`,650,150,660,130,`#f2c14e`,{stroke:`#0a1226`,lw:16}),K(n,`YOU'RE FIRED!`,650,286,600,82,`#ffffff`,{stroke:`#0a1226`,lw:10}),K(n,`Make the Pond Great Again`,650,384,640,40,`#ffd98a`,{weight:800,font:`'Segoe UI', sans-serif`}),K(n,`Penthouse · wall included · pond not included`,512,460,860,28,`#9fb6e6`,{weight:700,font:`'Segoe UI', sans-serif`});break;case`bank`:n.fillStyle=`#4c1d6e`,n.fillRect(0,0,1024,512),n.fillStyle=`rgba(255,201,60,0.14)`;for(let e=-2;e<8;e++)n.save(),n.translate(e*170,0),n.rotate(.35),n.fillRect(0,-100,52,800),n.restore();n.fillStyle=`#ffc93c`,n.beginPath(),n.arc(130,250,86,0,Math.PI*2),n.fill(),n.strokeStyle=`#8a5a08`,n.lineWidth=8,n.stroke(),K(n,`Ĝ$`,130,258,120,92,`#5b3200`,{font:`'Segoe UI', sans-serif`}),K(n,`GHOP GHOP BANK`,600,160,760,118,`#ffd93d`,{stroke:`#2e1047`,lw:16}),K(n,`100% BIG BOSS TRUSTED`,600,296,720,64,`#ffffff`,{stroke:`#2e1047`,lw:10}),K(n,`Aapka ghop, hamara ghop.`,600,392,620,40,`#ffe9a8`,{weight:800,font:`'Segoe UI', sans-serif`});break;case`tapri`:{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#43290f`),e.addColorStop(1,`#2a1708`),n.fillStyle=e,n.fillRect(0,0,1024,512),n.strokeStyle=`#ffc93c`,n.lineWidth=16,n.strokeRect(14,14,996,484),K(n,`PAPA JACK CHAI`,512,180,900,150,`#ffcf4a`,{stroke:`#190c02`,lw:18}),K(n,`9 LIVES · 1 TASTE`,512,344,820,84,`#ffffff`,{stroke:`#190c02`,lw:12}),K(n,`☕ kadak · ghop ghop special ☕`,512,448,760,38,`#ffb877`,{weight:800,font:`'Segoe UI', sans-serif`});break}case`port`:n.fillStyle=`#0b3f66`,n.fillRect(0,0,1024,512),n.fillStyle=`rgba(255,255,255,0.08)`;for(let e=0;e<9;e++)n.fillRect(0,60+e*52,1024,20);K(n,`GHOTAM PORT`,512,190,920,150,`#ffffff`,{stroke:`#041e33`,lw:16}),K(n,`EVERYTHING FROM LIGHTHOUSE TO LOO`,512,340,900,56,`#ffd93d`,{stroke:`#041e33`,lw:10}),K(n,`GHOP GHOP CITY KA GATEWAY`,512,438,700,40,`#a8dcff`,{weight:800,font:`'Segoe UI', sans-serif`});break;case`bulldozer`:n.fillStyle=`#ffd93d`,n.fillRect(0,0,1024,512),n.fillStyle=`#1b1b1b`;for(let e=0;e<14;e++)n.save(),n.translate(e*84-40,-60),n.rotate(-.5),n.fillRect(0,0,34,700),n.restore();n.fillStyle=`#ffd93d`,n.fillRect(70,120,884,272),n.strokeStyle=`#1b1b1b`,n.lineWidth=12,n.strokeRect(70,120,884,272),K(n,`BULLDOZER CHOWK`,512,214,820,112,`#1b1b1b`),K(n,`YOGI ZI KE ASHIRWAD SE`,512,330,760,58,`#c81e1e`);break;case`sarkar`:n.fillStyle=`#efe3c8`,n.fillRect(0,0,1024,512),n.fillStyle=`#ff9933`,n.fillRect(0,0,1024,62),n.fillStyle=`#138808`,n.fillRect(0,450,1024,62),n.strokeStyle=`#1b3a6b`,n.lineWidth=8,n.beginPath(),n.arc(112,256,56,0,Math.PI*2),n.stroke();for(let e=0;e<12;e++){let t=e/12*Math.PI*2;n.beginPath(),n.moveTo(112,256),n.lineTo(112+Math.cos(t)*56,256+Math.sin(t)*56),n.lineWidth=4,n.stroke()}K(n,`SARKAR CHOWK`,590,150,760,140,`#1b3a6b`,{stroke:`#ffffff`,lw:14}),K(n,`MODI ZI & YOGI ZI`,590,286,740,74,`#c81e1e`,{stroke:`#ffffff`,lw:10}),K(n,`VIKAS KARO, GHOP KARO!`,590,386,760,50,`#0d5c2f`,{weight:900,font:`'Segoe UI', sans-serif`});break;case`suckercuck`:{let e=n.createLinearGradient(0,0,1024,512);e.addColorStop(0,`#1877f2`),e.addColorStop(1,`#0d55c4`),n.fillStyle=e,n.fillRect(0,0,1024,512),n.fillStyle=`rgba(255,255,255,0.08)`;for(let e=0;e<8;e++)n.beginPath(),n.arc(60+e*150,e%2?440:70,90+e%3*24,0,Math.PI*2),n.fill();n.fillStyle=`#ffffff`,n.beginPath(),n.arc(112,250,78,0,Math.PI*2),n.fill(),K(n,`f`,112,256,140,150,`#1877f2`,{font:`Georgia, 'Times New Roman', serif`}),K(n,`GHOP BOOK`,610,150,720,140,`#ffffff`,{stroke:`#0b3d8a`,lw:14}),K(n,`SUCKERCUCK META MOHALLA`,620,290,720,58,`#ffffff`,{stroke:`#0b3d8a`,lw:10}),K(n,`CONNECT THE GHOP`,620,384,640,48,`#cfe4ff`,{weight:900,font:`'Segoe UI', sans-serif`}),K(n,`move fast and break your feed`,512,462,760,30,`#dbe9ff`,{weight:700,font:`'Segoe UI', sans-serif`});break}case`bhotmota`:{let e=n.createLinearGradient(0,0,1024,512);e.addColorStop(0,`#8e2358`),e.addColorStop(1,`#d1477f`),n.fillStyle=e,n.fillRect(0,0,1024,512),n.strokeStyle=`#ffd76b`,n.lineWidth=14,n.strokeRect(14,14,996,484),n.strokeStyle=`#ffd76b`,n.lineWidth=16,n.beginPath(),n.arc(112,250,52,0,Math.PI*2),n.stroke(),n.fillStyle=`#fff4c4`,n.beginPath(),n.moveTo(112,176),n.lineTo(140,210),n.lineTo(112,244),n.lineTo(84,210),n.closePath(),n.fill(),K(n,`BHOT MOTA MAHAL`,610,140,740,124,`#ffd76b`,{stroke:`#4a0f2a`,lw:14}),K(n,`VANTARA VATIKA`,610,276,700,86,`#ffffff`,{stroke:`#4a0f2a`,lw:12}),K(n,`BHOT MOTA BHAI KI SHAADI SPECIAL`,512,372,900,44,`#ffe9a8`,{stroke:`#4a0f2a`,lw:8,weight:900,font:`'Segoe UI', sans-serif`}),K(n,`Zoo · Gifts · 24-karat everything`,512,448,760,34,`#ffd0e0`,{weight:800,font:`'Segoe UI', sans-serif`});break}case`stadium`:{let e=n.createLinearGradient(0,0,0,512);e.addColorStop(0,`#0e5c2f`),e.addColorStop(1,`#127a3d`),n.fillStyle=e,n.fillRect(0,0,1024,512),n.strokeStyle=`rgba(255,255,255,0.14)`,n.lineWidth=10;for(let e of[120,170,220])n.beginPath(),n.ellipse(512,256,e*2.1,e,0,0,Math.PI*2),n.stroke();n.fillStyle=`#c81e1e`,n.beginPath(),n.arc(112,256,60,0,Math.PI*2),n.fill(),n.strokeStyle=`#ffffff`,n.lineWidth=5,n.beginPath(),n.arc(112,256,44,-.9,.9),n.stroke(),n.beginPath(),n.arc(112,256,44,Math.PI-.9,Math.PI+.9),n.stroke(),K(n,`GHOP CRICKET STADIUM`,600,140,760,118,`#ffffff`,{stroke:`#063a1c`,lw:16}),K(n,`SHERU BHAI XI vs GHOP GOONS XI`,600,282,760,56,`#ffd93d`,{stroke:`#063a1c`,lw:10}),K(n,`60,000 GHOP FANS · 1 TURBAN`,600,376,720,48,`#e6ffe9`,{weight:900,font:`'Segoe UI', sans-serif`}),K(n,`Ticket: 2 Ĝ$ · Chai extra`,512,458,620,32,`#bfe9c8`,{weight:800,font:`'Segoe UI', sans-serif`})}}return p0(t)}function C0(e,t,n){let[r,i]=f0(512,96);return i.fillStyle=t,i.fillRect(0,0,512,96),i.strokeStyle=`rgba(255,255,255,0.65)`,i.lineWidth=5,i.strokeRect(6,6,500,84),K(i,e,256,52,470,52,n,{font:`'Segoe UI', sans-serif`}),p0(r)}function w0(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new as;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=T0(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=T0(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function T0(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?w:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ho(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var E0=null,ev=new Map;function q(e){let t=ev.get(e);return t||(E0||(E0=m0()),t=new lu({color:e,gradientMap:E0}),ev.set(e,t)),t}var tv=new Map;function J(e){let t=tv.get(e);return t||(t=new uc({color:e}),tv.set(e,t)),t}var Y=(e,t=10,n=8)=>new wl(e,t,n),X=(e,t,n)=>new hl(e,t,n),nv=(e,t,n=8)=>new gl(e,t,3,n),rv=(e,t,n=6)=>new yl(e,t,n),Z=(e,t,n,r=8)=>new vl(e,t,n,r),iv=(e,t,n=6,r=12)=>new Tl(e,t,n,r);function av(e){let t=new Map;for(let n of e){let e=n.g.clone(),r=n.p??[0,0,0],i=n.s??1,a=typeof i==`number`?new R(i,i,i):new R(i[0],i[1],i[2]),o=n.q??new En().setFromEuler(new ai(...n.r??[0,0,0]));e.applyMatrix4(new Sr().compose(new R(r[0],r[1],r[2]),o,a));let s=t.get(n.m);s?s.push(e):t.set(n.m,[e])}let n=new z;for(let[e,r]of t){if(r.length===1){let t=new B(r[0],e);t.castShadow=!0,n.add(t);continue}let t=w0(r,!1);if(t){let r=new B(t,e);r.castShadow=!0,n.add(r)}else for(let t of r){let r=new B(t,e);r.castShadow=!0,n.add(r)}}return n}function ov(e,t){let n=new z,r=new z;n.add(r);let i={root:n,body:r,head:new z,legL:new z,legR:new z,armL:new z,armR:new z,kind:e,phase:0,pose:`idle`,height:t},a=(e,t,n,r)=>{let i=new z;return i.position.set(t,n,0),i.add(av(r)),e.add(i),i};return{rig:i,mkLeg:(e,t,n)=>a(r,e,t,n),mkArm:(e,t,n)=>a(r,e,t,n),mkHead:(e,t)=>a(r,0,e,t),mkTail:(e,t,n,a)=>{let o=new z;return o.position.set(e,t,n),o.add(av(a)),r.add(o),i.tail=o,o}}}function sv(){let e=q(0xf7f4ec),t=q(0xe4decd),n=q(0xd8cfba),r=q(0xffffff),i=q(0xfbf8f1),a=q(0xfffdf8),o=q(0xd3c4a2),s=q(0xf3ead2),c=q(0xdccba6),l=q(0xc0aa80),u=q(0xe9d8c6),d=q(3351583),f=q(1776416),p=q(921621),m=q(0xe8b33a),h=q(0x9a6a16),{rig:g,mkLeg:_,mkArm:v,mkHead:y,mkTail:b}=ov(`sheru`,2.05);g.root.scale.setScalar(.85);let x=()=>[{g:nv(.155,.44),m:e,p:[0,-.42,0]},{g:Z(.165,.175,.09,10),m:t,p:[0,-.77,0]},{g:X(.26,.15,.42),m:f,p:[0,-.875,.07]},{g:X(.275,.045,.44),m:q(2894899),p:[0,-.925,.07]}];g.legL=_(-.2,.96,x()),g.legR=_(.2,.96,x());let S=()=>[{g:Y(.2,12,10),m:e,p:[0,.02,0],s:[1,.94,1]},{g:nv(.16,.3),m:e,p:[0,-.26,0]},{g:X(.31,.085,.32),m:t,p:[0,-.52,0]},{g:nv(.148,.1),m:e,p:[0,-.6,0]},{g:Y(.155,12,10),m:t,p:[0,-.74,.02],s:[1,.94,1.05]}];g.armL=v(-.52,1.66,S()),g.armR=v(.52,1.66,S());let C=av([{g:X(.78,.3,.46),m:e,p:[0,1,0]},{g:X(.86,.34,.48),m:e,p:[0,1.24,0]},{g:Y(.36,14,10),m:e,p:[0,1.28,.04],s:[1.18,.8,.72]},{g:X(.96,.56,.52),m:e,p:[0,1.5,0]},{g:Y(.17,10,8),m:e,p:[-.3,1.77,-.02],s:[1.25,.62,.95]},{g:Y(.17,10,8),m:e,p:[.3,1.77,-.02],s:[1.25,.62,.95]},{g:X(.26,.36,.05),m:r,p:[0,1.6,.262]},{g:X(.2,.46,.05),m:n,p:[-.175,1.59,.275],r:[0,0,.34]},{g:X(.2,.46,.05),m:n,p:[.175,1.59,.275],r:[0,0,-.34]},{g:X(.34,.036,.05),m,p:[0,1.74,.29]},{g:X(.1,.036,.05),m,p:[-.15,1.722,.288],r:[0,0,-.42]},{g:X(.1,.036,.05),m,p:[.15,1.722,.288],r:[0,0,.42]},{g:Y(.032,8,6),m,p:[-.11,1.688,.31]},{g:Y(.032,8,6),m,p:[.11,1.688,.31]},{g:X(.13,.13,.055),m,p:[0,1.61,.31],r:[0,0,Math.PI/4]},{g:X(.064,.064,.03),m:h,p:[0,1.61,.342],r:[0,0,Math.PI/4]}]);g.body.add(C);let w=new R(0,1,0),T=[{g:Y(.32,14,12),m:i,p:[0,.08,.01],s:[1.03,.96,1]},{g:Y(.17,12,10),m:i,p:[-.155,-.03,.13],s:[.95,.9,1]},{g:Y(.17,12,10),m:i,p:[.155,-.03,.13],s:[.95,.9,1]},{g:Y(.1,10,8),m:i,p:[0,.075,.29],s:[.9,.9,.85]},{g:Y(.125,12,10),m:a,p:[-.105,-.05,.3],s:[1.15,.92,.82]},{g:Y(.125,12,10),m:a,p:[.105,-.05,.3],s:[1.15,.92,.82]},{g:Y(.105,12,10),m:a,p:[0,-.18,.26],s:[1.2,.7,.85]},{g:Y(.075,12,10),m:d,p:[0,.02,.405],s:[1.3,.82,.8]},{g:X(.015,.06,.028),m:d,p:[0,-.036,.392],r:[.15,0,0]},{g:X(.09,.022,.028),m:d,p:[0,-.104,.378],r:[.2,0,0]},{g:X(.085,.022,.028),m:d,p:[-.076,-.092,.364],r:[.2,0,-.36]},{g:X(.085,.022,.028),m:d,p:[.076,-.085,.364],r:[.2,0,.36]},{g:Y(.088,10,8),m:i,p:[-.255,.295,-.015],s:[1,1.05,.6],r:[0,0,.36]},{g:Y(.088,10,8),m:i,p:[.255,.295,-.015],s:[1,1.05,.6],r:[0,0,-.36]},{g:Y(.048,8,6),m:u,p:[-.26,.3,.025],s:[1,1.05,.5],r:[0,0,.36]},{g:Y(.048,8,6),m:u,p:[.26,.3,.025],s:[1,1.05,.5],r:[0,0,-.36]},{g:Y(.1,10,8),m:o,p:[-.145,.275,.235],s:[1.18,.36,.7],r:[0,0,-.34]},{g:Y(.1,10,8),m:o,p:[.145,.275,.235],s:[1.18,.36,.7],r:[0,0,.34]},{g:Y(.122,14,10),m,p:[-.145,.15,.268],s:[1.22,.94,.2],r:[0,-.17,0]},{g:Y(.122,14,10),m,p:[.145,.15,.268],s:[1.22,.94,.2],r:[0,.17,0]},{g:Y(.108,14,10),m:p,p:[-.145,.15,.278],s:[1.22,.94,.22],r:[0,-.17,0]},{g:Y(.108,14,10),m:p,p:[.145,.15,.278],s:[1.22,.94,.22],r:[0,.17,0]},{g:X(.07,.034,.05),m,p:[0,.165,.315]},{g:X(.25,.024,.035),m,p:[0,.228,.275]},{g:X(.028,.042,.38),m,p:[-.283,.16,.07]},{g:X(.028,.042,.38),m,p:[.283,.16,.07]},{g:Y(.36,14,12),m:s,p:[0,.05,-.13],s:[1.16,1.1,.92]}],E=(e,t,n,r,i,a)=>{let o=t.clone().normalize(),s=new En().setFromUnitVectors(w,o),c=n+r/2;T.push({g:rv(i,r,6),m:a,p:[e[0]+o.x*c,e[1]+o.y*c,e[2]+o.z*c],q:s})};for(let e=0;e<12;e++){let t=1.25+e/11*(Math.PI*2-2.5),n=e%2==0;T.push({g:Y(n?.16:.14,10,8),m:n?c:s,p:[Math.sin(t)*.37,-.15-(n?0:.035),-.05+Math.cos(t)*.37]})}for(let e=0;e<16;e++){let t=.95+e/15*(Math.PI*2-1.9),n=-.18+(e%2?-.1:.08);E([0,.04,-.08],new R(Math.sin(t)*.95,n,Math.cos(t)*.95),.24,.52,.165,e%2?c:s)}for(let e=0;e<12;e++){let t=1.2+e/11*(Math.PI*2-2.4),n=.42+(e%2?-.12:.1);E([0,.08,-.12],new R(Math.sin(t)*.8,n,Math.cos(t)*.8),.22,.46,.14,e%2?s:c)}for(let e=0;e<10;e++){let t=1.5+e/9*(Math.PI*2-3);E([0,-.1,-.03],new R(Math.sin(t)*.62,-.78,Math.cos(t)*.62),.2,.42,.125,e%2?l:c)}for(let[e,t]of[-.75,-.5,-.25,0,.25,.5,.75].entries())E([0,.24,-.06],new R(t,.85,-.3),.15,.46,.13,e%2?c:s);for(let[e,t]of[-.6,-.3,0,.3,.6].entries())E([0,.2,-.2],new R(t*.7,.55,-.75),.16,.46,.135,e%2?l:c);return g.head=y(1.92,T),g.head.scale.setScalar(1.06),b(0,1.04,-.25,[{g:Z(.06,.07,.64,6),m:e,p:[0,.2,-.22],r:[-.95,0,0]},{g:Y(.115,10,8),m:s,p:[0,.44,-.45]}]),g}function cv(){let e=q(5221956),t=q(0xf3efe2),n=q(0xe53935),r=q(1776416),i=q(1119e3),{rig:a,mkLeg:o,mkArm:s,mkHead:c,mkTail:l}=ov(`papa`,1.7);a.root.scale.setScalar(.85),a.hipHands=!0;let u=()=>[{g:nv(.1,.22),m:e,p:[0,-.18,0]},{g:Y(.1),m:t,p:[0,-.42,.05],s:[1.1,.6,1.4]}];a.legL=o(-.16,.52,u()),a.legR=o(.16,.52,u());let d=()=>[{g:nv(.085,.3),m:e,p:[0,-.2,0]},{g:Y(.1),m:t,p:[0,-.42,0]}];return a.armL=s(-.37,1.2,d()),a.armR=s(.37,1.2,d()),a.body.add(av([{g:nv(.3,.34),m:e,p:[0,.95,0],s:[1,1,.92]},{g:Y(.25),m:t,p:[0,.93,.2],s:[.95,1.2,.45]}])),a.head=c(1.44,[{g:Y(.28,12,10),m:e,p:[0,.02,0],s:[1.06,.92,.96]},{g:Y(.14),m:t,p:[0,-.05,.22],s:[1.25,.85,.9]},{g:Y(.07),m:n,p:[0,0,.345]},{g:X(.15,.095,.04),m:i,p:[-.105,.08,.255],r:[0,.12,0]},{g:X(.15,.095,.04),m:i,p:[.105,.08,.255],r:[0,-.12,0]},{g:X(.05,.02,.03),m:r,p:[0,.09,.275]},{g:X(.02,.025,.25),m:r,p:[-.225,.09,.1]},{g:X(.02,.025,.25),m:r,p:[.225,.09,.1]},{g:rv(.15,.4,4),m:e,p:[-.25,.36,-.02],r:[-.1,0,.5]},{g:rv(.15,.4,4),m:e,p:[.25,.36,-.02],r:[-.1,0,-.5]},{g:rv(.085,.26,4),m:q(0xf2a4b4),p:[-.24,.34,.02],r:[-.1,0,.5]},{g:rv(.085,.26,4),m:q(0xf2a4b4),p:[.24,.34,.02],r:[-.1,0,-.5]}]),l(0,.62,-.26,[{g:Z(.05,.045,.52,6),m:e,p:[0,.16,-.22],r:[-1,0,0]},{g:Y(.08),m:t,p:[0,.32,-.45]}]),a}function lv(){let e=q(4168672),t=q(0xf3efe2),n=q(0xe53935),r=q(1776416),i=q(1119e3),{rig:a,mkLeg:o,mkArm:s,mkHead:c,mkTail:l}=ov(`oggy`,1.6);a.root.scale.setScalar(.82),a.nervous=!0;let u=()=>[{g:nv(.1,.16),m:e,p:[0,-.14,0]},{g:Y(.105),m:t,p:[0,-.36,.05],s:[1.1,.6,1.4]}];a.legL=o(-.18,.46,u()),a.legR=o(.18,.46,u());let d=()=>[{g:nv(.09,.26),m:e,p:[0,-.16,0]},{g:Y(.105),m:t,p:[0,-.36,0]}];return a.armL=s(-.42,1.1,d()),a.armR=s(.42,1.1,d()),a.body.add(av([{g:nv(.34,.26),m:e,p:[0,.86,0],s:[1.06,1,.95]},{g:Y(.285),m:t,p:[0,.84,.2],s:[.98,1.15,.42]},{g:iv(.06,.018,6,12),m:q(0xb9c6d6),p:[0,.8,.345]}])),a.head=c(1.36,[{g:Y(.3,12,10),m:e,p:[0,.02,0],s:[1.08,.92,.96]},{g:Y(.15),m:t,p:[0,-.06,.23],s:[1.25,.85,.9]},{g:Y(.075),m:n,p:[0,0,.36]},{g:X(.16,.1,.04),m:i,p:[-.11,.07,.27],r:[0,.12,0]},{g:X(.16,.1,.04),m:i,p:[.11,.07,.27],r:[0,-.12,0]},{g:X(.05,.02,.03),m:r,p:[0,.08,.29]},{g:X(.02,.025,.26),m:r,p:[-.24,.09,.1]},{g:X(.02,.025,.26),m:r,p:[.24,.09,.1]},{g:rv(.17,.44,4),m:e,p:[-.26,.42,0],r:[-.08,0,.55]},{g:rv(.17,.44,4),m:e,p:[.26,.42,0],r:[-.08,0,-.55]},{g:rv(.1,.3,4),m:q(0xf2a4b4),p:[-.25,.4,.03],r:[-.08,0,.55]},{g:rv(.1,.3,4),m:q(0xf2a4b4),p:[.25,.4,.03],r:[-.08,0,-.55]}]),l(0,.5,-.3,[{g:Z(.055,.05,.44,6),m:e,p:[0,.12,-.18],r:[-1.05,0,0]},{g:Y(.085),m:t,p:[0,.24,-.38]}]),a}var uv=[0xd9a066,0xc68642,9262372,0xe0ac69,0xf1c27d],dv=[0xe85d4a,3900100,0xf2b544,5025661,0xb56fd6,0xf08a5d,3120794,0xd9557e],fv=[2899536,4864815,6122878,3359068],pv=[1842204,3877402,5592405],mv=[0xff8c1a,0xf5f0e0,0xd93b3b,0xffc93c];function hv(e){let t=d0(e*137+11),n=q(dv[Math.floor(t()*dv.length)]),r=q(fv[Math.floor(t()*fv.length)]),i=q(uv[Math.floor(t()*uv.length)]),a=q(pv[Math.floor(t()*pv.length)]),o=q(2303531),s=t()<.32,c=q(mv[Math.floor(t()*mv.length)]),{rig:l,mkLeg:u,mkArm:d,mkHead:f}=ov(`ped`,1.72);l.root.scale.setScalar(.92+t()*.08);let p=()=>[{g:nv(.1,.48),m:r,p:[0,-.36,0]},{g:X(.17,.1,.3),m:o,p:[0,-.79,.05]}];l.legL=u(-.15,.84,p()),l.legR=u(.15,.84,p());let m=()=>[{g:nv(.075,.36),m:n,p:[0,-.26,0]},{g:Y(.085),m:i,p:[0,-.5,0]}];l.armL=d(-.32,1.44,m()),l.armR=d(.32,1.44,m()),l.body.add(av([{g:nv(.24,.42),m:n,p:[0,1.2,0],s:[1,1,.85]}]));let h=[{g:Y(.2,10,8),m:i,p:[0,.02,0]},{g:Y(.028),m:o,p:[-.075,.04,.185]},{g:Y(.028),m:o,p:[.075,.04,.185]}];return s?h.push({g:Y(.22,10,8),m:c,p:[0,.13,0],s:[1.05,.72,1.05]},{g:rv(.08,.14,5),m:c,p:[0,.29,.03]}):h.push({g:Y(.21,10,8),m:a,p:[0,.1,-.03],s:[1.02,.72,1.02]}),l.head=f(1.7,h),l}function gv(){let e=q(0xff8c1a),t=q(2303531),n=q(0xc68642),r=q(1776416),{rig:i,mkLeg:a,mkArm:o,mkHead:s}=ov(`goon`,1.8);i.root.scale.setScalar(1);let c=()=>[{g:nv(.11,.5),m:t,p:[0,-.38,0]},{g:X(.18,.11,.32),m:q(1118484),p:[0,-.82,.05]}];i.legL=a(-.17,.88,c()),i.legR=a(.17,.88,c());let l=()=>[{g:nv(.09,.38),m:e,p:[0,-.26,0]},{g:Y(.105),m:n,p:[0,-.52,0]}];return i.armL=o(-.37,1.48,l()),i.armR=o(.37,1.48,l()),i.body.add(av([{g:nv(.28,.42),m:t,p:[0,1.24,0],s:[1,1,.85]},{g:X(.44,.6,.3),m:e,p:[0,1.26,.12]}])),i.head=s(1.74,[{g:Y(.21,10,8),m:n,p:[0,.02,0]},{g:Y(.215,10,8),m:r,p:[0,.13,-.01],s:[1.04,.62,1.04]},{g:X(.22,.04,.16),m:r,p:[0,.06,.16]},{g:X(.08,.025,.03),m:r,p:[-.08,.08,.195],r:[0,0,-.45]},{g:X(.08,.025,.03),m:r,p:[.08,.08,.195],r:[0,0,.45]},{g:Y(.028),m:r,p:[-.08,.02,.2]},{g:Y(.028),m:r,p:[.08,.02,.2]}]),i}var _v=null;function vv(e){let t=[],n=new ia;for(let r of e){let e=r.g.clone(),i=r.p??[0,0,0],a=r.s??1,o=typeof a==`number`?new R(a,a,a):new R(a[0],a[1],a[2]),s=new En().setFromEuler(new ai(...r.r??[0,0,0]));e.applyMatrix4(new Sr().compose(new R(i[0],i[1],i[2]),s,o)),n.set(r.c);let c=e.attributes.position.count,l=new Float32Array(c*3);for(let e=0;e<c;e++)l[e*3]=n.r,l[e*3+1]=n.g,l[e*3+2]=n.b;e.setAttribute(`color`,new ho(l,3)),t.push(e)}_v||(E0||(E0=m0()),_v=new lu({vertexColors:!0,gradientMap:E0}));let r=new B(w0(t,!1)??t[0],_v);return r.castShadow=!0,r}var yv=[0xc9302c,3108788,3120731,0xf2c21a,3356220];function bv(e){let t=d0(e*97+5),n=uv[Math.floor(t()*uv.length)],r=dv[Math.floor(t()*dv.length)],i=fv[Math.floor(t()*fv.length)],a=2303531,o=t(),s=o<.34?`turban`:o<.56?`cap`:`hair`,c=s===`turban`?mv[Math.floor(t()*mv.length)]:s===`cap`?yv[Math.floor(t()*yv.length)]:pv[Math.floor(t()*pv.length)],l=[{g:X(.36,.2,.34),c:i,p:[0,.96,0]},{g:nv(.24,.4),c:r,p:[0,1.27,.05],s:[1,1,.86],r:[.11,0,0]},{g:Y(.15,10,8),c:r,p:[-.29,1.52,.1]},{g:Y(.15,10,8),c:r,p:[.29,1.52,.1]}];for(let e of[-1,1])l.push({g:nv(.105,.28),c:i,p:[e*.15,.95,.23],r:[Math.PI/2,0,0]},{g:nv(.09,.28),c:i,p:[e*.15,.68,.5],r:[-.3,0,0]},{g:X(.17,.1,.3),c:a,p:[e*.15,.43,.62]},{g:nv(.078,.22),c:r,p:[e*.32,1.39,.24],r:[-.92,0,-e*.1]},{g:nv(.07,.26),c:r,p:[e*.25,1.2,.57],r:[-1.32,0,-e*.16]},{g:Y(.085,8,6),c:n,p:[e*.2,1.11,.82]});return l.push({g:Z(.075,.085,.14,8),c:n,p:[0,1.68,.1]},{g:Y(.2,10,8),c:n,p:[0,1.82,.14]},{g:Y(.028,6,5),c:a,p:[-.075,1.86,.325]},{g:Y(.028,6,5),c:a,p:[.075,1.86,.325]}),s===`turban`?l.push({g:Y(.225,10,8),c,p:[0,1.95,.12],s:[1.05,.72,1.05]},{g:rv(.08,.14,5),c,p:[0,2.11,.15]}):s===`cap`?l.push({g:Y(.215,10,8),c,p:[0,1.93,.13],s:[1.04,.62,1.04]},{g:X(.25,.035,.16),c,p:[0,1.87,.33],r:[.12,0,0]}):l.push({g:Y(.21,10,8),c,p:[0,1.9,.1],s:[1.02,.72,1.02]}),vv(l)}function xv(e,t,n,r,i=0){let a=Math.min(1,Math.max(0,i));e.phase+=t*(2.5+9*n+5*a*n);let o=e.body,{legL:s,legR:c,armL:l,armR:u}=e;if(e.pose===`sit`){s.rotation.x=-1.22,c.rotation.x=-1.22,s.rotation.z=0,c.rotation.z=0,l.rotation.x=-.95,u.rotation.x=-.95,l.rotation.z=-.26,u.rotation.z=.26,o.position.y=0,o.rotation.x=.1,e.tail&&(e.tail.rotation.y=Math.sin(r*2)*.15);return}let d=n>.03?n:0,f=d>0?a:0,p=Math.sin(e.phase),m=d>0?18:10,h=.78+.34*f;if(s.rotation.x=U(s.rotation.x,p*h*d,m,t),c.rotation.x=U(c.rotation.x,-p*h*d,m,t),e.hipHands)l.rotation.x=U(l.rotation.x,.15+p*.15*d,10,t),u.rotation.x=U(u.rotation.x,.15-p*.15*d,10,t),l.rotation.z=U(l.rotation.z,.85,10,t),u.rotation.z=U(u.rotation.z,-.85,10,t);else if(e.nervous&&d===0)l.rotation.x=U(l.rotation.x,.12,10,t),u.rotation.x=U(u.rotation.x,-1.55+Math.sin(r*8)*.14,14,t),l.rotation.z=U(l.rotation.z,-.12,10,t),u.rotation.z=U(u.rotation.z,.3,10,t);else{let e=.62+.5*f;l.rotation.x=U(l.rotation.x,-p*e*d,m,t),u.rotation.x=U(u.rotation.x,p*e*d,m,t),l.rotation.z=U(l.rotation.z,-.07-.1*f,10,t),u.rotation.z=U(u.rotation.z,.07+.1*f,10,t)}let g=d>0?Math.abs(Math.sin(e.phase))*(.055+.065*f)*d:Math.sin(r*2+e.phase)*.012,_=e.nervous&&d===0?Math.abs(Math.sin(r*7))*.03:0;o.position.y=g+_,o.rotation.x=U(o.rotation.x,d>0?(.1+.17*f)*d:0,8,t),e.head.rotation.x=U(e.head.rotation.x,-.2*f,10,t),e.tail&&(e.tail.rotation.y=Math.sin(r*3+e.phase*.5)*.3,e.tail.rotation.x=U(e.tail.rotation.x,f*(.5+Math.sin(e.phase*2)*.12),10,t))}function Sv(){let e=new z,t=q(2062964),n=q(1332303),r=q(0xe8b33a),i=q(2369324),a=q(0xb9c0c8),o=q(3811870),s=q(1513499),c=av([{g:X(.1,.12,1.2),m:i,p:[0,.6,0]},{g:X(.3,.32,.44),m:q(3948616),p:[0,.52,.02]},{g:X(.34,.06,.5),m:a,p:[0,.56,.02]},{g:Z(.05,.06,.72,6),m:a,p:[.2,.4,-.48],r:[Math.PI/2,0,0]},{g:X(.32,.24,.56),m:t,p:[0,.85,.12]},{g:X(.335,.07,.57),m:r,p:[0,.88,.12]},{g:X(.12,.05,.02),m:r,p:[-.17,.86,.12],r:[0,Math.PI/2,0]},{g:X(.12,.05,.02),m:r,p:[.17,.86,.12],r:[0,Math.PI/2,0]},{g:X(.3,.1,.62),m:o,p:[0,.92,-.36]},{g:X(.26,.06,.5),m:n,p:[0,.72,-.74]},{g:X(.24,.06,.46),m:n,p:[0,.68,.76]},{g:Y(.05),m:J(0xff3b2f),p:[0,.7,-.99]},{g:Z(.035,.035,.56,6),m:a,p:[-.09,.64,.68],r:[.35,0,0]},{g:Z(.035,.035,.56,6),m:a,p:[.09,.64,.68],r:[.35,0,0]},{g:Z(.03,.03,.64,6),m:i,p:[0,1.04,.52],r:[0,0,Math.PI/2]},{g:Z(.045,.045,.14,6),m:q(1118484),p:[-.3,1.04,.52],r:[0,0,Math.PI/2]},{g:Z(.045,.045,.14,6),m:q(1118484),p:[.3,1.04,.52],r:[0,0,Math.PI/2]},{g:Y(.115),m:J(0xfff1c2),p:[0,.95,.64]},{g:iv(.12,.03,6,12),m:a,p:[0,.95,.62]}]);e.add(c);let l=()=>{let e=new z,t=new B(iv(.27,.1,8,14),s);t.rotation.y=Math.PI/2,t.castShadow=!0,e.add(t);let n=new B(Z(.17,.17,.11,10),a);return n.rotation.z=Math.PI/2,e.add(n),e},u=l();u.position.set(0,.37,.72);let d=l();return d.position.set(0,.37,-.68),e.add(u,d),{root:e,wheelF:u,wheelR:d,button:new B(Y(.01),J(0xffffff))}}function Cv(e){let t=q(0xf2c21a),n=q(0xd9a514),r=q(2500652),i=q(1976883);q(0xd93b3b);let a=new z;a.add(av([{g:X(1.9,1.1,2.6),m:t,p:[0,1.25,-.2]},{g:X(1.3,1.3,1.1),m:t,p:[0,2.3,-.55]},{g:X(1.34,.62,.92),m:i,p:[0,2.38,-.52]},{g:X(2.6,1.2,.26),m:n,p:[0,.9,1.62],r:[.15,0,0]},{g:X(.2,.2,1.3),m:r,p:[-.7,1.05,.78]},{g:X(.2,.2,1.3),m:r,p:[.7,1.05,.78]},{g:X(.52,.78,2.9),m:r,p:[-1,.42,-.1]},{g:X(.52,.78,2.9),m:r,p:[1,.42,-.1]},{g:X(.56,.2,3),m:q(3816770),p:[-1,.45,-.1]},{g:X(.56,.2,3),m:q(3816770),p:[1,.45,-.1]},{g:Z(.07,.08,.8,6),m:r,p:[.6,2.4,-1.2]},{g:X(.42,.2,.42),m:r,p:[.6,1.88,.4]}]));let o=new uc({color:0xff3b2f}),s=new B(Y(.16),o);s.position.set(.6,2.05,.4),a.add(s);let c=new B(new Cl(2.3,1),e);c.position.set(0,1,1.78),c.rotation.x=.15,a.add(c);let l=new B(Y(.1),J(0xff3b2f));return l.position.set(.6,2.2,.4),a.add(l),{root:a,led:l}}function wv(e){let t=q(3817544),n=q(5989488),r=q(1908516),i=q(0xe8b33a),a=q(8014372),o=q(5911576),s=[],c=.3;e===`pistol`?(s.push({g:X(.06,.08,.32),m:n,p:[0,.08,.12]},{g:X(.05,.026,.26),m:t,p:[0,.125,.11]},{g:X(.05,.09,.07),m:r,p:[0,.02,.02]},{g:X(.046,.17,.08),m:a,p:[0,-.055,-.035],r:[-.3,0,0]},{g:X(.02,.04,.055),m:r,p:[0,0,.085]},{g:X(.064,.022,.14),m:i,p:[0,.05,.15]},{g:Z(.02,.02,.035,8),m:i,p:[0,.085,.29],r:[Math.PI/2,0,0]},{g:X(.018,.03,.03),m:r,p:[0,.152,.24]}),c=.33):e===`smg`?(s.push({g:X(.07,.1,.46),m:t,p:[0,.06,.14]},{g:X(.05,.045,.2),m:n,p:[0,.132,.15]},{g:Z(.024,.024,.16,8),m:r,p:[0,.075,.44],r:[Math.PI/2,0,0]},{g:Z(.034,.034,.06,8),m:i,p:[0,.075,.51],r:[Math.PI/2,0,0]},{g:X(.05,.22,.085),m:r,p:[0,-.08,.2],r:[.2,0,0]},{g:X(.05,.13,.075),m:a,p:[0,-.045,-.03],r:[-.28,0,0]},{g:X(.06,.075,.2),m:r,p:[0,.08,-.2]},{g:X(.02,.035,.045),m:J(5231045),p:[0,.172,.29]},{g:X(.074,.026,.1),m:i,p:[0,.098,.05]}),c=.55):(s.push({g:Z(.03,.03,.62,8),m:t,p:[-.032,.085,.4],r:[Math.PI/2,0,0]},{g:Z(.03,.03,.62,8),m:t,p:[.032,.085,.4],r:[Math.PI/2,0,0]},{g:X(.11,.05,.12),m:n,p:[0,.07,.1]},{g:X(.1,.075,.14),m:a,p:[0,.075,0]},{g:X(.12,.1,.3),m:a,p:[0,.02,-.22],r:[.24,0,0]},{g:X(.105,.055,.19),m:o,p:[0,.032,.36]},{g:Z(.036,.036,.05,8),m:i,p:[-.032,.085,.69],r:[Math.PI/2,0,0]},{g:Z(.036,.036,.05,8),m:i,p:[.032,.085,.69],r:[Math.PI/2,0,0]}),c=.72);let l=new z;l.add(av(s));let u=new wi;return u.position.set(0,.085,c),l.add(u),{root:l,muzzle:u}}var Tv={bound:218,far:5200,chunk:108,mainHalf:7,plazaR:16,ringAt:112,ringHalf:7,ringIn:101.5,ringOut:122.5,lotEnd:216,waterX:192},Ev=[{id:`chowk`,name:`CHAI CHOWK`,sub:`Sheru Bhai ka adda`,emoji:`🦁`,color:`#2e373e`,ring:`#ffd76b`,anchor:[0,0],label:[0,15.1],rect:[-101.5,-101.5,101.5,101.5]},{id:`duck`,name:`DUCK CITY`,sub:`Doanld Duck · You're fired!`,emoji:`🦆`,color:`#3a4664`,ring:`#ff9a3c`,anchor:[-170,-170],label:[-160,-129.5],rect:[-216,-216,-122.5,-122.5]},{id:`nividiya`,name:`NIVIDIYA NAGAR`,sub:`Jensen Bhau · AI ka asli dad`,emoji:`🧠`,color:`#2c5343`,ring:`#76b900`,anchor:[-56,-188],label:[-56,-131.5],rect:[-101.5,-216,-10.5,-122.5]},{id:`rocket`,name:`TUSKX ROCKET NAGAR`,sub:`Elon Rusk · Mars pe ghop ghop!`,emoji:`🚀`,color:`#5a4441`,ring:`#ff5a3c`,anchor:[76,-186],label:[56,-131.5],rect:[10.5,-216,101.5,-122.5]},{id:`giga`,name:`TUSKX GIGAFACTORY`,sub:`Elon Rusk · Robo-taxi assembly`,emoji:`🏭`,color:`#555c66`,ring:`#cfd6df`,anchor:[170,-189],label:[162,-131.5],rect:[122.5,-216,192,-122.5]},{id:`mota`,name:`MOTA MAHAL`,sub:`Mota Bhai · Ghop Ghop 6G`,emoji:`📡`,color:`#6a6046`,ring:`#3cc8c0`,anchor:[-171,-60],label:[-168,-95.5],rect:[-216,-101.5,-122.5,-10.5]},{id:`bhot`,name:`BHOT MOTA MAHAL`,sub:`Bhot Mota Bhai · Vantara Vatika`,emoji:`💍`,color:`#4f6647`,ring:`#f2a7b8`,anchor:[-176,30],label:[-166,15.8],rect:[-216,10.5,-122.5,101.5]},{id:`sucker`,name:`SUCKERCUCK COLONY`,sub:`Mark Suckercuck · Meta Mohalla`,emoji:`👍`,color:`#3f4f73`,ring:`#5aa9ff`,anchor:[-180,182],label:[-166,130],rect:[-216,122.5,-122.5,216]},{id:`sarkar`,name:`SARKAR CHOWK`,sub:`Modi Zi & Yogi Zi · Vikas karo`,emoji:`🏛️`,color:`#6b5d42`,ring:`#ffb347`,anchor:[-56,193],label:[-56,127.2],rect:[-101.5,122.5,-10.5,216]},{id:`stadium`,name:`GHOP CRICKET STADIUM`,sub:`60,000 ghop fans`,emoji:`🏏`,color:`#3d6644`,ring:`#7fe06a`,anchor:[56,171],label:[56,127.2],rect:[10.5,122.5,101.5,216]},{id:`portN`,name:`GHOTAM PORT`,sub:`CARGO DOCKS · Ghotam Adani`,emoji:`⚓`,color:`#48545f`,ring:`#9fd8f5`,anchor:[170,-46],label:[158,-15],rect:[122.5,-101.5,192,-10.5]},{id:`portS`,name:`GHOTAM PORT`,sub:`WAREHOUSE DOCKS`,emoji:`🚢`,color:`#48545f`,ring:`#9fd8f5`,anchor:[170,50],label:[156,15],rect:[122.5,10.5,192,101.5]},{id:`portSE`,name:`GHOTAM PORT`,sub:`CONTAINER TERMINAL`,emoji:`🏗️`,color:`#48545f`,ring:`#9fd8f5`,anchor:[170,160],label:[148,127.2],rect:[122.5,122.5,192,216]}],ey=`GHOP RING ROAD`;function ty(e,t){if(Math.abs(e)<=Tv.ringOut&&Math.abs(t)<=Tv.ringOut)return Math.abs(e)<=Tv.ringIn&&Math.abs(t)<=Tv.ringIn?Ev[0]:null;for(let n=1;n<Ev.length;n++){let r=Ev[n].rect;if(e>=r[0]&&e<=r[2]&&t>=r[1]&&t<=r[3])return Ev[n]}return null}var ny=[[186,-48],[186,-24],[186,42],[186,72],[186,150],[186,178]],ry=[{x:202,z:-46,len:56},{x:202,z:50,len:56},{x:202,z:150,len:56}],Q={spawn:{x:-3.6,z:3.8,yaw:2.35},tapri:{x:7.9,z:-6},tapriFront:{x:5.9,z:-6},papaJack:{x:8.75,z:-6.2},oggy:{x:3.2,z:-3},bike:{x:-1.6,z:5.6,yaw:Math.PI/2-.15},sharma:{x:-12.4,z:8.2,yaw:1.2},parkedAuto:{x:-14.5,z:5.2,yaw:2.1},portGate:{x:88,z:0},portDeliver:{x:84.2,z:.5},portCustomer:{x:83.6,z:2.6,yaw:-Math.PI/2},goons:[{x:-4.4,z:-9.4},{x:-7.8,z:-7.2},{x:-6.2,z:-11.6}],streetGoons:[{x:28,z:5.4},{x:50,z:-5.4},{x:74,z:5.2},{x:-30,z:5.4},{x:-56,z:-5.4},{x:5.4,z:34},{x:-5.4,z:-42},{x:-140,z:-140},{x:-42,z:-140},{x:48,z:-132},{x:142,z:-126},{x:-146,z:-40},{x:-134,z:82},{x:-144,z:140},{x:-38,z:140},{x:64,z:134},{x:150,z:-30},{x:150,z:52},{x:144,z:170}],bulldozer:{x:-9.6,z:-10.4,yaw:-.65}},iy=[{kind:`mota`,x:-17.5,z:-17.5,rot:Math.PI/4},{kind:`nividiya`,x:17.5,z:-17.5,rot:-Math.PI/4},{kind:`duck`,x:17.5,z:17.5,rot:-3*Math.PI/4},{kind:`bank`,x:-17.5,z:17.5,rot:3*Math.PI/4},{kind:`tuskx`,x:46,z:9.2,rot:Math.PI},{kind:`bank`,x:-50,z:-9.2,rot:0}],ay=[0xb5452f,3108789,4165455,0xd9a514,0xe07b1f,9067166,2854799].map(e=>q(e)),oy=[162,169.4,176.8,184.2];function sy(e,t){let n=d0(9091),r=[],i=[],a=[],o=(e,n,r,i)=>t.push({minX:e,maxX:r,minZ:n,maxZ:i}),s=(e,t,n,r)=>o(e-n,t-r,e+n,t+r),c=(e,t,n,r,i)=>{let a=Math.cos(n),o=Math.sin(n);return[e+r*a+i*o,t-r*o+i*a]},l=(e,t)=>Math.atan2(-e,-t),u=new Map,d=(t,n,i,a,o)=>{let s=u.get(t);s||(s=new uc({map:S0(t)}),u.set(t,s));let l=o*.5,d=9.4,f=new B(new Cl(o,l),s);f.position.set(n+.18*Math.sin(a),d,i+.18*Math.cos(a)),f.rotation.y=a,e.add(f);let p=q(2303531),m=q(3817287);r.push({g:X(o*1.04,l+.5,.25),m:p,p:[n,d,i],r:[0,a,0]}),r.push({g:X(o*1.07,.3,.5),m:p,p:[n+.1*Math.sin(a),d-l*.5-.3,i+.1*Math.cos(a)],r:[0,a,0]});for(let e of[-1,1]){let[t,s]=c(n,i,a,e*o*.37,-.3);r.push({g:Z(.16,.2,6.8,6),m,p:[t,3.4,s]})}},f=Y(.34,8,6),p=J(0xff3b30),m=(t,n,r)=>{let a=new B(f,p);a.position.set(t,n,r),e.add(a),i.push(a)},h=q(7031343),g=q(4165455),_=q(5744730),v=(e,t,n=1)=>{r.push({g:Z(.16,.24,2.8,6),m:h,p:[e,1.4*n,t],s:n},{g:Y(1.45,8,6),m:g,p:[e,4.1*n,t],s:[n,.85*n,n]},{g:Y(1,8,6),m:_,p:[e+.8*n,4.9*n,t-.3*n]},{g:Y(.9,8,6),m:_,p:[e-.9*n,4.6*n,t+.5*n]}),s(e,t,.34,.34)},y=(e,t=3)=>{for(let i of oy){let a=1+Math.floor(n()*t);for(let t=0;t<a;t++){let a=ay[Math.floor(n()*ay.length)];r.push({g:X(6.6,2.7,2.9),m:a,p:[i,1.36+t*2.72,e]})}}},b=e=>{let t=Math.min(...e)-1.6,n=Math.max(...e)+1.6;for(let t of e)y(t);o(158.6,t,187.6,n)},x=q(0xe07b1f),S=q(0xc96a15),C=q(3817287),w=(e,t)=>{for(let n of[-2.2,2.2]){for(let i of[-4.2,4.2])r.push({g:X(.9,24,.9),m:x,p:[e+n,12,t+i]});r.push({g:X(1.4,1.4,10.2),m:x,p:[e+n,24,t]})}for(let n of[-4.2,4.2])r.push({g:X(5.4,1.2,1.2),m:x,p:[e,24,t+n]});for(let n of[-1.2,1.2])r.push({g:X(34,.7,.7),m:x,p:[e+7,26.2,t+n]});for(let n=-8;n<=22;n+=5)r.push({g:X(.6,.6,3),m:S,p:[e+n,26.2,t]});for(let n of[-1,1])r.push({g:X(.6,8.4,.6),m:x,p:[e-1,30.4,t+n]});r.push({g:X(.7,.7,2.6),m:x,p:[e-1,34.6,t]}),r.push({g:X(3.2,2.6,3),m:S,p:[e-2.2,25.4,t]}),r.push({g:X(2.2,.8,2.8),m:C,p:[e+12,25.6,t]});for(let n of[-.9,.9])for(let i of[-1.1,1.1])r.push({g:Z(.05,.05,7.6,4),m:C,p:[e+12+n,21.6,t+i]});r.push({g:X(6.4,.3,3),m:C,p:[e+12,17.6,t]}),r.push({g:X(6.2,2.6,2.8),m:ay[(Math.abs(Math.round(t))+2)%ay.length],p:[e+12,16.1,t]}),m(e-1,35.3,t),o(e-2.9,t-4.9,e+2.9,t+4.9)},T=q(2047846),E=q(9411237),D=q(0xf0f2f5),O=q(0xd9452f),k=q(2764598),A=(e,t,i)=>{let a=i/2,o=t+a;r.push({g:X(11,5,i),m:T,p:[e,1,t]}),r.push({g:X(6.2,4.9,15),m:T,p:[e-2.75,1,o+3.2],r:[0,.38,0]}),r.push({g:X(6.2,4.9,15),m:T,p:[e+2.75,1,o+3.2],r:[0,-.38,0]}),r.push({g:X(11.3,.4,i+1),m:E,p:[e,3.6,t]}),r.push({g:X(9,8,9),m:D,p:[e,7.8,t-a+9]}),r.push({g:X(9.2,.9,9.2),m:J(0x9fd8f5),p:[e,10.2,t-a+9]}),r.push({g:Z(1.3,1.6,5,10),m:O,p:[e,14.2,t-a+6]}),r.push({g:Z(1.32,1.32,.8,10),m:k,p:[e,17,t-a+6]}),r.push({g:Z(.14,.14,6,6),m:k,p:[e,15.4,t-a+12.4]}),m(e,18.6,t-a+12.4);for(let i of[-11,-4.4,2.2,8.8,15.4,21.4])for(let a of[-2.75,2.75]){let o=n()<.55?2:1;for(let s=0;s<o;s++){let o=ay[Math.floor(n()*ay.length)];r.push({g:X(4.8,2.6,6.2),m:o,p:[e+a,5.1+s*2.62,t+i]})}}};{let e=q(2503778),t=q(3096434),n=q(0xe8b53a);r.push({g:X(34,9,34),m:e,p:[-170,4.5,-170]},{g:X(35,1.2,35),m:n,p:[-170,9.2,-170]}),o(-187,-187,-153,-153),r.push({g:X(18,46,18),m:e,p:[-170,32,-170]});for(let e of[-8.4,8.4])for(let t of[-8.4,8.4])r.push({g:X(1.3,46,1.3),m:n,p:[-170+e,32,-170+t]});r.push({g:X(20,2.4,20),m:n,p:[-170,55.6,-170]},{g:X(12,6,12),m:t,p:[-170,59.5,-170]},{g:X(7,4.6,7),m:e,p:[-170,62.4,-170]}),r.push({g:Y(6.6,16,12),m:q(0xffb02e),p:[-170,69.5,-168]},{g:Y(4,12,8),m:q(0xf5d76e),p:[-168.4,75.4,-169.2],s:[2.3,.8,1.3],r:[0,0,-.2]},{g:Y(.95,8,6),m:q(1316378),p:[-173.1,71.2,-162.1]},{g:Y(.95,8,6),m:q(1316378),p:[-166.9,71.2,-162.1]},{g:rv(2,4.4,10),m:q(0xff8a1f),p:[-170,68.4,-160.4],r:[Math.PI/2,0,0]},{g:X(3.4,.8,2.6),m:q(0xe87a14),p:[-170,67.2,-161.6]}),r.push({g:X(15,38,24),m:t,p:[-200.5,19,-171]},{g:X(16,1.4,25),m:n,p:[-200.5,38.6,-171]},{g:X(15,30,24),m:t,p:[-137.5,15,-171]},{g:X(16,1.4,25),m:n,p:[-137.5,30.6,-171]}),o(-208.2,-183.2,-192.8,-158.8),o(-145.2,-183.2,-129.8,-158.8),r.push({g:Z(.9,1.3,1.2,10),m:q(0xd8dde2),p:[-140,.6,-198]},{g:Y(1.5,10,8),m:J(0x9fd8f2),p:[-140,2.3,-198]},{g:Z(.12,.12,1.6,6),m:J(0xd8f0ff),p:[-140,3.4,-198]}),s(-140,-198,1.4,1.4),d(`duck`,-134,-134,l(-134,-134),15),v(-148,-144),v(-192,-140),v(-126,-190),v(-152,-206),v(-190,-206),v(-208,-152),v(-130,-208)}{let e=q(1192742),t=q(1854008),n=J(7780608);r.push({g:X(42,22,22),m:e,p:[-56,11,-190]},{g:X(43,1.2,23),m:t,p:[-56,22.4,-190]},{g:X(40,.5,.3),m:n,p:[-56,16,-178.85]},{g:X(40,.5,.3),m:n,p:[-56,9,-178.85]},{g:X(.4,12,.3),m:n,p:[-56,12.5,-178.85]}),o(-77.2,-201.2,-34.8,-178.8),r.push({g:X(11,56,11),m:q(795160),p:[-56,28,-209]},{g:X(1.2,50,.3),m:n,p:[-56,30,-203.3]}),o(-61.6,-214.6,-50.4,-203.4);for(let e of[-95,-88,-81])for(let t of[-164,-170])r.push({g:X(5,3.4,3),m:q(1851187),p:[e,1.7,t]},{g:X(4.4,.22,2.4),m:n,p:[e,3.52,t]});o(-97.6,-171.6,-78.4,-162.4),d(`nividiya`,-56,-131,l(-56,-131),18),v(-96,-134),v(-16,-134),v(-96,-184),v(-16,-184),v(-86,-196),v(-28,-198),v(-30,-144),v(-70,-140)}{let t=q(0xf2f1ec),n=q(0xd9452f),i=q(4869975);r.push({g:Z(4.6,5.4,1.6,12),m:i,p:[76,.8,-186]},{g:Z(3.4,3.8,36,14),m:t,p:[76,19.6,-186]},{g:Z(3.5,3.6,3,14),m:n,p:[76,8,-186]},{g:Z(3.48,3.56,3,14),m:n,p:[76,30,-186]},{g:rv(3.4,9.5,14),m:n,p:[76,42.35,-186]},{g:Y(.9,8,6),m:J(8377599),p:[76,26,-182.5]},{g:X(3.4,7,.5),m:n,p:[80.7,5.2,-186]},{g:X(3.4,7,.5),m:n,p:[71.3,5.2,-186]},{g:X(.5,7,3.4),m:n,p:[76,5.2,-181.3]},{g:X(.5,7,3.4),m:n,p:[76,5.2,-190.7]}),o(72.3,-189.7,79.7,-182.3),r.push({g:X(2.6,46,2.6),m:i,p:[67.5,23,-186]},{g:X(4.6,.5,.5),m:i,p:[71,38,-186]},{g:X(4.6,.5,.5),m:i,p:[71,30,-186]},{g:X(4.6,.5,.5),m:i,p:[71,22,-186]}),o(66,-187.5,69,-184.5),m(67.5,46.7,-186),r.push({g:X(40,17,28),m:q(0xd8dbe0),p:[33,8.5,-190]},{g:X(40.6,1.4,28.4),m:n,p:[33,11.6,-190]},{g:X(42,.8,30),m:q(0x9aa0a8),p:[33,17.4,-190]},{g:X(14,10,.3),m:q(2764598),p:[33,5,-175.8]}),o(13,-204,53,-176);{let t=new uc({map:S0(`tuskx`)}),n=new B(new Cl(26,13),t);n.position.set(33,10.2,-175.55),e.add(n)}for(let e of[-166,-157,-148,-139])r.push({g:X(28,.25,3.4),m:q(2375802),p:[27,2.2,e],r:[-.45,0,0]},{g:Z(.1,.1,1.8,6),m:q(0x9aa1ab),p:[15,.9,e]},{g:Z(.1,.1,1.8,6),m:q(0x9aa1ab),p:[39,.9,e]}),o(13,e-1.9,41,e+1.9);d(`tuskx`,56,-131,l(56,-131),20),v(58,-150),v(96,-160),v(96,-204),v(16,-128),v(60,-170),v(92,-132)}{let t=q(0xb9bec6),n=q(0xd9452f);r.push({g:X(60,16,38),m:t,p:[160,8,-189]},{g:X(60.5,1.6,38.5),m:n,p:[160,11,-189]},{g:X(62,.8,40),m:q(9409949),p:[160,16.4,-189]});for(let e of[142,160,178])r.push({g:X(9,9,.3),m:q(2764598),p:[e,4.5,-169.7]});o(130,-208,190,-170);{let t=new uc({map:S0(`tuskx`)}),n=new B(new Cl(30,15),t);n.position.set(160,8.6,-169.45),e.add(n)}let i=-126.6;r.push({g:X(2.2,.9,4.4),m:n,p:[158,.75,i]},{g:X(1.8,.7,2),m:q(2040617),p:[158,1.5,-126.69999999999999]},{g:Z(.42,.42,.3,8),m:q(2040617),p:[156.9,.42,-125.19999999999999],r:[0,0,Math.PI/2]},{g:Z(.42,.42,.3,8),m:q(2040617),p:[159.1,.42,-125.19999999999999],r:[0,0,Math.PI/2]},{g:Z(.42,.42,.3,8),m:q(2040617),p:[156.9,.42,-128],r:[0,0,Math.PI/2]},{g:Z(.42,.42,.3,8),m:q(2040617),p:[159.1,.42,-128],r:[0,0,Math.PI/2]}),s(158,i,1.3,2.4);for(let e of[-160,-154,-148,-142,-136])r.push({g:X(1.2,2.6,1.6),m:q(0xe8ebee),p:[127,1.3,e]},{g:X(1.3,.5,1.7),m:J(3528447),p:[127,2.35,e]}),o(126.3,e-.9,127.7,e+.9);d(`tuskx`,130,-126,l(130,-126),16),v(184,-165),v(126,-172),v(126,-206),v(188,-128),v(138,-136)}{let t=q(0xf0e2c4),n=q(0xd8c7a4),i=q(2071708),a=q(0xe8b53a);r.push({g:X(40,1.4,34),m:n,p:[-171,.7,-60]},{g:X(38,15,32),m:t,p:[-171,7.5,-60]},{g:X(39,1.2,33),m:i,p:[-171,14.2,-60]},{g:X(40,.8,34),m:t,p:[-171,15.3,-60]},{g:Z(7.5,8.5,3.2,16),m:t,p:[-171,17.2,-60]},{g:Y(8.4,16,10),m:a,p:[-171,20.6,-60],s:[1,1.05,1]},{g:Z(.14,.14,3.4,6),m:a,p:[-171,30.6,-60]},{g:Y(.55,8,6),m:a,p:[-171,32.5,-60]});for(let[e,n]of[[-188.2,-43.8],[-153.8,-43.8],[-188.2,-76.2],[-153.8,-76.2]])r.push({g:Z(.9,1.1,19,8),m:t,p:[e,9.5,n]},{g:Z(1.2,1.2,.6,8),m:i,p:[e,17,n]},{g:Y(1.3,10,6),m:a,p:[e,19.7,n]});o(-191.8,-77.8,-150.2,-42.2),r.push({g:X(4,2.4,4),m:n,p:[-203,1.2,-90]},{g:Z(.9,1.5,50,8),m:q(0xcfd4da),p:[-203,27,-90]},{g:Z(2.4,2.4,.4,10),m:q(0x9aa1ab),p:[-203,18,-90]},{g:Z(2.4,2.4,.4,10),m:q(0x9aa1ab),p:[-203,32,-90]},{g:Z(2.4,2.4,.4,10),m:q(0x9aa1ab),p:[-203,44,-90]},{g:Z(.18,.18,5,6),m:q(0xcfd4da),p:[-203,54.5,-90]}),s(-203,-90,2.3,2.3),m(-203,57.4,-90),r.push({g:X(12,8,18),m:q(1225638),p:[-136,4,-32]},{g:X(13,.6,19),m:q(954268),p:[-136,8.3,-32]}),o(-142,-41,-130,-23);{let t=new uc({map:S0(`mota`)}),n=new B(new Cl(10,5),t);n.position.set(-136,5.2,-22.8),e.add(n)}for(let e of[-48,-72])r.push({g:Z(2.6,2.9,.9,14),m:q(0xd8cfc0),p:[-143,.45,e]},{g:Z(2.3,2.3,.16,14),m:J(9425126),p:[-143,.95,e]},{g:Z(.16,.22,1.6,6),m:J(0xc9ecf7),p:[-143,1.7,e]},{g:Y(.34,8,6),m:J(0xe3f6ff),p:[-143,2.7,e]}),s(-143,e,2.9,2.9);d(`mota`,-128,-60,l(-128,-60),16),v(-196,-14),v(-146,-14),v(-146,-90),v(-188,-94),v(-200,-32),v(-134,-88),v(-210,-14)}{let e=q(0xf2a7b8),t=q(0xffd76b),n=q(0xf7e3c0);r.push({g:X(46,1.4,28),m:n,p:[-176,.7,30]},{g:X(44,18,26),m:e,p:[-176,9,30]},{g:X(45,1.2,27),m:t,p:[-176,17.2,30]},{g:Z(5.4,6,2.6,14),m:n,p:[-176,19.1,30]},{g:Y(6.2,16,10),m:t,p:[-176,22.4,30],s:[1,1.08,1]},{g:Z(.14,.14,3,6),m:t,p:[-176,29.6,30]},{g:Y(.45,8,6),m:t,p:[-176,31.2,30]},{g:X(6.2,8.6,.25),m:t,p:[-176,4.3,43.05]},{g:X(4.8,7.6,.3),m:q(8007498),p:[-176,3.8,43.12]});for(let e of[-12.5,12.5])r.push({g:Z(3,3.4,1.4,12),m:n,p:[-176+e,18.7,30]},{g:Y(3.5,12,8),m:t,p:[-176+e,20.8,30]});let i=0;for(let e=-197;e<=-155;e+=1.05)r.push({g:Y(.34,6,5),m:J(i%3==0?0xffd24a:0xff9a2e),p:[e,16.55,43.35]}),i++;o(-198.8,16.2,-153.2,43.8),d(`bhotmota`,-128,30,l(-128,30),17);let a=q(0x9aa0a8),s=q(8357776);r.push({g:Y(3.4,14,10),m:a,p:[-167,3.7,80],s:[1.5,1.05,1]},{g:Y(1.9,12,8),m:a,p:[-162.2,5,80]},{g:Z(.34,.62,3.2,8),m:a,p:[-159.95,3.2,80],r:[0,0,.45]},{g:Y(.32,8,6),m:s,p:[-159.25,1.85,80]},{g:Y(1.4,10,8),m:s,p:[-162.5,5.6,81.7],s:[.6,1,.25]},{g:Y(1.4,10,8),m:s,p:[-162.5,5.6,78.3],s:[.6,1,.25]},{g:rv(.16,1.3,6),m:q(0xfff6e0),p:[-160.6,3.9,80.8],r:[0,0,-1.35]},{g:rv(.16,1.3,6),m:q(0xfff6e0),p:[-160.6,3.9,79.2],r:[0,0,-1.35]},{g:Z(.72,.82,2.6,8),m:a,p:[-170.2,1.3,81.7]},{g:Z(.72,.82,2.6,8),m:a,p:[-170.2,1.3,78.3]},{g:Z(.72,.82,2.6,8),m:a,p:[-164,1.3,81.7]},{g:Z(.72,.82,2.6,8),m:a,p:[-164,1.3,78.3]},{g:Y(.22,6,5),m:q(1316378),p:[-160.6,5.4,80.75]},{g:Y(.22,6,5),m:q(1316378),p:[-160.6,5.4,79.25]}),o(-172.8,76.4,-159.2,83.6);let c=q(0xe8b53a),u=q(0xa9682a);r.push({g:Y(1.5,12,8),m:c,p:[-182,1.6,74],s:[1.4,1,.9]},{g:Y(1.35,12,8),m:u,p:[-180.3,2.5,74]},{g:Y(.86,10,8),m:q(0xf0c24a),p:[-179.8,2.55,74]},{g:Y(.34,8,6),m:q(0xffe2b0),p:[-179.05,2.35,74]},{g:Y(.28,6,5),m:q(0xf0c24a),p:[-180.1,3.45,74.55]},{g:Y(.28,6,5),m:q(0xf0c24a),p:[-180.1,3.45,73.45]},{g:Z(.3,.36,1.5,6),m:c,p:[-183,.75,74.62]},{g:Z(.3,.36,1.5,6),m:c,p:[-183,.75,73.38]},{g:Z(.3,.36,1.5,6),m:c,p:[-180.7,.75,74.62]},{g:Z(.3,.36,1.5,6),m:c,p:[-180.7,.75,73.38]},{g:Z(.1,.1,1.6,6),m:c,p:[-184,2.3,74],r:[0,0,.7]},{g:Y(.26,6,5),m:u,p:[-184.8,3,74]}),o(-185,72.4,-178.2,75.6),v(-210,16),v(-210,48),v(-136,14),v(-148,92),v(-190,60),v(-136,96)}{let t=q(1603570),n=q(0xf2f5fa);r.push({g:X(28,60,28),m:t,p:[-180,30,182]});for(let e of[10,22,34,46])r.push({g:X(28.6,1.2,28.6),m:n,p:[-180,e,182]});r.push({g:X(29,1.6,29),m:n,p:[-180,60.6,182]},{g:Z(.25,.25,8,6),m:q(0x9aa1ab),p:[-180,64.8,182]}),o(-194.2,167.8,-165.8,196.2),m(-180,69.2,182);{let t=new uc({map:S0(`suckercuck`)}),n=new B(new Cl(26,13),t);n.position.set(-180,38,167.7),n.rotation.y=Math.PI,e.add(n)}let i=q(0xffc93c),a=q(0xcfd4da);r.push({g:X(4.4,2.2,4.4),m:a,p:[-160,1.1,152]},{g:X(3.6,4.4,3.2),m:i,p:[-160,4.4,152]},{g:X(1.1,3.6,1.1),m:i,p:[-160,8.2,152.6],r:[-.15,0,0]},{g:Y(.55,8,6),m:i,p:[-160,10,152.85]});for(let e of[-161.25,-160,-158.75])r.push({g:Y(.6,8,6),m:i,p:[e,4.7,153.6]});s(-160,152,2.7,2.7);for(let e of[140,156,172])r.push({g:X(7,.5,7),m:a,p:[-206,.25,e]},{g:Y(3.1,14,8),m:q(0xf4f6f8),p:[-206,1.1,e],s:[1,.62,1]},{g:X(1.8,1.6,.3),m:q(2047882),p:[-202.35,1,e]}),o(-209.4,e-3.2,-202.6,e+3.2);d(`suckercuck`,-136,134,l(-136,134),17),v(-208,128),v(-208,186),v(-150,200),v(-130,208),v(-168,132),v(-196,208)}{let t=q(0xe6d6b0),n=q(0xf0e2c4),i=q(0xcfbc92);r.push({g:X(62,1.2,24),m:i,p:[-56,.6,193]},{g:X(60,17,22),m:t,p:[-56,8.5,193]},{g:X(62,1,24),m:i,p:[-56,17.4,193]},{g:X(58,1.4,3.2),m:n,p:[-56,13.4,180.4]},{g:X(12,34,12),m:n,p:[-56,17,194]},{g:X(12.6,1,12.6),m:i,p:[-56,26,194]},{g:Z(4.6,5.2,2,14),m:n,p:[-56,34.4,194]},{g:Y(5.4,14,10),m:q(0xfff6e0),p:[-56,37,194]},{g:Z(.16,.16,3,6),m:q(0xe8b53a),p:[-56,43.4,194]},{g:X(58,.75,.3),m:J(0xff9933),p:[-56,16.9,180.8]},{g:X(58,.75,.3),m:q(0xfafafa),p:[-56,16.15,180.8]},{g:X(58,.75,.3),m:J(1280008),p:[-56,15.4,180.8]});for(let e=0;e<9;e++){let t=-82+e*6.5;r.push({g:Z(.62,.72,12,10),m:n,p:[t,6.2,181]}),e<8&&r.push({g:X(2.6,5,.2),m:q(3820124),p:[t+3.25,6.4,181.95]})}o(-86.3,180.3,-25.7,204.3),r.push({g:Z(1.2,1.5,.8,10),m:q(0xb9b0a0),p:[-56,.4,168]},{g:Z(.12,.18,21.4,8),m:q(0xcfd4da),p:[-56,11.5,168]},{g:Y(.3,8,6),m:q(0xe8b53a),p:[-56,22.3,168]},{g:X(5,1,.12),m:J(0xff9933),p:[-53.4,19.8,168]},{g:X(5,1,.12),m:q(0xfafafa),p:[-53.4,18.8,168]},{g:X(5,1,.12),m:J(1280008),p:[-53.4,17.8,168]}),s(-56,168,1.3,1.3);let c=new uc({map:S0(`bulldozer`)});for(let[t,n,r]of[[-19,146,.5],[-19,158,-.4]]){let i=Cv(c);i.root.position.set(t,0,n),i.root.rotation.y=r,e.add(i.root),a.push(i.led),s(t,n,2.3,2.3)}d(`sarkar`,-56,127.5,l(-56,127.5),19),v(-94,130),v(-94,160),v(-94,196),v(-18,132),v(-16,206),v(-32,128),v(-98,142)}{let e=q(0xf2f2ea),t=q(0xd8d2c4),n=q(0x9aa1ab);r.push({g:iv(33.6,.2,6,56),m:e,p:[56,.16,171],r:[Math.PI/2,0,0],s:[1,.82,1]});for(let t of[154,188])r.push({g:X(7,3.6,.4),m:e,p:[56,1.9,t]}),o(52.4,t-.45,59.6,t+.45);r.push({g:X(60,3.4,5),m:t,p:[56,1.7,199.5]},{g:X(60,6.8,5),m:t,p:[56,3.4,204.5]},{g:X(60,10.2,5),m:t,p:[56,5.1,209.5]},{g:X(60,.22,4.4),m:J(4161494),p:[56,3.5,199.5]},{g:X(60,.22,4.4),m:J(0xff8a3c),p:[56,6.9,204.5]},{g:X(60,.22,4.4),m:J(5752938),p:[56,10.3,209.5]},{g:X(60,10.4,.6),m:t,p:[56,5.2,212.3]},{g:X(62,.5,17),m:q(0xe8ebee),p:[56,11.6,205]},{g:X(63,.32,17.6),m:q(0xd9452f),p:[56,11.95,205]});for(let e of[28,46,66,84])r.push({g:Z(.24,.24,11.5,6),m:n,p:[e,5.75,197.2]});o(26,196.8,86,212.6);for(let[e,t]of[[28,148],[84,148],[28,190],[84,190]]){let i=Math.atan2(56-e,171-t),a=(56-e)/Math.hypot(56-e,171-t),o=(171-t)/Math.hypot(56-e,171-t);r.push({g:Z(.35,.52,24,8),m:n,p:[e,12,t]},{g:X(4.2,2.4,.9),m:q(3817287),p:[e+a*.7,24.6,t+o*.7],r:[0,i,0]},{g:X(3.8,2,.2),m:J(0xfff3c4),p:[e+a*1.1,24.6,t+o*1.1],r:[0,i,0]}),s(e,t,.75,.75)}d(`stadium`,56,127.5,l(56,127.5),18),v(16,130),v(16,172),v(16,210),v(96,132),v(96,160),v(96,208),v(44,126)}{let t=q(0xd8d4c8),n=q(0x9aa1ab);r.push({g:X(22,10,24),m:q(4026270),p:[137,5,-38]},{g:X(23,.7,25),m:q(3102846),p:[137,10.4,-38]},{g:X(1.6,.3,7),m:q(0xe8ebee),p:[148.6,3.6,-38]}),o(125.8,-50.2,148.2,-25.8);{let t=new uc({map:S0(`port`)}),n=new B(new Cl(14,7),t);n.position.set(148.35,5.8,-38),n.rotation.y=Math.PI/2,e.add(n)}for(let e of[-86,-72])r.push({g:Z(5.4,5.4,.4,18),m:n,p:[140,.2,e]},{g:Z(5,5,8,18),m:q(0xeef0f2),p:[140,4,e]},{g:Y(5,16,8),m:q(0xeef0f2),p:[140,8,e],s:[1,.4,1]},{g:Z(5.08,5.08,1.2,18),m:q(0xd9452f),p:[140,5.4,e]},{g:Z(.5,.5,1.2,8),m:n,p:[140,10.6,e]}),s(140,e,5.5,5.5);r.push({g:Z(4.4,5,2.2,14),m:t,p:[184,1.1,-97]},{g:Z(2.3,3.5,22,12),m:q(0xf4f4ee),p:[184,13.2,-97]},{g:Z(3,3.15,2.6,12),m:q(0xd9452f),p:[184,9,-97]},{g:Z(2.55,2.68,2.6,12),m:q(0xd9452f),p:[184,19,-97]},{g:Z(3.2,3.2,.5,12),m:q(3817287),p:[184,24.4,-97]},{g:Z(1.9,1.9,2.6,10),m:q(2764598),p:[184,26,-97]},{g:Z(1.65,1.65,2.2,10),m:J(0xffe89a),p:[184,26,-97]},{g:rv(2.4,2.2,12),m:q(0xd9452f),p:[184,28.4,-97]},{g:Y(.35,8,6),m:q(3817287),p:[184,29.7,-97]}),o(179.4,-101.5,188.6,-92.4),m(184,30.9,-97),b([-82,-79,-76]),b([-66,-63,-60]),w(186,-48),w(186,-24),d(`port`,128,-62,l(128,-62),17),v(126,-96),v(152,-14),v(124,-14)}r.push({g:X(28,12,26),m:q(8231605),p:[140,6,31]},{g:X(29,.6,27),m:q(5929622),p:[140,12.3,31]});for(let e of[23,31,39])r.push({g:X(.3,6.4,5),m:q(2765632),p:[154.15,3.2,e]});for(let e of[132,137,142,147])r.push({g:X(2.2,.2,22),m:J(0xbfe6ff),p:[e,12.7,31]});o(125.8,17.8,154.2,44.2),r.push({g:X(26,11,28),m:q(0x9a8f7a),p:[141,5.5,78]},{g:X(27,.6,29),m:q(8024416),p:[141,11.3,78]},{g:X(.3,6.4,6),m:q(2765632),p:[154.15,3.2,78]}),o(127.8,63.8,154.2,92.2);{let t=new uc({map:S0(`port`)}),n=new B(new Cl(12,6),t);n.position.set(154.35,6.2,78),n.rotation.y=Math.PI/2,e.add(n)}b([20,23,26]),b([54,57,60]),b([84,87,90]),w(186,42),w(186,72),d(`port`,128,54,l(128,54),17),v(124,14),v(160,96),v(124,100),v(156,14);{let e=q(0xcfd4da);r.push({g:X(12,16,12),m:q(4878223),p:[135,8,160]},{g:X(15,4.6,15),m:q(0xdfe6ec),p:[135,18.4,160]},{g:X(15.3,1.1,15.3),m:J(8373486),p:[135,18.6,160]},{g:X(16,.6,16),m:q(3493995),p:[135,21,160]},{g:Z(.14,.14,6,6),m:e,p:[135,24,160]}),o(128.8,153.8,141.2,166.2),m(135,27.3,160),r.push({g:X(18,11,32),m:q(9411210),p:[137,5.5,192]},{g:X(19,.6,33),m:q(7305834),p:[137,11.3,192]},{g:X(5,6.4,.3),m:q(2765632),p:[137,3.2,175.85]}),o(127.8,175.8,146.2,208.2),b([132,135,138]),b([162,165,168]),b([190,193,196]),w(186,150),w(186,178),d(`port`,132,132,l(132,132),16),v(152,130),v(150,213),v(124,172),v(188,212)}for(let e of ry)A(e.x,e.z,e.len);{let e=q(3817287);for(let t=-98;t<=212;t+=6)Math.abs(t)<13||r.push({g:Z(.32,.4,.95,8),m:e,p:[191,.48,t]})}return e.add(av(r)),{update:(e,t)=>{let n=.75+.45*(Math.sin(t*5)+1)*.5;for(let e of i)e.scale.setScalar(n);let r=1+Math.sin(t*6)*.35;for(let e of a)e.scale.setScalar(r)}}}var cy=1513499,ly=1976883,uy=2369324,dy=0xc4cad2,fy=0xfff1c2,py=0xff3b2f;function my(e,t={}){return e.rotation.order=`YXZ`,{root:e,wheels:[],steer:[],...t}}function hy(e,t,n){let r=new z,i=new B(Z(e,e,t,14),q(cy));i.rotation.z=Math.PI/2,i.castShadow=!0,r.add(i);let a=new B(Z(e*.55,e*.55,t+.03,10),q(n));return a.rotation.z=Math.PI/2,r.add(a),r}function gy(e,t,n){for(let r of n){let n=hy(r.r,r.w,r.rim??dy);if(r.front){let i=new z;i.position.set(r.x,r.y??r.r,r.z),i.add(n),e.add(i),t.steer.push(i)}else n.position.set(r.x,r.y??r.r,r.z),e.add(n);t.wheels.push(n)}}function _y(){let e=q(0xe2557f),t=q(0xf3ead6),n=q(uy),r=q(3811870),i=new z;i.add(av([{g:X(.46,.14,1.1),m:t,p:[0,.36,.05]},{g:X(.4,.5,.5),m:e,p:[0,.62,.55]},{g:X(.42,.16,.66),m:e,p:[0,.58,-.55]},{g:X(.42,.34,.64),m:e,p:[0,.76,-.62]},{g:X(.4,.12,.72),m:r,p:[0,.94,-.45]},{g:X(.44,.1,.34),m:e,p:[0,.86,-.99]},{g:Z(.04,.05,.62,6),m:n,p:[0,.86,.62],r:[.3,0,0]},{g:X(.62,.06,.07),m:n,p:[0,1.14,.52]},{g:Z(.045,.045,.14,6),m:q(1118484),p:[-.3,1.14,.52],r:[0,0,Math.PI/2]},{g:Z(.045,.045,.14,6),m:q(1118484),p:[.3,1.14,.52],r:[0,0,Math.PI/2]},{g:Y(.1),m:J(fy),p:[0,.98,.66]},{g:Y(.05),m:J(py),p:[0,.86,-1.17]},{g:X(.2,.08,.5),m:e,p:[0,.5,.86]}]));let a=my(i),o=hy(.24,.16,0xf3ead6);o.position.set(0,.24,.86),i.add(o),a.wheels.push(o);let s=hy(.24,.18,0xf3ead6);return s.position.set(0,.24,-.68),i.add(s),a.wheels.push(s),a}function vy(){let e=q(0xc9302c),t=q(uy),n=q(dy),r=q(2759698),i=new z;i.add(av([{g:X(.06,.06,1.1),m:e,p:[0,.82,.05]},{g:Z(.035,.035,.86,6),m:e,p:[0,.62,-.12],r:[.5,0,0]},{g:Z(.03,.03,.72,6),m:e,p:[0,.58,-.42],r:[-.35,0,0]},{g:Z(.035,.035,.78,6),m:t,p:[0,.7,.64],r:[.42,0,0]},{g:Z(.03,.03,.6,6),m:n,p:[-.2,.52,-.6],r:[0,0,.5]},{g:Z(.03,.03,.6,6),m:n,p:[.2,.52,-.6],r:[0,0,-.5]},{g:Z(.03,.03,.62,6),m:t,p:[0,1.02,.5],r:[0,0,Math.PI/2]},{g:Z(.045,.045,.12,6),m:r,p:[-.3,1.02,.5],r:[0,0,Math.PI/2]},{g:Z(.045,.045,.12,6),m:r,p:[.3,1.02,.5],r:[0,0,Math.PI/2]},{g:X(.16,.08,.34),m:r,p:[0,.98,-.32]},{g:X(.3,.04,.5),m:n,p:[0,.78,-.8]},{g:Y(.05),m:J(0xf2c21a),p:[-.2,1.07,.5]},{g:Z(.035,.035,.5,6),m:t,p:[0,.42,-.08],r:[0,0,Math.PI/2]}]));let a=my(i),o=e=>{let t=new z,n=new B(iv(.32,.045,6,16),q(cy));n.rotation.y=Math.PI/2,n.castShadow=!0,t.add(n);let r=q(dy);for(let e=0;e<3;e++){let n=new B(X(.02,.62,.03),r);n.rotation.x=e*Math.PI/3,t.add(n)}let o=new B(Z(.05,.05,.1,8),r);o.rotation.z=Math.PI/2,t.add(o),t.position.set(0,.365,e),i.add(t),a.wheels.push(t)};return o(.86),o(-.82),a}function yy(){let e=q(0xf2c14e),t=q(3120731),n=q(1842722),r=q(2759698),i=q(8366261),a=new z;a.add(av([{g:X(1.3,.36,2.1),m:t,p:[0,.5,-.05]},{g:X(1.24,.3,.5),m:e,p:[0,.7,.84]},{g:X(.5,.3,.5),m:e,p:[0,.72,.55]},{g:X(1.14,.14,.62),m:r,p:[0,.78,-.2]},{g:X(1.14,.46,.12),m:r,p:[0,1.04,-.56]},{g:X(1.34,.1,1),m:e,p:[0,1.76,.51]},{g:X(1.38,.08,.16),m:n,p:[0,1.7,.94]},{g:Z(.04,.04,.86,6),m:n,p:[-.6,1.28,.86]},{g:Z(.04,.04,.86,6),m:n,p:[.6,1.28,.86]},{g:Z(.04,.04,.86,6),m:n,p:[-.6,1.28,.08]},{g:Z(.04,.04,.86,6),m:n,p:[.6,1.28,.08]},{g:X(1.16,.6,.04),m:i,p:[0,1.3,.9],r:[-.14,0,0]},{g:X(.06,.3,1.3),m:t,p:[-.63,.84,-.25]},{g:X(.06,.3,1.3),m:t,p:[.63,.84,-.25]},{g:Y(.1),m:J(fy),p:[0,.72,1.09]},{g:Z(.03,.03,.46,6),m:n,p:[0,.98,.74],r:[.5,0,0]},{g:X(.46,.05,.05),m:n,p:[0,1.08,.64]},{g:Y(.05),m:J(py),p:[-.42,.62,-1.1]},{g:Y(.05),m:J(py),p:[.42,.62,-1.1]},{g:X(1,.08,.08),m:n,p:[0,.44,-1.12]}]));let o=my(a);return gy(a,o,[{x:0,z:.95,r:.26,w:.14,front:!0,rim:0x9aa1ab},{x:-.66,z:-.66,r:.26,w:.16,rim:0x9aa1ab},{x:.66,z:-.66,r:.26,w:.16,rim:0x9aa1ab}]),o}function by(){let e=q(0xf1efe6),t=q(ly),n=q(2764083),r=new z;r.add(av([{g:X(1.55,.5,3.3),m:e,p:[0,.62,0]},{g:X(1.45,.56,1.95),m:e,p:[0,1.07,-.18]},{g:X(1.47,.32,1.62),m:t,p:[0,1.1,-.16]},{g:X(1.36,.36,.06),m:t,p:[0,1.08,.81],r:[-.42,0,0]},{g:X(1.6,.16,.16),m:n,p:[0,.4,1.62]},{g:X(1.6,.16,.16),m:n,p:[0,.4,-1.62]},{g:X(1.3,.14,.06),m:n,p:[0,.6,1.66]},{g:Y(.1),m:J(fy),p:[-.52,.72,1.63]},{g:Y(.1),m:J(fy),p:[.52,.72,1.63]},{g:X(.24,.16,.05),m:J(py),p:[-.56,.74,-1.66]},{g:X(.24,.16,.05),m:J(py),p:[.56,.74,-1.66]}]));let i=my(r);return gy(r,i,[{x:-.7,z:1.05,r:.3,w:.22,front:!0},{x:.7,z:1.05,r:.3,w:.22,front:!0},{x:-.7,z:-1.05,r:.3,w:.22},{x:.7,z:-1.05,r:.3,w:.22}]),i}function xy(){let e=q(2303531),t=q(0xf2c21a),n=q(ly),r=q(dy),i=q(uy),a=new z;a.add(av([{g:X(1.72,.52,4.4),m:e,p:[0,.66,0]},{g:X(1.74,.18,4.42),m:t,p:[0,.8,0]},{g:X(1.62,.52,2.2),m:t,p:[0,1.17,-.2]},{g:X(1.64,.32,1.72),m:n,p:[0,1.19,-.2]},{g:X(1.48,.36,.06),m:n,p:[0,1.16,.86],r:[-.45,0,0]},{g:X(1.48,.34,.06),m:n,p:[0,1.16,-1.26],r:[.45,0,0]},{g:X(.62,.2,.26),m:t,p:[0,1.53,-.15]},{g:X(.64,.06,.28),m:i,p:[0,1.56,-.15]},{g:X(1.8,.14,.2),m:r,p:[0,.42,2.2]},{g:X(1.8,.14,.2),m:r,p:[0,.42,-2.2]},{g:X(.86,.22,.06),m:i,p:[0,.7,2.21]},{g:Y(.11),m:J(fy),p:[-.6,.74,2.19]},{g:Y(.11),m:J(fy),p:[.6,.74,2.19]},{g:X(.3,.14,.05),m:J(py),p:[-.62,.76,-2.21]},{g:X(.3,.14,.05),m:J(py),p:[.62,.76,-2.21]}]));let o=my(a);return gy(a,o,[{x:-.78,z:1.4,r:.33,w:.24,front:!0},{x:.78,z:1.4,r:.33,w:.24,front:!0},{x:-.78,z:-1.4,r:.33,w:.24},{x:.78,z:-1.4,r:.33,w:.24}]),o}function Sy(){let e=q(0xecedef),t=q(ly),n=q(2501168),r=q(dy),i=new z;i.add(av([{g:X(1.85,.74,4.3),m:e,p:[0,.8,0]},{g:X(1.76,.72,2.95),m:e,p:[0,1.52,-.35]},{g:X(1.78,.44,2.62),m:t,p:[0,1.56,-.32]},{g:X(1.56,.44,.06),m:t,p:[0,1.5,1.1],r:[-.3,0,0]},{g:X(1.5,.06,.08),m:n,p:[0,1.94,.5]},{g:X(1.5,.06,.08),m:n,p:[0,1.94,-1.2]},{g:X(.07,.1,1.9),m:n,p:[-.62,1.92,-.35]},{g:X(.07,.1,1.9),m:n,p:[.62,1.92,-.35]},{g:X(1.7,.36,.1),m:r,p:[0,.72,2.22]},{g:X(1.3,.08,.12),m:r,p:[0,.98,2.22]},{g:X(1.9,.18,.2),m:n,p:[0,.44,2.18]},{g:X(1.9,.18,.2),m:n,p:[0,.44,-2.18]},{g:Z(.36,.36,.2,12),m:q(cy),p:[0,1.05,-2.24],r:[Math.PI/2,0,0]},{g:Z(.2,.2,.22,10),m:r,p:[0,1.05,-2.24],r:[Math.PI/2,0,0]},{g:X(.12,.08,2.2),m:n,p:[-.95,.4,0]},{g:X(.12,.08,2.2),m:n,p:[.95,.4,0]},{g:Y(.12),m:J(fy),p:[-.62,.92,2.15]},{g:Y(.12),m:J(fy),p:[.62,.92,2.15]},{g:X(.24,.3,.05),m:J(py),p:[-.74,.98,-2.16]},{g:X(.24,.3,.05),m:J(py),p:[.74,.98,-2.16]}]));let a=my(i);return gy(i,a,[{x:-.84,z:1.4,r:.4,w:.28,front:!0,rim:9080985},{x:.84,z:1.4,r:.4,w:.28,front:!0,rim:9080985},{x:-.84,z:-1.4,r:.4,w:.28,rim:9080985},{x:.84,z:-1.4,r:.4,w:.28,rim:9080985}]),a}function Cy(){let e=q(0xe2701e),t=q(1776672),n=q(ly),r=q(2303531),i=q(dy),a=new z;a.add(av([{g:X(1.9,.5,4.7),m:e,p:[0,.62,0]},{g:X(1.7,.46,1.95),m:e,p:[0,1.08,-.5]},{g:X(1.72,.3,1.55),m:n,p:[0,1.1,-.5]},{g:X(1.5,.34,.06),m:n,p:[0,1.07,.5],r:[-.5,0,0]},{g:X(1.5,.32,.06),m:n,p:[0,1.07,-1.5],r:[.5,0,0]},{g:X(.2,.012,2.2),m:t,p:[-.2,.876,1.28]},{g:X(.2,.012,2.2),m:t,p:[.2,.876,1.28]},{g:X(.2,.012,1.9),m:t,p:[-.2,1.316,-.5]},{g:X(.2,.012,1.9),m:t,p:[.2,1.316,-.5]},{g:X(.2,.012,1.1),m:t,p:[-.2,.876,-1.85]},{g:X(.2,.012,1.1),m:t,p:[.2,.876,-1.85]},{g:X(.56,.16,.8),m:r,p:[0,.93,1.45]},{g:X(.4,.1,.2),m:r,p:[0,.98,1.86]},{g:X(1.46,.28,.08),m:r,p:[0,.66,2.35]},{g:X(1.94,.16,.16),m:i,p:[0,.44,2.33]},{g:X(1.94,.16,.16),m:i,p:[0,.44,-2.33]},{g:Y(.1),m:J(fy),p:[-.68,.7,2.33]},{g:Y(.1),m:J(fy),p:[.68,.7,2.33]},{g:X(1.5,.14,.05),m:J(py),p:[0,.72,-2.36]}]));let o=my(a);return gy(a,o,[{x:-.86,z:1.5,r:.36,w:.28,front:!0,rim:3093306},{x:.86,z:1.5,r:.36,w:.28,front:!0,rim:3093306},{x:-.86,z:-1.5,r:.36,w:.28,rim:3093306},{x:.86,z:-1.5,r:.36,w:.28,rim:3093306}]),o}function wy(){let e=q(0xd42a2a),t=q(0xf3f1ea),n=q(1974566),r=q(ly),i=new z;i.add(av([{g:X(1.95,.42,4.5),m:e,p:[0,.52,0]},{g:X(1.55,.4,1.85),m:e,p:[0,.92,-.35]},{g:X(1.58,.28,1.5),m:r,p:[0,.95,-.35]},{g:X(1.36,.3,.06),m:r,p:[0,.92,.58],r:[-.55,0,0]},{g:X(1.36,.3,.06),m:r,p:[0,.92,-1.28],r:[.55,0,0]},{g:X(.34,.012,1.7),m:t,p:[0,.736,1.4]},{g:X(.34,.012,1.7),m:t,p:[0,1.126,-.35]},{g:X(1.95,.08,.5),m:n,p:[0,.28,2.2]},{g:X(.08,.14,3),m:n,p:[-.98,.32,0]},{g:X(.08,.14,3),m:n,p:[.98,.32,0]},{g:X(.08,.22,.12),m:n,p:[-.6,.92,-2.05]},{g:X(.08,.22,.12),m:n,p:[.6,.92,-2.05]},{g:X(1.7,.07,.42),m:n,p:[0,1.07,-2.1]},{g:X(.5,.1,.05),m:J(fy),p:[-.55,.6,2.24]},{g:X(.5,.1,.05),m:J(fy),p:[.55,.6,2.24]},{g:X(1.6,.1,.05),m:J(py),p:[0,.64,-2.26]}]));let a=my(i);return gy(i,a,[{x:-.88,z:1.45,r:.35,w:.3,front:!0,rim:0xe8b33a},{x:.88,z:1.45,r:.35,w:.3,front:!0,rim:0xe8b33a},{x:-.88,z:-1.45,r:.35,w:.3,rim:0xe8b33a},{x:.88,z:-1.45,r:.35,w:.3,rim:0xe8b33a}]),a}function Ty(){let e=q(0x9be03a),t=q(1711136),n=q(ly),r=new z;r.add(av([{g:X(2,.36,4.6),m:e,p:[0,.46,0]},{g:X(1.86,.16,1.4),m:e,p:[0,.6,1.5]},{g:X(1.35,.34,1.55),m:n,p:[0,.82,-.3]},{g:X(.1,.2,3.2),m:t,p:[-1,.32,0]},{g:X(.1,.2,3.2),m:t,p:[1,.32,0]},{g:X(1.9,.1,.4),m:t,p:[0,.3,2.15]},{g:X(1.84,.18,.2),m:t,p:[0,.34,-2.25]},{g:X(.08,.34,.14),m:t,p:[-.62,.98,-2.02]},{g:X(.08,.34,.14),m:t,p:[.62,.98,-2.02]},{g:X(1.9,.06,.46),m:t,p:[0,1.17,-2.1]},{g:X(.42,.07,.05),m:J(fy),p:[-.6,.56,2.3]},{g:X(.42,.07,.05),m:J(fy),p:[.6,.56,2.3]},{g:X(1.7,.08,.05),m:J(py),p:[0,.62,-2.31]},{g:X(.06,.3,.5),m:t,p:[-1,.62,-.9]},{g:X(.06,.3,.5),m:t,p:[1,.62,-.9]}]));let i=my(r);return gy(r,i,[{x:-.9,z:1.5,r:.34,w:.32,front:!0,rim:2237739},{x:.9,z:1.5,r:.34,w:.32,front:!0,rim:2237739},{x:-.9,z:-1.5,r:.34,w:.32,rim:2237739},{x:.9,z:-1.5,r:.34,w:.32,rim:2237739}]),i}function Ey(){let e=q(6959008),t=q(15853e3),n=q(dy),r=q(ly),i=new z;i.add(av([{g:X(1.95,.52,5.2),m:e,p:[0,.62,0]},{g:X(1.7,.46,2.05),m:e,p:[0,1.09,-.55]},{g:X(1.72,.3,1.68),m:r,p:[0,1.11,-.55]},{g:X(1.72,.06,1.95),m:t,p:[0,1.34,-.55]},{g:X(1.5,.34,.06),m:r,p:[0,1.08,.48],r:[-.42,0,0]},{g:X(1.5,.32,.06),m:r,p:[0,1.08,-1.59],r:[.42,0,0]},{g:X(.05,.07,4.7),m:n,p:[-.985,.74,0]},{g:X(.05,.07,4.7),m:n,p:[.985,.74,0]},{g:X(2.04,.18,.22),m:n,p:[0,.42,2.58]},{g:X(2.04,.18,.22),m:n,p:[0,.42,-2.58]},{g:X(1.2,.24,.06),m:n,p:[0,.68,2.6]},{g:Y(.12),m:J(fy),p:[-.66,.74,2.58]},{g:Y(.12),m:J(fy),p:[.66,.74,2.58]},{g:X(.34,.12,.05),m:J(py),p:[-.7,.76,-2.6]},{g:X(.34,.12,.05),m:J(py),p:[.7,.76,-2.6]}]));let a=my(i,{lowrider:!0});return gy(i,a,[{x:-.86,z:1.65,r:.36,w:.24,front:!0,rim:0xf2f0e6},{x:.86,z:1.65,r:.36,w:.24,front:!0,rim:0xf2f0e6},{x:-.86,z:-1.65,r:.36,w:.24,rim:0xf2f0e6},{x:.86,z:-1.65,r:.36,w:.24,rim:0xf2f0e6}]),a}function e2(){let e=q(2380943),t=q(2237996),n=q(ly),r=q(dy),i=q(9067054),a=q(7161122),o=new z;o.add(av([{g:X(1.9,.5,5),m:e,p:[0,.68,0]},{g:X(1.8,.64,1.75),m:e,p:[0,1.24,.55]},{g:X(1.83,.36,1.42),m:n,p:[0,1.28,.55]},{g:X(1.58,.4,.06),m:n,p:[0,1.24,1.32],r:[-.32,0,0]},{g:X(.1,.36,2.5),m:e,p:[-.9,1.1,-1.25]},{g:X(.1,.36,2.5),m:e,p:[.9,1.1,-1.25]},{g:X(1.9,.36,.1),m:e,p:[0,1.1,-2.45]},{g:X(1.7,.06,2.4),m:t,p:[0,.95,-1.25]},{g:X(.62,.6,.62),m:i,p:[-.35,1.28,-1.3]},{g:X(.55,.5,.55),m:a,p:[.38,1.23,-1.75],r:[0,.3,0]},{g:X(1.96,.16,.18),m:r,p:[0,.46,2.48]},{g:X(1.96,.16,.18),m:r,p:[0,.46,-2.48]},{g:X(1.2,.26,.06),m:t,p:[0,.72,2.48]},{g:Y(.11),m:J(fy),p:[-.66,.8,2.46]},{g:Y(.11),m:J(fy),p:[.66,.8,2.46]},{g:X(.26,.18,.05),m:J(py),p:[-.72,.8,-2.48]},{g:X(.26,.18,.05),m:J(py),p:[.72,.8,-2.48]}]));let s=my(o);return gy(o,s,[{x:-.86,z:1.6,r:.38,w:.28,front:!0,rim:0x9aa1ab},{x:.86,z:1.6,r:.38,w:.28,front:!0,rim:0x9aa1ab},{x:-.86,z:-1.6,r:.38,w:.28,rim:0x9aa1ab},{x:.86,z:-1.6,r:.38,w:.28,rim:0x9aa1ab}]),s}function t2(){let e=q(0xf0f1f2),t=q(0xd93b3b),n=q(2501168),r=q(ly),i=new z;i.add(av([{g:X(1.85,1.34,4.5),m:e,p:[0,1.07,0]},{g:X(1.87,.18,4.3),m:t,p:[0,.74,0]},{g:X(1.87,.42,3),m:r,p:[0,1.44,-.35]},{g:X(1.6,.5,.06),m:r,p:[0,1.38,2.26],r:[-.14,0,0]},{g:X(1.6,.36,.06),m:r,p:[0,1.44,-2.26]},{g:X(1.3,.3,.06),m:n,p:[0,.86,2.26]},{g:X(1.9,.16,.18),m:n,p:[0,.44,2.24]},{g:X(1.9,.16,.18),m:n,p:[0,.44,-2.24]},{g:X(1.5,.06,.08),m:n,p:[0,1.8,1.2]},{g:X(1.5,.06,.08),m:n,p:[0,1.8,-1.2]},{g:X(.07,.1,2.5),m:n,p:[-.62,1.78,0]},{g:X(.07,.1,2.5),m:n,p:[.62,1.78,0]},{g:X(.5,.3,.7),m:q(9067054),p:[.2,1.98,-.6]},{g:Y(.1),m:J(fy),p:[-.62,.86,2.25]},{g:Y(.1),m:J(fy),p:[.62,.86,2.25]},{g:X(.22,.24,.05),m:J(py),p:[-.72,.92,-2.28]},{g:X(.22,.24,.05),m:J(py),p:[.72,.92,-2.28]}]));let a=my(i);return gy(i,a,[{x:-.8,z:1.45,r:.34,w:.24,front:!0,rim:0x9aa1ab},{x:.8,z:1.45,r:.34,w:.24,front:!0,rim:0x9aa1ab},{x:-.8,z:-1.45,r:.34,w:.24,rim:0x9aa1ab},{x:.8,z:-1.45,r:.34,w:.24,rim:0x9aa1ab}]),a}function n2(){let e=q(0xf2c21a),t=q(0xc9302c),n=q(ly),r=q(uy),i=q(0xf3f3ee),a=new z;a.add(av([{g:X(2.4,2.3,8.6),m:e,p:[0,1.6,0]},{g:X(2.42,.5,8.62),m:t,p:[0,.72,0]},{g:X(2.43,.72,7.7),m:n,p:[0,2.02,-.2]},{g:X(2.1,.9,.06),m:n,p:[0,2,4.31]},{g:X(2.1,.7,.06),m:n,p:[0,2.05,-4.31]},{g:X(1.5,.34,.06),m:r,p:[0,2.52,4.32]},{g:X(1.2,.14,.04),m:J(0xffc84a),p:[0,2.52,4.34]},{g:X(.05,1.7,.95),m:r,p:[1.21,1.45,3]},{g:X(.05,1.7,.95),m:r,p:[-1.21,1.45,3]},{g:X(.05,1.7,.95),m:r,p:[1.21,1.45,.6]},{g:X(1.6,.08,.9),m:i,p:[0,2.78,1.8]},{g:X(1.6,.08,.9),m:i,p:[0,2.78,-1.8]},{g:X(2.46,.24,.2),m:r,p:[0,.5,4.3]},{g:X(2.46,.24,.2),m:r,p:[0,.5,-4.3]},{g:Y(.16),m:J(fy),p:[-.86,.98,4.3]},{g:Y(.16),m:J(fy),p:[.86,.98,4.3]},{g:X(.2,.34,.05),m:J(py),p:[-.96,1,-4.33]},{g:X(.2,.34,.05),m:J(py),p:[.96,1,-4.33]}]));let o=my(a);return gy(a,o,[{x:-1.08,z:2.7,r:.5,w:.34,front:!0,rim:9080728},{x:1.08,z:2.7,r:.5,w:.34,front:!0,rim:9080728},{x:-1.08,z:-2.6,r:.5,w:.34,rim:9080728},{x:1.08,z:-2.6,r:.5,w:.34,rim:9080728}]),o}function r2(){let e=q(0xd93b3b),t=q(15853e3),n=q(2068367),r=q(0xf2c21a),i=q(uy),a=q(ly),o=q(dy),s=new z;s.add(av([{g:X(1.7,.28,7.3),m:i,p:[0,.72,0]},{g:X(2.2,1.9,1.85),m:e,p:[0,1.78,2.6]},{g:X(1.9,.62,.06),m:a,p:[0,2.2,3.54],r:[-.1,0,0]},{g:X(.06,.5,.9),m:a,p:[-1.11,2.2,2.75]},{g:X(.06,.5,.9),m:a,p:[1.11,2.2,2.75]},{g:X(1.4,.34,.06),m:i,p:[0,1.3,3.54]},{g:X(2.3,.34,.2),m:o,p:[0,.66,3.58]},{g:X(2.4,2.25,4.9),m:t,p:[0,2.05,-1.05]},{g:X(2.42,.5,4.92),m:n,p:[0,1.32,-1.05]},{g:X(2.42,.3,4.92),m:r,p:[0,2.86,-1.05]},{g:X(2.43,.22,2.4),m:e,p:[0,2.2,-1.05]},{g:X(1.9,.3,.12),m:i,p:[0,.7,-3.55]},{g:Y(.13),m:J(fy),p:[-.8,1.1,3.55]},{g:Y(.13),m:J(fy),p:[.8,1.1,3.55]},{g:X(.24,.16,.05),m:J(py),p:[-.95,1,-3.53]},{g:X(.24,.16,.05),m:J(py),p:[.95,1,-3.53]}]));let c=my(s);return gy(s,c,[{x:-.92,z:2.75,r:.45,w:.3,front:!0,rim:0x9aa1ab},{x:.92,z:2.75,r:.45,w:.3,front:!0,rim:0x9aa1ab},{x:-1,z:-1.5,r:.45,w:.56,rim:0x9aa1ab},{x:1,z:-1.5,r:.45,w:.56,rim:0x9aa1ab},{x:-1,z:-2.6,r:.45,w:.56,rim:0x9aa1ab},{x:1,z:-2.6,r:.45,w:.56,rim:0x9aa1ab}]),c}function i2(){let e=q(0xc9302c),t=q(uy),n=new z;n.add(av([{g:X(.9,.62,1.6),m:e,p:[0,1.02,.42]},{g:X(.8,.42,.08),m:t,p:[0,1.02,1.24]},{g:X(1.06,.2,1.3),m:e,p:[0,.72,.48]},{g:X(.62,.14,.6),m:t,p:[0,1.32,-.5]},{g:X(.62,.5,.12),m:t,p:[0,1.56,-.78]},{g:Z(.05,.06,1.1,6),m:t,p:[.32,1.85,.95]},{g:X(.12,.1,.12),m:t,p:[.32,2.44,.95]},{g:Z(.04,.04,.5,6),m:t,p:[0,1.44,.12],r:[.5,0,0]},{g:iv(.17,.035,6,12),m:t,p:[0,1.62,.28],r:[.9,0,0]},{g:X(.42,.07,1.5),m:e,p:[-.78,1.3,-.55]},{g:X(.42,.07,1.5),m:e,p:[.78,1.3,-.55]},{g:X(1.3,.08,.1),m:t,p:[0,.34,1.05]},{g:X(.08,.5,.1),m:t,p:[-.62,.5,1.05]},{g:X(.08,.5,.1),m:t,p:[.62,.5,1.05]},{g:Y(.09),m:J(fy),p:[-.28,1.12,1.26]},{g:Y(.09),m:J(fy),p:[.28,1.12,1.26]}]));let r=my(n);return gy(n,r,[{x:-.62,z:1.05,r:.3,w:.2,front:!0,rim:0xe8b33a},{x:.62,z:1.05,r:.3,w:.2,front:!0,rim:0xe8b33a},{x:-.78,z:-.55,r:.62,w:.36,rim:0xe8b33a},{x:.78,z:-.55,r:.62,w:.36,rim:0xe8b33a}]),r}function a2(){let e=q(0xf1f2f0),t=q(2059078),n=q(uy),r=q(9418692),i=new z;i.add(av([{g:X(1.2,.2,2.4),m:e,p:[0,.36,0]},{g:X(1.2,.44,.62),m:e,p:[0,.66,.86]},{g:X(1.2,.4,1.05),m:e,p:[0,.64,-.66]},{g:X(1.12,.1,.56),m:n,p:[0,.75,-.25]},{g:X(1.12,.5,.12),m:n,p:[0,1.05,-.56]},{g:X(1.26,.08,2.1),m:t,p:[0,1.78,-.1]},{g:Z(.035,.035,1.1,6),m:n,p:[-.56,1.24,.82]},{g:Z(.035,.035,1.1,6),m:n,p:[.56,1.24,.82]},{g:Z(.035,.035,1.1,6),m:n,p:[-.56,1.24,-.92]},{g:Z(.035,.035,1.1,6),m:n,p:[.56,1.24,-.92]},{g:X(1.05,.56,.04),m:r,p:[0,1.38,.86],r:[-.2,0,0]},{g:Y(.08),m:J(fy),p:[-.4,.72,1.18]},{g:Y(.08),m:J(fy),p:[.4,.72,1.18]},{g:X(1.1,.08,.1),m:n,p:[0,.4,1.2]},{g:X(1.1,.08,.1),m:n,p:[0,.4,-1.2]}]));let a=my(i);return gy(i,a,[{x:-.58,z:.82,r:.24,w:.18,front:!0,rim:0xf1f2f0},{x:.58,z:.82,r:.24,w:.18,front:!0,rim:0xf1f2f0},{x:-.58,z:-.82,r:.24,w:.18,rim:0xf1f2f0},{x:.58,z:-.82,r:.24,w:.18,rim:0xf1f2f0}]),a}function o2(){let e=q(0xd93b3b),t=q(2040358),n=q(0xf2c21a),r=q(ly),i=new z;i.add(av([{g:X(1.5,.3,3.9),m:t,p:[0,1.62,0]},{g:X(.2,.7,.22),m:t,p:[-.8,1.25,1.45]},{g:X(.2,.7,.22),m:t,p:[.8,1.25,1.45]},{g:X(.2,.7,.22),m:t,p:[-.8,1.25,-1.45]},{g:X(.2,.7,.22),m:t,p:[.8,1.25,-1.45]},{g:X(1.9,.6,4.4),m:e,p:[0,2.05,0]},{g:X(1.8,.68,1.75),m:e,p:[0,2.68,.6]},{g:X(1.83,.36,1.4),m:r,p:[0,2.72,.6]},{g:X(1.56,.4,.06),m:r,p:[0,2.68,1.4],r:[-.3,0,0]},{g:X(.1,.42,2.45),m:e,p:[-.9,2.5,-1]},{g:X(.1,.42,2.45),m:e,p:[.9,2.5,-1]},{g:X(1.9,.42,.1),m:e,p:[0,2.5,-2.15]},{g:X(.24,.012,.8),m:n,p:[-.25,2.356,1.85]},{g:X(.24,.012,.8),m:n,p:[.25,2.356,1.85]},{g:X(.24,.012,1.6),m:n,p:[-.25,3.026,.6]},{g:X(.24,.012,1.6),m:n,p:[.25,3.026,.6]},{g:X(2,.2,.24),m:t,p:[0,1.9,2.22]},{g:X(2,.2,.24),m:t,p:[0,1.9,-2.22]},{g:X(1.3,.3,.06),m:t,p:[0,2.1,2.2]},{g:Y(.13),m:J(fy),p:[-.66,2.18,2.2]},{g:Y(.13),m:J(fy),p:[.66,2.18,2.2]},{g:X(.26,.2,.05),m:J(py),p:[-.7,2.2,-2.24]},{g:X(.26,.2,.05),m:J(py),p:[.7,2.2,-2.24]},{g:X(1.1,.08,.16),m:t,p:[0,3.04,.9]},{g:Y(.08),m:J(0xffe27a),p:[-.4,3.12,.9]},{g:Y(.08),m:J(0xffe27a),p:[-.14,3.12,.9]},{g:Y(.08),m:J(0xffe27a),p:[.14,3.12,.9]},{g:Y(.08),m:J(0xffe27a),p:[.4,3.12,.9]}]));let a=my(i);return gy(i,a,[{x:-1.02,z:1.45,r:.82,w:.5,front:!0,rim:0xd0d4da},{x:1.02,z:1.45,r:.82,w:.5,front:!0,rim:0xd0d4da},{x:-1.02,z:-1.45,r:.82,w:.5,rim:0xd0d4da},{x:1.02,z:-1.45,r:.82,w:.5,rim:0xd0d4da}]),a}function s2(){let e=q(0xe07b1f),t=q(uy),n=q(dy),r=q(2764083),i=new z;i.add(av([{g:X(1.5,.16,2.9),m:e,p:[0,.62,.05]},{g:X(1.3,.34,.7),m:e,p:[0,.78,.95]},{g:X(.95,.5,.75),m:t,p:[0,.98,-1.05]},{g:Z(.05,.05,.8,6),m:n,p:[-.3,1.35,-1.35],r:[.5,0,0]},{g:Z(.05,.05,.8,6),m:n,p:[.3,1.35,-1.35],r:[.5,0,0]},{g:X(.86,.12,.6),m:r,p:[0,.82,-.1]},{g:X(.86,.5,.1),m:r,p:[0,1.1,-.44]},{g:X(.07,1.05,.07),m:t,p:[-.6,1.2,-.25]},{g:X(.07,1.05,.07),m:t,p:[.6,1.2,-.25]},{g:X(1.27,.07,.07),m:t,p:[0,1.72,-.25]},{g:X(.07,.85,.07),m:t,p:[-.5,1.1,.72]},{g:X(.07,.85,.07),m:t,p:[.5,1.1,.72]},{g:X(1.07,.07,.07),m:t,p:[0,1.52,.72]},{g:X(.07,.07,1.15),m:t,p:[-.55,1.72,-.78],r:[.35,0,0]},{g:X(.07,.07,1.15),m:t,p:[.55,1.72,-.78],r:[.35,0,0]},{g:Y(.09),m:J(fy),p:[-.42,.86,1.32]},{g:Y(.09),m:J(fy),p:[.42,.86,1.32]},{g:X(1.4,.1,.14),m:t,p:[0,.56,1.4]}]));let a=my(i);return gy(i,a,[{x:-.72,z:1.05,r:.34,w:.24,front:!0,rim:0xe8b33a},{x:.72,z:1.05,r:.34,w:.24,front:!0,rim:0xe8b33a},{x:-.84,z:-1,r:.52,w:.44,rim:0xe8b33a},{x:.84,z:-1,r:.52,w:.44,rim:0xe8b33a}]),a}function c2(){let e=q(0xf3f5f8),t=q(2056104),n=q(2237996),r=q(ly),i=new z;i.add(av([{g:X(1.8,.52,4.5),m:e,p:[0,.66,0]},{g:X(1.82,.22,4.2),m:t,p:[0,.79,0]},{g:X(1.66,.52,2.15),m:e,p:[0,1.17,-.2]},{g:X(1.68,.32,1.72),m:r,p:[0,1.19,-.2]},{g:X(1.5,.36,.06),m:r,p:[0,1.16,.86],r:[-.45,0,0]},{g:X(1.5,.34,.06),m:r,p:[0,1.16,-1.25],r:[.45,0,0]},{g:X(1,.06,.3),m:n,p:[0,1.46,-.2]},{g:X(1.3,.4,.08),m:n,p:[0,.72,2.29]},{g:X(1.8,.16,.2),m:n,p:[0,.44,2.24]},{g:X(1.8,.16,.2),m:n,p:[0,.44,-2.24]},{g:X(.8,.22,.06),m:n,p:[0,.7,2.26]},{g:Y(.11),m:J(fy),p:[-.6,.76,2.24]},{g:Y(.11),m:J(fy),p:[.6,.76,2.24]},{g:X(.3,.14,.05),m:J(py),p:[-.62,.78,-2.26]},{g:X(.3,.14,.05),m:J(py),p:[.62,.78,-2.26]}]));let a=new uc({color:0xff3b2f}),o=new uc({color:4164863}),s=new B(X(.44,.15,.26),a);s.position.set(-.27,1.56,-.2);let c=new B(X(.44,.15,.26),o);c.position.set(.27,1.56,-.2),i.add(s,c);let l=my(i,{siren:{a,b:o,litA:0xff3b2f,dimA:4855058,litB:4164863,dimB:1321034}});return gy(i,l,[{x:-.8,z:1.4,r:.34,w:.26,front:!0,rim:2764083},{x:.8,z:1.4,r:.34,w:.26,front:!0,rim:2764083},{x:-.8,z:-1.4,r:.34,w:.26,rim:2764083},{x:.8,z:-1.4,r:.34,w:.26,rim:2764083}]),l}function l2(){let e=q(0xf3f5f8),t=q(0xd93b3b),n=q(2237996),r=q(ly),i=new z;i.add(av([{g:X(2,1.6,5),m:e,p:[0,1.34,0]},{g:X(2.02,.3,4.9),m:t,p:[0,.98,0]},{g:X(1.7,.56,.06),m:r,p:[0,1.62,2.51],r:[-.12,0,0]},{g:X(.06,.5,1),m:r,p:[-1.01,1.66,1.5]},{g:X(.06,.5,1),m:r,p:[1.01,1.66,1.5]},{g:X(.04,.52,.17),m:t,p:[-1.015,1.62,-.6]},{g:X(.04,.17,.52),m:t,p:[-1.015,1.62,-.6]},{g:X(.04,.52,.17),m:t,p:[1.015,1.62,-.6]},{g:X(.04,.17,.52),m:t,p:[1.015,1.62,-.6]},{g:X(.17,.52,.04),m:t,p:[0,1.5,-2.515]},{g:X(.52,.17,.04),m:t,p:[0,1.5,-2.515]},{g:X(1.4,.3,.06),m:n,p:[0,.95,2.52]},{g:X(2.06,.2,.2),m:n,p:[0,.5,2.48]},{g:X(2.06,.2,.2),m:n,p:[0,.5,-2.48]},{g:X(1.2,.06,.3),m:n,p:[0,2.17,1.6]},{g:Y(.12),m:J(fy),p:[-.7,1,2.5]},{g:Y(.12),m:J(fy),p:[.7,1,2.5]},{g:X(.24,.3,.05),m:J(py),p:[-.8,1.05,-2.52]},{g:X(.24,.3,.05),m:J(py),p:[.8,1.05,-2.52]}]));let a=new uc({color:0xff3b2f}),o=new uc({color:0xfff4d6}),s=new B(X(.42,.15,.26),a);s.position.set(-.3,2.26,1.6);let c=new B(X(.42,.15,.26),o);c.position.set(.3,2.26,1.6),i.add(s,c);let l=my(i,{siren:{a,b:o,litA:0xff3b2f,dimA:4855058,litB:0xfff4d6,dimB:4867126}});return gy(i,l,[{x:-.9,z:1.65,r:.4,w:.28,front:!0,rim:0x9aa1ab},{x:.9,z:1.65,r:.4,w:.28,front:!0,rim:0x9aa1ab},{x:-.9,z:-1.65,r:.4,w:.28,rim:0x9aa1ab},{x:.9,z:-1.65,r:.4,w:.28,rim:0x9aa1ab}]),l}function u2(){let e=q(0xf4f4f0),t=q(1911347),n=q(ly),r=q(0xe8b33a),i=q(dy),a=new z;a.add(av([{g:X(2,.56,7.6),m:e,p:[0,.7,0]},{g:X(1.86,.54,4.4),m:e,p:[0,1.22,-.35]},{g:X(1.89,.34,4.2),m:n,p:[0,1.24,-.35]},{g:X(1.66,.36,.06),m:n,p:[0,1.2,1.87],r:[-.4,0,0]},{g:X(1.66,.34,.06),m:n,p:[0,1.2,-2.57],r:[.4,0,0]},{g:X(1.9,.36,.12),m:e,p:[0,1.24,.45]},{g:X(1.9,.36,.12),m:e,p:[0,1.24,-1.15]},{g:X(2.02,.06,7.4),m:r,p:[0,.94,0]},{g:X(2.04,.18,.22),m:i,p:[0,.44,3.78]},{g:X(2.04,.18,.22),m:i,p:[0,.44,-3.78]},{g:X(1.2,.26,.06),m:i,p:[0,.72,3.8]},{g:X(.9,.3,.06),m:t,p:[0,.72,-3.8]},{g:Y(.11),m:J(fy),p:[-.7,.78,3.78]},{g:Y(.11),m:J(fy),p:[.7,.78,3.78]},{g:X(.28,.14,.05),m:J(py),p:[-.76,.8,-3.8]},{g:X(.28,.14,.05),m:J(py),p:[.76,.8,-3.8]}]));let o=my(a);return gy(a,o,[{x:-.88,z:2.55,r:.36,w:.28,front:!0,rim:0xe8b33a},{x:.88,z:2.55,r:.36,w:.28,front:!0,rim:0xe8b33a},{x:-.88,z:-2.35,r:.36,w:.28,rim:0xe8b33a},{x:.88,z:-2.35,r:.36,w:.28,rim:0xe8b33a}]),o}function d2(){let e=q(0xd93b3b),t=q(2237996),n=q(ly),r=q(0xf2c21a),i=q(dy),a=new z;a.add(av([{g:Y(.95,12,10),m:e,p:[0,1.55,.1],s:[1,.95,1.9]},{g:Y(.82,12,10),m:n,p:[0,1.62,.82],s:[.95,.78,1.25]},{g:X(1.3,.3,2.6),m:t,p:[0,.92,.3]},{g:Z(.14,.34,3.3,8),m:e,p:[0,1.7,-2.55],r:[Math.PI/2,0,0]},{g:Z(.2,.24,.3,8),m:r,p:[0,1.72,-2.2],r:[Math.PI/2,0,0]},{g:X(.09,1,.5),m:e,p:[0,2.25,-4.05]},{g:X(.09,.12,.8),m:e,p:[0,1.7,-4.1]},{g:Y(.09),m:J(py),p:[0,2.82,-4.05]},{g:X(.55,.42,1.1),m:t,p:[-.78,1.98,-.35]},{g:X(.55,.42,1.1),m:t,p:[.78,1.98,-.35]},{g:X(.12,.1,3.1),m:t,p:[-.92,.1,.3]},{g:X(.12,.1,3.1),m:t,p:[.92,.1,.3]},{g:Z(.04,.04,.7,6),m:t,p:[-.74,.45,.95],r:[0,0,-.45]},{g:Z(.04,.04,.7,6),m:t,p:[.74,.45,.95],r:[0,0,.45]},{g:Z(.04,.04,.7,6),m:t,p:[-.74,.45,-.45],r:[0,0,-.45]},{g:Z(.04,.04,.7,6),m:t,p:[.74,.45,-.45],r:[0,0,.45]},{g:Z(.08,.14,.5,8),m:t,p:[0,2.86,.1]},{g:Y(.12),m:J(fy),p:[0,1.05,1.55]},{g:X(.3,.16,.3),m:t,p:[0,2.42,.1]}]));let o=av([{g:X(.26,.05,7.4),m:t,p:[0,0,0]},{g:X(7.4,.05,.26),m:t,p:[0,0,0]},{g:X(.3,.06,.5),m:r,p:[0,0,3.45]},{g:X(.3,.06,.5),m:r,p:[0,0,-3.45]},{g:X(.5,.06,.3),m:r,p:[3.45,0,0]},{g:X(.5,.06,.3),m:r,p:[-3.45,0,0]},{g:Z(.16,.16,.18,8),m:i,p:[0,.04,0]}]);o.position.set(0,3.16,.1),a.add(o);let s=av([{g:X(.05,1.05,.14),m:t},{g:X(.05,.14,1.05),m:t},{g:Z(.08,.08,.16,8),m:i,r:[0,0,Math.PI/2]}]);return s.position.set(.28,2.05,-4.2),a.add(s),my(a,{rotor:o,rotor2:s})}function f2(){let e=Sv();return my(e.root,{wheels:[e.wheelF,e.wheelR]})}function p2(e){switch(e){case`bike`:return f2();case`scooter`:return _y();case`cycle`:return vy();case`auto`:return yy();case`hatchback`:return by();case`taxi`:return xy();case`suv`:return Sy();case`muscle`:return Cy();case`sports`:return wy();case`supercar`:return Ty();case`lowrider`:return Ey();case`pickup`:return e2();case`van`:return t2();case`bus`:return n2();case`truck`:return r2();case`tractor`:return i2();case`golfcart`:return a2();case`monster`:return o2();case`buggy`:return s2();case`police`:return c2();case`ambulance`:return l2();case`limo`:return u2();case`heli`:return d2()}}function m2(e,t,n=1){let r=g2[t];if(r.rider!==`sit`)return;let i=bv(n),a=r.seat??[0,.16,-.32];i.position.set(a[0],a[1],a[2]),i.scale.setScalar(r.seatScale??.85),e.root.add(i)}var h2=e=>e,g2={bike:h2({id:`bike`,name:`Jugaad Bullet`,tag:`MOTO`,kind:`bike`,top:17,accel:9.5,rev:4,turn:2.4,lean:.42,w:1.5,l:1.5,camDist:9.6,wheelR:.34,rider:`sit`,seat:[0,.16,-.32],blob:[.62,1.35]}),scooter:h2({id:`scooter`,name:`Ghop Scooty`,tag:`SCOOTY`,kind:`bike`,top:13.5,accel:8.5,rev:3.5,turn:2.9,lean:.34,w:1,l:1.7,camDist:8.6,wheelR:.24,rider:`sit`,seat:[0,.2,-.42],blob:[.5,1.05]}),cycle:h2({id:`cycle`,name:`Ghop Cycle`,tag:`CYCLE`,kind:`bike`,top:9,accel:5,rev:2,turn:3.3,lean:.26,w:.8,l:1.7,camDist:8,wheelR:.365,rider:`sit`,seat:[0,.22,-.28],silent:!0,blob:[.42,1]}),auto:h2({id:`auto`,name:`Ghop Auto`,tag:`AUTO`,kind:`car`,top:11.5,accel:6.5,rev:3.5,turn:2.7,lean:.18,w:1.5,l:2.4,camDist:10.2,wheelR:.26,rider:`sit`,seat:[0,.28,-.16],seatScale:.56,blob:[.72,1.25]}),hatchback:h2({id:`hatchback`,name:`Chhota Khanjar`,tag:`HATCHBACK`,kind:`car`,top:18,accel:8.5,rev:4.5,turn:2.3,lean:.1,w:1.75,l:3.4,camDist:10.4,wheelR:.3,rider:`hidden`,blob:[.82,1.7]}),taxi:h2({id:`taxi`,name:`Kaali Peeli`,tag:`TAXI`,kind:`car`,top:19,accel:8.8,rev:4.5,turn:2.2,lean:.1,w:1.9,l:4.5,camDist:11,wheelR:.33,rider:`hidden`,blob:[.9,2.3]}),suv:h2({id:`suv`,name:`Dabangg SUV`,tag:`SUV`,kind:`car`,top:16.5,accel:7.4,rev:4.2,turn:2,lean:.11,w:2,l:4.4,camDist:11.6,wheelR:.4,rider:`hidden`,blob:[.98,2.25]}),muscle:h2({id:`muscle`,name:`Sheru Muscle`,tag:`MUSCLE`,kind:`car`,top:23.5,accel:11.5,rev:5,turn:1.95,lean:.13,w:2.05,l:4.8,camDist:11.4,wheelR:.36,rider:`hidden`,blob:[1,2.4]}),sports:h2({id:`sports`,name:`Cheetah Classic`,tag:`SPORTS`,kind:`car`,top:26,accel:12.8,rev:5,turn:2.1,lean:.13,w:2.1,l:4.6,camDist:11.2,wheelR:.35,rider:`hidden`,blob:[1.02,2.3]}),supercar:h2({id:`supercar`,name:`Inferno V12`,tag:`SUPERCAR`,kind:`car`,top:29,accel:14.5,rev:5,turn:2.15,lean:.12,w:2.15,l:4.7,camDist:11.2,wheelR:.34,rider:`hidden`,blob:[1.05,2.35]}),lowrider:h2({id:`lowrider`,name:`Ghoprider`,tag:`LOWRIDER`,kind:`car`,top:17,accel:7.6,rev:4,turn:1.95,lean:.12,w:2.1,l:5.3,camDist:12,wheelR:.36,rider:`hidden`,blob:[1.05,2.65]}),pickup:h2({id:`pickup`,name:`Lorry Pickup`,tag:`PICKUP`,kind:`car`,top:18,accel:8,rev:4.4,turn:1.95,lean:.1,w:2.05,l:5.1,camDist:11.8,wheelR:.38,rider:`hidden`,blob:[1.02,2.55]}),van:h2({id:`van`,name:`Tempo Van`,tag:`VAN`,kind:`car`,top:15,accel:6.6,rev:4,turn:1.9,lean:.1,w:2,l:4.6,camDist:11.8,wheelR:.34,rider:`hidden`,blob:[.98,2.32]}),bus:h2({id:`bus`,name:`Ghop Ghop Bus`,tag:`BUS`,kind:`car`,top:13.5,accel:4.8,rev:3.4,turn:1.14,lean:.06,w:2.6,l:8.8,camDist:15.5,wheelR:.5,rider:`hidden`,blob:[1.28,4.4]}),truck:h2({id:`truck`,name:`HORN OK Lorry`,tag:`TRUCK`,kind:`car`,top:12.5,accel:4.4,rev:3.2,turn:1.3,lean:.06,w:2.55,l:7.6,camDist:15,wheelR:.45,rider:`hidden`,blob:[1.26,3.8]}),tractor:h2({id:`tractor`,name:`Desi Tractor`,tag:`TRACTOR`,kind:`car`,top:9.5,accel:5.2,rev:3,turn:2.05,lean:.1,w:2,l:3.6,camDist:10.6,wheelR:.62,rider:`sit`,seat:[0,.58,-.46],blob:[.85,1.5]}),golfcart:h2({id:`golfcart`,name:`Ghop Cart`,tag:`GOLF CART`,kind:`car`,top:10.5,accel:6,rev:3.2,turn:2.7,lean:.1,w:1.4,l:2.5,camDist:9.2,wheelR:.24,rider:`sit`,seat:[0,0,-.21],seatScale:.67,blob:[.62,1.18]}),monster:h2({id:`monster`,name:`Monster Bhai`,tag:`MONSTER`,kind:`car`,top:14.5,accel:7.6,rev:4,turn:1.75,lean:.12,w:2.5,l:4.8,camDist:13.6,wheelR:.82,rider:`hidden`,blob:[1.15,2.3]}),buggy:h2({id:`buggy`,name:`Daldal Buggy`,tag:`BUGGY`,kind:`car`,top:16.5,accel:9.5,rev:4,turn:2.4,lean:.16,w:1.9,l:3.4,camDist:10.4,wheelR:.52,rider:`sit`,seat:[0,.08,-.06],blob:[.8,1.55]}),police:h2({id:`police`,name:`Police Cruiser`,tag:`POLICE`,kind:`car`,top:24,accel:12,rev:5,turn:2.1,lean:.12,w:1.95,l:4.6,camDist:11.4,wheelR:.34,rider:`hidden`,blob:[.94,2.3]}),ambulance:h2({id:`ambulance`,name:`Ambulance`,tag:`AMBULANCE`,kind:`car`,top:18,accel:8.2,rev:4.2,turn:1.85,lean:.1,w:2.2,l:5.2,camDist:12.8,wheelR:.4,rider:`hidden`,blob:[1.05,2.6]}),limo:h2({id:`limo`,name:`Ghop Limo`,tag:`LIMO`,kind:`car`,top:19.5,accel:8.6,rev:4.4,turn:1.5,lean:.08,w:2.15,l:7.8,camDist:15.5,wheelR:.36,rider:`hidden`,blob:[1.08,3.9]}),heli:h2({id:`heli`,name:`Ghop Chopper`,tag:`HELI`,kind:`heli`,top:26,accel:13,rev:6,turn:1.9,lean:.22,w:2.6,l:6.4,camDist:14,hoverY:3.2,rider:`hidden`,blob:[1.15,2.6]})};Object.keys(g2);var _2={bike:`bike`,scooter:`scooter`,cycle:null,auto:`auto`,hatchback:`car`,taxi:`car`,suv:`van`,muscle:`muscle`,sports:`sport`,supercar:`super`,lowrider:`muscle`,pickup:`van`,van:`van`,bus:`truck`,truck:`truck`,tractor:`tractor`,golfcart:`cart`,monster:`muscle`,buggy:`sport`,police:`muscle`,ambulance:`truck`,limo:`car`,heli:`heli`};function v2(e){return _2[e]}var y2=[{id:`bike`,x:Q.bike.x,z:Q.bike.z,yaw:Q.bike.yaw},{id:`scooter`,x:4.6,z:5.6,yaw:Math.PI/2+.05},{id:`cycle`,x:-8.6,z:5.7,yaw:Math.PI/2+.12},{id:`auto`,x:Q.parkedAuto.x,z:Q.parkedAuto.z,yaw:Q.parkedAuto.yaw},{id:`golfcart`,x:-16.4,z:-5.5,yaw:Math.PI/2+.04},{id:`heli`,x:-11.2,z:.3,yaw:-Math.PI/2+.08},{id:`lowrider`,x:19.6,z:-5.7,yaw:-Math.PI/2},{id:`hatchback`,x:22.6,z:5.5,yaw:Math.PI/2},{id:`van`,x:30,z:-5.8,yaw:-Math.PI/2},{id:`taxi`,x:38,z:5.5,yaw:Math.PI/2},{id:`pickup`,x:44,z:-5.7,yaw:-Math.PI/2},{id:`sports`,x:54,z:5.5,yaw:Math.PI/2-.04},{id:`supercar`,x:62,z:-5.6,yaw:-Math.PI/2+.05},{id:`truck`,x:72,z:-5.9,yaw:-Math.PI/2},{id:`suv`,x:-22,z:-5.6,yaw:-Math.PI/2},{id:`muscle`,x:-36,z:5.6,yaw:Math.PI/2},{id:`monster`,x:-46,z:-5.9,yaw:-Math.PI/2},{id:`tractor`,x:-62,z:5.6,yaw:Math.PI/2+.08},{id:`limo`,x:-74,z:5.9,yaw:Math.PI/2},{id:`bus`,x:-81,z:-5.9,yaw:-Math.PI/2},{id:`buggy`,x:-88,z:5.7,yaw:Math.PI/2},{id:`police`,x:5.6,z:46,yaw:.03},{id:`ambulance`,x:-5.6,z:56,yaw:.03},{id:`scooter`,x:-160,z:-133,yaw:.5},{id:`taxi`,x:-50,z:-136,yaw:.45},{id:`sports`,x:50,z:-142,yaw:.7},{id:`supercar`,x:180,z:-134,yaw:1.2},{id:`limo`,x:-136,z:-86,yaw:.15},{id:`tractor`,x:-134,z:56,yaw:.45},{id:`scooter`,x:-160,z:142,yaw:.6},{id:`police`,x:-82,z:142,yaw:Math.PI/2},{id:`auto`,x:36,z:132,yaw:.3},{id:`bus`,x:146,z:5.6,yaw:Math.PI/2},{id:`van`,x:132,z:-62,yaw:.05},{id:`truck`,x:138,z:52,yaw:0},{id:`pickup`,x:140,z:148,yaw:1.45}],b2=[[`SHARMA TEA STALL`,`#b3261e`,`#fff3d6`],[`GHOP GENERAL STORE`,`#1f5fa8`,`#ffffff`],[`MISAL CENTRE`,`#f2b544`,`#2a1402`],[`PAAN HOUSE`,`#2f7d46`,`#fff7e0`],[`MOBILE REPAIR`,`#6a3fb5`,`#ffffff`],[`VADA PAV CORNER`,`#e07b1f`,`#fff7e0`],[`LUCKY TAILORS`,`#0f8f8f`,`#ffffff`],[`SAGAR SWEETS`,`#c2185b`,`#fff3d6`]],x2=[0xd93b3b,3120731,2845872,0xe07b1f,8141549];function S2(e){let t=[];t.push({minX:Tv.waterX,maxX:Tv.waterX+4e3,minZ:-Tv.far-200,maxZ:Tv.far+200});let n=d0(2026),r=new B(new wl(640,24,16),new uc({map:h0(),side:1,fog:!1,depthWrite:!1}));e.add(r);let i=new rc(new gs({map:g0(),color:0xffe2b0,transparent:!0,opacity:.95,blending:2,depthWrite:!1,fog:!1}));i.position.set(-400,132,212),i.scale.set(260,260,1),e.add(i);let a=new B(new Cl(16e3,16e3),new uu({color:0xbf9c72}));a.rotation.x=-Math.PI/2,a.position.y=-.15,e.add(a);let o=new B(new Cl(480,480),new uu({map:y0()}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,e.add(o);let s=b0.map((e,t)=>x0(e,t*17+3)),c=b0.map(e=>new uu({color:new ia(e).multiplyScalar(.5)})),l=b2.map(([e,t,n])=>new uc({map:C0(e,t,n)})),u=x2.map(e=>q(e)),d=0,f=(r,i,a,o,f)=>{let p=i-r,m=o-a,h=f===0?9+n()*6:f===1?13+n()*9:16+n()*14;n()<.12&&(h*=1.25),h=Math.round(h);let g=Math.floor(n()*b0.length),_=s[g].clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(p/4)),Math.max(1,Math.round(h/4)));let v=new uu({map:_}),y=c[g],b=new B(new hl(p,h,m),[v,v,y,y,v,v]);b.position.set((r+i)/2,h/2,(a+o)/2),b.castShadow=!0,b.receiveShadow=!0,e.add(b),t.push({minX:r,maxX:i,minZ:a,maxZ:o});let x=(r+i)/2;if(f===0&&Math.abs(x)<62&&Math.abs(x)>21&&h>=8){let t=o<=-9.5&&o>=-10.6;if(t||a>=9.5&&a<=10.6){let n=d%b2.length,r=u[d%u.length];d++;let i=t?1:-1,s=t?o:a,c=new B(new hl(p*.78,.1,1.25),r);c.position.set(x,3.15,s+i*.6),c.rotation.x=i*.26,c.castShadow=!0,e.add(c);let f=new B(new Cl(Math.min(p*.62,7),.85),l[n]);f.position.set(x,4,s+i*.06),f.rotation.y=t?0:Math.PI,e.add(f)}}};for(let[e,t,r,i]of[[10.5,101.5,10.5,101.5],[-101.5,-10.5,10.5,101.5],[10.5,101.5,-101.5,-10.5],[-101.5,-10.5,-101.5,-10.5]]){let a=Math.sign(e+t),o=Math.sign(r+i),s=0,c=o>0?r+.6:i-.6;for(;s<7;s++){let l=11+n()*4,u=o>0?c:c-l,d=o>0?c+l:c;if(o>0?d>i:u<r)break;let p=a>0?e+.6:t-.6;for(;;){let r=10+n()*6,i=a>0?p:p-r,o=a>0?p+r:p;if(a>0?o>t:i<e)break;let c=(i+o)/2,m=(u+d)/2,h=Math.sign(c)*Math.max(0,Math.abs(c)-r/2),g=Math.sign(m)*Math.max(0,Math.abs(m)-l/2);Math.hypot(h,g)>18.5&&n()>.07&&f(i,o,u,d,s),p=a>0?p+r+1.1+n()*1.3:p-r-1.1-n()*1.3}c=o>0?c+l+2.2+n()*1.4:c-l-2.2-n()*1.4}}let p=[],m=q(7031343),h=q(4165455),g=q(5744730);for(let[e,n]of[[-30,-9.1],[30,-9.1],[-58,9.1],[58,9.1],[-70,-9.1],[72,9.1],[-8.2,-34],[8.2,36],[-8.2,52],[8.2,-56],[-42,-9.1],[42,9.1],[-84,9.1],[82,-9.1],[-8.2,-72],[8.2,-80],[-8.2,68],[8.2,74],[-8.2,92],[8.2,90],[-103.2,-56],[-103.2,40],[103.2,-40],[103.2,50],[-60,-103.2],[60,-103.2],[-48,103.2],[48,103.2],[-80,-120.75],[80,-120.75],[-80,120.75],[80,120.75],[120.75,-70],[120.75,70],[-120.75,-70],[-120.75,70]])p.push({g:Z(.16,.24,2.8,6),m,p:[e,1.4,n]},{g:Y(1.45,8,6),m:h,p:[e,4.1,n],s:[1,.85,1]},{g:Y(1,8,6),m:g,p:[e+.8,4.9,n-.3]},{g:Y(.9,8,6),m:g,p:[e-.9,4.6,n+.5]}),t.push({minX:e-.32,maxX:e+.32,minZ:n-.32,maxZ:n+.32});e.add(av(p));let _=q(3817287),v=q(2303531);for(let t of iy){let n=new z;n.position.set(t.x,0,t.z),n.rotation.y=t.rot,n.add(av([{g:Z(.16,.2,7,6),m:_,p:[-4.2,3.5,0]},{g:Z(.16,.2,7,6),m:_,p:[4.2,3.5,0]},{g:X(11.4,6,.25),m:v,p:[0,9.4,0]},{g:X(11.7,.3,.5),m:v,p:[0,6.4,0]}]));let r=new B(new Cl(11,5.5),new uc({map:S0(t.kind)}));r.position.set(0,9.4,.15),n.add(r),e.add(n)}{let n=new z;n.position.set(Q.tapri.x,0,Q.tapri.z);let r=q(8014630),i=q(5911576),a=q(9080728),o=q(0xc7ccd4),s=q(0x9aa1ab),c=q(0xe07b1f),l=J(0xffd98a),u=J(0xff9a2e),d=[{g:X(.9,1.05,4.2),m:r,p:[-.55,.525,0]},{g:X(.06,.9,4.2),m:i,p:[-1.01,.5,0]},{g:X(.45,1.85,4.2),m:i,p:[.92,.925,0]},{g:Z(.05,.05,2.7,6),m:i,p:[-.98,1.35,-2]},{g:Z(.05,.05,2.7,6),m:i,p:[-.98,1.35,2]},{g:Z(.05,.05,2.7,6),m:i,p:[.98,1.35,-2]},{g:Z(.05,.05,2.7,6),m:i,p:[.98,1.35,2]},{g:X(3.1,.1,5.2),m:a,p:[-.1,2.78,0],r:[0,0,.1]},{g:X(.06,.5,4.4),m:c,p:[-1.62,2.42,0]},{g:Z(.14,.17,.3,8),m:o,p:[-.5,1.2,1]},{g:Y(.05,6,5),m:J(0xfff1c2),p:[-.5,1.37,1]},{g:X(.5,.14,.5),m:v,p:[-.5,1.12,.1]},{g:Z(.12,.12,.24,8),m:s,p:[-.5,1.31,.1]},{g:Z(.1,.1,.28,8),m:s,p:[-.75,1.19,-1.1],s:[1,1,3.2]},{g:Z(.1,.1,.28,8),m:s,p:[-.75,1.19,1.6],s:[1,1,3.2]},{g:Z(.05,.045,.12,6),m:J(0x9a6a3a),p:[-.85,1.11,-.3]},{g:Z(.05,.045,.12,6),m:J(0x9a6a3a),p:[-.85,1.11,0]},{g:Z(.05,.045,.12,6),m:J(0x9a6a3a),p:[-.85,1.11,.45]},{g:Y(.06),m:l,p:[-1.45,2.18,-1.3]},{g:Y(.06),m:l,p:[-1.45,2.12,0]},{g:Y(.06),m:l,p:[-1.45,2.18,1.3]}];for(let e=-2.05;e<=2.05;e+=.26)d.push({g:Y(.05,6,5),m:u,p:[-1.02,2.12-.18*Math.cos(e*.7),e]});n.add(av(d));let f=new B(new Cl(3.6,1.8),new uc({map:S0(`tapri`)}));f.position.set(-1.26,3.72,0),f.rotation.y=-Math.PI/2,n.add(f);let p=new B(new hl(.08,1.9,3.7),v);p.position.set(-1.2,3.72,0),n.add(p);let m=new xd(0xffb347,26,17,2);m.position.set(-1.2,2.3,0),n.add(m);let h=av([{g:Z(.22,.26,.45,8),m:r,p:[-1.75,.225,1.6]},{g:Z(.22,.26,.45,8),m:r,p:[-1.75,.225,-1.7]},{g:X(.6,.5,.6),m:i,p:[-1.5,.25,-2.5]}]);n.add(h),e.add(n),t.push({minX:6.5,maxX:9.75,minZ:-8.3,maxZ:-3.7})}{let t=[],n=[];for(let[e,n]of[[-13.6,-8.4],[13.6,-8.4],[-13.6,8.4],[13.6,8.4]])t.push({g:Z(.08,.12,6.3,6),m:_,p:[e,3.15,n]});let r=[[[-13.6,-8.4],[13.6,8.4]],[[-13.6,8.4],[13.6,-8.4]]],i=J(0xffd27a);for(let[[e,t],[a,o]]of r)for(let r=1;r<24;r++){let s=r/24,c=e+(a-e)*s,l=t+(o-t)*s,u=6.1-4.6*s*(1-s);n.push({g:Y(.075,6,5),m:i,p:[c,u,l]})}e.add(av(t)),e.add(av(n))}{let n=q(0xd9c9a8),r=q(0xb8a788),i=new z;i.position.set(Q.portGate.x,0,0),i.add(av([{g:X(2.2,11,2.2),m:n,p:[0,5.5,-8.6]},{g:X(2.2,11,2.2),m:n,p:[0,5.5,8.6]},{g:X(2.6,2,19.6),m:r,p:[0,12,0]},{g:X(3,.5,20.4),m:n,p:[0,13.2,0]}]));let a=new B(new Cl(17.5,4.4),new uc({map:S0(`port`)}));a.position.set(-1.35,12,0),a.rotation.y=-Math.PI/2,i.add(a),e.add(i),t.push({minX:86.9,maxX:89.1,minZ:-9.7,maxZ:-7.5}),t.push({minX:86.9,maxX:89.1,minZ:7.5,maxZ:9.7})}let y=(()=>{let n=Cv(new uc({map:S0(`bulldozer`)}));n.root.position.set(Q.bulldozer.x,0,Q.bulldozer.z),n.root.rotation.y=Q.bulldozer.yaw,e.add(n.root);let r={minX:Q.bulldozer.x-2.3,maxX:Q.bulldozer.x+2.3,minZ:Q.bulldozer.z-2.3,maxZ:Q.bulldozer.z+2.3};return t.push(r),{root:n.root,collider:r,led:n.led}})(),b=[],x=cv();x.root.position.set(Q.papaJack.x,0,Q.papaJack.z),x.root.rotation.y=-Math.PI/2,e.add(x.root),b.push(x);let S=lv();S.root.position.set(Q.oggy.x,0,Q.oggy.z),S.root.rotation.y=Math.atan2(Q.spawn.x-Q.oggy.x,Q.spawn.z-Q.oggy.z),e.add(S.root),b.push(S);let C=hv(101);C.root.position.set(Q.sharma.x,0,Q.sharma.z),C.root.rotation.y=Q.sharma.yaw,e.add(C.root),b.push(C);let w=hv(55);w.root.position.set(Q.portCustomer.x,0,Q.portCustomer.z),w.root.rotation.y=Q.portCustomer.yaw,e.add(w.root),b.push(w);let T=[],E=[];[{axis:`x`,lane:3.4,dir:1,pos:-140,speed:6.8,id:`scooter`},{axis:`x`,lane:3.4,dir:1,pos:-70,speed:6.8,id:`auto`},{axis:`x`,lane:3.4,dir:1,pos:12,speed:6.8,id:`hatchback`},{axis:`x`,lane:3.4,dir:1,pos:96,speed:6.8,id:`bike`},{axis:`x`,lane:-3.4,dir:-1,pos:150,speed:6.2,id:`van`},{axis:`x`,lane:-3.4,dir:-1,pos:108,speed:6.2,id:`truck`},{axis:`x`,lane:-3.4,dir:-1,pos:60,speed:6.2,id:`taxi`},{axis:`x`,lane:-3.4,dir:-1,pos:-22,speed:6.2,id:`auto`},{axis:`z`,lane:-2.9,dir:1,pos:-170,speed:5.6,id:`pickup`},{axis:`z`,lane:-2.9,dir:1,pos:-50,speed:5.6,id:`auto`},{axis:`z`,lane:-2.9,dir:1,pos:88,speed:5.6,id:`suv`},{axis:`z`,lane:2.9,dir:-1,pos:160,speed:5.6,id:`auto`},{axis:`z`,lane:2.9,dir:-1,pos:44,speed:5.6,id:`hatchback`},{axis:`z`,lane:2.9,dir:-1,pos:-140,speed:5.6,id:`sports`},{axis:`x`,lane:108.6,dir:1,pos:-120,speed:7.8,id:`bus`},{axis:`x`,lane:108.6,dir:1,pos:80,speed:7.8,id:`sports`},{axis:`x`,lane:115.4,dir:-1,pos:60,speed:7.3,id:`taxi`},{axis:`x`,lane:115.4,dir:-1,pos:-150,speed:7.3,id:`van`},{axis:`x`,lane:-115.4,dir:1,pos:-60,speed:7.1,id:`auto`},{axis:`x`,lane:-115.4,dir:1,pos:40,speed:7.1,id:`hatchback`},{axis:`x`,lane:-108.6,dir:-1,pos:120,speed:7.3,id:`suv`},{axis:`x`,lane:-108.6,dir:-1,pos:-150,speed:7.3,id:`bike`},{axis:`z`,lane:108.6,dir:1,pos:-140,speed:7.4,id:`auto`},{axis:`z`,lane:108.6,dir:1,pos:120,speed:7.4,id:`police`},{axis:`z`,lane:115.4,dir:-1,pos:30,speed:7,id:`pickup`},{axis:`z`,lane:115.4,dir:-1,pos:-120,speed:7,id:`ambulance`},{axis:`z`,lane:-115.4,dir:1,pos:90,speed:7.1,id:`muscle`},{axis:`z`,lane:-115.4,dir:1,pos:-160,speed:7.1,id:`bus`},{axis:`z`,lane:-108.6,dir:-1,pos:-40,speed:7.35,id:`hatchback`},{axis:`z`,lane:-108.6,dir:-1,pos:170,speed:7.35,id:`scooter`}].forEach((t,n)=>{let r=g2[t.id],i=p2(t.id);m2(i,t.id,n+7);let a=t.axis===`x`?t.dir>0?Math.PI/2:-Math.PI/2:t.dir>0?0:Math.PI,o=Math.abs(t.lane)>100,s=t.axis===`x`?o?-236:-190:o?-236:-232,c=t.axis===`x`?o?188:190:o?236:232,l=v2(t.id),u={key:`c${n}`,kind:l,x:0,z:0,speed:t.speed,top:r.top};e.add(i.root),T.push({mesh:i,axis:t.axis,lane:t.lane,dir:t.dir,pos:t.pos,speed:t.speed,baseSpeed:t.speed,yaw:a,min:s,max:c,wheelR:r.wheelR??.3,audio:u}),E.push(u)});let D=[];[{a:[-44,-8.9],b:[44,-8.9],speed:1.5},{a:[50,8.9],b:[-24,8.9],speed:1.6},{a:[-8.2,-46],b:[-8.2,32],speed:1.4},{a:[8.2,42],b:[8.2,-38],speed:1.5},{a:[-11,10.2],b:[10.5,.5],speed:1.25},{a:[-8.2,-128],b:[-8.2,-200],speed:1.45},{a:[8.2,-200],b:[8.2,-128],speed:1.4},{a:[-8.2,128],b:[-8.2,204],speed:1.5},{a:[8.2,204],b:[8.2,128],speed:1.4},{a:[-200,-103.2],b:[-130,-103.2],speed:1.5},{a:[130,-103.2],b:[186,-103.2],speed:1.5},{a:[-186,103.2],b:[-124,103.2],speed:1.5},{a:[126,103.2],b:[184,103.2],speed:1.4},{a:[103.2,14],b:[103.2,98],speed:1.45},{a:[-103.2,-98],b:[-103.2,-14],speed:1.45},{a:[-120.8,130],b:[-120.8,206],speed:1.4},{a:[120.8,-206],b:[120.8,-130],speed:1.45},{a:[-98,-103.2],b:[-14,-103.2],speed:1.45},{a:[14,-103.2],b:[98,-103.2],speed:1.5},{a:[-98,103.2],b:[-14,103.2],speed:1.45},{a:[14,103.2],b:[98,103.2],speed:1.5},{a:[103.2,-98],b:[103.2,-14],speed:1.4},{a:[-103.2,14],b:[-103.2,98],speed:1.45},{a:[-200,-120.8],b:[-130,-120.8],speed:1.4},{a:[130,-120.8],b:[186,-120.8],speed:1.45},{a:[-186,120.8],b:[-126,120.8],speed:1.4},{a:[126,120.8],b:[186,120.8],speed:1.45},{a:[120.8,130],b:[120.8,206],speed:1.4},{a:[-120.8,-206],b:[-120.8,-130],speed:1.45}].forEach((t,r)=>{let i=hv(r+3);e.add(i.root);let a=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1]),o=n();D.push({rig:i,ax:t.a[0],az:t.a[1],bx:t.b[0],bz:t.b[1],t:o,dir:1,speed:t.speed,len:a,x:t.a[0]+(t.b[0]-t.a[0])*o,z:t.a[1]+(t.b[1]-t.a[1])*o,state:`walk`,koT:0,kbx:0,kbz:0})});let O=(e,t,n)=>e.state===`walk`&&(e.state=`ko`,e.koT=0,e.kbx=t*8,e.kbz=n*8,!0),k;{let t=[9202319,0x9a6f7a,8022682,0xa17a66,7300224,9073806],r=new Map,i=(e,t)=>{let n=r.get(e);n?n.push(t):r.set(e,[t])};for(let e=0;e<60;e++){let r=e/60*Math.PI*2+n()*.08,a=322+n()*32,o=Math.cos(r)*a,s=Math.sin(r)*a,c=16+n()*18,l=18+n()*58,u=t[Math.floor(n()*t.length)];i(u,{g:X(c,l,14+n()*10),m:J(u),p:[o,l/2,s],r:[0,r+n(),0]})}let a=J(0xb0728a),o=J(9329270),s=-318;i(0xb0728a,{g:X(26,26,18),m:a,p:[s,13,-44]}),i(0xb0728a,{g:X(17,22,13),m:a,p:[s,37,-44]}),i(9329270,{g:X(10,14,9),m:o,p:[s,55,-44]}),i(0xb0728a,{g:Y(6.4,10,8),m:a,p:[s,65,-44]}),i(9329270,{g:Z(.3,.5,9,6),m:o,p:[s,74,-44]});let c=J(4870010),l=J(0xd9a83a),u=-238,d=-240;i(4870010,{g:X(15,64,15),m:c,p:[u,32,d]}),i(0xd9a83a,{g:X(17,3.6,17),m:l,p:[u,65.6,d]}),i(4870010,{g:Y(7.4,10,8),m:c,p:[u,73,d]}),i(0xd9a83a,{g:X(5,1.6,3),m:l,p:[u,71.4,-232.4]}),i(4870010,{g:Z(.3,.5,10,6),m:c,p:[u,84,d]});let f=-338;i(0xe8e4dc,{g:Z(3,3.5,36,10),m:J(0xe8e4dc),p:[22,20,f]}),i(0xd9452f,{g:rv(3,10,10),m:J(0xd9452f),p:[22,43,f]}),i(0xd9452f,{g:X(12,2.2,2.4),m:J(0xd9452f),p:[22,6,f]}),i(8022656,{g:X(22,5,14),m:J(8022656),p:[22,2.5,f]}),i(0xffb02e,{g:rv(2.4,9,8),m:J(0xffb02e),p:[22,2.5,-338.01],r:[Math.PI,0,0]});let p=J(0xb79a86),m=J(9927023);i(0xb79a86,{g:X(30,20,20),m:p,p:[34,10,336]}),i(0xb79a86,{g:X(16,26,16),m:p,p:[34,33,336]}),i(9927023,{g:Y(8.4,10,8),m,p:[34,50,336]}),i(0xb79a86,{g:Z(.35,.6,12,6),m:p,p:[34,62,336]}),k=new z,r.forEach(e=>k.add(av(e))),e.add(k)}let A=sy(e,t);return{colliders:t,peds:D,traffic:E,bulldozer:y,staticRigs:b,hitPed:O,update:(e,t,n,a)=>{r.position.set(n,0,a),i.position.set(n-400,132,a+212),k.visible=Math.abs(n)<236&&Math.abs(a)<236;for(let t of T){let r=t.axis===`x`?t.pos:t.lane,i=t.axis===`x`?t.lane:t.pos,o=Math.hypot(r-n,i-a)<8?0:t.baseSpeed;t.speed=U(t.speed,o,3,e),t.pos+=t.dir*t.speed*e,t.pos>t.max?t.pos=t.min:t.pos<t.min&&(t.pos=t.max);let s=t.axis===`x`?t.pos:t.lane,c=t.axis===`x`?t.lane:t.pos;t.mesh.root.position.set(s,0,c),t.mesh.root.rotation.y=t.yaw;for(let n of t.mesh.wheels)n.rotation.x+=t.speed*e/t.wheelR;t.audio.x=s,t.audio.z=c,t.audio.speed=t.speed}for(let n of D){let r=n.rig.root;if(n.state===`ko`){n.koT+=e,n.x+=n.kbx*e,n.z+=n.kbz*e,n.kbx=U(n.kbx,0,6,e),n.kbz=U(n.kbz,0,6,e),r.position.x=n.x,r.position.z=n.z,r.rotation.x=U(r.rotation.x,-1.42,9,e),n.koT>1.15&&(r.position.y=U(r.position.y,-1.25,4,e)),n.koT>2.4&&(r.visible=!1),n.koT>11.4&&(n.state=`walk`,n.koT=0,n.t=0,n.dir=1,n.kbx=0,n.kbz=0,r.visible=!0,r.rotation.x=0,r.position.y=0);continue}n.t+=n.dir*n.speed*e/n.len,n.t>1?(n.t=1,n.dir=-1):n.t<0&&(n.t=0,n.dir=1);let i=n.ax+(n.bx-n.ax)*n.t,a=n.az+(n.bz-n.az)*n.t;n.x=i,n.z=a,r.position.set(i,0,a);let o=(n.bx-n.ax)*n.dir,s=(n.bz-n.az)*n.dir;r.rotation.y=Math.atan2(o,s),xv(n.rig,e,1,t)}for(let n of b)xv(n,e,0,t);if(y.root.visible){let e=1+Math.sin(t*6)*.35;y.led.scale.setScalar(e)}A.update(e,t)}}}var C2=Tv.chunk,w2=Tv.waterX,T2=7,E2=9.2,e4=2,t4=216,n4=20261224,r4=C2*3,i4=[`GHOPPUR`,`SARSO SARAI`,`PICHHLAGADDI`,`DHOOPGARH`,`NAYA NAGLA`,`KACCHA KHERA`,`TURBANPUR`,`MALAI MAIDAN`,`PIPAL PATTI`,`BHOOT BANGLA`,`RASTA RAMPUR`,`CHUNA BHATTI`,`GAON GANG`,`JUGAD JUNCTION`,`THULLA THANA`,`LAAT SAHIB`,`TIN-TIN NAGAR`,`DHABA DHAMAKA`,`SAMOSA SIDING`,`CHAI CHAURAHA`];function a4(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/4294967296}function o4(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=a4(r,i,n),u=a4(r+1,i,n),d=a4(r,i+1,n),f=a4(r+1,i+1,n);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}function s4(e,t,n){return o4(e,t,n)*.55+o4(e*2.03,t*2.03,n+7)*.3+o4(e*4.1,t*4.1,n+13)*.15}var c4=20261315;function l4(e,t){if(e>150)return`GHOTAM COAST`;let n=Math.floor(e/r4),r=Math.floor(t/r4);return i4[Math.floor(a4(n,r,c4)*i4.length)]}function u4(e,t,n){let r=s4(e/460,t/460,n+31);return r<.34?`fields`:r<.44?`village`:r<.52?`grove`:r<.585?`rocky`:r<.645?`godown`:r<.71?`bustee`:`maidan`}var d4={fields:0x9db56a,village:0xc4a97e,grove:9416291,rocky:0xc9a676,godown:0xa89f8d,bustee:0xb89d80,maidan:0x9fae72,coast:0xb2b97a},f4={fields:`#6f8f52`,village:`#a08a66`,grove:`#5f8a54`,rocky:`#a58a62`,godown:`#8a8578`,bustee:`#9a8168`,maidan:`#7e9360`,coast:`#8c9a66`},p4={fields:`grass`,village:`dirt`,grove:`grass`,rocky:`gravel`,godown:`concrete`,bustee:`dirt`,maidan:`grass`,coast:`grass`};function m4(e,t){if(Math.abs(e)<=t4&&Math.abs(t)<=t4)return`concrete`;if(e>=w2)return`sand`;let n=Math.floor(e/C2),r=Math.floor(t/C2),i=e-n*C2,a=t-r*C2,o=n===1;return i<=E2||a<=E2||a>=C2-E2||!o&&i>=C2-E2?`concrete`:o?e>=w2-20?`sand`:`grass`:p4[u4((n+.5)*C2,(r+.5)*C2,n4)]}var h4=q(4869720),g4=q(0xd9c8a6),_4=q(0xcfc4ad),v4=J(0xffd76b),y4=q(7031343),b4=q(0x9a6a3c),x4=q(6964518),S4=[q(4165455),q(3111498)],C4=q(5744730),w4=q(0xb0a75a),T4=q(0x9a8f80),E4=q(8221541),e3=q(4861724),t3=J(0xffe6a8),n3=J(0xffd27a),r3=q(0x9aa1ab),i3=q(2845872),a3=q(0xc9a86a),o3=q(0xd9b552),s3=q(0x9a744a),c3=q(0xe3cfa0),l3=q(0xc9b384),u3=q(0xeaf4f8),d3=q(0xdcc48f),f3=q(0xf2efe6),p3=q(0xf08a2a),m3=q(0xe8b53a),h3=q(0xff8a1f),g3=q(0xa8452f),_3=q(0xd9d2c0),v3=[`#e07a5f`,`#e9b44c`,`#3ea391`,`#d9779f`,`#7fb3d5`,`#efe0c2`,`#9bc48d`,`#f2a65a`,`#b48ecb`],y3=v3.map(e=>q(parseInt(e.slice(1),16))),b3=[`#c8553d`,`#b5482f`,`#9a5a3a`,`#d99a2b`,`#3f6f8f`,`#6b7280`],x3=b3.map(e=>q(parseInt(e.slice(1),16))),S3=[`#5b8fc9`,`#c8553d`,`#4f9a6a`,`#d9a514`,`#8d99a6`],C3=S3.map(e=>q(parseInt(e.slice(1),16))),w3=[`#d9b23a`,`#7fae4a`,`#c9873a`,`#a8b84a`],T3=[`#b8962e`,`#6a9440`,`#a87432`,`#8c9c3e`],E3=w3.map(e=>q(parseInt(e.slice(1),16))),e6=[`#c8553d`,`#3f6f8f`,`#4f9a6a`,`#d99a2b`,`#7d5ba6`,`#d9d2c0`],t6=e6.map(e=>q(parseInt(e.slice(1),16))),n6=null;function r6(){if(n6)return n6;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,256,256);let n=d0(991);for(let e=0;e<2200;e++){let e=1+n()*3,r=n()*256,i=n()*256;t.fillStyle=n()<.5?`rgba(0,0,0,${(.03+n()*.05).toFixed(3)})`:`rgba(255,255,255,${(.04+n()*.06).toFixed(3)})`;for(let n of[-256,0,256])for(let a of[-256,0,256])t.fillRect(r+n,i+a,e,e)}return n6=new dl(e),n6.wrapS=n6.wrapT=l,n6.repeat.set(7,7),n6.colorSpace=Ct,n6}var i6=new Map;function a6(e,t){return e+`,`+t}function o6(e,t){return!(e>1||e>=-2&&e<=1&&t>=-2&&t<=1)}function s6(e,t,n){var r;let i=e*C2,a=t*C2,o=i+C2,s=Math.min(o,w2),c=a+C2,l=(i+s)/2,u=(a+c)/2,d=o>w2,f=d?`coast`:u4(l,u,n),p=d0(Math.floor(a4(e,t,n+5)*4294967296)),m=(e,t)=>e+p()*(t-e),h=e=>Math.floor(p()*e),g=document.createElement(`canvas`);g.width=g.height=C2*e4;let _=g.getContext(`2d`),v=e=>(e-i)*e4,y=e=>(e-a)*e4,b=(e,t,n,r,i)=>{_.fillStyle=i,_.fillRect(v(e),y(t),(n-e)*e4,(r-t)*e4)},x=(e,t,n,r)=>{_.fillStyle=r,_.beginPath(),_.arc(v(e),y(t),n*e4,0,Math.PI*2),_.fill()};b(i,a,s,c,f4[f]),d&&b(s,a,o,c,`#2c7ea8`);let S=[],C=[],w=(e,t,n,r,i,a,o)=>{S.push({g:e,m:t,p:[n,r,i],r:a,s:o})},T=(e,t,n,r)=>{let i={minX:Math.min(e,n),maxX:Math.max(e,n),minZ:Math.min(t,r),maxZ:Math.max(t,r)};return C.push(i),i},E=(e,t,n,r)=>T(e-n,t-r,e+n,t+r),D=[],O=(e,t,n,r,i)=>{D.push({x0:e-i,z0:t-i,x1:n+i,z1:r+i})},k=(e,t,n,r,i=ee)=>{if(e<j||n>i||t<M||r>te)return!1;for(let i of D)if(e<i.x1&&n>i.x0&&t<i.z1&&r>i.z0)return!1;return!0},A=(e,t,n=26)=>{let r=Math.max(0,ee-j-e),i=Math.max(0,te-M-t);for(let a=0;a<n;a++){let n=j+e/2+p()*r,a=M+t/2+p()*i;if(k(n-e/2,a-t/2,n+e/2,a+t/2))return[n,a]}return null},j=i+E2+2.2,ee=(d?w2-20:s)-E2-2.2,M=a+E2+2.2,te=c-E2-2.2,ne=(e,t,n,r)=>{w(X(n-e,.09,r-t),h4,(e+n)/2,.035,(t+r)/2),b(e,t,n,r,`#6d7782`)},re=(e,t,n,r)=>{w(X(n-e,.13,r-t),g4,(e+n)/2,.05,(t+r)/2),b(e,t,n,r,`#47515a`)};ne(i,a,s,a+T2),re(i,a+T2,s,a+E2),ne(i,c-T2,s,c),re(i,c-E2,s,c-T2),ne(i,a+E2,i+T2,c-E2),re(i+T2,a+E2,i+E2,c-E2),d||(ne(s-T2,a+E2,s,c-E2),re(s-E2,a+E2,s-T2,c-E2));for(let e=11;e<=95;e+=6.5){let t=.42;w(X(2.7,.02,.26),v4,i+e+1.35,.09,a+t),w(X(2.7,.02,.26),v4,i+e+1.35,.09,c-t),w(X(.26,.02,2.7),v4,i+t,.09,a+e+1.35),d||w(X(.26,.02,2.7),v4,s-t,.09,a+e+1.35)}let ie=(e,t,n=1)=>{let r=S4[h(2)];w(Z(.16,.24,2.8,6),y4,e,1.4*n,t,void 0,n),w(Y(1.45,8,6),r,e,4.1*n,t,void 0,[n,.85*n,n]),w(Y(1,8,6),C4,e+.8*n,4.9*n,t-.3*n,void 0,n),w(Y(.9,8,6),C4,e-.9*n,4.6*n,t+.5*n,void 0,n),E(e,t,.34,.34),x(e,t,1.5*n,r===S4[0]?`#3f7f4a`:`#356f43`)},ae=(e,t,n,r)=>{for(let i=0;i<e;i++){let e=m(t,n),i=A(1.3*e,1.3*e);i&&(O(i[0]-.65*e,i[1]-.65*e,i[0]+.65*e,i[1]+.65*e,r),ie(i[0],i[1],e))}},oe=(e,t)=>{w(Y(.85,7,5),C4,e,.55,t,void 0,[1.25,.75,1.15])},se=(e,t,n)=>{w(new xl(n,0),p()<.5?T4:E4,e,n*.42,t,[p()*.5,p()*Math.PI,p()*.5],[1,.78,1]),E(e,t,n*.72,n*.72),x(e,t,Math.max(1.2,n*.7),`#8d8a83`)},ce=(e,t)=>{for(let n=0;n<3;n++)w(rv(.15,.5+p()*.35,4),w4,e+(p()-.5)*.55,.28,t+(p()-.5)*.55,[(p()-.5)*.5,0,(p()-.5)*.5])},le=(e,t)=>{for(let n=0;n<e;n++){let e=A(.9,.9,8);e&&(O(e[0]-.45,e[1]-.45,e[0]+.45,e[1]+.45,.3),t(e[0],e[1]))}},ue=(e,t)=>{let n=m(5.2,7.8),r=m(-.9,.9),i=m(-.6,.6);for(let a=0;a<3;a++){let o=(a+.5)/3;w(Z(.15,.21,n/3+.18,6),y4,e+r*o*o,o*n,t+i*o*o,[i*.07,0,-r*.07])}let a=e+r,o=t+i,s=n+.15;for(let e=0;e<6;e++){let t=e/6*Math.PI*2+p()*.4;w(Y(1,7,5),S4[e%2],a+Math.cos(t)*1.7,s-.35,o+Math.sin(t)*1.7,[0,-t,-.3],[2,.2,.55])}w(Y(.5,6,5),C4,a,s-.1,o),E(e,t,.3,.3),x(e,t,1.7,`#3a8248`)},de=(e,t)=>{for(let n of[-.9,.9])for(let r of[-.45,.45])w(Z(.05,.05,.5,4),x4,e+n,.25,t+r);w(X(2.1,.08,1.15),a3,e,.52,t),E(e,t,1.05,.58)},fe=(e,t)=>{w(X(3.4,.95,.9),b4,e,.5,t+.95),w(X(.5,.7,.5),r3,e-1.1,1.45,t+.95),w(X(.36,.32,.36),i3,e+.9,1.3,t+.95);for(let n of[-1.9,1.9])for(let r of[-1.5,1.6])w(Z(.06,.06,2.7,6),x4,e+n,1.35,t+r);w(X(4.4,.12,3.8),C3[0],e,2.78,t,[-.05,0,0]);for(let n=-1;n<=1;n++)w(Y(.075,6,5),n3,e+n*1.3,2.45,t+1.85);w(X(.7,.7,.7),x4,e-2.65,.35,t+.1),T(e-2.2,t-1.8,e+2.2,t+1.95),b(e-2.2,t-1.8,e+2.2,t+1.95,`#e08a3a`),b(e-2,t-1.6,e+2,t+1.75,`#c9732c`)},pe=(e,t)=>{w(X(3.4,.5,3.4),_4,e,.25,t),w(X(2.6,2.4,2.6),p3,e,1.7,t),w(Z(1,1.25,1,10),p3,e,3.4,t),w(Y(1.05,12,8),m3,e,4.35,t,void 0,[1,1.1,1]),w(Z(.05,.05,1.6,5),r3,e,5.8,t),w(X(.9,.55,.06),h3,e+.48,6.35,t),w(X(.9,1.5,.12),e3,e,1.25,t+1.33),E(e,t,1.9,1.9),b(e-1.9,t-1.9,e+1.9,t+1.9,`#f08a2a`)},me=()=>{let e=new yl(1,1,4,1);return e.rotateY(Math.PI/4),e},he=(e,t,n,r,i,a,o,s)=>{let c=n/2,l=r/2,u=Math.min(n,r)*.32+.5;w(X(n+.7,.45,r+.7),_4,e,.225,t),w(X(n,i,r),y3[a],e,.45+i/2,t),w(X(n+.3,.2,r+.3),_4,e,.45+i+.05,t),w(me(),x3[o],e,.45+i+u/2+.12,t,void 0,[n*.8,u,r*.8]);let d=.45+i*.62;if(s===0||s===1){let r=s===0?t+l:t-l,i=s===0?.06:-.06;w(X(1.05,2.1,.12),e3,e,1.5,r+i),w(X(.95,.95,.1),t3,e-c*.55,d,r+i),n>=5.6&&w(X(.95,.95,.1),t3,e+c*.55,d,r+i)}else{let n=s===2?e+c:e-c,i=s===2?.06:-.06;w(X(.12,2.1,1.05),e3,n+i,1.5,t),w(X(.1,.95,.95),t3,n+i,d,t-l*.55),r>=5.6&&w(X(.1,.95,.95),t3,n+i,d,t+l*.55)}T(e-c-.35,t-l-.35,e+c+.35,t+l+.35),b(e-c-.35,t-l-.35,e+c+.35,t+l+.35,`#d8cdb8`),b(e-c,t-l,e+c,t+l,v3[a]),b(e-c+.5,t-l+.5,e+c-.5,t+l-.5,b3[o])},ge=(e,t,n,r,i)=>{let a=h(S3.length),o=p()<.5?q(0xc49a6c):y3[h(y3.length)];w(X(n,i,r),o,e,i/2,t),w(X(n+.8,.14,r+.8),C3[a],e,i+.14,t,[.05*m(-1,1),0,.07*(p()<.5?1:-1)]),w(X(.95,1.85,.1),e3,e,.93,t+r/2+.05),p()<.5&&w(Z(.26,.3,.3,6),r3,e+n*.25,i+.4,t-r*.2),T(e-n/2-.1,t-r/2-.1,e+n/2+.1,t+r/2+.1),b(e-n/2,t-r/2,e+n/2,t+r/2,S3[a])},_e=(e,t,n,r,i)=>{let a=h(S3.length);w(X(n+.9,.3,r+.9),_4,e,.15,t),w(X(n,i,r),C3[a],e,.3+i/2,t),w(X(n+1.2,.22,r+1.2),C3[(a+1)%S3.length],e,.3+i+.1,t),w(X(Math.min(4.6,n*.5),i*.72,.14),e3,e,.3+i*.36,t+r/2+.07),T(e-n/2-.45,t-r/2-.45,e+n/2+.45,t+r/2+.45),b(e-n/2-.45,t-r/2-.45,e+n/2+.45,t+r/2+.45,`#5a6470`),b(e-n/2,t-r/2,e+n/2,t+r/2,S3[a])},ve=(e,t,n,r)=>{let i=h(w3.length);w(X(n,.1,r),s3,e,.07,t),b(e-n/2,t-r/2,e+n/2,t+r/2,T3[i]);let a=m(.42,.75);if(n>=r){let o=Math.max(2,Math.floor((r-1.6)/1.55));for(let s=0;s<o;s++){let c=t-r/2+.9+s*(r-1.8)/Math.max(1,o-1);w(X(n-1.6,a,.85),E3[i],e,.12+a/2,c)}}else{let o=Math.max(2,Math.floor((n-1.6)/1.55));for(let s=0;s<o;s++){let c=e-n/2+.9+s*(n-1.8)/Math.max(1,o-1);w(X(.85,a,r-1.6),E3[i],c,.12+a/2,t)}}},ye=(e,t)=>{let n=8.4,r=6.6;w(X(9,.3,7.199999999999999),_4,e,.15,t),w(X(n,3.8,r),g3,e,2.1999999999999997,t),w(me(),C3[4],e,5.6,t,void 0,[n*.8,3,r*.8]),w(X(3.2,2.8,.14),e3,e,1.7,t+r/2+.07),w(X(.16,2.8,.1),f3,e,1.7,t+r/2+.1),T(e-n/2-.3,t-r/2-.3,e+n/2+.3,t+r/2+.3),b(e-n/2-.3,t-r/2-.3,e+n/2+.3,t+r/2+.3,`#c9bfae`),b(e-n/2,t-r/2,e+n/2,t+r/2,`#b5482f`)},be=(e,t)=>{w(Z(1.6,1.7,6.4,12),_3,e,3.2,t),w(Y(1.62,12,6),r3,e,6.4,t,void 0,[1,.55,1]),E(e,t,1.75,1.75),x(e,t,1.8,`#cfc8b6`)},xe=(e,t)=>{w(Z(.05,.07,2.3,5),x4,e,1.15,t),w(X(1.7,.1,.1),x4,e,1.75,t),w(X(.75,.85,.28),q(0xc8553d),e,1.35,t),w(Y(.24,8,6),o3,e,2.25,t),w(rv(.36,.36,8),x4,e,2.56,t),E(e,t,.25,.25)},Se=(e,t)=>{w(X(.5,.22,.5),_4,e,.11,t),w(Z(.13,.15,.95,6),r3,e,.7,t),w(X(.55,.08,.12),r3,e+.2,1.2,t),E(e,t,.28,.28)},Ce=(e,t)=>{w(Z(.05,.05,2.1,5),x4,e-1.7,1.05,t),w(Z(.05,.05,2.1,5),x4,e+1.7,1.05,t),w(X(3.4,.03,.03),r3,e,1.95,t);let n=[0xd9779f,8369109,0xe9b44c,0xefe0c2];for(let r=0;r<4;r++)w(X(.5,.62,.04),q(n[r]),e-1.15+r*.78,1.6,t);T(e-1.75,t-.14,e+1.75,t+.14)},we=(e,t)=>{let n=m(-.25,.25);w(X(1.5,.55,4.4),q(4165535),e,.34,t,[0,n,.12]),w(X(1.2,.2,3.6),b4,e,.56,t,[0,n,.12]),E(e,t,1.1,2.3),b(e-.9,t-2.2,e+.9,t+2.2,`#3f8f9f`)};if(f===`village`){let e=[h(y3.length),h(y3.length),h(y3.length)],t=[h(x3.length),h(x3.length)];if(p()<.75){let e=A(5,4.2);e&&(O(e[0]-2.5,e[1]-2.1,e[0]+2.5,e[1]+2.1,1.2),fe(e[0],e[1]))}if(p()<.6){let e=A(4.2,4.2);e&&(O(e[0]-2.1,e[1]-2.1,e[0]+2.1,e[1]+2.1,1.4),pe(e[0],e[1]))}let n=7+h(4);for(let r=0;r<n;r++){let n=m(5.6,8.8),r=m(5.4,8.4),i=m(3.3,5.1),a=A(n+.8,r+.8);a&&(O(a[0]-n/2-.4,a[1]-r/2-.4,a[0]+n/2+.4,a[1]+r/2+.4,1.1),he(a[0],a[1],n,r,i,e[h(3)],t[h(2)],h(4)))}ae(6+h(5),.85,1.3,.8);for(let e=0;e<4;e++){let e=A(1,1,12);e&&(O(e[0]-.5,e[1]-.5,e[0]+.5,e[1]+.5,.8),Se(e[0],e[1]))}le(10,(e,t)=>p()<.6?oe(e,t):ce(e,t))}else if(f===`fields`){let e=p()<.6,t=3+h(3);for(let e=0;e<t;e++){let e=m(14,23),t=m(10,19),n=A(e,t,30);n&&(O(n[0]-e/2,n[1]-t/2,n[0]+e/2,n[1]+t/2,.9),ve(n[0],n[1],e,t))}if(p()<.75){let e=A(7.6,7);e&&(O(e[0]-3.8,e[1]-3.5,e[0]+3.8,e[1]+3.5,1.4),he(e[0],e[1],6.4,5.8,3.6,h(y3.length),h(x3.length),0))}if(p()<.7){let e=A(9.6,7.6);e&&(O(e[0]-4.8,e[1]-3.8,e[0]+4.8,e[1]+3.8,1.4),ye(e[0],e[1]))}if(p()<.6){let e=A(4.4,4.4);e&&(O(e[0]-2.2,e[1]-2.2,e[0]+2.2,e[1]+2.2,1.2),be(e[0],e[1]))}for(let e=0;e<3+h(4);e++){let e=A(1.5,1.5,10);e&&(O(e[0]-.75,e[1]-.75,e[0]+.75,e[1]+.75,.6),w(Z(.66,.66,1.05,10),o3,e[0],.52,e[1]),E(e[0],e[1],.62,.62),x(e[0],e[1],.9,`#e0c060`))}{let e=A(1.4,1.4,10);e&&(O(e[0]-.7,e[1]-.7,e[0]+.7,e[1]+.7,.5),xe(e[0],e[1]))}ae(2+h(3),.9,1.35,.9),le(e?4:14,ce)}else if(f===`grove`){if(p()<.6){let e=A(6.2,5.6,30);e&&(O(e[0]-3.1,e[1]-2.8,e[0]+3.1,e[1]+2.8,1.4),fe(e[0],e[1]-1),de(e[0]-1.7,e[1]+2.1),de(e[0]+1.1,e[1]+2.1))}ae(14+h(9),.9,1.55,.7);for(let e=0;e<8;e++){let e=A(1.3,1.3,8);e&&(O(e[0]-.65,e[1]-.65,e[0]+.65,e[1]+.65,.4),p()<.6?oe(e[0],e[1]):se(e[0],e[1],m(.6,1.2)))}le(8,ce)}else if(f===`rocky`){for(let e=0;e<7+h(7);e++){let e=.9+p()*p()*3.2,t=A(e*2,e*2,18);t&&(O(t[0]-e,t[1]-e,t[0]+e,t[1]+e,.6),se(t[0],t[1],e),p()<.4&&se(t[0]+e*.95,t[1]+e*.5,e*.5))}if(p()<.35){let e=A(5,4.2);e&&(O(e[0]-2.5,e[1]-2.1,e[0]+2.5,e[1]+2.1,1.2),fe(e[0],e[1]))}ae(2+h(4),.8,1.2,.8),le(14,ce),le(4,oe)}else if(f===`godown`){let e=2+h(3);for(let t=0;t<e;t++){let e=m(8,12.5),t=m(6,9.6),n=m(4,5.6),r=A(e+.9,t+.9,30);r&&(O(r[0]-e/2-.45,r[1]-t/2-.45,r[0]+e/2+.45,r[1]+t/2+.45,1.6),_e(r[0],r[1],e,t,n))}for(let e=0;e<4+h(4);e++){let e=A(4.3,2.8,18);if(!e)continue;O(e[0]-2.15,e[1]-1.4,e[0]+2.15,e[1]+1.4,.6);let t=h(e6.length);w(X(4,2.5,2.5),t6[t],e[0],1.3,e[1]),p()<.45&&w(X(4,2.5,2.5),t6[(t+2)%e6.length],e[0]+m(-.15,.15),3.84,e[1]),E(e[0],e[1],2.05,1.3),b(e[0]-2,e[1]-1.25,e[0]+2,e[1]+1.25,e6[t])}ae(1+h(3),.9,1.3,.9),le(6,ce)}else if(f===`bustee`){let e=16+h(8);for(let t=0;t<e;t++){let e=m(4.2,6.4),t=m(4,6),n=m(2.5,3.4),r=A(e+.2,t+.2,30);r&&(O(r[0]-e/2-.1,r[1]-t/2-.1,r[0]+e/2+.1,r[1]+t/2+.1,1.05),ge(r[0],r[1],e,t,n))}for(let e=0;e<6;e++){let e=A(.9,.9,10);e&&(O(e[0]-.45,e[1]-.45,e[0]+.45,e[1]+.45,.4),w(Z(.32,.36,.95,8),i3,e[0],.475,e[1]),E(e[0],e[1],.34,.34),x(e[0],e[1],.6,`#2b6cb0`))}for(let e=0;e<3;e++){let e=A(3.8,.8,12);e&&(O(e[0]-1.9,e[1]-.4,e[0]+1.9,e[1]+.4,.4),Ce(e[0],e[1]))}ae(2+h(3),.8,1.15,.7)}else if(f===`maidan`){{let e=Math.max(j+9,Math.min(ee-9,l+m(-12,12))),t=Math.max(M+9,Math.min(te-9,u+m(-8,8)));w(X(3.4,.09,13),d3,e,.08,t);for(let n of[-6.5,6.5])for(let r of[-.28,0,.28])w(Z(.035,.035,.78,5),f3,e+r,.46,t+n);O(e-1.7,t-6.5,e+1.7,t+6.5,2),b(e-1.7,t-6.5,e+1.7,t+6.5,`#d9c08a`)}for(let e=0;e<1+h(2);e++){let e=A(5,4.2);e&&(O(e[0]-2.5,e[1]-2.1,e[0]+2.5,e[1]+2.1,1.2),fe(e[0],e[1]))}for(let e=0;e<2+h(2);e++){let e=A(2.4,1.4,10);e&&(O(e[0]-1.2,e[1]-.7,e[0]+1.2,e[1]+.7,.6),de(e[0],e[1]))}ae(4+h(5),.9,1.35,.9),le(10,ce),le(3,oe)}else{let e=w2-20;w(X(w2-e+.2,.1,C2),c3,(e+w2)/2,.06,u),w(X(8.6,.12,C2),l3,w2-5.2,.075,u),w(X(1,.16,C2),u3,w2-.6,.08,u),b(e,a,w2,c,`#dcc595`),b(e+2,a,w2,c,`#c9b384`);let t=3+h(3);for(let e=0;e<t;e++){let e=m(4.4,6.2),t=m(4.2,5.6),n=m(2.7,3.4),r=A(e+.4,t+.4);r&&(O(r[0]-e/2-.2,r[1]-t/2-.2,r[0]+e/2+.2,r[1]+t/2+.2,1.2),ge(r[0],r[1],e,t,n))}if(p()<.75){let e=A(5,4.2);e&&(O(e[0]-2.5,e[1]-2.1,e[0]+2.5,e[1]+2.1,1.2),fe(e[0],e[1]))}if(p()<.6){let e=A(2.6,2.6,14);e&&(O(e[0]-1.3,e[1]-1.3,e[0]+1.3,e[1]+1.3,.8),Se(e[0],e[1]))}let n=w2-1.6;for(let t=0;t<8+h(5);t++){let t=m(e+1.5,w2-3),r=m(a+6,c-6);k(t-1.2,r-1.4,t+1.2,r+1.4,n)&&(O(t-1.2,r-1.4,t+1.2,r+1.4,.9),ue(t,r))}for(let t=0;t<2+h(3);t++){let t=m(e+1.5,w2-3.2),r=m(a+8,c-8);k(t-1.2,r-2.5,t+1.2,r+2.5,n)&&(O(t-1.2,r-2.5,t+1.2,r+2.5,.8),we(t,r))}ae(5+h(4),.9,1.45,.9),le(14,ce),le(4,oe)}let Te=new z,Ee=new B(new Cl(s-i,C2),((r=i6.get(f))||(r=new uu({color:d4[f],map:r6()}),i6.set(f,r)),r));Ee.rotation.x=-Math.PI/2,Ee.position.set(l,.02,u),Ee.receiveShadow=!0,Te.add(Ee),Te.add(av(S));for(let e of S)e.g.dispose();return{key:a6(e,t),cx:e,cz:t,group:Te,colliders:C,card:{x0:i,z0:a,x1:o,z1:c,canvas:g}}}var c6=[`auto`,`hatchback`,`scooter`,`pickup`,`truck`,`bike`,`bus`,`van`,`taxi`,`tractor`,`suv`,`sports`,`auto`,`police`];function l6(e,t){return(e===`x`?t:-t)*3.1}var u6=class{constructor(e,t,n,r={}){H(this,`scene`,void 0),H(this,`colliders`,void 0),H(this,`host`,void 0),H(this,`cards`,[]),H(this,`traffic`,[]),H(this,`chunks`,new Map),H(this,`queue`,[]),H(this,`lastPcx`,1e9),H(this,`lastPcz`,1e9),H(this,`radius`,void 0),H(this,`baseSeed`,void 0),H(this,`runners`,[]),this.scene=e,this.colliders=t,this.host=n,this.radius=r.radius??(r.low?2:3),this.baseSeed=r.seed??n4;let i=new B(new Cl(14e3,26e3),new uu({color:1993365}));i.rotation.x=-Math.PI/2,i.position.set(w2+7e3,-.12,0),e.add(i);for(let t=0;t<c6.length;t++){let n=c6[t],r=g2[n],i=p2(n);m2(i,n,t+31),i.root.visible=!1,e.add(i.root);let a={key:`r${t}`,kind:v2(n),x:1e9,z:1e9,speed:0,top:r.top};this.traffic.push(a),this.runners.push({mesh:i,top:r.top,wheelR:r.wheelR??.3,audio:a,axis:`x`,line:0,dir:1,pos:0,speed:8,alive:!1})}}loadedCount(){return this.chunks.size}update(e,t,n,r){let i=Math.floor(n/C2),a=Math.floor(r/C2);if(i!==this.lastPcx||a!==this.lastPcz){let e=Math.max(Math.abs(i-this.lastPcx),Math.abs(a-this.lastPcz));this.lastPcx=i,this.lastPcz=a,this.reconcile(i,a,e>1)}let o=0,s=performance.now();for(;this.queue.length>0&&o<2;){let e=this.queue.shift(),t=a6(e.cx,e.cz);if(!this.chunks.has(t)&&!(Math.max(Math.abs(e.cx-i),Math.abs(e.cz-a))>this.radius)&&(this.load(e.cx,e.cz),o++,performance.now()-s>7))break}this.updateRunners(e,n,r)}reconcile(e,t,n){let r=this.radius,i=[];for(let n=-r;n<=r;n++)for(let a=-r;a<=r;a++){let r=e+a,o=t+n;o6(r,o)&&(this.chunks.has(a6(r,o))||i.push({cx:r,cz:o,d:a*a+n*n}))}i.sort((e,t)=>e.d-t.d),this.queue=i.map(e=>({cx:e.cx,cz:e.cz}));let a=n?r:r+1;for(let[n,r]of Array.from(this.chunks))Math.max(Math.abs(r.cx-e),Math.abs(r.cz-t))>a&&this.unload(n)}load(e,t){let n=s6(e,t,this.baseSeed);this.scene.add(n.group);for(let e of n.colliders)this.colliders.push(e);this.host.addBlockers(n.colliders),this.chunks.set(n.key,n),this.cards.push(n.card)}unload(e){let t=this.chunks.get(e);if(!t)return;this.chunks.delete(e),this.scene.remove(t.group),t.group.traverse(e=>{let t=e;t.isMesh&&t.geometry.dispose()});for(let e of t.colliders){let t=this.colliders.indexOf(e);t>=0&&this.colliders.splice(t,1)}this.host.removeBlockers(t.colliders);let n=this.cards.indexOf(t.card);n>=0&&this.cards.splice(n,1)}updateRunners(e,t,n){for(let r of this.runners){if(!r.alive){this.respawnRunner(r,t,n);continue}r.pos+=r.dir*r.speed*e;let i=r.line*C2+l6(r.axis,r.dir),a=r.axis===`x`?r.pos:i,o=r.axis===`x`?i:r.pos;if(a>w2-2||Math.abs(a-t)>235||Math.abs(o-n)>235)this.respawnRunner(r,t,n);else{r.mesh.root.position.set(a,0,o),r.mesh.root.rotation.y=r.axis===`x`?r.dir>0?Math.PI/2:-Math.PI/2:r.dir>0?0:Math.PI;for(let t of r.mesh.wheels)t.rotation.x+=r.speed*e/r.wheelR;r.audio.x=a,r.audio.z=o,r.audio.speed=r.speed}}}respawnRunner(e,t,n){e.audio.x=1e9,e.audio.z=1e9,e.audio.speed=0;for(let r=0;r<14;r++){let r=Math.random()<.5?`x`:`z`,i=r===`x`?t:n,a=Math.round((r===`x`?n:t)/C2)+Math.floor((Math.random()-.5)*6);if(a===2||a===-2||a>1)continue;let o=Math.random()<.5?1:-1,s=i+o*(165+Math.random()*85),c=a*C2+l6(r,o),l=r===`x`?s:c,u=r===`x`?c:s;if(!(l>w2-4)&&!(Math.abs(l)>Tv.far-60||Math.abs(u)>Tv.far-60)){e.axis=r,e.line=a,e.dir=o,e.pos=s,e.speed=Math.max(6,Math.min(e.top*.62,6.5+Math.random()*5)),e.alive=!0,e.mesh.root.visible=!0,e.mesh.root.position.set(l,0,u),e.mesh.root.rotation.y=r===`x`?o>0?Math.PI/2:-Math.PI/2:o>0?0:Math.PI,e.audio.x=l,e.audio.z=u,e.audio.speed=e.speed;return}}}},d6=.34,f6=3.85,p6=1.25,m6=1.5,h6=.9,g6=46,_6=9;function v6(e){let t=Math.max(e.maxX-e.minX,e.maxZ-e.minZ);return t>=16?999:t>=8?13:t>=3?6.5:2.6}var y6=class{constructor(e,t,n,r,i){H(this,`scene`,void 0),H(this,`camera`,void 0),H(this,`input`,void 0),H(this,`audio`,void 0),H(this,`colliders`,void 0),H(this,`rig`,void 0),H(this,`x`,Q.spawn.x),H(this,`z`,Q.spawn.z),H(this,`y`,0),H(this,`vy`,0),H(this,`grounded`,!0),H(this,`yaw`,Q.spawn.yaw),H(this,`mode`,`foot`),H(this,`hp`,100),H(this,`maxHp`,100),H(this,`vehicles`,[]),H(this,`riding`,null),H(this,`attackT`,0),H(this,`envSpeed`,0),H(this,`stepPhase`,.3),H(this,`aiming`,!1),H(this,`recoilT`,0),H(this,`reloadT`,0),H(this,`reloadDur`,1),H(this,`lockYaw`,0),H(this,`lockPitch`,0),H(this,`lockRate`,0),H(this,`camYaw`,Q.spawn.yaw+Math.PI),H(this,`camPitch`,.42),H(this,`camDist`,6.8),H(this,`camPos`,new R),H(this,`camTarget`,new R),H(this,`camWant`,new R),H(this,`camInit`,!1),H(this,`footBlob`,void 0),H(this,`moveAmt`,0),H(this,`sprintAmt`,0),H(this,`aimAmt`,0),H(this,`wasAiming`,!1),H(this,`aimEnterT`,1),H(this,`lookIdleT`,1),H(this,`recoverPitch`,0),H(this,`camBlockers`,void 0),this.scene=e,this.camera=t,this.input=n,this.audio=r,this.colliders=i,this.rig=sv(),this.rig.root.position.set(this.x,0,this.z),this.rig.root.rotation.y=this.yaw,e.add(this.rig.root),this.camBlockers=i.filter(e=>e.maxX-e.minX>=2.5&&e.maxZ-e.minZ>=2.5);let a=new uc({color:0,transparent:!0,opacity:.26,depthWrite:!1});this.footBlob=new B(new _l(.52,18),a),this.footBlob.rotation.x=-Math.PI/2,this.footBlob.position.y=.04,e.add(this.footBlob);for(let t of y2){let n=g2[t.id],r=p2(t.id);r.root.position.set(t.x,0,t.z),r.root.rotation.y=t.yaw,e.add(r.root);let o=new B(new _l(1,18),a);o.rotation.x=-Math.PI/2,o.scale.set(n.blob[0],n.blob[1],1),o.position.set(t.x,.045,t.z),o.rotation.z=-t.yaw,e.add(o);let s={minX:0,maxX:0,minZ:0,maxZ:0};i.push(s);let c={def:n,mesh:r,x:t.x,z:t.z,y:0,vy:0,yaw:t.yaw,speed:0,lean:0,pitch:0,steerVis:0,blob:o,col:s,phase:this.vehicles.length*1.37};this.vehicles.push(c),this.syncVehicle(c,0,0)}}get inVehicle(){return this.mode===`drive`}reachFor(e){return Math.min(2.2+Math.max(e.w,e.l)*.5,5.2)}nearestVehicle(){if(this.mode!==`foot`)return null;let e=null,t=1/0;for(let n of this.vehicles){if(n.def.kind===`heli`&&n.y>1)continue;let r=Math.hypot(this.x-n.x,this.z-n.z);r<=this.reachFor(n.def)&&r<t&&(e=n,t=r)}return e}startPunch(){return this.mode!==`foot`||this.attackT>0?!1:(this.attackT=d6,this.audio.sfx(`punch`),!0)}update(e,t,n){let r=this.input.takeLook();if(r.dx!==0||r.dy!==0?this.lookIdleT=0:this.lookIdleT+=e,n&&(this.mode===`drive`?(this.camYaw-=r.dx*.004,this.camPitch=o0(this.camPitch+r.dy*.003,.18,.95)):this.aiming?(this.camYaw-=r.dx*.0034,this.camPitch=o0(this.camPitch+r.dy*.0028,-.22,.95)):(this.camYaw-=r.dx*.005,this.camPitch=o0(this.camPitch+r.dy*.004,.12,1.08))),this.recoverPitch>2e-4){let t=this.recoverPitch;this.recoverPitch=U(this.recoverPitch,0,3.5,e),this.camPitch=o0(this.camPitch-(t-this.recoverPitch),-.22,.95)}this.mode===`foot`&&n&&(this.aiming&&!this.wasAiming&&(this.aimEnterT=0),this.aiming?r.dy===0?this.lockRate>0&&this.lookIdleT>.09?(this.camYaw=s0(this.camYaw,this.lockYaw,this.lockRate,e),this.camPitch=U(this.camPitch,this.lockPitch,this.lockRate,e)):this.aimEnterT<.25&&(this.aimEnterT+=e,this.camPitch=U(this.camPitch,.2,10,e)):this.aimEnterT=1:this.camPitch<.12&&(this.camPitch=U(this.camPitch,.12,12,e))),this.wasAiming=this.mode===`foot`&&this.aiming,this.mode===`foot`?(n?this.updateFoot(e,t):(this.moveAmt=U(this.moveAmt,0,10,e),this.sprintAmt=U(this.sprintAmt,0,6,e),this.envSpeed=U(this.envSpeed,0,6,e),xv(this.rig,e,this.moveAmt,t,this.sprintAmt)),this.updateBlobs(),this.rig.root.position.set(this.x,this.y,this.z),this.rig.root.rotation.y=this.yaw):n?this.updateDrive(e):this.audio.engineSet(0,0);for(let n of this.vehicles)this.syncVehicle(n,e,t);if(this.attackT>0){this.attackT-=e;let t=1-Math.max(0,this.attackT)/d6,n=Math.sin(t*Math.PI);this.rig.armR.rotation.x=-.25-n*2.15,this.rig.armR.rotation.z=.12,this.rig.body.rotation.y=-n*.35,this.attackT<=0&&(this.attackT=0,this.rig.body.rotation.y=0)}if(this.aiming&&this.attackT<=0){let e=this.recoilT>0?Math.min(1,this.recoilT/.14):0;if(this.reloadT>0){let e=1-this.reloadT/Math.max(.01,this.reloadDur),t=Math.sin(Math.min(1,e)*Math.PI);this.rig.armL.rotation.x=-.55-t*.3,this.rig.armL.rotation.z=.16,this.rig.armR.rotation.x=-.5-t*.35,this.rig.armR.rotation.z=-.28}else this.rig.armL.rotation.x=-1.3-e*.34,this.rig.armL.rotation.z=-.34,this.rig.armR.rotation.x=-.85-e*.1,this.rig.armR.rotation.z=-.3;this.rig.body.rotation.x=-e*.05+.17*this.sprintAmt*this.moveAmt}if(this.mode===`drive`&&this.riding){let t=this.riding.def,n=t.kind===`heli`;this.camYaw=s0(this.camYaw,this.riding.yaw+Math.PI,n?2.4:3.6,e),this.camPitch=U(this.camPitch,n?.5:.4,2.6,e),this.camDist=U(this.camDist,t.camDist,4,e)}else this.camDist=U(this.camDist,this.aiming?f6:6.8,this.aiming?12:4,e),n&&!this.aiming&&this.moveAmt>.4&&(this.camYaw=s0(this.camYaw,this.yaw+Math.PI,1.1,e));if(this.updateCamera(e),this.attackT>0){let e=1-this.attackT/d6;return e>.28&&e<.62}return!1}updateFoot(e,t){let n=this.input.forward,r=this.input.strafe,i=Math.hypot(n,r),a=!this.aiming&&this.input.wantsRun&&i>.5;if(i>.06){let t=-Math.sin(this.camYaw),o=-Math.cos(this.camYaw),s=Math.cos(this.camYaw),c=-Math.sin(this.camYaw),l=t*n+s*r,u=o*n+c*r,d=Math.hypot(l,u)||1;l/=d,u/=d;let f=(this.aiming?3.3:a?8.6:5.4)*Math.min(1,i);this.x+=l*f*e,this.z+=u*f*e,this.yaw=s0(this.yaw,Math.atan2(l,u),14,e),this.moveAmt=U(this.moveAmt,this.aiming?.5:a?1:.72,10,e)}else this.moveAmt=U(this.moveAmt,0,10,e);this.sprintAmt=U(this.sprintAmt,+!!a,7,e),this.envSpeed=U(this.envSpeed,i>.06?a?1:this.aiming?.3:.6:0,5,e),this.aiming&&(this.yaw=s0(this.yaw,this.camYaw+Math.PI,22,e)),this.grounded&&this.input.consume(`jump`)&&(this.vy=7.2,this.grounded=!1,this.audio.sfx(`jump`)),this.y+=this.vy*e,this.vy-=22*e,this.y<=0&&(!this.grounded&&this.vy<-3.5&&this.audio.footstep(m4(this.x,this.z),1.3,!0),this.y=0,this.vy=0,this.grounded=!0),this.grounded&&i>.06?(this.stepPhase+=e*(a?3.4:this.aiming?2:2.7),this.stepPhase>=1&&(--this.stepPhase,this.audio.footstep(m4(this.x,this.z),a?1:this.aiming?.6:.8))):this.stepPhase=Math.min(this.stepPhase,.35);let o=Tv.far-1.2,s=Math.min(o,Tv.waterX-.6);this.x=o0(this.x,-o,s),this.z=o0(this.z,-o,o),c0(this,.45,this.colliders),this.x=o0(this.x,-o,s),this.z=o0(this.z,-o,o),xv(this.rig,e,this.moveAmt,t,this.sprintAmt)}updateDrive(e){let t=this.riding;if(!t)return;let n=t.def,r=n.kind===`heli`,i=n.kind===`bike`,a=this.input.forward,o=this.input.strafe;if(a>.02)t.speed=Math.min(n.top,t.speed+n.accel*a*e);else if(a<-.02){let i=t.speed>.5?n.accel*(r?1.7:1.9):n.accel*(r?.7:.65);t.speed=Math.max(-n.rev,t.speed+i*a*e)}else t.speed=U(t.speed,0,r?1.3:1.15,e);t.speed=o0(t.speed,-n.rev,n.top);let s=Math.abs(t.speed),c=r?.35+.65*Math.min(1,s/5):Math.min(1,s/(i?4:3)),l=t.speed>=0?1:-1;t.yaw-=o*l*c*n.turn*e,t.x+=Math.sin(t.yaw)*t.speed*e,t.z+=Math.cos(t.yaw)*t.speed*e;let u=Tv.far-1.6,d=Math.min(u,Tv.waterX-.6);t.x=o0(t.x,-u,d),t.z=o0(t.z,-u,u);let f=t.x,p=t.z;if(this.parkCollider(t.col),this.resolveVehicle(t)&&Math.hypot(t.x-f,t.z-p)>.015&&(t.speed*=i?.45:.4),t.x=o0(t.x,-u,d),t.z=o0(t.z,-u,u),r){let n=this.input.flyUp,r=this.input.flyDown,i=0;n&&!r?i=_6:r&&!n?i=-9:t.y<2.75&&(i=2.4),t.vy=U(t.vy,i,4.5,e),t.y+=t.vy*e,t.y>=g6?(t.y=g6,t.vy=Math.min(0,t.vy)):t.y<=h6&&(t.y=h6,t.vy=Math.max(0,t.vy))}else t.y=0,t.vy=0;this.x=t.x,this.z=t.z,this.y=t.y;let m=o*c*n.lean*l*(s>2?1:.4);t.lean=U(t.lean,m,8,e),t.pitch=U(t.pitch,r?.14*t.speed/n.top:0,5,e),t.steerVis=U(t.steerVis,i||r?0:-o*.42,10,e);let h=o0(s/n.top,0,1);this.envSpeed=U(this.envSpeed,h,4,e),n.silent||this.audio.engineSet(h,a)}resolveVehicle(e){let t=e.def,n=t.w*.5+.12,r=Math.max(0,t.l*.5-n),i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=r>.05?[r,0,-r]:[0],s=t.kind===`heli`?e.y:0,c=s>2.4?this.colliders.filter(e=>s<v6(e)):this.colliders,l=!1;for(let t of o){let r=e.x+i*t,o=e.z+a*t,s={x:r,z:o};c0(s,n,c)&&(l=!0,e.x+=s.x-r,e.z+=s.z-o)}return l}parkCollider(e){e.minX=9999,e.maxX=9999,e.minZ=9999,e.maxZ=9999}updateVehicleCol(e){let t=e.col;if(e.def.kind===`heli`&&e.y>1){this.parkCollider(t);return}let n=e.def.w*.5+.08,r=e.def.l*.5+.08,i=Math.abs(Math.sin(e.yaw)),a=Math.abs(Math.cos(e.yaw)),o=i*r+a*n,s=a*r+i*n;t.minX=e.x-o,t.maxX=e.x+o,t.minZ=e.z-s,t.maxZ=e.z+s}syncVehicle(e,t,n){let r=e.def,i=e.mesh,a=e===this.riding;r.kind===`heli`&&!a&&e.y>0&&t>0&&(e.y=Math.max(0,e.y-7*t),e.vy=0);let o=i.lowrider?Math.abs(Math.sin(n*5.2+e.phase))*(a?.045:.07):0,s=i.root;if(s.position.set(e.x,e.y+o,e.z),s.rotation.y=e.yaw,s.rotation.z=e.lean,s.rotation.x=e.pitch,t>0){let n=r.wheelR?e.speed*t/r.wheelR:0;if(n!==0)for(let e of i.wheels)e.rotation.x+=n;for(let t of i.steer)t.rotation.y=e.steerVis;let o=a||e.y>.05;i.rotor&&(i.rotor.rotation.y+=t*(o?32:0)),i.rotor2&&(i.rotor2.rotation.x+=t*(o?44:0))}if(i.siren){let t=Math.floor(n*5+e.phase)%2==0;i.siren.a.color.setHex(t?i.siren.litA:i.siren.dimA),i.siren.b.color.setHex(t?i.siren.dimB:i.siren.litB)}let c=r.kind===`heli`?Math.max(.55,1-e.y*.1):1;e.blob.position.set(e.x,.045,e.z),e.blob.rotation.z=-e.yaw,e.blob.scale.set(r.blob[0]*c,r.blob[1]*c,1),this.updateVehicleCol(e),a&&r.rider===`sit`&&xv(this.rig,t,0,n)}updateBlobs(){this.footBlob.position.set(this.x,.04,this.z);let e=1-Math.min(.55,this.y*.18);this.footBlob.scale.setScalar(e),this.footBlob.material.opacity=.26*e}tryMount(e){if(this.mode!==`foot`||Math.hypot(this.x-e.x,this.z-e.z)>this.reachFor(e.def)+.5)return!1;if(this.mode=`drive`,this.riding=e,this.x=e.x,this.z=e.z,this.y=e.y,this.vy=0,e.vy=0,this.grounded=!0,this.camPitch=e.def.kind===`heli`?.5:.42,this.footBlob.visible=!1,e.def.rider===`sit`){this.rig.pose=`sit`,e.mesh.root.add(this.rig.root);let t=e.def.seat??[0,.16,-.32];this.rig.root.position.set(t[0],t[1],t[2]),this.rig.root.rotation.set(0,0,0),this.rig.root.scale.setScalar(e.def.seatScale??.85),this.rig.root.visible=!0}else this.rig.pose=`idle`,this.rig.root.visible=!1;e.def.kind===`heli`&&this.labelHeliBtns(!0);let t=v2(e.def.id);return t?(this.audio.engineStart(t),this.audio.engineSet(0,0)):(this.audio.engineStop(),this.audio.sfx(`bell`)),this.audio.sfx(`hit`),!0}labelHeliBtns(e){let t=document.getElementById(`btn-jump`),n=document.getElementById(`btn-swap`);t&&(t.textContent=e?`UP ▲`:`JUMP`),n&&(n.textContent=e?`DOWN ▼`:`SWAP`)}dismount(){let e=this.riding;if(this.mode!==`drive`||!e)return;e.speed=0,e.lean=0,e.pitch=0,e.steerVis=0,e.vy=0,e.def.kind!==`heli`&&(e.y=0),this.labelHeliBtns(!1),this.mode=`foot`,this.riding=null,this.envSpeed=0,this.audio.engineStop(),this.audio.engineSet(0,0),this.scene.add(this.rig.root),this.rig.pose=`idle`,this.rig.root.visible=!0,this.rig.root.scale.setScalar(.85),this.rig.root.rotation.set(0,0,0);let t=e.def.w*.5+.85,n=-Math.cos(e.yaw),r=Math.sin(e.yaw);this.x=e.x+n*t,this.z=e.z+r*t,this.y=0,this.vy=0,this.grounded=!0,this.footBlob.visible=!0,this.syncVehicle(e,0,0);let i=Tv.far-1.2,a=Math.min(i,Tv.waterX-.6);this.x=o0(this.x,-i,a),this.z=o0(this.z,-i,i),c0(this,.45,this.colliders),this.x=o0(this.x,-i,a),this.z=o0(this.z,-i,i),this.yaw=e.yaw,this.rig.root.position.set(this.x,0,this.z),this.rig.root.rotation.y=this.yaw}takeDamage(e){this.hp=Math.max(0,this.hp-e)}addBlockers(e){for(let t of e)t.maxX-t.minX>=2.5&&t.maxZ-t.minZ>=2.5&&this.camBlockers.push(t)}removeBlockers(e){let t=new Set(e);this.camBlockers=this.camBlockers.filter(e=>!t.has(e))}placeAt(e,t,n){this.mode===`drive`&&this.dismount(),this.x=e,this.z=t,this.y=0,this.vy=0,this.yaw=n,this.camYaw=n+Math.PI,this.camInit=!1,c0(this,.45,this.colliders),this.rig.root.position.set(this.x,0,this.z),this.rig.root.rotation.y=this.yaw}placeVehicle(e,t,n,r){e.x=t,e.z=n,e.y=0,e.vy=0,e.speed=0,e.lean=0,e.pitch=0,e.steerVis=0,e.yaw=r,this.riding===e&&(this.x=t,this.z=n,this.y=0,this.yaw=r,this.camYaw=r+Math.PI,this.camPitch=.42,this.camInit=!1),this.syncVehicle(e,0,0)}aimRay(e,t){let n=this.x+Math.cos(this.camYaw)*p6,r=this.z-Math.sin(this.camYaw)*p6,i=Math.cos(this.camPitch);e.set(n,m6,r),t.set(-Math.sin(this.camYaw)*i,-Math.sin(this.camPitch),-Math.cos(this.camYaw)*i).normalize()}kickPitch(e){this.camPitch=o0(this.camPitch+e,-.22,.95),this.recoverPitch+=e}updateCamera(e){let t=this.mode===`drive`,n=!t&&this.aiming?1:0;this.aimAmt=U(this.aimAmt,n,n?16:10,e),Math.abs(this.aimAmt-n)<.003&&(this.aimAmt=n);let r=this.aimAmt,i=p6*r,a=this.x+Math.cos(this.camYaw)*i,o=this.z-Math.sin(this.camYaw)*i,s=t?this.y+1.85:1.75+-.25*r;this.camTarget.set(a,s,o);let c=Math.cos(this.camPitch),l=Math.sin(this.camPitch),u=Math.sin(this.camYaw)*c*this.camDist,d=Math.cos(this.camYaw)*c*this.camDist,f=l*this.camDist,p=this.boomFraction(a,o,u,d),m=p>=1?1:o0(p-.04,.02,1),h=p<.5?(.5-p)*7:0,g=this.camWant.set(a+u*m,Math.max(.7,s+f*m+h),o+d*m);if(!this.camInit)this.camPos.copy(g),this.camInit=!0;else{let t=1-Math.exp(-(r>.5?18:9)*e);this.camPos.lerp(g,t)}this.camera.position.copy(this.camPos),this.camera.lookAt(this.camTarget);let _=this.riding?Math.min(1,Math.abs(this.riding.speed)/this.riding.def.top):0,v=58+(t?_*9:this.sprintAmt*6);v+=(46-v)*r,Math.abs(this.camera.fov-v)>.02&&(this.camera.fov=U(this.camera.fov,v,9,e),this.camera.updateProjectionMatrix())}boomFraction(e,t,n,r){let i=1,a=.4;for(let o of this.camBlockers){if(this.y>2&&v6(o)<this.y+1.5)continue;let s=o.minX-a,c=o.maxX+a,l=o.minZ-a,u=o.maxZ+a,d=0,f=1;if(Math.abs(n)<1e-6){if(e<s||e>c)continue}else{let t=(s-e)/n,r=(c-e)/n;t>r&&([t,r]=[r,t]),t>d&&(d=t),r<f&&(f=r)}if(Math.abs(r)<1e-6){if(t<l||t>u)continue}else{let e=(l-t)/r,n=(u-t)/r;e>n&&([e,n]=[n,e]),e>d&&(d=e),n<f&&(f=n)}d<=f&&f>0&&d<i&&this.colliders.includes(o)&&(i=Math.max(0,d))}return i}},b6=class{constructor(e,t=4){H(this,`list`,[]),H(this,`slots`,[]);for(let n=0;n<t;n++){let t=new z,r=new uc({color:0xffc93c,transparent:!0,opacity:.95,blending:2,depthWrite:!1}),i=new uc({color:0xffc93c,transparent:!0,opacity:.22,blending:2,depthWrite:!1}),a=new uc({color:0xffc93c,transparent:!0,opacity:.22,blending:2,depthWrite:!1,side:2}),o=new uc({color:0xffc93c}),s=new B(new Tl(1.35,.075,8,30),r);s.rotation.x=Math.PI/2,s.position.y=.12;let c=new B(new _l(1.28,26),i);c.rotation.x=-Math.PI/2,c.position.y=.08;let l=new B(new vl(.75,1.2,6,18,1,!0),a);l.position.y=3;let u=new B(new Sl(.42,0),o);u.position.y=3.1,t.add(s,c,l,u),t.visible=!1,e.add(t),this.slots.push({root:t,ring:s,disc:c,beam:l,gem:u,mRing:r,mDisc:i,mBeam:a,mGem:o,phase:n*1.3})}}set(e){this.list=e;for(let t=0;t<this.slots.length;t++){let n=this.slots[t],r=e[t];r?(n.root.visible=!0,n.root.position.set(r.x,0,r.z),n.mRing.color.setHex(r.color),n.mDisc.color.setHex(r.color),n.mBeam.color.setHex(r.color),n.mGem.color.setHex(r.color)):n.root.visible=!1}}update(e,t){for(let e of this.slots){if(!e.root.visible)continue;let n=t+e.phase,r=1+Math.sin(n*3.2)*.08;e.ring.scale.setScalar(r),e.disc.scale.setScalar(r),e.mDisc.opacity=.16+Math.sin(n*3.2)*.07,e.mBeam.opacity=.16+Math.sin(n*2.4)*.06,e.gem.rotation.y=n*2.6,e.gem.position.y=3.1+Math.sin(n*2.2)*.22}}},x6=class{constructor(e,t,n,r,i){H(this,`hx`,void 0),H(this,`hz`,void 0),H(this,`startYaw`,void 0),H(this,`colliders`,void 0),H(this,`rig`,void 0),H(this,`x`,void 0),H(this,`z`,void 0),H(this,`yaw`,void 0),H(this,`hp`,2),H(this,`state`,`idle`),H(this,`attackCd`,0),H(this,`attackT`,0),H(this,`hitFlash`,0),H(this,`kbx`,0),H(this,`kbz`,0),H(this,`koT`,0),H(this,`flashGem`,void 0),H(this,`moveAmt`,0),this.hx=t,this.hz=n,this.startYaw=r,this.colliders=i,this.x=t,this.z=n,this.yaw=r,this.rig=gv(),this.rig.root.position.set(t,0,n),this.rig.root.rotation.y=r,this.rig.root.visible=!1,e.add(this.rig.root),this.flashGem=new B(new Sl(.34,0),new uc({color:0xfff3c4,transparent:!0,opacity:.9,depthTest:!1})),this.flashGem.visible=!1,this.flashGem.renderOrder=5,e.add(this.flashGem)}activate(){this.state=`chase`,this.hp=2,this.x=this.hx,this.z=this.hz,this.yaw=this.startYaw,this.attackCd=.7,this.attackT=0,this.hitFlash=0,this.kbx=0,this.kbz=0,this.koT=0,this.rig.root.visible=!0,this.rig.root.position.set(this.x,0,this.z),this.rig.root.rotation.set(0,this.startYaw,0),this.flashGem.visible=!1}activateAt(e,t){this.hx=e,this.hz=t,this.startYaw=Math.atan2(-e,-t),this.activate()}respawn(){this.state=`idle`,this.hp=2,this.x=this.hx,this.z=this.hz,this.yaw=this.startYaw,this.attackCd=.7,this.attackT=0,this.hitFlash=0,this.kbx=0,this.kbz=0,this.koT=0;let e=this.rig.root;e.visible=!0,e.position.set(this.x,0,this.z),e.rotation.set(0,this.startYaw,0),this.flashGem.visible=!1}deactivate(){this.state=`idle`,this.rig.root.visible=!1,this.flashGem.visible=!1}takeHit(e,t,n=1,r=10){return this.state===`chase`&&(this.hp-=n,this.hitFlash=.38,this.kbx=e*r,this.kbz=t*r,this.attackT=0,this.hp<=0&&(this.state=`ko`,this.koT=0,!0))}update(e,t,n,r,i){let a=!1,o=this.rig.root;if(this.state===`ko`)return this.koT+=e,o.rotation.x=U(o.rotation.x,-1.42,9,e),o.position.x=this.x,o.position.z=this.z,this.koT>1.15&&(o.position.y=U(o.position.y,-1.25,4,e)),this.koT>2.4&&(o.visible=!1),this.flashGem.visible=!1,!1;if(this.state===`chase`&&i){let t=n-this.x,i=r-this.z,o=Math.hypot(t,i)||1e-4;if(this.yaw=s0(this.yaw,Math.atan2(t,i),10,e),o>1.75&&o<30){let n=3.1,r=this.attackT>0?.35:1;this.x+=t/o*n*r*e,this.z+=i/o*n*r*e,this.moveAmt=U(this.moveAmt,1,8,e)}else this.moveAmt=U(this.moveAmt,0,8,e);if(this.attackCd-=e,o<1.95&&this.attackCd<=0&&(this.attackCd=1.3,this.attackT=.42),this.attackT>0){let t=this.attackT;this.attackT-=e,t>.2&&this.attackT<=.2&&o<2.35&&(a=!0)}}else this.moveAmt=U(this.moveAmt,0,8,e);this.x+=this.kbx*e,this.z+=this.kbz*e,this.kbx=U(this.kbx,0,6,e),this.kbz=U(this.kbz,0,6,e);let s=Tv.far-6;if(this.x=o0(this.x,-s,s),this.z=o0(this.z,-s,s),c0(this,.5,this.colliders),o.position.x=this.x,o.position.z=this.z,o.position.y=0,o.rotation.y=this.yaw,o.rotation.z=Math.sin(t*3)*.02,xv(this.rig,e,this.moveAmt,t),this.attackT>0){let e=1-this.attackT/.42;this.rig.armR.rotation.x=-.4-Math.sin(e*Math.PI)*2,this.rig.armR.rotation.z=.1}if(this.hitFlash>0){this.hitFlash-=e,this.flashGem.visible=!0,this.flashGem.position.set(this.x,2.15,this.z),this.flashGem.rotation.y=t*14;let n=.8+this.hitFlash/.38*1.2;this.flashGem.scale.setScalar(n),this.flashGem.material.opacity=Math.max(0,this.hitFlash/.3)}else this.flashGem.visible=!1;return a}},S6=new URL(`sheru-B2pkGuWk.jpg`,import.meta.url).href,C6=new URL(`papa-LE-vPici.jpg`,import.meta.url).href,w6=new URL(`oggy-BPFtAhpZ.jpg`,import.meta.url).href,T6=new URL(`turban-turban-yNRk15EQ.mp4`,import.meta.url).href,E6=1.15,eb=240,tb=Math.round(480*E6),nb=1024,rb=228;function ib(e,t,n,r,i,a){let o=Math.max(0,Math.min(a,r/2,i/2));e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}var ab={"Papa Jack":C6,"Sheru Bhai":S6,"Hakla Oggy":w6},ob={"Sharma Ji":`#2f7d46`,"Port Customer":`#0b3f66`,Radio:`#b3261e`,Bulldozer:`#c79a0a`,"Doanld Duck":`#1f5fa8`,"Elon Rusk":`#8a2f2a`,"Mota Bhai":`#0e7f78`,"Yogi Zi":`#b56a12`,"Ghotam Adani":`#0f5a8a`,"Jensen Bhau":`#3f7a12`,"Mark Suckercuck":`#2a4d8f`,"Bhot Mota Bhai":`#a3457a`,"Auto Chacha":`#7a5a1a`,"Ghop FM 91.1":`#a8241c`,"Ghop Courier Co.":`#7a4a1c`,"Ghop Gig Board":`#5b3fa0`,"Ghop Race Club":`#a83a1c`,"Ghop Times":`#3a4a5a`,"Ghop Cricket Stadium":`#2f7a3a`};function sb(e){let t=(e.trim()[0]??`?`).toUpperCase(),n=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><rect width='160' height='160' rx='28' fill='${ob[e]??`#5b4636`}'/><text x='80' y='112' font-size='84' font-family='Arial Black, Arial, sans-serif' font-weight='900' text-anchor='middle' fill='#fff'>${t}</text></svg>`;return`data:image/svg+xml;utf8,${encodeURIComponent(n)}`}function $(e){return document.getElementById(e)}var cb=class{constructor(e,t){H(this,`touchMode`,void 0),H(this,`hud`,$(`hud`)),H(this,`moneyEl`,$(`money`)),H(this,`currencyEl`,$(`currency`)),H(this,`missionTitleEl`,$(`mission-title`)),H(this,`missionObjEl`,$(`mission-obj`)),H(this,`missionTimerEl`,$(`mission-timer`)),H(this,`promptEl`,$(`prompt`)),H(this,`promptKeyEl`,$(`prompt-key`)),H(this,`promptTextEl`,$(`prompt-text`)),H(this,`toastWrap`,$(`toast-wrap`)),H(this,`hpFill`,$(`hp-fill`)),H(this,`flashEl`,$(`flash`)),H(this,`crosshairEl`,$(`crosshair`)),H(this,`lockBoxEl`,$(`lock-box`)),H(this,`hitmarkEl`,$(`hitmark`)),H(this,`lockHintEl`,$(`lock-hint`)),H(this,`lockHintShown`,!1),H(this,`crossMode`,``),H(this,`lockShown`,!1),H(this,`hitTimeout`,0),H(this,`joyEl`,$(`joy`)),H(this,`touchBtns`,$(`touch-btns`)),H(this,`dialogueEl`,$(`dialogue`)),H(this,`dlgPortrait`,$(`dlg-portrait`)),H(this,`dlgName`,$(`dlg-name`)),H(this,`dlgText`,$(`dlg-text`)),H(this,`dlgNext`,$(`dlg-next`)),H(this,`celebrateEl`,$(`celebrate`)),H(this,`confettiEl`,$(`confetti`)),H(this,`celReward`,$(`cel-reward`)),H(this,`celFrom`,$(`cel-from`)),H(this,`celContinue`,$(`cel-continue`)),H(this,`celVideo`,$(`cel-video`)),H(this,`ytRetry`,$(`yt-retry`)),H(this,`celFallbackDone`,!1),H(this,`onCelebrateVideoFail`,null),H(this,`mapCanvas`,$(`minimap`)),H(this,`mapCtx`,void 0),H(this,`staticMap`,void 0),H(this,`mapCards`,[]),H(this,`weaponNameEl`,$(`weapon-name`)),H(this,`weaponAmmoEl`,$(`weapon-ammo`)),H(this,`weaponMagEl`,$(`weapon-mag`)),H(this,`weaponReserveEl`,$(`weapon-reserve`)),H(this,`weaponReloadEl`,$(`weapon-reload`)),H(this,`weaponReloadFill`,$(`weapon-reload-fill`)),H(this,`btnFire`,$(`btn-fire`)),H(this,`wslots`,Array.from(document.querySelectorAll(`.wslot`))),H(this,`lastWeaponKey`,``),H(this,`onSlotClick`,null),H(this,`fullMapEl`,$(`fullmap`)),H(this,`fullMapCanvas`,$(`fullmap-canvas`)),H(this,`fullMapCtx`,void 0),H(this,`fullStaticMap`,void 0),H(this,`mapCloseBtn`,$(`map-close`)),H(this,`onMapClose`,null),H(this,`mapOpen`,!1),H(this,`taxiEl`,$(`taxi`)),H(this,`taxiListEl`,$(`taxi-list`)),H(this,`taxiMoneyEl`,$(`taxi-money`)),H(this,`taxiCloseBtn`,$(`taxi-close`)),H(this,`taxiBtnEl`,$(`taxi-btn`)),H(this,`onTaxiOpen`,null),H(this,`onTaxiPick`,null),H(this,`onTaxiClose`,null),H(this,`taxiOpen`,!1),H(this,`taxiOpenedAt`,0),H(this,`gigsEl`,$(`gigs`)),H(this,`gigsListEl`,$(`gigs-list`)),H(this,`gigsMoneyEl`,$(`gigs-money`)),H(this,`gigsLevelEl`,$(`gigs-level`)),H(this,`gigsCloseBtn`,$(`gigs-close`)),H(this,`gigsChipEl`,$(`gigs-chip`)),H(this,`onGigsOpen`,null),H(this,`onGigsStart`,null),H(this,`onGigsReroll`,null),H(this,`onGigsAbandon`,null),H(this,`onGigsClose`,null),H(this,`gigsOpen`,!1),H(this,`gigsOpenedAt`,0),H(this,`sideBarEl`,$(`side-bar`)),H(this,`sideTitleEl`,$(`side-title`)),H(this,`sideObjEl`,$(`side-obj`)),H(this,`lastSideTitle`,``),H(this,`lastSideObj`,``),H(this,`sideShown`,!1),H(this,`lastMoney`,-1),H(this,`lastPrompt`,null),H(this,`lastTimerVal`,``),H(this,`timerVisible`,!1),H(this,`flashTimeout`,0),H(this,`dlgQueue`,[]),H(this,`dlgIndex`,0),H(this,`dlgOnDone`,null),H(this,`dlgOpen`,!1),H(this,`celebrateOnContinue`,null),H(this,`celebrateOpen`,!1),H(this,`lastMissionTitle`,``),H(this,`lastMissionObj`,``),H(this,`districtEl`,$(`district-tag`)),H(this,`lastDistrict`,``),this.touchMode=e,this.mapCtx=this.mapCanvas.getContext(`2d`),this.staticMap=this.buildStaticMap(t),this.fullMapCtx=this.fullMapCanvas.getContext(`2d`),this.fullStaticMap=this.buildFullMap(t);for(let e of this.wslots)e.addEventListener(`click`,()=>this.onSlotClick?.(Number(e.dataset.slot)));this.mapCloseBtn.addEventListener(`click`,()=>this.onMapClose?.()),this.fullMapEl.addEventListener(`pointerdown`,e=>{e.target===this.fullMapEl&&this.onMapClose?.()}),this.taxiCloseBtn.addEventListener(`click`,()=>this.onTaxiClose?.()),this.taxiEl.addEventListener(`pointerdown`,e=>{e.target===this.taxiEl&&this.onTaxiClose?.()}),this.taxiBtnEl.addEventListener(`pointerdown`,e=>{e.preventDefault(),this.onTaxiOpen?.()}),this.gigsCloseBtn.addEventListener(`click`,()=>this.onGigsClose?.()),this.gigsEl.addEventListener(`pointerdown`,e=>{e.target===this.gigsEl&&this.onGigsClose?.()}),this.gigsChipEl.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.onGigsOpen?.()}),this.dlgNext.addEventListener(`click`,()=>this.advanceDialogue()),window.addEventListener(`keydown`,e=>{if(this.dlgOpen&&(e.code===`KeyE`||e.code===`Enter`||e.code===`Space`)){if(e.preventDefault(),e.repeat)return;this.advanceDialogue()}}),this.dialogueEl.addEventListener(`pointerdown`,e=>{this.dlgOpen&&(e.target.closest(`#dlg-next`)||this.advanceDialogue())}),this.celVideo.src=T6,this.celVideo.addEventListener(`error`,()=>{this.celebrateOpen&&this.videoFallback()}),this.celContinue.addEventListener(`click`,()=>{if(!this.celebrateOpen)return;let e=this.celebrateOnContinue;this.hideCelebrate(),e?.()}),this.ytRetry.addEventListener(`click`,()=>{this.celebrateOpen&&this.playCelVideo()})}showHud(e){this.hud.classList.toggle(`ui-hidden`,!e),e||(this.setCrosshair(`hidden`),this.setLockBox(null,0,0,0),this.setLockHint(!1));let t=e&&this.touchMode;this.joyEl.classList.toggle(`ui-hidden`,!t),this.touchBtns.classList.toggle(`ui-hidden`,!t)}setMoney(e,t=!1){this.moneyEl.textContent=String(Math.floor(e)),t&&(this.currencyEl.classList.remove(`pop`),this.currencyEl.offsetWidth,this.currencyEl.classList.add(`pop`)),this.lastMoney=e}setMission(e,t){e!==this.lastMissionTitle&&(this.lastMissionTitle=e,this.missionTitleEl.textContent=e),t!==this.lastMissionObj&&(this.lastMissionObj=t,this.missionObjEl.textContent=t)}setDistrict(e){e!==this.lastDistrict&&(this.lastDistrict=e,this.districtEl.textContent=e)}setTimer(e){if(e===null){this.timerVisible&&(this.missionTimerEl.classList.add(`ui-hidden`),this.timerVisible=!1);return}this.timerVisible||(this.missionTimerEl.classList.remove(`ui-hidden`),this.timerVisible=!0);let t=Math.max(0,Math.ceil(e)),n=`⏱ ${t}s`;n!==this.lastTimerVal&&(this.lastTimerVal=n,this.missionTimerEl.textContent=n),this.missionTimerEl.classList.toggle(`low`,t<=10)}setPrompt(e){e!==this.lastPrompt&&(this.lastPrompt=e,e?(this.promptKeyEl.textContent=this.touchMode?`ACT`:`E`,this.promptTextEl.textContent=e,this.promptEl.classList.remove(`ui-hidden`)):this.promptEl.classList.add(`ui-hidden`))}setHp(e,t){let n=Math.max(0,Math.min(100,e/t*100));this.hpFill.style.width=`${n}%`}flashDamage(){this.flashEl.classList.add(`on`),window.clearTimeout(this.flashTimeout),this.flashTimeout=window.setTimeout(()=>this.flashEl.classList.remove(`on`),150)}setCrosshair(e){e!==this.crossMode&&(this.crossMode=e,this.crosshairEl.classList.toggle(`ui-hidden`,e===`hidden`),this.crosshairEl.classList.toggle(`aim`,e===`aim`),this.crosshairEl.classList.toggle(`locked`,e===`locked`))}setLockBox(e,t,n,r){e===null?this.lockShown&&(this.lockShown=!1,this.lockBoxEl.classList.add(`ui-hidden`)):(this.lockShown||(this.lockShown=!0,this.lockBoxEl.classList.remove(`ui-hidden`)),this.lockBoxEl.style.left=`${e.toFixed(1)}px`,this.lockBoxEl.style.top=`${t.toFixed(1)}px`,this.lockBoxEl.style.width=`${n.toFixed(1)}px`,this.lockBoxEl.style.height=`${r.toFixed(1)}px`)}setLockHint(e){e!==this.lockHintShown&&(this.lockHintShown=e,this.lockHintEl.classList.toggle(`ui-hidden`,!e))}hitmark(e){let t=this.hitmarkEl;t.classList.remove(`ui-hidden`,`on`,`kill`),t.offsetWidth,t.classList.toggle(`kill`,e),t.classList.add(`on`),window.clearTimeout(this.hitTimeout),this.hitTimeout=window.setTimeout(()=>t.classList.add(`ui-hidden`),170)}setWeaponView(e){let t=`${e.name}|${e.mag}|${e.reserve}|${e.slot}|${+!!e.melee}|${e.reloading?Math.round(e.reloadPct*24):-1}`;if(t!==this.lastWeaponKey){this.lastWeaponKey=t,this.weaponNameEl.textContent=e.name,this.weaponMagEl.textContent=e.melee?`∞`:String(e.mag),this.weaponReserveEl.textContent=e.melee?``:`/ ${e.reserve}`,this.weaponAmmoEl.classList.toggle(`low`,!e.melee&&e.mag===0),this.weaponReloadEl.classList.toggle(`on`,e.reloading),this.weaponReloadFill.style.width=`${Math.round(e.reloadPct*100)}%`,this.btnFire.textContent=e.melee?`SLAP`:`FIRE`;for(let t of this.wslots)t.classList.toggle(`on`,Number(t.dataset.slot)===e.slot)}}toast(e,t=2.2){let n=document.createElement(`div`);for(n.className=`toast`,n.textContent=e,n.style.setProperty(`--life`,`${t}s`),this.toastWrap.appendChild(n);this.toastWrap.children.length>4;)this.toastWrap.removeChild(this.toastWrap.firstChild);window.setTimeout(()=>n.remove(),(t+.55)*1e3)}showDialogue(e,t){this.dlgQueue=e,this.dlgIndex=0,this.dlgOnDone=t??null,this.dlgOpen=!0,this.dialogueEl.classList.remove(`ui-hidden`),this.renderDialogueLine(),this.setPrompt(null)}renderDialogueLine(){let e=this.dlgQueue[this.dlgIndex];if(!e)return;this.dlgName.textContent=e.speaker,this.dlgText.textContent=e.text,this.dlgPortrait.src=e.portrait??ab[e.speaker]??sb(e.speaker),this.dlgNext.textContent=this.dlgIndex>=this.dlgQueue.length-1?`CHALO ▶`:`NEXT ▶`;let t=document.getElementById(`dlg-card`);t&&(t.style.animation=`none`,t.offsetWidth,t.style.animation=``)}advanceDialogue(){if(this.dlgOpen){if(this.dlgIndex++,this.dlgIndex>=this.dlgQueue.length){this.dlgOpen=!1,this.dialogueEl.classList.add(`ui-hidden`);let e=this.dlgOnDone;this.dlgOnDone=null,e?.()}else this.renderDialogueLine()}}showCelebrate(e,t,n){this.celebrateOnContinue=n,this.celebrateOpen=!0,this.celReward.textContent=String(e),this.celFrom.textContent=t,this.celebrateEl.classList.remove(`ui-hidden`),this.setPrompt(null),this.confettiEl.innerHTML=``;let r=[`#ffc93c`,`#ff8a2a`,`#ff5d4d`,`#4fd1c5`,`#b9e37f`,`#f2a4b4`,`#ffffff`],i=d0(Math.floor(Date.now()%1e5)+3);for(let e=0;e<84;e++){let e=document.createElement(`div`);e.className=`confetti-bit`;let t=2.2+i()*2.2,n=i()*1.6;e.style.left=`${i()*100}%`,e.style.background=r[Math.floor(i()*r.length)],e.style.width=`${6+i()*7}px`,e.style.height=`${9+i()*10}px`,e.style.animationDuration=`${t}s`,e.style.animationDelay=`${n}s`,e.style.transform=`rotate(${i()*360}deg)`,this.confettiEl.appendChild(e)}this.celFallbackDone=!1,this.playCelVideo()}playCelVideo(){let e=this.celVideo;try{e.currentTime=0}catch{}let t=e.play();t&&t.catch(()=>this.videoFallback())}videoFallback(){this.celFallbackDone||(this.celFallbackDone=!0,this.onCelebrateVideoFail?.())}hideCelebrate(){this.celebrateOpen=!1,this.celebrateOnContinue=null,this.celebrateEl.classList.add(`ui-hidden`),this.celVideo.pause(),this.confettiEl.innerHTML=``}buildStaticMap(e){let t=document.createElement(`canvas`);t.width=tb,t.height=tb;let n=t.getContext(`2d`),r=E6,i=tb,a=Tv.waterX,o=e=>(e+eb)*r,s=(e,t,i,a)=>n.fillRect(o(e),o(t),(i-e)*r,(a-t)*r);n.save(),n.beginPath(),n.rect(o(-216),o(-216),432*r,432*r),n.clip(),n.fillStyle=`#2a3136`,n.fillRect(o(-216),o(-216),432*r,432*r);for(let e of Ev)n.fillStyle=e.color,s(e.rect[0],e.rect[1],e.rect[2],e.rect[3]);n.fillStyle=`#3d4750`,s(-240,-10.5,a,10.5),s(-10.5,-240,10.5,eb);for(let e of[-1,1])s(-240,e<0?-122.5:101.5,a,e<0?-101.5:122.5),s(e<0?-122.5:101.5,-240,e<0?-101.5:122.5,eb);n.fillStyle=`#707b86`,s(-240,-7,a,7),s(-6,-240,6,eb);for(let e of[-1,1])s(-240,e<0?-119:105,a,e<0?-105:119),s(e<0?-119:105,-240,e<0?-105:119,eb);n.strokeStyle=`rgba(226, 182, 82, 0.7)`,n.lineWidth=1,n.setLineDash([5,6]),n.beginPath(),n.moveTo(0,o(0)),n.lineTo(o(a),o(0)),n.moveTo(o(0),0),n.lineTo(o(0),i);for(let e of[-1,1])n.moveTo(0,o(e*112)),n.lineTo(o(a),o(e*112)),n.moveTo(o(e*112),0),n.lineTo(o(e*112),i);n.stroke(),n.setLineDash([]),n.fillStyle=`#c9965a`,n.beginPath(),n.arc(o(0),o(0),16*r,0,Math.PI*2),n.fill(),n.strokeStyle=`#8d6238`,n.lineWidth=1.5,n.beginPath(),n.arc(o(0),o(0),11.6*r,0,Math.PI*2),n.stroke();for(let t of e){let e=t.maxX-t.minX,i=t.maxZ-t.minZ;if(e>70||i>70||t.minX>=a-1)continue;let s=o(t.minX),c=o(t.minZ),l=e*r,u=i*r;e>4.5&&i>4.5?(n.fillStyle=`#8a97a5`,n.fillRect(s,c,l,u)):e<.9&&i<.9?(n.fillStyle=`#5a8f5e`,n.beginPath(),n.arc(s+l/2,c+u/2,Math.max(1.6,1.4*r),0,Math.PI*2),n.fill()):(n.fillStyle=`#7e8b99`,n.fillRect(s,c,l,u))}n.fillStyle=`#ffb347`,n.beginPath(),n.arc(o(Q.tapri.x-.4),o(Q.tapri.z),3.2,0,Math.PI*2),n.fill(),n.strokeStyle=`#7fd4ff`,n.lineWidth=2,n.beginPath(),n.moveTo(o(Q.portGate.x),o(-7)),n.lineTo(o(Q.portGate.x),o(7)),n.stroke(),n.textAlign=`center`,n.textBaseline=`middle`,n.lineJoin=`round`,n.lineWidth=2.2,n.strokeStyle=`rgba(12, 10, 8, 0.75)`,n.fillStyle=`rgba(255, 241, 214, 0.92)`,n.font=`900 7px 'Segoe UI', 'Arial', sans-serif`;for(let e=1;e<Ev.length;e++){let t=Ev[e];n.strokeText(t.name,o(t.label[0]),o(t.label[1])),n.fillText(t.name,o(t.label[0]),o(t.label[1]))}n.font=`900 6.5px 'Segoe UI', 'Arial', sans-serif`,n.fillStyle=`rgba(255, 228, 164, 0.92)`;let c=(e,t,r,i)=>{n.save(),n.translate(o(t),o(r)),n.rotate(i),n.strokeText(e,0,0),n.fillText(e,0,0),n.restore()};c(`GHOP GHOP MARG`,-46,0,0),c(`GHOP GHOP MARG`,152,0,0),c(`CHAI MARG`,0,-44,-Math.PI/2),c(`CHAI MARG`,0,56,-Math.PI/2),c(ey,0,-112,0),c(ey,0,112,0),c(ey,112,56,-Math.PI/2),c(ey,-112,-56,-Math.PI/2),n.restore();let l=n.createLinearGradient(o(a),0,i,0);l.addColorStop(0,`#3189b4`),l.addColorStop(1,`#1c5a86`),n.fillStyle=l,n.fillRect(o(a),0,i-o(a),i),n.fillStyle=`#d9d6cc`,n.fillRect(o(a-2),0,2*r,i),n.strokeStyle=`rgba(255, 255, 255, 0.16)`,n.lineWidth=1;for(let e=-234;e<eb;e+=9){let t=a+6+(e*7%36+36)%36;n.beginPath(),n.moveTo(o(t),o(e)),n.lineTo(o(t+4),o(e)),n.stroke()}return n.fillStyle=`rgba(220, 245, 255, 0.6)`,n.fillRect(o(a),0,1.2,i),t}drawMinimap(e){let t=this.mapCtx,n=E6,r=1.35,i=n*r;t.clearRect(0,0,140,140),t.save(),t.beginPath(),t.arc(70,70,67,0,Math.PI*2),t.clip(),t.fillStyle=`#2374a0`,t.fillRect(0,0,140,140);let a=t=>70+(t-e.px)*i,o=t=>70+(t-e.pz)*i;for(let e of this.mapCards){let n=a(e.x0),r=o(e.z0),s=(e.x1-e.x0)*i,c=(e.z1-e.z0)*i;n>142||r>142||n+s<-2||r+c<-2||t.drawImage(e.canvas,n,r,s,c)}let s=140/r;t.drawImage(this.staticMap,(e.px+eb)*n-s/2,(e.pz+eb)*n-s/2,s,s,0,0,140,140);for(let n of e.vehicles){if(n.ridden)continue;let r=n.x-e.px,i=n.z-e.pz;if(r*r+i*i>2116)continue;let s=a(n.x),c=o(n.z);s<-6||s>146||c<-6||c>146||(t.fillStyle=`#2fd6c8`,t.strokeStyle=`#06302c`,t.lineWidth=1.1,n.kind===`car`?(ib(t,s-2.7,c-2.7,5.4,5.4,1.5),t.fill(),t.stroke()):(t.beginPath(),t.arc(s,c,n.kind===`heli`?3.4:2.4,0,Math.PI*2),t.fill(),t.stroke()))}for(let n of e.goons){if(!n.active)continue;let e=a(n.x),r=o(n.z);t.fillStyle=`#ff4a3d`,t.strokeStyle=`#3a0a06`,t.lineWidth=1.2,t.beginPath(),t.arc(e,r,3.2,0,Math.PI*2),t.fill(),t.stroke()}for(let n of e.markers){let e=a(n.x),r=o(n.z),i=e-70,s=r-70,c=Math.hypot(i,s);c>60&&(e=70+i/c*60,r=70+s/c*60);let l=`#${n.color.toString(16).padStart(6,`0`)}`,u=1+Math.sin(performance.now()*.006)*.25;t.fillStyle=l,t.strokeStyle=`#1a0f08`,t.lineWidth=1.6,t.beginPath(),t.arc(e,r,5*u,0,Math.PI*2),t.fill(),t.stroke()}t.save(),t.translate(70,70),t.rotate(Math.PI-e.yaw),t.fillStyle=`#ffffff`,t.strokeStyle=`#1a0f08`,t.lineWidth=2,t.beginPath(),t.moveTo(0,-8.5),t.lineTo(5.6,6),t.lineTo(0,3),t.lineTo(-5.6,6),t.closePath(),t.fill(),t.stroke(),t.restore(),t.fillStyle=`rgba(255, 233, 176, 0.9)`,t.font=`900 10px Segoe UI, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`N`,70,11),t.restore()}showFullMap(e){this.mapOpen=e,this.fullMapEl.classList.toggle(`ui-hidden`,!e)}showTaxi(e){this.taxiOpen=e,e&&(this.taxiOpenedAt=performance.now()),this.taxiEl.classList.toggle(`ui-hidden`,!e)}renderTaxi(e,t){this.taxiMoneyEl.textContent=String(Math.floor(t)),this.taxiListEl.textContent=``;for(let t of e){let e=document.createElement(`button`);e.type=`button`,e.className=`taxi-row`+(t.here?` here`:``)+(!t.affordable&&!t.here?` cant`:``);let n=document.createElement(`span`);n.className=`tx-emoji`,n.textContent=t.emoji,n.style.borderColor=t.ring;let r=document.createElement(`span`);r.className=`tx-info`;let i=document.createElement(`b`);i.textContent=t.name;let a=document.createElement(`i`);a.textContent=t.sub,r.append(i,a);let o=document.createElement(`span`);o.className=`tx-fare`,o.textContent=t.here?`YAHIN HO`:`Ĝ$ ${t.fare}`+(t.affordable?``:` · kam hai`),e.append(n,r,o),t.here||e.addEventListener(`click`,()=>{performance.now()-this.taxiOpenedAt>350&&this.onTaxiPick?.(t.id)}),this.taxiListEl.appendChild(e)}}setSideQuest(e,t){e?(this.sideShown||(this.sideShown=!0,this.sideBarEl.classList.remove(`ui-hidden`)),e!==this.lastSideTitle&&(this.lastSideTitle=e,this.sideTitleEl.textContent=e),t!==this.lastSideObj&&(this.lastSideObj=t,this.sideObjEl.textContent=t)):this.sideShown&&(this.sideShown=!1,this.sideBarEl.classList.add(`ui-hidden`))}showGigs(e){this.gigsOpen=e,e&&(this.gigsOpenedAt=performance.now()),this.gigsEl.classList.toggle(`ui-hidden`,!e)}renderGigs(e){this.gigsMoneyEl.textContent=String(Math.floor(e.money)),this.gigsLevelEl.textContent=`LVL ${e.gigLevel+1} · ${e.gigLevel} done`,this.gigsListEl.textContent=``;let t=()=>performance.now()-this.gigsOpenedAt>350;if(e.active){let n=document.createElement(`div`);n.className=`gig-active`;let r=document.createElement(`div`);r.className=`gig-info`;let i=document.createElement(`b`);i.textContent=`▶ ACTIVE ${e.active.gig?`GIG`:`SIDE`}: ${e.active.title}`;let a=document.createElement(`i`);a.textContent=e.active.obj,r.append(i,a);let o=document.createElement(`button`);o.type=`button`,o.className=`gig-abandon`,o.textContent=`✕ CHHODO`,o.addEventListener(`click`,()=>{t()&&this.onGigsAbandon?.()}),n.append(r,o),this.gigsListEl.appendChild(n)}let n=(e,t)=>{let n=document.createElement(`div`);n.className=`gig-sec`;let r=document.createElement(`span`);r.textContent=t,n.append(e,r),this.gigsListEl.appendChild(n)},r=(n,r)=>{let i=document.createElement(`div`);i.className=`gig-row`+(e.active?` cant`:``);let a=document.createElement(`span`);a.className=`tx-emoji`,a.textContent=n.emoji;let o=document.createElement(`span`);o.className=`gig-info`;let s=document.createElement(`b`);s.textContent=n.title;let c=document.createElement(`i`);c.textContent=`${n.giver} · ${n.blurb}`,o.append(s,c);let l=document.createElement(`span`);l.className=`gig-right`;let u=document.createElement(`b`);u.className=`gig-reward`,u.textContent=`Ĝ$ ${n.reward}`;let d=document.createElement(`button`);if(d.type=`button`,d.className=`gig-go`,d.textContent=`START ▶`,e.active||d.addEventListener(`click`,()=>{t()&&this.onGigsStart?.(n.kind)}),l.append(u,d),r){let n=document.createElement(`button`);n.type=`button`,n.className=`gig-reroll`,n.title=`Naya gig generate karo`,n.textContent=`🔀`,e.active||n.addEventListener(`click`,()=>{t()&&this.onGigsReroll?.()}),l.append(n)}i.append(a,o,l),this.gigsListEl.appendChild(i)};if(n(`🎯 SIDE MISSIONS`,`${e.sideDone}/${e.sideTotal} complete`),e.side)r(e.side,!1);else{let e=document.createElement(`div`);e.className=`gig-empty`,e.textContent=`✅ Saare side missions complete! Ab endless Ghop Gigs khelo.`,this.gigsListEl.appendChild(e)}n(`🎲 GHOP GIGS · AUTO-GENERATED`,`LVL ${e.gigLevel+1} · ${e.gigLevel} done`),r(e.gig,!0)}buildFullMap(e){let t=nb,n=rb,r=t/456,i=e=>(e+n)*r,a=e=>(e+n)*r,o=Tv.waterX,s=document.createElement(`canvas`);s.width=t,s.height=t;let c=s.getContext(`2d`);d0(4242),c.fillStyle=`#1c252b`,c.fillRect(i(-216),a(-216),432*r,432*r),c.save(),c.beginPath(),c.rect(i(-216),a(-216),444*r,432*r),c.clip(),c.strokeStyle=`rgba(255, 255, 255, 0.024)`,c.lineWidth=1;for(let e=-224;e<=224;e+=16)c.beginPath(),c.moveTo(i(e),0),c.lineTo(i(e),t),c.stroke(),c.beginPath(),c.moveTo(0,a(e)),c.lineTo(t,a(e)),c.stroke();let l=(e,t,n,o)=>c.fillRect(i(e),a(t),(n-e)*r,(o-t)*r);for(let e of Ev)c.fillStyle=e.color,l(e.rect[0],e.rect[1],e.rect[2],e.rect[3]);c.strokeStyle=`rgba(255, 255, 255, 0.06)`,c.lineWidth=1.5;for(let e=1;e<Ev.length;e++){let t=Ev[e].rect;c.strokeRect(i(t[0])+1,a(t[1])+1,(t[2]-t[0])*r-2,(t[3]-t[1])*r-2)}c.fillStyle=`#d9d6cc`,l(o-2,-228,o,n),c.fillStyle=`#8f8b80`,c.fillRect(i(o-2),a(-228),1.5,456*r),c.fillStyle=`#39434c`,l(-228,-10.5,o,10.5),l(-10.5,-228,10.5,n),l(-228,-122.5,o,-101.5),l(-228,101.5,o,122.5),l(-122.5,-228,-101.5,n),l(101.5,-228,122.5,n),c.fillStyle=`#69747f`,l(-228,-7,o,7),l(-6,-228,6,n),l(-228,-119,o,-105),l(-228,105,o,119),l(-119,-228,-105,n),l(105,-228,119,n),c.strokeStyle=`rgba(255, 255, 255, 0.22)`,c.lineWidth=2,c.beginPath();for(let e of[-7,7])c.moveTo(i(-228),a(e)),c.lineTo(i(o),a(e));for(let e of[-6,6])c.moveTo(i(e),0),c.lineTo(i(e),t);for(let e of[-1,1])for(let n of[-7,7])c.moveTo(i(-228),a(e*112+n)),c.lineTo(i(o),a(e*112+n)),c.moveTo(i(e*112+n),0),c.lineTo(i(e*112+n),t);c.stroke(),c.strokeStyle=`#e2b652`,c.lineWidth=3.2,c.setLineDash([16,14]),c.beginPath(),c.moveTo(i(-228),a(0)),c.lineTo(i(o),a(0)),c.moveTo(i(0),0),c.lineTo(i(0),t);for(let e of[-1,1])c.moveTo(i(-228),a(e*112)),c.lineTo(i(o),a(e*112)),c.moveTo(i(e*112),0),c.lineTo(i(e*112),t);c.stroke(),c.setLineDash([]),c.fillStyle=`rgba(255, 255, 255, 0.5)`;for(let e of[-19.5,19.5])for(let t=-1.8;t<=1.8;t+=1.2)c.fillRect(i(e+t-.3),a(-6.3),.6*r,12.6*r);for(let e of[-19.5,19.5])for(let t=-1.8;t<=1.8;t+=1.2)c.fillRect(i(-6.3),a(e+t-.3),12.6*r,.6*r);let u=i(0),d=a(0);c.fillStyle=`rgba(0, 0, 0, 0.28)`,c.beginPath(),c.arc(u,d+4,16*r,0,Math.PI*2),c.fill(),c.strokeStyle=`rgba(120, 80, 40, 0.32)`,c.lineWidth=1.5;for(let e=0;e<8;e++){let t=e*Math.PI/4+Math.PI/8;c.beginPath(),c.moveTo(u+Math.cos(t)*5.2*r,d+Math.sin(t)*5.2*r),c.lineTo(u+Math.cos(t)*15.4*r,d+Math.sin(t)*15.4*r),c.stroke()}c.fillStyle=`#c9965a`,c.beginPath(),c.arc(u,d,16*r,0,Math.PI*2),c.fill(),c.strokeStyle=`#8d6238`,c.lineWidth=2.5,c.beginPath(),c.arc(u,d,16*r,0,Math.PI*2),c.stroke(),c.lineWidth=1.6,c.beginPath(),c.arc(u,d,11.6*r,0,Math.PI*2),c.stroke(),c.beginPath(),c.arc(u,d,5.2*r,0,Math.PI*2),c.stroke(),c.fillStyle=`#f2d27a`,c.beginPath(),c.arc(u,d,Math.max(4,1.5*r),0,Math.PI*2),c.fill(),c.strokeStyle=`#6b4a22`,c.lineWidth=2,c.beginPath(),c.arc(u,d,Math.max(4,1.5*r),0,Math.PI*2),c.stroke();let f=(e,t,n,r)=>Math.hypot((e.minX+e.maxX)/2-t,(e.minZ+e.maxZ)/2-n)<r;for(let t of e){if(f(t,Q.tapri.x-.2,Q.tapri.z,2.2)||f(t,Q.bulldozer.x,Q.bulldozer.z,3.2))continue;let e=t.maxX-t.minX,n=t.maxZ-t.minZ;if(e>70||n>70||t.minX>=o-1)continue;let s=i(t.minX),l=a(t.minZ),u=e*r,d=n*r;if(e>4.5&&n>4.5){c.fillStyle=`rgba(0, 0, 0, 0.32)`,ib(c,s+3,l+4,u,d,6),c.fill(),c.fillStyle=`#8794a3`,ib(c,s,l,u,d,5),c.fill(),c.strokeStyle=`#566270`,c.lineWidth=2,ib(c,s,l,u,d,5),c.stroke(),c.strokeStyle=`rgba(255, 255, 255, 0.18)`,c.lineWidth=1.6,c.beginPath(),c.moveTo(s+7,l+7),c.lineTo(s+u-7,l+7),c.stroke(),c.fillStyle=`rgba(18, 26, 34, 0.24)`;for(let e=l+12;e<l+d-8;e+=15)for(let t=s+9;t<s+u-8;t+=15)c.fillRect(t,e,4.5,4.5)}else if(e<.9&&n<.9){let e=s+u/2,t=l+d/2,n=Math.max(2.6,1.45*r);c.fillStyle=`#3f7f4a`,c.beginPath(),c.arc(e,t,n,0,Math.PI*2),c.fill(),c.fillStyle=`#62a866`,c.beginPath(),c.arc(e-n*.25,t-n*.25,n*.62,0,Math.PI*2),c.fill()}else f(t,Q.parkedAuto.x,Q.parkedAuto.z,2.6)?(c.fillStyle=`#2f9e5b`,ib(c,s,l,u,d,4),c.fill(),c.strokeStyle=`#12552e`,c.lineWidth=1.6,ib(c,s,l,u,d,4),c.stroke()):(c.fillStyle=f(t,Q.portGate.x,0,12)?`#9fd8f5`:`#7e8b99`,ib(c,s,l,u,d,3),c.fill(),c.strokeStyle=`rgba(20, 28, 34, 0.6)`,c.lineWidth=1.6,ib(c,s,l,u,d,3),c.stroke())}let p=i(6.5),m=a(-8.3),h=3.25*r,g=4.6*r;c.fillStyle=`rgba(0, 0, 0, 0.3)`,ib(c,p+3,m+4,h,g,6),c.fill(),c.fillStyle=`#ff9d3d`,ib(c,p,m,h,g,6),c.fill(),c.strokeStyle=`#7a3d0c`,c.lineWidth=2,ib(c,p,m,h,g,6),c.stroke(),c.fillStyle=`#fff3d6`,c.beginPath(),c.arc(p+h/2,m+g/2,Math.max(2.5,.8*r),0,Math.PI*2),c.fill(),c.strokeStyle=`#7a3d0c`,c.lineWidth=1.5,c.beginPath(),c.arc(p+h/2,m+g/2,Math.max(2.5,.8*r),0,Math.PI*2),c.stroke(),c.lineCap=`round`,c.strokeStyle=`#9fdcff`,c.lineWidth=6,c.beginPath(),c.moveTo(i(Q.portGate.x),a(-7.5)),c.lineTo(i(Q.portGate.x),a(7.5)),c.stroke(),c.strokeStyle=`rgba(10, 40, 60, 0.65)`,c.lineWidth=2,c.setLineDash([4,4]),c.beginPath(),c.moveTo(i(Q.portGate.x),a(-7.5)),c.lineTo(i(Q.portGate.x),a(7.5)),c.stroke(),c.setLineDash([]),c.lineCap=`butt`;for(let[e,t]of ny){let n=a(t);c.lineCap=`round`,c.strokeStyle=`rgba(10, 14, 18, 0.75)`,c.lineWidth=8.5,c.beginPath(),c.moveTo(i(e-10),n),c.lineTo(i(e+18),n),c.stroke(),c.strokeStyle=`#ffc93c`,c.lineWidth=4.5,c.beginPath(),c.moveTo(i(e-10),n),c.lineTo(i(e+18),n),c.stroke(),c.lineCap=`butt`,c.fillStyle=`#f2a11a`,ib(c,i(e-3),a(t-4.9),6*r,9.8*r,4),c.fill(),c.strokeStyle=`#7a4a08`,c.lineWidth=2,ib(c,i(e-3),a(t-4.9),6*r,9.8*r,4),c.stroke(),c.fillStyle=`#fff0b8`,c.strokeStyle=`#7a4a08`,c.lineWidth=1.6,c.beginPath(),c.arc(i(e+12),n,3.4,0,Math.PI*2),c.fill(),c.stroke()}let _=[`#d9573a`,`#3f8fd6`,`#57b56b`,`#e9b23c`,`#c95a8f`,`#6fc7c1`],v=[-11,-4.4,2.2,8.8,15.4,21.4];for(let e of ry){let t=e.len/2,n=i(e.x-5.5),o=a(e.z-t),s=11*r,l=e.len*r;c.fillStyle=`#24466e`,c.beginPath(),c.moveTo(i(e.x-5.5),a(e.z+t-1.5)),c.lineTo(i(e.x),a(e.z+t+8)),c.lineTo(i(e.x+5.5),a(e.z+t-1.5)),c.closePath(),c.fill(),ib(c,n,o,s,l,7),c.fill(),c.strokeStyle=`rgba(159, 216, 245, 0.9)`,c.lineWidth=2,ib(c,n,o,s,l,7),c.stroke(),c.fillStyle=`rgba(143, 154, 165, 0.5)`,ib(c,n+2.5,o+3,19.70175438596491,l-6,4),c.fill();for(let t=0;t<v.length;t++)for(let n of[-2.75,2.75])c.fillStyle=_[(t+(n>0?2:0))%_.length],ib(c,i(e.x+n-2.4),a(e.z+v[t]-3.1),4.8*r,6.2*r,2),c.fill();let u=a(e.z-t+9);c.fillStyle=`#f0f2f5`,ib(c,i(e.x-4.5),u-4.5*r,9*r,9*r,3),c.fill(),c.fillStyle=`#7fc8f0`,c.fillRect(i(e.x-4),u-2.4,8*r,2.2),c.fillStyle=`#d9452f`,c.beginPath(),c.arc(i(e.x),a(e.z-t+5.4),3.2,0,Math.PI*2),c.fill()}let y=(e,t,n,r)=>{let o=i(e),s=a(t);c.fillStyle=n,c.beginPath(),c.arc(o,s,8,0,Math.PI*2),c.fill(),c.strokeStyle=`#0e1418`,c.lineWidth=2.2,c.beginPath(),c.arc(o,s,8,0,Math.PI*2),c.stroke(),c.fillStyle=`#fff`,c.font=`900 10px Segoe UI, sans-serif`,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(r,o,s+.5)};y(Q.papaJack.x,Q.papaJack.z,`#57d68a`,`P`),y(Q.oggy.x,Q.oggy.z,`#3f9be0`,`O`),y(Q.sharma.x,Q.sharma.z,`#1f9b6c`,`S`),y(Q.portCustomer.x,Q.portCustomer.z,`#8fb6d8`,`C`);let b=(e,t,n,r)=>{let o=i(e),s=a(t);c.save(),c.shadowColor=`rgba(0, 0, 0, 0.6)`,c.shadowBlur=9,c.shadowOffsetY=3,c.fillStyle=`rgba(13, 18, 23, 0.94)`,c.beginPath(),c.arc(o,s,19,0,Math.PI*2),c.fill(),c.restore(),c.strokeStyle=n,c.lineWidth=3.2,c.beginPath(),c.arc(o,s,19,0,Math.PI*2),c.stroke(),c.font=`18px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(r,o,s+1.5)};for(let e=1;e<Ev.length;e++){let t=Ev[e];b(t.anchor[0],t.anchor[1],t.ring,t.emoji)}let x=(e,t,n,r,o,s)=>{c.save(),c.translate(i(t),a(n)+(s?.dy??0)),s?.rot&&c.rotate(s.rot),c.font=`${s?.weight??900} ${r}px 'Segoe UI', 'Trebuchet MS', sans-serif`,c.textAlign=`center`,c.textBaseline=`middle`,c.lineJoin=`round`,c.strokeStyle=`rgba(10, 8, 5, 0.85)`,c.lineWidth=s?.halo??Math.max(3,r*.28),c.strokeText(e,0,0),c.fillStyle=o,c.fillText(e,0,0),c.restore()};for(let e=1;e<Ev.length;e++){let t=Ev[e];x(t.name,t.label[0],t.label[1],14.5,`#fff3d6`,{weight:900}),x(t.sub,t.label[0],t.label[1],9.5,`rgba(255, 240, 214, 0.9)`,{weight:700,dy:t.label[1]<0?-11.5:11.5,halo:3})}return x(`CHAI CHOWK`,0,22.5,15,`#ffe9b8`,{weight:900}),x(`GHOP GHOP MARG`,-46,0,15,`#ffe9b8`,{weight:700}),x(`GHOP GHOP MARG`,152,0,11.5,`rgba(255, 233, 184, 0.85)`,{weight:700}),x(`CHAI MARG`,0,-44,15,`#ffe9b8`,{weight:700,rot:-Math.PI/2}),x(`CHAI MARG`,0,58,15,`#ffe9b8`,{weight:700,rot:-Math.PI/2}),x(`CHAI MARG`,0,-170,11.5,`rgba(255, 233, 184, 0.85)`,{weight:700,rot:-Math.PI/2}),x(`CHAI MARG`,0,170,11.5,`rgba(255, 233, 184, 0.85)`,{weight:700,rot:-Math.PI/2}),x(ey,0,-112,13,`#ffe9b8`,{weight:700}),x(ey,0,112,13,`#ffe9b8`,{weight:700}),x(ey,112,54,11.5,`rgba(255, 233, 184, 0.85)`,{weight:700,rot:-Math.PI/2}),x(ey,-112,-54,11.5,`rgba(255, 233, 184, 0.85)`,{weight:700,rot:-Math.PI/2}),x(`GHOTAM SEA`,217,0,13,`#cdeeff`,{weight:700,rot:-Math.PI/2}),x(`GHOTAM SEA`,217,104,11,`rgba(205, 238, 255, 0.8)`,{weight:700,rot:-Math.PI/2}),c.restore(),s}drawFullMap(e){let t=this.fullMapCtx,n=nb,r=rb,i=n/456,a=e.px,o=e.pz,s=e=>(e-a+r)*i,c=e=>(e-o+r)*i;t.clearRect(0,0,n,n),t.fillStyle=`#35412f`,t.fillRect(0,0,n,n);let l=s(Tv.waterX);if(l<n){let e=Math.max(0,l),r=t.createLinearGradient(e,0,n,0);r.addColorStop(0,`#338cb7`),r.addColorStop(.45,`#2374a0`),r.addColorStop(1,`#164a74`),t.fillStyle=r,t.fillRect(e,0,n-e,n),l>=0&&(t.fillStyle=`rgba(220, 245, 255, 0.5)`,t.fillRect(l,0,2,n))}for(let e of this.mapCards){let r=s(e.x0),a=c(e.z0),o=(e.x1-e.x0)*i,l=(e.z1-e.z0)*i;r>n||a>n||r+o<0||a+l<0||t.drawImage(e.canvas,r,a,o,l)}t.drawImage(this.fullStaticMap,s(-228),c(-228));let u=t.createRadialGradient(n/2,n/2,n*.34,n/2,n/2,n*.74);u.addColorStop(0,`rgba(0, 0, 0, 0)`),u.addColorStop(1,`rgba(0, 0, 0, 0.42)`),t.fillStyle=u,t.fillRect(0,0,n,n),t.font=`900 15px 'Segoe UI', 'Trebuchet MS', sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`;for(let e=Math.floor((o-r)/324);e<=Math.floor((o+r)/324);e++)for(let n=Math.floor((a-r)/324);n<=Math.floor((a+r)/324);n++){let r=n*324,i=e*324;if(r<216&&r+324>-216&&i<216&&i+324>-216)continue;let a=l4(r+162,i+162),o=s(r+162),l=c(i+162);o<-90||o>1114||l<-20||l>1044||(t.strokeStyle=`rgba(10, 8, 5, 0.85)`,t.lineWidth=4.5,t.strokeText(a,o,l),t.fillStyle=`#ffe9b8`,t.fillText(a,o,l))}let d=performance.now();if(e.bulldozer&&e.bulldozer.visible){let n=s(e.bulldozer.x),r=c(e.bulldozer.z);t.save(),t.translate(n,r),t.fillStyle=`#f2c21a`,t.strokeStyle=`#4a3606`,t.lineWidth=3,ib(t,-11,-14,22,28,5),t.fill(),t.stroke(),t.strokeStyle=`rgba(40, 28, 4, 0.7)`,t.lineWidth=3,t.beginPath(),t.moveTo(-7,9),t.lineTo(7,-9),t.stroke(),t.restore()}for(let n of e.vehicles){if(n.ridden)continue;let e=s(n.x),r=c(n.z);t.fillStyle=`#3fd6c9`,t.strokeStyle=`#06302c`,t.lineWidth=2.4,n.kind===`car`?(ib(t,e-7.5,r-7.5,15,15,4.5),t.fill(),t.stroke(),t.fillStyle=`#06302c`,t.beginPath(),t.arc(e-3.2,r,1.7,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(e+3.2,r,1.7,0,Math.PI*2),t.fill()):n.kind===`heli`?(t.beginPath(),t.moveTo(e,r-11),t.lineTo(e+10,r+8),t.lineTo(e-10,r+8),t.closePath(),t.fill(),t.stroke()):(t.beginPath(),t.arc(e,r,6.5,0,Math.PI*2),t.fill(),t.stroke())}for(let n of e.goons){let e=s(n.x),r=c(n.z);if(n.active){let n=1+Math.sin(d*.007)*.25;t.strokeStyle=`rgba(255, 74, 61, 0.45)`,t.lineWidth=3,t.beginPath(),t.arc(e,r,13*n,0,Math.PI*2),t.stroke()}t.fillStyle=n.active?`#ff4a3d`:`rgba(255, 90, 78, 0.7)`,t.strokeStyle=`#3a0a06`,t.lineWidth=2.5,t.beginPath(),t.arc(e,r,6.5,0,Math.PI*2),t.fill(),t.stroke()}for(let n of e.markers){let e=s(n.x),r=c(n.z),i=`#${n.color.toString(16).padStart(6,`0`)}`,a=1+Math.sin(d*.006)*.22;t.strokeStyle=i,t.globalAlpha=.55,t.lineWidth=4,t.beginPath(),t.arc(e,r,22*a,0,Math.PI*2),t.stroke(),t.globalAlpha=1,t.fillStyle=i,t.strokeStyle=`#1a0f08`,t.lineWidth=3,t.beginPath(),t.arc(e,r,10,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=`#1a0f08`,t.font=`900 13px Segoe UI, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`!`,e,r+1)}let f=s(e.px),p=c(e.pz),m=Math.atan2(Math.cos(e.yaw),Math.sin(e.yaw));t.save(),t.translate(f,p),t.fillStyle=`rgba(255, 255, 255, 0.12)`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,54,m-.5,m+.5),t.closePath(),t.fill(),t.rotate(Math.PI-e.yaw),t.fillStyle=`#ffffff`,t.strokeStyle=`#1a0f08`,t.lineWidth=3.5,t.beginPath(),t.moveTo(0,-16),t.lineTo(10,11),t.lineTo(0,5.5),t.lineTo(-10,11),t.closePath(),t.fill(),t.stroke(),t.restore(),t.save(),t.translate(960,68),t.fillStyle=`rgba(12, 9, 6, 0.72)`,t.strokeStyle=`rgba(255, 201, 60, 0.6)`,t.lineWidth=2.5,t.beginPath(),t.arc(0,0,34,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=`#ffc93c`,t.beginPath(),t.moveTo(0,-24),t.lineTo(7,2),t.lineTo(0,-4),t.lineTo(-7,2),t.closePath(),t.fill(),t.fillStyle=`rgba(255, 255, 255, 0.55)`,t.beginPath(),t.moveTo(0,24),t.lineTo(7,-2),t.lineTo(0,4),t.lineTo(-7,-2),t.closePath(),t.fill(),t.fillStyle=`#ffe9b0`,t.font=`900 15px Segoe UI, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`N`,0,-46),t.restore()}},lb=[`fists`,`pistol`,`smg`,`shotgun`],ub={fists:{id:`fists`,name:`Turban Slap`,tag:`SLAP`,auto:!1,cooldown:.34,pellets:0,spread:0,range:0,lockRange:0,magSize:0,reserveMax:0,reloadTime:0,recoil:0,knock:10,sfx:`switch`},pistol:{id:`pistol`,name:`Ghop Gun`,tag:`GHOP GUN`,auto:!1,cooldown:.24,pellets:1,spread:.016,range:46,lockRange:26,magSize:12,reserveMax:72,reloadTime:1.05,recoil:.12,knock:7,sfx:`pistol`},smg:{id:`smg`,name:`Ghop Ghop Blaster`,tag:`BLASTER`,auto:!0,cooldown:.085,pellets:1,spread:.06,range:38,lockRange:24,magSize:30,reserveMax:150,reloadTime:1.4,recoil:.06,knock:5,sfx:`smg`},shotgun:{id:`shotgun`,name:`Bara Bhai`,tag:`BARA BHAI`,auto:!1,cooldown:.82,pellets:6,spread:.17,range:17,lockRange:15,magSize:6,reserveMax:30,reloadTime:1.6,recoil:.22,knock:11,sfx:`shotgun`}},db=[`pistol`,`smg`,`shotgun`],fb={pistol:48,smg:90,shotgun:18};function pb(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,2,64,64,62);n.addColorStop(0,`rgba(255,255,240,1)`),n.addColorStop(.25,`rgba(255,220,130,0.9)`),n.addColorStop(.6,`rgba(255,150,50,0.35)`),n.addColorStop(1,`rgba(255,120,20,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),t.save(),t.translate(64,64),t.fillStyle=`rgba(255,240,200,0.85)`;for(let e=0;e<6;e++)t.rotate(Math.PI/3),t.beginPath(),t.moveTo(0,-6),t.lineTo(58,0),t.lineTo(0,6),t.closePath(),t.fill();t.restore();let r=new dl(e);return r.colorSpace=Ct,r}var mb=class{constructor(e,t,n){H(this,`audio`,void 0),H(this,`current`,`pistol`),H(this,`cooldown`,0),H(this,`recoilT`,0),H(this,`reloadT`,0),H(this,`reloadDur`,1),H(this,`mags`,void 0),H(this,`reserves`,void 0),H(this,`guns`,void 0),H(this,`tracers`,[]),H(this,`sparks`,[]),H(this,`flash`,void 0),H(this,`flashMat`,void 0),H(this,`flashT`,0),H(this,`light`,void 0),H(this,`lightT`,0),H(this,`emptyCd`,0),this.audio=t,this.mags={pistol:ub.pistol.magSize,smg:ub.smg.magSize,shotgun:ub.shotgun.magSize},this.reserves={...fb},this.guns={};for(let e of db){let t=wv(e);t.root.rotation.x=Math.PI/2,t.root.position.set(-.17,-.84,.02),t.root.scale.setScalar(1.3),t.root.visible=!1,n.add(t.root),this.guns[e]=t}let r=new hl(1,1,1);for(let t=0;t<12;t++){let t=new uc({color:0xfff0a8,transparent:!0,opacity:0,blending:2,depthWrite:!1}),n=new B(r,t);n.visible=!1,n.frustumCulled=!1,e.add(n),this.tracers.push({mesh:n,mat:t,t:0,life:.085})}let i=new Sl(.14,0);for(let t=0;t<10;t++){let t=new uc({color:0xffe08a,transparent:!0,opacity:0,blending:2,depthWrite:!1}),n=new B(i,t);n.visible=!1,n.frustumCulled=!1,e.add(n),this.sparks.push({mesh:n,mat:t,t:0,life:.16,scaleTo:2.4})}this.flashMat=new gs({map:pb(),color:0xffe9a0,transparent:!0,blending:2,depthWrite:!1,depthTest:!1}),this.flash=new rc(this.flashMat),this.flash.visible=!1,this.flash.renderOrder=6,e.add(this.flash),this.light=new xd(0xffc46b,0,11,2),e.add(this.light)}def(){return ub[this.current]}get isGun(){return this.current!==`fists`}ammo(){let e=this.def();return e.id===`fists`?{mag:0,reserve:0,magSize:0}:{mag:this.mags[e.id],reserve:this.reserves[e.id],magSize:e.magSize}}reset(){this.current=`pistol`;for(let e of db)this.mags[e]=ub[e].magSize,this.reserves[e]=fb[e];this.cooldown=0,this.recoilT=0,this.reloadT=0,this.emptyCd=0}addReserve(e){for(let t of db)this.reserves[t]=Math.min(ub[t].reserveMax,this.reserves[t]+e)}select(e){return e!==this.current&&(this.current=e,this.reloadT=0,this.cooldown=Math.max(this.cooldown,.1),this.recoilT=0,this.audio.sfx(`switch`),!0)}cycle(){let e=lb.indexOf(this.current);this.select(lb[(e+1)%lb.length])}startReload(){let e=this.def();return e.id===`fists`||this.reloadT>0||this.mags[e.id]>=e.magSize||this.reserves[e.id]<=0?!1:(this.reloadT=e.reloadTime,this.reloadDur=e.reloadTime,this.audio.sfx(`reload`),!0)}requestShot(){let e=this.def();if(e.id===`fists`||this.reloadT>0||this.cooldown>0)return null;let t=e.id;return this.mags[t]<=0?this.reserves[t]>0?(this.startReload(),null):this.emptyCd<=0?(this.emptyCd=.3,this.audio.sfx(`empty`),`empty`):null:(--this.mags[t],this.cooldown=e.cooldown,this.recoilT=Math.max(this.recoilT,e.recoil*1.15),this.audio.sfx(e.sfx),this.mags[t]===0&&this.reserves[t]>0&&this.startReload(),e)}muzzlePos(e){return this.current===`fists`?e.set(0,1.3,0):this.guns[this.current].muzzle.getWorldPosition(e)}flashAt(e){this.flash.position.copy(e),this.flashMat.rotation=Math.random()*Math.PI*2;let t=.55+Math.random()*.35;this.flash.scale.set(t,t,1),this.flashMat.opacity=1,this.flash.visible=!0,this.flashT=.055,this.light.position.set(e.x,e.y+.15,e.z),this.light.intensity=30,this.lightT=.07}tracer(e,t){let n=this.tracers.find(e=>e.t<=0);if(!n)return;let r=e.distanceTo(t);r<.2||(n.mesh.position.copy(e).lerp(t,.5),n.mesh.lookAt(t),n.mesh.scale.set(.04,.04,r),n.mesh.visible=!0,n.t=n.life,n.mat.opacity=.95)}spark(e,t,n,r=0xffe08a){let i=this.sparks.find(e=>e.t<=0);i&&(i.mesh.position.set(e,t,n),i.mesh.rotation.set(Math.random()*3,Math.random()*3,0),i.mesh.visible=!0,i.t=i.life,i.mat.color.setHex(r),i.mat.opacity=1,i.mesh.scale.setScalar(.6))}update(e,t){if(this.cooldown>0&&(this.cooldown=Math.max(0,this.cooldown-e)),this.recoilT>0&&(this.recoilT=Math.max(0,this.recoilT-e)),this.emptyCd>0&&(this.emptyCd=Math.max(0,this.emptyCd-e)),this.reloadT>0&&(this.reloadT-=e,this.reloadT<=0)){this.reloadT=0;let e=this.def();if(e.id!==`fists`){let t=e.magSize-this.mags[e.id],n=Math.min(t,this.reserves[e.id]);this.mags[e.id]+=n,this.reserves[e.id]-=n,this.audio.sfx(`reload`)}}for(let e of db)this.guns[e].root.visible=e===this.current&&!t;for(let t of this.tracers)t.t<=0||(t.t-=e,t.t<=0?(t.t=0,t.mesh.visible=!1):t.mat.opacity=t.t/t.life*.95);for(let t of this.sparks)if(!(t.t<=0)){if(t.t-=e,t.t<=0)t.t=0,t.mesh.visible=!1;else{let e=1-t.t/t.life;t.mesh.scale.setScalar(.6+e*t.scaleTo),t.mat.opacity=1-e}}this.flashT>0&&(this.flashT-=e,this.flashT<=0?this.flash.visible=!1:this.flashMat.opacity=Math.min(1,this.flashT/.03)),this.lightT>0&&(this.lightT-=e,this.light.intensity=Math.max(0,this.lightT/.07)*30)}},hb=`sheru-bhai-save-v1`;function gb(){try{let e=localStorage.getItem(hb);if(!e)return null;let t=JSON.parse(e);if(typeof t.money!=`number`||typeof t.mission!=`number`)return null;let n=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.max(n,Math.min(r,Math.floor(e))):t;return{money:Math.max(0,Math.floor(t.money)),mission:Math.max(0,Math.min(12,Math.floor(t.mission))),side:n(t.side,0,0,99),gigLevel:n(t.gigLevel,0,0,9999),gigSeed:n(t.gigSeed,0,0,0xffffffff)}}catch{return null}}function _b(e){try{localStorage.setItem(hb,JSON.stringify(e))}catch{}}var vb=[{id:`chowk`,name:`Chai Chowk`,x:Q.tapriFront.x,z:Q.tapriFront.z},{id:`duck`,name:`Duck City`,x:-170,z:-170},{id:`nividiya`,name:`Nividiya Nagar`,x:-56,z:-188},{id:`rocket`,name:`TuskX Rocket Nagar`,x:76,z:-186},{id:`giga`,name:`TuskX Gigafactory`,x:170,z:-189},{id:`mota`,name:`Mota Mahal`,x:-171,z:-60},{id:`bhot`,name:`Bhot Mota Mahal`,x:-176,z:30},{id:`sucker`,name:`Suckercuck Colony`,x:-180,z:182},{id:`sarkar`,name:`Sarkar Chowk`,x:-56,z:193},{id:`stadium`,name:`Ghop Cricket Stadium`,x:56,z:171},{id:`portN`,name:`Ghotam Port Docks`,x:170,z:-46},{id:`portS`,name:`Ghotam Port Warehouses`,x:170,z:50},{id:`portSE`,name:`Ghotam Port Terminal`,x:170,z:160},{id:`coast`,name:`Ghotam Coast`,x:183,z:-288}];function yb(e){return vb.find(t=>t.id===e)??vb[0]}function bb(e,t){return Math.hypot(e.x-t.x,e.z-t.z)}function xb(e){return Math.round(e/5)*5}var Sb=[{id:`side-chai-express`,gig:!1,emoji:`☕`,title:`Chai Express`,giver:`Papa Jack`,blurb:`Stadium ke coach ko garam chai · ⏱ 45s`,reward:120,intro:[{speaker:`Papa Jack`,text:`Beta, ek special order aaya hai — Ghop Cricket Stadium ke coach ko kadak chai chahiye, abhi ke abhi!`},{speaker:`Sheru Bhai`,text:`Chai Express chalu! 45 second mein stadium. Coach ko garam chai, Sheru Bhai ka promise.`}],steps:[{kind:`reach`,x:Q.tapriFront.x,z:Q.tapriFront.z,r:3.4,needFoot:!0,label:`Tapri se chai uthao`,prompt:`Chai uthao`,pickup:`Chai haath mein! Stadium bhaago — ⏱ 45s!`},{kind:`reach`,x:yb(`stadium`).x,z:yb(`stadium`).z,r:9,timer:45,label:`Chai Stadium pahunchao`,prompt:`Chai coach ko do`}]},{id:`side-kaali-peeli`,gig:!1,emoji:`🛺`,title:`Kaali-Peeli Duty`,giver:`Auto Chacha`,blurb:`Sarkar Chowk se Mota Mahal ki sawaari · ⏱ 46s`,reward:160,intro:[{speaker:`Auto Chacha`,text:`Beta, meri kaali-peeli thodi der ke liye sambhal le. Sawaari Sarkar Chowk pe khadi hai.`},{speaker:`Auto Chacha`,text:`Mota Mahal chhod aana — 46 second mein! Meter chalu hai, bhagwan bharose mat chhodna.`}],steps:[{kind:`reach`,x:yb(`sarkar`).x,z:yb(`sarkar`).z,r:9,needVehicle:!0,label:`Sarkar Chowk se sawaari uthao`,prompt:`Sawaari baithao`,pickup:`Sawaari baith gayi! Mota Mahal bhaago — ⏱ 46s!`},{kind:`reach`,x:yb(`mota`).x,z:yb(`mota`).z,r:9,needVehicle:!0,timer:46,label:`Sawaari Mota Mahal pahunchao`,prompt:`Sawaari utaaro`}]},{id:`side-robo-taxi`,gig:!1,emoji:`🚀`,title:`Robo-Taxi Test Drive`,giver:`Elon Rusk`,blurb:`Rocket Nagar → Gigafactory → Ghotam Port · ⏱ 45s`,reward:200,intro:[{speaker:`Elon Rusk`,text:`Sheru! TuskX Robo-taxi ka test drive karo — Rocket Nagar se Gigafactory ho ke Ghotam Port!`},{speaker:`Elon Rusk`,text:`Start gate cross karte hi 45 second ka timer. Mars pe bhi itni tight deadline nahi hoti.`}],steps:[{kind:`race`,pts:[yb(`rocket`),yb(`giga`),yb(`portN`)],r:11,time:45,label:`Robo-taxi test drive`}]},{id:`side-duck-audit`,gig:!1,emoji:`🦆`,title:`Duck City Collection`,giver:`Doanld Duck`,blurb:`Duck City ke 3 goons ko giro`,reward:240,intro:[{speaker:`Doanld Duck`,text:`Sheru! Mera Duck City tower goons ne gher liya hai. You're hired! ...matlab, tum hi kaam karoge.`},{speaker:`Doanld Duck`,text:`Teen goons — bas teen. Fired karo sabko!`}],steps:[{kind:`reach`,x:yb(`duck`).x,z:yb(`duck`).z,r:10,label:`Duck City pahuncho`,prompt:`Duck City pahuncho`},{kind:`kill`,x:yb(`duck`).x,z:yb(`duck`).z,count:3,spread:7,label:`Duck City ke goons ko giro`}]},{id:`side-port-heist`,gig:!1,emoji:`⚓`,title:`Ghotam Port Heist`,giver:`Ghotam Adani`,blurb:`Warehouse ka crate → Suckercuck Colony · ⏱ 60s`,reward:280,intro:[{speaker:`Ghotam Adani`,text:`Sheru Bhai! Ek crate Ghotam Port ke warehouse se Suckercuck Colony jaana hai.`},{speaker:`Ghotam Adani`,text:`Crate uthate hi 60 second. Late hue toh demurrage charge lagega!`}],steps:[{kind:`reach`,x:yb(`portS`).x,z:yb(`portS`).z,r:9,label:`Ghotam Port warehouse pahuncho`,prompt:`Warehouse pahuncho`},{kind:`reach`,x:yb(`portS`).x,z:yb(`portS`).z,r:6,label:`Warehouse se crate uthao`,prompt:`Crate uthao`,pickup:`Crate utha liya! Suckercuck Colony — ⏱ 60s!`},{kind:`reach`,x:yb(`sucker`).x,z:yb(`sucker`).z,r:9,needVehicle:!0,timer:60,label:`Crate Suckercuck Colony pahunchao`,prompt:`Crate drop karo`}]},{id:`side-zoo-escape`,gig:!1,emoji:`🦁`,title:`Vantara Zoo Escape`,giver:`Bhot Mota Bhai`,blurb:`Vantara Vatika ke 4 goons ko bhagao`,reward:300,intro:[{speaker:`Bhot Mota Bhai`,text:`Sheru beta! Vantara Vatika ke gate se chaar goons andar ghus gaye — sher, hathi, sab dare hue hain!`},{speaker:`Sheru Bhai`,text:`Sheru Bhai hi asli sher hai. Main dekhta hoon.`}],steps:[{kind:`reach`,x:yb(`bhot`).x,z:yb(`bhot`).z,r:10,label:`Bhot Mota Mahal pahuncho`,prompt:`Vantara Vatika pahuncho`},{kind:`kill`,x:yb(`bhot`).x,z:yb(`bhot`).z,count:4,spread:8,label:`Vantara ke goons ko giro`}]},{id:`side-ring-road-rush`,gig:!1,emoji:`📻`,title:`Ring Road Rush`,giver:`Ghop FM 91.1`,blurb:`Ring Road ka 4-gate sprint · ⏱ 60s`,reward:320,intro:[{speaker:`Ghop FM 91.1`,text:`91.1 FM pe aap sun rahe hain Ghop FM! Aaj ka challenge: Ring Road Rush!`},{speaker:`Ghop FM 91.1`,text:`West Ring start gate se North Ring tak 4 gates, 60 second mein. Listeners wait kar rahe hain!`}],steps:[{kind:`race`,pts:[{x:-80,z:112},{x:60,z:112},{x:112,z:40},{x:112,z:-90},{x:0,z:-112}],r:11,time:60,label:`Ring Road Rush`}]},{id:`side-nividiya-drop`,gig:!1,emoji:`🧠`,title:`Nividiya Data Drop`,giver:`Jensen Bhau`,blurb:`GPU crate Nividiya → Gigafactory · ⏱ 55s`,reward:360,intro:[{speaker:`Jensen Bhau`,text:`Sheru. Jensen Bhau bol raha hoon. Ek GPU crate TuskX Gigafactory bhejna hai — AI ko train karna hai.`},{speaker:`Jensen Bhau`,text:`55 second. Intelligence ka koi shortcut nahi hota. Par deadline hoti hai.`}],steps:[{kind:`reach`,x:yb(`nividiya`).x,z:yb(`nividiya`).z,r:9,label:`Nividiya Nagar se GPU crate uthao`,prompt:`GPU crate uthao`,pickup:`GPU crate utha liya! Gigafactory — ⏱ 55s!`},{kind:`reach`,x:yb(`giga`).x,z:yb(`giga`).z,r:9,needVehicle:!0,timer:55,label:`GPU crate Gigafactory pahunchao`,prompt:`GPU crate do`}]},{id:`side-cable-gully`,gig:!1,emoji:`👍`,title:`Cable Gully Showdown`,giver:`Mark Suckercuck`,blurb:`Suckercuck Colony ke 4 goons — timeline saaf karo`,reward:400,intro:[{speaker:`Mark Suckercuck`,text:`Sheru! Suckercuck Colony ke cable gully mein goons ne mera 'Meta Mohalla' project rok diya hai.`},{speaker:`Mark Suckercuck`,text:`Chaar goons. Unfriend karo sabko!`}],steps:[{kind:`reach`,x:yb(`sucker`).x,z:yb(`sucker`).z,r:10,label:`Suckercuck Colony pahuncho`,prompt:`Suckercuck Colony pahuncho`},{kind:`kill`,x:yb(`sucker`).x,z:yb(`sucker`).z,count:4,spread:8,label:`Cable gully ke goons ko giro`}]},{id:`side-sarkar-rally`,gig:!1,emoji:`🏛️`,title:`Sarkar Rally`,giver:`Yogi Zi`,blurb:`Sarkar Chowk → West Ring → South Ring → Chowk · ⏱ 80s`,reward:450,intro:[{speaker:`Yogi Zi`,text:`Sheru Bhai! Vikas ki rally nikal rahi hai — Sarkar Chowk se poore shehar ka chakkar!`},{speaker:`Yogi Zi`,text:`Start gate se 80 second mein Chowk wapas. Vikas rukna nahi chahiye!`}],steps:[{kind:`race`,pts:[yb(`sarkar`),{x:-112,z:112},{x:-112,z:-112},{x:0,z:-112},{x:0,z:-30}],r:11,time:80,label:`Sarkar Rally`}]},{id:`side-beach-courier`,gig:!1,emoji:`🏖️`,title:`Ghotam Coast Courier`,giver:`Papa Jack`,blurb:`Beach shack tak lamba parcel run · ⏱ 70s`,reward:500,intro:[{speaker:`Papa Jack`,text:`Beta, Ghotam Coast ke beach shack pe parcel jaana hai. Wahan ka nariyal paani mashhoor hai!`},{speaker:`Papa Jack`,text:`Gaadi pakdo — 70 second mein pahunch jao. Lamba rasta hai, dhyan se.`}],steps:[{kind:`reach`,x:Q.tapriFront.x,z:Q.tapriFront.z,r:3.4,needFoot:!0,label:`Tapri se parcel uthao`,prompt:`Parcel uthao`,pickup:`Parcel utha liya! Ghotam Coast — ⏱ 70s!`},{kind:`reach`,x:yb(`coast`).x,z:yb(`coast`).z,r:10,needVehicle:!0,timer:70,label:`Parcel Ghotam Coast pahunchao`,prompt:`Parcel beach shack pe do`}]},{id:`side-sixer-sprint`,gig:!1,emoji:`🏏`,title:`Sixer Sprint`,giver:`Ghop Cricket Stadium`,blurb:`Stadium → Ring Road → Chai Chowk · ⏱ 42s`,reward:340,intro:[{speaker:`Radio`,text:`...Stadium ka match khatam! Ab Sheru Bhai ka Sixer Sprint — Stadium se Chai Chowk tak 3 gates!`},{speaker:`Radio`,text:`Start gate cross karte hi 42 second. Ghop Ghop City dekhega kaun sabse tez!`}],steps:[{kind:`race`,pts:[yb(`stadium`),{x:0,z:112},{x:0,z:40},{x:Q.tapriFront.x,z:Q.tapriFront.z}],r:11,time:42,label:`Sixer Sprint`}]}];function Cb(e,t){let n=Math.max(0,Math.floor(t)),r=d0((e^Math.imul(n+1,0x9e3779b1))>>>0||1),i=()=>vb[Math.floor(r()*vb.length)%vb.length],a=(e,t,n)=>{let r=i();for(let a=0;a<14&&(r.id===e.id||bb(r,e)<t||n?.some(e=>e.id===r.id));a++)r=i();return r},o=r(),s=`gig-${e}-${n}`;if(n>=2&&o<.13){let e=i(),t=a(e,90,[e]),r=a(t,90,[e,t]),o=bb(e,t),c=bb(t,r),l=Math.max(26,Math.min(60,Math.round(15+o/8))),u=Math.max(26,Math.min(60,Math.round(15+c/8)));return{id:s,gig:!0,emoji:`🚚`,title:`Ghop Multi-Drop`,giver:`Ghop Courier Co.`,blurb:`${e.name} → ${t.name} → ${r.name}`,reward:xb(90+(o+c)*.7+n*18),intro:[{speaker:`Ghop Courier Co.`,text:`Teen-stop route: ${e.name} se parcel uthao, ${t.name} pe drop 1, phir ${r.name} pe final delivery.`},{speaker:`Ghop Courier Co.`,text:`Dono legs pe timer — ${l}s aur ${u}s. Gaadi pakdo, der mat karo!`}],steps:[{kind:`reach`,x:e.x,z:e.z,r:8,needFoot:!0,label:`${e.name} se parcel uthao`,prompt:`Parcel uthao`,pickup:`Parcel utha liya! ${t.name} — ⏱ ${l}s!`},{kind:`reach`,x:t.x,z:t.z,r:9,needVehicle:!0,timer:l,label:`Drop 1/2 — ${t.name} pahunchao`,prompt:`Parcel drop karo`,pickup:`Drop 1 done! Ab ${r.name} — ⏱ ${u}s!`},{kind:`reach`,x:r.x,z:r.z,r:9,needVehicle:!0,timer:u,label:`Drop 2/2 — ${r.name} pahunchao`,prompt:`Final delivery do`}]}}if(o<.36){let e=i(),t=a(e,100),r=bb(e,t),o=Math.max(28,Math.min(75,Math.round(18+r/8.5)));return{id:s,gig:!0,emoji:`📦`,title:`Ghop Express Delivery`,giver:`Ghop Courier Co.`,blurb:`${e.name} → ${t.name} · ⏱ ${o}s`,reward:xb(70+r*.75+n*18),intro:[{speaker:`Ghop Courier Co.`,text:`Parcel ready hai — ${e.name}. ${t.name} pahunchao ${o} second mein!`},{speaker:`Sheru Bhai`,text:`Ghop Ghop Express! Agle stop pe hi rukega.`}],steps:[{kind:`reach`,x:e.x,z:e.z,r:8,label:`${e.name} se parcel uthao`,prompt:`Parcel uthao`,pickup:`Parcel utha liya! ${t.name} — ⏱ ${o}s!`},{kind:`reach`,x:t.x,z:t.z,r:9,needVehicle:!0,timer:o,label:`${t.name} pe parcel do`,prompt:`Parcel do`}]}}if(o<.6){let e=i(),t=Math.min(4,2+Math.floor(n/2)+ +(r()<.35));return{id:s,gig:!0,emoji:`🎯`,title:`Ghop Bounty`,giver:`Ghop Gig Board`,blurb:`${e.name} ke ${t} goons ka khatma`,reward:xb(90+t*45+n*16),intro:[{speaker:`Ghop Gig Board`,text:`${e.name} pe ${t} goons ne dhandha bigaad diya hai. Ghop Ghop Dollars inke sar pe hain!`},{speaker:`Ghop Gig Board`,text:`Turban Slap (F) ya goli — jaise chaho giro, bas sabko giro.`}],steps:[{kind:`reach`,x:e.x,z:e.z,r:10,label:`${e.name} pahuncho — goons ka pata lagao`,prompt:`Goons ko dhoondo`},{kind:`kill`,x:e.x,z:e.z,count:t,spread:8,label:`${e.name} ke goons ko giro`}]}}if(o<.85){let e=[i()];for(;e.length<4;)e.push(a(e[e.length-1],70,e));let t=0;for(let n=1;n<e.length;n++)t+=bb(e[n-1],e[n]);let r=Math.max(28,Math.min(95,Math.round(t/8.5+8)));return{id:s,gig:!0,emoji:`🏁`,title:`Ghop Street Race`,giver:`Ghop Race Club`,blurb:`${e[0].name} → ${e[3].name} · ${e.length} gates · ⏱ ${r}s`,reward:xb(120+t*.3+n*20),intro:[{speaker:`Ghop Race Club`,text:`Street race! Start gate: ${e[0].name}. Phir ${e.slice(1).map(e=>e.name).join(` → `)}.`},{speaker:`Ghop Race Club`,text:`Start gate cross karte hi ${r} second ka timer. Turbo lagao!`}],steps:[{kind:`race`,pts:e.map(e=>({x:e.x,z:e.z})),r:11,time:r,label:`Ghop Street Race`}]}}let c=i(),l=a(c,80,[c]),u=bb(c,l),d=Math.max(40,Math.min(95,Math.round(24+u/6)));return{id:s,gig:!0,emoji:`📸`,title:`Ghop Photo Freelance`,giver:`Ghop Times`,blurb:`${c.name} aur ${l.name} ki photo · ⏱ ${d}s`,reward:xb(60+u*.6+n*14),intro:[{speaker:`Ghop Times`,text:`Freelance photographer chahiye! ${c.name} aur ${l.name} pe check-in karo — gaadi se utar ke photo lo.`},{speaker:`Ghop Times`,text:`Pehla check-in karte hi ${d} second ka timer. Jaldi karo, front page deadline hai!`}],steps:[{kind:`reach`,x:c.x,z:c.z,r:7,needFoot:!0,label:`${c.name} pe photo lo`,prompt:`📸 Photo lo`,pickup:`📸 Photo 1 done! Ab ${l.name} — ⏱ ${d}s!`},{kind:`reach`,x:l.x,z:l.z,r:7,needFoot:!0,timer:d,label:`${l.name} pe photo lo`,prompt:`📸 Photo lo`}]}}var wb=0xffc93c,Tb=4168672,Eb=5756554,e8=0xff4a3d,t8=0xff3b2f,n8=5231045,r8=0xc084fc,i8=6600191,a8=1.15,o8=1.72,s8=.62,c8=.36,l8=2.15,u8=1.05,d8=1.55,f8=.52,p8=.3,m8=25,h8=15,g8=15,_8=.3,v8=20;function y8(e){return Math.max(v8,Math.round((g8+e*_8)/5)*5)}var b8=.55;function x8(e,t){return Math.abs(e)<=216&&Math.abs(t)<=216?function(e,t){return ty(e,t)?.name??`GHOP RING ROAD`}(e,t):l4(e,t)}function S8(){if(!document.fullscreenElement)try{let e=document.documentElement.requestFullscreen?.();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function C8(){if(document.fullscreenElement)try{let e=document.exitFullscreen?.();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}function w8(){document.fullscreenElement?C8():S8()}var T8=class{constructor(e){H(this,`renderer`,void 0),H(this,`scene`,new sa),H(this,`camera`,void 0),H(this,`input`,void 0),H(this,`audio`,new a0),H(this,`city`,void 0),H(this,`player`,void 0),H(this,`outskirts`,void 0),H(this,`markers`,void 0),H(this,`sideMarkers`,void 0),H(this,`goons`,[]),H(this,`streetGoons`,[]),H(this,`streetRespawn`,[]),H(this,`questGoons`,[]),H(this,`sideGoons`,[]),H(this,`weapons`,void 0),H(this,`hud`,void 0),H(this,`state`,`menu`),H(this,`time`,0),H(this,`last`,performance.now()),H(this,`raf`,0),H(this,`mapOpen`,!1),H(this,`taxiOpen`,!1),H(this,`gigsOpen`,!1),H(this,`tmpMuzzle`,new R),H(this,`tmpEnd`,new R),H(this,`tmpOrigin`,new R),H(this,`tmpDir`,new R),H(this,`tmpSpread`,new R),H(this,`tmpVec`,new R),H(this,`aimLock`,null),H(this,`aimLockPrev`,null),H(this,`firePoseT`,0),H(this,`fsLockArmed`,!1),H(this,`activePrev`,!1),H(this,`cursorHidden`,!1),H(this,`money`,0),H(this,`completed`,0),H(this,`sun`,void 0),H(this,`saved`,null),H(this,`mIdx`,0),H(this,`mStage`,0),H(this,`md`,{}),H(this,`racePts`,[]),H(this,`curPrompt`,null),H(this,`promptDist`,0),H(this,`sideDone`,0),H(this,`gigLevel`,0),H(this,`gigSeed`,101),H(this,`gigOffer`,void 0),H(this,`sideQuest`,null),H(this,`sideObjCur`,``),H(this,`swingOn`,!1),H(this,`invulnT`,0),H(this,`hpLagT`,0),this.input=new E1(e);let t=this.input.touchMode;this.renderer=new C1({canvas:e,antialias:!t,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),t||(this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1),this.scene.fog=new oa(0xf3b378,t?55:85,t?250:420),this.camera=new yd(58,window.innerWidth/window.innerHeight,.1,900);let n=new sd(0xffd7a8,8018506,1.05);this.scene.add(n);let r=new wd(0xffc07a,2.3);if(r.position.set(-60,45,20),this.sun=r,!t){r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let e=r.shadow.camera;e.left=-60,e.right=60,e.top=60,e.bottom=-60,e.near=10,e.far=260,r.shadow.bias=-6e-4,r.shadow.normalBias=.02}this.scene.add(r),this.scene.add(r.target),this.city=S2(this.scene),this.hud=new cb(t,this.city.colliders),this.markers=new b6(this.scene),this.sideMarkers=new b6(this.scene,6),this.player=new y6(this.scene,this.camera,this.input,this.audio,this.city.colliders),this.weapons=new mb(this.scene,this.audio,this.player.rig.armL),this.outskirts=new u6(this.scene,this.city.colliders,this.player,{low:t}),this.hud.mapCards=this.outskirts.cards,this.goons=Q.goons.map(e=>new x6(this.scene,e.x,e.z,Math.atan2(Q.spawn.x-e.x,Q.spawn.z-e.z),this.city.colliders)),this.streetGoons=Q.streetGoons.map(e=>new x6(this.scene,e.x,e.z,Math.atan2(-e.x,-e.z),this.city.colliders)),this.streetRespawn=this.streetGoons.map(()=>-1),this.questGoons=[0,1,2,3].map(()=>new x6(this.scene,0,0,0,this.city.colliders)),this.sideGoons=[0,1,2,3].map(()=>new x6(this.scene,0,0,0,this.city.colliders)),this.gigOffer=Cb(this.gigSeed,this.gigLevel),this.hud.onSlotClick=e=>this.selectWeapon(lb[e]),this.hud.onMapClose=()=>this.setMapOpen(!1),this.hud.onTaxiOpen=()=>this.setTaxiOpen(!0),this.hud.onTaxiPick=e=>this.taxiTravel(e),this.hud.onTaxiClose=()=>this.setTaxiOpen(!1),this.hud.onGigsOpen=()=>{this.state===`playing`&&this.setGigsOpen(!this.gigsOpen)},this.hud.onGigsClose=()=>this.setGigsOpen(!1),this.hud.onGigsStart=e=>this.startSideQuest(e),this.hud.onGigsReroll=()=>this.rerollGig(),this.hud.onGigsAbandon=()=>this.abandonSideQuest(),this.hud.onCelebrateVideoFail=()=>this.audio.playJingle(),window.addEventListener(`keydown`,e=>{e.code===`Escape`&&(this.mapOpen?this.setMapOpen(!1):this.taxiOpen?this.setTaxiOpen(!1):this.gigsOpen&&this.setGigsOpen(!1))}),this.input.onAnyGesture=()=>this.audio.ensure();let i=document.getElementById(`btn-start`),a=document.getElementById(`btn-continue`);this.saved=gb(),this.saved&&(a.classList.remove(`ui-hidden`),a.textContent=`${this.saved.mission>=12?`CONTINUE · FREE ROAM`:`CONTINUE · MISSION ${this.saved.mission+1}`} · Ĝ$${this.saved.money}`),i.addEventListener(`click`,()=>{this.audio.ensure(),this.audio.sfx(`click`),S8(),this.startNewGame()}),a.addEventListener(`click`,()=>{this.audio.ensure(),this.audio.sfx(`click`),S8(),this.startContinue()}),document.addEventListener(`fullscreenchange`,()=>{let e=!!document.fullscreenElement;document.body.classList.toggle(`fs`,e),e&&(this.fsLockArmed=!0)}),document.addEventListener(`pointerlockerror`,()=>{this.fsLockArmed=!1}),document.getElementById(`fs-btn`)?.addEventListener(`click`,()=>{this.audio.sfx(`click`),w8()}),document.getElementById(`btn-fs`)?.addEventListener(`click`,()=>{this.audio.ensure(),this.audio.sfx(`click`),w8()}),window.addEventListener(`resize`,()=>this.onResize()),this.last=performance.now(),this.renderer.render(this.scene,this.camera),document.getElementById(`loading`)?.classList.add(`ui-hidden`),window.__game=this,this.raf=requestAnimationFrame(e=>this.frame(e))}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}frame(e){this.raf=requestAnimationFrame(e=>this.frame(e));let t=Math.min(.05,Math.max(.001,(e-this.last)/1e3));this.last=e,this.time+=t,this.input.consume(`map`)&&this.state===`playing`&&!this.taxiOpen&&this.toggleMap(),this.input.consume(`gigs`)&&this.state===`playing`&&!this.mapOpen&&(this.gigsOpen?this.setGigsOpen(!1):this.setGigsOpen(!0)),this.input.consume(`taxi`)&&this.state===`playing`&&!this.mapOpen&&(this.taxiOpen?this.setTaxiOpen(!1):this.setTaxiOpen(!0)),this.taxiOpen&&!this.isInAuto()&&this.setTaxiOpen(!1);let n=this.state===`playing`&&!this.mapOpen&&!this.taxiOpen&&!this.gigsOpen,r=this.player;this.input.setLockAllowed(n),this.hud.setLockHint(n&&!this.input.locked&&!this.input.touchMode);let i=!!document.fullscreenElement;i&&n&&!this.activePrev&&(this.fsLockArmed=!0),this.fsLockArmed&&n&&!this.hud.dlgOpen&&!this.input.touchMode&&(this.input.locked||this.input.requestLock(),this.fsLockArmed=!1),this.activePrev=n;let a=i&&n&&!this.hud.dlgOpen&&!this.input.touchMode;a!==this.cursorHidden&&(this.cursorHidden=a,document.body.classList.toggle(`nocursor`,a)),this.city.update(t,this.time,r.x,r.z),this.outskirts.update(t,this.time,r.x,r.z),this.markers.update(t,this.time),this.sideMarkers.update(t,this.time),this.sun.position.set(r.x-60,45,r.z+20),this.sun.target.position.set(r.x,0,r.z),this.sun.target.updateMatrixWorld(),this.firePoseT>0&&(this.firePoseT-=t),r.aiming=this.weapons.isGun&&n&&!r.inVehicle&&(this.input.aimHeld||this.firePoseT>0),r.recoilT=this.weapons.recoilT,r.reloadT=this.weapons.reloadT,r.reloadDur=this.weapons.reloadDur;let o=r.update(t,this.time,n);this.weapons.update(t,r.inVehicle);let s=r.inVehicle&&!!r.riding&&r.riding.def.kind===`heli`,c=r.envSpeed*(r.inVehicle?.55:.4)+(s?Math.min(.55,r.y/46*.6):0);this.audio.updateWind(this.time,c),this.audio.updateTraffic([this.city.traffic,this.outskirts.traffic],r.x,r.z,r.camYaw),this.invulnT>0&&(this.invulnT-=t);for(let e of this.allGoons())e.update(t,this.time,r.x,r.z,n)&&n&&this.invulnT<=0&&(r.takeDamage(8),this.audio.sfx(`hurt`),this.hud.flashDamage());if(n&&(this.updateStreetGoons(t),this.gameplay(t,o)),this.updateAimUi(n),this.state!==`menu`){this.hud.setDistrict(x8(r.x,r.z)),this.hud.setHp(r.hp,r.maxHp);let e=this.mapData();this.hud.drawMinimap(e),this.mapOpen&&this.hud.drawFullMap(e);let t=this.weapons.def(),n=this.weapons.ammo();this.hud.setWeaponView({name:t.name,mag:n.mag,reserve:n.reserve,slot:lb.indexOf(t.id),melee:t.id===`fists`,reloading:this.weapons.reloadT>0,reloadPct:this.weapons.reloadT>0?1-this.weapons.reloadT/Math.max(.01,this.weapons.reloadDur):0})}document.body.classList.toggle(`riding`,this.state!==`menu`&&r.inVehicle),document.body.classList.toggle(`taxi`,this.state!==`menu`&&this.isInAuto()),document.body.classList.toggle(`heli`,this.state!==`menu`&&!!r.riding&&r.riding.def.kind===`heli`),this.input.endFrame(),this.renderer.render(this.scene,this.camera)}allGoons(){return this.goons.concat(this.streetGoons,this.questGoons,this.sideGoons)}mapData(){let e=this.player,t=this.city.bulldozer.root;return{px:e.x,pz:e.z,yaw:e.yaw,vehicles:e.vehicles.map(t=>({x:t.x,z:t.z,ridden:e.riding===t,kind:t.def.kind})),markers:this.markers.list.concat(this.sideMarkers.list),goons:this.allGoons().filter(e=>e.state!==`ko`&&e.rig.root.visible).map(e=>({x:e.x,z:e.z,active:e.state===`chase`})),bulldozer:{x:t.position.x,z:t.position.z,visible:t.visible}}}toggleMap(){this.setMapOpen(!this.mapOpen)}setMapOpen(e){this.state!==`playing`&&(e=!1),e&&(this.taxiOpen&&this.setTaxiOpen(!1),this.gigsOpen&&this.setGigsOpen(!1)),this.mapOpen!==e&&(this.mapOpen=e,this.hud.showFullMap(e),this.audio.sfx(`click`),e&&this.hud.drawFullMap(this.mapData()))}isInAuto(){let e=this.player.riding;return this.state===`playing`&&this.player.inVehicle&&!!e&&e.def.id===`auto`}setTaxiOpen(e){e&&(this.gigsOpen&&this.setGigsOpen(!1),this.mapOpen&&this.setMapOpen(!1)),(!this.isInAuto()||this.mapOpen)&&(e=!1),this.taxiOpen!==e&&(this.taxiOpen=e,this.hud.showTaxi(e),this.audio.sfx(`click`),e&&this.hud.renderTaxi(this.taxiDestinations(),this.money))}taxiDestinations(){let e=this.player,t=ty(e.x,e.z)?.id??``;return Ev.map(n=>{let r=y8(Math.hypot(n.anchor[0]-e.x,n.anchor[1]-e.z));return{id:n.id,name:n.name,sub:n.sub,emoji:n.emoji,ring:n.ring,fare:r,affordable:this.money>=r,here:n.id===t}})}findClearSpot(e,t,n){let r=Tv.bound-3,i=Math.min(r,Tv.waterX-3.5),a=(e,t)=>Math.abs(e)<=r&&e<=i&&Math.abs(t)<=r&&!this.city.colliders.some(r=>e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n);if(a(e,t))return{x:e,z:t};for(let n=1;n<=46;n+=.9)for(let r=0;r<24;r++){let i=r/24*Math.PI*2+n%2*.13,o=e+Math.cos(i)*n,s=t+Math.sin(i)*n;if(a(o,s))return{x:o,z:s}}return null}taxiTravel(e){if(!this.taxiOpen||!this.isInAuto())return;let t=this.player,n=t.riding,r=Ev.find(t=>t.id===e);if(!r||!n)return;let i=y8(Math.hypot(r.anchor[0]-t.x,r.anchor[1]-t.z));if(this.money<i){this.audio.sfx(`hurt`),this.hud.toast(`Ĝ$ ${i} chahiye — abhi sirf Ĝ$ ${this.money} hai. Pehle kamao! 🛺`,2.4);return}let a=this.findClearSpot(r.anchor[0],r.anchor[1],1.7)??{x:Q.spawn.x,z:Q.spawn.z},o=Math.atan2(-a.x,-a.z);this.money-=i,this.hud.setMoney(this.money,!0),this.taxiOpen=!1,this.hud.showTaxi(!1),t.placeVehicle(n,a.x,a.z,o),this.save(),this.audio.sfx(`jump`),this.hud.toast(`🛺 Ghop Auto Taxi — ${r.name} pahunch gaye! −Ĝ$${i}`,2.4)}setGigsOpen(e){this.state!==`playing`&&(e=!1),e&&(this.mapOpen&&this.setMapOpen(!1),this.taxiOpen&&this.setTaxiOpen(!1)),this.gigsOpen!==e&&(this.gigsOpen=e,this.hud.showGigs(e),this.audio.sfx(`click`),e&&this.hud.renderGigs(this.gigsView()))}rowOf(e,t){return{kind:t,emoji:e.emoji,title:e.title,giver:e.giver,blurb:e.blurb,reward:e.reward}}gigsView(){let e=this.sideQuest;return{money:this.money,sideDone:this.sideDone,sideTotal:Sb.length,side:this.sideDone<Sb.length?this.rowOf(Sb[this.sideDone],`side`):null,gig:this.rowOf(this.gigOffer,`gig`),gigLevel:this.gigLevel,active:e?{title:e.def.title,obj:this.sideObjCur||e.def.steps[e.step].label,gig:e.def.gig}:null}}refreshGigOffer(){this.gigOffer=Cb(this.gigSeed,this.gigLevel),this.gigsOpen&&this.hud.renderGigs(this.gigsView())}rerollGig(){this.sideQuest||(this.gigSeed=Math.imul(this.gigSeed,1664525)+0x3c6ef35f>>>0,this.refreshGigOffer(),this.hud.renderGigs(this.gigsView()),this.audio.sfx(`click`),this.save())}startSideQuest(e){if(this.state!==`playing`||this.sideQuest)return;let t=e===`side`?Sb[this.sideDone]:this.gigOffer;t&&(this.setGigsOpen(!1),this.audio.sfx(`click`),this.openDialogue(t.intro,()=>{this.sideQuest={def:t,step:0,kills:0,timer:0,countdown:!1,cp:0,rx:0,rz:0,rpts:[],goonsOn:!1},this.sideEnterStep(),this.audio.sfx(`pickup`),this.hud.toast(`${t.emoji} ${t.title} shuru! Side objective mission bar mein dekho.`,2.6)}))}abandonSideQuest(){this.sideQuest&&(this.sideQuest=null,this.sideMarkers.set([]),this.sideGoons.forEach(e=>e.deactivate()),this.hud.setSideQuest(null,``),this.audio.sfx(`click`),this.hud.toast(`🏳️ Side mission chhod diya — G dabao kabhi bhi wapas lene ke liye`,2.2),this.gigsOpen&&this.hud.renderGigs(this.gigsView()))}sideEnterStep(){let e=this.sideQuest;if(!e)return;let t=e.def.steps[e.step];if(e.kills=0,e.goonsOn=!1,this.sideGoons.forEach(e=>e.deactivate()),t.kind===`reach`){let n=this.clearNear(t.x,t.z,1.5);e.rx=n.x,e.rz=n.z,e.timer=t.timer??0,e.countdown=!!t.timer}else if(t.kind===`kill`){let n=this.clearNear(t.x,t.z,1.5);e.rx=n.x,e.rz=n.z,this.spawnSideGoons(this.ringSpots(n.x,n.z,t.count,t.spread??7)),e.goonsOn=!0,this.audio.sfx(`hit`),this.hud.toast(`${t.count} goons aa gaye! Goli: LMB / FIRE · Slap: F`,2.4)}else e.rpts=t.pts.map(e=>this.clearNear(e.x,e.z,1.5)),e.cp=0,e.timer=t.time,e.countdown=!1}sideReachDone(){let e=this.sideQuest;if(!e)return;let t=e.def.steps[e.step];t.kind===`reach`&&(e.step>=e.def.steps.length-1?this.completeSideQuest():(t.pickup&&this.hud.toast(t.pickup,2.4),this.audio.sfx(`pickup`),e.step+=1,this.sideEnterStep()))}completeSideQuest(){let e=this.sideQuest;if(!e)return;this.sideQuest=null,this.sideMarkers.set([]),this.sideGoons.forEach(e=>e.deactivate()),this.hud.setSideQuest(null,``);let t=e.def;t.gig?(this.money+=t.reward,this.gigLevel+=1,this.gigSeed=Math.imul(this.gigSeed,1664525)+0x3c6ef35f>>>0,this.hud.setMoney(this.money,!0),this.refreshGigOffer(),this.audio.sfx(`deliver`),this.audio.playJingle(),this.hud.toast(`✅ Gig complete! +Ĝ$${t.reward} · Naya gig ready — G dabao`,3),this.save()):(this.sideDone=Math.min(Sb.length,this.sideDone+1),this.audio.sfx(`deliver`),this.passSideMission(t))}passSideMission(e){this.setMapOpen(!1),this.taxiOpen&&this.setTaxiOpen(!1),this.gigsOpen&&this.setGigsOpen(!1),this.money+=e.reward,this.state=`celebrate`,this.curPrompt=null,this.hud.setPrompt(null),this.hud.setMoney(this.money,!0),this.save(),this.hud.showCelebrate(e.reward,e.giver,()=>{this.state=`playing`,this.hud.toast(`🎯 Side mission complete! ${this.sideDone}/${Sb.length} — G dabao agla dekho`,2.8)})}updateSideQuest(e){let t=this.sideQuest;if(!t){this.hud.setSideQuest(null,``),this.sideMarkers.set([]);return}let n=this.player,r=t.def.steps[t.step],i=t.def.gig?r8:n8,a=[],o=r.label;if(r.kind===`reach`)t.countdown&&r.timer&&(t.timer-=e,t.timer<=0&&(t.timer=r.timer,this.hud.toast(`⏱ Time out! Naya ${r.timer}s ka chance — jaldi bhaag!`,2.4),this.audio.sfx(`hurt`)),o=`${r.label} — ⏱ ${Math.ceil(t.timer)}s`),r.needVehicle&&!n.inVehicle?o+=` — gaadi se`:r.needFoot&&n.inVehicle&&(o+=` — gaadi se utro`),a.push({x:t.rx,z:t.rz,color:i}),Math.hypot(n.x-t.rx,n.z-t.rz)<r.r&&(!r.needVehicle||n.inVehicle)&&(!r.needFoot||!n.inVehicle)&&this.consider(t.rx,t.rz,r.r,r.prompt??`Yahan pahuncho`,()=>this.sideReachDone());else if(r.kind===`kill`){o=`${r.label} (${t.kills}/${r.count})`;for(let e of this.sideGoons)e.state===`chase`&&a.push({x:e.x,z:e.z,color:e8});if(t.kills>=r.count){if(t.step>=t.def.steps.length-1){this.sideObjCur=o,this.completeSideQuest();return}this.sideGoons.forEach(e=>e.deactivate()),this.audio.sfx(`pickup`),t.step+=1,this.sideEnterStep()}}else{let s=t.rpts.length;if(t.cp===0)o=`Start gate pahuncho — ${r.label}`,a.push({x:t.rpts[0].x,z:t.rpts[0].z,color:i}),Math.hypot(n.x-t.rpts[0].x,n.z-t.rpts[0].z)<r.r&&(t.cp=1,t.timer=r.time,t.countdown=!0,this.audio.sfx(`jump`),this.hud.toast(`⏱ ${r.time} second — GO GO GO!`,2.2));else{t.timer-=e,t.timer<=0&&(t.timer=r.time,t.cp=1,this.hud.toast(`⏱ Time out! Checkpoint 1 se restart!`,2.4),this.audio.sfx(`hurt`)),o=`${r.label} — checkpoint ${t.cp}/${s-1} — ⏱ ${Math.ceil(t.timer)}s`;for(let e=t.cp;e<Math.min(s,t.cp+3);e++)a.push({x:t.rpts[e].x,z:t.rpts[e].z,color:e===t.cp?i:i8});let c=t.rpts[t.cp];if(Math.hypot(n.x-c.x,n.z-c.z)<r.r){if(this.audio.sfx(`pickup`),t.cp+=1,t.cp>=s){this.sideObjCur=o,this.completeSideQuest();return}this.hud.toast(`Checkpoint ${t.cp}/${s-1}!`,1.3)}}}this.sideObjCur=o,this.sideMarkers.set(a),this.hud.setSideQuest(`${t.def.gig?`🎲 GIG`:`🎯 SIDE`} · ${t.def.title}`,o)}gameplay(e,t){let n=this.player;if(n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+2.2*e)),n.inVehicle){this.aimLock=null,this.aimLockPrev=null,n.lockRate=0;for(let e of[`fire`,`reload`,`swap`,`w1`,`w2`,`w3`,`w4`])this.input.consume(e)}else{this.input.consume(`reload`)&&this.weapons.startReload(),this.input.consume(`swap`)&&this.weapons.cycle(),this.input.consume(`w1`)&&this.weapons.select(`fists`),this.input.consume(`w2`)&&this.weapons.select(`pistol`),this.input.consume(`w3`)&&this.weapons.select(`smg`),this.input.consume(`w4`)&&this.weapons.select(`shotgun`);let e=this.weapons.def(),t=this.input.consume(`fire`);e.id===`fists`?(this.aimLock=null,this.aimLockPrev=null,n.lockRate=0,t&&n.startPunch()):(this.updateAimAssist(this.input.aimHeld),(e.auto&&this.input.fireHeld||t)&&this.fireWeapon())}if(this.input.consume(`punch`)&&!n.inVehicle&&n.startPunch(),t&&!this.swingOn?(this.swingOn=!0,this.resolveSwing()):t||(this.swingOn=!1),n.hp<=0&&(n.hp=n.maxHp,this.mIdx===3&&this.mStage===1&&this.goons.forEach(e=>e.activate()),n.placeAt(Q.spawn.x,Q.spawn.z,Q.spawn.yaw),this.invulnT=2.5,this.hud.toast(`Sheru Bhai phir se khade ho gaye! 💪`,2.2),this.audio.sfx(`pickup`)),this.curPrompt=null,this.promptDist=1e9,this.updateMission(e),this.updateSideQuest(e),!this.curPrompt){if(n.inVehicle&&n.riding)this.curPrompt={text:`${n.riding.def.name} se utro`,action:()=>n.dismount()};else if(!n.inVehicle){let e=n.nearestVehicle();e&&(this.curPrompt={text:`${e.def.name} chalao`,action:()=>{n.tryMount(e)&&this.hud.toast(`🏁 ${e.def.name} — ${e.def.tag}`,1.8)}})}}if(this.hud.setPrompt(this.curPrompt?this.curPrompt.text:null),this.input.consume(`interact`)){let e=this.curPrompt;e&&e.action()}}consider(e,t,n,r,i){let a=Math.hypot(this.player.x-e,this.player.z-t);a<n&&a<this.promptDist&&(this.promptDist=a,this.curPrompt={text:r,action:i})}resolveSwing(){let e=this.player,t=Math.sin(e.yaw),n=Math.cos(e.yaw);for(let r of this.allGoons()){if(r.state!==`chase`)continue;let i=r.x-e.x,a=r.z-e.z,o=Math.hypot(i,a)||1e-4;o>2.6||(i*t+a*n)/o<.2||this.hitGoon(r,i/o,a/o,1,10)}for(let r of this.city.peds){if(r.state!==`walk`||!r.rig.root.visible)continue;let i=r.x-e.x,a=r.z-e.z,o=Math.hypot(i,a)||1e-4;o>2.4||(i*t+a*n)/o<.2||this.hitPed(r,i/o,a/o)}}selectWeapon(e){this.player.inVehicle||this.weapons.select(e)}updateAimAssist(e){let t=this.player,n=this.weapons.def();t.aimRay(this.tmpOrigin,this.tmpDir);let r=this.tmpOrigin.x,i=this.tmpOrigin.y,a=this.tmpOrigin.z,o=-Math.sin(t.camYaw),s=-Math.cos(t.camYaw),c=this.aimLockPrev&&this.aimLockPrev.state===`chase`&&this.aimLockPrev.rig.root.visible?this.aimLockPrev:null,l=e||this.firePoseT>0,u=Math.cos(l?.62:.3),d=null,f=1/0;for(let e of this.allGoons()){if(e.state!==`chase`||!e.rig.root.visible)continue;let t=e.x-r,i=e.z-a,l=Math.hypot(t,i);if(l<1.2||l>n.lockRange+(e===c?5:0))continue;let p=(t*o+i*s)/l;if(p<(e===c?.8:u))continue;let m=Math.acos(Math.min(1,p))+l*.012-(e===c?.22:0);m<f&&(f=m,d=e)}if(this.aimLock=d,this.aimLockPrev=d,!d){t.lockRate=0;return}let p=d.x-r,m=d.z-a,h=Math.hypot(p,m)||1;t.lockYaw=Math.atan2(-p,-m),t.lockPitch=o0(Math.atan2(i-a8,h),-.3,.6),t.lockRate=e?14:this.firePoseT>0?9:0}fireWeapon(){let e=this.player,t=this.weapons.requestShot();if(t===`empty`){this.hud.toast(`Ammo khatam! Q se Turban Slap lagao — goon giro toh ammo bonus milega`,2);return}if(!t)return;let n=t;this.firePoseT=b8;let r=this.tmpOrigin,i=this.tmpDir;e.aimRay(r,i);let a=this.aimLock;a&&a.state===`chase`&&i.set(a.x-r.x,a8-r.y,a.z-r.z).normalize();let o=Math.atan2(i.x,i.z);e.yaw=o,e.rig.root.rotation.y=o;let s=this.weapons.muzzlePos(this.tmpMuzzle);this.weapons.flashAt(s);for(let e=0;e<n.pellets;e++)this.spreadDir(i,n.spread,this.tmpSpread),this.fireRay(n,r,this.tmpSpread,s);e.kickPitch(n.recoil*.16)}spreadDir(e,t,n){if(t<=0)return n.copy(e);let r=Math.atan2(e.x,e.z)+(Math.random()-.5)*2*t,i=Math.asin(o0(e.y,-1,1))+(Math.random()-.5)*1.5*t,a=Math.cos(i);return n.set(Math.sin(r)*a,Math.sin(i),Math.cos(r)*a)}fireRay(e,t,n,r){let i=t.x,a=t.y,o=t.z,s=n.x,c=n.y,l=n.z,u=e.range,d=null,f=null,p=!1,m=!1;if(c<-1e-4){let e=-a/c;e>0&&e<u&&(u=e,m=!0)}for(let e of this.allGoons()){if(e.state===`ko`||!e.rig.root.visible)continue;let t=u0(i,a,o,s,c,l,e.x,a8,e.z,s8);t>=0&&t<u&&(u=t,d=e,f=null,m=p=!1);let n=u0(i,a,o,s,c,l,e.x,o8,e.z,c8);n>=0&&n<u&&(u=n,d=e,f=null,m=p=!1)}for(let e of this.city.peds){if(e.state!==`walk`||!e.rig.root.visible)continue;let t=u0(i,a,o,s,c,l,e.x,u8,e.z,f8);t>=0&&t<u&&(u=t,d=null,f=e,m=p=!1);let n=u0(i,a,o,s,c,l,e.x,d8,e.z,p8);n>=0&&n<u&&(u=n,d=null,f=e,m=p=!1)}for(let e of this.city.colliders){let t=l0(i,o,s,l,e,u);t>=u||t<.5&&i>e.minX&&i<e.maxX&&o>e.minZ&&o<e.maxZ||a+c*t<3.6&&(u=t,f=d=null,p=!0,m=!1)}let h=i+s*u,g=a+c*u,_=o+l*u;if(this.weapons.tracer(r,this.tmpEnd.set(h,g,_)),d){d.state===`idle`&&d.activate();let t=Math.hypot(s,l)||1,n=this.hitGoon(d,s/t,l/t,1,e.knock);this.weapons.spark(h,g,_,0xff9c6b),this.hud.hitmark(n)}else if(f){let e=Math.hypot(s,l)||1,t=this.hitPed(f,s/e,l/e);this.weapons.spark(h,g,_,0xff9c6b),this.hud.hitmark(t)}else p?this.weapons.spark(h,g,_,0xffe08a):m&&this.weapons.spark(h,.08,_,0xd8c3a0)}hitGoon(e,t,n,r,i){if(e.state!==`chase`)return!1;if(!e.takeHit(t,n,r,i))return this.audio.sfx(`hit`),!1;if(this.audio.sfx(`cash`),this.money+=m8,this.hud.setMoney(this.money,!0),this.weapons.addReserve(6),this.mIdx===3&&this.mStage===1&&this.goons.includes(e)){let e=this.md;e.ko+=1,e.ko>=3?(this.mStage=2,this.hud.toast(`Teeno goons down! Ab bulldozer ka RED button dabao.`,2.6),this.audio.sfx(`deliver`)):this.hud.toast(`Goon down (${e.ko}/3)! + Ĝ$${m8}`,1.8)}else if(this.questGoons.includes(e)){let e=this.md;e.killTarget&&e.killTarget>0?(e.kills=(e.kills??0)+1,this.hud.toast(`Goon down (${e.kills}/${e.killTarget})! + Ĝ$${m8}`,1.8)):this.hud.toast(`Goon down! + Ĝ$${m8} · Ammo bonus`,1.8)}else if(this.sideGoons.includes(e)){let e=this.sideQuest,t=e?e.def.steps[e.step]:null;e&&t&&t.kind===`kill`&&e.goonsOn?(e.kills+=1,this.hud.toast(`Goon down (${e.kills}/${t.count})! + Ĝ$${m8}`,1.8)):this.hud.toast(`Goon down! + Ĝ$${m8} · Ammo bonus`,1.8)}else this.hud.toast(`Goon down! + Ĝ$${m8} · Ammo bonus`,1.8);return this.save(),!0}hitPed(e,t,n){return this.city.hitPed(e,t,n)?(this.audio.sfx(`cash`),this.money+=h8,this.hud.setMoney(this.money,!0),this.hud.toast(`Banda down! + Ĝ$${h8}`,1.6),this.save(),!0):!1}updateAimUi(e){let t=this.player;if(!e||t.inVehicle||!this.weapons.isGun||!(this.input.aimHeld||this.firePoseT>0)){this.hud.setCrosshair(`hidden`),this.hud.setLockBox(null,0,0,0);return}let n=this.aimLock,r=!!n&&n.state===`chase`;if(this.hud.setCrosshair(r?`locked`:`aim`),!r||!n){this.hud.setLockBox(null,0,0,0);return}let i=this.camera;i.updateMatrixWorld(),i.matrixWorldInverse.copy(i.matrixWorld).invert(),this.tmpVec.set(n.x,a8,n.z).project(i);let a=window.innerWidth,o=window.innerHeight,s=(this.tmpVec.x*.5+.5)*a,c=(-this.tmpVec.y*.5+.5)*o,l=Math.max(1,Math.hypot(n.x-i.position.x,n.z-i.position.z)),u=o*.5/(Math.tan(i.fov*Math.PI/360)*l);this.hud.setLockBox(s,c,o0(u*1.25,34,220),o0(u*l8,46,320))}spawnStreetGoons(){for(let e=0;e<this.streetGoons.length;e++)this.streetGoons[e].respawn(),this.streetRespawn[e]=-1}hideStreetGoons(){for(let e=0;e<this.streetGoons.length;e++)this.streetGoons[e].deactivate(),this.streetRespawn[e]=-1}updateStreetGoons(e){if(this.mIdx!==0||this.completed<3)return;let t=this.player;for(let n=0;n<this.streetGoons.length;n++){let r=this.streetGoons[n];r.state===`idle`&&r.rig.root.visible?Math.hypot(r.x-t.x,r.z-t.z)<14&&r.activate():r.state===`ko`&&!r.rig.root.visible&&(this.streetRespawn[n]<0?this.streetRespawn[n]=11:(this.streetRespawn[n]-=e,this.streetRespawn[n]<=0&&(r.respawn(),this.streetRespawn[n]=-1)))}}startMission(e){this.mIdx=e,this.mStage=0,this.markers.set([]),this.hud.setTimer(null),this.racePts=[],e===1?this.md={oggy:!1,sharma:!1}:e===2?this.md={timer:0}:e===3?(this.md={ko:0,bulldozeT:-1},this.resetGoons()):e>=4&&(this.md={kills:0,killTarget:0,timer:0,cp:0,x:0,z:0,bx:0,bz:0,cx:0,cz:0},e===4?this.setSpot(`x`,-170,-170):e===5?(this.setSpot(`x`,76,-186),this.setSpot(`b`,170,-189)):e===6?(this.setSpot(`x`,170,-46),this.setSpot(`b`,170,50),this.setSpot(`c`,-180,182)):e===7?(this.setSpot(`x`,-56,193),this.setSpot(`b`,-171,-60)):e===8?this.setSpot(`x`,-171,-60):e===9?(this.setSpot(`x`,-180,182),this.racePts=[this.clearNear(-112,112,1.5),this.clearNear(-112,-40,1.5),this.clearNear(-56,-188,1.5)]):e===10?this.setSpot(`x`,-176,30):e===11?this.setSpot(`x`,56,171):e===12&&this.setSpot(`x`,-2,-6))}resetGoons(){for(let e of this.goons)e.deactivate()}clearNear(e,t,n=1.4){return Math.abs(e)>Tv.bound-4||Math.abs(t)>Tv.bound-4||e>Tv.waterX-3.5?{x:e,z:t}:this.findClearSpot(e,t,n)??{x:e,z:t}}setSpot(e,t,n){let r=this.clearNear(t,n,1.5),i=e===`x`?`x`:e===`b`?`bx`:`cx`,a=e===`x`?`z`:e===`b`?`bz`:`cz`;this.md[i]=r.x,this.md[a]=r.z}ringSpots(e,t,n,r){let i=[];for(let a=0;a<n;a++){let o=a/n*Math.PI*2+.5;i.push(this.clearNear(e+Math.cos(o)*r,t+Math.sin(o)*r,.9))}return i}spawnQuestGoons(e){for(let t=0;t<this.questGoons.length;t++){let n=this.questGoons[t];t<e.length?n.activateAt(e[t].x,e[t].z):n.deactivate()}}liveQuestGoonMarkers(){let e=[];for(let t of this.questGoons)t.state===`chase`&&e.push({x:t.x,z:t.z,color:e8});return e}spawnSideGoons(e){for(let t=0;t<this.sideGoons.length;t++){let n=this.sideGoons[t];t<e.length?n.activateAt(e[t].x,e[t].z):n.deactivate()}}updateMission(e){let t=this.player;switch(this.mIdx){case 1:{let e=this.md;if(this.mStage===0)this.hud.setMission(`Chai, Tapri aur Turban`,`Tapri se chai pickup karo`),this.markers.set([{x:Q.tapriFront.x,z:Q.tapriFront.z,color:wb}]),this.consider(Q.tapriFront.x,Q.tapriFront.z,3.2,`Chai pickup karo`,()=>{this.audio.sfx(`pickup`),this.hud.toast(`Kadak chai haath mein! 🔥 Ab Oggy aur Sharma ji ko pilao.`,2.6),this.mStage=1});else if(this.mStage===1){let t=+!!e.oggy+ +!!e.sharma;this.hud.setMission(`Chai, Tapri aur Turban`,`Chai pilao (${t}/2) — Hakla Oggy ${e.oggy?`✅`:`⬜`} · Sharma Ji ${e.sharma?`✅`:`⬜`}`);let n=[];e.oggy||n.push({x:Q.oggy.x,z:Q.oggy.z,color:Tb}),e.sharma||n.push({x:Q.sharma.x,z:Q.sharma.z,color:Eb}),this.markers.set(n);let r=()=>{e.oggy&&e.sharma&&this.mStage===1&&(this.mStage=2,this.hud.toast(`Dono ko chai mil gayi! Papa Jack ke paas jao.`,2.4))};e.oggy||this.consider(Q.oggy.x,Q.oggy.z,2.9,`Oggy ko chai do`,()=>{this.audio.sfx(`deliver`),e.oggy=!0,this.openDialogue([{speaker:`Hakla Oggy`,text:`C-c-chai! O-o-oggy ko c-c-chai mil gayi! Thank you S-s-sheru bhai!`}],r)}),e.sharma||this.consider(Q.sharma.x,Q.sharma.z,2.9,`Sharma ji ko chai do`,()=>{this.audio.sfx(`deliver`),e.sharma=!0,this.openDialogue([{speaker:`Sharma Ji`,text:`Wah beta! Ekdum kadak chai. Ghop Ghop City ki sabse acchi chai — pakka.`}],r)})}else this.mStage===2&&(this.hud.setMission(`Chai, Tapri aur Turban`,`Papa Jack ko report karo`),this.markers.set([{x:Q.papaJack.x,z:Q.papaJack.z,color:wb}]),t.inVehicle||this.consider(Q.papaJack.x,Q.papaJack.z,3.7,`Papa Jack se baat karo`,()=>{this.openDialogue([{speaker:`Papa Jack`,text:`Sheru! Chai ki khushboo poore Chowk mein pahunch gayi.`},{speaker:`Papa Jack`,text:`Yeh chai sirf chai nahi, beta... yeh Ghop Ghop City ka nasha hai.`},{speaker:`Papa Jack`,text:`Rakh yeh 250 Ghop Ghop Dollars. Aur haan — turban sambhal ke rakhna!`}],()=>this.passMission(250,`Papa Jack`,1,()=>this.startMission(2)))}));break}case 2:{let n=this.md;this.mStage===0?(this.hud.setMission(`Ghop Ghop Express`,`Hakla Oggy se baat karo`),this.markers.set([{x:Q.oggy.x,z:Q.oggy.z,color:Tb}]),t.inVehicle||this.consider(Q.oggy.x,Q.oggy.z,2.9,`Oggy se baat karo`,()=>{this.openDialogue([{speaker:`Hakla Oggy`,text:`S-s-sheru b-b-bhai! E-ek urgent d-d-delivery hai!`},{speaker:`Hakla Oggy`,text:`Ghotam P-port pe customer ka s-s-samaan pahunchana hai. K-koi bhi gaadi le jao!`},{speaker:`Hakla Oggy`,text:`45 s-second mein pahunch jao... p-p-please j-j-jaldi karo!`}],()=>{this.mStage=1,this.hud.toast(`Koi bhi gaadi pakdo aur Ghotam Port bhaago!`,2.4)})})):this.mStage===1?(this.hud.setMission(`Ghop Ghop Express`,`Gaadi pakdo — bike plaza mein khadi hai`),this.markers.set([{x:Q.bike.x,z:Q.bike.z,color:3135176}]),t.inVehicle&&(this.mStage=2,n.timer=45,this.hud.toast(`⏱ 45 second! Ghotam Port ki taraf bhaag!`,2.4),this.audio.sfx(`jump`))):this.mStage===2&&(n.timer-=e,n.timer<=0&&(n.timer=45,this.hud.toast(`⏱ Time out! Naya 45s ka chance — jaldi bhaag!`,2.4),this.audio.sfx(`hurt`)),this.hud.setMission(`Ghop Ghop Express`,`Ghotam Port pe delivery do`),this.hud.setTimer(n.timer),this.markers.set([{x:Q.portDeliver.x,z:Q.portDeliver.z,color:wb}]),this.consider(Q.portDeliver.x,Q.portDeliver.z,5,`Delivery do`,()=>{this.openDialogue([{speaker:`Port Customer`,text:`Aa gaya s-samaan! Ghotam Port ka naya record — time se pehle!`}],()=>{this.hud.setTimer(null),this.passMission(400,`Hakla Oggy`,2,()=>this.startMission(3))})}));break}case 3:{let n=this.md;if(this.mStage===0)this.hud.setMission(`Bulldozer Go Brrr`,`Papa Jack se baat karo`),this.markers.set([{x:Q.papaJack.x,z:Q.papaJack.z,color:wb}]),t.inVehicle||this.consider(Q.papaJack.x,Q.papaJack.z,3.7,`Papa Jack se baat karo`,()=>{this.openDialogue([{speaker:`Papa Jack`,text:`Sheru! Bad news. Yogi Zi ka bulldozer Chai Chowk ki taraf aa raha hai!`},{speaker:`Radio`,text:`...Yeh Yogi Zi ka bulldozer hai. Illegal construction? Bilkul allowed. Chai Chowk jaldi hi parking lot banega. Ghar jaao, beta.`},{speaker:`Hakla Oggy`,text:`S-s-sheru b-b-bhai! B-b-bulldozer aa g-g-gaya! T-t-teen goons bhi saath hain!`},{speaker:`Papa Jack`,text:`Pehle teen goons ko Turban Slap (F) ya goli (LMB / FIRE) se giro. Phir bulldozer ka RED button daba dena.`}],()=>{this.mStage=1,n.ko=0,this.goons.forEach(e=>e.activate()),this.audio.sfx(`hit`),this.hud.toast(`Goons aa gaye! Goli: LMB / FIRE · Slap: F`,2.6)})});else if(this.mStage===1){this.hud.setMission(`Bulldozer Go Brrr`,`Goons ko Turban Slap ya goli do (${n.ko}/3)`);let e=[];for(let t of this.goons)t.state===`chase`&&e.push({x:t.x,z:t.z,color:e8});this.markers.set(e)}else this.mStage===2?(this.hud.setMission(`Bulldozer Go Brrr`,`Bulldozer ka RED button dabao`),this.markers.set([{x:Q.bulldozer.x,z:Q.bulldozer.z,color:t8}]),this.consider(Q.bulldozer.x,Q.bulldozer.z,5.4,`RED button dabao`,()=>{this.audio.sfx(`click`),this.removeBulldozerCollider(),this.openDialogue([{speaker:`Bulldozer`,text:`BEEP BEEP! Yogi Zi order cancel. Reverse gear: ON. Ghop Ghop!`}],()=>{this.markers.set([]),n.bulldozeT=0,this.mStage=3,this.audio.sfx(`jump`),this.hud.toast(`Bulldozer bhaag raha hai! 😂`,2.2)})})):this.mStage===3&&(n.bulldozeT+=e,this.hud.setMission(`Bulldozer Go Brrr`,`Dekho bulldozer kahan bhaag raha hai...`),this.slideBulldozer(n.bulldozeT),n.bulldozeT>=3.6&&(this.city.bulldozer.root.visible=!1,this.mStage=4,this.passMission(600,`Papa Jack`,3,()=>this.finishAct1())));break}case 4:{let e=this.md;this.mStage===0?(this.hud.setMission(`Duck City Audit`,t.inVehicle?`Duck City pahuncho — gaadi se utro`:`Doanld Duck ke office pahuncho — Duck City`),this.markers.set([{x:e.x,z:e.z,color:wb}]),t.inVehicle||this.consider(e.x,e.z,7,`Doanld Duck se milo`,()=>{this.openDialogue([{speaker:`Doanld Duck`,text:`Sheru! Doanld Duck bol raha hoon. You are hired! ...matlab, tumse kaam karwana hai.`},{speaker:`Doanld Duck`,text:`Mere Duck City tower pe teen goons ghus gaye hain. Fired karo sabko!`},{speaker:`Sheru Bhai`,text:`Duck City ka audit? Sheru Bhai ke liye yeh sirf warm-up hai.`}],()=>{this.spawnQuestGoons(this.ringSpots(e.x,e.z,3,7)),e.kills=0,e.killTarget=3,this.mStage=1,this.audio.sfx(`hit`),this.hud.toast(`Goons aa gaye! Goli: LMB / FIRE · Slap: F`,2.6)})})):this.mStage===1&&(this.hud.setMission(`Duck City Audit`,`Duck City ke goons ko giro (${e.kills}/3)`),this.markers.set(this.liveQuestGoonMarkers()),e.kills>=e.killTarget&&(e.killTarget=0,this.spawnQuestGoons([]),this.mStage=2,this.openDialogue([{speaker:`Doanld Duck`,text:`Duck City saaf! You are hired... matlab, promoted! Rakh lo 500 Ghop Ghop Dollars.`}],()=>this.passMission(500,`Doanld Duck`,4,()=>this.startMission(5)))));break}case 5:{let n=this.md;if(this.mStage===0)this.hud.setMission(`TuskX Test Drive`,`TuskX Rocket Nagar pahuncho`),this.markers.set([{x:n.x,z:n.z,color:wb}]),this.consider(n.x,n.z,8,`Elon Rusk ka call lo`,()=>{this.openDialogue([{speaker:`Elon Rusk`,text:`Sheru! TuskX Robo-taxi prototype Gigafactory le jaana hai — Mars pe launch se pehle test drive.`},{speaker:`Elon Rusk`,text:`Gaadi mein baitho aur 35 second mein Gigafactory pahuncho. Late hue toh launch postponed!`}],()=>{n.timer=35,this.mStage=1,this.audio.sfx(`jump`),this.hud.toast(`⏱ 35 second! Gaadi pakdo aur Gigafactory bhaago!`,2.6)})});else if(this.mStage===1){let r=`Gaadi pakdo — timer gaadi mein baithte hi shuru hoga`;this.hud.setTimer(null),t.inVehicle&&(n.timer-=e,n.timer<=0&&(n.timer=35,this.hud.toast(`⏱ Time out! Naya 35s ka chance — jaldi bhaag!`,2.4),this.audio.sfx(`hurt`)),r=`Robo-taxi Gigafactory le jao — ⏱ ${Math.ceil(n.timer)}s`,this.hud.setTimer(n.timer)),this.hud.setMission(`TuskX Test Drive`,r),this.markers.set([{x:n.bx,z:n.bz,color:wb}]),this.consider(n.bx,n.bz,9,`Prototype Gigafactory pe drop karo`,()=>{this.hud.setTimer(null),this.openDialogue([{speaker:`Elon Rusk`,text:`Test drive successful! Ab yeh Robo-taxi Mars pe chalegi... ya Mars pe bhi traffic jam hoga. Rakh lo 600 Ghop Ghop Dollars!`}],()=>this.passMission(600,`Elon Rusk`,5,()=>this.startMission(6)))})}break}case 6:{let t=this.md;this.mStage===0?(this.hud.setMission(`Ghotam Port Heist`,`Ghotam Port (Cargo Docks) pahuncho`),this.markers.set([{x:t.x,z:t.z,color:wb}]),this.consider(t.x,t.z,8,`Ghotam Adani se baat karo`,()=>{this.openDialogue([{speaker:`Ghotam Adani`,text:`Sheru Bhai! Ghotam Port ka ek container warehouse mein hai — Suckercuck Colony pahunchna chahiye.`},{speaker:`Ghotam Adani`,text:`Container uthao aur 60 second mein Suckercuck pahuncha do. Late hue toh demurrage lagega!`}],()=>{this.mStage=1,this.audio.sfx(`jump`),this.hud.toast(`Container Port ke warehouse mein hai — wahan se uthao!`,2.4)})})):this.mStage===1?(this.hud.setMission(`Ghotam Port Heist`,`Port warehouse se container uthao`),this.markers.set([{x:t.bx,z:t.bz,color:wb}]),this.consider(t.bx,t.bz,7,`Container uthao`,()=>{this.audio.sfx(`pickup`),t.timer=60,this.mStage=2,this.audio.sfx(`jump`),this.hud.toast(`Container utha liya! Ab Suckercuck Colony — ⏱ 60 second!`,2.6)})):this.mStage===2&&(t.timer-=e,t.timer<=0&&(t.timer=60,this.hud.toast(`⏱ Time out! Naya 60s ka chance — jaldi bhaag!`,2.4),this.audio.sfx(`hurt`)),this.hud.setMission(`Ghotam Port Heist`,`Container Suckercuck Colony pahunchao — ⏱ ${Math.ceil(t.timer)}s`),this.hud.setTimer(t.timer),this.markers.set([{x:t.cx,z:t.cz,color:wb}]),this.consider(t.cx,t.cz,9,`Container drop karo`,()=>{this.hud.setTimer(null),this.openDialogue([{speaker:`Ghotam Adani`,text:`Container time pe pahunch gaya! Ghotam Port ka naya record. Rakh lo 750 Ghop Ghop Dollars!`}],()=>this.passMission(750,`Ghotam Adani`,6,()=>this.startMission(7)))}));break}case 7:{let e=this.md;this.mStage===0?(this.hud.setMission(`Sarkar Chowk Showdown`,t.inVehicle?`Sarkar Chowk pahuncho — gaadi se utro`:`Sarkar Chowk pahuncho — Yogi Zi ke goons`),this.markers.set([{x:e.x,z:e.z,color:wb}]),t.inVehicle||this.consider(e.x,e.z,8,`Sarkar Chowk pahuncho`,()=>{this.openDialogue([{speaker:`Radio`,text:`...Yeh Yogi Zi ka elaan hai. Sarkar Chowk pe Vikas ko rokne ki koshish ho rahi hai.`},{speaker:`Yogi Zi`,text:`Chaar goons bhejo! Sheru Bhai ko dekho... aur uska turban bhi utaar lo!`},{speaker:`Sheru Bhai`,text:`Turban? Isse pehle ki tumhara Vikas shuru ho, tumhare goons khatam.`}],()=>{this.spawnQuestGoons(this.ringSpots(e.x,e.z,4,8)),e.kills=0,e.killTarget=4,this.mStage=1,this.audio.sfx(`hit`),this.hud.toast(`Chaar goons aa gaye! Goli: LMB / FIRE · Slap: F`,2.6)})})):this.mStage===1?(this.hud.setMission(`Sarkar Chowk Showdown`,`Yogi Zi ke goons ko giro (${e.kills}/4)`),this.markers.set(this.liveQuestGoonMarkers()),e.kills>=e.killTarget&&(e.killTarget=0,this.spawnQuestGoons([]),this.mStage=2,this.audio.sfx(`deliver`),this.hud.toast(`Chaar goons saaf! Ab yeh "vikas ka bill" Mota Mahal le jao.`,2.6))):this.mStage===2&&(this.hud.setMission(`Sarkar Chowk Showdown`,`Yogi Zi ka "bill" Mota Mahal pahunchao`),this.markers.set([{x:e.bx,z:e.bz,color:wb}]),this.consider(e.bx,e.bz,8,`Mota Bhai ko report karo`,()=>{this.openDialogue([{speaker:`Mota Bhai`,text:`Arre yeh toh Yogi Zi ka hisaab hai! Sarkar Chowk ka bill Mota Mahal mein? Nice.`},{speaker:`Mota Bhai`,text:`Rakh lo 900 Ghop Ghop Dollars, beta. 6G ke naam pe!`}],()=>this.passMission(900,`Mota Bhai`,7,()=>this.startMission(8)))}));break}case 8:{let t=this.md;this.mStage===0?(this.hud.setMission(`Mota Mahal 6G Launch`,`Mota Mahal pahuncho`),this.markers.set([{x:t.x,z:t.z,color:wb}]),this.consider(t.x,t.z,8,`Mota Bhai se milo`,()=>{this.openDialogue([{speaker:`Mota Bhai`,text:`Sheru beta! Mota Mahal ka 6G launch aaj hai — par gift box Chai Chowk ke tapri pe reh gaya!`},{speaker:`Mota Bhai`,text:`Jaldi se uthao aur 38 second mein yahan laao. Mota Bhai ka time bahut keemti hai.`}],()=>{this.mStage=1,this.audio.sfx(`jump`),this.hud.toast(`Gift box Chai Chowk ke tapri pe hai — bhaago!`,2.4)})})):this.mStage===1?(this.hud.setMission(`Mota Mahal 6G Launch`,`Chai Chowk se gift box uthao`),this.markers.set([{x:Q.tapriFront.x,z:Q.tapriFront.z,color:wb}]),this.consider(Q.tapriFront.x,Q.tapriFront.z,4.5,`Gift box uthao`,()=>{this.audio.sfx(`pickup`),t.timer=38,this.mStage=2,this.audio.sfx(`jump`),this.hud.toast(`Gift box utha liya! Ab Mota Mahal — ⏱ 38 second!`,2.6)})):this.mStage===2&&(t.timer-=e,t.timer<=0&&(t.timer=38,this.hud.toast(`⏱ Time out! Naya 38s ka chance — jaldi bhaag!`,2.4),this.audio.sfx(`hurt`)),this.hud.setMission(`Mota Mahal 6G Launch`,`Gift box Mota Mahal pahunchao — ⏱ ${Math.ceil(t.timer)}s`),this.hud.setTimer(t.timer),this.markers.set([{x:t.x,z:t.z,color:wb}]),this.consider(t.x,t.z,8,`Gift box Mota Bhai ko do`,()=>{this.hud.setTimer(null),this.openDialogue([{speaker:`Mota Bhai`,text:`6G connect ho gaya! Launch successful! Rakh lo 1000 Ghop Ghop Dollars — Mota Bhai khush hai!`}],()=>this.passMission(1e3,`Mota Bhai`,8,()=>this.startMission(9)))}));break}case 9:{let n=this.md,r=this.racePts;if(this.mStage===0)this.hud.setMission(`Suckercuck Data Drop`,t.inVehicle?`Suckercuck Colony pahuncho — gaadi se utro`:`Suckercuck Colony pahuncho`),this.markers.set([{x:n.x,z:n.z,color:wb}]),t.inVehicle||this.consider(n.x,n.z,8,`Mark Suckercuck se baat karo`,()=>{this.openDialogue([{speaker:`Mark Suckercuck`,text:`Sheru! Sabse bada data-drop Suckercuck se Nividiya Nagar jaana hai — Jensen Bhau ke paas.`},{speaker:`Mark Suckercuck`,text:`Start gate cross karte hi 60 second ka timer. Checkpoints cross karte hue Nividiya pahuncho — warna data leak!`}],()=>{n.cp=0,n.timer=60,this.mStage=1,this.audio.sfx(`jump`),this.hud.toast(`Start gate (West Ring corner) pe pahuncho — phir ⏱ 60 second!`,2.6)})});else if(this.mStage===1){if(n.cp===0){this.hud.setMission(`Suckercuck Data Drop`,`Start gate pe pahuncho — phir ⏱ 60s timer`);let e=[];for(let t=0;t<r.length;t++)e.push({x:r[t].x,z:r[t].z,color:t===0?wb:Tb});this.markers.set(e);let i=r[0];Math.hypot(t.x-i.x,t.z-i.z)<11&&(n.cp=1,n.timer=60,this.audio.sfx(`jump`),this.hud.toast(`⏱ 60 second — GO! Nividiya ki taraf bhaago!`,2.2))}else{n.timer-=e,n.timer<=0&&(n.timer=60,n.cp=1,this.hud.toast(`⏱ Time out! Checkpoint 1 se restart!`,2.4),this.audio.sfx(`hurt`));let i=r.length-1;this.hud.setMission(`Suckercuck Data Drop`,`Data Nividiya pahunchao — checkpoint ${n.cp}/${i} — ⏱ ${Math.ceil(n.timer)}s`),this.hud.setTimer(n.timer);let a=[];for(let e=n.cp;e<Math.min(r.length,n.cp+3);e++)a.push({x:r[e].x,z:r[e].z,color:e===n.cp?wb:Tb});this.markers.set(a);let o=r[n.cp];Math.hypot(t.x-o.x,t.z-o.z)<11&&(this.audio.sfx(`pickup`),n.cp+=1,n.cp>=r.length?(this.hud.setTimer(null),this.mStage=2,this.openDialogue([{speaker:`Jensen Bhau`,text:`Data mil gaya! Jensen Bhau ka naya model aur bhi tez chalega. Rakh lo 1200 Ghop Ghop Dollars — intelligence ka koi shortcut nahi hota!`}],()=>this.passMission(1200,`Jensen Bhau`,9,()=>this.startMission(10)))):this.hud.toast(`Checkpoint ${n.cp}/${i}!`,1.3))}}break}case 10:{let e=this.md;this.mStage===0?(this.hud.setMission(`Vantara Zoo Breakout`,t.inVehicle?`Bhot Mota Mahal pahuncho — gaadi se utro`:`Bhot Mota Mahal pahuncho`),this.markers.set([{x:e.x,z:e.z,color:wb}]),t.inVehicle||this.consider(e.x,e.z,8,`Bhot Mota Bhai se milo`,()=>{this.openDialogue([{speaker:`Bhot Mota Bhai`,text:`Sheru beta! Vantara Vatika ke gate se teen goons ghus gaye hain — sher, hathi, sab dare hue hain!`},{speaker:`Sheru Bhai`,text:`Sheru Bhai hi asli sher hai. Main dekhta hoon.`}],()=>{this.spawnQuestGoons(this.ringSpots(e.x,e.z,3,8)),e.kills=0,e.killTarget=3,this.mStage=1,this.audio.sfx(`hit`),this.hud.toast(`Goons aa gaye! Goli: LMB / FIRE · Slap: F`,2.6)})})):this.mStage===1&&(this.hud.setMission(`Vantara Zoo Breakout`,`Vantara Vatika ke goons ko giro (${e.kills}/3)`),this.markers.set(this.liveQuestGoonMarkers()),e.kills>=e.killTarget&&(e.killTarget=0,this.spawnQuestGoons([]),this.mStage=2,this.openDialogue([{speaker:`Bhot Mota Bhai`,text:`Zoo safe! Sher, hathi aur... mera wallet, sab khush hain. Rakh lo 1300 Ghop Ghop Dollars!`}],()=>this.passMission(1300,`Bhot Mota Bhai`,10,()=>this.startMission(11)))));break}case 11:{let e=this.md;this.mStage===0?(this.hud.setMission(`Stadium Siege`,t.inVehicle?`Papa Jack se baat karo — gaadi se utro`:`Papa Jack se baat karo`),this.markers.set([{x:Q.papaJack.x,z:Q.papaJack.z,color:wb}]),t.inVehicle||this.consider(Q.papaJack.x,Q.papaJack.z,3.7,`Papa Jack se baat karo`,()=>{this.openDialogue([{speaker:`Papa Jack`,text:`Beta, bada problem! Ghop Cricket Stadium mein final match chal raha hai aur Yogi Zi ke goons stadium gher rahe hain.`},{speaker:`Radio`,text:`...Stadium mein aaj ka final: Ghop XI vs Chai Chowk Challengers. Par ticket counter pe goons ka kabza hai!`},{speaker:`Papa Jack`,text:`Stadium jaao, goons ko giro aur match bachao. Ghop Ghop Dollars ka double bonus milega!`}],()=>{this.mStage=1,this.audio.sfx(`jump`),this.hud.toast(`Ghop Cricket Stadium bhaago — goons wahi hain!`,2.4)})})):this.mStage===1?(this.hud.setMission(`Stadium Siege`,`Ghop Cricket Stadium pahuncho`),this.markers.set([{x:e.x,z:e.z,color:wb}]),this.consider(e.x,e.z,9,`Stadium pahuncho`,()=>{this.spawnQuestGoons(this.ringSpots(e.x,e.z,4,8)),e.kills=0,e.killTarget=4,this.mStage=2,this.audio.sfx(`hit`),this.hud.toast(`Chaar goons stadium pe! Goli: LMB / FIRE · Slap: F`,2.6)})):this.mStage===2&&(this.hud.setMission(`Stadium Siege`,`Stadium ke goons ko giro (${e.kills}/4)`),this.markers.set(this.liveQuestGoonMarkers()),e.kills>=e.killTarget&&(e.killTarget=0,this.spawnQuestGoons([]),this.mStage=3,this.openDialogue([{speaker:`Radio`,text:`...Aur SIXER! Ghop XI jeet gayi! Stadium ke bahar goons saaf — Sheru Bhai ka shukriya!`},{speaker:`Papa Jack`,text:`Stadium bach gaya, beta. Rakh lo 1600 Ghop Ghop Dollars. Ab ek aakhri kaam — Big Boss Club.`}],()=>this.passMission(1600,`Papa Jack`,11,()=>this.startMission(12)))));break}case 12:{let e=this.md;this.mStage===0?(this.hud.setMission(`Big Boss: Final Over`,t.inVehicle?`Papa Jack se baat karo — gaadi se utro`:`Papa Jack se baat karo`),this.markers.set([{x:Q.papaJack.x,z:Q.papaJack.z,color:wb}]),t.inVehicle||this.consider(Q.papaJack.x,Q.papaJack.z,3.7,`Papa Jack se baat karo`,()=>{this.openDialogue([{speaker:`Papa Jack`,text:`Sheru! Big Boss Club ke chaar goons Chai Chowk gher rahe hain — saare district bosses ne haath mila liye hain.`},{speaker:`Radio`,text:`...Yeh Big Boss ka final over hai. Sheru Bhai ko out karna hai. Ghop Ghop City ki satta daanv pe hai.`},{speaker:`Sheru Bhai`,text:`Turban pehna hai toh ghabrana kya? Aao, final over khelte hain!`}],()=>{this.spawnQuestGoons(this.ringSpots(e.x,e.z,4,7)),e.kills=0,e.killTarget=4,this.mStage=1,this.audio.sfx(`hit`),this.hud.toast(`Big Boss ke 4 goons aa gaye! Goli: LMB / FIRE · Slap: F`,2.6)})})):this.mStage===1&&(this.hud.setMission(`Big Boss: Final Over`,`Big Boss ke goons ko giro (${e.kills}/4)`),this.markers.set(this.liveQuestGoonMarkers()),e.kills>=e.killTarget&&(e.killTarget=0,this.spawnQuestGoons([]),this.mStage=2,this.passMission(2500,`Papa Jack`,12,()=>this.finishStory())))}}}removeBulldozerCollider(){let e=this.city.bulldozer.collider,t=this.city.colliders.indexOf(e);t>=0&&this.city.colliders.splice(t,1)}slideBulldozer(e){let t=this.city.bulldozer.root,n=Q.bulldozer.x,r=Q.bulldozer.z,i=.45;if(e<i){t.position.x=n+Math.sin(e*78)*.05,t.position.z=r,t.rotation.y=Q.bulldozer.yaw+Math.sin(e*52)*.05,t.rotation.z=Math.sin(e*60)*.02;return}let a=e-i,o=E8(Math.min(1,a/.75)),s=Math.PI/2;t.rotation.y=Q.bulldozer.yaw+(s-Q.bulldozer.yaw)*o;let c=a<1?7.5*a*a:7.5+15*(a-1);t.position.x=n+c;let l=E8(Math.min(1,a/1.1));t.position.z=r+(-4.4-r)*l,t.rotation.z=Math.sin(a*24)*.05*Math.max(0,1-a/2.2),t.position.y=Math.abs(Math.sin(a*30))*.06*Math.max(0,1-a/2)}finishAct1(){this.openDialogue([{speaker:`Papa Jack`,text:`Ha! Dekha? Ghop Ghop City mein bulldozer bhi reverse chalta hai!`},{speaker:`Papa Jack`,text:`Act 1 — Chai Chowk ab tumhara hai. Par asli khel toh ab shuru hoga: Duck City, TuskX, Ghotam Port aur Mota Mahal.`},{speaker:`Papa Jack`,text:`Pehla kaam: Duck City jaao, Doanld Duck tumhe hire karna chahta hai. Aur haan — G dabao toh Ghop Gigs (side missions + endless gigs) bhi milte hain!`}],()=>this.startMission(4))}finishStory(){this.openDialogue([{speaker:`Papa Jack`,text:`Sheru! Big Boss ke saare goons saaf. Ghop Ghop City ke saare district ab tumhare naam pe hain!`},{speaker:`Radio`,text:`...Yeh Ghop FM 91.1 hai. Breaking news: Sheru Bhai — Ghop Ghop City ke naye Big Boss. Turban Turban!`},{speaker:`Papa Jack`,text:`Ab free roam karo, beta. Ghop Gigs (G) endless hain — naye auto-generated kaam hamesha milte rahenge!`}],()=>this.freeRoam())}freeRoam(){this.mIdx=0,this.mStage=0,this.md={},this.markers.set([]),this.hud.setTimer(null),this.hud.setMission(`Free Roam — Ghop Ghop City`,`G (Ghop Gigs) se endless gigs + side missions karo · street goons (Ĝ$${m8}) aur log (Ĝ$${h8}) giro`),this.spawnStreetGoons(),this.save(),this.hud.toast(`Story complete! Free roam + endless Ghop Gigs unlocked 🎉`,2.8)}openDialogue(e,t){this.setMapOpen(!1),this.taxiOpen&&this.setTaxiOpen(!1),this.gigsOpen&&this.setGigsOpen(!1),this.state=`dialogue`,this.curPrompt=null,this.hud.setPrompt(null),this.audio.sfx(`talk`),this.hud.showDialogue(e,()=>{this.state=`playing`,t?.()})}passMission(e,t,n,r){this.setMapOpen(!1),this.taxiOpen&&this.setTaxiOpen(!1),this.gigsOpen&&this.setGigsOpen(!1),this.completed=Math.max(this.completed,n),this.money+=e,this.state=`celebrate`,this.curPrompt=null,this.hud.setPrompt(null),this.hud.setTimer(null),this.markers.set([]),this.hud.setMoney(this.money,!0),this.save(),this.hud.showCelebrate(e,t,()=>{this.state=`playing`,r()})}save(){let e={money:this.money,mission:this.completed,side:this.sideDone,gigLevel:this.gigLevel,gigSeed:this.gigSeed};this.saved=e,_b(e)}resetWorldForProgress(){this.goons.forEach(e=>e.deactivate()),this.questGoons.forEach(e=>e.deactivate()),this.sideGoons.forEach(e=>e.deactivate()),this.hideStreetGoons(),this.sideQuest=null,this.sideObjCur=``,this.sideMarkers.set([]),this.hud.setSideQuest(null,``),this.gigsOpen=!1,this.hud.showGigs(!1),this.mapOpen=!1,this.hud.showFullMap(!1),this.taxiOpen=!1,this.hud.showTaxi(!1),this.weapons.reset();let e=this.city.bulldozer;e.root.visible=!0,e.root.position.set(Q.bulldozer.x,0,Q.bulldozer.z),e.root.rotation.set(0,Q.bulldozer.yaw,0),this.city.colliders.includes(e.collider)||this.city.colliders.push(e.collider),this.markers.set([]),this.hud.setTimer(null),this.hpLagT=0,this.swingOn=!1,this.invulnT=0}enterPlay(){document.getElementById(`menu`)?.classList.add(`ui-hidden`),this.state=`playing`,this.hud.showHud(!0),this.hud.setMoney(this.money),this.hud.setHp(this.player.hp,this.player.maxHp)}startNewGame(){this.money=0,this.completed=0,this.sideDone=0,this.gigLevel=0,this.gigSeed=(Date.now()%9e5|0)+101,this.refreshGigOffer(),this.player.hp=this.player.maxHp,this.resetWorldForProgress(),this.player.placeAt(Q.spawn.x,Q.spawn.z,Q.spawn.yaw),this.enterPlay(),this.hud.toast(`Chai Chowk mein swagat hai! 🦁`,2.4),this.openDialogue([{speaker:`Papa Jack`,text:`Sheru! Idhar aa, beta. Chai thandi ho rahi hai.`},{speaker:`Sheru Bhai`,text:`Papa Jack, aaj ka pehla kaam batao. Sheru Bhai ka time = Ghop Ghop Dollars.`},{speaker:`Papa Jack`,text:`Chai Chowk ke log bhookhe hain. Do kadak chai bana ke Oggy aur Sharma ji ko pahuncha de.`},{speaker:`Sheru Bhai`,text:`Chai delivery? Hah! Sheru Bhai ke liye toh yeh sirf warm-up hai.`},{speaker:`Papa Jack`,text:`Counter se chai uthana, phir dono ko pilana. Aur turban mat bhoolna!`}],()=>this.startMission(1))}startContinue(){let e=this.saved;e?(this.money=e.money,this.completed=e.mission,this.sideDone=e.side??0,this.gigLevel=e.gigLevel??0,this.gigSeed=e.gigSeed&&e.gigSeed>0?e.gigSeed:(Date.now()%9e5|0)+101,this.refreshGigOffer(),this.player.hp=this.player.maxHp,this.resetWorldForProgress(),this.player.placeAt(Q.spawn.x,Q.spawn.z,Q.spawn.yaw),this.enterPlay(),this.hud.toast(`Welcome back, Sheru Bhai! 🦁`,2.2),this.completed<12?this.startMission(this.completed+1):this.freeRoam()):this.startNewGame()}};function E8(e){let t=o0(e,0,1);return t*t*(3-2*t)}var ex=document.getElementById(`game`);try{new T8(ex)}catch(e){console.error(e);let t=document.querySelector(`.load-box`);t&&(t.textContent=`WebGL start nahi hua: ${e instanceof Error?e.message:String(e)}`)}