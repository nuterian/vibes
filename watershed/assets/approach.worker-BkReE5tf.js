(function(){var e=Object.defineProperty;function t(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function n(...e){e=t(e);let n=`THREE.`+e.shift();{let t=e[0];t&&t.isStackTrace?console.warn(t.getError(n)):console.warn(n,...e)}}var r=/* @__PURE__ */ ((t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return e(r,Symbol.toStringTag,{value:`Module`}),Object.preventExtensions(r)})({DEG2RAD:()=>o,MathUtils:()=>j,RAD2DEG:()=>s,ceilPowerOfTwo:()=>T,clamp:()=>l,damp:()=>m,degToRad:()=>S,denormalize:()=>k,euclideanModulo:()=>u,floorPowerOfTwo:()=>E,generateUUID:()=>c,getNormalizationScale:()=>O,inverseLerp:()=>f,isPowerOfTwo:()=>w,lerp:()=>p,mapLinear:()=>d,normalize:()=>A,pingpong:()=>h,radToDeg:()=>C,randFloat:()=>y,randFloatSpread:()=>b,randInt:()=>v,seededRandom:()=>x,setQuaternionFromProperEuler:()=>D,smootherstep:()=>_,smoothstep:()=>g});let i=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),a=1234567,o=Math.PI/180,s=180/Math.PI;function c(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(i[e&255]+i[e>>8&255]+i[e>>16&255]+i[e>>24&255]+`-`+i[t&255]+i[t>>8&255]+`-`+i[t>>16&15|64]+i[t>>24&255]+`-`+i[n&63|128]+i[n>>8&255]+`-`+i[n>>16&255]+i[n>>24&255]+i[r&255]+i[r>>8&255]+i[r>>16&255]+i[r>>24&255]).toLowerCase()}function l(e,t,n){return Math.max(t,Math.min(n,e))}function u(e,t){return(e%t+t)%t}function d(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function f(e,t,n){return e===t?0:(n-e)/(t-e)}function p(e,t,n){return(1-n)*e+n*t}function m(e,t,n,r){return p(e,t,1-Math.exp(-n*r))}function h(e,t=1){return t-Math.abs(u(e,t*2)-t)}function g(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)}function _(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)}function v(e,t){return e+Math.floor(Math.random()*(t-e+1))}function y(e,t){return e+Math.random()*(t-e)}function b(e){return e*(.5-Math.random())}function x(e){e!==void 0&&(a=e);let t=a+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function S(e){return e*o}function C(e){return e*s}function w(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function T(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function E(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function D(e,t,r,i,a){let o=Math.cos,s=Math.sin,c=o(r/2),l=s(r/2),u=o((t+i)/2),d=s((t+i)/2),f=o((t-i)/2),p=s((t-i)/2),m=o((i-t)/2),h=s((i-t)/2);switch(a){case`XYX`:e.set(c*d,l*f,l*p,c*u);break;case`YZY`:e.set(l*p,c*d,l*f,c*u);break;case`ZXZ`:e.set(l*f,l*p,c*d,c*u);break;case`XZX`:e.set(c*d,l*h,l*m,c*u);break;case`YXY`:e.set(l*m,c*d,l*h,c*u);break;case`ZYZ`:e.set(l*h,l*m,c*d,c*u);break;default:n(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+a)}}function O(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function k(e,t){if(t.constructor===Float32Array)return e;let n=O(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function A(e,t){if(t.constructor===Float32Array)return e;let n=O(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}let j={DEG2RAD:o,RAD2DEG:s,generateUUID:c,clamp:l,euclideanModulo:u,mapLinear:d,inverseLerp:f,lerp:p,damp:m,pingpong:h,smoothstep:g,smootherstep:_,randInt:v,randFloat:y,randFloatSpread:b,seededRandom:x,degToRad:S,radToDeg:C,isPowerOfTwo:w,ceilPowerOfTwo:T,floorPowerOfTwo:E,setQuaternionFromProperEuler:D,normalize:A,denormalize:k};var M=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,a=e._z,o=e._order,s=Math.cos,c=Math.sin,l=s(r/2),u=s(i/2),d=s(a/2),f=c(r/2),p=c(i/2),m=c(a/2);switch(o){case`XYZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d+f*p*m;break;default:n(`Quaternion: .setFromEuler() encountered an unknown order: `+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(l(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(F.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(F.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=l(this.x,e.x,t.x),this.y=l(this.y,e.y,t.y),this.z=l(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=l(this.x,e,t),this.y=l(this.y,e,t),this.z=l(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(l(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return P.copy(this).projectOnVector(e),this.sub(P)}reflect(e){return this.sub(P.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(l(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let P=/*@__PURE__*/ new N,F=/*@__PURE__*/ new M;function I(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,((t^=t<<5)>>>0)/4294967296)}function L(e,t){let n=new Float32Array(t*t),r=new Int32Array(t*t).fill(-1),i=new Uint8Array(t*t),a=[],o=e=>{a.push(e);for(let e=a.length-1;e>0;){let t=e-1>>1;if(n[a[t]]<=n[a[e]])break;[a[t],a[e]]=[a[e],a[t]],e=t}},s=()=>{let e=a[0],t=a.pop();if(a.length){a[0]=t;for(let e=0;;){let t=2*e+1,r=t+1,i=e;if(t<a.length&&n[a[t]]<n[a[i]]&&(i=t),r<a.length&&n[a[r]]<n[a[i]]&&(i=r),i===e)break;[a[i],a[e]]=[a[e],a[i]],e=i}}return e};for(let r=(t-1)*t;r<t*t;r++)n[r]=e[r],i[r]=1,o(r);let c=new Int32Array(t*t),l=0;for(;a.length;){let a=s();c[l++]=a;let u=a%t,d=a/t|0;for(let s=-1;s<=1;s++)for(let c=-1;c<=1;c++){let l=u+c,f=d+s;if(l<0||f<0||l>=t||f>=t)continue;let p=f*t+l;i[p]||(i[p]=1,n[p]=Math.max(e[p],n[a]+.001),r[p]=a,o(p))}}return{level:n,next:r,order:c}}function R(e,t){let{next:n,order:r}=L(e,t),i=new Uint32Array(t*t).fill(1),a=t/256,o=Math.round(6*a),s=0,c=Math.floor(t/2)*(t+1);for(let l=r.length-1;l>=0;l--){let u=r[l],d=u%t/a,f=Math.floor(u/t)/a;if(n[u]>=0&&(i[n[u]]+=i[u]),d<24||d>232||f<125||f>188)continue;let p=Math.min(e[u-o],e[u+o])-e[u],m=1+Math.max(0,Math.min(1.5,p)),h=i[u]*m/(1+((d-128)/84)**2+((f-159)/24)**2);h>s&&(s=h,c=u)}return{x:c%t,y:Math.floor(c/t)}}function z(e,t,n){let r=(e-1)/2,i=1/0,a=-1;for(let o=0;o<n.length;o++){let s=o%e,c=Math.floor(o/e);if(n[o]<.35||c<e*.48||c>e*.74)continue;let l=(s-r)**2+8*(c-.61*e)**2+.42*(s-t)**2;l<i&&(i=l,a=o)}return a}function B(e,t,n,r,i,a,o){let s=e.clone().add(e.clone().set(10,39,156)),c=e.clone();if(!t.length)return{eye:s,target:c};let l=t[0].clone(),u=t[0].clone();for(let e of t)l.min(e),u.max(e);let d=l.lerp(u,.5);d.y=e.y;let f=i*a/2,p=i*(1+o)/2,m=Math.max(1,r/2-29),h=Math.max(40,p-114),g=Math.max(40,p-42),_=1/0;function v(r,i,a){let o=e.clone().setFromSphericalCoords(1,Math.PI/2-a,i),l=e.clone().set(Math.cos(i),0,-Math.sin(i)),u=e.clone().crossVectors(o,l),d=161.1,p=t.map(e=>{let t=e.clone().sub(r),n=t.dot(l),i=t.dot(u),a=t.dot(o);return d=Math.max(d,a+f*Math.max(Math.abs(n)/m,i/h,-i/g)),t.set(n,i,a)}),v=d+33*Math.abs(i-.064)+85*(a-.245)+.28*e.distanceTo(r);if(v>=_)return;let y=r.clone().addScaledVector(o,d);for(let[e,r]of p.entries()){let i=t[e];r.multiplyScalar(f/(d-r.z)).setZ(0);for(let t=0;t<e;t++)v+=Math.max(0,36-r.distanceTo(p[t]))*9;let a=y.clone().sub(i).normalize();for(let e=1;e<d+256&&i.y+a.y*e<62;e++)if(n(i.x+e*a.x,i.z+e*a.z)>i.y+e*a.y-.5){v+=300;break}}v<_&&(_=v,s.copy(y),c.copy(r))}v(e,.064,.245);for(let e of[.245,.36,.5,.67])for(let t=-10;t<=10;t++)v(d,.064+t*.16,e);return{eye:s,target:c}}function V(e){let t=e/(e+820),n=e/(e+15500);return{tilt:1.01-.173*t-.34*n,radius:422-78*t-206*n}}function H(e,t){let n=e.x-t.x,r=e.z-t.z;return{yaw:Math.atan2(n,r),x:t.x,z:t.z,distance:Math.hypot(n,e.y-t.y,r)}}function U(e,t){let{tilt:n,radius:r}=V(e),i=t?.yaw??.064,a=Math.min(1,Math.max(0,(e-1100)/3e4)),o=a*(1.35-.35*a),s=.6+.4*o,c=24*Math.sin(o*Math.PI*2.1),l=-23*Math.sin(o*Math.PI*1.3),u=(t?.x??0)*s+Math.cos(i)*c-Math.sin(i)*l,d=(t?.z??0)*s-Math.sin(i)*c-Math.cos(i)*l,f=t?Math.max(r,t.distance+16):r,p=Math.cos(n)*f;return{x:Math.sin(i)*p,y:12+Math.sin(n)*f,z:Math.cos(i)*p,cx:u,cz:d}}function W(e,t,{key:n,basin:r,pitch:i,bearing:a}){let o=Math.min(1.9,Math.max(.51,t.width/t.height)),s=Math.min(124e4,Math.max(72e4,t.width*t.height)),c=Math.round(Math.min(1440,Math.sqrt(s/o))),l=Math.round(c*o);e.width=l,e.height=c;let u=e.getContext(`webgl2`,{antialias:!1,alpha:!0});if(!u)return;let d=u.createProgram();for(let[e,t]of[[u.VERTEX_SHADER,`
      void main() {
        vec2 p = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
        gl_Position = vec4(p, 0., 1.);
      }`],[u.FRAGMENT_SHADER,`
      precision highp float;
      uniform sampler2D field, relief;
      uniform vec2 size;
      uniform vec3 sun, shade, beam;
      uniform float layer;
      uniform bool bake;
      out vec4 color;

      float noise3(vec3 p) {
        vec3 f=fract(p), i=floor(p);
        f=f*f*(3.-2.*f);
        vec2 v=texture(field,(i.xy+f.xy+vec2(37.,17.)*i.z+.5)/256.).rg;
        return mix(v.r,v.g,f.z)-.5;
      }
      float n(vec2 p) { return noise3(vec3(p,0.)); }
      const mat2 turn=mat2(.816,.578,-.578,.816);
      // Rounded lobes rise out of a shared, wind-sheared cloud body.
      // Break their silhouettes with smaller eddies only at the surface.
      float billow(vec2 p) {
        vec2 cell=floor(p), f=fract(p);
        float d=1.;
        for(int i=0;i<4;i++) {
          vec2 corner=vec2(i&1,i>>1);
          vec2 offset=texture(field,(cell+corner+.5)/256.).rg-.5;
          vec2 v=corner+offset*.69-f;
          d=min(d,dot(v,v));
        }
        return sqrt(max(.0,1.-1.52*d))-.72;
      }
      float heightAt(vec2 p) {
        p=turn*p;
        p.x*=.83;
        vec2 curl=vec2(n(p*2.03),n(turn*p*2.03+43.))*.19
                 +vec2(n(p*6.2),n(turn*p*6.2+90.))*.072
                 +vec2(n(p*17.),n(turn*p*17.+81.))*.029;
        vec2 q=p+curl;
        float h=.76*n(turn*q)+.38*n(q*2.12);
        float folds=billow(q*3.3)*.25+billow(turn*q*8.45)*.115;
        h+=folds+.105*n(q*12.4)+.062*n(turn*q*27.)+.029*n(p*61.)+.016*n(turn*p*109.);
        return .485+.50*h;
      }
      void main() {
        vec2 uv=gl_FragCoord.xy/size;
        float span=max(size.x,size.y);
        if(bake) {
          vec2 p=(gl_FragCoord.xy-size*.5)/span*4.28 + layer*vec2(5.9,9.4)+vec2(2.,1.);
          color=vec4(heightAt(p),0.,0.,1.);
          return;
        }
        float z=texture(relief,uv).r;
        vec2 ray=sun.xy*span/size;
        float cover=smoothstep(.46,.82,texture(relief,uv+ray*.082).r)*.16;
        vec4 under=vec4(.058,.094,.17,1.)*cover;
        float d=z-.487-.027*layer;
        // One broken front shared across altitudes. The thickest towers
        // gather at the sides and thin out over the approaching river.
        d+=.235*(abs(uv.x-.52)-.29)+.054*(uv.y-.48);
        if(d<-.072){ color=under; return; }
        // Sample the path to the sun once. Each point on the camera ray
        // sees a different amount of that column above it.
        vec4 column;
        column.x=texture(relief,uv+ray*.003).r-z-.003*sun.z;
        column.y=texture(relief,uv+ray*.012).r-z-.012*sun.z;
        column.z=texture(relief,uv+ray*.037).r-z-.037*sun.z;
        column.w=texture(relief,uv+ray*.094).r-z-.094*sun.z;
        float veil=texture(relief,uv+ray*.186).r-z-.186*sun.z;
        // Compare the lit shoulder and the lee side at two scales.
        float facing=texture(relief,uv-ray*.012).r-texture(relief,uv+ray*.012).r;
        facing+=.45*(texture(relief,uv-ray*.033).r-texture(relief,uv+ray*.033).r);
        float bounce=smoothstep(-.075,.096,facing);
        float glow=exp(-2.5*length(uv-vec2(.5+sun.x,.96)));
        float rim=exp(-max(d,0.)*21.);
        vec3 q=vec3(gl_FragCoord.xy/span*62.,z*5.+layer*14.);
        vec2 slant=(uv-vec2(.5,.17))*vec2(size.x,size.y)/span;
        vec4 fog=vec4(0.);
        for(int i=0;i<8;i++) {
          float t=float(i)*.027-.063;
          // Project the ray through the cloud instead of sampling
          // a fixed vertical column of detail at every altitude.
          vec3 p=q+vec3(slant*12.,-11.)*t;
          float f=noise3(p)+.48*noise3(p*2.31)+.24*noise3(p*5.11);
          float density=smoothstep(-.038,.039,t+.046*f)*smoothstep(-.023,.027,d-t+.025*f);
          float extinction=1.-exp(-density*.73);
          vec4 depth=smoothstep(vec4(-.021),vec4(.079),column+t-.022*f);
          float optical=dot(depth,vec4(.32,.64,1.34,1.68))+smoothstep(-.1,.1,veil+t);
          float light=.68*exp(-optical)+.365*exp(-.36*optical);
          float skylight=smoothstep(.29,.74,z-t);
          vec3 rgb=shade+vec3(.125,.15,.178)*skylight+beam*(light*(.49+.43*bounce)+.026)
                   +(.32*rim+glow)*light*vec3(.66,.34,.10);
          fog+=(1.-fog.a)*extinction*vec4(rgb,1.);
        }
        color=vec4(min(fog.rgb,vec3(fog.a)),fog.a)+under*(1.-fog.a);
      }`]]){let n=u.createShader(e);u.shaderSource(n,`#version 300 es
`+t),u.compileShader(n),u.attachShader(d,n),u.deleteShader(n)}u.linkProgram(d);let f=I(n^1624733),p=/* @__PURE__ */ new Uint8Array(131072);for(let e=0;e<p.length;e+=2)p[e]=f()*256;for(let e=0;e<65536;e++){let t=e+37&255,n=(e>>8)+17&255;p[2*e+1]=p[2*(n*256+t)]}let m=u.createTexture();u.bindTexture(u.TEXTURE_2D,m),u.texImage2D(u.TEXTURE_2D,0,u.RG8,256,256,0,u.RG,u.UNSIGNED_BYTE,p),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR);let h=u.createFramebuffer();u.activeTexture(u.TEXTURE1);let g=u.createTexture();if(u.bindTexture(u.TEXTURE_2D,g),u.texImage2D(u.TEXTURE_2D,0,u.R8,l,c,0,u.RED,u.UNSIGNED_BYTE,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.bindFramebuffer(u.FRAMEBUFFER,h),u.framebufferTexture2D(u.FRAMEBUFFER,u.COLOR_ATTACHMENT0,u.TEXTURE_2D,g,0),!u.getProgramParameter(d,u.LINK_STATUS)||u.checkFramebufferStatus(u.FRAMEBUFFER)!==u.FRAMEBUFFER_COMPLETE)return;u.useProgram(d);let _=e=>u.getUniformLocation(d,e);u.uniform2f(_(`size`),l,c),u.uniform3f(_(`sun`),a,1,i),u.uniform3fv(_(`shade`),r?[.192,.168,.211]:[.125,.208,.291]),u.uniform3fv(_(`beam`),r?[1.057,.836,.665]:[1.03,.91,.739]),u.uniform1i(_(`relief`),1);let v=[];for(let t=0;t<3;t++)u.uniform1f(_(`layer`),t),u.bindTexture(u.TEXTURE_2D,null),u.bindFramebuffer(u.FRAMEBUFFER,h),u.uniform1i(_(`bake`),1),u.drawArrays(u.TRIANGLES,0,3),u.bindFramebuffer(u.FRAMEBUFFER,null),u.bindTexture(u.TEXTURE_2D,g),u.uniform1i(_(`bake`),0),u.drawArrays(u.TRIANGLES,0,3),v.push(e.transferToImageBitmap());return u.activeTexture(u.TEXTURE0),u.deleteFramebuffer(h),u.deleteTexture(g),u.deleteTexture(m),u.deleteProgram(d),v}function G({key:e,basin:t,pitch:n,bearing:r}){let i=1152,a=new ImageData(576,i),o=new Float32Array(576*i);K(o,576,i,7,I(e^4861465));let s=27648,c=new Float32Array(o.length+s);for(let e=0;e<i;e++){let t=576*(1151-Math.abs(1151-e-93)),n=576*(1151-Math.abs(1151-e-227)),r=e<768?.78:.42;for(let i=0;i<576;i++){let a=Math.max(0,Math.min(575,Math.round(i+33*o[t+i]))),l=Math.max(0,Math.min(1151,Math.round(e+31*o[n+i]))),u=e*576+i,d=l*576+a;c[s+u]=Math.max(0,(19+83*o[d]+22*o[u])*r)}}let l=a.data,[u,d,f,p]=[3,9,22,47].map(e=>Math.round(e*r)-576*e);for(let e=s;e<c.length;e++){let r=c[e];if(r===0)continue;let i=c[e+u]-r-n*3,a=c[e+d]-r-n*9,o=c[e+f]-r-n*22,m=c[e+p]-r-n*47,h=Math.max(0,i,a,o,m),g=.44*Math.max(0,a+12)+.36*Math.max(0,o+12)+.2*Math.max(0,m+12),_=.28/(1+h*.54)+.72/(1+g*.34),v=Math.min(1,_+Math.min(.19,Math.max(-.1,-i*.031))),y=Math.max(0,1-r/36)*_;l[4*(e-s)]=(t?76:46)+v*207+y*98,l[4*(e-s)+1]=(t?76:85)+v*159+y*41,l[4*(e-s)+2]=(t?106:140)+v*92+y*9,l[4*(e-s)+3]=255*r*r/(r*r+234)}return a}function K(e,t,n,r,i){for(let a=r,o=1;a>=0;a--,o*=.61){let r=1<<a,s=Math.ceil(t/r)+1,c=new Float32Array(s*(Math.ceil(n/r)+1));for(let e=0;e<c.length;e++)c[e]=i()-.5;let l=new Float32Array(r);for(let e=0;e<r;e++){let t=e/r;l[e]=t*t*(3-2*t)}let u=new Float32Array(s);for(let i=0;i<n;i++){let n=(i>>a)*s,d=l[i&r-1];for(let e=0;e<s;e++){let t=c[n+e];u[e]=o*(t+(c[n+e+s]-t)*d)}for(let n=0;n<t;n++){let o=n>>a;e[i*t+n]+=u[o]+(u[o+1]-u[o])*l[n&r-1]}}}}function q({key:e,basin:t,bearing:n,balance:i,warmth:a},o,s){let c=n*585,u=Float32Array.from({length:65536},I(e^272300)),d=e=>o[Math.floor(s*.23)*s+Math.floor(s*e)],f=d(.24)*1.73+d(.72),p=Math.sin(f),m=c-162+44*p,h=c+176+33*Math.cos(f);function _(e,t){let n=Math.floor(e),i=Math.floor(t),a=n&255,o=n+1&255,s=(i&255)*256,c=(i+1&255)*256,{smoothstep:l,lerp:d}=r,f=l(e-n,0,1),p=l(t-i,0,1);return 2*d(d(u[s+a],u[s+o],f),d(u[c+a],u[c+o],f),p)-1}return{noise:_,ridgeHeight:function(e,n,r){let o=g(r,35,670),s=.5+.5*_(e*.0051,n*.0069),u=(t,r,i,a)=>{let o=l((e-t)/i,-1.5,1.5),s=(n-r+.29*(e-t))/157,c=Math.sqrt(o*o*(.94+.26*Math.sign(t)*o)+s*s*1.08),u=Math.max(0,1-c);return a*u*(1.14-.06*u)},d=(n<-190?Math.max(u(m,-426,153+28*p,92+42*i),u(m-83,-440,141,65+26*Math.cos(f)),u(h,-388,141-23*p,87-32*i),u(h+91,-442,141,63-20*p)):0)+g(r,115,250)*(1-g(r,300,495))*g(n,-370,-140)*g(Math.abs(e-c),32,180)*(t?81:66)*g(s,.24,.93),v=16*_(e*.009,n*.0068+37),y=e+f*2+56*s,b=n+v,x=0;for(let e=0,t=.5;e<5;e++,t*=.53){let n=1-g(r*(1<<e),760,2250);if(!n){x+=t*.61;continue}x+=t*(.61+n*(.39-Math.abs(_(y*.0102,b*.0117))));let i=y*1.63-b*1.17;b=b*1.63+y*1.17,y=i}let S=_(e*.0047+f,n*.0045)*.56,C=_(e*.0082+S,n*.0054+S),w=Math.max(0,.55-Math.sqrt(C*C+.006+.04*o)),T=g(r,36,186),E=(45+o*74)*Math.max(0,x-.23)*(.42+.58*s)+T*w*w*(t?62:98)*(.36+s)*(1-g(d,0,86));if(t){let t=i>0?h:m,o=(t,r,i)=>{let a=(e-t)/i,o=(n-r)/i,s=Math.max(Math.abs(a+.21*o),Math.abs(o-.17*a),(Math.abs(a)+Math.abs(o))*.72);if(s>=2)return 0;let c=s+.088*_(e*.09,n*.082)+.155*_(e*.04,n*.035),l=1-g(c,.42,.54);return .36*(1-g(c,.46,1.56))+.21*(1-g(c,.72,.82))+.43*l},s=n<-205?Math.max((81+a*31)*o(t,-339,67),(102-a*39)*o(t*.55,-292,35),(77+12*p)*o(t*1.48,-352,39)):0,c=g(r,17,96)*(1-g(d,0,38)),l=27*_(e*.007-23,n*.004+S),u=Math.abs(_(e*.042+S,n*.032)),f=d*.78+E+v+c*(14+l)+(.27-u)*9*(1-g(r,300,445)),y=1+7*c+29*g(r,290,605),b=(29-8*c)*g(f,45-y,55+y)+37*g(f,87-y,96+y),x=s*(.98+.024*_(e*.108,n*.064));return 4+E*(.28+.39*c)+Math.max(x,b)}if(!d)return 4+E;let D=e+.27*n+41*s,O=Math.abs(_(D*.031,n*.011)),k=Math.abs(_(D*.083+O*.68,n*.027)),A=Math.abs(_(D*.177+k*.52,n*.056)),j=4+E+d*(.73+1.01*x-O*.61-k*.34-A*.135),M=Math.max(0,j-127);return j-.8*M*M/(M+20)}}}function J(e,t,n,{heights:r,depth:i}){let{key:a,basin:o,bearing:s,pitch:c}=n,l=e.getContext(`webgl2`,{alpha:!1,antialias:!1});if(!l)return;let u=l,d=u.createProgram();function f(e,t){let n=u.createShader(e);u.shaderSource(n,`#version 300 es
`+t),u.compileShader(n),u.attachShader(d,n),u.deleteShader(n)}f(u.VERTEX_SHADER,`
    uniform sampler2D terrain, ranges;
    uniform vec2 frame, aim;
    uniform float lens;
    uniform vec3 eye;
    out vec3 world;
    void main() {
      // A single strip, doubling back on itself at the end of each row.
      int n = textureSize(terrain, 0).x + 72;
      int row = gl_VertexID / (2*n);
      int col = (gl_VertexID/2) % n;
      ivec2 p = ivec2(row%2 == 0 ? col : n-1-col, row + gl_VertexID%2);
      vec2 base=vec2(p)-float(n-1)*.5;
      float scale=256./float(n-72);
      vec2 rim=max(abs(base)*scale-127.5,0.);
      // Widen the mesh beyond the playable grid toward the same
      // headwaters as the live camera, preserving the near seam.
      vec2 xz=base*scale+sign(base)*rim*rim*max(.43,frame.x*.37);
      float edge=max(abs(xz.x),abs(xz.y))-127.5;
      float roll=smoothstep(0.,38.,edge);
      vec2 uv=base*scale/256.+.5-sign(base)*rim*.009;
      float altitude=textureLod(terrain,uv,0.).r*60.;
      float foot=textureLod(ranges,xz/1024.+.5,0.).r*170.;
      world=vec3(xz.x,mix(altitude,foot,roll),xz.y);
      vec3 d = world - eye;
      vec3 f = normalize(vec3(aim.x,12.,aim.y) - eye);
      vec3 right = normalize(cross(f, vec3(0.,1.,0.)));
      float z = dot(d, f);
      vec2 xy = vec2(dot(d,right) / frame.x, dot(d, cross(right,f)));
      gl_Position = vec4(xy * lens + vec2(0.,frame.y*z), z - 2., z);
    }`),f(u.FRAGMENT_SHADER,`
    precision highp float;
    uniform sampler2D terrain, ranges;
    uniform vec3 eye, sun;
    uniform float age;
    in vec3 world;
    out vec4 color;

    float grain(vec2 p) { return texture(terrain, p * (112. / float(textureSize(terrain, 0).x))).a - .5; }
    float bank(vec2 p) {
      vec2 q = mat2(.78,.62,-.62,.78)*p;
      return grain(p)*.54 + grain(q*2.13)*.26 + grain(p*5.7)*.13 + grain(q*15.3)*.07;
    }
    void main() {
      vec2 p = world.xz / 256.;
      // Continue the foothills under the outer cloud banks. A warped
      // reflection of the boundary keeps long shelves from stretching.
      vec2 excess = max(abs(p)-.476,0.);
      float margin = max(excess.x,excess.y);
      vec2 uv = p+.5 - sign(p)*excess*(1.67 + .45*bank(p*.17));
      uv = clamp(uv, .012,.988);
      vec4 soil = texture(terrain, uv);
      float fleck = bank(p*.58+soil.r*.015+bank(p*.11)*.026);
      vec2 fine = uv + .002*vec2(fleck,bank(p*.94));
      soil = texture(terrain, fine);
      float height = soil.r + fleck*.09;
      float detail = grain(uv*2.7 + fleck*.014) + .52*grain(uv*6.8);
      float ridge = abs(bank(p*.74+fleck*.08));
      float gullies = smoothstep(.14,.43,height) * (ridge - .16);
      vec3 grass = ${o?`vec3(.54,.392,.285)`:`vec3(.289,.421,.211)`};
      vec3 rock = ${o?`vec3(.48,.26,.17)`:`vec3(.24,.33,.34)`};
      vec3 peaks = ${o?`vec3(.84,.51,.28)`:`vec3(.52,.58,.62)`};
      vec3 stone = mix(grass, rock, smoothstep(.08,.39,height));
      stone = mix(stone, peaks, smoothstep(.55,.87,height));
      // Recover small breaks in the slope without enlarging the height mesh.
      float relief = soil.b - .5*(textureOffset(terrain,fine,ivec2(0,-1)).b
                               + textureOffset(terrain,fine,ivec2(0, 1)).b);
      // The plain is much quieter than the headwall. Break up the
      // lighting of long rows of cells with patches of sand and meadow.
      float patchLight = bank(p*.063 + .019*fleck);
      float steep = smoothstep(.027,.19,height + patchLight*.077);
      float face = mix(.54 + patchLight*.45,soil.b + .44*relief,steep);
      float shine = smoothstep(.13,.97,face + gullies*.46 + fleck*.11);
      // Keep the alpine shoulders bright and shelter the river bends.
      float sunbreak = 1. - smoothstep(.08,.51,length(p*vec2(1.4,.8))+.18*fleck);
      vec3 ground = stone * (vec3(.3,.44,.62) + shine*vec3(1.1,.84,.52) + fleck*.29 + detail*.158);
      ground += shine*sunbreak*vec3(.19,.132,.046);
      // Cool the folds, leaving a warm ridge above each sunlit reach.
      ground *= mix(vec3(.73,.85,.97),vec3(1.16,1.09,.95),shine);
      ground += vec3(.085,.061,.027)*steep*shine*shine;
      vec3 water = ${o?`vec3(.227,.398,.412)`:`vec3(.108,.286,.302)`};
      float shore = soil.g + .053*detail;
      float channel = smoothstep(.12,.58,shore)*(1.-smoothstep(0.,.09,margin));
      ground += vec3(.13,.09,.05)*smoothstep(.25,.59,shore)*shine;
      float riffle = smoothstep(.1,.47,detail + fleck) * smoothstep(.16,.5,shore);
      vec3 stream = water + shine*.105 + fleck*.075 + detail*.046 + riffle*shine*.21;
      vec3 sight=normalize(eye-world);
      float flash=pow(max(dot(sight,normalize(vec3(-sun.x,sun.y,-sun.z))),0.),24.);
      float glint=grain(vec2(p.x*4.,p.y*13.-.14*age));
      stream+=vec3(.92,.79,.56)*flash*smoothstep(.06,.33,glint+fleck*.5)*(.25+shine);
      stream+=vec3(.12,.14,.16)*smoothstep(.29,.72,1.-sight.y);
      ground = mix(ground,stream,channel*.94);

      // The lower haze stays in the folds of the relief. Nearer clouds
      // are independent composited layers above this one draw.
      vec2 shadow = (world.xz + sun.xz*((169.-world.y)/sun.y))*.00026;
      float veil = smoothstep(-.04,.33,bank(shadow+vec2(.00061,.00019)*age) - height*.18);
      ground *= mix(vec3(1.03,.98,.95),vec3(.58,.72,.86),veil);
      vec3 haze = ${o?`vec3(.65,.49,.43)`:`vec3(.57,.69,.79)`};
      // Filter the distant normals over two samples to soften the
      // coarse survey mesh. Keep the live sun direction across the seam.
      vec2 q = world.xz/1024.+.5;
      float dx = textureOffset(ranges,q,ivec2(-1,0)).r-textureOffset(ranges,q,ivec2(1,0)).r;
      float dz = textureOffset(ranges,q,ivec2(0,-1)).r-textureOffset(ranges,q,ivec2(0,1)).r;
      vec3 normal = normalize(vec3(dx,12.8/170.,dz));
      float lit = smoothstep(-.06,.95,dot(normal,normalize(sun))+.35*fleck+.22*patchLight);
      vec3 farStone = mix(grass,rock,smoothstep(4.,47.,world.y+fleck*19.));
      farStone = mix(farStone,peaks,smoothstep(48.,98.,world.y+patchLight*32.));
      farStone *= vec3(.36,.49,.68) + lit*vec3(1.07,.81,.54) + fleck*.34 + detail*.11;
      farStone *= 1.-.23*veil;
      float surround = smoothstep(.015,.19,margin+.043*patchLight);
      ground = mix(ground,farStone,surround);
      float air = smoothstep(210.,640.,distance(world,eye));
      float mist = (.12+.23*veil+.16*patchLight)*surround;
      float fog = .027 + .08*veil + .32*air + mist;
      color = vec4(mix(ground,haze,mix(fog,1.,smoothstep(1.,1.55,margin))),1.);
    }`),u.linkProgram(d);let p=Math.sqrt(r.length),m=new Uint8ClampedArray(4*p*p),h=I(a^274632);for(let e=0;e<r.length;e++){let t=e%p,n=t>=3&&t<p-3?(r[e-1]-r[e+1]+r[e-3]-r[e+3])*p/2048:0,a=e>=3*p&&e<r.length-3*p?(r[e-p]-r[e+p]+r[e-3*p]-r[e+3*p])*p/2048:0,o=(s*n+c-a)/Math.sqrt(1+n*n+a*a);for(let n=1;n*p<=e&&n<=24;n++){let i=t+Math.round(n*s);if(i<0||i>=p)break;if(r[e-t-n*p+i]>r[e]+c*256*n/p){o*=.12;break}}m[4*e]=(r[e]+(i?.[e]??0))*255/60,m[4*e+1]=(i?.[e]??0)*530,m[4*e+2]=48+o*201,m[4*e+3]=h()*255}let{ridgeHeight:g}=q(n,r,p),_=/* @__PURE__ */ new Uint8ClampedArray(25600);for(let e=0;e<_.length;e++){let t=(e%160+.5-80)*1024/160,n=(Math.floor(e/160)+.5-80)*1024/160,r=Math.max(Math.abs(t),Math.abs(n))-127.5;r>0&&(_[e]=g(t,n,r)*255/170)}if(!u.getProgramParameter(d,u.LINK_STATUS)){console.warn(`Opening shader failed`,u.getProgramInfoLog(d));return}u.bindFramebuffer(u.FRAMEBUFFER,null),u.activeTexture(u.TEXTURE0),u.useProgram(d),u.enable(u.DEPTH_TEST),u.bindTexture(u.TEXTURE_2D,u.createTexture()),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,p,p,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(m.buffer)),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR);let v=e=>u.getUniformLocation(d,e);u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,u.createTexture()),u.texImage2D(u.TEXTURE_2D,0,u.R8,160,160,0,u.RED,u.UNSIGNED_BYTE,new Uint8Array(_.buffer)),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.LINEAR),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE),u.uniform1i(v(`ranges`),1),u.activeTexture(u.TEXTURE0);let y=v(`eye`),b=v(`aim`),x=v(`age`),S=p+72,C,w=t.start;function T(){let e=C?performance.timeOrigin+performance.now()-w:0,t=U(e,C);u.uniform1f(x,e/1e3),u.uniform3f(y,t.x+t.cx,t.y,t.z+t.cz),u.uniform2f(b,t.cx,t.cz),u.clear(u.COLOR_BUFFER_BIT|u.DEPTH_BUFFER_BIT),u.drawArrays(u.TRIANGLE_STRIP,0,2*S*(S-1))}u.uniform3f(v(`sun`),s,c,-1);function E({width:t,height:n,inset:r},i=C){C=i,e.width!==t&&(e.width=t),e.height!==n&&(e.height=n),u.viewport(0,0,t,n),u.uniform2f(v(`frame`),t/n,r),u.uniform1f(v(`lens`),1.9626/(C?1:1.22)),T()}return E(t),{resize:E,wet:function({heights:e,depth:t,frame:n},r){if(C=r,t){for(let n=0;n<e.length;n++)m[4*n]=(e[n]+t[n])*255/60,m[4*n+1]=t[n]*530;u.texSubImage2D(u.TEXTURE_2D,0,0,0,p,p,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(m.buffer)),E(n)}},draw:T,stop:()=>u.getExtension(`WEBGL_lose_context`)?.loseContext()}}function Y({heights:e,homes:t,frame:n},r,i){let a=Math.sqrt(e.length),o=256/a,s=(a-1)/2,c=e=>Math.max(0,Math.min(a-1,Math.round(e/o+s))),l=(t,n)=>e[c(n)*a+c(t)],u=z(a,i.x,r),d=u>=0?u%a:i.x,f=u>=0?Math.floor(u/a):i.y,{eye:p,target:m}=B(new N((d-s)*o,29,(f-s)*o),(t??[]).map(t=>new N((t.x-s)*o,e[t.y*a+t.x]+1.8,(t.y-s)*o)),l,n.cssWidth,n.cssHeight,1/Math.tan(27*Math.PI/180),-n.inset);return H(p,m)}self.onmessage=({data:{canvas:e,frame:t,valley:n}})=>{let r;try{r=W(e,t,n)}catch{}if(r)self.postMessage(r,r);else{let e=G(n);self.postMessage(e,[e.data.buffer])}let i,a,o=0;function s(e){e-o>=30&&(o=e,c?.draw()),requestAnimationFrame(s)}let c;self.onmessage=({data:t})=>{if(`heights`in t){if(!(c||=J(e,t.frame,n,t)))return;t.depth&&(a??=R(t.heights,Math.sqrt(t.heights.length)),c.wet(t,Y(t,t.depth,a)),i={...t,depth:t.depth},typeof requestAnimationFrame==`function`&&requestAnimationFrame(s))}else{if(!c)return;if(i&&a){let e={...i,frame:t};c.resize(t,Y(e,i.depth,a));return}c.resize(t)}if(i)self.postMessage(!0);else{try{let t=e.transferToImageBitmap();self.postMessage(t,[t])}catch{}`heights`in t&&!a&&(a=R(t.heights,Math.sqrt(t.heights.length)),self.postMessage({focus:a}))}}}})();