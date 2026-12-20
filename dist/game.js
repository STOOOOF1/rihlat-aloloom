(()=>{var hf=0,eu=1,uf=2;var Rs=1,df=2,Tr=3,rs=0,ai=1,he=2,On=0,Ar=1,be=2,iu=3,nu=4,ff=5;var Cs=100,pf=101,mf=102,gf=103,xf=104,yf=200,vf=201,_f=202,bf=203,su=204,ru=205,Mf=206,Sf=207,wf=208,Ef=209,Tf=210,Af=211,Rf=212,Cf=213,Pf=214,Ko=0,Qo=1,tl=2,or=3,el=4,il=5,nl=6,sl=7,au=0,If=1,Lf=2,yn=0,ka=1,Ha=2,Ga=3,Ps=4,Va=5,Wa=6,Xa=7;var ou=300,Is=301,Rr=302,Nl=303,Ul=304,lr=1e3,fn=1001,rl=1002,Ke=1003,Df=1004;var qa=1005;var ri=1006,Fl=1007;var zn=1008;var pi=1009,lu=1010,cu=1011,Cr=1012,Ol=1013,sn=1014,Yi=1015,We=1016,zl=1017,Bl=1018,Ls=1020,hu=35902,uu=35899,du=1021,fu=1022,rn=1023,Un=1026,Bn=1027,Pr=1028,kl=1029,as=1030,Hl=1031;var Gl=1033,$a=33776,Ya=33777,Za=33778,Ja=33779,Vl=35840,Wl=35841,Xl=35842,ql=35843,$l=36196,Yl=37492,Zl=37496,Jl=37488,jl=37489,ja=37490,Kl=37491,Ql=37808,tc=37809,ec=37810,ic=37811,nc=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,xc=36284,Ka=36285,yc=36286;var sa=2300,al=2301,Jo=2302,Vh=2303,Wh=2400,Xh=2401,qh=2402;var Nf=3200;var vc=0,Uf=1,kn="",Ge="srgb",ra="srgb-linear",aa="linear",ae="srgb";var jo=7680;var Ff=519,Of=512,zf=513,Bf=514,pu=515,kf=516,Hf=517,mu=518,gu=519,xu=35044;var yu="300 es",$i=2e3,cr=2001;function Fm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Om(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gf(){let s=oa("canvas");return s.style.display="block",s}var bd={},hr=null;function la(...s){let t="THREE."+s.shift();hr?hr("log",t,...s):console.log(t,...s)}function Vf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=Vf(s);let t="THREE."+s.shift();if(hr)hr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=Vf(s);let t="THREE."+s.shift();if(hr)hr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Qr(...s){let t=s.join(" ");t in bd||(bd[t]=!0,Ft(...s))}function Wf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Xf={[Ko]:Ko,[tl]:nl,[el]:el,[or]:il,[Qo]:Qo,[nl]:tl,[sl]:sl,[il]:or},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,ta=Math.PI/180,ur=180/Math.PI;function Hn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hi[s&255]+hi[s>>8&255]+hi[s>>16&255]+hi[s>>24&255]+"-"+hi[t&255]+hi[t>>8&255]+"-"+hi[t>>16&15|64]+hi[t>>24&255]+"-"+hi[e&63|128]+hi[e>>8&255]+"-"+hi[e>>16&255]+hi[e>>24&255]+hi[i&255]+hi[i>>8&255]+hi[i>>16&255]+hi[i>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function vu(s,t){return(s%t+t)%t}function zm(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Bm(s,t,e){return s!==t?(e-s)/(t-s):0}function ea(s,t,e){return(1-e)*s+e*t}function km(s,t,e,i){return ea(s,t,1-Math.exp(-e*i))}function Hm(s,t=1){return t-Math.abs(vu(s,t*2)-t)}function Gm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Vm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Wm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Xm(s,t){return s+Math.random()*(t-s)}function qm(s){return s*(.5-Math.random())}function $m(s){s!==void 0&&(Md=s);let t=Md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ym(s){return s*ta}function Zm(s){return s*ur}function Jm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function jm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _u(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Km(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function _c(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bu(s,t){if(t.constructor===Float32Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mu(s,t){if(t.constructor===Float32Array)return s;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var bc={DEG2RAD:ta,RAD2DEG:ur,generateUUID:Hn,clamp:jt,euclideanModulo:vu,mapLinear:zm,inverseLerp:Bm,lerp:ea,damp:km,pingpong:Hm,smoothstep:Gm,smootherstep:Vm,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:$m,degToRad:Ym,radToDeg:Zm,isPowerOfTwo:Jm,ceilPowerOfTwo:jm,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Km,normalize:Mu,denormalize:bu},Ru=class Ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;var st=Ru,Ti=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cu=class Cu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cu.prototype.isVector3=!0;var L=Cu,yh=new L,Sd=new Ti,Pu=class Pu{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],M=n[4],b=n[7],T=n[2],S=n[5],v=n[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*M+l*S,r[6]=a*g+o*b+l*v,r[1]=c*x+h*y+u*T,r[4]=c*m+h*M+u*S,r[7]=c*g+h*b+u*v,r[2]=d*x+f*y+p*T,r[5]=d*m+f*M+p*S,r[8]=d*g+f*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(t,e)),this}rotate(t){return Qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return Qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pu.prototype.isMatrix3=!0;var Wt=Pu,vh=new Wt,wd=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ed=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){let s={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(n.r=Nn(n.r),n.g=Nn(n.g),n.b=Nn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(n.r=rr(n.r),n.g=rr(n.g),n.b=rr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===kn?aa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ra]:{primaries:t,whitePoint:i,transfer:aa,toXYZ:wd,fromXYZ:Ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:wd,fromXYZ:Ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var Kt=Qm();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hs,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=oa("canvas")),Hs.width=t.width,Hs.height=t.height;let n=Hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nn(e[i]/255)*255):e[i]=Nn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(_h(n[a].image)):r.push(_h(n[a]))}else r=_h(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function _h(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var e0=0,bh=new L,Mi=class s extends pn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=fn,n=fn,r=ri,a=zn,o=rn,l=pi,c=s.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Hn(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=ou;Mi.DEFAULT_ANISOTROPY=1;var Iu=class Iu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(f+1)/2,T=(g+1)/2,S=(h+d)/4,v=(u+x)/4,_=(p+m)/4;return M>b&&M>T?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=S/i,r=v/i):b>T?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=_/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=v/r,n=_/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Iu.prototype.isVector4=!0;var _e=Iu,ll=class extends pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends Mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dl=class Dl{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),a=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,n0)}lookAt(t,e,i){let n=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Jn.crossVectors(i,Pi),Jn.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Jn.crossVectors(i,Pi)),Jn.normalize(),_o.crossVectors(Pi,Jn),n[0]=Jn.x,n[4]=_o.x,n[8]=Pi.x,n[1]=Jn.y,n[5]=_o.y,n[9]=Pi.y,n[2]=Jn.z,n[6]=_o.z,n[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],b=i[11],T=i[15],S=n[0],v=n[4],_=n[8],R=n[12],A=n[1],I=n[5],F=n[9],D=n[13],P=n[2],k=n[6],G=n[10],O=n[14],q=n[3],z=n[7],$=n[11],N=n[15];return r[0]=a*S+o*A+l*P+c*q,r[4]=a*v+o*I+l*k+c*z,r[8]=a*_+o*F+l*G+c*$,r[12]=a*R+o*D+l*O+c*N,r[1]=h*S+u*A+d*P+f*q,r[5]=h*v+u*I+d*k+f*z,r[9]=h*_+u*F+d*G+f*$,r[13]=h*R+u*D+d*O+f*N,r[2]=p*S+x*A+m*P+g*q,r[6]=p*v+x*I+m*k+g*z,r[10]=p*_+x*F+m*G+g*$,r[14]=p*R+x*D+m*O+g*N,r[3]=y*S+M*A+b*P+T*q,r[7]=y*v+M*I+b*k+T*z,r[11]=y*_+M*F+b*G+T*$,r[15]=y*R+M*D+b*O+T*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,M=o*f-c*u,b=o*d-l*u,T=a*f-c*h,S=a*d-l*h,v=a*u-o*h;return e*(x*y-m*M+g*b)-i*(p*y-m*T+g*S)+n*(p*M-x*T+g*v)-r*(p*b-x*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,M=e*l-n*a,b=e*c-r*a,T=i*l-n*o,S=i*c-r*o,v=n*c-r*l,_=h*x-u*p,R=h*m-d*p,A=h*g-f*p,I=u*m-d*x,F=u*g-f*x,D=d*g-f*m,P=y*D-M*F+b*I+T*A-S*R+v*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(o*D-l*F+c*I)*k,t[1]=(n*F-i*D-r*I)*k,t[2]=(x*v-m*S+g*T)*k,t[3]=(d*S-u*v-f*T)*k,t[4]=(l*A-a*D-c*R)*k,t[5]=(e*D-n*A+r*R)*k,t[6]=(m*b-p*v-g*M)*k,t[7]=(h*v-d*b+f*M)*k,t[8]=(a*F-o*A+c*_)*k,t[9]=(i*A-e*F-r*_)*k,t[10]=(p*S-x*b+g*y)*k,t[11]=(u*b-h*S-f*y)*k,t[12]=(o*R-a*I-l*_)*k,t[13]=(e*I-i*R+n*_)*k,t[14]=(x*M-p*T-m*y)*k,t[15]=(h*T-u*M+d*y)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,M=l*h,b=l*u,T=i.x,S=i.y,v=i.z;return n[0]=(1-(x+g))*T,n[1]=(f+b)*T,n[2]=(p-M)*T,n[3]=0,n[4]=(f-b)*S,n[5]=(1-(d+g))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(p+M)*v,n[9]=(m-y)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gs.set(n[0],n[1],n[2]).length(),o=Gs.set(n[4],n[5],n[6]).length(),l=Gs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,u=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,e.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=$i,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===$i)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===cr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=$i,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===$i)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===cr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Dl.prototype.isMatrix4=!0;var se=Dl,Gs=new L,ji=new se,i0=new L(0,0,0),n0=new L(1,1,1),Jn=new L,_o=new L,Pi=new L,Td=new se,Ad=new Ti,Li=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Td,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,Rd=new L,Vs=new Ti,Rn=new se,bo=new L,Gr=new L,r0=new L,a0=new Ti,Cd=new L(1,0,0),Pd=new L(0,1,0),Id=new L(0,0,1),Ld={type:"added"},o0={type:"removed"},Ws={type:"childadded",child:null},Mh={type:"childremoved",child:null},Ve=class s extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Li,i=new Ti,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new se},normalMatrix:{value:new Wt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Cd,t)}rotateY(t){return this.rotateOnAxis(Pd,t)}rotateZ(t){return this.rotateOnAxis(Id,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cd,t)}translateY(t){return this.translateOnAxis(Pd,t)}translateZ(t){return this.translateOnAxis(Id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Gr,bo,this.up):Rn.lookAt(bo,Gr,this.up),this.quaternion.setFromRotationMatrix(Rn),n&&(Rn.extractRotation(n.matrixWorld),Vs.setFromRotationMatrix(Rn),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new L(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},l0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Sh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=vu(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Sh(a,r,t+1/3),this.g=Sh(a,r,t),this.b=Sh(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Kt.workingToColorSpace(ui.copy(this),t),Math.round(jt(ui.r*255,0,255))*65536+Math.round(jt(ui.g*255,0,255))*256+Math.round(jt(ui.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,r=ui.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=Ge){Kt.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Mo);let i=ea(jn.h,Mo.h,e),n=ea(jn.s,Mo.s,e),r=ea(jn.l,Mo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new rt;rt.NAMES=qf;var ua=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new rt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},da=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ki=new L,Cn=new L,wh=new L,Pn=new L,Xs=new L,qs=new L,Dd=new L,Eh=new L,Th=new L,Ah=new L,Rh=new _e,Ch=new _e,Ph=new _e,Dn=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ki.subVectors(t,e),n.cross(Ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ki.subVectors(n,e),Cn.subVectors(i,e),wh.subVectors(t,e);let a=Ki.dot(Ki),o=Ki.dot(Cn),l=Ki.dot(wh),c=Cn.dot(Cn),h=Cn.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,i),Ph.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ph,r.z),a}static isFrontFacing(t,e,i,n){return Ki.subVectors(i,e),Cn.subVectors(t,e),Ki.cross(Cn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),Ki.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Xs.subVectors(n,i),qs.subVectors(r,i),Eh.subVectors(t,i);let l=Xs.dot(Eh),c=qs.dot(Eh);if(l<=0&&c<=0)return e.copy(i);Th.subVectors(t,n);let h=Xs.dot(Th),u=qs.dot(Th);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Xs,a);Ah.subVectors(t,r);let f=Xs.dot(Ah),p=qs.dot(Ah);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(qs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Dd.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Dd,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vr),wo.subVectors(this.max,Vr),$s.subVectors(t.a,Vr),Ys.subVectors(t.b,Vr),Zs.subVectors(t.c,Vr),Kn.subVectors(Ys,$s),Qn.subVectors(Zs,Ys),vs.subVectors($s,Zs);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-vs.z,vs.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,vs.z,0,-vs.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-vs.y,vs.x,0];return!Ih(e,$s,Ys,Zs,wo)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,$s,Ys,Zs,wo))?!1:(Eo.crossVectors(Kn,Qn),e=[Eo.x,Eo.y,Eo.z],Ih(e,$s,Ys,Zs,wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new L,new L,new L,new L,new L,new L,new L,new L],Qi=new L,So=new mn,$s=new L,Ys=new L,Zs=new L,Kn=new L,Qn=new L,vs=new L,Vr=new L,wo=new L,Eo=new L,_s=new L;function Ih(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){_s.fromArray(s,r);let o=n.x*Math.abs(_s.x)+n.y*Math.abs(_s.y)+n.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ze=new L,To=new st,c0=0,Re=class extends pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.array)}};var fa=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pa=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},h0=new mn,Wr=new L,Lh=new L,gn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):h0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Wr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Lh)),this.expandByPoint(Wr.copy(t.center).sub(Lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},u0=0,qi=new se,Dh=new Ve,Js=new L,Ii=new mn,Xr=new mn,je=new L,ce=class s extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fm(t)?pa:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,e,i){return qi.makeTranslation(t,e,i),this.applyMatrix4(qi),this}scale(t,e,i){return qi.makeScale(t,e,i),this.applyMatrix4(qi),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(Ii.min,Xr.min),Ii.expandByPoint(je),je.addVectors(Ii.max,Xr.max),Ii.expandByPoint(je)):(Ii.expandByPoint(Xr.min),Ii.expandByPoint(Xr.max))}Ii.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)je.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),je.add(Js)),n=Math.max(n,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Re(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new L,l[R]=new L;let h=new L,u=new L,d=new L,f=new st,p=new st,x=new st,m=new L,g=new L;function y(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[R].add(m),o[A].add(m),o[I].add(m),l[R].add(g),l[A].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let I=M[R],F=I.start,D=I.count;for(let P=F,k=F+D;P<k;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new L,T=new L,S=new L,v=new L;function _(R){S.fromBufferAttribute(n,R),v.copy(S);let A=o[R];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),T.crossVectors(v,A);let F=T.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,F)}for(let R=0,A=i.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Nd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var bi=new L,pr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?_c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){la("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){la("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.data.array)}},Nh=new L,d0=new L,f0=new Wt,tn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Nh.subVectors(i,e).cross(d0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Nh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||f0.getNormalMatrix(t),n=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p0=0,en=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Ar,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new tn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=class extends en{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,qr=new L,Ks=new L,Qs=new L,tr=new st,$r=new st,$f=new se,Ao=new L,Yr=new L,Ro=new L,Ud=new st,Uh=new st,Fd=new st,Di=class extends Ve{constructor(t=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ma(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new pr(i,3,0,!1)),js.setAttribute("uv",new pr(i,2,3,!1))}this.geometry=js,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),$f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Co(Ao.set(-.5,-.5,0),Qs,a,Ks,n,r),Co(Yr.set(.5,-.5,0),Qs,a,Ks,n,r),Co(Ro.set(.5,.5,0),Qs,a,Ks,n,r),Ud.set(0,0),Uh.set(1,0),Fd.set(1,1);let o=t.ray.intersectTriangle(Ao,Yr,Ro,!1,qr);if(o===null&&(Co(Yr.set(-.5,.5,0),Qs,a,Ks,n,r),Uh.set(0,1),o=t.ray.intersectTriangle(Ao,Ro,Yr,!1,qr),o===null))return;let l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:Dn.getInterpolation(qr,Ao,Yr,Ro,Ud,Uh,Fd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Co(s,t,e,i,n,r){tr.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?($r.x=r*tr.x-n*tr.y,$r.y=n*tr.x+r*tr.y):$r.copy(tr),s.copy(t),s.x+=$r.x,s.y+=$r.y,s.applyMatrix4($f)}var Ln=new L,Fh=new L,Po=new L,Io=new L,mr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Fh.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Io.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Po),o=Io.dot(this.direction),l=-Io.dot(Po),c=Io.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Fh).addScaledVector(Po,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);let i=Ln.dot(this.direction),n=Ln.dot(Ln)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,_,R,A,I,F,D,P,k,G,O,q;if(b>=T&&b>=S?(R=l,F=u,k=p,q=g,l>=0?(v=c,_=h,A=d,I=f,D=x,P=m,G=y,O=M):(v=h,_=c,A=f,I=d,D=m,P=x,G=M,O=y)):T>=S?(R=c,F=d,k=x,q=y,c>=0?(v=h,_=l,A=f,I=u,D=m,P=p,G=M,O=g):(v=l,_=h,A=u,I=f,D=p,P=m,G=g,O=M)):(R=h,F=f,k=m,q=M,h>=0?(v=l,_=c,A=u,I=d,D=p,P=x,G=g,O=y):(v=c,_=l,A=d,I=u,D=x,P=p,G=y,O=g)),R===0)return null;let z=v/R,$=_/R,N=1/R,it=A-z*F,At=I-$*F,J=D-z*k,xt=P-$*k,bt=G-z*q,Pt=O-$*q,Mt=bt*xt-Pt*J,Gt=it*Pt-At*bt,Ce=J*At-xt*it;if(n){if(Mt<0||Gt<0||Ce<0)return null}else if((Mt<0||Gt<0||Ce<0)&&(Mt>0||Gt>0||Ce>0))return null;let Bt=Mt+Gt+Ce;if(Bt===0)return null;let fe=N*(Mt*F+Gt*k+Ce*q);return(Bt>0?fe<0:fe>0)?null:this.at(fe/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class extends en{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new se,bs=new mr,Lo=new gn,zd=new L,Do=new L,No=new L,Uo=new L,Oh=new L,Fo=new L,Bd=new L,Oo=new L,ct=class extends Ve{constructor(t=new ce,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Oh.fromBufferAttribute(u,t),a?Fo.addScaledVector(Oh,h):Fo.addScaledVector(Oh.sub(e),h))}e.add(Fo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Lo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Lo,zd)===null||bs.origin.distanceToSquared(zd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,T=M;b<T;b+=3){let S=o.getX(b),v=o.getX(b+1),_=o.getX(b+2);n=zo(this,g,t,i,c,h,u,S,v,_),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);n=zo(this,a,t,i,c,h,u,y,M,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,T=M;b<T;b+=3){let S=b,v=b+1,_=b+2;n=zo(this,g,t,i,c,h,u,S,v,_),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,b=m+2;n=zo(this,a,t,i,c,h,u,y,M,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function m0(s,t,e,i,n,r,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===rs,o),l===null)return null;Oo.copy(o),Oo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Oo);return c<e.near||c>e.far?null:{distance:c,point:Oo.clone(),object:s}}function zo(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Do),s.getVertexPosition(l,No),s.getVertexPosition(c,Uo);let h=m0(s,t,e,i,Do,No,Uo,Bd);if(h){let u=new L;Dn.getBarycoord(Bd,Do,No,Uo,u),n&&(h.uv=Dn.getInterpolatedAttribute(n,o,l,c,u,new st)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=Dn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Dn.getNormal(Do,No,Uo,d.normal),h.face=d,h.barycoord=u}return h}var Ss=class extends Mi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends Re{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new se,kd=new se,Bo=[],Hd=new mn,g0=new se,Zr=new ct,Jr=new gn,ga=class extends ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,g0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Hd.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Jr.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,er),kd.multiplyMatrices(i,er),Zr.matrixWorld=kd,Zr.raycast(t,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,e.push(l)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(n*this.count),n,this.count,Pr,Yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ms=new gn,x0=new st(.5,.5),ko=new L,es=class{constructor(t=new tn,e=new tn,i=new tn,n=new tn,r=new tn,a=new tn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],b=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-p,T-y).normalize(),n[1].setComponents(c+a,f+h,g+p,T+y).normalize(),n[2].setComponents(c+o,f+u,g+x,T+M).normalize(),n[3].setComponents(c-o,f-u,g-x,T-M).normalize(),i)n[4].setComponents(l,d,m,b).normalize(),n[5].setComponents(c-l,f-d,g-m,T-b).normalize();else if(n[4].setComponents(c-l,f-d,g-m,T-b).normalize(),e===$i)n[5].setComponents(c+l,f+d,g+m,T+b).normalize();else if(e===cr)n[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=x0.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ko.x=n.normal.x>0?t.max.x:t.min.x,ko.y=n.normal.y>0?t.max.y:t.min.y,ko.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new se,hl=class s{constructor(){this.coordinateSystem=$i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new es),i[n].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new es),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var xr=class extends en{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ul=new L,dl=new L,Vd=new se,jr=new mr,Ho=new gn,zh=new L,Wd=new L,fl=class extends Ve{constructor(t=new ce,e=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)ul.fromBufferAttribute(e,n-1),dl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ul.distanceTo(dl);t.setAttribute("lineDistance",new zt(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(n),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;Vd.copy(n).invert(),jr.copy(t.ray).applyMatrix4(Vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=Go(this,t,jr,l,g,y,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Go(this,t,jr,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Go(this,t,jr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Go(this,t,jr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Go(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(ul.fromBufferAttribute(o,n),dl.fromBufferAttribute(o,r),e.distanceSqToSegment(ul,dl,zh,Wd)>i)return;zh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:Wd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Xd=new L,qd=new L,xa=class extends fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Xd.fromBufferAttribute(e,n),qd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new zt(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pl=class extends en{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$d=new se,$h=new mr,Vo=new gn,Wo=new L,ya=class extends Ve{constructor(t=new ce,e=new pl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(n),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;$d.copy(n).invert(),$h.copy(t.ray).applyMatrix4($d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Wo.fromBufferAttribute(u,m),Yd(Wo,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Wo.fromBufferAttribute(u,p),Yd(Wo,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yd(s,t,e,i,n,r,a){let o=$h.distanceSqToPoint(s);if(o<e){let l=new L;$h.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var va=class extends Mi{constructor(t=[],e=Is,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ws=class extends Mi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Mi{constructor(t,e,i=sn,n,r,a,o=Ke,l=Ke,c,h=Un,u=1){if(h!==Un&&h!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends Fn{constructor(t,e=sn,i=Is,n,r,a=Ke,o=Ke,l,c=Un){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},de=class s extends ce{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function p(x,m,g,y,M,b,T,S,v,_,R){let A=b/v,I=T/_,F=b/2,D=T/2,P=S/2,k=v+1,G=_+1,O=0,q=0,z=new L;for(let $=0;$<G;$++){let N=$*I-D;for(let it=0;it<k;it++){let At=it*A-F;z[x]=At*y,z[m]=N*M,z[g]=P,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(it/v),u.push(1-$/_),O+=1}}for(let $=0;$<_;$++)for(let N=0;N<v;N++){let it=d+N+k*$,At=d+N+k*($+1),J=d+(N+1)+k*($+1),xt=d+(N+1)+k*$;l.push(it,At,xt),l.push(At,J,xt),q+=6}o.addGroup(f,q,R),f+=q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class s extends ce{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,p=i*2+r,x=n+1,m=new L,g=new L;for(let y=0;y<=p;y++){let M=0,b=0,T=0,S=0;if(y<=i){let R=y/i,A=R*Math.PI/2;b=-h-t*Math.cos(A),T=t*Math.sin(A),S=-t*Math.cos(A),M=R*u}else if(y<=i+r){let R=(y-i)/r;b=-h+R*e,T=t,S=0,M=u+R*d}else{let R=(y-i-r)/i,A=R*Math.PI/2;b=h+t*Math.sin(A),T=t*Math.cos(A),S=t*Math.sin(A),M=u+d+R*u}let v=Math.max(0,Math.min(1,M/f)),_=0;y===0?_=.5/n:y===p&&(_=-.5/n);for(let R=0;R<=n;R++){let A=R/n,I=A*Math.PI*2,F=Math.sin(I),D=Math.cos(I);g.x=-T*D,g.y=b,g.z=T*F,o.push(g.x,g.y,g.z),m.set(-T*D,S,T*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+_,v)}if(y>0){let R=(y-1)*x;for(let A=0;A<n;A++){let I=R+A,F=R+A+1,D=y*x+A,P=y*x+A+1;a.push(I,F,D),a.push(F,P,D)}}}this.setIndex(a),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Si=class s extends ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class s extends ce{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function y(){let b=new L,T=new L,S=0,v=(e-t)/i;for(let _=0;_<=r;_++){let R=[],A=_/r,I=A*(e-t)+t;for(let F=0;F<=n;F++){let D=F/n,P=D*l+o,k=Math.sin(P),G=Math.cos(P);T.x=I*k,T.y=-A*i+m,T.z=I*G,u.push(T.x,T.y,T.z),b.set(k,v,G).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-A),R.push(p++)}x.push(R)}for(let _=0;_<n;_++)for(let R=0;R<r;R++){let A=x[R][_],I=x[R+1][_],F=x[R+1][_+1],D=x[R][_+1];(t>0||R!==0)&&(h.push(A,I,D),S+=3),(e>0||R!==r-1)&&(h.push(I,F,D),S+=3)}c.addGroup(g,S,0),g+=S}function M(b){let T=p,S=new st,v=new L,_=0,R=b===!0?t:e,A=b===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let F=0;F<=n;F++){let P=F/n*l+o,k=Math.cos(P),G=Math.sin(P);v.x=R*G,v.y=m*A,v.z=R*k,u.push(v.x,v.y,v.z),d.push(0,A,0),S.x=k*.5+.5,S.y=G*.5*A+.5,f.push(S.x,S.y),p++}for(let F=0;F<n;F++){let D=T+F,P=I+F;b===!0?h.push(P,P+1,D):h.push(P+1,P,D),_+=3}c.addGroup(g,_,b===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qe=class s extends Qt{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class s extends ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new L,b=new L,T=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],b),f(e[S+2],T),l(M,b,T,y)}function l(y,M,b,T){let S=T+1,v=[];for(let _=0;_<=S;_++){v[_]=[];let R=y.clone().lerp(b,_/S),A=M.clone().lerp(b,_/S),I=S-_;for(let F=0;F<=I;F++)F===0&&_===S?v[_][F]=R:v[_][F]=R.clone().lerp(A,F/I)}for(let _=0;_<S;_++)for(let R=0;R<2*(S-_)-1;R++){let A=Math.floor(R/2);R%2===0?(d(v[_][A+1]),d(v[_+1][A]),d(v[_][A])):(d(v[_][A+1]),d(v[_+1][A+1]),d(v[_+1][A]))}}function c(y){let M=new L;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let y=new L;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(b,1-T)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],b=a[y+2],T=a[y+4],S=Math.max(M,b,T),v=Math.min(M,b,T);S>.9&&v<.1&&(M<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let b=y*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function p(){let y=new L,M=new L,b=new L,T=new L,S=new st,v=new st,_=new st;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),S.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),_.set(a[A+4],a[A+5]),T.copy(y).add(M).add(b).divideScalar(3);let I=m(T);x(S,A+0,y,I),x(v,A+2,M,I),x(_,A+4,b,I)}}function x(y,M,b,T){T<0&&y.x===1&&(a[M]=y.x-1),b.x===0&&b.z===0&&(a[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Ma=class s extends yr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],a=[],o=new L,l=new se;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(jt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vr=class extends Ni{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends vr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Zd=new L,Jd=new L,Bh=new Su,kh=new Su,Hh=new Su,_r=class extends Ni{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Jd.subVectors(n[0],n[1]).add(n[0]),c=Jd);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Zd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Zd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),kh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Hh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Bh.calc(l),kh.calc(l),Hh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function y0(s,t){let e=1-s;return e*e*t}function v0(s,t){return 2*(1-s)*s*t}function _0(s,t){return s*s*t}function ia(s,t,e,i){return y0(s,t)+v0(s,e)+_0(s,i)}function b0(s,t){let e=1-s;return e*e*e*t}function M0(s,t){let e=1-s;return 3*e*e*s*t}function S0(s,t){return 3*(1-s)*s*s*t}function w0(s,t){return s*s*s*t}function na(s,t,e,i,n){return b0(s,t)+M0(s,e)+S0(s,i)+w0(s,n)}var Sa=class extends Ni{constructor(t=new st,e=new st,i=new st,n=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new st){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,n.x,r.x,a.x,o.x),na(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends Ni{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,n.x,r.x,a.x,o.x),na(t,n.y,r.y,a.y,o.y),na(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Ni{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends Ni{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Ni{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ia(t,n.x,r.x,a.x),ia(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Ni{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ia(t,n.x,r.x,a.x),ia(t,n.y,r.y,a.y),ia(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(jd(o,l.x,c.x,h.x,u.x),jd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new st().fromArray(n))}return this}},Kd=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:_r,CubicBezierCurve:Sa,CubicBezierCurve3:gl,EllipseCurve:vr,LineCurve:wa,LineCurve3:xl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:yl,SplineCurve:Ta}),vl=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kd[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Kd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Aa=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wa(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ea(this.currentPoint.clone(),new st(t,e),new st(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Sa(this.currentPoint.clone(),new st(t,e),new st(i,n),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new vr(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends Aa{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Aa().fromJSON(n))}return this}};function E0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Yf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=P0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ra(r,a,e,o,l,c,0),a}function Yf(s,t,e,i,n){let r;if(n===H0(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Qd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Qd(a/i|0,s[a],s[a+1],r);return r&&Mr(r,r.next)&&(Pa(r),r=r.next),r}function Ts(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Mr(e,e.next)||Le(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ra(s,t,e,i,n,r,a){if(!s)return;!a&&r&&U0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?A0(s,i,n,r):T0(s)){t.push(l.i,s.i,c.i),Pa(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=R0(Ts(s),t),Ra(s,t,e,i,n,r,2)):a===2&&C0(s,t,e,i,n,r):Ra(Ts(s),t,e,i,n,r,1);break}}}function T0(s){let t=s.prev,e=s,i=s.next;if(Le(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Kr(n,o,r,l,a,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function A0(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Le(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Yh(f,p,t,e,i),y=Yh(x,m,t,e,i),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=g&&b&&b.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Kr(o,h,l,u,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==n&&b!==a&&Kr(o,h,l,u,c,d,b.x,b.y)&&Le(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Kr(o,h,l,u,c,d,M.x,M.y)&&Le(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==n&&b!==a&&Kr(o,h,l,u,c,d,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function R0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Mr(i,n)&&Jf(i,e,e.next,n)&&Ca(i,n)&&Ca(n,i)&&(t.push(i.i,e.i,n.i),Pa(e),Pa(e.next),e=s=n),e=e.next}while(e!==s);return Ts(e)}function C0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z0(a,o)){let l=jf(a,o);a=Ts(a,a.next),l=Ts(l,l.next),Ra(a,t,e,i,n,r,0),Ra(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function P0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Yf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(O0(c))}n.sort(I0);for(let r=0;r<n.length;r++)e=L0(n[r],e);return e}function I0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function L0(s,t){let e=D0(s,t);if(!e)return t;let i=jf(e,s);return Ts(i,i.next),Ts(e,e.next)}function D0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Mr(s,e))return e;do{if(Mr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Zf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Ca(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&N0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function N0(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function U0(s,t,e,i){let n=s;do n.z===0&&(n.z=Yh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,F0(n)}function F0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Yh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function O0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Kr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Zf(s,t,e,i,n,r,a,o)}function z0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!B0(s,t)&&(Ca(s,t)&&Ca(t,s)&&k0(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||Mr(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Mr(s,t){return s.x===t.x&&s.y===t.y}function Jf(s,t,e,i){let n=qo(Le(s,t,e)),r=qo(Le(s,t,i)),a=qo(Le(e,i,s)),o=qo(Le(e,i,t));return!!(n!==r&&a!==o||n===0&&Xo(s,e,t)||r===0&&Xo(s,i,t)||a===0&&Xo(e,s,i)||o===0&&Xo(e,t,i))}function Xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qo(s){return s>0?1:s<0?-1:0}function B0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ca(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function k0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function jf(s,t){let e=Zh(s.i,s.x,s.y),i=Zh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qd(s,t,e,i){let n=Zh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Pa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Jh=class{static triangulate(t,e,i=2){return E0(t,e,i)}},ar=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];tf(t),ef(i,t);let a=t.length;e.forEach(tf);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,ef(i,e[l]);let o=Jh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ef(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Be=class s extends yr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ia=class s extends ce{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=jt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new st,f=new L,p=new L,x=new L,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=e;y++){let M=i+y*h*n,b=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*T,a.push(u.x,u.y,u.z),d.x=y/e,d.y=S/(t.length-1),o.push(d.x,d.y);let v=l[3*S+0]*b,_=l[3*S+1],R=l[3*S+0]*T;c.push(v,_,R)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let b=M+y*t.length,T=b,S=b+t.length,v=b+t.length+1,_=b+1;r.push(T,S,_),r.push(v,_,S)}this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("uv",new zt(o,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},xn=class s extends yr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},wi=class s extends ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let b=M*u-r;p.push(b,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,b=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;f.push(M,b,S),f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},nn=class s extends ce{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new L,p=new st;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,M=y,b=y+i+1,T=y+i+2,S=y+1;o.push(M,b,S),o.push(b,T,S)}}this.setIndex(o),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},La=class s extends ce{constructor(t=new br([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new zt(n,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(a,2));function c(h){let u=n.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;ar.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];ar.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=ar.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];n.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],M=y[0]+u,b=y[1]+u,T=y[2]+u;i.push(M,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return G0(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function G0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var we=class s extends ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,b=a+M*o,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let R=_/e,A=n+R*r;u.x=-S*Math.cos(A),u.y=T,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=h[g][y+1],b=h[g][y],T=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(M,b,S),(g!==i-1||l<Math.PI)&&f.push(b,T,S)}this.setIndex(f),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class s extends ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let y=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,y=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,b=(n+1)*x+m;l.push(g,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ds(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(nf(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(nf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function mi(s){let t={};for(let e=0;e<s.length;e++){let i=Ds(s[e]);for(let n in i)t[n]=i[n]}return t}function nf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function V0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Gn={clone:Ds,merge:mi},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends en{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(n.value);break;case"v2":this.uniforms[i].value=new st().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sr=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$t=class extends en{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _l=class extends en{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends en{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var is=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends is{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,o=2*e-i;break;case qh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:a=t,l=2*i-e;break;case qh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,b=f*m-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+M*a[l+T]+b*a[u+T];return r}},Sl=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},wl=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},El=class extends is{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,y=u[g],M=u[g+1],b=t*d+p*2,T=h[b],S=h[b+1],v=$0(i,e,y,T,n);r[p]=Kf(v,x,M,S,m)}return r}};function Kf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function q0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function $0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Kf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=q0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),$o(t.settings)&&(i.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new El(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case al:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case Vh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;$o(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;$o(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Om(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,$o(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function rf(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=al;var ns=class extends Ui{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=sa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Tl.prototype.ValueTypeName="color";var Al=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Al.prototype.ValueTypeName="number";var Rl=class extends is{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Da=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Ui{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=sa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Na=class extends wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gh=new se,af=new L,of=new L,Ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;af.setFromMatrixPosition(t.matrixWorld),e.position.copy(af),of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(of),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new L,Zo=new Ti,dn=new L,Fa=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=$i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Zo,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Yo,Zo,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ts=new L,lf=new st,cf=new st,di=class extends Fa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,lf,cf),e.subVectors(cf,lf)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var jh=class extends Ua{constructor(){super(new di(90,1,.5,500)),this.isPointLightShadow=!0}},Oa=class extends wr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},As=class extends Fa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kh=class extends Ua{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},za=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nr=-90,sr=1,Er=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new di(nr,sr,t,e);n.layers=this.layers,this.add(n);let r=new di(nr,sr,t,e);r.layers=this.layers,this.add(r);let a=new di(nr,sr,t,e);a.layers=this.layers,this.add(a);let o=new di(nr,sr,t,e);o.layers=this.layers,this.add(o);let l=new di(nr,sr,t,e);l.layers=this.layers,this.add(l);let c=new di(nr,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ll=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ba=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Y0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Y0(){this._document.hidden===!1&&this.reset()}var Eu="\\[\\]\\.:\\/",Z0=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",J0="[^"+Eu.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",Tu),K0=/(WCOD+)?/.source.replace("WCOD",J0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),eg=new RegExp("^"+j0+K0+Q0+tg+"$"),ig=["material","materials","bones","map"],Qh=class{constructor(t,e,i){let n=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Qh;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kb=new Float32Array(1);var Lu=class Lu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Lu.prototype.isMatrix2=!0;var tu=Lu;function Au(s,t,e,i){let n=ng(i);switch(e){case du:return s*t;case Pr:return s*t/n.components*n.byteLength;case kl:return s*t/n.components*n.byteLength;case as:return s*t*2/n.components*n.byteLength;case Hl:return s*t*2/n.components*n.byteLength;case fu:return s*t*3/n.components*n.byteLength;case rn:return s*t*4/n.components*n.byteLength;case Gl:return s*t*4/n.components*n.byteLength;case $a:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:case Ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(s,16)*Math.max(t,8)/4;case Vl:case Xl:return Math.max(s,8)*Math.max(t,8)/2;case $l:case Yl:case Jl:case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:case ja:case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ka:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(s){switch(s){case pi:case lu:return{byteLength:1,components:1};case Cr:case cu:case We:return{byteLength:2,components:1};case zl:case Bl:return{byteLength:2,components:4};case sn:case Ol:case Yi:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function lg(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mg=`#ifdef USE_AOMAP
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
#endif`,gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,tx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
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
#endif`,ax=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ox=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$x=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Uy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,By=`uniform vec3 color;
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
}`,ky=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:cg,alphahash_pars_fragment:hg,alphamap_fragment:ug,alphamap_pars_fragment:dg,alphatest_fragment:fg,alphatest_pars_fragment:pg,aomap_fragment:mg,aomap_pars_fragment:gg,batching_pars_vertex:xg,batching_vertex:yg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:bg,iridescence_fragment:Mg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:wg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Ag,color_fragment:Rg,color_pars_fragment:Cg,color_pars_vertex:Pg,color_vertex:Ig,common:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:zg,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:tx,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:$g,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Kg,lights_pars_begin:Qg,lights_toon_fragment:ex,lights_toon_pars_fragment:ix,lights_phong_fragment:nx,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ax,lights_fragment_begin:ox,lights_fragment_maps:lx,lights_fragment_end:cx,lightprobes_pars_fragment:hx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:xx,map_particle_pars_fragment:yx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:_x,morphinstance_vertex:bx,morphcolor_vertex:Mx,morphnormal_vertex:Sx,morphtarget_pars_vertex:wx,morphtarget_vertex:Ex,normal_fragment_begin:Tx,normal_fragment_maps:Ax,normal_pars_fragment:Rx,normal_pars_vertex:Cx,normal_vertex:Px,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Ux,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:zx,project_vertex:Bx,dithering_fragment:kx,dithering_pars_fragment:Hx,roughnessmap_fragment:Gx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Xx,shadowmap_vertex:qx,shadowmask_pars_fragment:$x,skinbase_vertex:Yx,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:jx,specularmap_fragment:Kx,specularmap_pars_fragment:Qx,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:iy,transmission_pars_fragment:ny,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:ay,worldpos_vertex:oy,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:dy,cube_frag:fy,depth_vert:py,depth_frag:my,distance_vert:gy,distance_frag:xy,equirect_vert:yy,equirect_frag:vy,linedashed_vert:_y,linedashed_frag:by,meshbasic_vert:My,meshbasic_frag:Sy,meshlambert_vert:wy,meshlambert_frag:Ey,meshmatcap_vert:Ty,meshmatcap_frag:Ay,meshnormal_vert:Ry,meshnormal_frag:Cy,meshphong_vert:Py,meshphong_frag:Iy,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Ny,meshtoon_frag:Uy,points_vert:Fy,points_frag:Oy,shadow_vert:zy,shadow_frag:By,sprite_vert:ky,sprite_frag:Hy},Et={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},_n={basic:{uniforms:mi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:mi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:mi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:mi([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:mi([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new rt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:mi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:mi([Et.points,Et.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:mi([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:mi([Et.common,Et.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:mi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:mi([Et.sprite,Et.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:mi([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:mi([Et.lights,Et.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};_n.physical={uniforms:mi([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Mc={r:0,b:0,g:0},Gy=new se,Mp=new Wt;Mp.set(-1,0,0,0,1,0,0,0,1);function Vy(s,t,e,i,n,r){let a=new rt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let b=y.backgroundBlurriness>0;M=t.get(M,b)}return M}function p(y){let M=!1,b=f(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let b=f(M);b&&b.isCubeTexture?(c===void 0&&(c=new ct(new de(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Ds(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=Kt.getTransfer(b.colorSpace)!==ae,(h!==b||u!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ct(new wi(2,2),new Ee({name:"BackgroundMaterial",uniforms:Ds(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(b.colorSpace)!==ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Mc,wu(s)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Wy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(I,F,D,P,k){let G=!1,O=u(I,P,D,F);r!==O&&(r=O,c(r.object)),G=f(I,P,D,k),G&&p(I,P,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(I,F,D,P),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,F,D,P){let k=P.wireframe===!0,G=i[F.id];G===void 0&&(G={},i[F.id]=G);let O=I.isInstancedMesh===!0?I.id:0,q=G[O];q===void 0&&(q={},G[O]=q);let z=q[D.id];z===void 0&&(z={},q[D.id]=z);let $=z[k];return $===void 0&&($=d(l()),z[k]=$),$}function d(I){let F=[],D=[],P=[];for(let k=0;k<e;k++)F[k]=0,D[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,F,D,P){let k=r.attributes,G=F.attributes,O=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let N=k[z],it=G[z];if(it===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(it=I.instanceColor)),N===void 0||N.attribute!==it||it&&N.data!==it.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function p(I,F,D,P){let k={},G=F.attributes,O=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let N=G[z];N===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(N=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(N=I.instanceColor));let it={};it.attribute=N,N&&N.data&&(it.data=N.data),k[z]=it,O++}r.attributes=k,r.attributesNum=O,r.index=P}function x(){let I=r.newAttributes;for(let F=0,D=I.length;F<D;F++)I[F]=0}function m(I){g(I,0)}function g(I,F){let D=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;D[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),k[I]!==F&&(s.vertexAttribDivisor(I,F),k[I]=F)}function y(){let I=r.newAttributes,F=r.enabledAttributes;for(let D=0,P=F.length;D<P;D++)F[D]!==I[D]&&(s.disableVertexAttribArray(D),F[D]=0)}function M(I,F,D,P,k,G,O){O===!0?s.vertexAttribIPointer(I,F,D,k,G):s.vertexAttribPointer(I,F,D,P,k,G)}function b(I,F,D,P){x();let k=P.attributes,G=D.getAttributes(),O=F.defaultAttributeValues;for(let q in G){let z=G[q];if(z.location>=0){let $=k[q];if($===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let N=$.normalized,it=$.itemSize,At=t.get($);if(At===void 0)continue;let J=At.buffer,xt=At.type,bt=At.bytesPerElement,Pt=xt===s.INT||xt===s.UNSIGNED_INT||$.gpuType===Ol;if($.isInterleavedBufferAttribute){let Mt=$.data,Gt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ce=$.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Bt=0;Bt<z.locationSize;Bt++)g(z.location+Bt,Mt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Bt=0;Bt<z.locationSize;Bt++)m(z.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Bt=0;Bt<z.locationSize;Bt++)M(z.location+Bt,it/z.locationSize,xt,N,Gt*bt,(Ce+it/z.locationSize*Bt)*bt,Pt)}else{if($.isInstancedBufferAttribute){for(let Mt=0;Mt<z.locationSize;Mt++)g(z.location+Mt,$.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Mt=0;Mt<z.locationSize;Mt++)M(z.location+Mt,it/z.locationSize,xt,N,it*bt,it/z.locationSize*Mt*bt,Pt)}}else if(O!==void 0){let N=O[q];if(N!==void 0)switch(N.length){case 2:s.vertexAttrib2fv(z.location,N);break;case 3:s.vertexAttrib3fv(z.location,N);break;case 4:s.vertexAttrib4fv(z.location,N);break;default:s.vertexAttrib1fv(z.location,N)}}}}y()}function T(){R();for(let I in i){let F=i[I];for(let D in F){let P=F[D];for(let k in P){let G=P[k];for(let O in G)h(G[O].object),delete G[O];delete P[k]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let D in F){let P=F[D];for(let k in P){let G=P[k];for(let O in G)h(G[O].object),delete G[O];delete P[k]}}delete i[I.id]}function v(I){for(let F in i){let D=i[F];for(let P in D){let k=D[P];if(k[I.id]===void 0)continue;let G=k[I.id];for(let O in G)h(G[O].object),delete G[O];delete k[I.id]}}}function _(I){for(let F in i){let D=i[F],P=I.isInstancedMesh===!0?I.id:0,k=D[P];if(k!==void 0){for(let G in k){let O=k[G];for(let q in O)h(O[q].object),delete O[q];delete k[G]}delete D[P],Object.keys(D).length===0&&delete i[F]}}}function R(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Xy(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qy(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==rn&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==pi&&v!==Yi&&!_&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:T,samples:S}}function $y(s){let t=this,e=null,i=0,n=!1,r=!1,a=new tn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,M=y*4,b=g.clippingState||null;l.value=b,b=h(p,d,M,f);for(let T=0;T!==M;++T)b[T]=e[T];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=f;M!==x;++M,b+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var eo=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new va(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new de(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:On});r.uniforms.tEquirect.value=e;let a=new ct(n,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=ri),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},tp=256,Yy=3,Zy=20,Sp=256,wp=16,Jy=3,jy=new L,Ky=new rt,wc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new ct(new de(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ky));let m=new Er(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tp,_u(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===Rr?this._setSize(t.image.length===0?tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ep(t,!1,!1),i=Math.log2(t)-Yy;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ep(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=tv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Jy)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function ep(s,t,e){return new eo(s,{minFilter:zn,generateMipmaps:t,type:We,colorSpace:ra,depthBuffer:e})}function io(s,t,e){return new Ee({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ai,blending:On,depthTest:!1,depthWrite:!1})}function Qy(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function tv(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function ev(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zy}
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
	`)}function ip(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Nl||f===Ul)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new eo(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Nl||f===Ul,x=f===Is||f===Rr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new wc(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new wc(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Nl?d.mapping=Is:f===Ul&&(d.mapping=Rr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function nv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Qr("WebGLRenderer: "+i+" extension not supported."),n}}}function sv(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?pa:fa,b=new M(Math.ceil(y/3)*6,1),T=b.array;if(x!==null){let v=x.array;g=x.version;for(let _=0,R=0;_<y;_+=3){let A=v[_+0],I=v[_+1],F=v[_+2];T[R++]=A,T[R++]=I,T[R++]=I,T[R++]=F,T[R++]=F,T[R++]=A}}else{g=m.version;for(let v=0,_=0;v<y;v+=3){let R=v+0,A=v+1,I=v+2;T[_++]=R,T[_++]=A,T[_++]=A,T[_++]=I,T[_++]=I,T[_++]=R}}b.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function rv(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function av(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ov(s,t,e){let i=new WeakMap,n=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*u),v=new ca(S,b,T,u);v.type=Yi,v.needsUpdate=!0;let _=M*4;for(let A=0;A<u;A++){let I=m[A],F=g[A],D=y[A],P=b*T*4*A;for(let k=0;k<I.count;k++){let G=k*_;f===!0&&(n.fromBufferAttribute(I,k),S[P+G+0]=n.x,S[P+G+1]=n.y,S[P+G+2]=n.z,S[P+G+3]=0),p===!0&&(n.fromBufferAttribute(F,k),S[P+G+4]=n.x,S[P+G+5]=n.y,S[P+G+6]=n.z,S[P+G+7]=0),x===!0&&(n.fromBufferAttribute(D,k),S[P+G+8]=n.x,S[P+G+9]=n.y,S[P+G+10]=n.z,S[P+G+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new st(b,T)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function lv(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var cv={[ka]:"LINEAR_TONE_MAPPING",[Ha]:"REINHARD_TONE_MAPPING",[Ga]:"CINEON_TONE_MAPPING",[Ps]:"ACES_FILMIC_TONE_MAPPING",[Wa]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[Va]:"CUSTOM_TONE_MAPPING"};function hv(s,t,e,i,n,r){let a=new Ue(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ce;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new Sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ct(h,u),f=new As(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],b=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),l!==null&&l.setSize(T,S);for(let v=0;v<M.length;v++){let _=M[v];_.setSize&&_.setSize(T,S)}},this.setEffects=function(T){M=T,b=M.length>0&&M[0].isRenderPass===!0;let S=a.width,v=a.height;M.length>0&&o===null&&(o=new Ue(S,v,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(S,v,{type:We,depthBuffer:!1,stencilBuffer:!1}));let _=n===!0&&M.some(R=>R.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new Fn(S,v),r===!0&&(c.format=Bn,c.type=Ls)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let R=0;R<M.length;R++){let A=M[R];A.setSize&&A.setSize(S,v),_&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===yn&&M.length===0)return!1;if(y=S,S!==null){let v=S.width,_=S.height;(a.width!==v||a.height!==_)&&this.setSize(v,_)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=yn,!0},this.hasRenderPass=function(){return b},this.end=function(T,S){T.toneMapping=g,m=!0;let v=a,_=o;for(let R=0;R<M.length;R++){let A=M[R];A.enabled!==!1&&(A.render(T,_,v,S),A.needsSwap!==!1&&(v=_,_=_===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,u.defines={},Kt.getTransfer(p)===ae&&(u.defines.SRGB_TRANSFER="");let R=cv[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(y),T.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ep=new Mi,Tp=new Fn(1,1),Ap=new _a(1),Rp=new ca,Cp=new cl,Pp=new va,sp=[],rp=[],ap=new Float32Array(16),op=new Float32Array(9),lp=new Float32Array(4);function Lr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=sp[n];if(r===void 0&&(r=new Float32Array(n),sp[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Tc(s,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function uv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function mv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;lp.set(i),s.uniformMatrix2fv(this.addr,!1,lp),qe(e,i)}}function gv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;op.set(i),s.uniformMatrix3fv(this.addr,!1,op),qe(e,i)}}function xv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;ap.set(i),s.uniformMatrix4fv(this.addr,!1,ap),qe(e,i)}}function yv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function _v(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Mv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function Ev(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function Ac(s){return s.version===0&&(s.compareFunction=gu,s.needsUpdate=!0),s}function Tv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ac(Tp):r=Ep,e.setTexture2D(t||r,n)}function Av(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Cp,n)}function Rv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ac(Ap):r=Pp,e.setTextureCube(t||r,n)}function Cv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Rp,n)}function Pv(s){switch(s){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return bv;case 5125:return Mv;case 36294:return Sv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Iv(s,t){s.uniform1fv(this.addr,t)}function Lv(s,t){let e=Lr(t,this.size,2);s.uniform2fv(this.addr,e)}function Dv(s,t){let e=Lr(t,this.size,3);s.uniform3fv(this.addr,e)}function Nv(s,t){let e=Lr(t,this.size,4);s.uniform4fv(this.addr,e)}function Uv(s,t){let e=Lr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Fv(s,t){let e=Lr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ov(s,t){let e=Lr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zv(s,t){s.uniform1iv(this.addr,t)}function Bv(s,t){s.uniform2iv(this.addr,t)}function kv(s,t){s.uniform3iv(this.addr,t)}function Hv(s,t){s.uniform4iv(this.addr,t)}function Gv(s,t){s.uniform1uiv(this.addr,t)}function Vv(s,t){s.uniform2uiv(this.addr,t)}function Wv(s,t){s.uniform3uiv(this.addr,t)}function Xv(s,t){s.uniform4uiv(this.addr,t)}function qv(s,t,e){let i=this.cache,n=t.length,r=Tc(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ac(Tp):a=Ep;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function $v(s,t,e){let i=this.cache,n=t.length,r=Tc(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Cp,r[a])}function Yv(s,t,e){let i=this.cache,n=t.length,r=Tc(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ac(Ap):a=Pp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Zv(s,t,e){let i=this.cache,n=t.length,r=Tc(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Rp,r[a])}function Jv(s){switch(s){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return zv;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}var Uu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},Ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function cp(s,t){s.seq.push(t),s.map[t.id]=t}function jv(s,t,e){let i=s.name,n=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),a=Du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){cp(e,c===void 0?new Uu(o,s,t):new Fu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ou(o),cp(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jv(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function hp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Kv=37297,Qv=0;function t_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var up=new Wt;function e_(s){Kt._getMatrix(up,Kt.workingColorSpace,s);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case aa:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+t_(s.getShaderSource(t),o)}else return r}function i_(s,t){let e=e_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n_={[ka]:"Linear",[Ha]:"Reinhard",[Ga]:"Cineon",[Ps]:"ACESFilmic",[Wa]:"AgX",[Xa]:"Neutral",[Va]:"Custom"};function s_(s,t){let e=n_[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new L;function r_(){Kt.getLuminanceCoefficients(Sc);let s=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function o_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function l_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function to(s){return s!==""}function fp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(s){return s.replace(c_,h_)}function h_(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(s){return s.replace(u_,d_)}function d_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function gp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var f_={[Rs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function p_(s){return f_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[Rr]:"ENVMAP_MODE_REFRACTION"};function g_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":m_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x_={[au]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function y_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":x_[s.combine]||"ENVMAP_BLENDING_NONE"}function v_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=p_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g_(e),u=y_(e),d=a_(e),f=o_(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(to).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(to).join(`
`),m.length>0&&(m+=`
`)):(x=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==yn?s_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,i_("linearToOutputTexel",e.outputColorSpace),r_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),a=zu(a),a=fp(a,e),a=pp(a,e),o=zu(o),o=fp(o,e),o=pp(o,e),a=mp(a),o=mp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,M=g+m+o,b=hp(n,n.VERTEX_SHADER,y),T=hp(n,n.FRAGMENT_SHADER,M);n.attachShader(p,b),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(T)||"",P=I.trim(),k=F.trim(),G=D.trim(),O=!0,q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,b,T);else{let z=dp(n,b,"vertex"),$=dp(n,T,"fragment");kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+z+`
`+$)}else P!==""?Ft("WebGLProgram: Program Info Log:",P):(k===""||G==="")&&(q=!1);q&&(A.diagnostics={runnable:O,programLog:P,vertexShader:{log:k,prefix:x},fragmentShader:{log:G,prefix:m}})}n.deleteShader(b),n.deleteShader(T),v=new Ir(n,p),_=l_(n,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,Kv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var __=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ku(t),e.set(t,i)),i}},ku=class{constructor(t){this.id=__++,this.code=t,this.usedTimes=0}};function b_(s){return s===as||s===ja||s===Ka}function M_(s,t,e,i,n,r){let a=new ha,o=new Bu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,R,A,I,F){let D=A.fog,P=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||k,G),q=d[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Ft("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,N=$!==void 0?$.length:0,it=0;P.morphAttributes.position!==void 0&&(it=1),P.morphAttributes.normal!==void 0&&(it=2),P.morphAttributes.color!==void 0&&(it=3);let At,J,xt,bt;if(q){let wt=_n[q];At=wt.vertexShader,J=wt.fragmentShader}else{At=v.vertexShader,J=v.fragmentShader;let wt=o.getVertexShaderStage(v),pe=o.getFragmentShaderStage(v);o.update(v,wt,pe),xt=wt.id,bt=pe.id}let Pt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Gt=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,Bt=!!v.map,fe=!!v.matcap,xe=!!O,ee=xe&&O.isPMREMTexture===!0,ni=!!v.aoMap,ke=!!v.lightMap,Ei=!!v.bumpMap&&v.wireframe===!1,Pe=!!v.normalMap,un=!!v.displacementMap,Ye=!!v.emissiveMap,Gi=!!v.metalnessMap,Vi=!!v.roughnessMap,Wi=v.anisotropy>0,H=v.clearcoat>0,Xi=v.diffuseRoughness>0,Te=v.dispersion>0,Ae=v.retroreflectivity>0,St=v.iridescence>0,He=v.sheen>0,Ot=v.transmission>0,Xt=Wi&&!!v.anisotropyMap,C=H&&!!v.clearcoatMap,w=H&&!!v.clearcoatNormalMap,W=H&&!!v.clearcoatRoughnessMap,ot=Xi&&!!v.diffuseRoughnessMap,et=St&&!!v.iridescenceMap,ut=St&&!!v.iridescenceThicknessMap,yt=He&&!!v.sheenColorMap,K=He&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ft=!!v.specularColorMap,U=!!v.specularIntensityMap,tt=Ot&&!!v.transmissionMap,j=Ot&&!!v.thicknessMap,pt=!!v.gradientMap,ht=!!v.alphaMap,dt=v.alphaTest>0,Nt=!!v.alphaHash,Zt=!!v.extensions,lt=yn;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(lt=s.toneMapping);let Ut=ee?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Yt={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:J,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&I.instanceColor!==null,instancingMorph:Gt&&I.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Bt,matcap:fe,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ut.length-1:null,envMapSize:ee?Ut[0].width:null,aoMap:ni,lightMap:ke,bumpMap:Ei,normalMap:Pe,displacementMap:un,emissiveMap:Ye,normalMapObjectSpace:Pe&&v.normalMapType===Uf,normalMapTangentSpace:Pe&&v.normalMapType===vc,packedNormalMap:Pe&&v.normalMapType===vc&&b_(v.normalMap.format),metalnessMap:Gi,roughnessMap:Vi,anisotropy:Wi,anisotropyMap:Xt,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Xi,diffuseRoughnessMap:ot,dispersion:Te,retroreflection:Ae,iridescence:St,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:He,sheenColorMap:yt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ft,specularIntensityMap:U,transmission:Ot,transmissionMap:tt,thicknessMap:j,gradientMap:pt,opaque:v.transparent===!1&&v.blending===Ar&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:dt,alphaHash:Nt,combine:v.combine,mapUv:Bt&&f(v.map.channel),aoMapUv:ni&&f(v.aoMap.channel),lightMapUv:ke&&f(v.lightMap.channel),bumpMapUv:Ei&&f(v.bumpMap.channel),normalMapUv:Pe&&f(v.normalMap.channel),displacementMapUv:un&&f(v.displacementMap.channel),emissiveMapUv:Ye&&f(v.emissiveMap.channel),metalnessMapUv:Gi&&f(v.metalnessMap.channel),roughnessMapUv:Vi&&f(v.roughnessMap.channel),anisotropyMapUv:Xt&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:ft&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:tt&&f(v.transmissionMap.channel),thicknessMapUv:j&&f(v.thicknessMap.channel),alphaMapUv:ht&&f(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Pe||Wi),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Bt||ht),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:it,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:F.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Bt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===ae,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===he,flipSided:v.side===ai,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function x(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(_,v),g(_,v),_.push(s.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function g(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=d[v.type],R;if(_){let A=_n[_];R=Gn.clone(A.uniforms)}else R=v.uniforms;return R}function M(v,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new v_(s,_,v,n),c.push(R),h.set(_,R)),R}function b(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function S_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function w_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(d,f,p,x,m,g){let y=o(d,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||w_),i.length>1&&i.sort(f||xp),n.length>1&&n.sort(f||xp)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function E_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new yp,s.set(i,[a])):n>=r.length?(a=new yp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function T_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new rt};break;case"SpotLight":e={position:new L,direction:new L,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function A_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var R_=0;function C_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function P_(s){let t=new T_,e=A_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let n=new L,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,b=0,T=0,S=0,v=0,_=0,R=0,A=0;c.sort(C_);for(let F=0,D=c.length;F<D;F++){let P=c[F],k=P.color,G=P.intensity,O=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===as?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=k.r*G,u+=k.g*G,d+=k.b*G;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],G);A++}else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,N=e.get(P);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[p]=N,i.sunShadowMap[p]=q;let it=$.getViewportCount();for(let At=0;At<it;At++)i.sunShadowMatrix[x+At]=$.getMatrix(At),i.sunShadowCascade[x+At]=$._cascadeData[At];x+=it,p++}i.sun[f]=z,f++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,N=e.get(P);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,i.directionalShadow[m]=N,i.directionalShadowMap[m]=q,i.directionalShadowMatrix[m]=P.shadow.matrix,T++}i.directional[m]=z,m++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(G),z.distance=O,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[y]=z;let $=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,$.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[y]=$.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=q,v++}y++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(k).multiplyScalar(G),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=z,M++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let $=P.shadow,N=e.get(P);N.shadowIntensity=$.intensity,N.shadowBias=$.bias,N.shadowNormalBias=$.normalBias,N.shadowRadius=$.radius,N.shadowMapSize=$.mapSize,N.shadowCameraNear=$.camera.near,N.shadowCameraFar=$.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=z,g++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(G),z.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[b]=z,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==M||I.hemiLength!==b||I.numSunShadows!==p||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==_||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=M,I.hemiLength=b,I.numSunShadows=p,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=_,I.numLightProbes=A,i.version=R_++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(b.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function vp(s){let t=new P_(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function I_(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new vp(s),t.set(n,[o])):r>=a.length?(o=new vp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,N_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],U_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],_p=new se,Qa=new L,Nu=new L;function F_(s,t,e){let i=new es,n=new st,r=new st,a=new _e,o=new _l,l=new bl,c={},h=e.maxTextureSize,u={[rs]:ai,[ai]:rs,[he]:he},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(S,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===df&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),F=s.state;F.setBlending(On),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=S.length;P<k;P++){let G=S[P],O=G.shadow;if(O===void 0){Ft("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let q=O.getFrameExtents();n.multiply(q),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/q.x),n.x=r.x*q.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/q.y),n.y=r.y*q.y,O.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Tr){if(G.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ue(n.x,n.y,{format:as,type:We,minFilter:ri,magFilter:ri,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new Fn(n.x,n.y,Yi),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=Un,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke}else G.isPointLight?(O.map=new eo(n.x),O.map.depthTexture=new _a(n.x,sn)):(O.map=new Ue(n.x,n.y),O.map.depthTexture=new Fn(n.x,n.y,sn)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=Un,this.type===Rs?(O.map.depthTexture.compareFunction=z?mu:pu,O.map.depthTexture.minFilter=ri,O.map.depthTexture.magFilter=ri):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,_);let N=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let it=0;it<$;it++){let At=O.getCamera(it);if(G.isPointLight){let J=O.camera,xt=O.matrix,bt=G.distance||J.far;bt!==J.far&&(J.far=bt,J.updateProjectionMatrix()),Qa.setFromMatrixPosition(G.matrixWorld),J.position.copy(Qa),Nu.copy(J.position),Nu.add(N_[it]),J.up.copy(U_[it]),J.lookAt(Nu),J.updateMatrixWorld(),xt.makeTranslation(-Qa.x,-Qa.y,-Qa.z),_p.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(_p,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,it),s.clear();else{it===0&&(s.setRenderTarget(O.map),s.clear());let J=O.getViewport(it);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}i=O.getFrustum(it),b(v,_,At,G,N,this.type)}O.isPointLightShadow!==!0&&this.type===Tr&&y(O,_),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,I)};function y(S,v){let _=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ue(n.x,n.y,{format:as,type:We}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,_,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,_,f,x,null)}function M(S,v,_,R){let A=null,I=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)A=I;else if(A=_.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=A.uuid,D=v.uuid,P=c[F];P===void 0&&(P={},c[F]=P);let k=P[D];k===void 0&&(k=A.clone(),P[D]=k,v.addEventListener("dispose",T)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Tr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=s.properties.get(A);F.light=_}return A}function b(S,v,_,R,A,I){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Tr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let P=t.update(S),k=S.material;if(Array.isArray(k)){let G=P.groups;for(let O=0,q=G.length;O<q;O++){let z=G[O],$=k[z.materialIndex];if($&&$.visible){let N=M(S,$,R,I);S.onBeforeShadow(s,S,v,_,P,N,z),s.renderBufferDirect(_,null,P,N,S,z),S.onAfterShadow(s,S,v,_,P,N,z)}}}else if(k.visible){let G=M(S,k,R,I);S.onBeforeShadow(s,S,v,_,P,G,null),s.renderBufferDirect(_,null,P,G,S,null),S.onAfterShadow(s,S,v,_,P,G,null)}}let D=S.children;for(let P=0,k=D.length;P<k;P++)b(D[P],v,_,R,A,I)}function T(S){S.target.removeEventListener("dispose",T);for(let _ in c){let R=c[_],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function O_(s,t){function e(){let U=!1,tt=new _e,j=null,pt=new _e(0,0,0,0);return{setMask:function(ht){j!==ht&&!U&&(s.colorMask(ht,ht,ht,ht),j=ht)},setLocked:function(ht){U=ht},setClear:function(ht,dt,Nt,Zt,lt){lt===!0&&(ht*=Zt,dt*=Zt,Nt*=Zt),tt.set(ht,dt,Nt,Zt),pt.equals(tt)===!1&&(s.clearColor(ht,dt,Nt,Zt),pt.copy(tt))},reset:function(){U=!1,j=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,tt=!1,j=null,pt=null,ht=null;return{setReversed:function(dt){if(tt!==dt){let Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),tt=dt;let Zt=ht;ht=null,this.setClear(Zt)}},getReversed:function(){return tt},setTest:function(dt){dt?Mt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(dt){j!==dt&&!U&&(s.depthMask(dt),j=dt)},setFunc:function(dt){if(tt&&(dt=Xf[dt]),pt!==dt){switch(dt){case Ko:s.depthFunc(s.NEVER);break;case Qo:s.depthFunc(s.ALWAYS);break;case tl:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case el:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ht!==dt&&(ht=dt,tt&&(dt=1-dt),s.clearDepth(dt))},reset:function(){U=!1,j=null,pt=null,ht=null,tt=!1}}}function n(){let U=!1,tt=null,j=null,pt=null,ht=null,dt=null,Nt=null,Zt=null,lt=null;return{setTest:function(Ut){U||(Ut?Mt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ut){tt!==Ut&&!U&&(s.stencilMask(Ut),tt=Ut)},setFunc:function(Ut,Yt,wt){(j!==Ut||pt!==Yt||ht!==wt)&&(s.stencilFunc(Ut,Yt,wt),j=Ut,pt=Yt,ht=wt)},setOp:function(Ut,Yt,wt){(dt!==Ut||Nt!==Yt||Zt!==wt)&&(s.stencilOp(Ut,Yt,wt),dt=Ut,Nt=Yt,Zt=wt)},setLocked:function(Ut){U=Ut},setClear:function(Ut){lt!==Ut&&(s.clearStencil(Ut),lt=Ut)},reset:function(){U=!1,tt=null,j=null,pt=null,ht=null,dt=null,Nt=null,Zt=null,lt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,b=null,T=null,S=null,v=null,_=new rt(0,0,0),R=0,A=!1,I=null,F=null,D=null,P=null,k=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=q>=2);let $=null,N={},it=s.getParameter(s.SCISSOR_BOX),At=s.getParameter(s.VIEWPORT),J=new _e().fromArray(it),xt=new _e().fromArray(At);function bt(U,tt,j,pt){let ht=new Uint8Array(4),dt=s.createTexture();s.bindTexture(U,dt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<j;Nt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(tt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return dt}let Pt={};Pt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(s.DEPTH_TEST),a.setFunc(or),Ei(!1),Pe(eu),Mt(s.CULL_FACE),ni(On);function Mt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Gt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ce(U,tt){return d[U]!==tt?(s.bindFramebuffer(U,tt),d[U]=tt,U===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=tt),U===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Bt(U,tt){let j=p,pt=!1;if(U){j=f.get(tt),j===void 0&&(j=[],f.set(tt,j));let ht=U.textures;if(j.length!==ht.length||j[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Nt=ht.length;dt<Nt;dt++)j[dt]=s.COLOR_ATTACHMENT0+dt;j.length=ht.length,pt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,pt=!0);pt&&s.drawBuffers(j)}function fe(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let xe={[Cs]:s.FUNC_ADD,[pf]:s.FUNC_SUBTRACT,[mf]:s.FUNC_REVERSE_SUBTRACT};xe[gf]=s.MIN,xe[xf]=s.MAX;let ee={[yf]:s.ZERO,[vf]:s.ONE,[_f]:s.SRC_COLOR,[su]:s.SRC_ALPHA,[Tf]:s.SRC_ALPHA_SATURATE,[wf]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[bf]:s.ONE_MINUS_SRC_COLOR,[ru]:s.ONE_MINUS_SRC_ALPHA,[Ef]:s.ONE_MINUS_DST_COLOR,[Sf]:s.ONE_MINUS_DST_ALPHA,[Af]:s.CONSTANT_COLOR,[Rf]:s.ONE_MINUS_CONSTANT_COLOR,[Cf]:s.CONSTANT_ALPHA,[Pf]:s.ONE_MINUS_CONSTANT_ALPHA};function ni(U,tt,j,pt,ht,dt,Nt,Zt,lt,Ut){if(U===On){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(Mt(s.BLEND),m=!0),U!==ff){if(U!==g||Ut!==A){if((y!==Cs||T!==Cs)&&(s.blendEquation(s.FUNC_ADD),y=Cs,T=Cs),Ut)switch(U){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case be:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case be:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case iu:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",U);break}M=null,b=null,S=null,v=null,_.set(0,0,0),R=0,g=U,A=Ut}return}ht=ht||tt,dt=dt||j,Nt=Nt||pt,(tt!==y||ht!==T)&&(s.blendEquationSeparate(xe[tt],xe[ht]),y=tt,T=ht),(j!==M||pt!==b||dt!==S||Nt!==v)&&(s.blendFuncSeparate(ee[j],ee[pt],ee[dt],ee[Nt]),M=j,b=pt,S=dt,v=Nt),(Zt.equals(_)===!1||lt!==R)&&(s.blendColor(Zt.r,Zt.g,Zt.b,lt),_.copy(Zt),R=lt),g=U,A=!1}function ke(U,tt){U.side===he?Gt(s.CULL_FACE):Mt(s.CULL_FACE);let j=U.side===ai;tt&&(j=!j),Ei(j),U.blending===Ar&&U.transparent===!1?ni(On):ni(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ye(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Mt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ei(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function Pe(U){U!==hf?(Mt(s.CULL_FACE),U!==F&&(U===eu?s.cullFace(s.BACK):U===uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),F=U}function un(U){U!==D&&(O&&s.lineWidth(U),D=U)}function Ye(U,tt,j){U?(Mt(s.POLYGON_OFFSET_FILL),(P!==tt||k!==j)&&(P=tt,k=j,a.getReversed()&&(tt=-tt,j=-j),s.polygonOffset(tt,j))):Gt(s.POLYGON_OFFSET_FILL)}function Gi(U){U?Mt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function Vi(U){U===void 0&&(U=s.TEXTURE0+G-1),$!==U&&(s.activeTexture(U),$=U)}function Wi(U,tt,j){j===void 0&&($===null?j=s.TEXTURE0+G-1:j=$);let pt=N[j];pt===void 0&&(pt={type:void 0,texture:void 0},N[j]=pt),(pt.type!==U||pt.texture!==tt)&&($!==j&&(s.activeTexture(j),$=j),s.bindTexture(U,tt||Pt[U]),pt.type=U,pt.texture=tt)}function H(){let U=N[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Xi(){try{s.compressedTexImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function Te(){try{s.compressedTexImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function Ae(){try{s.texSubImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function St(){try{s.texSubImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function He(){try{s.compressedTexSubImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function Xt(){try{s.texStorage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function C(){try{s.texStorage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function w(){try{s.texImage2D(...arguments)}catch(U){kt("WebGLState:",U)}}function W(){try{s.texImage3D(...arguments)}catch(U){kt("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function et(U,tt){u[U]!==tt&&(s.pixelStorei(U,tt),u[U]=tt)}function ut(U){J.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function yt(U){xt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function K(U,tt){let j=c.get(tt);j===void 0&&(j=new WeakMap,c.set(tt,j));let pt=j.get(U);pt===void 0&&(pt=s.getUniformBlockIndex(tt,U.name),s.uniformBlockBinding(tt,pt,pt),j.set(U,pt))}function Q(U,tt,j){let ht=c.get(tt).get(U);l[ht]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ht,j),l[ht]=j)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,N={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,b=null,T=null,S=null,v=null,_=new rt(0,0,0),R=0,A=!1,I=null,F=null,D=null,P=null,k=null,J.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Gt,bindFramebuffer:Ce,drawBuffers:Bt,useProgram:fe,setBlending:ni,setMaterial:ke,setFlipSided:Ei,setCullFace:Pe,setLineWidth:un,setPolygonOffset:Ye,setScissorTest:Gi,activeTexture:Vi,bindTexture:Wi,unbindTexture:H,compressedTexImage2D:Xi,compressedTexImage3D:Te,texImage2D:w,texImage3D:W,pixelStorei:et,getParameter:ot,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:Xt,texStorage3D:C,texSubImage2D:Ae,texSubImage3D:St,compressedTexSubImage2D:He,compressedTexSubImage3D:Ot,scissor:ut,viewport:yt,reset:ft}}function z_(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):oa("canvas")}function y(C,w,W){let ot=1,et=Xt(C);if((et.width>W||et.height>W)&&(ot=W/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ut=Math.floor(ot*et.width),yt=Math.floor(ot*et.height);d===void 0&&(d=g(ut,yt));let K=w?g(ut,yt):d;return K.width=ut,K.height=yt,K.getContext("2d").drawImage(C,0,0,ut,yt),Ft("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+yt+")."),K}else return"data"in C&&Ft("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function M(C){return C.generateMipmaps}function b(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,w,W,ot,et,ut=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let yt;ot&&(yt=t.get("EXT_texture_norm16"),yt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(W===s.FLOAT&&(K=s.R32F),W===s.HALF_FLOAT&&(K=s.R16F),W===s.UNSIGNED_BYTE&&(K=s.R8),W===s.UNSIGNED_SHORT&&yt&&(K=yt.R16_EXT),W===s.SHORT&&yt&&(K=yt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.R8UI),W===s.UNSIGNED_SHORT&&(K=s.R16UI),W===s.UNSIGNED_INT&&(K=s.R32UI),W===s.BYTE&&(K=s.R8I),W===s.SHORT&&(K=s.R16I),W===s.INT&&(K=s.R32I)),w===s.RG&&(W===s.FLOAT&&(K=s.RG32F),W===s.HALF_FLOAT&&(K=s.RG16F),W===s.UNSIGNED_BYTE&&(K=s.RG8),W===s.UNSIGNED_SHORT&&yt&&(K=yt.RG16_EXT),W===s.SHORT&&yt&&(K=yt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RG8UI),W===s.UNSIGNED_SHORT&&(K=s.RG16UI),W===s.UNSIGNED_INT&&(K=s.RG32UI),W===s.BYTE&&(K=s.RG8I),W===s.SHORT&&(K=s.RG16I),W===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGB8UI),W===s.UNSIGNED_SHORT&&(K=s.RGB16UI),W===s.UNSIGNED_INT&&(K=s.RGB32UI),W===s.BYTE&&(K=s.RGB8I),W===s.SHORT&&(K=s.RGB16I),W===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),W===s.UNSIGNED_INT&&(K=s.RGBA32UI),W===s.BYTE&&(K=s.RGBA8I),W===s.SHORT&&(K=s.RGBA16I),W===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(W===s.UNSIGNED_SHORT&&yt&&(K=yt.RGB16_EXT),W===s.SHORT&&yt&&(K=yt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let Q=ut?aa:Kt.getTransfer(et);W===s.FLOAT&&(K=s.RGBA32F),W===s.HALF_FLOAT&&(K=s.RGBA16F),W===s.UNSIGNED_BYTE&&(K=Q===ae?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&yt&&(K=yt.RGBA16_EXT),W===s.SHORT&&yt&&(K=yt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(C,w){let W;return C?w===null||w===sn||w===Ls?W=s.DEPTH24_STENCIL8:w===Yi?W=s.DEPTH32F_STENCIL8:w===Cr&&(W=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===sn||w===Ls?W=s.DEPTH_COMPONENT24:w===Yi?W=s.DEPTH_COMPONENT32F:w===Cr&&(W=s.DEPTH_COMPONENT16),W}function _(C,w){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);i.get(C).__ref=w,p.add(w),x.register(C,w,w)}function A(C){let w=i.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function I(C){D(C.target)}function F(C){P(C.target)}function D(C){C.removeEventListener("dispose",I),A(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",F),A(C),q(C)}function k(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):D(w))}p.clear(),u.clear()}function G(C){let w=i.get(C);if(w.__webglInit===void 0)return;let W=C.source,ot=f.get(W);if(ot){let et=ot[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(C),Object.keys(ot).length===0&&f.delete(W)}i.remove(C)}function O(C){let w=i.get(C);s.deleteTexture(w.__webglTexture);let W=C.source,ot=f.get(W);delete ot[w.__cacheKey],a.memory.textures--}function q(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let ut=0;ut<w.__webglFramebuffer[et].length;ut++)s.deleteFramebuffer(w.__webglFramebuffer[et][ut]);else s.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)s.deleteFramebuffer(w.__webglFramebuffer[et]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ot=C.textures;for(let et=0,ut=ot.length;et<ut;et++){let yt=i.get(ot[et]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(ot[et])}i.remove(C)}let z=0;function $(){z=0}function N(){return z}function it(C){z=C}function At(){let C=z;return C>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,C}function J(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function xt(C,w){let W=i.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let ot=C.image;if(ot===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function bt(C,w){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ke(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function Pt(C,w){let W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){ke(W,C,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function Mt(C,w){let W=i.get(C);if(C.version>0&&W.__version!==C.version){Ei(W,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let Gt={[lr]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[rl]:s.MIRRORED_REPEAT},Ce={[Ke]:s.NEAREST,[Df]:s.NEAREST_MIPMAP_NEAREST,[qa]:s.NEAREST_MIPMAP_LINEAR,[ri]:s.LINEAR,[Fl]:s.LINEAR_MIPMAP_NEAREST,[zn]:s.LINEAR_MIPMAP_LINEAR},Bt={[Of]:s.NEVER,[gu]:s.ALWAYS,[zf]:s.LESS,[pu]:s.LEQUAL,[Bf]:s.EQUAL,[mu]:s.GEQUAL,[kf]:s.GREATER,[Hf]:s.NOTEQUAL};function fe(C,w){if(w.type===Yi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ri||w.magFilter===Fl||w.magFilter===qa||w.magFilter===zn||w.minFilter===ri||w.minFilter===Fl||w.minFilter===qa||w.minFilter===zn)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Gt[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Gt[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Gt[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Ce[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Ce[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ke||w.minFilter!==qa&&w.minFilter!==zn||w.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function xe(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),R(w));let ot=w.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let ut=J(w);if(ut!==C.__cacheKey){et[ut]===void 0&&(et[ut]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ut].usedTimes++;let yt=et[C.__cacheKey];yt!==void 0&&(et[C.__cacheKey].usedTimes--,yt.usedTimes===0&&O(w)),C.__cacheKey=ut,C.__webglTexture=et[ut].texture}return W}function ee(C,w,W){return Math.floor(Math.floor(C/W)/w)}function ni(C,w,W,ot){let ut=C.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,W,ot,w.data);else{ut.sort((U,tt)=>U.start-tt.start);let yt=0;for(let U=1;U<ut.length;U++){let tt=ut[yt],j=ut[U],pt=tt.start+tt.count,ht=ee(j.start,w.width,4),dt=ee(tt.start,w.width,4);j.start<=pt+1&&ht===dt&&ee(j.start+j.count-1,w.width,4)===ht?tt.count=Math.max(tt.count,j.start+j.count-tt.start):(++yt,ut[yt]=j)}ut.length=yt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let U=0,tt=ut.length;U<tt;U++){let j=ut[U],pt=Math.floor(j.start/4),ht=Math.ceil(j.count/4),dt=pt%w.width,Nt=Math.floor(pt/w.width),Zt=ht,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,dt,Nt,Zt,lt,W,ot,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ke(C,w,W){let ot=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=s.TEXTURE_3D);let et=xe(C,w),ut=w.source;e.bindTexture(ot,C.__webglTexture,s.TEXTURE0+W);let yt=i.get(ut);if(ut.version!==yt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let lt=Kt.getPrimaries(Kt.workingColorSpace),Ut=w.colorSpace===kn?null:Kt.getPrimaries(w.colorSpace),Yt=w.colorSpace===kn||lt===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=y(w.image,!1,n.maxTextureSize);Q=Ot(w,Q);let ft=r.convert(w.format,w.colorSpace),U=r.convert(w.type),tt=S(w.internalFormat,ft,U,w.normalized,w.colorSpace,w.isVideoTexture);fe(ot,w);let j,pt=w.mipmaps,ht=w.isVideoTexture!==!0,dt=yt.__version===void 0||et===!0,Nt=ut.dataReady,Zt=_(w,Q);if(w.isDepthTexture)tt=v(w.format===Bn,w.type),dt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,ft,U,null));else if(w.isDataTexture)if(pt.length>0){ht&&dt&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,pt[0].width,pt[0].height);for(let lt=0,Ut=pt.length;lt<Ut;lt++)j=pt[lt],ht?Nt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,ft,U,j.data):e.texImage2D(s.TEXTURE_2D,lt,tt,j.width,j.height,0,ft,U,j.data);w.generateMipmaps=!1}else ht?(dt&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,Q.width,Q.height),Nt&&ni(w,Q,ft,U)):e.texImage2D(s.TEXTURE_2D,0,tt,Q.width,Q.height,0,ft,U,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ht&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,pt[0].width,pt[0].height,Q.depth);for(let lt=0,Ut=pt.length;lt<Ut;lt++)if(j=pt[lt],w.format!==rn)if(ft!==null)if(ht){if(Nt)if(w.layerUpdates.size>0){let Yt=Au(j.width,j.height,w.format,w.type);for(let wt of w.layerUpdates){let pe=j.data.subarray(wt*Yt/j.data.BYTES_PER_ELEMENT,(wt+1)*Yt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,wt,j.width,j.height,1,ft,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,Q.depth,ft,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,tt,j.width,j.height,Q.depth,0,j.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,Q.depth,ft,U,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,tt,j.width,j.height,Q.depth,0,ft,U,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ht&&dt&&e.texStorage2D(s.TEXTURE_2D,Zt,tt,pt[0].width,pt[0].height);for(let lt=0,Ut=pt.length;lt<Ut;lt++)j=pt[lt],w.format!==rn?ft!==null?ht?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,ft,j.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,tt,j.width,j.height,0,j.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Nt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,j.width,j.height,ft,U,j.data):e.texImage2D(s.TEXTURE_2D,lt,tt,j.width,j.height,0,ft,U,j.data)}else if(w.isDataArrayTexture)if(ht){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,tt,Q.width,Q.height,Q.depth),Nt)if(w.layerUpdates.size>0){let lt=Au(Q.width,Q.height,w.format,w.type);for(let Ut of w.layerUpdates){let Yt=Q.data.subarray(Ut*lt/Q.data.BYTES_PER_ELEMENT,(Ut+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ut,Q.width,Q.height,1,ft,U,Yt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,U,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ft,U,Q.data);else if(w.isData3DTexture)ht?(dt&&e.texStorage3D(s.TEXTURE_3D,Zt,tt,Q.width,Q.height,Q.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,U,Q.data)):e.texImage3D(s.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ft,U,Q.data);else if(w.isFramebufferTexture){if(dt)if(ht)e.texStorage2D(s.TEXTURE_2D,Zt,tt,Q.width,Q.height);else{let lt=Q.width,Ut=Q.height;for(let Yt=0;Yt<Zt;Yt++)e.texImage2D(s.TEXTURE_2D,Yt,tt,lt,Ut,0,ft,U,null),lt>>=1,Ut>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),Q.parentNode!==lt){lt.appendChild(Q),u.add(w),lt.onpaint=Ut=>{let Yt=Ut.changedElements;for(let wt of u)Yt.includes(wt.image)&&(wt.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let Yt=s.RGBA,wt=s.RGBA,pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Yt,wt,pe,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&dt){let lt=Xt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,tt,lt.width,lt.height)}for(let lt=0,Ut=pt.length;lt<Ut;lt++)j=pt[lt],ht?Nt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,ft,U,j):e.texImage2D(s.TEXTURE_2D,lt,tt,ft,U,j);w.generateMipmaps=!1}else if(ht){if(dt){let lt=Xt(Q);e.texStorage2D(s.TEXTURE_2D,Zt,tt,lt.width,lt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,U,Q)}else e.texImage2D(s.TEXTURE_2D,0,tt,ft,U,Q);M(w)&&w.mipmapsAutoUpdate===!0&&b(ot),yt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ei(C,w,W){if(w.image.length!==6)return;let ot=xe(C,w),et=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);let ut=i.get(et);if(et.version!==ut.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);let yt=Kt.getPrimaries(Kt.workingColorSpace),K=w.colorSpace===kn?null:Kt.getPrimaries(w.colorSpace),Q=w.colorSpace===kn||yt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=w.isCompressedTexture||w.image[0].isCompressedTexture,U=w.image[0]&&w.image[0].isDataTexture,tt=[];for(let wt=0;wt<6;wt++)!ft&&!U?tt[wt]=y(w.image[wt],!0,n.maxCubemapSize):tt[wt]=U?w.image[wt].image:w.image[wt],tt[wt]=Ot(w,tt[wt]);let j=tt[0],pt=r.convert(w.format,w.colorSpace),ht=r.convert(w.type),dt=S(w.internalFormat,pt,ht,w.normalized,w.colorSpace),Nt=w.isVideoTexture!==!0,Zt=ut.__version===void 0||ot===!0,lt=et.dataReady,Ut=_(w,j);fe(s.TEXTURE_CUBE_MAP,w);let Yt;if(w.isDepthTexture){if(dt=v(w.format===Bn,w.type),Zt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,j.width,j.height,0,pt,ht,null)}else if(ft){Nt&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,dt,j.width,j.height);for(let wt=0;wt<6;wt++){Yt=tt[wt].mipmaps;for(let pe=0;pe<Yt.length;pe++){let Ze=Yt[pe];w.format!==rn?pt!==null?Nt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe,0,0,Ze.width,Ze.height,pt,Ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe,dt,Ze.width,Ze.height,0,Ze.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe,0,0,Ze.width,Ze.height,pt,ht,Ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe,dt,Ze.width,Ze.height,0,pt,ht,Ze.data)}}}else{if(Yt=w.mipmaps,Nt&&Zt){Yt.length>0&&Ut++;let wt=Xt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ut,dt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(U){Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,tt[wt].width,tt[wt].height,pt,ht,tt[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,tt[wt].width,tt[wt].height,0,pt,ht,tt[wt].data);for(let pe=0;pe<Yt.length;pe++){let Yn=Yt[pe].image[wt].image;Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe+1,0,0,Yn.width,Yn.height,pt,ht,Yn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe+1,dt,Yn.width,Yn.height,0,pt,ht,Yn.data)}}else{Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,pt,ht,tt[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,dt,pt,ht,tt[wt]);for(let pe=0;pe<Yt.length;pe++){let Ze=Yt[pe];Nt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe+1,0,0,pt,ht,Ze.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,pe+1,dt,pt,ht,Ze.image[wt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ut.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Pe(C,w,W,ot,et,ut){let yt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),Q=S(W.internalFormat,yt,K,W.normalized,W.colorSpace),ft=i.get(w),U=i.get(W);if(U.__renderTarget=w,!ft.__hasExternalTextures){let tt=Math.max(1,w.width>>ut),j=Math.max(1,w.height>>ut);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,Q,tt,j,w.depth,0,yt,K,null):e.texImage2D(et,ut,Q,tt,j,0,yt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),St(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,et,U.__webglTexture,0,Ae(w)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,et,U.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function un(C,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let ot=w.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ut=v(w.stencilBuffer,et),yt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(w),ut,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(w),ut,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ut,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,C)}else{let ot=w.textures;for(let et=0;et<ot.length;et++){let ut=ot[et],yt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),Q=S(ut.internalFormat,yt,K,ut.normalized,ut.colorSpace);St(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(w),Q,w.width,w.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(w),Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(C,w,W){let ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(w.depthTexture);et.__renderTarget=w;let ut=ot?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||ut.width!==w.width||ut.height!==w.height)&&(ut.width=w.width,ut.height=w.height,w.depthTexture.needsUpdate=!0),ot?Mt(w.depthTexture,0):xt(w.depthTexture,0);let yt=et.__webglTexture,K=Ae(w),Q=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ft=w.depthTexture.format===Bn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Un)St(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,Q,yt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ft,Q,yt,0);else if(w.depthTexture.format===Bn)St(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,Q,yt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ft,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gi(C){let w=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=ot}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Ye(w.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],C,0):Ye(w.__webglFramebuffer,C,0);else if(W){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=s.createRenderbuffer(),un(w.__webglDepthbuffer[ot],C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),un(w.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vi(C,w,W){let ot=i.get(C);w!==void 0&&Pe(ot.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Gi(C)}function Wi(C){let w=C.texture,W=i.get(C),ot=i.get(w);C.addEventListener("dispose",F),R(C);let et=C.textures,ut=C.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=w.version,a.memory.textures++),ut){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[K][Q]=s.createFramebuffer()}else W.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)W.__webglFramebuffer[K]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(yt)for(let K=0,Q=et.length;K<Q;K++){let ft=i.get(et[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let Q=et[K];W.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let ft=r.convert(Q.format,Q.colorSpace),U=r.convert(Q.type),tt=S(Q.internalFormat,ft,U,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),j=Ae(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,tt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,W.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),un(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),fe(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Pe(W.__webglFramebuffer[K][Q],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Pe(W.__webglFramebuffer[K],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(w)?b(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let K=0,Q=et.length;K<Q;K++){let ft=et[K],U=i.get(ft),tt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,U.__webglTexture),fe(tt,ft),Pe(W.__webglFramebuffer,C,ft,s.COLOR_ATTACHMENT0+K,tt,0),M(ft)&&b(tt)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,ot.__webglTexture),fe(K,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)Pe(W.__webglFramebuffer[Q],C,w,s.COLOR_ATTACHMENT0,K,Q);else Pe(W.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,K,0);M(w)?b(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Gi(C)}function H(C){let w=C.textures;for(let W=0,ot=w.length;W<ot;W++){let et=w[W];if(M(et)&&et.mipmapsAutoUpdate===!0){let ut=T(C),yt=i.get(et).__webglTexture;e.bindTexture(ut,yt),b(ut),e.unbindTexture()}}}let Xi=[];function Te(C){if(C.samples>0){if(St(C)===!1){let w=C.textures,W=C.width,ot=C.height,et=s.COLOR_BUFFER_BIT,ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(C),K=w.length>1;if(K)for(let ft=0;ft<w.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<w.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let U=i.get(w[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,W,ot,0,0,W,ot,et,s.NEAREST),l===!0&&(Xi.length=0,Xi.push(s.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Xi.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<w.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let U=i.get(w[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ae(C){return Math.min(n.maxSamples,C.samples)}function St(C){let w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Ot(C,w){let W=C.colorSpace,ot=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==ra&&W!==kn&&(Kt.getTransfer(W)===ae?(ot!==rn||et!==pi)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",W)),w}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=$,this.getTextureUnits=N,this.setTextureUnits=it,this.setTexture2D=xt,this.setTexture2DArray=bt,this.setTexture3D=Pt,this.setTextureCube=Mt,this.rebindTextures=Vi,this.setupRenderTarget=Wi,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Gi,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=St,this.dispose=k}function B_(s,t){function e(i,n=kn){let r,a=Kt.getTransfer(n);if(i===pi)return s.UNSIGNED_BYTE;if(i===zl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return s.BYTE;if(i===cu)return s.SHORT;if(i===Cr)return s.UNSIGNED_SHORT;if(i===Ol)return s.INT;if(i===sn)return s.UNSIGNED_INT;if(i===Yi)return s.FLOAT;if(i===We)return s.HALF_FLOAT;if(i===du)return s.ALPHA;if(i===fu)return s.RGB;if(i===rn)return s.RGBA;if(i===Un)return s.DEPTH_COMPONENT;if(i===Bn)return s.DEPTH_STENCIL;if(i===Pr)return s.RED;if(i===kl)return s.RED_INTEGER;if(i===as)return s.RG;if(i===Hl)return s.RG_INTEGER;if(i===Gl)return s.RGBA_INTEGER;if(i===$a||i===Ya||i===Za||i===Ja)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Yl||i===Zl||i===Jl||i===jl||i===ja||i===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Yl)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fc)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===xc||i===Ka||i===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,Hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ee({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends pn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Hu,g={},y=e.getContextAttributes(),M=null,b=null,T=[],S=[],v=new st,_=null,R=null,A=new di;A.viewport=new _e;let I=new di;I.viewport=new _e;let F=[A,I],D=new Ll,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xt=T[J];return xt===void 0&&(xt=new fr,T[J]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(J){let xt=T[J];return xt===void 0&&(xt=new fr,T[J]=xt),xt.getGripSpace()},this.getHand=function(J){let xt=T[J];return xt===void 0&&(xt=new fr,T[J]=xt),xt.getHandSpace()};function G(J){let xt=S.indexOf(J.inputSource);if(xt===-1)return;let bt=T[xt];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||a),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",q);for(let J=0;J<T.length;J++){let xt=S[J];xt!==null&&(S[J]=null,T[J].disconnect(xt))}P=null,k=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,b=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",O),n.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Pt=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?Bn:Un,Pt=y.stencil?Ls:sn);let Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ue(d.textureWidth,d.textureHeight,{format:rn,type:pi,depthTexture:new Fn(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,bt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ue(f.framebufferWidth,f.framebufferHeight,{format:rn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),At.setContext(n),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(J){for(let xt=0;xt<J.removed.length;xt++){let bt=J.removed[xt],Pt=S.indexOf(bt);Pt>=0&&(S[Pt]=null,T[Pt].disconnect(bt))}for(let xt=0;xt<J.added.length;xt++){let bt=J.added[xt],Pt=S.indexOf(bt);if(Pt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=S.length){S.push(bt),Pt=Gt;break}else if(S[Gt]===null){S[Gt]=bt,Pt=Gt;break}if(Pt===-1)break}let Mt=T[Pt];Mt&&Mt.connect(bt)}}function z(J,xt){xt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let xt=J.near,bt=J.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),D.near=I.near=A.near=xt,D.far=I.far=A.far=bt,(P!==D.near||k!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,k=D.far),D.layers.mask=J.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Pt=J.parent,Mt=D.cameras;z(D,Pt);for(let Gt=0;Gt<Mt.length;Gt++)z(Mt[Gt],Pt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),$(J,D,Pt)};function $(J,xt,bt){bt===null?J.matrix.copy(xt.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(xt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xt.projectionMatrix),J.projectionMatrixInverse.copy(xt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ur*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let N=null;function it(J,xt){if(h=xt.getViewerPose(c||a),p=xt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Pt=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let Bt=0;Bt<bt.length;Bt++){let fe=bt[Bt],xe=null;if(f!==null)xe=f.getViewport(fe);else{let ni=u.getViewSubImage(d,fe);xe=ni.viewport,Bt===0&&(t.setRenderTargetTextures(b,ni.colorTexture,ni.depthStencilTexture),t.setRenderTarget(b))}let ee=F[Bt];ee===void 0&&(ee=new di,ee.layers.enable(Bt),ee.viewport=new _e,F[Bt]=ee),ee.matrix.fromArray(fe.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(fe.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(xe.x,xe.y,xe.width,xe.height),Bt===0&&(D.matrix.copy(ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(ee)}let Mt=n.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Bt=u.getDepthInformation(bt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,n.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<bt.length;Bt++){let fe=bt[Bt].camera;if(fe){let xe=g[fe];xe||(xe=new ba,g[fe]=xe);let ee=u.getCameraImage(fe);xe.sourceTexture=ee}}}}for(let bt=0;bt<T.length;bt++){let Pt=S[bt],Mt=T[bt];Pt!==null&&Mt!==void 0&&Mt.update(Pt,xt,c||a)}N&&N(J,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),p=null}let At=new bp;At.setAnimationLoop(it),this.setAnimationLoop=function(J){N=J},this.dispose=function(){}}},G_=new se,Ip=new Wt;Ip.set(-1,0,0,0,1,0,0,0,1);function V_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,wu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ai&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ai&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,b=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ip),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function W_(s,t,e,i){let n={},r={};function a(y,M){let b=M.program;i.uniformBlockBinding(y,b,n[y.id])}function o(y,M){let b=n[y.id];b===void 0&&(p(y),b=l(y),n[y.id]=b,y.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=s.createBuffer(),b=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=n[y.id],b=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,v=b.length;S<v;S++){let _=b[S];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)h(_[R],S,R,T);else h(_,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,b,T){if(d(y,M,b,T)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){let A=v[R],I=x(A,!0);u(A,y.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function d(y,M,b,T){let S=y.value,v=M+"_"+b;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let _=T[v],R=!1;for(let A=0;A<S.length;A++)f(S[A],_,A)===!0&&(R=!0);return R}return f(S,T,v)}function f(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let T=M[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let M=y.uniforms,b=0,T=16;for(let v=0,_=M.length;v<_;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,I=R.length;A<I;A++){let F=R[A],D=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(M[v])||Array.isArray(F.value),k=b;for(let O=0,q=D.length;O<q;O++){let z=D[O],$=x(z,P),N=b%T,it=N%$.boundary,At=N+it;b+=it,At!==0&&T-At<$.storage&&(b+=T-At),O===0&&(k=b),b+=$.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((b-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let S=b%T;return S>0&&(b+=T-S),y.__size=b,y.__cache={},this}function x(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vn=null;function q_(){return vn===null&&(vn=new Ss(X_,16,16,as,We),vn.name="DFG_LUT",vn.minFilter=ri,vn.magFilter=ri,vn.wrapS=fn,vn.wrapT=fn,vn.generateMipmaps=!1,vn.needsUpdate=!0),vn}var Ec=class{constructor(t={}){let{canvas:e=Gf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Gl,Hl,kl]),g=new Set([pi,sn,Cr,Ls,zl,Bl]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,S=null,v=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,F=null,D=null,P=null,k=null;this._outputColorSpace=Ge;let G=0,O=0,q=null,z=-1,$=null,N=new _e,it=new _e,At=null,J=new rt(0),xt=0,bt=e.width,Pt=e.height,Mt=1,Gt=null,Ce=null,Bt=new _e(0,0,bt,Pt),fe=new _e(0,0,bt,Pt),xe=!1,ee=new es,ni=new hl,ke=!1,Ei=!1,Pe=new se,un=new L,Ye=new _e,Gi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vi=!1;function Wi(){return q===null?Mt:1}let H=i;function Xi(E,B){return e.getContext(E,B)}let Te,Ae,St,He,Ot,Xt,C,w,W,ot,et,ut,yt,K,Q,ft,U,tt,j,pt,ht,dt,Nt;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),H===null){let B="webgl2";if(H=Xi(B,E),H===null)throw Xi(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),kt("WebGLRenderer: "+E.message),E}function Zt(){Te=new nv(H),Te.init(),ht=new B_(H,Te),Ae=new qy(H,Te,t,ht),St=new O_(H,Te),Ae.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),D=H.createFramebuffer(),P=H.createFramebuffer(),k=H.createFramebuffer(),He=new av(H),Ot=new S_,Xt=new z_(H,Te,St,Ot,Ae,ht,He),C=new iv(A),w=new lg(H),dt=new Wy(H,w),W=new sv(H,w,He,dt),ot=new lv(H,W,w,dt,He),tt=new ov(H,Ae,Xt),Q=new $y(Ot),et=new M_(A,C,Te,Ae,dt,Q),ut=new V_(A,Ot),yt=new E_,K=new I_(Te),U=new Vy(A,C,St,ot,p,l),ft=new F_(A,ot,Ae),Nt=new W_(H,He,Ae,St),j=new Xy(H,Te,He),pt=new rv(H,Te,He),He.programs=et.programs,A.capabilities=Ae,A.extensions=Te,A.properties=Ot,A.renderLists=yt,A.shadowMap=ft,A.state=St,A.info=He}x!==pi&&(R=new hv(x,e.width,e.height,o,n,r));let lt=new Gu(A,H);this.xr=lt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(E){E!==void 0&&(Mt=E,this.setSize(bt,Pt,!1))},this.getSize=function(E){return E.set(bt,Pt)},this.setSize=function(E,B,Z=!0){if(lt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,Pt=B,e.width=Math.floor(E*Mt),e.height=Math.floor(B*Mt),Z===!0&&(e.style.width=E+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(bt*Mt,Pt*Mt).floor()},this.setDrawingBufferSize=function(E,B,Z){bt=E,Pt=B,Mt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===pi){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(Bt)},this.setViewport=function(E,B,Z,V){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,B,Z,V),St.viewport(N.copy(Bt).multiplyScalar(Wi()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,B,Z,V){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,B,Z,V),St.scissor(it.copy(fe).multiplyScalar(Wi()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){St.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){Ce=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Z=!0){let V=0;if(E){let X=!1;if(q!==null){let vt=q.texture.format;X=m.has(vt)}if(X){let vt=q.texture.type,Ct=g.has(vt),mt=U.getClearColor(),Tt=U.getClearAlpha(),Dt=mt.r,qt=mt.g,ie=mt.b;Ct?(y[0]=Dt,y[1]=qt,y[2]=ie,y[3]=Tt,H.clearBufferuiv(H.COLOR,0,y)):(M[0]=Dt,M[1]=qt,M[2]=ie,M[3]=Tt,H.clearBufferiv(H.COLOR,0,M))}else V|=H.COLOR_BUFFER_BIT}B&&(V|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&H.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),U.dispose(),yt.dispose(),K.dispose(),Xt.dispose(),Ot.dispose(),C.dispose(),ot.dispose(),W.dispose(),dt.dispose(),Nt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ud),lt.removeEventListener("sessionend",dd),gs.stop()};function Ut(E){E.preventDefault(),la("WebGLRenderer: Context Lost."),I=!0}function Yt(){la("WebGLRenderer: Context Restored."),I=!1;let E=He.autoReset,B=ft.enabled,Z=ft.autoUpdate,V=ft.needsUpdate,X=ft.type;Zt(),He.autoReset=E,ft.enabled=B,ft.autoUpdate=Z,ft.needsUpdate=V,ft.type=X}function wt(E){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let B=E.target;B.removeEventListener("dispose",pe),Ze(B)}function Ze(E){Yn(E),Ot.remove(E)}function Yn(E){let B=Ot.get(E).programs;B!==void 0&&(B.forEach(function(Z){et.releaseProgram(Z)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Z,V,X,vt){B===null&&(B=Gi);let Ct=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=Dm(E,B,Z,V,X);St.setMaterial(V,Ct);let Tt=Z.index,Dt=1;if(V.wireframe===!0){if(Tt=W.getWireframeAttribute(Z),Tt===void 0)return;Dt=2}let qt=Z.drawRange,ie=Z.attributes.position,It=qt.start*Dt,ne=(qt.start+qt.count)*Dt;vt!==null&&(It=Math.max(It,vt.start*Dt),ne=Math.min(ne,(vt.start+vt.count)*Dt)),Tt!==null?(It=Math.max(It,0),ne=Math.min(ne,Tt.count)):ie!=null&&(It=Math.max(It,0),ne=Math.min(ne,ie.count));let Oe=ne-It;if(Oe<0||Oe===1/0)return;dt.setup(X,V,mt,Z,Tt);let ve,ye=j;if(Tt!==null&&(ve=w.get(Tt),ye=pt,ye.setIndex(ve)),X.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*Wi()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(X.isLine){let li=V.linewidth;li===void 0&&(li=1),St.setLineWidth(li*Wi()),X.isLineSegments?ye.setMode(H.LINES):X.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else X.isPoints?ye.setMode(H.POINTS):X.isSprite&&ye.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let li=X._multiDrawStarts,Lt=X._multiDrawCounts,_i=X._multiDrawCount,le=Tt?w.get(Tt).bytesPerElement:1,xs=Ot.get(V).currentProgram.getUniforms();for(let ci=0;ci<_i;ci++)xs.setValue(H,"_gl_DrawID",ci),ye.render(li[ci]/le,Lt[ci])}else if(X.isInstancedMesh)ye.renderInstances(It,Oe,X.count);else if(Z.isInstancedBufferGeometry){let li=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,li);ye.renderInstances(It,Oe,Lt)}else ye.render(It,Oe)};function hd(E,B,Z,V){F!==null&&E.isNodeMaterial&&F.setObject(V,E),ke===!0&&Q.setState(E,Z,!1),E.transparent===!0&&E.side===he&&E.forceSinglePass===!1?(E.side=ai,E.needsUpdate=!0,Hr(E,B,V),E.side=rs,E.needsUpdate=!0,Hr(E,B,V),E.side=he):Hr(E,B,V)}this.compile=function(E,B,Z=null){Z===null&&(Z=E),F!==null&&F.renderStart(E,B,Z),S=K.get(Z),S.init(B),_.push(S),Z.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==Z&&E.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Ei=this.localClippingEnabled,ke=Q.init(this.clippingPlanes,Ei),ke===!0&&Q.setGlobalState(this.clippingPlanes,B),F!==null&&ft.render(S.state.shadowsArray,Z,B);let V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let mt=vt[Ct];hd(mt,Z,B,X),V.add(mt)}else hd(vt,Z,B,X),V.add(vt)}),S=_.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(E,B,Z=null){let V=this.compile(E,B,Z);return new Promise(X=>{function vt(){if(V.forEach(function(Ct){let Tt=Ot.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Ct)}),V.size===0){X(E);return}setTimeout(vt,10)}Te.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let gh=null;function Im(E){gh&&gh(E)}function ud(){gs.stop()}function dd(){gs.start()}let gs=new bp;gs.setAnimationLoop(Im),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(E){gh=E,lt.setAnimationLoop(E),E===null?gs.stop():gs.start()},lt.addEventListener("sessionstart",ud),lt.addEventListener("sessionend",dd),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(E,B);let Z=lt.enabled===!0&&lt.isPresenting===!0,V=R!==null&&(q===null||Z)&&R.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,q),S=K.get(E,_.length),S.init(B),S.state.textureUnits=Xt.getTextureUnits(),_.push(S),Pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ni.setFromArrayCamera(B):ee.setFromProjectionMatrix(Pe,$i,B.reversedDepth),Ei=this.localClippingEnabled,ke=Q.init(this.clippingPlanes,Ei),T=yt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&xh(Ct,B,-1/0,A.sortObjects)}xh(E,B,0,A.sortObjects),T.finish(),F!==null&&F.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(Gt,Ce),Vi=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Vi&&U.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Q.beginShadows();let X=S.state.shadowsArray;if(ft.render(X,E,B),ke===!0&&Q.endShadows(),(V&&R.hasRenderPass())===!1){let Ct=T.opaque,mt=T.transmissive;if(S.setupLights(),B.isArrayCamera){let Tt=B.cameras;if(mt.length>0)for(let Dt=0,qt=Tt.length;Dt<qt;Dt++){let ie=Tt[Dt];pd(Ct,mt,E,ie)}Vi&&U.render(E);for(let Dt=0,qt=Tt.length;Dt<qt;Dt++){let ie=Tt[Dt];fd(T,E,ie,ie.viewport)}}else mt.length>0&&pd(Ct,mt,E,B),Vi&&U.render(E),fd(T,E,B)}q!==null&&O===0&&(Xt.updateMultisampleRenderTarget(q),Xt.updateRenderTargetMipmap(q)),V&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),dt.resetDefaultState(),z=-1,$=null,_.pop(),_.length>0?(S=_[_.length-1],Xt.setTextureUnits(S.state.textureUnits),ke===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function xh(E,B,Z,V){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ct=B.isArrayCamera?ni:ee;if(!E.frustumCulled||E.intersectsFrustum(Ct)){V&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);let mt=ot.update(E),Tt=E.material;Tt.visible&&T.push(E,mt,Tt,Z,Ye.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Ct=B.isArrayCamera?ni:ee;if(!E.frustumCulled||E.intersectsFrustum(Ct)){let mt=ot.update(E),Tt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ye.copy(mt.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(Tt)){let Dt=mt.groups;for(let qt=0,ie=Dt.length;qt<ie;qt++){let It=Dt[qt],ne=Tt[It.materialIndex];ne&&ne.visible&&T.push(E,mt,ne,Z,Ye.z,It,B)}}else Tt.visible&&T.push(E,mt,Tt,Z,Ye.z,null,B)}}}let vt=E.children;for(let Ct=0,mt=vt.length;Ct<mt;Ct++)xh(vt[Ct],B,Z,V)}function fd(E,B,Z,V){let{opaque:X,transmissive:vt,transparent:Ct}=E;S.setupLightsView(Z),ke===!0&&Q.setGlobalState(A.clippingPlanes,Z),V&&St.viewport(N.copy(V)),X.length>0&&yo(X,B,Z),vt.length>0&&yo(vt,B,Z),Ct.length>0&&yo(Ct,B,Z),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function pd(E,B,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let It=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Ue(1,1,{generateMipmaps:!0,type:It?We:pi,minFilter:zn,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let vt=S.state.transmissionRenderTarget[V.id],Ct=V.viewport||N;vt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),Dt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(J),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Vi&&U.render(Z);let qt=A.toneMapping;A.toneMapping=yn;let ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),ke===!0&&Q.setGlobalState(A.clippingPlanes,V),yo(E,Z,V),Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ne=0,Oe=B.length;ne<Oe;ne++){let ve=B[ne],{object:ye,geometry:li,material:Lt,group:_i}=ve;if(Lt.side===he&&ye.layers.test(V.layers)){let le=Lt.side;Lt.side=ai,Lt.needsUpdate=!0,md(ye,Z,V,li,Lt,_i),Lt.side=le,Lt.needsUpdate=!0,It=!0}}It===!0&&(Xt.updateMultisampleRenderTarget(vt),Xt.updateRenderTargetMipmap(vt))}A.setRenderTarget(mt,Tt,Dt),A.setClearColor(J,xt),ie!==void 0&&(V.viewport=ie),A.toneMapping=qt}function yo(E,B,Z){let V=B.isScene===!0?B.overrideMaterial:null;for(let X=0,vt=E.length;X<vt;X++){let Ct=E[X],{object:mt,geometry:Tt,group:Dt}=Ct,qt=Ct.material;qt.allowOverride===!0&&V!==null&&(qt=V),mt.layers.test(Z.layers)&&md(mt,B,Z,Tt,qt,Dt)}}function md(E,B,Z,V,X,vt){F!==null&&X.isNodeMaterial&&F.setObject(E,X),E.onBeforeRender(A,B,Z,V,X,vt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(A,B,Z,V,E,vt),X.transparent===!0&&X.side===he&&X.forceSinglePass===!1?(X.side=ai,X.needsUpdate=!0,A.renderBufferDirect(Z,B,V,X,E,vt),X.side=rs,X.needsUpdate=!0,A.renderBufferDirect(Z,B,V,X,E,vt),X.side=he):A.renderBufferDirect(Z,B,V,X,E,vt),E.onAfterRender(A,B,Z,V,X,vt)}function gd(E){let B=0;for(let Z of E)Z.texture!==null&&B++;return B}function Hr(E,B,Z){B.isScene!==!0&&(B=Gi);let V=Ot.get(E),X=S.state.lights,vt=S.state.shadowsArray,Ct=X.state.version,mt=et.getParameters(E,X.state,vt,B,Z,S.state.lightProbeGridArray),Tt=et.getProgramCacheKey(mt),Dt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,V.fog=B.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=C.get(E.envMap||V.environment,qt),V.envMapRotation=V.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",pe),Dt=new Map,V.programs=Dt,V.programVariants=new Map);let ie=Dt.get(Tt);if(ie!==void 0){if(V.currentProgram===ie&&V.lightsStateVersion===Ct)return yd(E,mt),ie}else mt.uniforms=et.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,Z,mt),E.onBeforeCompile(mt,A),ie=et.acquireProgram(mt,Tt),Dt.set(Tt,ie),V.uniforms=mt.uniforms;let It=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=Q.uniform),yd(E,mt),V.needsLights=Um(E),V.lightsStateVersion=Ct,V.needsLights&&(It.ambientLightColor.value=X.state.ambient,It.lightProbe.value=X.state.probe,It.sunLights.value=X.state.sun,It.sunLightShadows.value=X.state.sunShadow,It.directionalLights.value=X.state.directional,It.directionalLightShadows.value=X.state.directionalShadow,It.spotLights.value=X.state.spot,It.spotLightShadows.value=X.state.spotShadow,It.rectAreaLights.value=X.state.rectArea,It.ltc_1.value=X.state.rectAreaLTC1,It.ltc_2.value=X.state.rectAreaLTC2,It.pointLights.value=X.state.point,It.pointLightShadows.value=X.state.pointShadow,It.hemisphereLights.value=X.state.hemi,It.sunShadowMatrix.value=X.state.sunShadowMatrix,It.sunShadowCascade.value=X.state.sunShadowCascade,It.directionalShadowMatrix.value=X.state.directionalShadowMatrix,It.spotLightMatrix.value=X.state.spotLightMatrix,It.spotLightMap.value=X.state.spotLightMap,It.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=gd(S.state.lightProbeGridArray),V.currentProgram=ie,V.uniformsList=null,ie}function Lm(E,B,Z,V,X){let vt=Ot.get(E),Ct=vt.currentProgram.id+","+V+","+X,mt=vt.programVariants.get(Ct);return mt===void 0?(mt=Hr(E,B,Z),vt.programVariants.set(Ct,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=X),mt}function xd(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function yd(E,B){let Z=Ot.get(E);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Dm(E,B,Z,V,X){B.isScene!==!0&&(B=Gi),Xt.resetTextureUnits();let vt=B.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?B.environment:null,mt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Kt.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Dt=C.get(V.envMap||Ct,Tt),qt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),It=!!Z.morphAttributes.position,ne=!!Z.morphAttributes.normal,Oe=!!Z.morphAttributes.color,ve=yn;V.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ve=A.toneMapping);let ye=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,li=ye!==void 0?ye.length:0,Lt=Ot.get(V),_i=S.state.lights;if(ke===!0&&(Ei===!0||E!==$)){let Ie=E===$&&V.id===z;Q.setState(V,E,Ie)}let le=!1,xs=!1;V.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==_i.state.version||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==Dt||V.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Q.numPlanes||Lt.numIntersection!==Q.numIntersection)||Lt.vertexAlphas!==qt||Lt.vertexTangents!==ie||Lt.morphTargets!==It||Lt.morphNormals!==ne||Lt.morphColors!==Oe||Lt.morphTargetsCount!==li||Lt.numLightProbeGrids!==gd(S.state.lightProbeGridArray)?le=!0:(Lt.outputColorSpace!==mt||Lt.toneMapping!==ve)&&(xs=!0):(le=!0,Lt.__version=V.version);let ci=Lt.currentProgram;(le===!0||xs===!0)&&(ci=xs===!0?Lm(V,B,X,mt,ve):Hr(V,B,X),F&&V.isNodeMaterial&&F.onUpdateProgram(V,ci,Lt));let vo=!1,Zn=!1,ys=!1,re=ci.getUniforms(),si=Lt.uniforms;if(St.useProgram(ci.program)&&(vo=!0,Zn=!0,ys=!0),V.id!==z&&(z=V.id,Zn=!0),vo||$!==E){St.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),re.setValue(H,"projectionMatrix",E.projectionMatrix),re.setValue(H,"viewMatrix",E.matrixWorldInverse);let Je=re.map.cameraPosition;Je!==void 0&&Je.setValue(H,un.setFromMatrixPosition(E.matrixWorld)),Ae.logarithmicDepthBuffer&&re.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&re.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,Zn=!0,ys=!0)}if(Lt.needsLights&&(_i.state.sunShadowMap.length>0&&re.setValue(H,"sunShadowMap",_i.state.sunShadowMap,Xt),_i.state.directionalShadowMap.length>0&&re.setValue(H,"directionalShadowMap",_i.state.directionalShadowMap,Xt),_i.state.spotShadowMap.length>0&&re.setValue(H,"spotShadowMap",_i.state.spotShadowMap,Xt),_i.state.pointShadowMap.length>0&&re.setValue(H,"pointShadowMap",_i.state.pointShadowMap,Xt)),X.isSkinnedMesh){re.setOptional(H,X,"bindMatrix"),re.setOptional(H,X,"bindMatrixInverse");let Ie=X.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),re.setValue(H,"boneTexture",Ie.boneTexture,Xt))}X.isBatchedMesh&&(re.setOptional(H,X,"batchingTexture"),re.setValue(H,"batchingTexture",X._matricesTexture,Xt),re.setOptional(H,X,"batchingIdTexture"),re.setValue(H,"batchingIdTexture",X._indirectTexture,Xt),re.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&re.setValue(H,"batchingColorTexture",X._colorsTexture,Xt));let Ji=Z.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&tt.update(X,Z,ci),(Zn||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,re.setValue(H,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&B.environment!==null&&(si.envMapIntensity.value=B.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=q_()),Zn){if(re.setValue(H,"toneMappingExposure",A.toneMappingExposure),Lt.needsLights&&Nm(si,ys),vt&&V.fog===!0&&ut.refreshFogUniforms(si,vt),ut.refreshMaterialUniforms(si,V,Mt,Pt,S.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ie=b,Je=0;for(let An of S.state.lightProbeGridArray)An.texture!==null&&(Ie.textures[Je]=An.texture,Ie.min[Je]=An.boundingBox.min,Ie.max[Je]=An.boundingBox.max,Ie.resolution[Je]=An.resolution,Je++);for(let An in Ie)Ie[An].length=Je;si.probesSH.value=Ie.textures,si.probesMin.value=Ie.min,si.probesMax.value=Ie.max,si.probesResolution.value=Ie.resolution}Ir.upload(H,xd(Lt),si,Xt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ir.upload(H,xd(Lt),si,Xt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&re.setValue(H,"center",X.center),re.setValue(H,"modelViewMatrix",X.modelViewMatrix),re.setValue(H,"normalMatrix",X.normalMatrix),re.setValue(H,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Ie=V.uniformsGroups;for(let Je=0,An=Ie.length;Je<An;Je++){let _d=Ie[Je];Nt.update(_d,ci),Nt.bind(_d,ci)}}return ci}function Nm(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Um(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,B,Z){let V=Ot.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=B,Ot.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Z=Ot.get(E);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Z=0){q=E,G=B,O=Z;let V=null,X=!1,vt=!1;if(E){let mt=Ot.get(E);if(mt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(H.FRAMEBUFFER,mt.__webglFramebuffer),N.copy(E.viewport),it.copy(E.scissor),At=E.scissorTest,St.viewport(N),St.scissor(it),St.setScissorTest(At),z=-1;return}else if(mt.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(mt.__hasExternalTextures)Xt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(mt.__boundDepthTexture!==qt){if(qt!==null&&Ot.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}let Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let Dt=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[B])?V=Dt[B][Z]:V=Dt[B],X=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?V=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?V=Dt[Z]:V=Dt,N.copy(E.viewport),it.copy(E.scissor),At=E.scissorTest}else N.copy(Bt).multiplyScalar(Mt).floor(),it.copy(fe).multiplyScalar(Mt).floor(),At=xe;if(Z!==0&&(V=D),St.bindFramebuffer(H.FRAMEBUFFER,V)&&St.drawBuffers(E,V),St.viewport(N),St.scissor(it),St.setScissorTest(At),X){let mt=Ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,mt.__webglTexture,Z)}else if(vt){let mt=B;for(let Tt=0;Tt<E.textures.length;Tt++){let Dt=Ot.get(E.textures[Tt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Tt,Dt.__webglTexture,Z,mt)}}else if(E!==null&&Z!==0){let mt=Ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,Z)}z=-1};function vd(E){let B=Ot.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Ae.textureFormatReadable(E.format),B.__typeReadable=Ae.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Z,V,X,vt,Ct,mt=0){if(!(E&&E.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){St.bindFramebuffer(H.FRAMEBUFFER,Tt);try{let Dt=E.textures[mt],qt=Dt.format,ie=Dt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+mt);let It=vd(Dt);if(It.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-V&&Z>=0&&Z<=E.height-X&&H.readPixels(B,Z,V,X,ht.convert(qt),ht.convert(ie),vt)}finally{let Dt=q!==null?Ot.get(q).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Z,V,X,vt,Ct,mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(B>=0&&B<=E.width-V&&Z>=0&&Z<=E.height-X){St.bindFramebuffer(H.FRAMEBUFFER,Tt);let Dt=E.textures[mt],qt=Dt.format,ie=Dt.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+mt);let It=vd(Dt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ne),H.bufferData(H.PIXEL_PACK_BUFFER,vt.byteLength,H.STREAM_READ),H.readPixels(B,Z,V,X,ht.convert(qt),ht.convert(ie),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Oe=q!==null?Ot.get(q).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Oe);let ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Wf(H,ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ne),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,vt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ne),H.deleteSync(ve),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Z=0){let V=Math.pow(2,-Z),X=Math.floor(E.image.width*V),vt=Math.floor(E.image.height*V),Ct=B!==null?B.x:0,mt=B!==null?B.y:0;Xt.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Ct,mt,X,vt),St.unbindTexture()},this.copyTextureToTexture=function(E,B,Z=null,V=null,X=0,vt=0){let Ct,mt,Tt,Dt,qt,ie,It,ne,Oe,ve=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(Z!==null)Ct=Z.max.x-Z.min.x,mt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,Dt=Z.min.x,qt=Z.min.y,ie=Z.isBox3?Z.min.z:0;else{let re=Math.pow(2,-X);Ct=Math.floor(ve.width*re),mt=Math.floor(ve.height*re),E.isDataArrayTexture?Tt=ve.depth:E.isData3DTexture?Tt=Math.floor(ve.depth*re):Tt=1,Dt=0,qt=0,ie=0}V!==null?(It=V.x,ne=V.y,Oe=V.z):(It=0,ne=0,Oe=0);let ye=ht.convert(B.format),li=ht.convert(B.type),Lt;B.isData3DTexture?(Xt.setTexture3D(B,0),Lt=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Xt.setTexture2DArray(B,0),Lt=H.TEXTURE_2D_ARRAY):(Xt.setTexture2D(B,0),Lt=H.TEXTURE_2D),St.activeTexture(H.TEXTURE0),St.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),St.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),St.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let _i=St.getParameter(H.UNPACK_ROW_LENGTH),le=St.getParameter(H.UNPACK_IMAGE_HEIGHT),xs=St.getParameter(H.UNPACK_SKIP_PIXELS),ci=St.getParameter(H.UNPACK_SKIP_ROWS),vo=St.getParameter(H.UNPACK_SKIP_IMAGES);St.pixelStorei(H.UNPACK_ROW_LENGTH,ve.width),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ve.height),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),St.pixelStorei(H.UNPACK_SKIP_ROWS,qt),St.pixelStorei(H.UNPACK_SKIP_IMAGES,ie);let Zn=E.isDataArrayTexture||E.isData3DTexture,ys=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let re=Ot.get(E),si=Ot.get(B),Ji=Ot.get(re.__renderTarget),Ie=Ot.get(si.__renderTarget);St.bindFramebuffer(H.READ_FRAMEBUFFER,Ji.__webglFramebuffer),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Je=0;Je<Tt;Je++)Zn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,X,ie+Je),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.get(B).__webglTexture,vt,Oe+Je)),H.blitFramebuffer(Dt,qt,Dt+Ct,qt+mt,It,ne,It+Ct,ne+mt,H.DEPTH_BUFFER_BIT,H.NEAREST);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Ot.has(E)){let re=Ot.get(E),si=Ot.get(B);St.bindFramebuffer(H.READ_FRAMEBUFFER,P),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let Ji=0;Ji<Tt;Ji++)Zn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.__webglTexture,X,ie+Ji):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,re.__webglTexture,X),ys?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,si.__webglTexture,vt,Oe+Ji):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,si.__webglTexture,vt),X!==0?H.blitFramebuffer(Dt,qt,Dt+Ct,qt+mt,It,ne,It+Ct,ne+mt,H.COLOR_BUFFER_BIT,H.NEAREST):ys?H.copyTexSubImage3D(Lt,vt,It,ne,Oe+Ji,Dt,qt,Ct,mt):H.copyTexSubImage2D(Lt,vt,It,ne,Dt,qt,Ct,mt);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ys?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Lt,vt,It,ne,Oe,Ct,mt,Tt,ye,li,ve.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Lt,vt,It,ne,Oe,Ct,mt,Tt,ye,ve.data):H.texSubImage3D(Lt,vt,It,ne,Oe,Ct,mt,Tt,ye,li,ve):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,vt,It,ne,Ct,mt,ye,li,ve.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,vt,It,ne,ve.width,ve.height,ye,ve.data):H.texSubImage2D(H.TEXTURE_2D,vt,It,ne,Ct,mt,ye,li,ve);St.pixelStorei(H.UNPACK_ROW_LENGTH,_i),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,le),St.pixelStorei(H.UNPACK_SKIP_PIXELS,xs),St.pixelStorei(H.UNPACK_SKIP_ROWS,ci),St.pixelStorei(H.UNPACK_SKIP_IMAGES,vo),vt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Lt),St.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){G=0,O=0,q=null,St.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Dr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$_=new As(-1,1,1,-1,0,1),Vu=class extends ce{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},Y_=new Vu,os=class{constructor(t){this._mesh=new ct(Y_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Rc=class extends Fi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gn.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new os(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var no=class extends Fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Cc=class extends Fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Pc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new st);this._width=i.width,this._height=i.height,e=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rc(Dr),this.copyPass.material.blending=On,this.timer=new Ba}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}no!==void 0&&(a instanceof no?i=!0:a instanceof Cc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ic=class extends Fi{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new rt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var Lp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Nr=class s extends Fi{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(r,a,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ue(r,a,{type:We,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ue(r,a,{type:We,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Lp;this.highPassUniforms=Gn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gn.clone(Dr.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:Dr.vertexShader,fragmentShader:Dr.fragmentShader,premultipliedAlpha:!0,blending:be,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new rt,this._oldClearAlpha=1,this._basic=new ue,this._fsQuad=new os(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Ee({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Nr.BlurDirectionX=new st(1,0);Nr.BlurDirectionY=new st(0,1);var so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Lc=class extends Fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Gn.clone(so.uniforms),this.material=new Sr({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ka?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var{lerp:Ns}=bc,xi=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let s=0;s<256;s++)xi[256+s]=xi[s];function Wu(s){return s*s*s*(s*(s*6-15)+10)}function ls(s,t,e,i){let n=s&15,r=n<8?t:e,a=n<4?e:n==12||n==14?t:i;return((n&1)==0?r:-r)+((n&2)==0?a:-a)}var Dc=class{noise(t,e,i){let n=Math.floor(t),r=Math.floor(e),a=Math.floor(i),o=n&255,l=r&255,c=a&255;t-=n,e-=r,i-=a;let h=t-1,u=e-1,d=i-1,f=Wu(t),p=Wu(e),x=Wu(i),m=xi[o]+l,g=xi[m]+c,y=xi[m+1]+c,M=xi[o+1]+l,b=xi[M]+c,T=xi[M+1]+c;return Ns(Ns(Ns(ls(xi[g],t,e,i),ls(xi[b],h,e,i),f),Ns(ls(xi[y],t,u,i),ls(xi[T],h,u,i),f),p),Ns(Ns(ls(xi[g+1],t,e,d),ls(xi[b+1],h,e,d),f),Ns(ls(xi[y+1],t,u,d),ls(xi[T+1],h,u,d),f),p),x)}};function cs(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var oe=(s,t,e)=>Math.min(e,Math.max(t,s)),Me=(s,t,e)=>s+(t-s)*e,De=(s,t,e)=>{let i=oe((e-s)/(t-s),0,1);return i*i*(3-2*i)},Fe=(s,t,e,i)=>Me(s,t,1-Math.exp(-e*i));function Z_(s,t){return((t-s+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI}function Dp(s,t,e){return s+Z_(s,t)*e}var J_=new Dc;function j_(s,t,e=0){return J_.noise(s,e*17.13+3.7,t)}function Vn(s,t,e=4,i=0){let n=1,r=1,a=0,o=0;for(let l=0;l<e;l++)a+=n*j_(s*r,t*r,i+l),o+=n,n*=.5,r*=2;return a/o}var K_="٠١٢٣٤٥٦٧٨٩",gt=s=>String(s).replace(/\d/g,t=>K_[t]);function an(s,t=Math.random){let e=s.slice();for(let i=e.length-1;i>0;i--){let n=Math.floor(t()*(i+1));[e[i],e[n]]=[e[n],e[i]]}return e}function Nc(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o,c=l?((s-e)*a+(t-i)*o)/l:0;return c=oe(c,0,1),Math.hypot(s-(e+a*c),t-(i+o*c))}var Q_=[[0,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24],[4.6,529722,1979240,11123967,.55,6651844,3748947,.9,1385806,1,.24],[5.5,1915512,15305308,16756858,.15,7571128,2894904,.9,8088192,.4,.42],[6,3828408,16757628,16757370,0,10137816,4866616,.95,13214862,.1,.6],[6.3,4554956,16763284,16761998,.7,11059428,5590080,1,13808796,0,.72],[7.4,4164576,16769720,16769200,2,12375807,7037520,1.05,14078660,0,.9],[9.5,2916326,12181759,16772820,2.7,13624575,8025184,1.1,12115190,0,1],[13,2586595,12904191,16775143,2.9,13953279,8288356,1.1,12574968,0,1],[16,3506652,13952754,16772556,2.7,13623542,8024156,1.05,13163754,0,.96],[17.3,4876968,16757611,16753246,1.6,12628160,6969928,1,14198148,0,.82],[18,3753866,15758922,16747088,0,9472180,3945528,.92,11563112,.15,.56],[18.5,1976934,12078930,11123967,.2,6449828,2368562,.9,5454940,.6,.36],[19.4,661048,2305122,11123967,.55,6651844,3748947,.9,1385806,1,.24],[24,397358,1452382,11123967,.6,6651844,3748947,.9,1121860,1,.24]],Uc=Q_.map(s=>({t:s[0],zen:new rt(s[1]),hor:new rt(s[2]),sun:new rt(s[3]),li:s[4],hs:new rt(s[5]),hg:new rt(s[6]),hi:s[7],fog:new rt(s[8]),stars:s[9],day:s[10]})),Np=new rt(9081244),Fc=1400,Oc=class{constructor(t){this.scene=t,this.time=9.2,this.speed=.02,this.overcast=0,this.rain=0,this._overT=0,this._rainT=0,this._anim=null,this.sunDir=new L(0,1,0),this.moonDir=new L(0,-1,0),this.lightDir=new L(0,1,0),this.night=0,this.U={uTime:{value:0},uSunDir:{value:this.sunDir},uMoonDir:{value:this.moonDir},uLightDir:{value:this.lightDir},uSunColor:{value:new rt},uSunWarm:{value:new rt(16769704)},uZenith:{value:new rt},uHorizon:{value:new rt},uFogColor:{value:new rt},uFog:{value:new st(160,1e3)},uDay:{value:1},uStars:{value:0},uCloud:{value:.35},uOvercast:{value:0}};let e=new ct(new we(1500,40,20),new Ee({side:ai,depthWrite:!1,fog:!1,uniforms:this.U,vertexShader:`
          varying vec3 vDir;
          void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
          uniform vec3 uZenith, uHorizon, uSunDir, uMoonDir, uSunWarm;
          uniform float uTime, uStars, uCloud, uOvercast, uDay;
          varying vec3 vDir;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float vnoise(vec2 p){
            vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
            return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
          }
          float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
          float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
          void main(){
            vec3 d = normalize(vDir);
            float h = clamp(d.y, 0.0, 1.0);
            vec3 col = mix(uHorizon, uZenith, pow(h, 0.33));
            col = mix(col, uHorizon * 0.8, smoothstep(0.0, 0.3, -d.y));
            vec3 grey = vec3(0.46, 0.49, 0.55) * (0.3 + 0.7 * uDay);
            col = mix(col, grey, uOvercast * 0.75);

            float sunVis = smoothstep(-0.12, 0.02, uSunDir.y) * (1.0 - uOvercast * 0.85);
            float sd = max(dot(d, uSunDir), 0.0);
            col += uSunWarm * (pow(sd, 6.0) * 0.16 + pow(sd, 70.0) * 0.4) * sunVis;
            col += uSunWarm * smoothstep(0.9990, 0.9996, sd) * 7.0 * sunVis;

            float moonVis = smoothstep(-0.05, 0.1, uMoonDir.y) * (1.0 - smoothstep(-0.1, 0.05, uSunDir.y)) * (1.0 - uOvercast * 0.8);
            float md = dot(d, uMoonDir);
            float disc = smoothstep(0.9980, 0.9986, md);
            vec3 off = normalize(uMoonDir + vec3(0.04, 0.022, 0.0));
            float cut = smoothstep(0.9976, 0.9985, dot(d, off));
            float cres = clamp(disc - cut, 0.0, 1.0);
            col += vec3(1.0, 0.96, 0.82) * cres * 4.0 * moonVis;
            col += vec3(0.55, 0.65, 1.0) * pow(max(md, 0.0), 80.0) * 0.3 * moonVis;

            if (uStars > 0.01 && d.y > -0.05) {
              vec3 p = d * 170.0; vec3 ip = floor(p); vec3 fp = fract(p) - 0.5;
              float hs = hash3(ip);
              float st = step(0.986, hs) * (1.0 - smoothstep(0.04, 0.42, length(fp)));
              float tw = 0.65 + 0.35 * sin(uTime * 2.5 + hs * 300.0);
              col += vec3(1.0, 0.97, 0.9) * st * tw * uStars * 2.4 * smoothstep(-0.05, 0.2, d.y) * (1.0 - uOvercast);
            }

            if (d.y > 0.0) {
              vec2 uv = d.xz / (d.y + 0.14);
              uv = uv * 0.55 + vec2(uTime * 0.006, uTime * 0.003);
              float n = fbm(uv * 2.1);
              float cov = mix(0.64, 0.28, clamp(uCloud + uOvercast * 0.8, 0.0, 1.0));
              float c = smoothstep(cov, cov + 0.13, n) * smoothstep(0.0, 0.12, d.y);
              // Cooler shaded cores and a sunlit edge on the cloud bank.
              float edge = 1.0 - smoothstep(cov + 0.06, cov + 0.19, n);
              vec3 lit = mix(uHorizon, vec3(1.0), 0.42) * (0.76 + edge * 0.37);
              lit = mix(uHorizon * 0.53, lit, smoothstep(0.27, 0.92, uDay));
              lit += edge * uSunWarm * 0.28 * sunVis;
              lit += uSunWarm * pow(sd, 4.0) * 0.5 * sunVis;
              lit = mix(lit, grey * 0.85, uOvercast);
              col = mix(col, lit, c * 0.92);
            }
            gl_FragColor = vec4(col, 1.0);
          }`}));e.frustumCulled=!1,e.renderOrder=-10,this.dome=e,t.add(e),this.sun=new za(16777215,3),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.left=-75,i.camera.right=75,i.camera.top=75,i.camera.bottom=-75,i.camera.near=1,i.camera.far=520,i.bias=-18e-5,i.normalBias=.13,i.radius=2.2,t.add(this.sun,this.sun.target),this.hemi=new Na(16777215,7829367,1),t.add(this.hemi),this.fog=new ua(12377333,160,1e3),t.fog=this.fog;let n=new Float32Array(Fc*6);this._rainSeed=new Float32Array(Fc*3);for(let a=0;a<Fc;a++)this._rainSeed[a*3]=(Math.random()-.5)*70,this._rainSeed[a*3+1]=Math.random()*40,this._rainSeed[a*3+2]=(Math.random()-.5)*70;let r=new ce;r.setAttribute("position",new Re(n,3)),this.rainMesh=new xa(r,new xr({color:12572415,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.rainMesh.frustumCulled=!1,this.rainMesh.visible=!1,t.add(this.rainMesh),this._s={zen:new rt,hor:new rt,sun:new rt,hs:new rt,hg:new rt,fog:new rt,li:1,hi:1,stars:0,day:1}}sample(t){let e=0;for(;e<Uc.length-2&&t>=Uc[e+1].t;)e++;let i=Uc[e],n=Uc[e+1],r=oe((t-i.t)/(n.t-i.t),0,1),a=this._s;return a.zen.lerpColors(i.zen,n.zen,r),a.hor.lerpColors(i.hor,n.hor,r),a.sun.lerpColors(i.sun,n.sun,r),a.hs.lerpColors(i.hs,n.hs,r),a.hg.lerpColors(i.hg,n.hg,r),a.fog.lerpColors(i.fog,n.fog,r),a.li=Me(i.li,n.li,r),a.hi=Me(i.hi,n.hi,r),a.stars=Me(i.stars,n.stars,r),a.day=Me(i.day,n.day,r),a}setTime(t){this.time=(t%24+24)%24,this._anim=null}animateTo(t,e=2.5){return new Promise(i=>{let n=((t-this.time)%24+24)%24;if(n<.01){i();return}this._anim&&this._anim.res(),this._anim={from:this.time,delta:n,dur:e,e:0,res:i}})}setWeather(t){this._overT=t==="rain"?1:t==="cloudy"?.55:0,this._rainT=t==="rain"?1:0}update(t,e,i){if(this.U.uTime.value+=t,this._anim){let l=this._anim;l.e+=t;let c=oe(l.e/l.dur,0,1),h=c*c*(3-2*c);this.time=(l.from+l.delta*h)%24,c>=1&&(this._anim=null,l.res())}else if(this.speed){let l=this.time>19.4||this.time<4.8?3:1;this.time=(this.time+this.speed*l*t)%24}this.overcast=Me(this.overcast,this._overT,1-Math.exp(-.9*t)),this.rain=Me(this.rain,this._rainT,1-Math.exp(-.9*t));let n=this.sample(this.time),r=(this.time-6)/12*Math.PI;this.sunDir.set(Math.cos(r),Math.sin(r)*.9,Math.sin(r)*.38+.14).normalize(),this.moonDir.set(Math.cos(r+Math.PI)*.8,Math.sin(r+Math.PI)*.9,Math.sin(r+Math.PI)*.3-.3).normalize(),this.lightDir.copy(this.sunDir.y>0?this.sunDir:this.moonDir),this.lightDir.y<.16&&(this.lightDir.y=.16,this.lightDir.normalize()),this.night=1-De(.25,.7,n.day);let a=this.U,o=this.overcast;if(a.uZenith.value.copy(n.zen).multiplyScalar(.68),a.uHorizon.value.copy(n.hor),a.uSunColor.value.copy(n.sun).multiplyScalar(1-o*.8),a.uDay.value=n.day*(1-o*.25),a.uStars.value=n.stars,a.uOvercast.value=o,a.uFogColor.value.copy(n.fog).lerp(Np,o*.6).multiplyScalar(1-o*.15*(1-n.day)),a.uFog.value.set(Me(26,12,o),Me(475,245,o)),this.fog.color.copy(a.uFogColor.value),this.fog.near=a.uFog.value.x,this.fog.far=a.uFog.value.y,this.sun.color.copy(n.sun),this.sun.intensity=n.li*(1-o*.7),this.sun.position.copy(i).addScaledVector(this.lightDir,240),this.sun.target.position.copy(i),this.hemi.color.copy(n.hs).lerp(Np,o*.5),this.hemi.groundColor.copy(n.hg).multiplyScalar(1.28),this.hemi.intensity=n.hi*(1.4+.65*this.night)*(1-o*.12),this.dome.position.copy(e.position),this.rain>.02){this.rainMesh.visible=!0,this.rainMesh.material.opacity=.55*this.rain;let l=this.rainMesh.geometry.attributes.position.array,c=this._rainSeed,h=e.position.x,u=e.position.y,d=e.position.z,f=this.U.uTime.value;for(let p=0;p<Fc;p++){let x=h+c[p*3],m=d+c[p*3+2],g=u+22-(c[p*3+1]+f*34)%40,y=p*6;l[y]=x,l[y+1]=g,l[y+2]=m,l[y+3]=x+.12,l[y+4]=g-.9,l[y+5]=m}this.rainMesh.geometry.attributes.position.needsUpdate=!0}else this.rainMesh.visible=!1}};function Fp(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Up(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Up(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Up(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Re(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var zc=new se,Bc=new Ti,kc=new Li,Op=new L,zp=new L,Hc=new rt,Xu={value:0},Vt=class{constructor(){this.parts=[]}add(t,e,i=0,n=0,r=0,a=0,o=0,l=0,c=1,h=1,u=1){let d=t.index?t.toNonIndexed():t.clone();t.dispose(),kc.set(a,o,l),Bc.setFromEuler(kc),zc.compose(Op.set(i,n,r),Bc,zp.set(c,h,u)),d.applyMatrix4(zc),Hc.set(e);let f=d.attributes.position.count,p=new Float32Array(f*3);for(let x=0;x<f;x++)p[x*3]=Hc.r,p[x*3+1]=Hc.g,p[x*3+2]=Hc.b;d.setAttribute("color",new Re(p,3));for(let x of Object.keys(d.attributes))x!=="position"&&x!=="normal"&&x!=="color"&&d.deleteAttribute(x);return d.attributes.normal||d.computeVertexNormals(),this.parts.push(d),this}box(t,e,i,n,r=0,a=0,o=0,l=0){return this.add(new de(t,e,i),n,r,a,o,0,l,0)}cyl(t,e,i,n,r=0,a=0,o=0,l=10,c=!1){return this.add(new Qt(t,e,i,l,1,c),n,r,a,o)}sphere(t,e,i=0,n=0,r=0,a=1,o=1,l=1,c=12,h=8){return this.add(new we(t,c,h),e,i,n,r,0,0,0,a,o,l)}dome(t,e,i=0,n=0,r=0,a=1,o=18){return this.add(new we(t,o,9,0,Math.PI*2,0,Math.PI/2),e,i,n,r,0,0,0,1,a,1)}cone(t,e,i,n=0,r=0,a=0,o=10){return this.add(new Qe(t,e,o),i,n,r,a)}torus(t,e,i,n=0,r=0,a=0,o=Math.PI/2,l=24,c=Math.PI*2,h=0,u=0){return this.add(new fi(t,e,6,l,c),i,n,r,a,o,h,u)}archTop(t,e,i,n,r,a,o=0){let l=new Qt(t/2,t/2,e,14,1,!1,0,Math.PI);return l.rotateX(Math.PI/2),l.rotateZ(Math.PI/2),this.add(l,i,n,r,a,0,o,0)}arch(t,e,i,n,r,a,o=0,l=.12){return this.add(new de(t,e,l),i,n,r+e/2,a,0,o,0),this.archTop(t,l,i,n,r+e,a,o)}merge(t,e=0,i=0,n=0,r=0,a=1){let o=t.clone();return kc.set(0,r,0),Bc.setFromEuler(kc),zc.compose(Op.set(e,i,n),Bc,zp.set(a,a,a)),o.applyMatrix4(zc),this.parts.push(o),this}get empty(){return this.parts.length===0}geometry(){let t=Fp(this.parts,!1);return this.parts.forEach(e=>e.dispose()),this.parts=[],t.computeBoundingSphere(),t}mesh(t,e=!0){let i=new ct(this.geometry(),t);return i.castShadow=e,i.receiveShadow=e,i}},me={flat:new $t({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),smooth:new $t({vertexColors:!0,roughness:.7,metalness:0}),double:new $t({vertexColors:!0,roughness:.9,flatShading:!0,side:he}),gold:new $t({color:15251530,roughness:.35,metalness:.35,emissive:4862464,emissiveIntensity:.6})};function Oi(s=1){let t=new ue({vertexColors:!0,toneMapped:!1});return t.color.setScalar(s),t}function ao(s,t=0,e=.02){return s.customProgramCacheKey=()=>`wind:${t}:${e}`,s.onBeforeCompile=i=>{i.uniforms.uWind=Xu,i.vertexShader=`uniform float uWind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       #ifdef USE_INSTANCING
         float wph = instanceMatrix[3][0] * 0.21 + instanceMatrix[3][2] * 0.17;
       #else
         float wph = 0.0;
       #endif
       float wamt = max(position.y - ${t.toFixed(2)}, 0.0) * ${e.toFixed(4)};
       transformed.x += sin(uWind * 1.3 + wph + position.y * 0.35) * wamt;
       transformed.z += cos(uWind * 1.1 + wph * 1.3) * wamt * 0.7;`)},s}function Wn(s,t,e,i={}){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d",{willReadFrequently:!0});e(r,s,t);let a=new ws(n);return a.colorSpace=Ge,a.anisotropy=8,i.repeat&&(a.wrapS=a.wrapT=lr,a.repeat.set(i.repeat[0],i.repeat[1])),a}function ro(s,t,e,i){s.beginPath();for(let n=0;n<16;n++){let r=n*Math.PI/8,a=n%2===0?i:i*.765,o=t+Math.cos(r)*a,l=e+Math.sin(r)*a;n===0?s.moveTo(o,l):s.lineTo(o,l)}s.closePath()}function qu(s="#efe6d0",t="#1f8a8a",e="#e2b04a",i="#b8944a",n=[6,6]){return Wn(256,256,(r,a,o)=>{r.fillStyle=s,r.fillRect(0,0,a,o);let l=128;for(let c=-1;c<=2;c++)for(let h=-1;h<=2;h++){let u=h*l+l/2,d=c*l+l/2;ro(r,u,d,44),r.fillStyle=(h+c)%2===0?t:e,r.fill(),r.lineWidth=3,r.strokeStyle=i,r.stroke(),ro(r,u,d,20),r.fillStyle=s,r.fill(),r.stroke(),r.save(),r.translate(h*l,c*l),r.rotate(Math.PI/4),r.fillStyle=i,r.fillRect(-13,-13,26,26),r.fillStyle=s,r.fillRect(-7,-7,14,14),r.restore()}r.strokeStyle="rgba(120,90,40,.35)",r.lineWidth=2;for(let c=0;c<=2;c++)r.beginPath(),r.moveTo(c*l,0),r.lineTo(c*l,o),r.stroke(),r.beginPath(),r.moveTo(0,c*l),r.lineTo(a,c*l),r.stroke()},{repeat:n})}function $u(s=[10,10]){return Wn(256,256,(t,e,i)=>{t.fillStyle="#f1efe9",t.fillRect(0,0,e,i);for(let n=0;n<900;n++){let r=225+Math.random()*30;t.fillStyle=`rgba(${r},${r},${r-4},.5)`,t.fillRect(Math.random()*e,Math.random()*i,2+Math.random()*10,1+Math.random()*2)}t.strokeStyle="rgba(150,150,145,.6)",t.lineWidth=3,t.strokeRect(0,0,e,i),t.beginPath(),t.moveTo(e/2,0),t.lineTo(e/2,i),t.moveTo(0,i/2),t.lineTo(e,i/2),t.stroke()},{repeat:s})}function Bp(s=[160,160]){return Wn(256,256,(t,e,i)=>{let n=t.createImageData(e,i);for(let r=0;r<e*i;r++){let a=205+Math.random()*50;n.data[r*4]=a,n.data[r*4+1]=a,n.data[r*4+2]=a,n.data[r*4+3]=255}t.putImageData(n,0,0);for(let r=0;r<260;r++){let a=Math.random()<.5?255:170;t.fillStyle=`rgba(${a},${a},${a},.22)`,t.beginPath(),t.arc(Math.random()*e,Math.random()*i,1+Math.random()*3.5,0,7),t.fill()}},{repeat:s})}function Yu(s=!1){return Wn(512,512,(t,e,i)=>{t.fillStyle="#0b0b0e",t.fillRect(0,0,e,i),t.strokeStyle="rgba(60,60,70,.35)",t.lineWidth=1;for(let a=0;a<e;a+=6)t.beginPath(),t.moveTo(a,0),t.lineTo(a,i),t.stroke();let n=i*.24,r=i*.13;t.fillStyle="#17130a",t.fillRect(0,n,e,r),t.fillStyle="#d9a93a",t.fillRect(0,n,e,5),t.fillRect(0,n+r-5,e,5),t.strokeStyle="#e8bd55",t.lineWidth=3;for(let a=0;a<4;a++){let o=a*(e/4)+14,l=e/4-28,c=n+14,h=r-28;t.beginPath(),t.roundRect(o,c,l,h,h/2),t.stroke(),t.fillStyle="#e8bd55";for(let u=0;u<5;u++)t.beginPath(),t.ellipse(o+l*(.14+u*.18),c+h/2,8,h*.28,u%2?.5:-.5,0,7),t.fill()}t.fillStyle="#c99a30";for(let a=0;a<4;a++){let o=(a+.5)*(e/4),l=n+r+44;t.save(),t.translate(o,l),t.rotate(Math.PI/4),t.fillRect(-15,-15,30,30),t.restore(),t.fillStyle="#0b0b0e",t.beginPath(),t.arc(o,l,8,0,7),t.fill(),t.fillStyle="#c99a30"}if(s){let a=e*.1,o=e*.2,l=i*.58,c=i*.27;t.fillStyle="#e2b246",t.fillRect(a-6,l-6,o+12,c+12),t.fillStyle="#f3d27a",t.fillRect(a,l,o,c),t.strokeStyle="#a97a1c",t.lineWidth=3,t.strokeRect(a+6,l+6,o/2-9,c-12),t.strokeRect(a+o/2+3,l+6,o/2-9,c-12);for(let h=0;h<4;h++)t.strokeRect(a+14,l+16+h*(c/4.4),o/2-25,c/6),t.strokeRect(a+o/2+11,l+16+h*(c/4.4),o/2-25,c/6)}})}function kp(s="#8c1c2c",t="#e2b04a",e="#1c5a7a"){return Wn(256,256,(i,n,r)=>{i.fillStyle=t,i.fillRect(0,0,n,r),i.fillStyle=e,i.fillRect(10,10,n-20,r-20),i.fillStyle=s,i.fillRect(24,24,n-48,r-48),i.strokeStyle=t,i.lineWidth=3,ro(i,n/2,r/2,60),i.stroke(),ro(i,n/2,r/2,30),i.fillStyle=t,i.fill();for(let[a,o]of[[60,60],[196,60],[60,196],[196,196]])ro(i,a,o,18),i.fillStyle=e,i.fill(),i.stroke()})}var Gc=null;function bn(){return Gc||(Gc=Wn(128,128,(s,t,e)=>{let i=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,.55)"),i.addColorStop(.6,"rgba(255,255,255,.12)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,t,e)}),Gc)}var Zu={value:0},tb='"Cairo","Segoe UI",Tahoma,sans-serif',eb='"Amiri","Cairo","Segoe UI",serif';function ib(s,t,e){let i=[];for(let n of String(t).split(`
`)){let r=n.split(" "),a="";for(let o of r){let l=a?a+" "+o:o;s.measureText(l).width>e&&a?(i.push(a),a=o):a=l}i.push(a)}return i}function nb(s,t,e){let i=e.size||44,n=e.pad??20,r=`${e.weight||800} ${i}px ${e.quran?eb:tb}`,a=s.getContext("2d",{willReadFrequently:!0});a.font=r;let o=ib(a,t,e.maxWidth||680),l=0;for(let h of o)l=Math.max(l,a.measureText(h).width);let c=i*1.5;return s.width=Math.ceil(l+n*2+8),s.height=Math.ceil(o.length*c+n*2),a.font=r,a.direction="rtl",a.textAlign="center",a.textBaseline="middle",e.plain?(a.shadowColor=e.shadow||"rgba(0,0,0,.85)",a.shadowBlur=12):(a.fillStyle=e.bg||"rgba(8,20,48,.84)",a.beginPath(),a.roundRect(3,3,s.width-6,s.height-6,e.radius??26),a.fill(),a.lineWidth=4,a.strokeStyle=e.border||"#e9b949",a.stroke()),a.fillStyle=e.color||"#ffffff",o.forEach((h,u)=>a.fillText(h,s.width/2,n+c*(u+.5))),{w:s.width,h:s.height}}function Sn(s){return De(2.5,6,s)}function oi(s,t={}){let e=document.createElement("canvas"),i=new ws(e);i.colorSpace=Ge;let n=new Ai({map:i,transparent:!0,depthWrite:!1,fog:!1}),r=new Di(n);return r.setText=(a,o)=>{o&&Object.assign(t,o),r.userData.text=a;let{w:l,h:c}=nb(e,a,t);i.dispose(),i.needsUpdate=!0;let h=(t.scale||1)/100;r.scale.set(l*h,c*h,1)},r.setText(s),r.renderOrder=20,r}var Mn=3500,Vc=class{constructor(t){this.n=0,this.pos=new Float32Array(Mn*3),this.col=new Float32Array(Mn*3),this.siz=new Float32Array(Mn),this.vel=new Float32Array(Mn*3),this.base=new Float32Array(Mn*3),this.life=new Float32Array(Mn),this.max=new Float32Array(Mn),this.grav=new Float32Array(Mn),this.bsize=new Float32Array(Mn);let e=new ce;e.setAttribute("position",new Re(this.pos,3)),e.setAttribute("aColor",new Re(this.col,3)),e.setAttribute("aSize",new Re(this.siz,1)),this.scale={value:600};let i=new Ee({transparent:!0,depthWrite:!1,blending:be,uniforms:{uScale:this.scale},vertexShader:`
        attribute vec3 aColor; attribute float aSize; uniform float uScale; varying vec3 vC;
        void main(){ vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uScale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,fragmentShader:`
        varying vec3 vC;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * a * 1.6, a); }`});this.points=new ya(e,i),this.points.frustumCulled=!1,this.points.renderOrder=30,e.setDrawRange(0,0),t.add(this.points),this._c=new rt}emit(t,e,i,n,r,a,o,l=1,c=.3,h=0){if(this.n>=Mn)return;let u=this.n++;this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=n,this.vel[u*3+1]=r,this.vel[u*3+2]=a,this._c.set(o),this.base[u*3]=this._c.r,this.base[u*3+1]=this._c.g,this.base[u*3+2]=this._c.b,this.life[u]=l,this.max[u]=l,this.grav[u]=h,this.bsize[u]=c}burst(t,e,i=30,n=4,r=1,a=.35,o=4){for(let l=0;l<i;l++){let c=Math.random()*Math.PI*2,h=Math.acos(Math.random()*2-1),u=n*(.4+Math.random()*.8);this.emit(t.x,t.y,t.z,Math.sin(h)*Math.cos(c)*u,Math.abs(Math.cos(h))*u*1.1,Math.sin(h)*Math.sin(c)*u,e,r*(.6+Math.random()*.7),a*(.6+Math.random()*.8),o)}}fountain(t,e,i=120,n=14){for(let r=0;r<i;r++){let a=Math.random()*Math.PI*2,o=Math.random()*2.2;this.emit(t.x+Math.cos(a)*o,t.y+Math.random()*1.5,t.z+Math.sin(a)*o,Math.cos(a)*(1+Math.random()*2.5),n*(.5+Math.random()*.7),Math.sin(a)*(1+Math.random()*2.5),e[r%e.length],1.6+Math.random()*1.4,.35+Math.random()*.45,9)}}update(t){let e=0;for(;e<this.n;){if(this.life[e]-=t,this.life[e]<=0){let a=--this.n;if(e!==a){for(let o=0;o<3;o++)this.pos[e*3+o]=this.pos[a*3+o],this.vel[e*3+o]=this.vel[a*3+o],this.base[e*3+o]=this.base[a*3+o];this.life[e]=this.life[a],this.max[e]=this.max[a],this.grav[e]=this.grav[a],this.bsize[e]=this.bsize[a]}continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;let n=this.life[e]/this.max[e],r=Math.min(1,n*2.2);this.col[e*3]=this.base[e*3]*r,this.col[e*3+1]=this.base[e*3+1]*r,this.col[e*3+2]=this.base[e*3+2]*r,this.siz[e]=this.bsize[e]*(.5+.5*n),e++}let i=this.points.geometry;i.setDrawRange(0,this.n),i.attributes.position.needsUpdate=!0,i.attributes.aColor.needsUpdate=!0,i.attributes.aSize.needsUpdate=!0}};function oo(s,t=70,e=1.1){let i=new Qt(e*.55,e,t,16,1,!0);i.translate(0,t/2,0);let n=new Ee({transparent:!0,depthWrite:!1,blending:be,side:he,uniforms:{uColor:{value:new rt(s)},uTime:Zu,uAlpha:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 uColor; uniform float uTime, uAlpha; varying vec2 vUv;
      void main(){
        float a = pow(1.0 - vUv.y, 1.7);
        a *= 0.6 + 0.22 * sin(vUv.y * 34.0 - uTime * 2.6);
        gl_FragColor = vec4(uColor * 1.5, a * uAlpha * 0.7);
      }`}),r=new ct(i,n);return r.renderOrder=25,r}function Wc(s=16766042,t=2.4,e=40){let i=new Ht,n=new nn(t*.78,t,48);n.rotateX(-Math.PI/2);let r=new ue({color:s,transparent:!0,opacity:.9,blending:be,depthWrite:!1,side:he,toneMapped:!1}),a=new ct(n,r);a.position.y=.12;let o=new Si(t*.78,40);o.rotateX(-Math.PI/2);let l=new ct(o,new ue({color:s,transparent:!0,opacity:.16,blending:be,depthWrite:!1,toneMapped:!1}));l.position.y=.1;let c=oo(s,e,t*.42),h=new ct(new Qe(.5,1.1,4),new ue({color:s,toneMapped:!1}));return h.rotation.x=Math.PI,i.add(a,l,c,h),i.userData.setColor=u=>{r.color.set(u),l.material.color.set(u),c.material.uniforms.uColor.value.set(u),h.material.color.set(u)},i.userData.update=u=>{let d=1+Math.sin(u*3)*.07;a.scale.set(d,1,d),h.position.y=3.6+Math.sin(u*2.4)*.35,h.rotation.y=u*1.5},i.userData.update(0),i}function Xc(s=16766042,t=.45,e=null,i={}){let n=new Ht,r=new rt(s),a=new ct(new Be(t,2),new ue({color:r.clone().multiplyScalar(1.7),toneMapped:!1})),o=new Di(new Ai({map:bn(),color:r,transparent:!0,blending:be,depthWrite:!1,fog:!1}));if(o.scale.setScalar(t*6),n.add(a,o),n.userData.core=a,n.userData.halo=o,e){let l=oi(e,{scale:.85,...i});l.position.y=t+.35+l.scale.y/2,n.add(l),n.userData.label=l}return n}var sb=new Set(Object.values(me));function Hp(s){s.traverse(t=>{if(t.userData.shared)return;t.geometry&&t.geometry.dispose();let e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(i=>{sb.has(i)||(i.map&&i.map.isCanvasTexture&&i.map!==bn()&&i.map.dispose(),i.dispose())})})}var nt={plaza:{x:0,z:0,h:6,r:32},shahada:{x:10,z:-178,h:30,r:15},salah:{x:178,z:28,h:5,r:48},zakat:{x:96,z:152,h:4.5,r:44},sawm:{x:-76,z:160,h:3,r:44},pond:{x:-92,z:176,h:-1.4,r:7},hajj:{x:-195,z:-22,h:4.2,r:94},miqat:{x:-108,z:-36},kaaba:{x:-176,z:-40},safa:{x:-138,z:-8},marwa:{x:-138,z:-72},mina:{x:-214,z:28},jamarat:{x:-184,z:50},muzdalifah:{x:-246,z:14},arafat:{x:-258,z:-30},rahmah:{x:-272,z:-48,h:12,r:4},garden:{x:150,z:-112,h:7,r:46}},lo=[{...nt.plaza,blend:22},{x:nt.shahada.x,z:nt.shahada.z,h:nt.shahada.h,r:nt.shahada.r,blend:58},{...nt.salah,blend:20},{...nt.zakat,blend:20},{...nt.sawm,blend:20},{...nt.pond,blend:11},{...nt.hajj,blend:26},{...nt.rahmah,blend:17},{...nt.garden,blend:20}],Gp=[{x:-118,z:-172,r:78,h:62},{x:-52,z:-222,r:52,h:38},{x:20,z:222,r:50,h:30},{x:-300,z:-92,r:40,h:34}],on=s=>[nt[s].x,nt[s].z],Vp=[[[0,0],[4,-60],[14,-112],[10,-160]],[[0,0],[70,8],[130,22],[165,30]],[[0,0],[38,60],[72,112],[94,140]],[[0,0],[-30,62],[-58,118],[-70,146]],[[0,0],[-52,-14],on("miqat"),[-152,-40],[-160,-40]],[[0,0],[58,-40],[112,-84],[140,-104]],[[165,30],[150,90],[110,136]],[[94,152],[10,172],[-60,160]],[[140,-104],[176,-40],[178,10]],[[-160,-40],[-150,-24],on("safa")],[on("marwa"),[-170,-84],[-200,-70],[-236,-40],on("arafat")],[on("marwa"),[-150,-40]],[on("arafat"),[-256,-6],on("muzdalifah")],[on("muzdalifah"),[-232,30],on("mina"),on("jamarat")],[on("jamarat"),[-160,20],[-150,-8]]],ti={shahada:{x:10,z:-170},salah:{x:196,z:46},zakat:{x:96,z:150},sawm:{x:-66,z:148},water:{x:-66,z:148},hajj:{x:-100,z:-36}},qc=["allah","malaika","kutub","rusul","akhirah","qadar"];qc.forEach((s,t)=>{let e=t/6*Math.PI*2+Math.PI/6;ti[s]={x:nt.garden.x+Math.sin(e)*22,z:nt.garden.z+Math.cos(e)*22,angle:e}});var Rt={id:"science",title:"رحلة العلوم",subtitle:"جزيرة الاكتشاف",menuTop:"هيا نكتشف!",menuSubtitle:"مغامرة ثلاثية الأبعاد لتعلّم العلوم باللعب والاكتشاف",islandName:"جزيرة الاكتشاف",plazaName:"ساحة الاكتشاف",companionName:"نُورون",companionHelp:"اتبع الذرّة المضيئة «نُورون» والسهم إلى عمود الاكتشاف، ثم ابدأ التحدّي. واضغط F لتتحول إلى حمامة وتطير فوق الجزيرة!",heroName:"بطل الاكتشاف",saveKey:"rihlat-aloloom-v1",progressUnit:"مهام",progressGroups:[{kind:"science",label:"العلوم",heading:"مهام العلوم"},{kind:"physics",label:"الفيزياء",heading:"حديقة الفيزياء (قريبًا)"}],plaza:{columnNames:["الماء والطقس","الفضاء · قريبًا","المواد · قريبًا","الحياة · قريبًا","الأرض · قريبًا"],lanternNames:["الضوء · قريبًا","الصوت · قريبًا","الكهرباء · قريبًا","القوة · قريبًا","الآلات · قريبًا","الجاذبية · قريبًا"],steles:[`أوسمة الاكتشاف خمسة
أولها: دورة الماء والطقس`,`حديقة الفيزياء ست بوابات
تُفتح قريبًا بإذن الله`]},certificate:{title:"شهادة إتمام رحلة العلوم",body:"قد أتمّ بنجاحٍ مرحلة <b>دورة الماء والطقس</b> في جزيرة الاكتشاف",closing:"أحسنت أيها المكتشف الصغير! واصل السؤال والتجربة والملاحظة."},features:{recite:!1,landmarks:["monument","oasis","signs"]},palette:{structures:{GOLD:15764004,CREAM:15660792,CREAM2:14149870,STONE:12176854,STONE2:9678522,TEAL:949404,WARM:16765286,WHITE:16251901,WOOD:8016432,DARK:2240570,RED:14964526,BLUE:1341897,GREEN:3055195},stageColors:[3716835,16765286,6280842,16747100,11635967,16744357],terrain:{sandWet:11057312,sand:15261102,grassA:9426014,grassB:2067039,dune:14929810,rock:8227476,rockHigh:12899034,path:14206097}},vegetation:{densityMul:1.15,flowerPalette:[16747069,3716835,16777215,16765286,6280842,11635967],plazaFlowers:[16747069,3716835,16774872,6280842],grassDark:3050058,grassLight:13036666,leafHue:[.24,.46]},character:{boyCloth:16054522,boyHead:15764004,girlCloth:1341897,girlHead:15398651,shoe:3622735,trim:15764004,doveNeck:1341897,doveRing:15764004},ui:{vars:{"--gold":"#38b6e3","--gold2":"#d8f4ff","--navy":"#06283d","--navy2":"#0b3d5c","--teal":"#0e7c9c","--txt":"#f2fbff"}}};var $e={size:780,cx:-45,cz:0,seg:312},Ne=$e.seg+1,wn=$e.size/$e.seg,Us=$e.cx-$e.size/2,Fs=$e.cz-$e.size/2,us=null;function rb(s,t){let e=Math.hypot(s,t)/258,i=Math.hypot(s+195,t+25)/140,n=1+Vn(s*.012,t*.012,2,21)*.14,r=1-De(.7,1,e*n),a=1-De(.7,1,i*n);return Math.max(r,a)}function ab(s,t){let e=rb(s,t),i=Vn(s*.0062,t*.0062,4,1),n=2.6+Math.max(0,i+.12)*30+Vn(s*.03,t*.03,3,5)*2;for(let r of Gp){let a=Math.hypot(s-r.x,t-r.z)/r.r;if(a<1){let o=1-a*a;n+=r.h*o*o*(.82+.5*Vn(s*.045,t*.045,3,9))}}n=-9+(n+9)*De(0,1,e);for(let r of lo){let a=Math.hypot(s-r.x,t-r.z),o=1-De(r.r,r.r+r.blend,a);o>0&&(n=Me(n,r.h,o))}return n}function Xp(){us=new Float32Array(Ne*Ne);for(let s=0;s<Ne;s++)for(let t=0;t<Ne;t++)us[s*Ne+t]=ab(Us+t*wn,Fs+s*wn)}function ei(s,t){let e=(s-Us)/wn,i=(t-Fs)/wn;if(e<0||i<0||e>=Ne-1||i>=Ne-1)return-9;let n=Math.floor(e),r=Math.floor(i),a=e-n,o=i-r,l=us[r*Ne+n],c=us[r*Ne+n+1],h=us[(r+1)*Ne+n],u=us[(r+1)*Ne+n+1];return Me(Me(l,c,a),Me(h,u,a),o)}function ds(s,t){let i=ei(s+1.5,t)-ei(s-1.5,t),n=ei(s,t+1.5)-ei(s,t-1.5);return Math.hypot(i,n)/(2*1.5)}function Xn(s,t){let e=1e9;for(let i of Vp)for(let n=0;n<i.length-1;n++){let r=Nc(s,t,i[n][0],i[n][1],i[n+1][0],i[n+1][1]);r<e&&(e=r)}return e}function fs(s,t){return 1-De(108,150,Math.hypot(s-nt.hajj.x,t-nt.hajj.z))}var hs=Object.fromEntries(Object.entries(Rt.palette.terrain).map(([s,t])=>[s,new rt(t)])),Wp=new rt;function qp(s,t,e,i,n){let r=Vn(s*.02,t*.02,2,7)*.9+.5;Wp.copy(hs.grassA).lerp(hs.grassB,oe(r,0,1)),n.copy(Wp),n.lerp(hs.dune,fs(s,t)),n.lerp(hs.sand,1-De(1.3,2.9,e)),e<.6&&n.lerp(hs.sandWet,1-De(-.8,.6,e)),n.lerp(hs.rock,De(.5,.85,i));let a=Math.sin(e*1.65+r*6)*.5+.5;n.lerp(hs.rockHigh,oe(De(36,54,e)+.45*a*De(.5,.85,i),0,1));let o=Xn(s,t);return o<3.6&&e>.5&&n.lerp(hs.path,(1-De(1.7,3.6,o))*.9),n.multiplyScalar(.94+.31*Vn(s*.12,t*.12,2,3)),n}function $p(){let s=new wi($e.size,$e.size,$e.seg,$e.seg);s.rotateX(-Math.PI/2),s.translate($e.cx,0,$e.cz);let t=s.attributes.position;for(let o=0;o<t.count;o++){let l=Math.round((t.getX(o)-Us)/wn),c=Math.round((t.getZ(o)-Fs)/wn);t.setY(o,us[c*Ne+l])}s.computeVertexNormals();let e=s.attributes.normal,i=new Float32Array(t.count*3),n=new rt;for(let o=0;o<t.count;o++){let l=Math.max(e.getY(o),.05),c=Math.sqrt(Math.max(0,1-l*l))/l;qp(t.getX(o),t.getZ(o),t.getY(o),c,n),i[o*3]=n.r,i[o*3+1]=n.g,i[o*3+2]=n.b}s.setAttribute("color",new Re(i,3));let r=new $t({vertexColors:!0,roughness:1,metalness:0,map:Bp()}),a=new ct(s,r);return a.receiveShadow=!0,a.name="terrain",a}function $c(s,t,e){let i=s.geometry.attributes.color;for(let{x:n,z:r,s:a}of t){let o=(n-Us)/wn,l=(r-Fs)/wn,c=e*a/wn;for(let h=Math.max(0,Math.ceil(l-c));h<=Math.min(Ne-1,l+c);h++)for(let u=Math.max(0,Math.ceil(o-c));u<=Math.min(Ne-1,o+c);u++){let d=h*Ne+u,f=1-De(0,c,Math.hypot(u-o,h-l));i.setXYZ(d,i.getX(d)*(1-.48*f),i.getY(d)*(1-.36*f),i.getZ(d)*(1-.19*f))}}}function Yp(s){let t=new Uint8Array(Ne*Ne);for(let a=0;a<Ne*Ne;a++)t[a]=oe((us[a]+10)/20,0,1)*255;let e=new Ss(t,Ne,Ne,Pr,pi);e.minFilter=e.magFilter=ri,e.needsUpdate=!0;let i=new Ee({transparent:!0,depthWrite:!1,uniforms:{uTime:s.uTime,uDepth:{value:e},uMap:{value:new _e(Us,Fs,wn,Ne)},uSunDir:s.uLightDir,uSunColor:s.uSunColor,uZenith:s.uZenith,uHorizon:s.uHorizon,uFogColor:s.uFogColor,uFog:s.uFog,uDay:s.uDay},vertexShader:`
      varying vec3 vWorld;
      void main(){
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform float uTime; uniform sampler2D uDepth; uniform vec4 uMap;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uZenith; uniform vec3 uHorizon;
      uniform vec3 uFogColor; uniform vec2 uFog; uniform float uDay;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vnoise(vec2 p){
        vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y);
      }
      float waveH(vec2 p){
        float t = uTime;
        return vnoise(p*0.10 + vec2(t*0.22, t*0.15))*0.55
             + vnoise(p*0.27 - vec2(t*0.28, -t*0.20))*0.30
             + vnoise(p*0.80 + vec2(-t*0.50, t*0.40))*0.15;
      }
      void main(){
        vec2 p = vWorld.xz;
        vec2 uv = ((p - uMap.xy) / uMap.z + 0.5) / uMap.w;
        float th = texture2D(uDepth, uv).r * 20.0 - 10.0;
        if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) th = -10.0;
        float depth = max(-th, 0.0);
        float dcam = distance(cameraPosition, vWorld);
        float e = 0.7;
        float h0 = waveH(p);
        float hx = waveH(p + vec2(e, 0.0)) - h0;
        float hz = waveH(p + vec2(0.0, e)) - h0;
        float att = 1.0 - smoothstep(25.0, 190.0, dcam) * 0.86;
        vec3 N = normalize(vec3(-hx * 1.15 * att, 1.0, -hz * 1.15 * att));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = 0.045 + 0.72 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
        vec3 shallow = vec3(0.025, 0.76, 0.58);
        vec3 deep = vec3(0.005, 0.15, 0.31);
        vec3 body = mix(shallow, deep, smoothstep(0.0, 9.5, depth + h0 - 0.5)) * uDay * uDay;
        vec3 col = mix(body, sky, fres);
        float sp = pow(max(dot(R, uSunDir), 0.0), 220.0);
        col += uSunColor * sp * 2.5;
        float fn = vnoise(p * 0.9 + uTime * 0.3);
        float surge = depth + (fn - 0.5) * 0.52 + sin(uTime * 1.75 + h0 * 5.0) * 0.19;
        float foam = 1.0 - smoothstep(0.1, 0.57, surge);
        float band = smoothstep(0.78, 1.0, sin(depth * 5.0 + uTime * 1.6 + h0 * 7.0 + fn)) * (1.0 - smoothstep(0.5, 2.6, depth));
        float f = clamp(foam * 0.85 + band * 0.4, 0.0, 1.0);
        col = mix(col, vec3(0.84, 1.0, 1.0) * uDay * uDay, f);
        float alpha = max(mix(0.6, 0.96, smoothstep(0.0, 2.4, depth)), f);
        float fg = smoothstep(uFog.x, uFog.y, dcam);
        col = mix(col, uFogColor, fg);
        gl_FragColor = vec4(col, alpha);
      }`}),n=new wi(5e3,5e3,1,1);n.rotateX(-Math.PI/2);let r=new ct(n,i);return r.position.set($e.cx,0,$e.cz),r.renderOrder=2,r.name="water",r}function Zp(s=320){let t=document.createElement("canvas");t.width=t.height=s;let e=t.getContext("2d",{willReadFrequently:!0}),i=e.createImageData(s,s),n=new rt;for(let r=0;r<s;r++)for(let a=0;a<s;a++){let o=Us+(a+.5)/s*$e.size,l=Fs+(r+.5)/s*$e.size,c=ei(o,l);if(c<0){let u=oe(-c/8,0,1);n.setRGB(Me(.25,.05,u),Me(.72,.3,u),Me(.8,.55,u),Ge)}else{qp(o,l,c,ds(o,l),n);let u=oe(1+(ei(o-3,l-3)-ei(o+3,l+3))*.05,.7,1.3);n.multiplyScalar(u)}n.convertLinearToSRGB();let h=(r*s+a)*4;i.data[h]=oe(n.r,0,1)*255,i.data[h+1]=oe(n.g,0,1)*255,i.data[h+2]=oe(n.b,0,1)*255,i.data[h+3]=255}return e.putImageData(i,0,0),t}function Ur(s,t){return[(s-Us)/$e.size,(t-Fs)/$e.size]}function Fr(s,t,e=0){for(let i of lo)if(Math.hypot(s-i.x,t-i.z)<i.r+e)return i;return null}function Jp(s=3.5,t=.95,e=1.6){let n=[],r=(o,l)=>[s*o*Math.cos(o*.8),Math.sin(o*Math.PI*.5)*.9-o*o*e,l*t*.5*Math.sin(Math.PI*(.1+.9*o))];for(let o=0;o<5;o++){let l=o/5,c=(o+1)/5,h=r(l,-1),u=r(l,1),d=r(c,-1),f=r(c,1);n.push(...h,...u,...f,...h,...f,...d)}let a=new ce;return a.setAttribute("position",new zt(n,3)),a.computeVertexNormals(),a}function ob(){let s=new Vt,t=6,e=6.6;for(let n=0;n<t;n++){let r=n/t,a=r*e+e/t/2,o=.31-r*.13;s.cyl(o-.02,o+.03,e/t+.06,n%2?9399880:8019003,Math.sin(r*1.3)*.5,a,0,7)}let i=Math.sin(1.3)*.5;for(let n=0;n<6;n++){let r=Jp(2.85,.85,.65);s.add(r,n%2?8764751:6990657,i,e,0,0,n*Math.PI/3,.39)}for(let n=0;n<9;n++){let r=Jp(3.2+n%3*.35,.95,1.4+n%2*.5);s.add(r,n%2?4168252:3114038,i,e,0,0,n/9*Math.PI*2+.2,0)}for(let n=0;n<4;n++)s.sphere(.2,11887901,i+Math.cos(n*1.6)*.3,e-.4,Math.sin(n*1.6)*.3,1,1.3,1,6,5);return s.geometry()}function lb(){let s=new Vt;return s.cyl(.2,.34,2.8,7031343,0,1.4,0,7),s.add(new Be(1.75,1),2528102,0,3.7,0),s.add(new Be(1.25,1),5682524,1,3.2,.4),s.add(new Be(1.3,1),2193239,-.9,3.3,-.5),s.add(new Be(1.1,1),9490261,.1,4.8,.1),s.geometry()}function cb(){let s=new Vt;return s.add(new Be(.8,1),4890440,0,.5,0,0,0,0,1,.75,1),s.add(new Be(.55,1),6469722,.55,.42,.2),s.add(new Be(.5,1),3902016,-.5,.38,-.25),s.geometry()}function hb(){let s=[],t=[],e=[],i=new rt(Rt.vegetation.grassDark),n=new rt(Rt.vegetation.grassLight);for(let a=0;a<5;a++){let o=a/5*Math.PI+.3,l=Math.cos(o),c=Math.sin(o),h=.055,u=.3+a%3*.1,d=.12,f=Math.cos(o*3.1)*.14,p=Math.sin(o*2.3)*.14,x=[f-l*h,0,p-c*h],m=[f+l*h,0,p+c*h],g=[f-c*d,u,p+l*d];s.push(...x,...m,...g,...m,...x,...g);for(let y=0;y<2;y++)t.push(i.r,i.g,i.b,i.r,i.g,i.b,n.r,n.g,n.b),e.push(0,1,0,0,1,0,0,1,0)}let r=new ce;return r.setAttribute("position",new zt(s,3)),r.setAttribute("color",new zt(t,3)),r.setAttribute("normal",new zt(e,3)),r}function ub(){let s=new Vt;s.cyl(.016,.02,.35,7453014,0,.175,0,4,!0);for(let t=0;t<5;t++)s.add(new xn(.09),16777215,Math.cos(t*1.257)*.085,.37,Math.sin(t*1.257)*.085,0,-t*1.257,.3,1,.46,.86);return s.add(new xn(.064),16773536,0,.39,0),s.geometry()}var jp=new se,Kp=new Ti,db=new L,fb=new L,Qp=new Li,co=new rt;function qn(s,t,e,i=!0){let n=new ga(s,t,e.length);return e.forEach((r,a)=>{Qp.set(r.rx||0,r.ry||0,r.rz||0),Kp.setFromEuler(Qp),jp.compose(db.set(r.x,r.y,r.z),Kp,fb.set(r.sx??r.s??1,r.sy??r.s??1,r.sz??r.s??1)),n.setMatrixAt(a,jp),r.color!==void 0&&n.setColorAt(a,co.set(r.color))}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.castShadow=i,n.receiveShadow=!0,n.frustumCulled=!1,n}function tm(s,t=1){t*=Rt.vegetation.densityMul;let e=cs(20241),i=new Ht;i.name="vegetation";let n=(S,v)=>S+e()*(v-S),r=()=>[n(-335,262),n(-262,262)],a=ao(new $t({vertexColors:!0,roughness:.9,flatShading:!0,side:he}),2.2,.03),o=ao(new $t({vertexColors:!0,roughness:.9,flatShading:!0}),2.4,.022),l=new $t({color:16777215,roughness:.95,flatShading:!0}),c=ao(new $t({vertexColors:!0,roughness:1}),0,.22),h=ao(new $t({vertexColors:!0,roughness:.8}),0,.15),u=[],d=-66,f=148;for(let S=0;S<9e3&&u.length<300;S++){let[v,_]=r();if(S<500){let F=n(0,6.283),D=n(12,44);v=nt.sawm.x+Math.cos(F)*D,_=nt.sawm.z+Math.sin(F)*D}let R=ei(v,_);if(R<1.5||R>16||ds(v,_)>.5||Xn(v,_)<4.5)continue;let A=Fr(v,_,4),I=R<5.5?.75:.1;fs(v,_)>.5&&(I=.12),A&&(A===lo[4]?I=Math.hypot(v-d,_-f)>19&&Math.hypot(v-nt.pond.x,_-nt.pond.z)>10?1:0:A.x===nt.hajj.x?I=Math.hypot(v-nt.hajj.x,_-nt.hajj.z)>100?.3:0:I=0),!(e()>I)&&(u.some(F=>Math.hypot(F.x-v,F.z-_)<3.2)||(u.push({x:v,y:R-.15,z:_,ry:n(0,6.283),s:n(.85,1.35),rz:n(-.06,.06)}),s.colliders.push({x:v,z:_,r:.45})))}i.add(qn(ob(),a,u));let p=[];for(let S=0;S<12e3&&p.length<460*t;S++){let[v,_]=r(),R=ei(v,_);if(R<4||R>40||ds(v,_)>.6||Xn(v,_)<5||fs(v,_)>.25)continue;let A=Fr(v,_,3);if(A){let F=Math.hypot(v-A.x,_-A.z);if(!(A.x===nt.garden.x&&F>36)&&!(A.x===nt.plaza.x&&A.z===nt.plaza.z&&F>30))continue}if(Vn(v*.012,_*.012,2,33)<-.08||p.some(F=>Math.hypot(F.x-v,F.z-_)<3.6))continue;let I=n(.8,1.7);p.push({x:v,y:R-.1,z:_,ry:n(0,6.283),s:I,color:co.setHSL(n(Rt.vegetation.leafHue[0],Rt.vegetation.leafHue[1]),.35,n(.72,.96)).getHex()}),s.colliders.push({x:v,z:_,r:.45*I})}i.add(qn(lb(),o,p));let x=[];for(let S=0;S<6e3&&x.length<320*t;S++){let[v,_]=r(),R=ei(v,_);if(R<2.6||R>34||ds(v,_)>.7||Xn(v,_)<3.5||Fr(v,_,1))continue;let A=fs(v,_)>.4;A&&e()>.25||x.push({x:v,y:R,z:_,ry:n(0,6.283),s:n(.7,1.5),color:A?14207120:co.setHSL(n(Rt.vegetation.leafHue[0],Rt.vegetation.leafHue[1]),.35,n(.72,.96)).getHex()})}i.add(qn(cb(),o,x)),$c(s.terrain,u,3.2),$c(s.terrain,p,3.8),$c(s.terrain,x,2.6);let m=[];for(let S=0;S<6e3&&m.length<340;S++){let[v,_]=r(),R=ei(v,_);if(R<.4||Xn(v,_)<4||Fr(v,_,2))continue;let A=ds(v,_);if(e()>.2+A+fs(v,_)*.3)continue;let I=n(.35,2.3),F=n(.5,.75);m.push({x:v,y:R+I*.15,z:_,rx:n(0,3),ry:n(0,6.283),rz:n(0,3),sx:I*n(.8,1.3),sy:I*n(.55,.9),sz:I*n(.8,1.3),color:co.setRGB(F,F*.94,F*.86).getHex()}),I>1.2&&s.colliders.push({x:v,z:_,r:I*.8})}i.add(qn(new Be(1,0),l,m));let g=[],y=Math.floor(16e3*t);for(let S=0;S<y*6&&g.length<y;S++){let[v,_]=r(),R=ei(v,_);if(R<2.9||R>36||ds(v,_)>.6||fs(v,_)>.3||Xn(v,_)<3||Fr(v,_,-1))continue;let A=n(.55,1.1),I=n(.75,1.1);g.push({x:v,y:R-.03,z:_,ry:n(0,6.283),sx:A,sy:A*n(.8,1.4),sz:A,color:co.setRGB(I,I,I*.9).getHex()})}let M=[],b=Rt.vegetation.flowerPalette,T=(S,v,_,R,A)=>{for(let I=0;I<R;I++){let F=n(0,6.283),D=Math.sqrt(e())*_,P=S+Math.cos(F)*D,k=v+Math.sin(F)*D;M.push({x:P,y:ei(P,k),z:k,ry:n(0,6),s:n(.75,1.25),color:A??b[Math.floor(e()*b.length)]})}};for(let S=0,v=0;S<3e3&&v<90*t;S++){let[_,R]=r(),A=ei(_,R);A<3||A>30||ds(_,R)>.5||fs(_,R)>.2||Fr(_,R,0)||(T(_,R,3.5,14,b[Math.floor(e()*b.length)]),v++)}for(let S=0;S<36;S++){let v=S/36*Math.PI*2;T(nt.garden.x+Math.sin(v)*32.5,nt.garden.z+Math.cos(v)*32.5,1.8,16,b[S%b.length])}for(let S=0;S<20;S++){let v=S/20*Math.PI*2;S!==0&&T(nt.plaza.x+Math.sin(v)*28.5,nt.plaza.z+Math.cos(v)*28.5,1.4,10,b[S*2%b.length])}for(let S of[-1,1])for(let v=0;v<34;v++)for(let _=0;_<6;_++){let R=S*(2.9+_*.28+n(-.09,.09)),A=22.38+v*.245+n(-.08,.08);if(g.push({x:R,y:nt.plaza.h+.14,z:A,ry:n(0,6.28),s:n(.58,1.03),color:11200955}),e()<t+.1){let I=Rt.vegetation.plazaFlowers[Math.floor(v/5)%Rt.vegetation.plazaFlowers.length];M.push({x:R,y:nt.plaza.h+.16,z:A,ry:n(0,6.28),s:n(.92,1.56),color:I})}}return i.add(qn(hb(),c,g,!1)),i.add(qn(ub(),h,M,!1)),i}var ps=2*Math.PI,ho="#107771",Or="#12445a",En="#eab453",Ju="#fff3cf";function zi(s,t,e,i,n,r=8,a=.64){s.beginPath();for(let o=0;o<r*2;o++){let l=o*Math.PI/r,c=i*(o%2?a:1);s.lineTo(t+Math.cos(l)*c,e+Math.sin(l)*c)}s.closePath(),s.fillStyle=n,s.fill()}function em(){return Wn(1536,1536,(s,t)=>{s.translate(t/2,t/2),s.scale(t/1e3,t/1e3);let e=(i,n,r)=>{s.beginPath(),s.arc(0,0,i,0,ps),s.lineWidth=n,s.strokeStyle=r,s.stroke()};s.fillStyle="#f5ebd6",s.fillRect(-500,-500,1e3,1e3);for(let i=3;i<=10;i++){e(i*44,1.2,"#c7bda6");let n=i*6;for(let r=0;r<n;r++)s.rotate(ps/n),s.fillStyle="#c7bda6",s.fillRect(0,i*44-44,1.2,44),(r+i)%3===0&&(zi(s,0,i*44,10,En),zi(s,0,i*44,7,ho))}for(let i of[189,467]){e(i,51,En),e(i,43,Or),e(i,34,ho);let n=i===189?24:60;for(let r=0;r<n;r++)s.rotate(ps/n),zi(s,0,i,22,Ju),zi(s,0,i,17,Or),zi(s,0,i,10,En),zi(s,24,i,7,En,4)}for(let[i,n]of[[174,En],[163,Or],[146,ho],[126,Ju],[102,En],[92,Or]])zi(s,0,0,i,n,16,.76);e(65,6,En);for(let i=0;i<=5;i++){let n=i===5?0:335.195530726257,r=s.createRadialGradient(0,-n,28,0,-n,82);r.addColorStop(0,"rgba(56,33,20,.55)"),r.addColorStop(1,"rgba(56,33,20,0)"),s.fillStyle=r,s.fillRect(-82,-n-82,164,164),s.rotate(ps/5)}})}function Yc(s,t,e,i,n,r=1){let a=Wn(256,128,l=>{l.fillStyle=Or,l.fillRect(0,0,256,128),l.fillStyle=ho,l.fillRect(0,15,256,98);for(let c of[0,128,256])zi(l,c,64,68,En),zi(l,c,64,58,Or),zi(l,c,64,39,Ju),zi(l,c,64,29,ho),zi(l,c,64,15,En);for(let c of[64,192])zi(l,c,64,32,En,4,.38)},{repeat:[n,1]}),o=new ct(new Qt(t,t,r,n*4,1,!0),new $t({map:a,side:he,roughness:.52}));o.position.set(0,e,i),o.receiveShadow=!0,s.add(o)}function ju(s,t,e,i,n,r,a,o){let l=new fi(t,a,5,28,Math.PI);l.scale(1,e/t,1);for(let c=0;c<r/2;c++)s.add(l,o,0,i,n,0,c*ps/r)}function im(s,t,e,i){let n=new Vt,r=new ue({map:bn(),color:16756296,blending:be,transparent:!0,depthWrite:!1}),a=new Ai({map:r.map,color:16759380,blending:be,transparent:!0,depthWrite:!1}),o=new wi(12,12).rotateX(-Math.PI/2);for(let c=0;c<5;c++){let h=ps*(c+.5)/5,u=Math.sin(h)*12,d=-Math.cos(h)*12,f=i+10.6;e.cyl(.045,.045,2,7951401,u,f+1.5,d,6),e.cone(.61,.64,14986055,u,f+.87,d,8),e.cyl(.55,.15,.43,12879666,u,f-.76,d,8),e.sphere(.13,16764001,u,f-1.07,d,1,1.6,1,6,4),n.cyl(.46,.46,1.12,16764531,u,f,d,8);for(let m=0;m<8;m++)e.cyl(.04,.04,1.16,8672545,u+.46*Math.sin(m*ps/8),f,d+.46*Math.cos(m*ps/8),5);let p=new ct(o,r);p.position.set(u,i+.032,d);let x=new Di(a);x.scale.setScalar(5),x.position.set(u,f,d),t.add(p,x)}let l=n.mesh(Oi(),!1);s.night(l.material,.94,3.8),s.updaters.push(()=>{r.opacity=.32*s.sky.night,a.opacity=.42*s.sky.night,r.visible=a.visible=s.sky.night>.01}),t.add(l)}var Y=Rt.palette.structures;function yi(s,t,e){return[s*Math.cos(e)+t*Math.sin(e),-s*Math.sin(e)+t*Math.cos(e)]}function $n(s,t,e,i,n=1){s.cyl(.05*n,.07*n,1.2*n,Y.GOLD,t,e+.6*n,i,6),s.sphere(.17*n,Y.GOLD,t,e+.45*n,i,1,1,1,8,6),s.sphere(.11*n,Y.GOLD,t,e+.82*n,i,1,1,1,8,6),s.torus(.3*n,.065*n,Y.GOLD,t,e+1.45*n,i,0,14,Math.PI*1.4,0,Math.PI*.8)}function Jc(s,t,e,i,n,r=22,a=1,o=Y.TEAL){s.box(2.6*a,4*a,2.6*a,Y.STONE,e,i+2*a,n),s.cyl(1.05*a,1.22*a,r*.55,Y.CREAM,e,i+4*a+r*.275,n,8);let l=i+4*a+r*.55;s.cyl(1.8*a,1.15*a,.7*a,Y.STONE2,e,l+.35*a,n,8),s.torus(1.75*a,.09*a,Y.GOLD,e,l+1.25*a,n,Math.PI/2,8),s.cyl(.8*a,.92*a,r*.25,Y.CREAM,e,l+.7*a+r*.125,n,8),t.cyl(.86*a,.86*a,1*a,Y.WARM,e,l+.7*a+r*.17,n,8);let c=l+.7*a+r*.25;s.cyl(1.25*a,.8*a,.5*a,Y.STONE2,e,c+.25*a,n,8),s.cone(1*a,3.2*a,o,e,c+.5*a+1.6*a,n,8),$n(s,e,c+3.5*a,n,.8*a)}function vi(s,t,e,i,n,r={}){let a=oi(t,r);return a.position.set(e,i,n),s.add(a),a}function Zc(s,t){let e=new Di(new Ai({map:bn(),color:s,transparent:!0,blending:be,depthWrite:!1,fog:!1}));return e.scale.setScalar(t),e}function nm(s){let t=nt.plaza.h,e=new Ht;e.position.set(nt.plaza.x,t,nt.plaza.z);let i=new Vt,n=new Vt;i.cyl(21,21.4,.36,Y.STONE,0,.18,0,96),i.cyl(19.5,19.8,.36,Y.CREAM2,0,.54,0,96),i.cyl(18,18.3,.36,Y.WHITE,0,.9,0,96),s.platforms.push({x:0,z:0,r:21.2,y:t+.36},{x:0,z:0,r:19.6,y:t+.72},{x:0,z:0,r:18.1,y:t+1.08});let r=1.08,a=new ct(new Si(17.9,64).rotateX(-Math.PI/2),new $t({map:em(),roughness:.55}));a.position.y=r+.012,a.receiveShadow=!0,e.add(a);for(let[O,q]of[[21.12,.3],[19.6,.66],[18.1,1.02]])i.cyl(O,O+.16,.14,1600624,0,q-.07,0,96,!0),i.torus(O,.045,Y.GOLD,0,q,0,Math.PI/2,96);for(let O=0;O<10;O++){let q=21.6+O*1.04;for(let z of[-1,1])i.box(1.84,.06,1,O%2?Y.CREAM2:Y.STONE,z*.94,0,q),i.box(.24,.08,1,2189416,z*2.02,0,q),i.box(.13,.09,1,Y.GOLD,z*2.23,0,q);i.box(.27,.065,.27,2654072,0,0,q,Math.PI/4)}for(let O of[-1,1]){let q=O*3.6;i.box(1.96,.17,8.85,Y.STONE2,q,.07,26.45),i.box(1.8,.08,8.65,3431992,q,.14,26.45);for(let z of[-.94,.94])i.box(.14,.15,8.85,Y.CREAM2,q+z,.17,26.45)}let o=Rt.plaza.columnNames,l=[],c=12,h=new rt(10794169),u=new rt(16249832),d=new rt(2058603),f=new rt(15777103);for(let O=0;O<5;O++){let q=O/5*Math.PI*2,z=Math.sin(q)*c,$=-Math.cos(q)*c;i.box(2.5,.7,2.5,Y.STONE,z,r+.35,$,-q),i.cyl(1.5,.95,1.1,Y.STONE,z,r+11.75,$,12),i.box(2.8,.5,2.8,Y.CREAM2,z,r+12.55,$,-q);for(let Mt of[.8,10.95]){n.cyl(1.09,1.12,.36,1468014,z,r+Mt,$,20);for(let Gt of[-.18,.18])i.torus(1.1,.065,Y.GOLD,z,r+Mt+Gt,$,Math.PI/2,24)}let N=new $t({color:h.clone(),roughness:.6}),it=new ct(new Qt(.85,.97,10.5,32),N);it.position.set(z,r+5.95,$),it.castShadow=it.receiveShadow=!0;let At=new $t({color:d.clone(),roughness:.4,metalness:.3,emissive:0});for(let[Mt,Gt]of[[1.7,1.02],[10.3,.93],[6,.97]]){let Ce=new ct(new fi(Gt,.11,8,24).rotateX(Math.PI/2),At);Ce.position.set(z,r+Mt,$),e.add(Ce)}let J=oi(`${gt(O+1)} · ${o[O]}`,{scale:1.5,size:46});J.position.set(Math.sin(q)*(c+2.3),r+4.4,-Math.cos(q)*(c+2.3));let xt=oo(16769162,120,1.3);xt.position.set(z,r+12.8,$),xt.visible=!1;let bt=new ct(new Be(.7,1),new ue({color:new rt(2.4,1.8,.8),toneMapped:!1}));bt.position.set(z,r+13.6,$),bt.visible=!1;let Pt=Zc(16762726,6);Pt.position.copy(bt.position),Pt.visible=!1,e.add(it,J,xt,bt,Pt),l.push({shaftMat:N,bandMat:At,label:J,beam:xt,flame:bt,fh:Pt,k:0,target:0}),s.colliders.push({x:nt.plaza.x+z,z:nt.plaza.z+$,r:1.6})}let p=new Vt;p.cyl(13,13,1.4,Y.CREAM2,0,r+13.58,0,96,!0),Yc(e,11,r+13.58,0,34,1.46);for(let O of[12.86,14.31]){p.add(new nn(10.92,13.08,96),Y.CREAM,0,r+O,0,O<13?Math.PI/2:-Math.PI/2);for(let q of[11,13])p.torus(q,.12,Y.GOLD,0,r+O,0,Math.PI/2,96)}let x=p.mesh(me.flat,!1);x.castShadow=!1,x.receiveShadow=!0,e.add(x),Yc(e,13.04,r+13.58,0,40),im(s,e,i,r),i.cyl(1.5,1.9,.8,Y.STONE,0,r+.4,0,8),i.cyl(1,1.25,.3,Y.GOLD,0,r+.95,0,8),s.colliders.push({x:nt.plaza.x,z:nt.plaza.z,r:2.1});let m=new ct(new xn(.75,0),new ue({color:new rt(1.5,1.2,.6),toneMapped:!1}));m.position.y=r+2.6;let g=Zc(16765562,5);g.position.y=r+2.6,e.add(m,g);let y=new $t({color:2071188,roughness:.42,metalness:.1,transparent:!0,opacity:.28,side:he,depthWrite:!1}),M=new ct(new we(12.3,48,18,0,Math.PI*2,0,Math.PI/2),y);M.scale.y=.8,M.position.y=r+14.4,e.add(M);let b=new Vt;ju(b,12.34,9.87,r+14.4,0,16,.085,Y.GOLD),b.dome(.87,Y.GOLD,0,r+24.12,0,.58);let T=me.gold.clone();T.emissiveIntensity=1.35,T.transparent=!0,e.add(b.mesh(T,!1));let S=new Vt;$n(S,0,r+14.4+12.3*.8-.2,0,2.2);let v=S.mesh(me.gold,!1);v.visible=!1,e.add(v);let _=oo(16773824,160,2.2);_.position.y=r+26,_.visible=!1,e.add(_);let R=[];for(let[O,q]of[[-9,Rt.plaza.steles[0]],[9,Rt.plaza.steles[1]]])i.box(5.2,2.9,.6,Y.CREAM2,O,1.45,26.5),i.box(5.6,.35,.9,Y.GOLD,O,3.05,26.5),i.box(5.6,.4,.9,Y.STONE2,O,.2,26.5),R.push(vi(e,q,O,1.75,26.9,{scale:.62,size:40,plain:!0,color:"#5a3d0c",shadow:"rgba(255,255,255,.5)"})),s.colliders.push({x:nt.plaza.x+O,z:nt.plaza.z+26.5,hw:2.8,hd:.5,rot:0});let A=Rt.plaza.lanternNames,I=[];for(let O=0;O<6;O++){let q=O/6*Math.PI*2+Math.PI/6,z=Math.sin(q)*25.5,$=-Math.cos(q)*25.5;i.cyl(.5,.55,.25,Y.STONE2,z,.12,$,8),i.cyl(.13,.2,4.3,Y.DARK,z,2.3,$,8),i.cyl(.36,.3,.1,Y.GOLD,z,4.45,$,6),i.cone(.44,.55,Y.GOLD,z,5.45,$,6);let N=new ue({color:new rt(.16,.14,.12),toneMapped:!1}),it=new ct(new Qt(.3,.3,.7,6),N);it.position.set(z,4.85,$);let At=Zc(16762726,4.5);At.position.set(z,4.85,$),At.visible=!1;let J=oi(A[O],{scale:.95});J.position.set(z,6.6,$),J.material.opacity=.4,e.add(it,At,J),I.push({mat:N,hl:At,label:J,k:0,target:0}),s.colliders.push({x:nt.plaza.x+z,z:nt.plaza.z+$,r:.5})}e.add(i.mesh(me.flat),n.mesh(me.smooth)),s.scene.add(e);let F=new rt(.16,.14,.12),D=new rt(2.6,1.9,.9),P=new L,k=[...l,...I];return{group:e,allIslam:0,allDone:0,_ai:0,_ad:0,updateLabels(O,q){P.copy(O).sub(e.position);for(let{label:z,k:$}of k){let N=z.position.distanceTo(P);z.visible=q&&N<31,z.visible&&(z.material.opacity=(.78+.22*$)*(1-De(20,31,N))*Sn(N))}for(let z of R){let $=z.position.distanceTo(P);z.material.opacity=Sn($),z.visible=z.material.opacity>.01}},setProgress(O,q){l.forEach((z,$)=>z.target=O[$]?1:0),I.forEach((z,$)=>z.target=q[$]?1:0),this.allIslam=O.every(Boolean)?1:0,this.allDone=this.allIslam&&q.every(Boolean)?1:0},update(O,q){for(let N of l){N.k=Me(N.k,N.target,1-Math.exp(-1.6*O)),N.shaftMat.color.lerpColors(h,u,N.k),N.bandMat.color.lerpColors(d,f,N.k),N.bandMat.emissive.setRGB(.5*N.k,.32*N.k,.05*N.k);let it=N.k>.03;N.beam.visible=N.flame.visible=N.fh.visible=it,it&&(N.beam.material.uniforms.uAlpha.value=N.k*.8,N.flame.scale.setScalar(N.k*(1+Math.sin(q*5+N.beam.position.x)*.08)),N.flame.rotation.y=q)}for(let N of I)N.k=Me(N.k,N.target,1-Math.exp(-1.6*O)),N.mat.color.lerpColors(F,D,N.k),N.hl.visible=N.k>.05,N.hl.material.opacity=N.k;this._ai=Me(this._ai,this.allIslam,1-Math.exp(-.8*O)),this._ad=Me(this._ad,this.allDone,1-Math.exp(-.8*O));let z=this._ai>.97;y.opacity=.28+.72*this._ai,T.opacity=.72+.28*this._ai,y.depthWrite!==z&&(y.depthWrite=z,y.transparent=!z,y.needsUpdate=!0),v.visible=this._ai>.5,_.visible=this._ad>.03,_.material.uniforms.uAlpha.value=this._ad,m.rotation.y=q*.8,m.position.y=r+2.6+Math.sin(q*1.4)*.18;let $=l.reduce((N,it)=>N+it.k,0)+I.reduce((N,it)=>N+it.k,0);m.scale.setScalar(.8+$*.08),g.scale.setScalar(4+$*.6)}}}function sm(s){let{x:t,z:e,h:i}=nt.shahada,n=new Ht,r=-8.5;n.position.set(t,i,e+r);let a=new Vt,o=new Vt;a.cyl(3.3,3.7,1.6,Y.STONE,0,.8,0,8),a.cyl(1.75,2.5,13,Y.CREAM,0,8.1,0,10),a.torus(2.42,.14,Y.GOLD,0,2.6,0,Math.PI/2,10),a.torus(1.86,.14,Y.GOLD,0,13.6,0,Math.PI/2,10),a.cyl(2.7,1.8,.6,Y.STONE2,0,14.9,0,10),a.torus(2.6,.08,Y.GOLD,0,16.1,0,Math.PI/2,10);for(let m=0;m<10;m++){let g=m/10*Math.PI*2;a.cyl(.05,.05,.9,Y.GOLD,Math.cos(g)*2.6,15.65,Math.sin(g)*2.6,4)}for(let m=0;m<6;m++){let g=m/6*Math.PI*2;a.box(.14,2.5,.14,Y.STONE2,Math.cos(g)*1.3,16.45,Math.sin(g)*1.3)}a.cyl(1.6,1.5,.3,Y.STONE2,0,17.8,0,10),o.dome(1.75,Y.TEAL,0,17.9,0,1.05,16),$n(a,0,19.6,0,.9),a.arch(1.5,2.2,Y.DARK,0,1.6,2.42);let l=new ue({color:new rt(.3,.26,.2),toneMapped:!1}),c=new ct(new Qt(1.2,1.2,2.3,6),l);c.position.y=16.5;let h=Zc(16769696,14);h.position.y=16.5,h.visible=!1;let u=oo(16773296,140,1.5);u.position.y=20,u.visible=!1;let d=oi(`لا إله إلا الله
محمد رسول الله`,{quran:!0,plain:!0,size:90,weight:700,color:"#ffe9a6",shadow:"rgba(255,170,40,.9)",scale:3.2});d.position.y=30,d.visible=!1;for(let m=0;m<14;m++){let g=m/14*Math.PI*2;Math.abs(g-Math.PI/2)<.5||a.box(2.6,.7,.7,Y.STONE2,Math.cos(g)*13.5,.35,Math.sin(g)*13.5-r,-g+Math.PI/2)}vi(n,"قمة التوحيد",0,4.2,9.5-r-9.5+3.4,{scale:1.1}),n.add(a.mesh(me.flat),o.mesh(me.smooth),c,h,u,d),s.scene.add(n),s.colliders.push({x:t,z:e+r,r:3.9});let f={k:0,target:0},p=new rt(.3,.26,.2),x=new rt(3,2.4,1.3);return{group:n,towerPos:new L(t,i,e+r),setLit(m){f.target=m?1:0},update(m,g){f.k=Me(f.k,f.target,1-Math.exp(-1.2*m)),l.color.lerpColors(p,x,f.k);let y=f.k>.03;h.visible=u.visible=d.visible=y,h.material.opacity=f.k,u.material.uniforms.uAlpha.value=f.k,d.material.opacity=f.k,d.position.y=29+Math.sin(g*.8)*.5}}}function rm(s){let{x:t,z:e,h:i}=nt.salah,n=Math.atan2(-(nt.kaaba.x-t),-(nt.kaaba.z-e)),r=new Ht;r.position.set(t,i,e),r.rotation.y=n;let a=(y,M)=>{let[b,T]=yi(y,M,n);return{x:t+b,z:e+T}},o=new Vt,l=new Vt,c=new Vt,h=2792847;o.box(28,.5,18,Y.STONE,0,.25,-10),o.box(26,9,16,Y.CREAM,0,5,-10),o.box(26.6,.5,16.6,Y.STONE2,0,9.6,-10);for(let y=0;y<13;y++)o.box(1,.7,.4,Y.CREAM2,-12+y*2,10.2,-2);for(let y=0;y<8;y++)o.box(.4,.7,1,Y.CREAM2,-13,10.2,-17+y*2),o.box(.4,.7,1,Y.CREAM2,13,10.2,-17+y*2);l.cyl(6.2,6.4,1.9,Y.CREAM,0,10.6,-10,24),o.torus(6.35,.16,Y.GOLD,0,11.5,-10,Math.PI/2,24),l.dome(6.4,h,0,11.5,-10,1.02,48),ju(l,6.42,6.55,11.5,-10,16,.065,Y.GOLD),Yc(r,6.42,10.67,-10,20);for(let y of[1.1,8.45])o.box(26.16,.42,16.16,1537915,0,y,-10),o.box(26.2,.1,16.2,Y.GOLD,0,y+.24,-10);$n(o,0,17.9,-10,1.4);for(let[y,M]of[[-10.5,-4.5],[10.5,-4.5],[-10.5,-15.5],[10.5,-15.5]])l.cyl(1.9,1.9,.6,Y.CREAM,y,10.1,M,14),l.dome(1.95,h,y,10.4,M,1,14),$n(o,y,12.2,M,.5);o.box(7.2,10.8,1.3,Y.CREAM2,0,5.4,-1.5),o.box(7.8,.5,1.6,Y.GOLD,0,11,-1.5),o.arch(4.7,5.8,1270125,0,.5,-.86,0,.06),o.arch(4.1,5.6,Y.GOLD,0,.5,-.86,0,.1);for(let y of[-1,1]){o.box(.28,10.3,.22,Y.WHITE,3.1*y,5.4,-.8),o.box(2,.18,.23,Y.GOLD,2.1*y,9.2,-.8),o.sphere(.11,Y.GOLD,.24*y,2.68,-.65,1,1,1,8,6);for(let M of[1.63,3.74])o.box(1.21,1.73,.07,6505253,y*.81,M,-.706),o.box(1.05,1.57,.08,Y.WOOD,y*.81,M,-.696)}for(let y of[0,Math.PI/4])o.add(new de(1.25,1.25,.2),Y.TEAL,0,9.2,-.8,0,0,y);o.arch(3.6,5.4,2760728,0,.5,-.82,0,.1),o.box(3.2,4.4,.1,Y.WOOD,0,2.7,-.76),o.box(.08,4.4,.12,6175518,0,2.7,-.74);for(let y of[-11,-8,-5,5,8,11])c.arch(1.5,2.6,Y.WARM,y,2.4,-1.94);for(let y of[-5,-8.5,-12,-15.5])c.arch(1.5,2.6,Y.WARM,13.04,2.4,y,Math.PI/2),c.arch(1.5,2.6,Y.WARM,-13.04,2.4,y,-Math.PI/2);let u=(y,M,b)=>{o.arch(1.92,2.72,Y.STONE2,y,2.22,M,b,.14),o.arch(1.71,2.64,1729129,y,2.32,M,b,.18);let[T,S]=yi(0,.15,b);o.box(.09,3.37,.09,Y.WOOD,y+T,4.04,M+S,b),o.box(1.5,.09,.09,Y.WOOD,y+T,4.91,M+S,b),o.box(2.1,.17,.45,Y.CREAM2,y,2.21,M,b)};for(let y of[-11,-8,-5,5,8,11])u(y,-2,0);for(let y of[-5,-8.5,-12,-15.5])for(let M of[-1,1])u(M*13,y,M*Math.PI/2);l.cyl(1.8,1.8,6,Y.CREAM2,0,3.5,-18,12),l.dome(1.8,h,0,6.5,-18,.8,12),Jc(o,c,-15.6,0,-3,22,1,h),Jc(o,c,15.6,0,-3,22,1,h);let d=new ct(new wi(36,32).rotateX(-Math.PI/2),new $t({map:qu("#f1e9d6","#2a9d8f","#e2b04a","#b8944a",[9,8]),roughness:.6}));d.position.set(0,.07,16),d.receiveShadow=!0,r.add(d);for(let y of[-18.4,18.4]){for(let M=0;M<6;M++){let b=2+M*5.6;o.cyl(.32,.38,3.4,Y.CREAM,y,1.7,b,8),o.box(.9,.3,.9,Y.STONE2,y,3.5,b),c.sphere(.3,Y.WARM,y,4,b,1,1.2,1,8,6);let T=a(y,b);s.colliders.push({x:T.x,z:T.z,r:.5})}o.box(.5,.8,30,Y.STONE,y,.4,16)}let f=-12.5,p=6.5;o.cyl(2.3,2.5,.75,Y.STONE,f,.37,p,8),o.cyl(.3,.42,1.7,Y.CREAM2,f,.85,p,8),o.cyl(1,.3,.3,Y.CREAM2,f,1.8,p,10),l.dome(.35,Y.GOLD,f,1.95,p,1,8);for(let y=0;y<8;y++){let M=y/8*Math.PI*2;o.box(.1,.18,.3,Y.GOLD,f+Math.cos(M)*2.35,.62,p+Math.sin(M)*2.35,-M+Math.PI/2),o.cyl(.22,.25,.36,Y.WOOD,f+Math.cos(M)*3.1,.18,p+Math.sin(M)*3.1,8)}let x=new ct(new Si(2.1,24).rotateX(-Math.PI/2),new $t({color:4571104,roughness:.12,metalness:.1,transparent:!0,opacity:.85}));x.position.set(f,.66,p),r.add(x),r.add(o.mesh(me.flat),l.mesh(me.smooth));let m=c.mesh(Oi(1),!1);s.night(m.material,.35,2.6),r.add(m),s.scene.add(r),s.colliders.push({...a(0,-10),hw:13.4,hd:8.4,rot:n},{...a(0,-1.5),hw:3.7,hd:.9,rot:n},{...a(0,-18.6),r:2}),s.colliders.push({...a(-15.6,-3),r:1.8},{...a(15.6,-3),r:1.8},{...a(f,p),r:2.75});for(let y of[-18.4,18.4])s.colliders.push({...a(y,16),hw:.3,hd:15,rot:n});let g=a(f,p);s.updaters.push((y,M)=>{if(s.near(g.x,g.z,70)&&Math.random()<.5){let b=Math.random()*6.28;s.particles.emit(g.x,i+2,g.z,Math.cos(b)*1.1,2.2+Math.random(),Math.sin(b)*1.1,10479359,.9,.16,7)}}),s.P.salah={court:a(0,17),fountain:a(f+4.2,p+1.5),fountainC:g,yaw:n,qibla:n+Math.PI,W:a},ti.salah=a(0,27)}function pb(s,t){let e=new Vt;for(let[i,n]of[[-1.5,-.9],[1.5,-.9],[-1.5,1.1],[1.5,1.1]])e.cyl(.07,.07,2.7,Y.WOOD,i,1.35,n,6);e.box(3.2,.9,1,10119740,0,.45,.3),e.box(3.35,.08,1.15,12159573,0,.94,.3);for(let i=0;i<6;i++)e.add(new de(.57,.06,2.5),i%2?16446432:s,-1.4+i*.56,2.72,.15,.16,0,0),e.box(.57,.32,.05,i%2?s:16446432,-1.4+i*.56,2.36,1.38);for(let i=0;i<3;i++){let n=-1+i;e.cyl(.36,.28,.25,13214315,n,1.1,.3,8);for(let r=0;r<6;r++)e.sphere(.12,t[i],n+Math.cos(r*1.05)*.18,1.27+r%2*.08,.3+Math.sin(r*1.05)*.18,1,1,1,6,5)}return e.sphere(.42,14272416,-2,.33,.9,1,.85,1,8,6),e.sphere(.36,13482124,2,.3,.7,1,.85,1,8,6),e.geometry()}function mb(s,t,e,i,n){let r=new Vt;r.box(s,t,e,i,0,t/2,0),r.box(s+.35,.35,e+.35,Y.STONE2,0,t+.17,0);for(let[a,o]of[[1,1],[1,-1],[-1,1],[-1,-1]])r.box(.55,.55,.55,i,a*(s/2-.2),t+.6,o*(e/2-.2));return r.arch(1.2,2.1,Y.WOOD,0,0,e/2+.04),r.add(new de(1.9,.1,1),10177850,0,3,e/2+.45,.25,0,0),n&&r.dome(Math.min(s,e)*.3,16183264,0,t+.3,0,.9,12),r.geometry()}function am(s){let{x:t,z:e,h:i}=nt.zakat,n=new Ht;n.position.set(t,i,e);let r=new Vt,a=new Vt,o=new Vt,l=[13194557,3116981,4168266,14259502,9064368,13193082],c=[[16751164,14240314,8046415],[7028509,15913308,15262416],[14240314,15913308,8046415],[16757066,9064234,13227610],[15262416,11887901,16751164],[8046415,14240314,15913308]];for(let y=0;y<6;y++){let M=(30+y*60)*Math.PI/180,b=Math.sin(M)*15.5,T=-Math.cos(M)*15.5,S=Math.atan2(-b,-T);r.merge(pb(l[y],c[y]),b,0,T,S),s.colliders.push({x:t+b,z:e+T,hw:1.8,hd:1.3,rot:S});let[v,_]=yi(1.6,1.4,S);o.sphere(.2,Y.WARM,b+v,2.25,T+_,1,1.3,1,6,5);let[R,A]=yi(-1.6,1.4,S);o.sphere(.2,16751210,b+R,2.25,T+A,1,1.3,1,6,5)}r.cyl(1.35,1.45,.9,Y.STONE2,0,.45,0,10),r.cyl(1.05,1.05,.05,3838136,0,.8,0,10),r.cyl(.09,.09,2.6,Y.WOOD,-1.2,1.3,0,6),r.cyl(.09,.09,2.6,Y.WOOD,1.2,1.3,0,6),r.add(new Qt(.07,.07,2.6,6),Y.WOOD,0,2.5,0,0,0,Math.PI/2),r.add(new Qe(1.9,.9,4),10177850,0,3.05,0,0,Math.PI/4,0),s.colliders.push({x:t,z:e,r:1.7});let h=0,u=-27;r.box(9,5,7,Y.CREAM,h,2.5,u),r.box(9.5,.4,7.5,Y.STONE2,h,5.2,u),a.dome(2.4,3116981,h,5.4,u,.9,16),$n(r,h,7.4,u,.6),r.arch(2,2.6,2760728,h,0,u+3.53),r.arch(2.4,2.8,Y.GOLD,h,0,u+3.5,0,.06),o.arch(1.1,1.5,Y.WARM,h-3,1.8,u+3.53),o.arch(1.1,1.5,Y.WARM,h+3,1.8,u+3.53),vi(n,"بيت الزكاة",h,6.1,u+4.2,{scale:1.15}),s.colliders.push({x:t+h,z:e+u,hw:4.7,hd:3.7,rot:0});let d=0,f=-20.6;r.box(3,.85,1.1,Y.WOOD,d,.42,f),r.box(3.2,.08,1.25,12159573,d,.88,f);for(let y=0;y<4;y++)r.sphere(.3,14272416,d-1.05+y*.7,1.16,f,1,1.05,1,8,6),r.torus(.12,.04,Y.GOLD,d-1.05+y*.7,1.43,f,Math.PI/2,8);s.colliders.push({x:t+d,z:e+f,hw:1.6,hd:.65,rot:0});let p=[15259056,14468250,15786692,13940874,15126438,15718840,14271136],x=[58,100,142,182,222,262,300],m=[];x.forEach((y,M)=>{let b=y*Math.PI/180,T=33+M%2*2.5,S=Math.sin(b)*T,v=-Math.cos(b)*T,_=Math.atan2(-S,-v),R=6.5+M%3,A=4.2+M%2*1.2,I=5.5+(M+1)%2;r.merge(mb(R,A,I,p[M],M%3===0),S,0,v,_);for(let P of[-R/4-.4,R/4+.4]){let[k,G]=yi(P,I/2+.05,_);o.add(new de(.95,1.15,.1),Y.WARM,S+k,2.5,v+G,0,_,0)}s.colliders.push({x:t+S,z:e+v,hw:R/2+.2,hd:I/2+.2,rot:_});let[F,D]=yi(M%2?2.2:-2.2,I/2+2.4,_);m.push({x:t+S+F,z:e+v+D,yaw:_})});for(let y=0;y<5;y++){let M=y*1.26+.4;r.box(2.2,.04,1.4,[9182252,1858170,2976335,11035678,7023994][y],Math.cos(M)*8.5,.03,Math.sin(M)*8.5,M)}n.add(r.mesh(me.flat),a.mesh(me.smooth));let g=o.mesh(Oi(1),!1);s.night(g.material,.35,2.6),n.add(g),s.scene.add(n),s.P.zakat={center:{x:t,z:e},house:{x:t+h,z:e+u+6.5},table:{x:t+d,z:e+f+1.6},tableC:{x:t+d,z:e+f},npcSpots:m},ti.zakat={x:t,z:e+8}}function om(s){let{x:t,z:e,h:i}=nt.sawm,n=new Ht;n.position.set(0,i,0);let r=new Vt,a=new Vt,o=new Vt,l=ti.sawm,c={x:-50,z:166};for(let[x,m,g]of[[-88,142,Y.RED],[-70,127,3108789],[-45,143,4168266]]){r.cyl(3.6,3.6,1.7,g,x,.85,m,10);for(let T=0;T<10;T+=2){let S=T/10*Math.PI*2+.31;r.box(1.2,1.7,.08,15918796,x+Math.cos(S)*3.47,.85,m+Math.sin(S)*3.47,-S+Math.PI/2)}r.cone(4.1,3.2,15918796,x,3.3,m,10),r.sphere(.22,Y.GOLD,x,5,m);let y=Math.atan2(l.x-x,l.z-m),[M,b]=yi(0,3.5,y);r.add(new de(1.5,1.6,.25),Y.DARK,x+M,.8,m+b,0,y,0),s.colliders.push({x,z:m,r:3.9})}let h=[16757575,8380576,8374527,16748472,16769146,13213951];for(let x=0;x<10;x++){let m=x/10*Math.PI*2+.2,g=l.x+Math.cos(m)*18.5,y=l.z+Math.sin(m)*18.5;r.cyl(.07,.1,3.8,Y.WOOD,g,1.9,y,6),r.add(new de(.9,.06,.06),Y.WOOD,g,3.75,y,0,-m,0);let[M,b]=yi(.4,0,-m);r.cone(.17,.2,Y.GOLD,g+M,3.52,y+b,6),a.cyl(.14,.1,.3,h[x%h.length],g+M,3.28,y+b,6),s.colliders.push({x:g,z:y,r:.3})}let u=new ct(new wi(9,6.5).rotateX(-Math.PI/2),new $t({map:kp(),roughness:.95}));u.position.set(c.x,.06,c.z),u.receiveShadow=!0,n.add(u),r.box(2.6,.38,1.3,Y.WOOD,c.x,.25,c.z),r.box(2.8,.06,1.45,12159573,c.x,.46,c.z),r.cyl(.36,.22,.16,15262416,c.x-.6,.57,c.z,10);for(let x=0;x<7;x++)r.sphere(.075,5911576,c.x-.6+Math.cos(x)*.16,.66+x%2*.05,c.z+Math.sin(x)*.16,1,.8,1.4,6,5);r.cyl(.11,.16,.42,9423080,c.x+.4,.7,c.z+.1,8),r.cyl(.05,.08,.14,9423080,c.x+.4,.97,c.z+.1,8);for(let[x,m]of[[.85,-.3],[.9,.35],[.1,-.4]])r.cyl(.07,.05,.13,15262416,c.x+x,.55,c.z+m,8);for(let[x,m,g]of[[-2.6,-1.6,13194557],[2.6,-1.6,3108789],[-2.6,1.6,4168266],[2.6,1.6,14259502],[0,2.3,9064368],[0,-2.3,13193082]])r.sphere(.5,g,c.x+x,.2,c.z+m,1,.4,1,10,6);s.colliders.push({x:c.x,z:c.z,hw:1.5,hd:.8,rot:0}),r.cyl(.1,.16,7,Y.WOOD,c.x+7,3.5,c.z+3,6),o.torus(.9,.17,16769146,c.x+7,8,c.z+3,0,18,Math.PI*1.35,.4,Math.PI*.85),o.sphere(.2,16769146,c.x+7.25,8.1,c.z+3.1,1,1,1,6,5),s.colliders.push({x:c.x+7,z:c.z+3,r:.35});let d={x:c.x-7,z:c.z-1};for(let x=0;x<8;x++){let m=x/8*6.283;r.sphere(.24,9077368,d.x+Math.cos(m)*.75,.1,d.z+Math.sin(m)*.75,1,.7,1,6,5)}for(let x=0;x<3;x++)r.add(new Qt(.09,.09,1.1,6),5913118,d.x,.25,d.z,Math.PI/2.4,x*2.1,0);s.colliders.push({x:d.x,z:d.z,r:.95});for(let x=0;x<46;x++){let m=x/46*6.283+Math.sin(x*3.3)*.2,g=9.6+Math.sin(x*7.1)*1.4,y=nt.pond.x+Math.cos(m)*g,M=nt.pond.z+Math.sin(m)*g,b=.9+x*37%10/12;r.cyl(.02,.04,b,6265404,y,s.heightAt(y,M)-i+b/2,M,4)}vi(n,"واحة الماء والطقس",l.x+20,4.6,l.z-6,{scale:1.1}),r.cyl(.09,.12,3.6,Y.WOOD,l.x+20,1.8,l.z-6,6),n.add(r.mesh(me.flat));let f=a.mesh(Oi(1),!1);s.night(f.material,.7,3),n.add(f);let p=o.mesh(Oi(1),!1);s.night(p.material,.8,2.6),n.add(p),s.scene.add(n),s.updaters.push(()=>{if(s.near(d.x,d.z,90))for(let x=0;x<2;x++)s.particles.emit(d.x+(Math.random()-.5)*.5,i+.3,d.z+(Math.random()-.5)*.5,(Math.random()-.5)*.5,1.6+Math.random()*1.6,(Math.random()-.5)*.5,Math.random()<.5?16747050:16760906,.7+Math.random()*.5,.42,-.6)}),s.P.sawm={arena:{x:l.x,z:l.z},majlis:{x:c.x,z:c.z+2.6},majlisC:c,fire:d}}var uo=Rt.palette.stageColors;function lm(s){let{x:t,z:e,h:i}=nt.garden,n=new Ht;n.position.set(t,i,e);let r=new Vt,a=new Vt,o=new ct(new Si(16.5,64).rotateX(-Math.PI/2),new $t({map:qu("#f3ecd9","#3a7bd5","#e2b04a","#b8944a",[7,7]),roughness:.6}));o.position.y=.06,o.receiveShadow=!0,n.add(o),r.torus(16.7,.22,Y.STONE2,0,.1,0,Math.PI/2,56);let l=["الإيمان بالله","الإيمان بالملائكة","الإيمان بالكتب","الإيمان بالرسل","الإيمان باليوم الآخر","الإيمان بالقدر"];qc.forEach((d,f)=>{let p=ti[d].angle,x=Math.sin(p)*27,m=Math.cos(p)*27,g=new Vt;g.box(1.2,5.6,1.2,Y.CREAM,-2.7,2.8,0),g.box(1.2,5.6,1.2,Y.CREAM,2.7,2.8,0),g.box(1.6,.5,1.6,Y.STONE2,-2.7,.25,0),g.box(1.6,.5,1.6,Y.STONE2,2.7,.25,0),g.box(1.5,.4,1.5,uo[f],-2.7,5.8,0),g.box(1.5,.4,1.5,uo[f],2.7,5.8,0),g.torus(2.7,.55,Y.CREAM2,0,6,0,0,18,Math.PI),g.torus(2.7,.2,uo[f],0,6,.5,0,18,Math.PI),g.torus(2.7,.2,uo[f],0,6,-.5,0,18,Math.PI),r.merge(g.geometry(),x,0,m,p),a.sphere(.4,uo[f],x,9.4,m,1,1,1,8,6),vi(n,`${gt(f+1)} · ${l[f]}`,x,11,m,{scale:1.15});for(let M of[-2.7,2.7]){let[b,T]=yi(M,0,p);s.colliders.push({x:t+x+b,z:e+m+T,r:.9})}let y=p+Math.PI/6;r.add(new de(3,.16,.8),Y.WOOD,Math.sin(y)*23,.55,Math.cos(y)*23,0,y,0),r.add(new de(3,.5,.14),Y.WOOD,Math.sin(y)*23.4,.9,Math.cos(y)*23.4,0,y,0);for(let M of[-1.2,1.2]){let[b,T]=yi(M,0,y);r.box(.14,.55,.7,Y.DARK,Math.sin(y)*23+b,.27,Math.cos(y)*23+T,y)}s.colliders.push({x:t+Math.sin(y)*23,z:e+Math.cos(y)*23,hw:1.6,hd:.5,rot:y})});for(let d=0;d<12;d++){let f=d/12*Math.PI*2+.26,p=Math.sin(f)*31,x=Math.cos(f)*31;r.cyl(.09,.14,3.6,Y.DARK,p,1.8,x,6),r.cone(.34,.32,Y.DARK,p,4.2,x,6),a.sphere(.27,Y.WARM,p,3.82,x,1,1.15,1,8,6),s.colliders.push({x:t+p,z:e+x,r:.3})}let c=Math.atan2(nt.plaza.x-t,nt.plaza.z-e),h=new Vt;for(let d=0;d<72;d++){let f=d/72*Math.PI*2,x=Math.abs((f-c+Math.PI*3)%(Math.PI*2)-Math.PI)<.2;for(let m of qc)Math.abs((f-ti[m].angle+Math.PI*3)%(Math.PI*2)-Math.PI)<.14&&(x=!0);x||(h.add(new de(3.3,1.15,1),d%2?4165443:4890444,Math.sin(f)*36.5,.55,Math.cos(f)*36.5,0,f,0),s.colliders.push({x:t+Math.sin(f)*36.5,z:e+Math.cos(f)*36.5,r:1.35}))}n.add(h.mesh(me.flat)),vi(n,"حديقة الإيمان",Math.sin(c)*40,4.4,Math.cos(c)*40,{scale:1.2}),r.cyl(.1,.13,3.4,Y.WOOD,Math.sin(c)*40,1.7,Math.cos(c)*40,6),n.add(r.mesh(me.flat));let u=a.mesh(Oi(1),!1);s.night(u.material,.75,2.8),n.add(u),s.scene.add(n),s.P.garden={center:{x:t,z:e}}}function cm(s){let t=new Ht;s.signLabels=[];let e=new Vt,i=[["المرصد · قريبًا",nt.shahada],["مختبر المواد · قريبًا",nt.salah],["حديقة الحياة · قريبًا",nt.zakat],["واحة الماء والطقس",nt.sawm],["وادي الأرض · قريبًا",nt.miqat],["حديقة الفيزياء · قريبًا",nt.garden]];for(let[n,r]of i){let a=Math.atan2(r.x-nt.plaza.x,r.z-nt.plaza.z),o=nt.plaza.x+Math.sin(a+.09)*37,l=nt.plaza.z+Math.cos(a+.09)*37,c=s.heightAt(o,l);e.cyl(.09,.13,3.2,Y.WOOD,o,c+1.6,l,6),s.signLabels.push(vi(t,n,o,c+3.9,l,{scale:1})),s.colliders.push({x:o,z:l,r:.3})}t.add(e.mesh(me.flat)),s.scene.add(t)}function hm(s){let t=nt.hajj.h,e=new Ht;e.position.y=t;let i=new Vt,n=new Vt,r=new Vt,a=new Vt,o=new Vt,l=nt.kaaba,c=Math.PI/4,h=new ct(new Si(22.5,72).rotateX(-Math.PI/2),new $t({map:$u([11,11]),roughness:.4}));h.position.set(l.x,.05,l.z),h.receiveShadow=!0,e.add(h),i.box(10,.5,10,14209732,l.x,.25,l.z,c);let u=new $t({map:Yu(!1),roughness:.85}),d=new $t({map:Yu(!0),roughness:.85}),f=new $t({color:1710620,roughness:.9}),p=new ct(new de(9,11,9),[d,u,f,f,u,u]);p.position.set(l.x,6,l.z),p.rotation.y=c,p.castShadow=p.receiveShadow=!0,e.add(p),s.colliders.push({x:l.x,z:l.z,hw:5.1,hd:5.1,rot:c});{let[D,P]=yi(0,-5,c);i.add(new de(.36,.22,1.3),Y.GOLD,l.x+D,11.4,l.z+P,0,c,0)}n.sphere(.48,14342880,l.x+6.4,1.6,l.z,.5,1.3,1,12,10),n.sphere(.22,1052690,l.x+6.56,1.6,l.z,.5,1.2,1,10,8);for(let D=0;D<15;D++){let P=Math.PI*D/14,[k,G]=yi(4.5*Math.cos(P),-4.5-4.5*Math.sin(P),c);n.cyl(.62,.66,1.3,15987178,l.x+k,.65,l.z+G,10),s.colliders.push({x:l.x+k,z:l.z+G,r:.75}),(D===0||D===14)&&r.sphere(.2,Y.WARM,l.x+k,1.55,l.z+G,1,1,1,8,6)}{let[D,P]=yi(10.4,1.4,c),k=l.x+D,G=l.z+P;i.cyl(.62,.7,.5,Y.GOLD,k,.25,G,8),r.cyl(.46,.46,1.25,16769696,k,1.1,G,8);for(let O=0;O<8;O++){let q=O/8*6.283;i.box(.05,1.3,.05,Y.GOLD,k+Math.cos(q)*.5,1.1,G+Math.sin(q)*.5)}n.dome(.6,Y.GOLD,k,1.72,G,1.1,10),$n(i,k,2.3,G,.3),s.colliders.push({x:k,z:G,r:.75})}i.box(15.5,.04,.5,2976335,l.x+6.5+7.75,.085,l.z);for(let D=0;D<36;D++){let P=D*10%90;if(P<12||P>78)continue;let k=D*10*Math.PI/180,G=l.x+Math.sin(k)*26.2,O=l.z-Math.cos(k)*26.2;n.cyl(.45,.52,5.3,Y.WHITE,G,2.65,O,10),i.box(1.3,.36,1.3,Y.STONE,G,5.45,O,-k),i.box(1.2,.3,1.2,Y.STONE,G,.15,O,-k),r.sphere(.24,Y.WARM,l.x+Math.sin(k)*25.3,4.7,l.z-Math.cos(k)*25.3,1,1.2,1,8,6),s.colliders.push({x:G,z:O,r:.62})}o.add(new Ia([[24.4,5.62],[27.9,5.62],[27.9,6.25],[24.4,6.25],[24.4,5.62]].map(D=>new st(D[0],D[1])),72),Y.WHITE,l.x,0,l.z);for(let D of[45,135,225,315]){let P=D*Math.PI/180,k=l.x+Math.sin(P)*32,G=l.z-Math.cos(P)*32;Jc(i,r,k,0,G,30,1.15,Y.GOLD),s.colliders.push({x:k,z:G,r:2})}let x=nt.safa,m=nt.marwa,g=new ct(new wi(9.5,m.z-x.z<0?x.z-m.z:m.z-x.z).rotateX(-Math.PI/2),new $t({map:$u([2,14]),roughness:.4}));g.position.set(x.x,.05,(x.z+m.z)/2),g.receiveShadow=!0,e.add(g);let y=(D,P)=>{let k=cs(Math.floor(D*7+P*13));for(let G=0;G<9;G++){let O=k()*6.283,q=G===0?0:1.2+k()*2.6,z=G===0?3.8:1.4+k()*1.6;i.add(new Be(1,1),G%2?10128508:8746855,D+Math.cos(O)*q,z*.32,P+Math.sin(O)*q,k()*3,k()*3,0,z,z*.62,z)}s.colliders.push({x:D,z:P,r:4.5})};y(x.x,x.z+5.5),y(m.x,m.z-5.5),vi(e,"الصفا",x.x,6.6,x.z+5.5,{scale:1.5}),vi(e,"المروة",m.x,6.6,m.z-5.5,{scale:1.5});for(let D of[-30,-50])for(let P of[-5.1,5.1])i.cyl(.11,.13,3.3,Y.WHITE,x.x+P,1.65,D,8),a.box(.3,1.5,.3,3530874,x.x+P,2.6,D),s.colliders.push({x:x.x+P,z:D,r:.3});let M=nt.miqat;for(let D of[-5.6,5.6])i.box(2.3,9,2.3,Y.CREAM2,M.x,4.5,M.z+D),i.box(2.7,.6,2.7,Y.STONE,M.x,.3,M.z+D),$n(i,M.x,11.1,M.z+D,.8),r.sphere(.3,Y.WARM,M.x,5.2,M.z+D*.76,1,1.3,1,8,6),s.colliders.push({x:M.x,z:M.z+D,r:1.65});i.box(2.7,1.9,13.6,Y.CREAM,M.x,9.95,M.z),i.box(3,.3,14,Y.GOLD,M.x,11.05,M.z),i.torus(4.45,.42,Y.GOLD,M.x,4.55,M.z,0,18,Math.PI,Math.PI/2),vi(e,"الميقات",M.x,13.4,M.z,{scale:1.7});let b=new Vt;b.box(4.2,2,4.2,16250350,0,1,0),b.add(new Qe(3.25,1.7,4),16645368,0,2.85,0,0,Math.PI/4,0),b.box(1,1.5,.08,9080728,0,.75,2.12),b.sphere(.14,Y.GOLD,0,3.75,0,1,1,1,6,5);let T=[];for(let D=0;D<6;D++)for(let P=0;P<4;P++){let k=nt.mina.x+(D-2.5)*7.6,G=nt.mina.z+(P-1.5)*7.6;T.push({x:k,y:0,z:G,ry:0}),s.colliders.push({x:k,z:G,hw:2.2,hd:2.2,rot:0})}e.add(qn(b.geometry(),me.flat,T)),vi(e,"مِنى",nt.mina.x,7.2,nt.mina.z,{scale:1.6});let S=[{x:nt.jamarat.x,z:nt.jamarat.z,n:"جمرة العقبة (الكبرى)"},{x:nt.jamarat.x+12,z:nt.jamarat.z+3,n:"الجمرة الوسطى"},{x:nt.jamarat.x+24,z:nt.jamarat.z+6,n:"الجمرة الصغرى"}];for(let D of S)i.cyl(4.3,4.3,.12,12103840,D.x,.06,D.z,22),i.torus(4.3,.4,Y.STONE,D.x,.36,D.z,Math.PI/2,22),i.box(1.4,6.4,5.4,9405816,D.x,3.2,D.z),i.box(1.8,.4,5.8,8024164,D.x,6.6,D.z),vi(e,D.n,D.x,8.5,D.z,{scale:1.1}),s.colliders.push({x:D.x,z:D.z,r:4.75});let v=nt.rahmah,_=v.h-t;i.box(1.3,5,1.3,Y.WHITE,v.x,_+2.5,v.z),i.box(1.7,.4,1.7,Y.STONE,v.x,_+.2,v.z),s.colliders.push({x:v.x,z:v.z,r:1});{let D=cs(77);for(let P=0;P<26;P++){let k=D()*6.283,G=5+D()*13,O=v.x+Math.cos(k)*G,q=v.z+Math.sin(k)*G,z=.6+D()*1.3;i.add(new Be(1,0),P%2?10128508:8746855,O,s.heightAt(O,q)-t+z*.2,q,D()*3,D()*3,0,z,z*.6,z)}}vi(e,"جبل الرحمة",v.x,_+7.4,v.z,{scale:1.3});let R={x:nt.arafat.x+12,z:nt.arafat.z+12};i.cyl(.12,.14,4.4,7829367,R.x-2,2.2,R.z,6),i.cyl(.12,.14,4.4,7829367,R.x+2,2.2,R.z,6),i.box(5.4,2,.2,15912762,R.x,4.6,R.z),vi(e,"عرفة",R.x,4.6,R.z+.3,{scale:1.5,plain:!0,color:"#1d1d1d",shadow:"rgba(255,255,255,.2)",size:60}),s.colliders.push({x:R.x-2,z:R.z,r:.3},{x:R.x+2,z:R.z,r:.3});let A=nt.muzdalifah;i.cyl(.1,.13,3.6,Y.WOOD,A.x+9,1.8,A.z-9,6),vi(e,"مزدلفة",A.x+9,4.6,A.z-9,{scale:1.4}),s.colliders.push({x:A.x+9,z:A.z-9,r:.3});{let D=cs(4242),P=[],k=[l,x,m,M,nt.mina,nt.jamarat,nt.arafat,A,v];for(let G=0;G<4e3&&P.length<150;G++){let O=D()*6.283,q=Math.sqrt(D())*100,z=nt.hajj.x+Math.cos(O)*q,$=nt.hajj.z+Math.sin(O)*q;if(k.some(J=>Math.hypot(J.x-z,J.z-$)<30)||Xn(z,$)<6||Nc(z,$,x.x,x.z,m.x,m.z)<9)continue;let N=s.heightAt(z,$);if(N<1)continue;let it=.3+D()*D()*2.2,At=.55+D()*.2;P.push({x:z,y:N-t+it*.15,z:$,rx:D()*3,ry:D()*6,sx:it,sy:it*.6,sz:it*(.8+D()*.5),color:new rt(At,At*.9,At*.78).getHex()}),it>1.3&&s.colliders.push({x:z,z:$,r:it*.8})}for(let G=0;G<120;G++){let O=D()*6.283,q=Math.sqrt(D())*15,z=.06+D()*.1;P.push({x:A.x+Math.cos(O)*q,y:z*.3,z:A.z+Math.sin(O)*q,rx:D()*3,ry:D()*6,sx:z,sy:z*.7,sz:z,color:10129544})}e.add(qn(new Be(1,0),new $t({color:16777215,roughness:.95,flatShading:!0}),P))}e.add(i.mesh(me.flat),n.mesh(me.smooth),o.mesh(me.double));let I=r.mesh(Oi(1),!1);s.night(I.material,.4,2.8),e.add(I);let F=a.mesh(Oi(1),!1);s.night(F.material,1.3,2.8),e.add(F),s.scene.add(e),s.P.hajj={kaaba:l,tawafStart:{x:l.x+13,z:l.z},miqat:{x:M.x-5,z:M.z},safa:{x:x.x,z:x.z-1.5},marwa:{x:m.x,z:m.z+1.5},mina:{x:nt.mina.x,z:nt.mina.z},arafat:{x:nt.arafat.x,z:nt.arafat.z},muzdalifah:{x:A.x,z:A.z},jamarat:S[0],throwSpot:{x:S[0].x-11,z:S[0].z}},ti.hajj={x:M.x+9,z:M.z}}var jc=class{constructor(t,e,i,n,r=()=>{}){this.scene=t,this.sky=e,this.particles=i,this.colliders=[],this.platforms=[],this.nightMats=[],this.updaters=[],this.P={},this.focus=new L,this.heightAt=ei,Xp(),r(.2),this.terrain=$p(),t.add(this.terrain),r(.4),this.water=Yp(e.U),t.add(this.water);let a={monument:()=>{this.monument=nm(this)},peak:()=>{this.peak=sm(this)},mosque:()=>rm(this),market:()=>am(this),oasis:()=>om(this),garden:()=>lm(this),hajj:()=>hm(this),signs:()=>cm(this)};for(let o of Rt.features.landmarks)a[o]&&a[o]();r(.65),this.vegetation=tm(this,n.veg),t.add(this.vegetation),r(.85);for(let o of this.colliders)o.br=o.hw!==void 0?Math.hypot(o.hw,o.hd):o.r;this.mapCanvas=Zp(320),r(.95)}night(t,e,i){this.nightMats.push({mat:t,day:e,night:i})}near(t,e,i){return Math.abs(this.focus.x-t)<i&&Math.abs(this.focus.z-e)<i}groundAt(t,e){let i=ei(t,e);for(let n of this.platforms)n.y>i&&Math.hypot(t-n.x,e-n.z)<n.r&&(i=n.y);return i}resolve(t,e,i,n=null){for(let r=0;r<2;r++){let a=n?[this.colliders,n]:[this.colliders];for(let o of a)for(let l of o){let c=t-l.x,h=e-l.z,u=(l.br??l.r??3)+i;if(!(c>u||c<-u||h>u||h<-u))if(l.hw===void 0){let d=Math.hypot(c,h),f=l.r+i;d<f&&d>1e-4&&(t=l.x+c/d*f,e=l.z+h/d*f)}else{let d=Math.cos(l.rot||0),f=Math.sin(l.rot||0),p=c*d-h*f,x=c*f+h*d,m=oe(p,-l.hw,l.hw),g=oe(x,-l.hd,l.hd),y=p-m,M=x-g,b=Math.hypot(y,M);if(b<i){if(b>1e-4)p=m+y/b*i,x=g+M/b*i;else{let T=l.hw-Math.abs(p),S=l.hd-Math.abs(x);T<S?p=Math.sign(p||1)*(l.hw+i):x=Math.sign(x||1)*(l.hd+i)}t=l.x+p*d+x*f,e=l.z-p*f+x*d}}}}return[t,e]}update(t,e){let i=this.sky.night;for(let n of this.nightMats)n.mat.color.setScalar(Me(n.day,n.night,i));for(let n of this.updaters)n(t,e);this.monument&&this.monument.update(t,e),this.peak&&this.peak.update(t,e)}};var um={U4:959977,U5:889992,U6:14251782},dm={"U4-C7-L1":[],"U4-C7-L2":["U4-C7-L1"],"U4-C8-L1":["U4-C7-L1"],"U4-C8-L2":["U4-C8-L1"],"U4-CAP":["U4-C7-L1","U4-C7-L2","U4-C8-L1","U4-C8-L2"],"U5-C9-L1":["U4-CAP"],"U5-C9-L2":["U5-C9-L1"],"U5-C10-L1":["U5-C9-L2"],"U5-C10-L2":["U5-C10-L1"],"U5-CAP":["U5-C10-L2"],"U6-C11-L1":["U5-CAP"],"U6-C11-L2":["U6-C11-L1"],"U6-C12-L1":["U6-C11-L2"],"U6-C12-L2":["U6-C11-L2"],"U6-C12-L3":["U6-C11-L2"],"U6-CAP":["U6-C12-L1","U6-C12-L2","U6-C12-L3"]},zr=[{id:"U4-C7-L1",icon:"🌡️",title:"محطة الراصد الصغير",zone:"المرصد",x:20,z:-166},{id:"U4-C7-L2",icon:"⛈️",title:"بوابات الأمان في العاصفة",zone:"وادي الأرض",x:-146,z:-56},{id:"U4-C8-L1",icon:"💧",title:"رحلة القطرة المضيئة",zone:"واحة الماء والطقس",x:-82,z:166},{id:"U4-C8-L2",icon:"🍂",title:"أجنحة الفصول الأربعة",zone:"حديقة الحياة",x:140,z:-102},{id:"U4-CAP",icon:"🛡️",title:"درع الجزيرة الجوي",zone:"ساحة الاكتشاف",x:16,z:20},{id:"U5-C9-L1",icon:"⚖️",title:"ميزان الكنوز الخفية",zone:"مختبر المواد",x:86,z:142},{id:"U5-C9-L2",icon:"🧊",title:"كنوز الشاطئ الثلاثة",zone:"واحة الماء والطقس",x:-104,z:164},{id:"U5-C10-L1",icon:"🧲",title:"مصنع الفصل والذوبان",zone:"وادي الأرض",x:-166,z:2},{id:"U5-C10-L2",icon:"🧪",title:"كاشف التحولات العجيبة",zone:"مختبر المواد",x:106,z:160},{id:"U5-CAP",icon:"🔑",title:"مفاتيح المختبر الأعظم",zone:"مختبر المواد",x:96,z:136},{id:"U6-C11-L1",icon:"🏗️",title:"طريق الشغل الحقيقي",zone:"ساحة الاكتشاف",x:-18,z:18},{id:"U6-C11-L2",icon:"⚙️",title:"ورشة الآلات الست",zone:"حديقة الفيزياء",x:166,z:18},{id:"U6-C12-L1",icon:"🔊",title:"ممر الصدى والاهتزاز",zone:"حديقة الفيزياء",x:188,z:36},{id:"U6-C12-L2",icon:"🔦",title:"شعاع قبة المرايا",zone:"المرصد",x:0,z:-188},{id:"U6-C12-L3",icon:"💡",title:"مهندس الدائرة المضيئة",zone:"حديقة الفيزياء",x:172,z:48},{id:"U6-CAP",icon:"🗼",title:"مهرجان المنارة المضيئة",zone:"ساحة الاكتشاف",x:0,z:-22}],fm=Object.fromEntries(zr.map(s=>[s.id,s]));function Ku(){try{return JSON.parse(localStorage.getItem("rihlat-aloloom-v1")||"null")||{}}catch{return{}}}function Qu(s){let t=Array.isArray(s.students)?s.students:[];return t.find(e=>e.id===s.activeStudentId)||t.find(e=>e.name&&s.name&&e.name.trim()===String(s.name).trim())||null}function td(s,t,e){let i=t&&t.missions&&t.missions[e];if(i&&i.completions>0)return{state:"done",stars:i.stars||0};let n=Array.isArray(s.openUnits)?s.openUnits:[];return{state:n.includes(e.slice(0,2))||n.includes("ALL")||(dm[e]||[]).every(a=>{let o=t&&t.missions&&t.missions[a];return o&&o.completions>0})?"open":"locked",stars:i&&i.stars||0}}function pm(s,t){let e=(dm[t]||[]).filter(i=>{let n=s&&s.missions&&s.missions[i];return!(n&&n.completions>0)}).map(i=>fm[i].title);return e.length?`أتم أولًا: ${e.join("، ")}`:""}var Bi={pillar:new Qt(.42,.55,5.6,10),cap:new we(.62,12,10),arch:new fi(2.7,.34,10,28,Math.PI),disc:new Si(2.45,36),ring:new nn(2.9,3.5,40),beam:new Qt(.55,1.15,26,12,1,!0),stone:new $t({color:16117730,roughness:.85}),gold:new $t({color:15772974,roughness:.35,metalness:.35,emissive:9067008,emissiveIntensity:.25})},Kc=class{constructor(t){this.game=t,this.group=new Ht,this.gates=[],this.nearest=null,this.refreshT=0;for(let e of zr)this.buildGate(e);this.buildLandmarks(),t.scene.add(this.group),this.refresh(!0),window.ALOLOOM_GATES={sites:zr,teleport:e=>this.teleport(e),state:e=>{let i=Ku();return td(i,Qu(i),e)}}}buildGate(t){let i=this.game.world.heightAt(t.x,t.z),n=um[t.id.slice(0,2)],r=new Ht;r.position.set(t.x,i,t.z),r.rotation.y=Math.atan2(-t.x,30-t.z);let a=new $t({color:n,roughness:.4,metalness:.15,emissive:n,emissiveIntensity:.35});for(let m of[-2.7,2.7]){let g=new ct(Bi.pillar,Bi.stone);g.position.set(m,2.8,0),g.castShadow=!0,r.add(g);let y=new ct(new Qt(.52,.52,.5,10),a);y.position.set(m,4.6,0),r.add(y);let M=new ct(Bi.cap,Bi.gold);M.position.set(m,5.95,0),r.add(M)}let o=new ct(Bi.arch,a);o.position.y=5.6,o.castShadow=!0,r.add(o);let l=new ue({color:n,transparent:!0,opacity:.3,side:he,blending:be,depthWrite:!1,fog:!1}),c=new ct(Bi.disc,l);c.position.y=2.9,r.add(c);let h=new ue({color:n,transparent:!0,opacity:.55,side:he,depthWrite:!1}),u=new ct(Bi.ring,h);u.rotation.x=-Math.PI/2,u.position.y=.12,r.add(u);let d=new ue({color:16766042,transparent:!0,opacity:.22,side:he,blending:be,depthWrite:!1,fog:!1}),f=new ct(Bi.beam,d);f.position.y=18,f.visible=!1,r.add(f);let p=oi(`${t.icon} ${t.title}`,{scale:1.05,bg:"rgba(8,47,64,.82)"});p.position.y=9.4,r.add(p);let x=oi("",{scale:.8,bg:"rgba(8,47,64,.72)"});x.position.y=7.6,r.add(x),this.group.add(r),this.gates.push({site:t,root:r,y:i,unitMat:a,portalMat:l,ringMat:h,beam:f,label:p,status:x,state:"locked",stars:0,phase:Math.random()*6.28})}buildLandmarks(){let t=this.game,e=(r,a,o,l=0)=>(r.position.set(a,t.world.heightAt(a,o)+l,o),r.castShadow=!0,this.group.add(r),r),i=(r,a=0)=>new $t({color:r,roughness:.7,emissive:r,emissiveIntensity:a});e(new ct(new Qt(2.2,3,13,10),Bi.stone),28,-176,6.5),e(new ct(new Qe(3.4,4,10),i(959977)),28,-176,15),e(new ct(new we(.9,12,10),Bi.gold),28,-176,17.6),e(new ct(new Qt(1.6,2.4,15,10),i(16777215)),-9,-30,7.5),e(new ct(new Qt(1.75,1.95,2.2,10),i(15295823)),-9,-30,10),e(new ct(new we(1.25,14,12),i(16766042,.9)),-9,-30,16.2),e(new ct(new Qt(7,7.6,.8,24),i(13433841)),96,150,.4),e(new ct(new de(.5,6,.5),Bi.gold),96,150,3.4),e(new ct(new de(7,.4,.4),Bi.gold),96,150,6.2);for(let r of[-3.2,3.2])e(new ct(new Qt(1.3,.7,.5,14),i(889992)),96+r,150,5.2);let n=e(new ct(new fi(3.4,.8,8,18),i(14251782)),180,28,3.8);n.rotation.y=.6;for(let r=0;r<6;r++){let a=r/6*Math.PI*2,o=new ct(new de(1,1.4,.9),i(11817737));o.position.set(180+Math.cos(a)*4.1,t.world.heightAt(180,28)+3.8+Math.sin(a)*4.1,28),o.rotation.z=a,this.group.add(o)}[[-176,-14,2.6,10124122],[-158,10,1.9,11569512],[-172,12,1.5,9268835]].forEach(([r,a,o,l])=>e(new ct(new Ma(o),i(l)),r,a,o*.55)),[[132,-116,2792815],[152,-94,15772974],[146,-120,15295823]].forEach(([r,a,o])=>{e(new ct(new Qt(.45,.65,4.4,8),i(9268835)),r,a,2.2),e(new ct(new we(3.1,14,12),i(o)),r,a,6.4)}),e(new ct(new Qe(4.2,1.6,12),i(3718648)),-96,156,4.6),e(new ct(new Qt(.22,.22,4.4,8),Bi.stone),-96,156,2.2)}refresh(t=!1){let e=Ku(),i=Qu(e);for(let n of this.gates){let{state:r,stars:a}=td(e,i,n.site.id);if(!t&&r===n.state&&a===n.stars)continue;n.state=r,n.stars=a;let o=um[n.site.id.slice(0,2)];r==="locked"?(n.unitMat.color.setHex(9741240),n.unitMat.emissive.setHex(3359061),n.unitMat.emissiveIntensity=.08,n.portalMat.opacity=.07,n.ringMat.opacity=.18,n.beam.visible=!1,n.status.setText("🔒 مقفلة")):r==="open"?(n.unitMat.color.setHex(o),n.unitMat.emissive.setHex(o),n.unitMat.emissiveIntensity=.55,n.portalMat.opacity=.34,n.ringMat.opacity=.65,n.beam.visible=!1,n.status.setText("▶ جاهزة للعب")):(n.unitMat.color.setHex(15772974),n.unitMat.emissive.setHex(15772974),n.unitMat.emissiveIntensity=.5,n.portalMat.opacity=.2,n.ringMat.opacity=.8,n.beam.visible=!0,n.status.setText(`✅ ${"★".repeat(a)}${"☆".repeat(3-a)}`))}}nextTarget(){let t=Ku(),e=Qu(t);for(let i of zr)if(td(t,e,i.id).state==="open")return i;return null}teleport(t){let e=fm[t];if(!e)return!1;let i=this.game;i.player.setFlying(!1);let n=-e.x,r=30-e.z,a=Math.hypot(n,r)||1,o=e.x+n/a*8,l=e.z+r/a*8;return i.player.teleport(o,l,Math.atan2(e.x-o,e.z-l)),i.ui&&i.ui.toast&&i.ui.toast(`📍 بوابة «${e.title}» — ${e.zone}`),!0}update(t,e){let i=this.game;this.refreshT-=t,this.refreshT<=0&&(this.refreshT=.6,this.refresh());let n=i.player.pos,r=i.camera.position,a=null,o=9.5;for(let l of this.gates){let c=l.state==="open"?.5+.28*Math.sin(e*3+l.phase):0;if(l.state==="open"){l.portalMat.opacity=.26+c*.22,l.ringMat.opacity=.5+c*.35;let f=1+c*.05;l.root.scale.set(f,1,f)}else l.root.scale.set(1,1,1);l.beam.visible&&(l.beam.rotation.y=e*.7+l.phase);for(let f of[l.label,l.status]){let p=r.distanceTo(f.getWorldPosition(new L));f.material.opacity=Sn(p),f.visible=i.mode!=="menu"&&f.material.opacity>.01}let h=n.x-l.site.x,u=n.z-l.site.z,d=Math.hypot(h,u);d<o&&Math.abs(n.y-l.y)<15&&(o=d,a=l)}return this.nearest=a,a}};var gb={U4:959977,U5:889992,U6:14251782},Os=[3718648,3003583,16498468,16020150];function xb(s,t,e){return t===s.answer?{ok:!0,firstTry:e===0,assisted:e>=3}:{ok:!1,hintLevel:Math.min(3,e+1),reveal:e+1>=3,narrow:e+1===2}}function yb(s){return{"observe-record":"station","motion-gates":"gates","sequence-order":"stations-order","flight-explore":"flight","gentle-race":"race","single-var-lab":"lab","collect-classify":"classify","route-deliver":"deliver","match-pairs":"match","build-assemble":"build"}[s]||"station"}var ki={pad:new Qt(1.9,2.2,.35,24),orb:new we(.85,18,14),box:new de(1.7,1.7,1.7),pillar:new Qt(.32,.42,4.6,10),arch:new fi(2.1,.26,10,24,Math.PI),ring:new nn(1.7,2.15,36),cone:new Qe(1.1,2.2,12),token:new xn(.8)},Zi=(s,t=.35,e=1)=>new $t({color:s,roughness:.45,metalness:.12,emissive:s,emissiveIntensity:t,transparent:e<1,opacity:e}),Qc=class{constructor(t){this.game=t,this.active=!1,this.group=null,this.nodes=[],this.labels=[],this.carrying=!1,this.matched=!1,this.shake=new Map,this.buildHud(),window.ALOLOOM_WORLD_MISSION={start:i=>this.start(i),cancel:()=>this.cancel(),get active(){return!1}};let e=this;Object.defineProperty(window.ALOLOOM_WORLD_MISSION,"active",{get:()=>e.active})}buildHud(){let t=document.createElement("style");t.textContent=["#mwHud{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:9200;width:min(760px,94vw);","font-family:Tajawal,Cairo,sans-serif;color:#0a3f4a;background:rgba(255,255,255,.94);border:3px solid #38bdf8;","border-radius:20px;padding:10px 16px 12px;box-shadow:0 12px 32px rgba(2,60,90,.28);display:none}","#mwHud .t{font-weight:900;font-size:18px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}","#mwHud .p{font-weight:800;font-size:clamp(16px,2.6vw,21px);line-height:1.75;margin-top:2px}","#mwHud .bar{height:11px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-top:7px}","#mwHud .bar i{display:block;height:100%;background:linear-gradient(90deg,#0ea5e9,#2dd4bf,#f0ad2e);transition:width .4s}","#mwHud .feed{font-weight:900;line-height:1.7;margin-top:6px;display:none}","#mwHud .feed.ok{display:block;color:#166534}#mwHud .feed.no{display:block;color:#9a3412}","#mwCancel{position:fixed;top:12px;right:12px;z-index:9201;display:none;font-family:Tajawal,Cairo,sans-serif;","font-weight:900;background:#fff;color:#b91c1c;border:3px solid #fca5a5;border-radius:999px;padding:10px 18px;cursor:pointer}","@media(max-width:640px){#mwHud{top:64px}#mwCancel{top:8px}}"].join(""),document.head.appendChild(t),this.hud=document.createElement("div"),this.hud.id="mwHud",this.hud.dir="rtl",this.hud.innerHTML='<div class="t"><span id="mwTitle"></span><span id="mwCount"></span></div><div class="p" id="mwPrompt"></div><div class="bar"><i id="mwBar"></i></div><div class="feed" id="mwFeed"></div>',document.body.appendChild(this.hud),this.cancelBtn=document.createElement("button"),this.cancelBtn.id="mwCancel",this.cancelBtn.type="button",this.cancelBtn.textContent="✕ إلغاء المهمة والعودة للبوابة",this.cancelBtn.onclick=()=>this.cancel(),document.body.appendChild(this.cancelBtn)}start(t){let{mission:e,items:i,optionsFor:n,onDone:r,onCancel:a}=t,o=zr.find(l=>l.id===e.id);return!o||!i.length?!1:(this.clear(),this.mission=e,this.items=i,this.optionsFor=n,this.onDone=r,this.onCancel=a,this.site=o,this.kind=yb(e.mechanicId),this.idx=0,this.firstTry=0,this.mistakes=0,this.assisted=0,this.started=Date.now(),this.active=!0,this.color=gb[e.id.slice(0,2)]||959977,this.group=new Ht,this.game.scene.add(this.group),this.hud.style.display="block",this.cancelBtn.style.display="block",this.hud.querySelector("#mwTitle").textContent=`${e.icon} ${e.title} — ${o.zone}`,this.game.missionGates&&this.game.missionGates.teleport(e.id),this.kind==="flight"&&this.game.player.setFlying(!0),this.game.ui.toast(`📖 ${e.story}`,"gold",7),this.spawnItem(),!0)}clear(){this.group&&(this.game.scene.remove(this.group),this.group=null),this.nodes=[],this.labels=[],this.carrying=!1,this.matched=!1,this.center=null,this.token=null,this.structure=null}cancel(){if(!this.active)return;this.active=!1,this.clear(),this.hud.style.display="none",this.cancelBtn.style.display="none",this.game.ui.setPrompt(null),this.game.missionGates&&this.site&&this.game.missionGates.teleport(this.site.id);let t=this.onCancel;this.onCancel=null,t&&t()}finish(){this.active=!1,this.clear(),this.hud.style.display="none",this.cancelBtn.style.display="none";let t={firstTry:this.firstTry,mistakes:this.mistakes,assisted:this.assisted,total:this.items.length},e=this.onDone;this.onDone=null,e&&e(t)}spot(t,e,i=0){let n=this.site,a=Math.atan2(-n.x,30-n.z)+t,o=n.x+Math.sin(a)*e,l=n.z+Math.cos(a)*e;return new L(o,this.game.world.heightAt(o,l)+i,l)}addLabel(t,e,i=.72,n="rgba(8,47,64,.88)"){let r=oi(t,{scale:i,bg:n,maxWidth:560});return r.position.copy(e),this.group.add(r),this.labels.push(r),r}buildCenter(t){let e=this.spot(0,10),i=new Ht;i.position.copy(e);let n=new ct(ki.box,Zi(this.color,.25));n.position.y=1.1,n.castShadow=!0,i.add(n);let r=new ct(ki.orb,Zi(16766042,.8));r.position.y=2.9,i.add(r);let a=new ct(ki.ring,new ue({color:this.color,transparent:!0,opacity:.6,side:he,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.15,i.add(a),this.group.add(i),this.center={group:i,device:n,top:r,pos:e.clone()};let o={station:"🔭 محطة رصد",lab:"🧪 جهاز تجربة — بدّل المتغير عند الألواح",classify:"🧺 العنصر المطلوب تصنيفه",deliver:"📦 التقط العنصر ووصّله",match:"🃏 بطاقة المطابقة",build:"🏗️ هيكل البناء","stations-order":"🪜 محطات الترتيب",gates:"🚪 اعبر البوابة الصحيحة",flight:"🕊️ حلّق والتقط الإجابة الصحيحة",race:"🏁 نقطة التفتيش التالية"};if(this.addLabel(o[this.kind]||vb(this.mission),e.clone().add(new L(0,5.2,0)),.8),["classify","deliver","match"].includes(this.kind)&&(this.token=new ct(ki.token,Zi(15772974,.85)),this.token.position.copy(e).add(new L(0,2.2,0)),this.group.add(this.token),this.addLabel(t.prompt,e.clone().add(new L(0,4.1,0)),.66,"rgba(120,53,15,.9)")),this.kind==="build"){this.structure=new Ht,this.structure.position.copy(e);for(let l=0;l<4;l++){let c=new ct(ki.box,Zi(13358561,.05,.45));c.position.set((l%2-.5)*2.2,.9+Math.floor(l/2)*2,0),this.structure.add(c)}this.group.add(this.structure)}}spawnItem(){let t=this.group;this.clear(),this.group=t;let e=this.items[this.idx];this.item=e,this.wrong=0,this.carrying=!1,this.matched=!1,this.lockT=0;let i=this.optionsFor(e);this.buildCenter(e);let n=i.length;i.forEach((r,a)=>{let o=n===1?0:a/(n-1)-.5,l,c={value:r,correct:r===e.answer,disabled:!1,revealed:!1},h=new Ht;if(this.kind==="gates"||this.kind==="race"){l=this.spot(o*1.5,this.kind==="race"?20+this.idx%3*6:17);for(let f of[-2.1,2.1]){let p=new ct(ki.pillar,Zi(Os[a%4],.4));p.position.set(f,2.3,0),p.castShadow=!0,h.add(p)}let u=new ct(ki.arch,Zi(Os[a%4],.55));u.position.y=4.6,h.add(u);let d=new ct(new Si(1.95,28),new ue({color:Os[a%4],transparent:!0,opacity:.28,side:he,blending:be,depthWrite:!1}));d.position.y=2.4,h.add(d),c.veil=d}else if(this.kind==="flight"){l=this.spot(o*1.9,18+a%2*7,10+a%3*3.2);let u=new ct(ki.orb,Zi(Os[a%4],.95));u.scale.setScalar(1.35),h.add(u),c.orb=u;let d=new ct(ki.ring,new ue({color:Os[a%4],transparent:!0,opacity:.7,side:he,depthWrite:!1}));h.add(d),c.halo=d}else{let u=this.kind==="stations-order"?15:16.5;l=this.spot(o*1.65,u);let d=new ct(ki.pad,Zi(Os[a%4],.45));d.position.y=.18,d.castShadow=!0,h.add(d),c.pad=d;let f=this.kind==="classify"?ki.box:this.kind==="build"?ki.token:ki.cone,p=new ct(f,Zi(Os[a%4],.6));if(p.position.y=1.7,p.castShadow=!0,h.add(p),c.body=p,this.kind==="stations-order"){let x=oi(String(a+1),{scale:.9,bg:"rgba(8,47,64,.9)"});x.position.y=4.6,h.add(x),this.labels.push(x)}}h.position.copy(l),h.rotation.y=Math.atan2(this.site.x-l.x,this.site.z-l.z),this.group.add(h),c.group=h,c.pos=l.clone(),c.phase=Math.random()*6.28,c.label=this.addLabel(r,l.clone().add(new L(0,this.kind==="flight"?2.6:5.6,0)),.7),this.nodes.push(c)}),this.updateHud("")}updateHud(t,e){let i=this.mission,n=this.item;this.hud.querySelector("#mwCount").textContent=`العنصر ${this.idx+1} من ${this.items.length}`+(this.kind==="race"?` • ⏱ ${Math.round((Date.now()-this.started)/1e3)} ث`:"");let r={station:"اذهب إلى محطة الرصد ثم قف على لوح القراءة الصحيحة واضغط E",gates:"اعبر بنفسك البوابة التي تحمل الإجابة الصحيحة","stations-order":"قف على محطة الخطوة الصحيحة التالية واضغط E",flight:"حلّق بالحمامة والمس الكرة المضيئة الصحيحة",race:"اسرع بلطف إلى نقطة التفتيش الصحيحة واعبرها",lab:"بدّل المتغير بالوقوف على اللوح الصحيح واضغط E وشاهد النتيجة",classify:this.carrying?"الآن أودع العنصر في الصندوق الصحيح واضغط E":"المس العنصر في المنتصف لالتقاطه",deliver:this.carrying?"وصّل العنصر إلى نقطة التسليم الصحيحة واضغط E":"المس العنصر في المنتصف لحمله",match:this.matched?"الآن زر البطاقة المطابقة واضغط E":"زر بطاقة المطابقة في المنتصف أولًا واضغط E",build:"اختر القطعة الصحيحة بالوقوف عليها واضغط E لتثبيتها في الهيكل"};this.hud.querySelector("#mwPrompt").textContent=`${n.group?n.group+" • ":""}${n.prompt} — ${r[this.kind]}`,this.hud.querySelector("#mwBar").style.width=Math.round(this.idx/this.items.length*100)+"%";let a=this.hud.querySelector("#mwFeed");a.className="feed"+(t?e?" ok":" no":""),a.textContent=t||"",this.game.ui.setObjective(`${i.icon} ${i.title}`,r[this.kind]),this.game.navTarget=this.center?{x:this.center.pos.x,z:this.center.pos.z}:null}choose(t){if(!this.active||t.disabled||this.lockT>0)return;let e=xb(this.item,t.value,this.wrong);if(e.ok){if(e.firstTry&&(this.firstTry+=1),e.assisted&&(this.assisted+=1),this.lockT=1,t.group.scale.setScalar(1.18),this.center&&(this.center.top.material=Zi(2278750,1.1),this.center.device.rotation.y+=Math.PI/2),this.kind==="build"&&this.structure){let n=this.structure.children[this.idx%4];n&&(n.material=Zi(15772974,.95))}this.game.particles&&this.game.particles.burst(t.pos.clone().add(new L(0,2.5,0)),16766042,42,6,1.4,.5,3);let i=this.mission.praise.length?this.mission.praise[Math.floor(Math.random()*this.mission.praise.length)]:"أحسنت!";this.updateHud(`🌟 ${i}`,!0),this.game.ui.toast(`🌟 ${i}`,"gold",2.4),setTimeout(()=>{this.active&&(this.idx+=1,this.idx>=this.items.length?this.finish():this.spawnItem())},950)}else{this.wrong+=1,this.mistakes+=1,t.disabled=!0,this.shake.set(t,.55),t.group.traverse(r=>{r.material&&r.material.color&&(r.material=Zi(9741240,.05,.55))}),t.label&&(t.label.material.opacity=.35);let i=this.mission.hints[Math.min(2,this.wrong-1)]||"فكّر مرة أخرى بهدوء.",n=`💡 تلميح ${e.hintLevel}: ${i}`;if(e.narrow&&(this.nodes.filter(a=>!a.disabled).filter(a=>!a.correct).slice(1).forEach(a=>{a.disabled=!0,a.group.traverse(o=>{o.material&&(o.material.opacity=.3)}),a.label&&(a.label.material.opacity=.3)}),n+=" — بقي خياران مضيئان في الجزيرة."),e.reveal){let r=this.nodes.find(a=>a.correct);r&&(r.disabled=!1,r.revealed=!0,r.group.scale.setScalar(1.22),r.label&&(r.label.material.opacity=1),this.game.navTarget={x:r.pos.x,z:r.pos.z}),n+=" — الإجابة الصحيحة مضيئة وكبيرة، اذهب إليها بنفسك."}this.updateHud(n,!1),this.game.ui.toast(n,"bad",4.5)}}update(t,e){if(!this.active)return!1;this.lockT>0&&(this.lockT-=t);let i=this.game.player.pos,n=this.game.camera.position;for(let o of this.labels){let l=n.distanceTo(o.getWorldPosition(new L));o.material.opacity=Math.min(o.material.opacity||1,Sn(l)||.001),Sn(l)>.9&&o.material.opacity<.9&&(o.material.opacity=1),o.visible=o.material.opacity>.01}if(this.center&&(this.center.top.position.y=2.9+Math.sin(e*2.6)*.22,this.center.top.rotation.y=e*1.4),this.token&&!this.carrying&&(this.token.rotation.y=e*2),this.token&&this.carrying&&(this.token.position.set(i.x,i.y+2.6+Math.sin(e*4)*.15,i.z),this.token.rotation.y=e*3),this.center&&["classify","deliver","match"].includes(this.kind)){let o=Math.hypot(i.x-this.center.pos.x,i.z-this.center.pos.z);if(!(this.kind==="match"?this.matched:this.carrying)&&o<3.4)return this.game.ui.setPrompt(this.kind==="match"?"🃏 اضغط E لقراءة بطاقة المطابقة":"📦 اضغط E لالتقاط العنصر"),this.game.input.take("interact")&&(this.kind==="match"?this.matched=!0:this.carrying=!0,this.updateHud(this.kind==="match"?"قرأت البطاقة، الآن ابحث عن مطابقتها.":"حملت العنصر، الآن إلى مكانه الصحيح.",!0)),!0}let r=null,a=3.6;for(let o of this.nodes){let l=this.kind==="flight"?Math.sin(e*2+o.phase)*.35:0;o.orb&&(o.orb.position.y=l),o.halo&&(o.halo.rotation.x=e*1.6+o.phase,o.halo.position.y=l),o.body&&(o.body.rotation.y=e*.9+o.phase),o.veil&&(o.veil.material.opacity=o.disabled?.06:.22+.12*Math.sin(e*3+o.phase));let c=this.shake.get(o);if(c>0?(this.shake.set(o,c-t),o.group.position.x=o.pos.x+Math.sin(e*42)*.16*c):o.group.position.x=o.pos.x,o.disabled)continue;let h=this.kind==="flight"?i.distanceTo(o.pos):Math.hypot(i.x-o.pos.x,i.z-o.pos.z),u=this.kind==="flight"?3.4:this.kind==="gates"||this.kind==="race"?2.5:3.4;h<u&&h<a+1&&(r=o,a=h)}if(r){let o=["classify","deliver"].includes(this.kind)&&!this.carrying,l=this.kind==="match"&&!this.matched;o||l?this.game.ui.setPrompt(l?"🃏 زر بطاقة المطابقة في المنتصف أولًا":"📦 التقط العنصر من المنتصف أولًا",!0):this.kind==="gates"||this.kind==="race"||this.kind==="flight"?this.choose(r):(this.game.ui.setPrompt(`✋ ${r.value} — ${this.game.input.isTouch?"المس زر التفاعل":"اضغط E"} للاختيار في العالم`),!this.game.ui.busy&&this.game.input.take("interact")&&this.choose(r))}else this.game.ui.setPrompt(null);return this.kind==="race"&&this.frameCount!==Math.floor(e)&&(this.frameCount=Math.floor(e),this.updateHud(this.hud.querySelector("#mwFeed").textContent,this.hud.querySelector("#mwFeed").classList.contains("ok"))),!0}};function vb(s){return s.title}var th={fwd:["KeyW","ArrowUp"],back:["KeyS","ArrowDown"],left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"]},mm={jump:["Space"],interact:["KeyE","Enter","NumpadEnter"],map:["KeyM"],pause:["Escape","KeyP"],journal:["KeyJ"],fly:["KeyF"],descend:["KeyC"]},eh=class{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.virtual=new Set,this.held=new Set,this.padHeld=new Set,this.moveX=0,this.moveY=0,this.lookX=0,this.lookY=0,this.zoom=0,this.sprint=!1,this.sprintToggle=!1,this.lastLook=-10,this.time=0,this.isTouch=!1,this.joy={id:null,ox:0,oy:0,x:0,y:0},this.look={id:null,lx:0,ly:0},this.mouseDown=!1,this.onTouchMode=null,this.onJoy=null,window.addEventListener("keydown",i=>{let n=i.target&&i.target.tagName;n==="INPUT"||n==="TEXTAREA"||(this.keys.has(i.code)||this.pressed.add(i.code),this.keys.add(i.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(i.code)&&i.preventDefault())}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.pressed.clear(),this.virtual.clear(),this.held.clear(),this.joy.id!==null&&this.onJoy?.(!1),this.joy.id=null,this.joy.x=0,this.joy.y=0,this.look.id=null,this.mouseDown=!1}),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerdown",i=>{i.pointerType==="touch"?(this.isTouch||(this.isTouch=!0,this.onTouchMode&&this.onTouchMode()),i.clientX<window.innerWidth*.42&&this.joy.id===null?(this.joy.id=i.pointerId,this.joy.ox=i.clientX,this.joy.oy=i.clientY,this.joy.x=0,this.joy.y=0,this.onJoy&&this.onJoy(!0,i.clientX,i.clientY,0,0)):this.look.id===null&&(this.look.id=i.pointerId,this.look.lx=i.clientX,this.look.ly=i.clientY)):(this.mouseDown=!0,this.look.lx=i.clientX,this.look.ly=i.clientY);try{t.setPointerCapture(i.pointerId)}catch{}}),t.addEventListener("pointermove",i=>{if(i.pointerType==="touch")if(i.pointerId===this.joy.id){let n=oe((i.clientX-this.joy.ox)/55,-1,1),r=oe((this.joy.oy-i.clientY)/55,-1,1);this.joy.x=n,this.joy.y=r,this.onJoy&&this.onJoy(!0,this.joy.ox,this.joy.oy,n,r)}else i.pointerId===this.look.id&&(this.lookX+=(i.clientX-this.look.lx)*.006,this.lookY+=(i.clientY-this.look.ly)*.0045,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time);else this.mouseDown&&(this.lookX+=(i.clientX-this.look.lx)*.0048,this.lookY+=(i.clientY-this.look.ly)*.0036,this.look.lx=i.clientX,this.look.ly=i.clientY,this.lastLook=this.time)});let e=i=>{i.pointerId===this.joy.id&&(this.joy.id=null,this.joy.x=this.joy.y=0,this.onJoy&&this.onJoy(!1)),i.pointerId===this.look.id&&(this.look.id=null),i.pointerType!=="touch"&&(this.mouseDown=!1)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",i=>{this.zoom+=Math.sign(i.deltaY),i.preventDefault()},{passive:!1})}press(t){this.virtual.add(t)}isHeld(t){return this.held.has(t)||this.padHeld.has(t)||mm[t]?.some(e=>this.keys.has(e))}take(t){if(this.virtual.has(t))return!0;for(let e of mm[t]||[])if(this.pressed.has(e))return!0;return!1}frame(t){this.time+=t;let e=this.keys,i=l=>l.some(c=>e.has(c)),n=(i(th.right)?1:0)-(i(th.left)?1:0),r=(i(th.fwd)?1:0)-(i(th.back)?1:0);n+=this.joy.x,r+=this.joy.y,this.sprint=e.has("ShiftLeft")||e.has("ShiftRight")||this.sprintToggle||Math.hypot(this.joy.x,this.joy.y)>.93;let a=navigator.getGamepads?navigator.getGamepads():[];this.padHeld.clear();for(let l of a){if(!l)continue;let c=f=>Math.abs(f)<.18?0:f;n+=c(l.axes[0]||0),r-=c(l.axes[1]||0);let h=c(l.axes[2]||0),u=c(l.axes[3]||0);(h||u)&&(this.lookX+=h*t*2.4,this.lookY+=u*t*1.6,this.lastLook=this.time);let d=f=>l.buttons[f]&&l.buttons[f].pressed;this._pad=this._pad||{};for(let[f,p]of[[0,"jump"],[2,"interact"],[1,"interact"],[9,"pause"],[3,"map"],[10,"fly"]])d(f)&&!this._pad[f]&&this.virtual.add(p),this._pad[f]=d(f);d(0)&&this.padHeld.add("jump"),d(4)&&this.padHeld.add("descend"),(d(7)||d(5))&&(this.sprint=!0);break}let o=Math.hypot(n,r);o>1&&(n/=o,r/=o),this.moveX=n,this.moveY=r}endFrame(){this.pressed.clear(),this.virtual.clear(),this.lookX=0,this.lookY=0,this.zoom=0}};var ih=class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.7,this._bird=2,this._cricket=0;let t=e=>(...i)=>{this.ctx&&this.enabled&&e(...i)};this.sfx={ui:t(()=>this.tone(540,.05,"triangle",.1)),collect:t(()=>{this.tone(820,.1,"sine",.16,1250),this.noise(.12,{freq:6500,q:2,vol:.05})}),correct:t(()=>{this.tone(620,.1,"sine",.16),this.tone(930,.18,"sine",.16,null,.09),this.noise(.25,{freq:7e3,q:1.5,vol:.04,delay:.08})}),wrong:t(()=>this.tone(210,.24,"triangle",.16,150)),step:t(e=>this.noise(.055,{freq:e?1400:380+Math.random()*240,q:.8,vol:e?.07:.05,type:e?"bandpass":"lowpass"})),jump:t(()=>this.tone(300,.14,"sine",.09,520)),land:t(()=>this.noise(.09,{freq:180,q:.7,vol:.14,type:"lowpass"})),whoosh:t(()=>this.noise(.6,{freq:500,q:1.2,vol:.09,sweep:2600})),throw:t(()=>this.noise(.22,{freq:900,q:1.4,vol:.09,sweep:2400})),hit:t(()=>{this.noise(.1,{freq:300,q:1,vol:.2,type:"lowpass"}),this.tone(140,.12,"sine",.14,90)}),win:t(()=>{for(let e=0;e<7;e++)this.noise(.22,{freq:3e3+e*900,q:6,vol:.06,delay:e*.09});this.tone(520,.14,"sine",.12),this.tone(780,.14,"sine",.12,null,.14),this.tone(1040,.3,"sine",.12,null,.28)}),pop:t(()=>this.tone(700,.06,"sine",.1,420)),tick:t(()=>this.tone(1e3,.03,"square",.03))}}init(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?this.volume:0,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate*2;this.nbuf=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let i=this.nbuf.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.wind=this._loop(320,.5,"lowpass"),this.sea=this._loop(520,.6,"lowpass"),this.rainN=this._loop(3200,.7,"bandpass")}_loop(t,e,i){let n=this.ctx.createBufferSource();n.buffer=this.nbuf,n.loop=!0;let r=this.ctx.createBiquadFilter();r.type=i,r.frequency.value=t,r.Q.value=e;let a=this.ctx.createGain();return a.gain.value=0,n.connect(r).connect(a).connect(this.master),n.start(),{g:a,f:r}}setEnabled(t){this.enabled=t,this.master&&this.master.gain.setTargetAtTime(t?this.volume:0,this.ctx.currentTime,.05)}tone(t,e,i="sine",n=.15,r=null,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(r,l+e),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.012),h.gain.exponentialRampToValueAtTime(1e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.03)}noise(t,{freq:e=1e3,q:i=1,vol:n=.1,type:r="bandpass",delay:a=0,sweep:o=null}={}){let l=this.ctx,c=l.currentTime+a,h=l.createBufferSource();h.buffer=this.nbuf,h.loop=!0;let u=l.createBiquadFilter();u.type=r,u.frequency.setValueAtTime(e,c),u.Q.value=i,o&&u.frequency.exponentialRampToValueAtTime(o,c+t);let d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(n,c+.01),d.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u).connect(d).connect(this.master),h.start(c,Math.random()),h.stop(c+t+.03)}update(t,e){if(!this.ctx||!this.enabled)return;let i=this.ctx.currentTime;if(this.wind.g.gain.setTargetAtTime(.02+.015*Math.sin(i*.3)+e.high*.03,i,.5),this.sea.g.gain.setTargetAtTime(e.coast*(.05+.03*Math.sin(i*.7)),i,.4),this.rainN.g.gain.setTargetAtTime(e.rain*.09,i,.4),e.rain<.3){if(e.night<.5){if(this._bird-=t,this._bird<=0){this._bird=2.5+Math.random()*6;let n=2400+Math.random()*1600,r=2+Math.floor(Math.random()*3);for(let a=0;a<r;a++)this.tone(n+Math.random()*300,.07,"sine",.025,n*(1.15+Math.random()*.3),a*.11)}}else if(this._cricket-=t,this._cricket<=0){this._cricket=.9+Math.random()*1.6;for(let n=0;n<4;n++)this.tone(4300,.03,"sine",.012,null,n*.055)}}}};var Ri=(s,t=.85)=>new $t({color:s,roughness:t}),ii=(s,t)=>{let e=new ct(s,t);return e.castShadow=!0,e};function nh(s={}){let t=s.kind||"boy",e=t==="girl"||t==="woman",i=s.scale||(t==="man"||t==="woman"?1.28:1),n=Ri(s.skin??14921859,.7),r=Ri(s.cloth??(e?Rt.character.girlCloth:Rt.character.boyCloth),.9),a=Ri(s.cloth2??(e?Rt.character.girlHead:Rt.character.boyHead),.9),o=Ri(3811872,.8),l=Ri(16514040,.95),c=Ri(s.shoe??Rt.character.shoe,.8),h=new Ht,u=new Ht;h.add(u);let d=ii(new Qt(.17,.285,.8,14),r);d.position.y=.6;let f=ii(new we(.2,14,8),r);f.scale.set(1.14,.55,.86),f.position.y=.99;let p=ii(new Qt(.07,.075,.1,8),n);p.position.y=1.06,u.add(d,f,p);let x=new Ht;x.position.y=1.25,u.add(x);let m=ii(new we(.2,18,14),n);x.add(m);let g=null,y=null;if(e){let A=ii(new we(.236,18,14),a);A.position.set(0,.012,-.04),A.scale.set(1,1.05,1.02),m.position.z=.04,m.scale.setScalar(.92);let I=ii(new Qt(.15,.3,.42,14),a);I.position.y=1,u.add(I),x.add(A)}else{y=ii(new we(.207,16,10,0,Math.PI*2,0,Math.PI*.52),o),y.position.set(0,.008,-.014),g=new Ht;let A=ii(new Qt(.16,.192,.11,16),a);A.position.y=.15;let I=ii(new Qt(.195,.195,.028,16),Ri(s.trim??Rt.character.trim,.5));if(I.position.y=.105,g.add(A,I),x.add(y,g),t==="man"){let F=ii(new we(.13,10,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);F.position.set(0,-.06,.06),F.scale.set(1.1,.9,.9),x.add(F)}}let M=[],b=[];for(let A of[-1,1]){let I=new Ht;I.position.set(A*.238,.97,0),I.rotation.z=A*.12;let F=ii(new Es(.056,.3,4,8),r);F.position.y=-.2;let D=ii(new we(.062,8,6),n);D.position.y=-.43,I.add(F,D),u.add(I),M.push(I),I.userData={side:A,arm:F};let P=new Ht;P.position.set(A*.095,.33,0);let k=ii(new Es(.062,.15,4,8),e?r:l);k.position.y=-.13;let G=ii(new de(.115,.075,.22),c);G.position.set(0,-.29,.045),P.add(k,G),u.add(P),b.push(P)}let T=[];if(s.embroidered){let A=e?6633084:1206636,I=15118665,F=new Vt;F.cyl(.275,.283,.055,A,0,-.338,0,24,!0),F.cyl(.273,.275,.014,I,0,-.301,0,24,!0);let D=F.mesh(me.smooth,!1);d.add(D),T.push(D);for(let P of M){let k=new Vt;k.cyl(.06,.06,.049,A,0,-.341,0,12,!0),k.cyl(.061,.061,.014,I,0,-.31,0,12,!0);let G=k.mesh(me.smooth,!1);P.add(G),T.push(G)}}let S=new Ht;S.position.set(0,.8,.38),u.add(S);let v=_b();v.group.visible=!1,h.add(v.group),h.scale.setScalar(i);let _={phase:0,amp:0,t:Math.random()*10,carry:null,outfit:"normal",air:0,dove:0,flap:0};return{group:h,kind:t,scale:i,headG:x,update(A,I=0,F=!0,D=null){_.t+=A;let P=I>.4;_.amp=Fe(_.amp,P?oe(I/7,.45,1.3):0,10,A),P&&(_.phase+=A*(4.2+I*1.2)),_.air=Fe(_.air,F?0:1,12,A);let k=Math.sin(_.phase)*.8*_.amp;b[0].rotation.x=k*(1-_.air)+.5*_.air,b[1].rotation.x=-k*(1-_.air)-.35*_.air;for(let q of M){let z=q.userData.side,$=_.carry?-1.2:(z<0?-k:k)*.8*(1-_.air);q.rotation.x=Fe(q.rotation.x,$,16,A);let N=z*(.12+_.air*1+(_.carry?-.22:0));q.rotation.z=Fe(q.rotation.z,N,12,A)}u.position.y=Math.abs(Math.sin(_.phase))*.05*_.amp+Math.sin(_.t*2.1)*.006,u.rotation.x=.07*_.amp+(I>8.5?.09:0),x.rotation.y=P?0:Math.sin(_.t*.6)*.12,d.scale.x=d.scale.z=1+Math.sin(_.t*2.1)*.01;let G=D&&D.flying?1:0;_.dove=Fe(_.dove,G,4.2,A),Math.abs(_.dove-G)<.002&&(_.dove=G);let O=_.dove*_.dove*(3-2*_.dove);if(u.visible=O<.97,u.scale.setScalar(Math.max(.001,1-O*.94)),u.position.y+=O*.5,v.group.visible=O>.03,v.group.visible){let q=D&&D.climb||0,z=I>21&&q<.5;_.flap+=A*(z?4.5:10.5+oe(I,0,30)*.28+Math.max(q,0)*.55),v.group.scale.setScalar(Math.max(.001,O)),v.group.position.y=.92-(1-O)*.4+Math.sin(_.flap)*(z?.012:.045),v.update(A,{phase:_.flap,speed:I,climb:q,glide:z,form:O,turn:D&&D.turn||0})}},resetForm(){_.dove=0,u.visible=!0,u.scale.setScalar(1),v.group.visible=!1},setOutfit(A){_.outfit=A;let I=A==="ihram";for(let F of T)F.visible=!I;e||(d.material=I?l:r,f.material=I?l:r,M.forEach(F=>F.userData.arm.material=I?l:r),g&&(g.visible=!I))},setCarry(A){_.carry&&S.remove(_.carry),_.carry=A||null,A&&(A.position.set(0,0,0),A.rotation.set(0,0,0),S.add(A))},get carrying(){return _.carry}}}function _b(){let s=Ri(16777215,.62),t=Ri(15134198,.7),e=Ri(12044510,.72),i=new $t({color:Rt.character.doveNeck,roughness:.32,metalness:.35,emissive:868154,emissiveIntensity:.55}),n=Ri(Rt.character.doveRing,.38),r=Ri(15178404,.55),a=Ri(2365974,.35),o=Ri(14251863,.7),l=(b,T,S,v,_=0,R=0,A=0)=>{let I=ii(new we(.5,20,14),b);return I.scale.set(T,S,v),I.position.set(_,R,A),I},c=new Ht,h=new Ht;c.add(h),h.add(l(s,.56,.52,1.02)),h.add(l(s,.5,.52,.62,0,-.05,.3)),h.add(l(i,.34,.42,.42,0,.14,.47));let u=ii(new fi(.17,.02,10,28),n);u.position.set(0,.16,.5),u.rotation.x=1.15,h.add(u);let d=new Ht;d.position.set(0,.3,.62),h.add(d),d.add(l(s,.36,.37,.4));let f=l(t,.2,.1,.34,0,.13,-.1);f.rotation.x=-.5,d.add(f);let p=ii(new Qe(.055,.24,12),r);p.rotation.x=Math.PI/2,p.position.set(0,-.02,.27),d.add(p);for(let b of[-1,1])d.add(l(a,.055,.055,.055,b*.135,.045,.13));let x=[];for(let b of[-1,1]){let T=new Ht;T.position.set(b*.2,.17,.1),T.add(l(s,.78,.1,.44,b*.34,0,0));for(let S=0;S<5;S++){let v=l(S<2?t:e,.92-S*.07,.055,.3-S*.018,b*(.62+S*.17),-.012*S,-.05-S*.085);v.rotation.y=b*(.1+S*.11),T.add(v)}h.add(T),x.push({pivot:T,side:b})}let m=new Ht;m.position.set(0,.03,-.44),h.add(m);for(let b=0;b<7;b++){let T=b-3,S=l(b%2?t:s,.13,.04,.62,T*.085,0,-.3);S.rotation.y=T*.17,m.add(S)}for(let b of[-1,1]){let T=ii(new Es(.032,.12,4,8),o);T.position.set(b*.1,-.28,.02),T.rotation.x=1.25,h.add(T)}let g=new Di(new Ai({map:bn(),color:16769696,transparent:!0,opacity:0,blending:be,depthWrite:!1,fog:!1}));g.scale.setScalar(2.1),c.add(g);let y=0,M=0;return{group:c,update(b,{phase:T,speed:S,climb:v,glide:_,form:R,turn:A}){let I=_?.1:.62,F=.18+Math.sin(T)*I;for(let{pivot:D,side:P}of x)D.rotation.z=P*F,D.rotation.y=P*Math.cos(T)*(_?.02:.09);M=Fe(M,oe(-v*.038,-.42,.34)+(_?.08:0),5,b),y=Fe(y,oe(-A*.32,-.65,.65),4.5,b),h.rotation.x=M+Math.sin(T)*(_?.008:.03),h.rotation.z=y,d.position.z=.62+Math.sin(T*.5)*.015,d.rotation.x=-M*.55,m.rotation.x=.12+Math.sin(T-.7)*(_?.02:.09),m.rotation.y=y*.35,g.material.opacity=Math.sin(oe(R,0,1)*Math.PI)*.6,g.scale.setScalar(1.7+R*.7)}}}function gm(){let s=new Ht,t=new Vt;t.cyl(.05,.19,.16,14264634,0,.26,0,6),t.cyl(.2,.2,.03,12092970,0,.17,0,6),t.cyl(.2,.14,.05,12092970,0,-.17,0,6),t.cone(.09,.12,14264634,0,-.25,0,6),t.torus(.07,.014,14264634,0,.4,0,0,12);for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.box(.02,.32,.02,12092970,Math.cos(l)*.17,0,Math.sin(l)*.17)}let e=t.mesh(me.gold,!1),i=new Vt;i.cyl(.16,.16,.3,16766346,0,0,0,6);let n=i.mesh(Oi(2.2),!1),r=new Di(new Ai({map:bn(),color:16762726,transparent:!0,blending:be,depthWrite:!1,fog:!1}));r.scale.setScalar(1.7);let a=new Oa(16767392,0,16,1.6);return s.add(e,n,r,a),s.userData={glass:n,halo:r,light:a},s}var Tn=new L,fo=new L,bb=110,Mb=1.3,Sb=26,sh=class{constructor(t,e="boy"){this.game=t,this.pos=new L(0,0,30),this.vel=new L,this.yaw=Math.PI,this.onGround=!0,this.flying=!1,this.camYaw=0,this.camPitch=.14,this.camDist=7.5,this._distK=1,this.camTarget=new L,this.frozen=!1,this.speed=0,this.speedMul=1,this.stepT=0,this.visY=0,this.extraColliders=null,this.turnRate=0,this._camH=1.45,this.setKind(e)}setKind(t){this.char&&this.game.scene.remove(this.char.group),this.kind=t,this.char=nh({kind:t,embroidered:!0}),this.game.scene.add(this.char.group)}teleport(t,e,i){this.flying=!1,this.char&&this.char.resetForm(),this.char.group.rotation.x=0;let n=this.game.world.groundAt(t,e);this.pos.set(t,n,e),this.vel.set(0,0,0),this.visY=n,this.onGround=!0,i!==void 0&&(this.yaw=i,this.camYaw=i+Math.PI),this.updateCamera(0,this.game.camera,!0),this.syncVisual(0)}setFlying(t){t!==this.flying&&(this.flying=t,this.onGround=!1,this.vel.y=t?6:0,t&&this.game.audio.sfx.jump())}update(t,e,i){let n=this.game.world,r=this.game.audio,a=this.pos,o=this.vel,l=0,c=0,h=!1,u=!1,d=0;i&&!this.frozen&&(l=e.moveX,c=e.moveY,h=e.take("jump"),u=e.sprint,this.flying&&(d=+!!e.isHeld("jump")-+!!e.isHeld("descend")),this.camYaw-=e.lookX,this.camPitch=oe(this.camPitch+e.lookY,-.2,1.25),this.camDist=oe(this.camDist+e.zoom*.9,3.5,17),e.time-e.lastLook>1&&Math.abs(l)>.1&&(this.camYaw-=l*1.15*t));let f=-Math.sin(this.camYaw),p=-Math.cos(this.camYaw),x=Math.cos(this.camYaw),m=-Math.sin(this.camYaw),g=f*c+x*l,y=p*c+m*l,M=Math.hypot(g,y),b=(this.flying?u?30:18:u?11.5:7.2)*this.speedMul,T=this.onGround?12:this.flying?9:4;o.x=Fe(o.x,g*b,T,t),o.z=Fe(o.z,y*b,T,t);let S=this.yaw;M>.05&&(this.yaw=Dp(this.yaw,Math.atan2(g,y),1-Math.exp(-12*t)));let v=this.yaw-S;v>Math.PI?v-=Math.PI*2:v<-Math.PI&&(v+=Math.PI*2),this.turnRate=Fe(this.turnRate,t>0?v/t:0,6,t),h&&this.onGround&&(o.y=8.8,this.onGround=!1,r.sfx.jump());let _=a.x+o.x*t,R=a.z+o.z*t;(!this.flying||a.y<n.groundAt(_,R)+Sb)&&([_,R]=n.resolve(_,R,.38,this.extraColliders));let A=-.85;n.heightAt(_,R)<A&&(n.heightAt(_,a.z)>=A?R=a.z:n.heightAt(a.x,R)>=A?_=a.x:(_=a.x,R=a.z)),a.x=_,a.z=R;let I=n.groundAt(a.x,a.z);if(this.flying){let F=I+Mb,D=Math.max(F,bb);o.y=Fe(o.y,d*10,10,t);let P=a.y+o.y*t;a.y=oe(P,F,D),a.y!==P&&(o.y=0)}else this.onGround&&(a.y-I>.75?this.onGround=!1:(a.y=I,o.y=0));!this.onGround&&!this.flying&&(o.y-=25*t,a.y+=o.y*t,a.y<=I&&(a.y=I,o.y=0,this.onGround=!0,r.sfx.land())),this.speed=Math.hypot(o.x,o.z),this.onGround&&this.speed>1&&(this.stepT+=this.speed*t,this.stepT>2.3&&(this.stepT=0,r.sfx.step(n.heightAt(a.x,a.z)<.05))),this.syncVisual(t)}syncVisual(t){this.visY=this.onGround&&t>0?Fe(this.visY,this.pos.y,22,t):this.pos.y;let e=this.char.group;e.position.set(this.pos.x,this.visY,this.pos.z),e.rotation.y=this.yaw,e.rotation.x=Fe(e.rotation.x,0,10,t),this.char.update(t,this.speed,this.onGround,{flying:this.flying,climb:this.vel.y,turn:this.turnRate})}updateCamera(t,e,i=!1){let n=this.game.world;this._camH=Fe(this._camH,this.flying?1.05:1.45,4,Math.max(t,.016)),Tn.set(this.pos.x,this.visY+this._camH*this.char.scale,this.pos.z),i?this.camTarget.copy(Tn):this.camTarget.lerp(Tn,1-Math.exp(-14*t));let r=Math.cos(this.camPitch);fo.set(Math.sin(this.camYaw)*r,Math.sin(this.camPitch),Math.cos(this.camYaw)*r);let a=this.camDist+(this.flying?3:0),o=1;for(let c of[.3,.55,.8,1]){let h=this.camTarget.x+fo.x*a*c,u=this.camTarget.z+fo.z*a*c;if(this.camTarget.y+fo.y*a*c<Math.max(n.groundAt(h,u),0)+.45){o=Math.max(.22,c-.25);break}}this._distK=i?o:Fe(this._distK,o,o<this._distK?14:3,t),Tn.copy(this.camTarget).addScaledVector(fo,a*this._distK);let l=Math.max(n.groundAt(Tn.x,Tn.z),0)+.6;Tn.y<l&&(Tn.y=l),i?e.position.copy(Tn):e.position.lerp(Tn,1-Math.exp(-12*t)),e.lookAt(this.camTarget)}};var te=["water"],ge={water:{kind:"science",title:"دورة الماء والطقس",full:"دورة الماء والطقس",place:"واحة الماء والطقس",icon:"💧",thr:[2,5]}},ed={water:["تسخّن الشمس ماء البحار والبحيرات فيتبخّر ويصعد إلى السماء.","يبرد بخار الماء في الأعلى فيتكاثف ويكوّن السحب.","عندما تثقل قطرات السحابة تسقط مطرًا، ويتجمع الماء في البحيرات والأنهار والمياه الجوفية.","هكذا يدور الماء في الطبيعة مرة بعد مرة: تبخّر، تكاثف، هطول، تجمّع."]},Hi={welcome:["أهلًا بك يا {name} في جزيرة الاكتشاف! أنا «نُورون»، ذرّة مضيئة ورفيقك في رحلة العلوم.","هذه «ساحة الاكتشاف». أعمدتها خمسة أوسمة، كلما أتممت مهمة أضاء عمودها.","مهمتنا الأولى جاهزة: دورة الماء والطقس في الواحة جنوب غرب الجزيرة. بقية المناطق تُفتح قريبًا.","اتبع السهم، وإذا أردت الطيران اضغط F فتتحول إلى حمامة بيضاء! هيا بنا."],controls:"تحرّك بالأسهم أو WASD • اركض بـ Shift • اقفز بالمسافة • اضغط F للطيران كحمامة • اسحب الفأرة لتدير الكاميرا • اضغط E للتفاعل",controlsTouch:"حرّك العصا يسار الشاشة للمشي • اسحب يمين الشاشة لتدير الكاميرا • استخدم الأزرار للقفز والتفاعل والطيران",water:{intro:["أهلًا بك في واحة الماء والطقس! انظر إلى البركة: ماؤها يلمع تحت الشمس.","سنتتبع رحلة قطرة ماء: كيف تصعد إلى السماء، ثم تعود مطرًا؟ هذه هي دورة الماء.","أولًا: التبخّر. حرارة الشمس تحوّل ماء البركة إلى بخار يصعد إلى الأعلى.","اجمع فقاعات البخار الصاعدة حول البركة!"],condense:["أحسنت! صعد البخار إلى الأعلى حيث الهواء أبرد.","هناك يتكاثف البخار: يتحول إلى قطرات صغيرة جدًا تجتمع وتكوّن السحابة.","رتّب خطوات دورة الماء بالترتيب الصحيح لتتكوّن سحابتنا."],order:[["التبخّر","التكاثف","الهطول","التجمّع"],["تسخّن الشمس الماء","يتبخّر الماء ويصعد","يتكاثف البخار في السحب","يسقط المطر","يتجمّع الماء في البركة"],["التبخّر","التكاثف","نمو قطرات السحابة","الهطول مطرًا","الجريان والتجمّع","التسرب إلى المياه الجوفية"]],rain:["تكوّنت السحابة وامتلأت بالقطرات حتى ثقلت!","الآن يهطل المطر. اركض إلى بوابة الطقس الصحيحة في كل مرة: ماذا يحدث في السماء؟"],gates:[{name:"مطر",clue:"قطرات ماء تسقط من السحابة… ما هذا الطقس؟"},{name:"ثلج",clue:"رقائق بيضاء باردة تسقط في الشتاء الشديد… ما هذا؟"},{name:"ضباب",clue:"سحابة قريبة من الأرض تحجب الرؤية… ما هذا؟"},{name:"غيوم",clue:"سحب بيضاء في السماء ولم يسقط منها شيء بعد… ما هذا؟"}],after:["ما شاء الله! أكملت دورة الماء: تبخّر، تكاثف، هطول، تجمّع.","عاد الماء إلى البركة، وستبدأ الرحلة من جديد كل يوم بفضل حرارة الشمس.","والآن: اختبار قصير لتثبيت ما تعلمته!"]},finale:["أضأت أول أعمدة ساحة الاكتشاف يا بطل العلوم!","بقية المناطق — المرصد والمختبر وحديقة الحياة ووادي الأرض وحديقة الفيزياء — تُفتح قريبًا.","حتى ذلك الحين: تجوّل في الجزيرة، وطِر كحمامة، واجمع لآلئ المعرفة الزرقاء."]},wb={water:[{l:0,q:"ما الذي يسخّن ماء البركة فيتبخّر؟",a:["الشمس","القمر","الرياح وحدها"],e:"حرارة الشمس تسبب التبخّر."},{l:0,q:"إلى أين يصعد بخار الماء؟",a:["إلى السماء","إلى باطن الأرض","يبقى في البركة"],e:"البخار أخف فيصعد إلى الأعلى."},{l:0,q:"ممّ تتكوّن السحب؟",a:["قطرات ماء صغيرة","دخان","رمل"],e:"السحب قطرات ماء دقيقة متكاثفة."},{l:1,q:"ماذا نسمّي تحوّل بخار الماء إلى قطرات في السحابة؟",a:["التكاثف","التبخّر","الهطول"],e:"التكاثف عكس التبخّر."},{l:1,q:"ما ترتيب دورة الماء الصحيح؟",a:["تبخّر ثم تكاثف ثم هطول ثم تجمّع","هطول ثم تبخّر ثم تجمّع ثم تكاثف","تجمّع ثم هطول ثم تبخّر ثم تكاثف"],e:"هكذا يدور الماء في الطبيعة."},{l:1,q:"أين يتجمّع ماء المطر بعد سقوطه؟",a:["في البحيرات والأنهار والمياه الجوفية","يختفي نهائيًا","في السحب فقط"],e:"يتجمع ويبدأ الدورة من جديد."},{l:2,q:"لماذا يتكاثف بخار الماء في الأعلى؟",a:["لأن الهواء في الأعلى أبرد","لأن الشمس أقرب","لأن الرياح تتوقف"],e:"البرودة تحوّل البخار إلى قطرات."},{l:2,q:"ما الفرق بين الضباب والسحابة؟",a:["الضباب سحابة قريبة من سطح الأرض","الضباب دخان والسحابة ماء","لا فرق بينهما أبدًا"],e:"كلاهما قطرات ماء، والضباب عند الأرض."},{l:2,q:"ماذا يحدث لقطرات السحابة عندما تكبر وتثقل؟",a:["تسقط هطولًا كمطر أو ثلج","تصعد أعلى","تتحول إلى بخار فورًا"],e:"الجاذبية تسحبها إلى الأرض."}]};function xm(s,t){let e=wb[s],i=[3,4,5][t],n=a=>an(e.filter(o=>o.l===a)),r=t===0?[...n(0),...n(1)]:t===1?[...n(1),...n(0),...n(2)]:[...n(2),...n(1),...n(0)];return an(r.slice(0,i))}var ln=["الماء يغطي معظم سطح الأرض، لذلك تسمى الكوكب الأزرق.","قطرة المطر تسقط من سحابة قد تبعد كيلومترات عن الأرض.","الثلج والبرد والمطر كلها صور للهطول.","النباتات تطلق بخار الماء من أوراقها أيضًا، ويسمى النتح.","قوس قزح يظهر عندما يمر ضوء الشمس عبر قطرات المطر.","الغيوم الركامية الضخمة قد تجلب المطر الغزير والرعد.","المياه الجوفية مخزونة تحت الأرض بين الصخور والرمال.","دورة الماء لا تتوقف: الماء نفسه يدور منذ ملايين السنين.","الضباب يجعل الرؤية صعبة، فيقود السائقون ببطء وحذر.","التبخّر يبرد الجسم، لذلك نعرق في الحر.","أكبر مصدر لبخار الماء في الجو هو المحيطات والبحار.","عندما يتجمد بخار الماء مباشرة يتكون الصقيع على الأسطح الباردة."];var ym="./dist/recite/",Eb=[[1,"الفاتحة"],[112,"الإخلاص"],[113,"الفلق"],[114,"الناس"]];function po(s=()=>{},{prayer:t=!1}={}){let e=t,i=document.createElement("dialog");i.className="glass recite-dialog",i.setAttribute("aria-labelledby","recite-title"),i.innerHTML=`
    <header class="phead">
      <h2 class="ptitle" id="recite-title">${t?"القراءة في الصلاة":"ركن التسميع"}</h2>
      <button type="button" class="pclose" data-close aria-label="${t?"إغلاق تدريب الصلاة":"إغلاق ركن التسميع"}">✕</button>
    </header>
    <p data-instruction>${t?"بعد تكبيرة الإحرام نقرأ الفاتحة ونحن قائمون إن استطعنا. تدرّب على تسميعها هنا.":"اختر سورة وسمّعها من حفظك."}</p>
    <label class="recite-field">السورة
      <select autofocus>${Eb.map(([N,it])=>`<option value="${N}">${it}</option>`).join("")}</select>
    </label>
    <details hidden>
      <summary>عرض نص السورة</summary>
      <p class="recite-text"></p>
    </details>
    <section class="recite-review" hidden aria-labelledby="recite-review-title">
      <h3 id="recite-review-title">الآيات المطلوب مراجعتها</h3>
      <p class="recite-text" data-review-text></p>
    </section>
    <label class="recite-field recite-level" hidden>مستوى صوت الميكروفون <meter min="0" max="1" value="0"></meter></label>
    <p class="recite-matched" hidden></p>
    <p class="recite-status" role="status"></p>
    <div class="btnrow">
      <button type="button" class="primary" data-load>تحميل محرك التسميع</button>
      <button type="button" class="primary" data-start hidden>ابدأ التسميع</button>
      <button type="button" class="primary" data-stop hidden>انتهيت</button>
      <button type="button" class="ghost" data-reset hidden>إعادة السورة من البداية</button>
      <button type="button" class="ghost" data-parent hidden>سمّعت لوالدي أو معلّمي</button>
      ${t?'<button type="button" class="ghost" data-continue>متابعة دون تسميع</button>':""}
    </div>
    <footer>يُحلَّل الصوت على جهازك دون حفظه أو إرساله. النتيجة تقريبية ولا تشمل التجويد. المحرّك <a href="https://tilawa.dev/" target="_blank" rel="noopener noreferrer">Tilawa</a>، والنموذج <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. نص القرآن من <a href="https://tanzil.net/" target="_blank" rel="noopener noreferrer">مشروع تنزيل</a>.</footer>`;let n=i.querySelector("select"),r=i.querySelector("details"),a=i.querySelector(".recite-text"),o=i.querySelector('[role="status"]'),l=i.querySelector("[data-load]"),c=i.querySelector("[data-start]"),h=i.querySelector("[data-stop]"),u=i.querySelector("[data-parent]"),d=i.querySelector("[data-continue]"),f=i.querySelector("meter"),p=i.querySelector(".recite-matched"),x=i.querySelector(".recite-review"),m=x.querySelector("[data-review-text]"),g=i.querySelector("[data-reset]"),y=new AbortController,M=0,b,T,S,v;function _(N,it){let At=["loading","starting","listening","checking"].includes(N);n.disabled=e||At,l.hidden=N!=="initial"&&N!=="loading",l.disabled=N==="loading",c.hidden=N!=="ready"||t&&!!S.passed,h.hidden=N!=="listening",u.hidden=N!=="ready"||!!S.passed||!S.parentOffered,f.parentElement.hidden=N!=="listening",N!=="listening"&&(p.hidden=!0),g.hidden=N!=="ready"||!!S.passed||!S.todo?.length,d&&(d.disabled=At,d.textContent=e?S?.passed?"تابع إلى سورة قصيرة":"متابعة دون تسميع":S?.passed?"متابعة درس الصلاة":"متابعة الدرس دون تسميع"),o.textContent=it}function R(){if(!T)return;let N=Number(n.value);S=new b.Challenge(N,T.counts(N)),r.open=!1,r.hidden=!1;let it=T.words(N);a.textContent=it.map((At,J)=>A(it,J+1)).join(" "),I(),c.textContent="ابدأ التسميع",_("ready","اضغط «ابدأ التسميع» ثم اسمح باستخدام الميكروفون.")}function A(N,it){return`${N[it-1].join(" ")} ﴿${gt(it)}﴾`}function I(){let N=S.todo?.length&&!S.passed?S.next():null;if(x.hidden=!N,!N){m.textContent="";return}let it=T.words(S.surah),At=N.from===N.to?[N.to]:[N.from,N.to];m.textContent=At.map(J=>A(it,J)).join(" ")}async function F(){_("loading","جارٍ تحميل محرك التسميع…");try{let N=new URL(`${ym}engine.js`,document.baseURI);if(!b&&M&&N.searchParams.set("retry",M),b??(b=await import(N.href)),y.signal.aborted)return;let it=await b.createReciter(ym,{signal:y.signal,onProgress:At=>{i.open&&(o.textContent=At<1?`تحميل النموذج ${gt(Math.round(At*100))}٪`:"جارٍ تهيئة المحرك…")}});if(!i.open){await it.dispose();return}T=it,R(),c.focus()}catch(N){if(!i.open)return;console.error("Recitation engine failed to load",N),b||M++;let it=b?N.message?.includes("onnxruntime")?"تعذّر تهيئة نموذج التعرّف في هذا المتصفح. جرّب فتح اللعبة في تبويب مستقل بمتصفح محدّث.":"تعذّر تحميل نموذج التعرّف. تحقّق من الاتصال ثم حاول مرة أخرى.":"تعذّر تنزيل ملفات المحرّك. تحقّق من الاتصال ثم حاول مرة أخرى.";_("initial",it)}}function D(){let N=v;if(v=null,!!N){if(N.session?.dispose(),N.mic)return N.mic.stop().catch(console.error);N.prepared?.release()}}async function P(){if(v)return;S.passed&&R();let N={take:S.next(),samples:0,audibleSamples:0};v=N,f.value=0,p.hidden=!0,r.open=!1,_("starting","جارٍ تشغيل الميكروفون…");try{N.prepared=b.prepareMicrophone(),N.session=T.session(N.take,bt=>{if(v!==N||N.checking||!i.open||bt.type!=="position"||bt.state!=="locked")return;let Pt=bt.observed[0]?.word;Pt?.surah!==N.take.surah||Pt.ayah<N.take.from||Pt.ayah>N.take.to||Pt.ayah<=(N.lastAyah||0)||(N.lastAyah=Pt.ayah,p.textContent=`تعرّف المحرّك على قراءةٍ في الآية ${gt(Pt.ayah)}.`,p.hidden=!N.mic)});let it=await T.listen(N.session,{prepared:N.prepared,onLevel:bt=>{v!==N||!i.open||(N.samples++,bt>-50&&N.audibleSamples++,f.value=Math.max(0,Math.min(1,(bt+60)/48)))},onError:bt=>{v!==N||!i.open||(console.error("Recitation audio processing failed",bt),D(),_("ready","تعذّرت معالجة الصوت. حاول مرة أخرى."))}});if(v!==N||!i.open){await it.stop();return}N.mic=it;let{from:At,to:J}=N.take,xt=S.todo?At===J?`أعد الآية ${gt(J)}`:`أعد الآيتين ${gt(At)} و${gt(J)}`:"سمّع السورة كاملة";_("listening",`الميكروفون يعمل الآن. ${xt}، وانتظر لحظة بعد آخر آية ثم اضغط «انتهيت».`),p.hidden=!N.lastAyah,h.focus()}catch(it){if(v!==N||!i.open)return;D(),S.apply({heard:!1});let At=it.reason==="denied"||it.name==="NotAllowedError";_("ready",At?"اسمح باستخدام الميكروفون في إعدادات الموقع ثم حاول مرة أخرى.":"تعذّر تشغيل الميكروفون. تأكد من توصيله ثم حاول مرة أخرى.")}}async function k(){let N=v;if(N?.mic){N.checking=!0,_("checking","جارٍ التحقّق من التسميع…");try{if(await N.mic.stop(),v!==N||!i.open)return;v=null;let it=S.apply(N.take.verdict());I(),c.textContent=it==="passed"?"سمّع مرة أخرى":"حاول مرة أخرى";let At=it==="passed"?"ما شاء الله! أتممت تسميع السورة.":it==="silence"?G(N):`يحتاج المحرّك إلى سماع الآية ${gt(S.todo[0])} مرة أخرى. راجع النص المبيّن ثم ابدأ الإعادة.`;_("ready",At),(t&&it==="passed"?d:c).focus()}catch(it){if(v!==N||!i.open)return;console.error("Recitation could not finish",it),D(),_("ready","تعذّر إكمال المحاولة. حاول مرة أخرى.")}}}function G({samples:N,audibleSamples:it}){return N?it<3?"إشارة الميكروفون ضعيفة جدًا. اقترب منه وتحقّق من أن مؤشر الصوت يتحرّك أثناء القراءة.":"وصل الصوت إلى الميكروفون، لكن المحرّك لم يتعرّف على القراءة. تأكّد من السورة المختارة وابدأ بعد ظهور رسالة تشغيل الميكروفون.":"لم تصل إشارة من الميكروفون. تحقّق من جهاز الإدخال وإعدادات الموقع ثم حاول مرة أخرى."}function O(){!document.hidden||!v||(D(),_("ready","توقّف الميكروفون عند مغادرة الصفحة. ابدأ مجددًا عندما تكون جاهزًا."))}i.addEventListener("keydown",N=>N.stopPropagation()),i.addEventListener("close",()=>{y.abort();let N=D();document.removeEventListener("visibilitychange",O),T&&Promise.resolve(N).then(()=>T.dispose()).catch(console.error),i.remove(),s()},{once:!0}),document.addEventListener("visibilitychange",O),i.querySelector("[data-close]").onclick=()=>i.close(),l.onclick=F,c.onclick=P,h.onclick=k,g.onclick=()=>{R(),c.focus()},n.onchange=R,u.onclick=()=>{S.confirmByParent(),I(),c.textContent="سمّع مرة أخرى",_("ready","أتممت التسميع مع والدك أو معلّمك."),(d||c).focus()};let q=(document.permissionsPolicy||document.featurePolicy)?.allowsFeature("microphone")===!1,z=!q&&isSecureContext&&location.protocol!=="file:"&&!!navigator.mediaDevices?.getUserMedia,$=q?"الميكروفون محجوب داخل هذه المعاينة. افتح رابط اللعبة في تبويب مستقل.":z?"يحتاج أول تحميل إلى نحو ٤٠ ميغابايت.":"يحتاج التسميع إلى متصفح يدعم الميكروفون ورابط آمن (HTTPS أو localhost).";return d&&(d.onclick=()=>{if(!e){i.close();return}e=!1,i.querySelector("[data-instruction]").textContent="في الركعتين الأوليين يمكن قراءة سورة قصيرة بعد الفاتحة. اختر سورة للتدرّب عليها قبل الركوع.",n.options[0].remove(),n.value="112",T?R():(_("initial",$),l.disabled=!z),n.focus()}),_("initial",$),l.disabled=!z,document.body.append(i),i.showModal(),i}var mo={curriculum:"منهج العلوم",grade:"الصف الثالث الابتدائي",school:"",principal:"",teacher:"",teacherTitle:"الأستاذ",studentKind:"boy"},cn=(s,t=80)=>String(s??"").trim().slice(0,t);function Ci(s={}){let t={...mo,...s||{}};return{curriculum:cn(t.curriculum)||mo.curriculum,grade:cn(t.grade),school:cn(t.school),principal:cn(t.principal,60),teacher:cn(t.teacher,60),teacherTitle:t.teacherTitle==="الأستاذة"?"الأستاذة":"الأستاذ",studentKind:t.studentKind==="girl"?"girl":"boy"}}function Br(s){let t=Ci(s);return t.principal?`مدير المدرسة: ${t.principal}`:"مدير المدرسة"}function vm(s){return String(s??"").trim()==="1122"}function Bs(s){let t=Ci(s);return t.teacher?`${t.teacherTitle} ${t.teacher}`:t.teacherTitle}function id(s){return s==="girl"?"بطلة":"بطل"}function kr(s){return s==="girl"?"بطلة الاكتشاف":"بطل الاكتشاف"}function nd(s){return s==="girl"?"أحسنتِ":"أحسنتَ"}function _m(s){let t=new URLSearchParams(String(s||"").replace(/^\?/,""));return[...t.keys()].some(e=>["curriculum","grade","school","principal","teacher","tt","kind"].includes(e))?Ci({curriculum:t.get("curriculum")||mo.curriculum,grade:t.get("grade")||"",school:t.get("school")||"",principal:t.get("principal")||"",teacher:t.get("teacher")||"",teacherTitle:t.get("tt")==="f"?"الأستاذة":"الأستاذ",studentKind:t.get("kind")==="girl"?"girl":"boy"}):null}function sd(s,t){let e=Ci(t),i=new URL(s);i.search="",i.hash="";let n=new URLSearchParams({curriculum:e.curriculum,grade:e.grade,school:e.school,principal:e.principal,teacher:e.teacher,tt:e.teacherTitle==="الأستاذة"?"f":"m",kind:e.studentKind});for(let[r,a]of[...n.entries()])a||n.delete(r);return i.search=n.toString(),i.toString()}function zs(){return{attempts:0,completions:0,stars:0,mistakes:0,bestMistakes:null,quizCorrect:0,quizTotal:0,bestQuizCorrect:0,bestQuizTotal:0,seconds:0,startedAt:null,completedAt:null,lastPlayedAt:null}}function Tb(s){return!s||!s.attempts?"not-started":s.completions>0?"completed":"in-progress"}var rd={"not-started":"لم تبدأ","in-progress":"قيد التنفيذ",completed:"مكتملة"};function bm(s){if(!s||!s.completions)return 0;let t=s.bestQuizTotal?s.bestQuizCorrect/s.bestQuizTotal:0;return Math.round(t*60+Math.min(3,s.stars||0)/3*40)}function Ab(s){if(!s||!s.completions)return"—";let t=bm(s);return t>=85?"متقن":t>=60?"جيد":"يحتاج إلى دعم"}function Rb(s){return s>=90?"ممتاز":s>=80?"جيد جدًا":s>=65?"جيد":s>=50?"مقبول":"يحتاج إلى دعم"}function rh(s,t={}){let e=s.map(n=>{let r={...zs(),...t[n]||{}};return{id:n,rec:r,status:Tb(r),score:bm(r),level:Ab(r)}}),i=e.length?Math.round(e.reduce((n,r)=>n+r.score,0)/e.length):0;return{rows:e,pct:i,grade:Rb(i),completed:e.filter(n=>n.status==="completed").length,strengths:e.filter(n=>n.level==="متقن"||n.level==="جيد"),support:e.filter(n=>n.status!=="completed"||n.level==="يحتاج إلى دعم"),seconds:e.reduce((n,r)=>n+(r.rec.seconds||0),0),attempts:e.reduce((n,r)=>n+(r.rec.attempts||0),0),mistakes:e.reduce((n,r)=>n+(r.rec.mistakes||0),0)}}function ah(s){let t=Math.max(0,Math.round(s||0));if(t<60)return`${t} ث`;let e=Math.floor(t/60),i=t%60;return e<60?i?`${e} د ${i} ث`:`${e} د`:`${Math.floor(e/60)} س ${e%60} د`}function ms(s){if(!s)return"—";try{return new Date(s).toLocaleDateString("ar-SA-u-ca-gregory",{year:"numeric",month:"long",day:"numeric"})}catch{return new Date(s).toISOString().slice(0,10)}}var Cb=s=>{let t=new TextEncoder().encode(s),e="";return t.forEach(i=>e+=String.fromCharCode(i)),btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},Pb=s=>{let t=atob(String(s).trim().replace(/-/g,"+").replace(/_/g,"/"));return new TextDecoder().decode(Uint8Array.from(t,e=>e.charCodeAt(0)))};function oh(s){let t={v:1,app:"rihlat-aloloom",name:s.name||"",kind:s.kind||"boy",diff:s.diff??0,setup:Ci(s.setup),stars:s.stars||{},pearls:s.pearls||[],missions:s.missions||{},seenIntro:!!s.seenIntro,finale:!!s.finale,students:(s.students||[]).map(ch).filter(Boolean),activeStudentId:s.activeStudentId||null};return"ALOLOOM1."+Cb(JSON.stringify(t))}function Mm(s){let t=String(s||"").trim();if(!t.startsWith("ALOLOOM1."))throw new Error("رمز غير صالح");let e=JSON.parse(Pb(t.slice(9)));if(!e||e.app!=="rihlat-aloloom"||e.v!==1)throw new Error("رمز غير صالح");let i={};for(let[n,r]of Object.entries(e.missions||{}))/^[a-z0-9_-]+$/i.test(n)&&(i[n]={...zs(),...r});return{name:cn(e.name,60),kind:e.kind==="girl"?"girl":"boy",diff:[0,1,2].includes(e.diff)?e.diff:0,setup:Ci(e.setup),stars:e.stars&&typeof e.stars=="object"?e.stars:{},pearls:Array.isArray(e.pearls)?e.pearls.filter(n=>Number.isInteger(n)):[],missions:i,seenIntro:!!e.seenIntro,finale:!!e.finale,students:(Array.isArray(e.students)?e.students:[]).map(ch).filter(Boolean),activeStudentId:e.activeStudentId||null}}function lh(s="",t="boy",e="",i=!0){return{id:"s"+Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4),name:cn(s,60),kind:t==="girl"?"girl":"boy",grade:cn(e,40),registered:i!==!1,diff:0,stars:{},pearls:[],missions:{},seenIntro:!1,finale:!1,pos:null}}function ch(s){if(!s||typeof s!="object"||!cn(s.name,60))return null;let t={};for(let[e,i]of Object.entries(s.missions||{}))/^[a-z0-9_-]+$/i.test(e)&&(t[e]={...zs(),...i});return{id:/^[a-z0-9_-]+$/i.test(s.id||"")?s.id:lh().id,name:cn(s.name,60),kind:s.kind==="girl"?"girl":"boy",grade:cn(s.grade,40),registered:s.registered!==!1,diff:[0,1,2].includes(s.diff)?s.diff:0,stars:s.stars&&typeof s.stars=="object"?s.stars:{},pearls:Array.isArray(s.pearls)?s.pearls.filter(e=>Number.isInteger(e)):[],missions:t,seenIntro:!!s.seenIntro,finale:!!s.finale,pos:s.pos&&Number.isFinite(s.pos.x)&&Number.isFinite(s.pos.z)?s.pos:null}}function go(s){return String(s??"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/\s+/g," ").trim().toLowerCase()}function ad(s){return String(s??"").replace(/\s+/g," ").trim().slice(0,60)}function Sm(s){let t=go(s).split(" ").filter(Boolean);return t.length>=3&&t.every(e=>e.length>=2)}function wm(s,t){let e=go(t);if(!e)return null;let i=(s||[]).filter(n=>go(n.name)===e);return i.find(n=>n.registered!==!1)||i[0]||null}function Ib(s,t){s.stars={...t.stars||{},...s.stars||{}};for(let[e,i]of Object.entries(t.stars||{}))s.stars[e]=Math.max(s.stars[e]||0,i||0);s.pearls=[...new Set([...s.pearls||[],...t.pearls||[]])],s.missions=s.missions||{};for(let[e,i]of Object.entries(t.missions||{})){let n={...zs(),...s.missions[e]||{}},r={...zs(),...i};s.missions[e]={attempts:n.attempts+r.attempts,completions:n.completions+r.completions,stars:Math.max(n.stars,r.stars),mistakes:n.mistakes+r.mistakes,bestMistakes:[n.bestMistakes,r.bestMistakes].filter(a=>a!=null).sort((a,o)=>a-o)[0]??null,quizCorrect:n.quizCorrect+r.quizCorrect,quizTotal:n.quizTotal+r.quizTotal,bestQuizCorrect:Math.max(n.bestQuizCorrect,r.bestQuizCorrect),bestQuizTotal:Math.max(n.bestQuizTotal,r.bestQuizTotal),seconds:n.seconds+r.seconds,startedAt:[n.startedAt,r.startedAt].filter(Boolean).sort((a,o)=>a-o)[0]??null,completedAt:Math.max(n.completedAt||0,r.completedAt||0)||null,lastPlayedAt:Math.max(n.lastPlayedAt||0,r.lastPlayedAt||0)||null}}s.seenIntro=!!(s.seenIntro||t.seenIntro),s.finale=!!(s.finale||t.finale),!s.pos&&t.pos&&(s.pos=t.pos)}function Em(s,t,{kind:e="boy",grade:i=""}={}){let n=ad(t),r=go(n),a=(s||[]).filter(c=>go(c.name)===r),o=a.find(c=>c.registered!==!1);if(o){for(let c of a.filter(h=>h!==o))Ib(o,c),s.splice(s.indexOf(c),1);return{student:o,registered:!0,created:!1}}if(a[0])return{student:a[0],registered:!0,created:!1};let l=lh(n,e,i,!0);return s.push(l),{student:l,registered:!1,created:!0}}function Tm(s,t){let e=(s||[]).map(i=>{let n=rh(t,i.missions||{}),r=t.reduce((o,l)=>o+(i.stars?.[l]||0),0),a=Math.max(0,...n.rows.map(o=>o.rec.lastPlayedAt||0));return{student:i,...n,stars:r,lastActivity:a||null,done:t.length>0&&n.completed===t.length}});return{rows:e,doneCount:e.filter(i=>i.done).length,notDone:e.filter(i=>!i.done),total:e.length}}var at=(s,t=document)=>t.querySelector(s),_t=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Lb=`<svg viewBox="0 0 64 84" xmlns="http://www.w3.org/2000/svg">
<circle cx="32" cy="8" r="5" fill="none" stroke="#e9b949" stroke-width="3"/>
<path d="M20 27 L32 12 L44 27 Z" fill="#e9b949"/><rect x="17" y="26" width="30" height="5" rx="2" fill="#b8862a"/>
<path d="M19 31 H45 L49 60 H15 Z" fill="#ffe7a8" stroke="#b8862a" stroke-width="3"/>
<path d="M32 31 V60 M24 31 L21 60 M40 31 L43 60" stroke="#b8862a" stroke-width="2"/>
<ellipse cx="32" cy="47" rx="6" ry="9" fill="#fffbe6"/>
<rect x="13" y="60" width="38" height="6" rx="2" fill="#b8862a"/><path d="M24 66 H40 L36 77 H28 Z" fill="#e9b949"/></svg>`,Db=`
<div id="hud" class="hide">
  <div id="topbar">
    <div id="progress" title="تقدّمك">
      <div class="prow"><span class="plabel">${Rt.progressGroups[0].label}</span><span class="chips" id="chips-g1"></span></div>
      <div class="prow"><span class="plabel">${Rt.progressGroups[1]?Rt.progressGroups[1].label:""}</span><span class="chips" id="chips-g2"></span></div>
      <div id="starcount"></div>
    </div>
    <div id="objective" class="empty"><div class="ot"></div><div class="os"></div></div>
    <div id="hudbtns">
      <button data-act="pause" title="القائمة">☰</button>
      <button data-act="map" title="الخريطة (M)">🗺️</button>
      <button data-act="journal" title="كتاب المعرفة (J)">📖</button>
      <button data-act="missions" title="مهامي">🎯</button>
      <button data-act="sound" title="الصوت">🔊</button>
      <button class="hide" data-act="fly" title="الطيران (F)" aria-label="الطيران" aria-pressed="false">🪽</button>
    </div>
  </div>
  <div id="stagebar" class="hide"><span id="stagename"></span><span id="counter" class="chip hide"></span><span id="timer" class="chip hide"></span><button id="quitstage">خروج من التحدّي ✕</button></div>
  <div id="nav" class="hide"><div class="arrow"></div><span></span></div>
  <div id="meter" class="hide"><div class="zone"></div><div class="needle"></div></div>
  <div id="prompt" class="hide"></div>
  <div id="minimap" title="الخريطة"><canvas width="168" height="168"></canvas></div>
  <div id="toasts"></div>
  <div id="touch" class="hide">
    <div id="joy"><i></i></div>
    <button id="tb-jump" aria-label="القفز">⤒</button><button id="tb-down" class="hide" aria-label="النزول">↓</button><button id="tb-act">✋</button><button id="tb-run">⚡</button>
  </div>
</div>
<div id="bannerwrap"></div>
<div id="dialog" class="hide"><div class="dlg glass">
  <div class="avatar">${Lb}</div>
  <div class="dbody"><div class="dname">${Rt.companionName}</div><div class="dtext"></div><div class="dref"></div></div>
  <button class="dnext">التالي ◀</button>
</div></div>
<div id="panelwrap" class="hide"><div id="panel" class="glass"></div></div>
<div id="fade"></div>`,hh=class{constructor(t){this.g=t,this.root=document.getElementById("ui");for(let[r,a]of Object.entries(Rt.ui.vars))document.documentElement.style.setProperty(r,a);document.title=`${Rt.title} — ${Rt.subtitle}`,this.root.innerHTML=Db,this.hud=at("#hud"),this.dialogEl=at("#dialog"),this.wrap=at("#panelwrap"),this.panel=at("#panel"),this.modalCount=0,this.lockT=0,this.keyHandler=null,this._toastN=0,this.mm=at("#minimap canvas").getContext("2d",{willReadFrequently:!0}),at("#hudbtns").addEventListener("click",r=>{let a=r.target.closest("button");a&&(this.g.audio.sfx.ui(),this.g.hudAction(a.dataset.act))}),at("#minimap").addEventListener("click",()=>this.g.hudAction("map")),at("#quitstage").addEventListener("click",()=>this.g.quitStage()),at("#prompt").addEventListener("click",()=>this.g.input.press("interact"));let e=(r,a)=>at(r).addEventListener("pointerdown",o=>{o.preventDefault(),a()}),i=(r,a)=>{let o=at(r),l=null;o.addEventListener("pointerdown",h=>{l===null&&(h.preventDefault(),l=h.pointerId,o.setPointerCapture(l),this.g.input.held.add(a),this.g.input.press(a))});let c=h=>{l===h.pointerId&&(l=null,this.g.input.held.delete(a))};for(let h of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(h,c);window.addEventListener("blur",()=>{l=null})};i("#tb-jump","jump"),i("#tb-down","descend"),e("#tb-act",()=>this.g.input.press("interact")),e("#tb-run",()=>{this.g.input.sprintToggle=!this.g.input.sprintToggle,at("#tb-run").classList.toggle("on",this.g.input.sprintToggle)}),window.addEventListener("keydown",r=>{this.keyHandler&&!(r.target&&r.target.tagName==="INPUT")&&this.keyHandler(r)});let n=r=>te.filter(a=>ge[a].kind===r).map((a,o)=>`<span class="chipc ${r}" data-id="${a}" title="${ge[a].title}">${gt(o+1)}</span>`).join("");at("#chips-g1").innerHTML=n(Rt.progressGroups[0].kind),at("#chips-g2").innerHTML=Rt.progressGroups[1]?n(Rt.progressGroups[1].kind):""}get busy(){return this.modalCount>0||performance.now()<this.lockT}_open(){this.modalCount++}_close(){this.modalCount=Math.max(0,this.modalCount-1),this.lockT=performance.now()+260,this.keyHandler=null}name(t){return String(t).replace(/\{name\}/g,this.g.save.name||"صديقي")}showHud(t){this.hud.classList.toggle("hide",!t)}setTouch(){this.hud.classList.add("touch"),at("#touch").classList.remove("hide")}setFlight(t,e){let i=t?e?"flying":"ground":"hidden";if(this.flightState===i)return;this.flightState=i;let n=at('[data-act="fly"]',this.hud),r=at("#tb-jump");n.classList.toggle("hide",!t),n.setAttribute("aria-pressed",String(e)),n.title=e?"الهبوط (F)":"الطيران (F)",n.textContent=e?"↓":"🪽",r.textContent=e?"↑":"⤒",r.setAttribute("aria-label",e?"الصعود":"القفز"),at("#tb-down").classList.toggle("hide",!e)}joy(t,e,i,n,r){let a=at("#joy");a.style.display=t?"block":"none",t&&(a.style.left=e+"px",a.style.top=i+"px",a.firstElementChild.style.transform=`translate(${n*40}px,${-r*40}px)`)}setObjective(t,e=""){let i=(t||"")+"|"+(e||"");if(i===this._obj)return;this._obj=i;let n=at("#objective");n.classList.toggle("empty",!t),at(".ot",n).textContent=t||"",at(".os",n).textContent=e||""}setPrompt(t,e=!1){let i=at("#prompt");if(!t){this._prompt&&(i.classList.add("hide"),this._prompt=null);return}this._prompt!==t&&(this._prompt=t,i.classList.remove("hide"),i.classList.toggle("locked",e),i.innerHTML=_t(t)+(e?"":"<kbd>E</kbd>"))}setStage(t){at("#stagebar").classList.toggle("hide",!t),at("#stagename").textContent=t||"",t||(this.setCounter(null),this.setTimer(null),this.setMeter(null))}setCounter(t){let e=at("#counter");e.classList.toggle("hide",!t),t&&e.textContent!==t&&(e.textContent=t)}setTimer(t){let e=at("#timer");if(e.classList.toggle("hide",t==null),t!=null){let i=Math.max(0,Math.ceil(t)),n="⏳ "+gt(i);e.textContent!==n&&(e.textContent=n),e.classList.toggle("low",i<=5)}}setMeter(t,e=.4,i=.6){let n=at("#meter");n.classList.toggle("hide",t==null),t!=null&&(at(".zone",n).style.left=e*100+"%",at(".zone",n).style.width=(i-e)*100+"%",at(".needle",n).style.left=t*100+"%")}setNav(t,e){let i=at("#nav");i.classList.toggle("hide",t===null),t!==null&&(at(".arrow",i).style.transform=`rotate(${t}rad)`,at("span",i).textContent=gt(Math.round(e))+" م")}toast(t,e="info",i=3.2){let n=at("#toasts");for(;n.children.length>=3;)n.firstElementChild.remove();let r=document.createElement("div");r.className="toast "+e,r.textContent=this.name(t),n.appendChild(r),setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),420)},i*1e3)}banner(t,e=""){let i=at("#bannerwrap");i.innerHTML=`<div id="banner"><h2>${_t(t)}</h2><p>${_t(e)}</p></div>`,clearTimeout(this._bt),this._bt=setTimeout(()=>i.innerHTML="",3700)}fade(t,e=.5){let i=at("#fade");return i.style.transitionDuration=e+"s",i.classList.toggle("on",t),new Promise(n=>setTimeout(n,e*1e3+30))}updateProgress(){let t=this.g.save,e=this.g.nextStageId(),i=0;for(let n of te){let r=this.root.querySelector(`.chipc[data-id="${n}"]`);r.classList.toggle("on",!!t.stars[n]),r.classList.toggle("next",n===e),i+=t.stars[n]||0}at("#starcount").innerHTML=`⭐ ${gt(i)} / ${gt(te.length*3)} &nbsp; 💎 ${gt(t.pearls.length)} / ${gt(ln.length)}`,at('#hudbtns [data-act="sound"]').textContent=t.sound?"🔊":"🔇"}drawMinimap(){let t=this.mm,e=168,i=this.g;t.clearRect(0,0,e,e),t.drawImage(i.world.mapCanvas,0,0,e,e);let n=i.nextStageId();for(let l of te){let c=ti[l],[h,u]=Ur(c.x,c.z);t.beginPath(),t.arc(h*e,u*e,l===n?5:3.5,0,7),t.fillStyle=i.save.stars[l]?"#3ecf7a":l===n?"#ffd45a":"#9aa3b5",t.fill(),t.lineWidth=1.5,t.strokeStyle="#0b1b3a",t.stroke()}if(i.navTarget){let[l,c]=Ur(i.navTarget.x,i.navTarget.z);t.beginPath(),t.arc(l*e,c*e,7+Math.sin(performance.now()/200)*2,0,7),t.strokeStyle="#fff",t.lineWidth=2,t.stroke()}let r=i.player,[a,o]=Ur(r.pos.x,r.pos.z);t.save(),t.translate(a*e,o*e),t.rotate(Math.PI-r.yaw),t.beginPath(),t.moveTo(0,-8),t.lineTo(6,6),t.lineTo(0,2.5),t.lineTo(-6,6),t.closePath(),t.fillStyle="#ff5a4a",t.fill(),t.strokeStyle="#fff",t.lineWidth=1.5,t.stroke(),t.restore()}showPanel(t,e=""){return this.wrap.classList.contains("hide")&&this._open(),this.panel.className="glass "+e,this.wrap.className=e.includes("menu")?"menuwrap":"",this.panel.innerHTML=t,this.panel.scrollTop=0,this.panel}hidePanel(){this.wrap.classList.contains("hide")||(this.wrap.classList.add("hide"),this.panel.innerHTML="",this._close())}closeAll(){this.recitation?.close(),clearInterval(this._tw),this.wrap.classList.add("hide"),this.panel.innerHTML="",this.dialogEl.classList.add("hide"),this.modalCount=0,this.keyHandler=null,this.lockT=performance.now()+260}dialog(t){return new Promise(e=>{let i=this.dialogEl,n=at(".dtext",i),r=at(".dref",i),a=at(".dnext",i),o=-1,l="",c=0,h=!1;this._open(),i.classList.remove("hide");let u=()=>{clearInterval(this._tw),h=!1,n.textContent=l},d=()=>{let p=t[o];a.textContent=o===t.length-1?"هيا ◀":"التالي ◀",typeof p=="string"?(n.className="dtext",r.textContent="",l=this.name(p),c=0,h=!0,n.textContent="",clearInterval(this._tw),this._tw=setInterval(()=>{c+=2,n.textContent=l.slice(0,c),c>=l.length&&u()},22)):(clearInterval(this._tw),h=!1,n.className="dtext holy",n.textContent=p.ayah?`﴿ ${p.ayah} ﴾`:`« ${p.hadith} »`,r.textContent=p.ref||"",this.g.audio.sfx.pop())},f=()=>{if(h){u();return}if(this.g.audio.sfx.ui(),o++,o>=t.length){clearInterval(this._tw),i.classList.add("hide"),i.onclick=null,this._close(),e();return}d()};i.onclick=f,this.keyHandler=p=>{["Enter","NumpadEnter","Space","KeyE"].includes(p.code)&&(p.preventDefault(),f())},f()})}quiz(t,{title:e="اختبار قصير"}={}){return new Promise(i=>{let n=0,r=0,a=()=>{let o=t[n],l=an(o.a.map((x,m)=>({t:x,ok:m===0}))),c=this.showPanel(`
          <div class="phead"><span class="ptitle">${_t(e)}</span>${t.length>1?`<span class="pstep">السؤال ${gt(n+1)} من ${gt(t.length)}</span>`:""}</div>
          <div class="qtext">${_t(o.q)}</div>
          <div class="opts">${l.map((x,m)=>`<button class="opt" data-k="${m}"><span class="k">${gt(m+1)}</span><span>${_t(x.t)}</span></button>`).join("")}</div>
          <div class="explain hide"></div>
          <div class="btnrow"><button class="primary next hide">${n===t.length-1?"تمّ ✔":"التالي ◀"}</button></div>`),h=!1,u=!1,d=[...c.querySelectorAll(".opt")],f=x=>{let m=d[x];if(!(!m||m.disabled||u))if(l[x].ok){u=!0,m.classList.add("ok"),d.forEach(y=>y.disabled=!0);let g=at(".explain",c);g.classList.remove("hide"),g.textContent="✔ "+(o.e||"إجابة صحيحة!"),at(".next",c).classList.remove("hide"),this.g.audio.sfx.correct()}else m.classList.add("bad"),m.disabled=!0,h||(h=!0,r++),this.g.audio.sfx.wrong()},p=()=>{u&&(this.g.audio.sfx.ui(),n++,n<t.length?a():(this.hidePanel(),i(r)))};d.forEach((x,m)=>x.onclick=()=>f(m)),at(".next",c).onclick=p,this.keyHandler=x=>{let m=/^(Digit|Numpad)([1-4])$/.exec(x.code);m?f(+m[2]-1):["Enter","NumpadEnter","Space"].includes(x.code)&&(x.preventDefault(),p())}};a()})}order(t,e,i="اضغط على الخطوات بالترتيب الصحيح"){return new Promise(n=>{let r=an(e.map((h,u)=>({t:h,k:u}))),a=this.showPanel(`<div class="phead"><span class="ptitle">${_t(t)}</span><span class="pstep"></span></div>
        <p class="hint">${_t(i)}</p><div class="seq"></div>
        <div class="pool">${r.map(h=>`<button class="it" data-k="${h.k}">${_t(h.t)}</button>`).join("")}</div>`),o=0,l=0,c=()=>at(".pstep",a).textContent=`${gt(o)} / ${gt(e.length)}`;c(),at(".pool",a).onclick=h=>{let u=h.target.closest(".it");if(u)if(+u.dataset.k===o){let d=document.createElement("div");d.className="it",d.innerHTML=`<b>${gt(o+1)}</b><span>${_t(e[o])}</span>`,at(".seq",a).appendChild(d),u.remove(),o++,c(),this.g.audio.sfx.pop(),o===e.length&&(this.g.audio.sfx.correct(),setTimeout(()=>{this.hidePanel(),n(l)},1100))}else l++,this.g.audio.sfx.wrong(),u.classList.remove("shake"),u.offsetWidth,u.classList.add("shake")}})}match(t,e,i="اختر الاسم ثم اضغط على معناه"){return new Promise(n=>{let r=an(e.map((u,d)=>({t:u[0],k:d}))),a=an(e.map((u,d)=>({t:u[1],k:d}))),o=this.showPanel(`<div class="phead"><span class="ptitle">${_t(t)}</span></div><p class="hint">${_t(i)}</p>
        <div class="match"><div class="mcol a">${r.map(u=>`<button class="it" data-k="${u.k}">${_t(u.t)}</button>`).join("")}</div>
        <div class="mcol b">${a.map(u=>`<button class="it" data-k="${u.k}">${_t(u.t)}</button>`).join("")}</div></div>`),l=null,c=0,h=0;at(".match",o).onclick=u=>{let d=u.target.closest(".it");if(!(!d||d.disabled)){if(d.parentElement.classList.contains("a"))o.querySelectorAll(".mcol.a .sel").forEach(f=>f.classList.remove("sel")),l=d,d.classList.add("sel"),this.g.audio.sfx.ui();else if(l)if(l.dataset.k===d.dataset.k){for(let f of[l,d])f.classList.remove("sel"),f.classList.add("done"),f.disabled=!0;l=null,c++,this.g.audio.sfx.correct(),c===e.length&&setTimeout(()=>{this.hidePanel(),n(h)},1e3)}else h++,this.g.audio.sfx.wrong(),d.classList.remove("shake"),d.offsetWidth,d.classList.add("shake")}}})}result({id:t,stars:e,isNewBest:i}){return new Promise(n=>{let r=ge[t],a=this.g.save.kind,o=e===3?`ممتاز يا ${id(a)} العلوم! 🌟`:e===2?`${nd(a)}! عملٌ جميل`:"جيد! أعد المهمة لتجمع نجومًا أكثر",l=this.showPanel(`<div class="result">
        <div class="rtitle">أتممتَ مهمة: ${_t(r.full)}</div>
        <div class="stars"><span>★</span><span>★</span><span>★</span></div>
        <div class="rmsg">${o}</div>
        <div class="learned"><h4>${a==="girl"?"تعلّمتِ":"تعلّمتَ"} اليوم:</h4><ul>${ed[t].map(h=>`<li>${_t(h)}</li>`).join("")}</ul></div>
        <div class="btnrow"><button class="primary" data-r="next">شهادتي 🎓</button><button class="ghost" data-r="replay">إعادة المهمة ↻</button></div></div>`);l.querySelectorAll(".stars span").forEach((h,u)=>{u<e&&setTimeout(()=>{h.classList.add("on"),this.g.audio.sfx.pop()},350+u*380)});let c=h=>{this.hidePanel(),n(h)};l.querySelector(".btnrow").onclick=h=>{let u=h.target.closest("button");u&&c(u.dataset.r)},this.keyHandler=h=>{["Enter","NumpadEnter"].includes(h.code)&&c("next")}})}openRecitation(t){return this.recitation?this.recitationDone:(this.g.audio.setEnabled(!1),this.recitationDone=new Promise(e=>{this.recitation=po(()=>{this.recitation=null,this.g.audio.setEnabled(this.g.save.sound),e()},t)}),this.recitationDone)}mainMenu(t=""){return this._teacherUnlocked=!1,new Promise(e=>{let i=this.g.save,n=Object.keys(i.stars).length>0||i.seenIntro,r=this.showPanel(`
        <div class="mtitle"><div class="bism">${Rt.menuTop}</div><h1>${Rt.title}</h1><h3>${Rt.menuSubtitle}</h3>
        <div class="setupline">${_t([i.setup.curriculum,i.setup.grade,i.setup.teacher?Bs(i.setup):""].filter(Boolean).join(" • "))}</div></div>
        <div class="field"><label>اكتب اسمك الثلاثي</label><input type="text" id="pname" maxlength="60" autocomplete="off" placeholder="مثال: محمد أحمد علي" value="${_t(t||"")}">
        <small class="namehint">اكتبه كاملًا حتى يُحفظ تقدمك باسمك وتعود إليه كل مرة.</small>
        <small class="nameerr hide" id="pnameerr">من فضلك اكتب اسمك الثلاثي كاملًا: الاسم الأول واسم الأب واسم العائلة.</small></div>
        <div class="field"><label>اختر شخصيتك</label><div class="seg" id="pkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
        <div class="field"><label>مستوى الصعوبة</label><div class="seg" id="pdiff">
          <button data-v="0">مبتدئ<small>٥ – ٧ سنوات</small></button><button data-v="1">متوسط<small>٨ – ١٠ سنوات</small></button><button data-v="2">متقدّم<small>١١ سنة فأكثر</small></button></div></div>
        <button class="primary big" id="mstart">${n?"متابعة الرحلة ◀":"ابدأ الرحلة ◀"}</button>
        <div class="mrow"><button class="ghost" id="mmissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
        <div class="mrow">${Rt.features.recite?'<button class="ghost" id="mrecite">ركن التسميع</button>':""}<button class="ghost" id="mhow">كيف ألعب؟</button><button class="ghost" id="mset">الإعدادات</button>${n?'<button class="ghost danger" id="mreset">بداية جديدة</button>':""}</div>`,"menu"),a=i.kind||"boy",o=i.diff??0,l=(x,m,g)=>{let y=at(x,r),M=()=>y.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v===String(m())));return y.onclick=b=>{let T=b.target.closest("button");T&&(g(T.dataset.v),M(),this.g.audio.init(),this.g.audio.sfx.ui())},M(),M},c=l("#pkind",()=>a,x=>{a=x,this.g.previewKind(x)});l("#pdiff",()=>o,x=>o=+x);let h=at("#pname",r);h.oninput=()=>{at("#pnameerr",r).classList.add("hide");let x=wm(i.students||[],h.value);x&&x.registered!==!1&&a!==x.kind&&(a=x.kind,c(),this.g.previewKind(a))};let u=x=>{let m=ad(h.value);if(!Sm(m)){at("#pnameerr",r).classList.remove("hide"),this.toast("اكتب اسمك الثلاثي كاملًا أولًا 🌿","bad"),h.focus();return}this.hidePanel(),e({name:m,kind:a,diff:o,fresh:x})};at("#mstart",r).onclick=()=>u(!1);let d=at("#mrecite",r);d&&(d.onclick=()=>this.openRecitation());let f=async x=>{let m=at("#pname",r).value;i.kind=a,i.diff=o,await x(),e(await this.mainMenu(m))};at("#mmissions",r).onclick=()=>f(()=>this.missions(!1)),at("#mhow",r).onclick=async()=>{let x=at("#pname",r).value;await this.howTo(),e(await this.mainMenu(x))},at("#mset",r).onclick=async()=>{let x=at("#pname",r).value;i.kind=a,i.diff=o,await this.settings(),e(await this.mainMenu(x))};let p=at("#mreset",r);p&&(p.onclick=()=>{p.dataset.sure?u(!0):(p.dataset.sure=1,p.textContent="اضغط مرة أخرى للتأكيد: سيُمسح التقدّم")})})}simple(t,e,i=""){return new Promise(n=>{let r=this.showPanel(`<div class="phead"><span class="ptitle">${t}</span><button class="pclose">✕</button></div>${e}`,i),a=o=>{this.hidePanel(),n(o)};at(".pclose",r).onclick=()=>a(null),this.keyHandler=o=>{o.code==="Escape"&&a(null)},this._fin=a})}howTo(){return this.simple("كيف ألعب؟",`<ul class="howto">
      <li>تحرّك بـ <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> أو الأسهم، واركض بـ <kbd>Shift</kbd>.</li>
      <li>اقفز بـ <kbd>المسافة</kbd>، وتفاعل بـ <kbd>E</kbd>.</li>
      <li>اسحب الفأرة لتدير الكاميرا، وقرّب أو أبعد بالعجلة.</li>
      <li>على الهاتف: عصا التحكم يسار الشاشة، واسحب يمينها لتدير الكاميرا.</li>
      <li>أثناء التجوّل، اضغط <kbd>F</kbd> أو زر 🪽 للطيران. اصعد بـ <kbd>المسافة</kbd> وانزل بـ <kbd>C</kbd>، أو اضغط باستمرار على ↑ و↓ باللمس. اضغط زر الطيران مرة أخرى للهبوط.</li>
      <li>${Rt.companionHelp}</li>
      <li>أكمل كل مرحلة لتضيء عمودها في ${Rt.plazaName}، واجمع ⭐ النجوم و💎 لآلئ المعرفة.</li>
      <li>الخريطة <kbd>M</kbd> • كتاب المعرفة <kbd>J</kbd> • القائمة <kbd>Esc</kbd></li></ul>`)}settings(){let t=this.g.save,e=this.simple("الإعدادات",`
      <div class="field"><label>جودة الرسوم</label><div class="seg" data-key="quality"><button data-v="0">منخفضة</button><button data-v="1">متوسطة</button><button data-v="2">عالية</button></div></div>
      <div class="field"><label>الصوت</label><div class="seg" data-key="sound"><button data-v="1">مفعَّل 🔊</button><button data-v="0">صامت 🔇</button></div></div>
      <div class="field"><label>مستوى الصعوبة</label><div class="seg" data-key="diff"><button data-v="0">مبتدئ</button><button data-v="1">متوسط</button><button data-v="2">متقدّم</button></div></div>
      <div class="btnrow"><button class="ghost" id="smissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
      <div class="btnrow"><button class="primary" id="sok">حفظ ✔</button></div>`),i=this.panel,n={quality:()=>t.quality,sound:()=>t.sound?1:0,diff:()=>t.diff};i.querySelectorAll(".seg").forEach(a=>{let o=a.dataset.key,l=()=>a.querySelectorAll("button").forEach(c=>c.classList.toggle("on",c.dataset.v===String(n[o]())));a.onclick=c=>{let h=c.target.closest("button");h&&(o==="sound"?t.sound=h.dataset.v==="1":t[o]=+h.dataset.v,this.g.applySettings(),l(),this.g.audio.sfx.ui())},l()}),at("#sok",i).onclick=()=>this._fin(null);let r=a=>async()=>{await a(),await this.settings(),this._fin(null)};return at("#smissions",i).onclick=r(()=>this.missions(!1)),e}pause(){this._teacherUnlocked=!1;let t=this.simple("استراحة",`<div class="menulist">
      <button class="primary" data-a="resume">متابعة اللعب ◀</button>
      <button class="ghost" data-a="map">🗺️ الخريطة والمهام</button>
      <button class="ghost" data-a="journal">📖 كتاب المعرفة</button>
      <button class="ghost" data-a="missions">🎯 مهامي وتقدّمي</button>
      ${Rt.features.recite?'<button class="ghost" data-a="recite">ركن التسميع</button>':""}
      <button class="ghost" data-a="settings">⚙️ الإعدادات</button>
      <button class="ghost" data-a="how">❔ كيف ألعب؟</button>
      <button class="ghost danger" data-a="menu">الخروج إلى القائمة الرئيسية</button></div>`,"menu");return this.panel.querySelector(".menulist").onclick=e=>{let i=e.target.closest("button");i?.dataset.a==="recite"?this.openRecitation():i&&this._fin(i.dataset.a)},t}map(){let t=this.g,e=t.save,i=t.nextStageId(),n=(f,p)=>{let x=ge[f],m=e.stars[f]||0,g=t.isUnlocked(f);return`<div class="strow ${g?"":"locked"}"><span class="n">${gt(p+1)}</span><span>${x.icon}</span>
        <span class="tt">${_t(x.title)}<small>${_t(x.place)}</small></span>
        <span class="ss">${g?"★".repeat(m)+"☆".repeat(3-m):"🔒"}</span>
        ${g?`<button data-go="${f}">${f===i?"اذهب":"انتقال"}</button>`:""}</div>`},r=Rt.progressGroups.map(f=>{let p=te.filter(x=>ge[x].kind===f.kind);return p.length?`<h4>${f.heading}</h4>${p.map(n).join("")}`:""}).join(""),a=this.simple(`خريطة مهام ${Rt.title}`,`<div class="mapgrid">
      <div class="mapimg"><canvas width="400" height="400"></canvas></div>
      <div class="stlist">${r}
        <div class="strow"><span>🏛️</span><span class="tt">${Rt.plazaName}<small>مركز الجزيرة</small></span><button data-go="plaza">انتقال</button></div></div></div>`,"wide"),o=this.panel.querySelector("canvas"),l=o.getContext("2d",{willReadFrequently:!0}),c=400;l.drawImage(t.world.mapCanvas,0,0,c,c),l.font="900 13px Cairo, sans-serif",l.textAlign="center",l.direction="rtl";let h={};te.forEach(f=>{let p=ti[f],[x,m]=Ur(p.x,p.z),g=ge[f];l.beginPath(),l.arc(x*c,m*c,6,0,7),l.fillStyle=e.stars[f]?"#3ecf7a":f===i?"#ffd45a":"#9aa3b5",l.fill(),l.lineWidth=2,l.strokeStyle="#0b1b3a",l.stroke(),h[g.place]||(h[g.place]=1,l.lineWidth=4,l.strokeStyle="rgba(8,20,48,.9)",l.strokeText(g.place,x*c,m*c-12),l.fillStyle="#fff",l.fillText(g.place,x*c,m*c-12))});let[u,d]=Ur(t.player.pos.x,t.player.pos.z);return l.beginPath(),l.arc(u*c,d*c,7,0,7),l.fillStyle="#ff5a4a",l.fill(),l.strokeStyle="#fff",l.lineWidth=2.5,l.stroke(),this.panel.querySelector(".stlist").onclick=f=>{let p=f.target.closest("button[data-go]");p&&this._fin(p.dataset.go)},a}journal(){let t=this.g.save,e=r=>t.stars[r]?`<div class="jcard"><b>${ge[r].icon} ${_t(ge[r].full)}</b><ul>${ed[r].map(a=>`<li>${_t(a)}</li>`).join("")}</ul></div>`:`<div class="jcard locked"><b>🔒 ${_t(ge[r].full)}</b></div>`,i=Rt.progressGroups.map(r=>{let a=te.filter(o=>ge[o].kind===r.kind);return a.length?`<div class="jsec"><h4>${r.label}</h4>${a.map(e).join("")}</div>`:""}).join(""),n=t.pearls.length?t.pearls.map(r=>`<div class="pearl">💎 ${_t(ln[r])}</div>`).join(""):'<div class="jcard locked">ابحث عن اللآلئ الزرقاء المضيئة في أرجاء الجزيرة!</div>';return this.simple("📖 كتاب المعرفة",`
      ${i}
      <div class="jsec"><h4>لآلئ المعرفة (${gt(t.pearls.length)} / ${gt(ln.length)})</h4>${n}</div>`,"wide")}async copyText(t,e){try{return await navigator.clipboard.writeText(t),this.toast(e,"good"),!0}catch{let i=document.createElement("textarea");i.value=t,i.style.cssText="position:fixed;opacity:0",document.body.appendChild(i),i.select();let n=!1;try{n=document.execCommand("copy")}catch{}return i.remove(),this.toast(n?e:"انسخ النص يدويًا من الحقل",n?"good":"bad"),n}}printAs(t){document.body.classList.add(t);let e=()=>document.body.classList.remove(t);window.addEventListener("afterprint",e,{once:!0}),setTimeout(e,4e3),window.print()}setupLine(){let t=this.g.save.setup;return[t.curriculum,t.grade,t.school,t.teacher?Bs(t):""].filter(Boolean).join(" • ")}teacherGate(){return this._teacherUnlocked?Promise.resolve(!0):new Promise(t=>{let e=this.showPanel(`
        <div class="mtitle"><h1>👩‍🏫 صفحة المعلم</h1><h3>هذه الصفحة للمعلم فقط</h3></div>
        <div class="field"><label>رقم المعلم السري</label>
        <input type="password" id="tpin" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••">
        <small class="nameerr hide" id="tpinerr">الرقم غير صحيح، حاول مرة أخرى.</small></div>
        <div class="btnrow"><button class="primary" id="tpinok">فتح صفحة المعلم 🔓</button>
        <button class="ghost" id="tpincancel">إلغاء</button></div>`,"menu"),i=r=>{this.hidePanel(),t(r)},n=()=>{vm(at("#tpin",e).value)?(this._teacherUnlocked=!0,i(!0)):(at("#tpinerr",e).classList.remove("hide"),at("#tpin",e).value="",at("#tpin",e).focus())};at("#tpinok",e).onclick=n,at("#tpincancel",e).onclick=()=>i(!1),this.keyHandler=r=>{["Enter","NumpadEnter"].includes(r.code)?n():r.code==="Escape"&&i(!1)},setTimeout(()=>at("#tpin",e)?.focus(),50)})}async teacherSetup(){if(!await this.teacherGate())return null;let t=this.g,e=t.save,i=Ci(e.setup),n=sd(location.href,i),r=(e.students||[]).length,a=this.simple("👩‍🏫 صفحة المعلم",`
      <p class="hint">إعداد النظام: اسم المعلم واسم المدرسة واسم المدير والمنهج والصف. لا حاجة لإدخال أسماء الطلاب؛ يكتب كل طالب اسمه الثلاثي بنفسه عند بدء اللعب فيُنشأ ملف تقدمه تلقائيًا. البيانات محفوظة على هذا الجهاز فقط بلا حساب ولا خادم؛ انقلها برمز التصدير أسفل الصفحة عند الحاجة.</p>
      <div class="formgrid">
        <div class="field"><label>اسم المعلم</label><input type="text" id="tteacher" maxlength="60" placeholder="مثال: محمد أحمد" value="${_t(i.teacher)}"></div>
        <div class="field"><label>لقب المعلم</label><div class="seg" id="ttitle"><button data-v="الأستاذ">الأستاذ</button><button data-v="الأستاذة">الأستاذة</button></div></div>
        <div class="field"><label>اسم المدرسة</label><input type="text" id="tschool" maxlength="80" value="${_t(i.school)}"></div>
        <div class="field"><label>اسم المدير</label><input type="text" id="tprincipal" maxlength="60" placeholder="مثال: خالد سعيد" value="${_t(i.principal)}"></div>
        <div class="field"><label>اسم المنهج / المادة</label><input type="text" id="tcur" maxlength="80" value="${_t(i.curriculum)}"></div>
        <div class="field"><label>الصف / الفصل</label><input type="text" id="tgrade" maxlength="80" placeholder="مثال: الصف الثالث الابتدائي — فصل أ" value="${_t(i.grade)}"></div>
        <div class="field"><label>جنس الطالب الافتراضي</label><div class="seg" id="tkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
      </div>
      <div class="btnrow"><button class="primary" id="tsave">حفظ الإعدادات ✔</button></div>
      <div class="field"><label>رابط التخصيص للطلاب (يفتحه الطالب فيكتب اسمه الثلاثي فقط)</label>
        <input type="text" id="tlink" readonly value="${_t(n)}"></div>
      <div class="btnrow"><button class="ghost" id="tcopylink">🔗 نسخ رابط التخصيص</button>
        <button class="ghost" id="tclass">📋 تقرير الفصل: من أتم ومن لم يتم (${gt(r)} طالبًا دخلوا)</button>
        <button class="ghost" id="treport">📋 تقرير الطالب الحالي</button></div>
      <h4 class="sech">💾 نقل البيانات بين الأجهزة</h4>
      <div class="field"><label>رمز تصدير تقدم الطلاب والإعدادات</label>
        <textarea id="texport" class="txtarea" rows="3" readonly>${_t(oh(e))}</textarea></div>
      <div class="btnrow"><button class="ghost" id="tcopyexp">نسخ رمز التصدير</button></div>
      <div class="field"><label>استيراد رمز من جهاز آخر (يستبدل التقدم الحالي)</label>
        <textarea id="timport" class="txtarea" rows="3" placeholder="الصق الرمز هنا"></textarea></div>
      <div class="btnrow"><button class="ghost danger" id="timportbtn">استيراد واستبدال</button></div>`,"wide"),o=this.panel,l=i.teacherTitle,c=i.studentKind,h=(f,p,x)=>{let m=at(f,o),g=()=>m.querySelectorAll("button").forEach(y=>y.classList.toggle("on",y.dataset.v===String(p())));m.onclick=y=>{let M=y.target.closest("button");M&&(x(M.dataset.v),g())},g()};h("#ttitle",()=>l,f=>l=f),h("#tkind",()=>c,f=>c=f);let u=()=>Ci({curriculum:at("#tcur",o).value,grade:at("#tgrade",o).value,school:at("#tschool",o).value,principal:at("#tprincipal",o).value,teacher:at("#tteacher",o).value,teacherTitle:l,studentKind:c}),d=()=>{at("#tlink",o).value=sd(location.href,u())};return o.querySelectorAll("#tcur,#tgrade,#tschool,#tprincipal,#tteacher").forEach(f=>f.oninput=d),at("#tsave",o).onclick=()=>{e.setup=u(),e.kind=e.setup.studentKind,t.persist(),t.previewKind(e.kind),d(),at("#texport",o).value=oh(e),this.toast("حُفظت إعدادات النظام والمعلم والمنهج ✔","good")},at("#tcopylink",o).onclick=()=>{e.setup=u(),t.persist(),d(),this.copyText(at("#tlink",o).value,"نُسخ رابط التخصيص 🔗")},at("#tclass",o).onclick=async()=>{await this.classReport(),await this.teacherSetup(),this._fin(null)},at("#treport",o).onclick=async()=>{await this.teacherReport(),await this.teacherSetup(),this._fin(null)},at("#tcopyexp",o).onclick=()=>{at("#texport",o).value=oh(e),this.copyText(at("#texport",o).value,"نُسخ رمز التصدير 💾")},at("#timportbtn",o).onclick=async()=>{try{let f=Mm(at("#timport",o).value);Object.assign(e,f),e.students.length&&!e.students.some(p=>p.id===e.activeStudentId)&&(e.activeStudentId=e.students[0].id),e.activeStudentId&&t.switchStudent(e.activeStudentId),t.persist(),t.previewKind(e.kind),t.refreshWorld?.(),this.toast("استُورد تقدم الطلاب والإعدادات ✔","good"),await this.teacherSetup(),this._fin(null)}catch{this.toast("الرمز غير صالح، تحقق من نسخه كاملًا","bad")}},a}missions(t=!1){let e=this.g,i=e.save,n=rh(te,i.missions||{}),r=n.rows.map((l,c)=>{let h=ge[l.id],u=l.rec,d=u.bestQuizTotal?`${gt(u.bestQuizCorrect)}/${gt(u.bestQuizTotal)}`:"—";return`<div class="missionrow"><span class="n">${gt(c+1)}</span><span>${h.icon}</span>
        <span class="tt"><b>${_t(h.title)}</b><small>${_t(h.place)} • الحالة: ${rd[l.status]} • المحاولات: ${gt(u.attempts)} • الأخطاء: ${gt(u.mistakes)} • أفضل اختبار: ${d} • المدة: ${_t(ah(u.seconds))}</small></span>
        <span class="ss">${"★".repeat(u.stars||0)}${"☆".repeat(3-(u.stars||0))}</span>
        <span class="lvl">${l.level}${l.status==="completed"?` (${gt(l.score)}٪)`:""}</span>
        ${t?`<button data-go="${l.id}">اذهب</button>`:""}</div>`}).join(""),a=this.simple("🎯 مهامي وتقدّمي",`
      <p class="hint">${_t(i.name||kr(i.kind))} • أتممتَ ${gt(n.completed)} من ${gt(te.length)} مهمة • النسبة العامة ${gt(n.pct)}٪ (${n.grade}) • لآلئ المعرفة ${gt(i.pearls.length)}/${gt(ln.length)}</p>
      <div class="stlist">${r}
      <div class="missionrow soon"><span>🧭</span><span class="tt"><b>مهام قادمة</b><small>المرصد • مختبر المواد • حديقة الحياة • وادي الأرض • حديقة الفيزياء — تُفتح مع منهجك قريبًا</small></span><span class="lvl">قريبًا</span></div></div>
      <div class="btnrow"><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>`,"wide"),o=this.panel;return o.querySelector(".stlist").onclick=l=>{let c=l.target.closest("button[data-go]");c&&this._fin(c.dataset.go)},a}async teacherReport(t=null){if(!await this.teacherGate())return null;let e=this.g.save,i=Ci(e.setup),n=t||(e.students||[]).find(h=>h.id===e.activeStudentId)||{name:e.name,kind:e.kind,grade:i.grade,stars:e.stars,pearls:e.pearls,missions:e.missions},r=rh(te,n.missions||{}),a=te.reduce((h,u)=>h+(n.stars?.[u]||0),0),o=r.rows.map((h,u)=>{let d=ge[h.id],f=h.rec;return`<tr><td>${gt(u+1)}</td><td>${_t(d.title)}<small>${_t(d.place)}</small></td>
        <td>${rd[h.status]}</td><td class="starscell">${"★".repeat(f.stars||0)}${"☆".repeat(3-(f.stars||0))}</td>
        <td>${gt(f.attempts)}</td><td>${gt(f.mistakes)}</td>
        <td>${f.bestQuizTotal?`${gt(f.bestQuizCorrect)}/${gt(f.bestQuizTotal)}`:"—"}</td>
        <td>${_t(ah(f.seconds))}</td><td>${h.level}${h.status==="completed"?`<small>${gt(h.score)}٪</small>`:""}</td></tr>`}).join(""),l=h=>h.length?h.map(u=>_t(ge[u.id].title)).join("، "):"—",c=this.simple("📋 تقرير المعلم",`
      <div class="a4 reportpage print-area">
        <header class="rephead"><div><h2>تقرير مستوى الطالب</h2><p>${_t(Rt.title)} — ${_t(Rt.subtitle)}</p></div>
        <div class="repscore"><b>${gt(r.pct)}٪</b><span>${r.grade}</span></div></header>
        <table class="repinfo">
          <tr><th>الطالب</th><td>${_t(n.name||"—")} (${n.kind==="girl"?"بنت":"ولد"})</td><th>المعلم</th><td>${_t(Bs(i))}</td></tr>
          <tr><th>المدرسة</th><td>${_t(i.school||"—")}</td><th>مدير المدرسة</th><td>${_t(i.principal||"—")}</td></tr>
          <tr><th>الصف / الفصل</th><td>${_t(n.grade||i.grade||"—")}</td><th>المنهج</th><td>${_t(i.curriculum)}</td></tr>
          <tr><th>التاريخ</th><td>${_t(ms(Date.now()))}</td><th></th><td></td></tr>
        </table>
        <table class="reptable"><thead><tr><th>#</th><th>المهمة</th><th>الحالة</th><th>النجوم</th><th>المحاولات</th><th>الأخطاء</th><th>أفضل اختبار</th><th>المدة</th><th>المستوى</th></tr></thead>
        <tbody>${o}</tbody></table>
        <div class="repsum">
          <p><b>المهام المكتملة:</b> ${gt(r.completed)} من ${gt(te.length)} &nbsp;•&nbsp; <b>النجوم:</b> ${gt(a)} من ${gt(te.length*3)} &nbsp;•&nbsp; <b>لآلئ المعرفة:</b> ${gt((n.pearls||[]).length)} من ${gt(ln.length)} &nbsp;•&nbsp; <b>زمن اللعب:</b> ${_t(ah(r.seconds))}</p>
          <p><b>نقاط القوة:</b> ${l(r.strengths)}</p>
          <p><b>يحتاج إلى دعم / لم يُتم بعد:</b> ${l(r.support)}</p>
          <p class="repnote">معيار المستوى لكل مهمة: ٦٠٪ لأفضل نتيجة اختبار + ٤٠٪ للنجوم؛ متقن ≥٨٥٪، جيد ٦٠–٨٤٪، يحتاج إلى دعم أقل من ٦٠٪. البيانات محفوظة على جهاز الطالب فقط.</p>
        </div>
        <footer class="repsign"><span>توقيع ${_t(i.teacherTitle)}: ${_t(i.teacher||"........................")}</span><span>${_t(Br(i))}: ........................</span><span>التاريخ: ${_t(ms(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="rprint">🖨️ طباعة / حفظ PDF (A4)</button></div>`,"wide printwrap");return at("#rprint",this.panel).onclick=()=>this.printAs("print-report"),c}async classReport(){if(!await this.teacherGate())return null;let t=this.g.save,e=Ci(t.setup),i=Tm(t.students||[],te),n=te.map(l=>`<th>${_t(ge[l].title)}</th>`).join(""),r=i.rows.map((l,c)=>{let h=l.rows.map(u=>`<td>${u.status==="completed"?"✅ أتم":u.status==="in-progress"?"⏳ بدأ ولم يتم":"⬜ لم يتم"}</td>`).join("");return`<tr class="${l.done?"done":"notdone"}"><td>${gt(c+1)}</td><td><b>${_t(l.student.name)}</b><small>${l.student.kind==="girl"?"بنت":"ولد"}${l.student.grade?" • "+_t(l.student.grade):""}</small></td>
        ${h}<td>${gt(l.completed)}/${gt(te.length)}</td><td>${gt(l.stars)}/${gt(te.length*3)}</td>
        <td>${gt(l.pct)}٪</td><td>${_t(ms(l.lastActivity))}</td><td><b>${l.done?"✅ أتم":"لم يتم"}</b></td></tr>`}).join("")||'<tr><td colspan="9">لم يدخل أي طالب بعد. يظهر هنا من كتب اسمه الثلاثي ولعب فعلًا.</td></tr>',a=i.notDone.length?i.notDone.map(l=>`${_t(l.student.name)} (أتم ${gt(l.completed)}/${gt(te.length)})`).join("، "):"لا أحد ممن دخلوا — جميعهم أتموا 🎉",o=this.simple("📋 تقرير الفصل",`
      <div class="a4land classpage print-area">
        <header class="rephead"><div><h2>تقرير الفصل: من أتم ومن لم يتم</h2><p>${_t(this.setupLine()||Rt.title)}</p></div>
        <div class="repscore"><b>${gt(i.doneCount)}/${gt(i.total)}</b><span>أتموا كل المهام</span></div></header>
        <p class="repmeta">المعلم: ${_t(Bs(e))} &nbsp;•&nbsp; ${_t(Br(e))} &nbsp;•&nbsp; المدرسة: ${_t(e.school||"—")} &nbsp;•&nbsp; الصف/الفصل: ${_t(e.grade||"—")} &nbsp;•&nbsp; المنهج: ${_t(e.curriculum)} &nbsp;•&nbsp; التاريخ: ${_t(ms(Date.now()))}</p>
        <table class="reptable classtable"><thead><tr><th>#</th><th>الطالب</th>${n}<th>المهام المكتملة</th><th>النجوم</th><th>النسبة</th><th>آخر نشاط</th><th>الحالة</th></tr></thead>
        <tbody>${r}</tbody></table>
        <div class="repsum">
          <p><b>الملخص:</b> أتم ${gt(i.doneCount)} من ${gt(i.total)} طالبًا ممن دخلوا كل المهام، ولم يتم ${gt(i.notDone.length)} ممن دخلوا.</p>
          <p><b>من لم يتموا:</b> ${a}</p>
          <p class="repnote">النسبة: ٦٠٪ لأفضل اختبار + ٤٠٪ للنجوم لكل مهمة، وتُحسب المهام غير المكتملة صفرًا. البيانات محفوظة على هذا الجهاز فقط؛ انقلها برمز التصدير من صفحة المعلم.</p>
        </div>
        <footer class="repsign"><span>توقيع ${_t(e.teacherTitle)}: ${_t(e.teacher||"........................")}</span><span>${_t(Br(e))}: ........................</span><span>التاريخ: ${_t(ms(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="cprint2">🖨️ طباعة / حفظ PDF (A4)</button></div>`,"wide printwrap");return at("#cprint2",this.panel).onclick=()=>this.printAs("print-class"),o}stageCertificate(t,e){let i=this.g.save,n=Ci(i.setup),r=ge[t],a=i.kind,o=this.simple("🎓 شهادة إتمام مهمة",`
      <div class="a4land certpage print-area"><div class="cert big">
        <div class="certicon">${r.icon}</div>
        <h2>شهادة تهنئة</h2>
        <p>${nd(a)} يا ${id(a)} العلوم! نشهد بأنّ ${a==="girl"?"الطالبة":"الطالب"}</p>
        <div class="cname">${_t(i.name||kr(a))}</div>
        <p>قد أتمّ${a==="girl"?"ت":""} بنجاحٍ مهمة <b>${_t(r.title)}</b> في ${_t(n.curriculum)}${n.grade?` — ${_t(n.grade)}`:""}</p>
        <div class="cst">${"★".repeat(e)}${"☆".repeat(3-e)}</div>
        <p>${_t(Rt.certificate.closing)}</p>
        <div class="certfoot"><span>التاريخ: ${_t(ms(Date.now()))}</span>
        <span>مع تحيات ${_t(Bs(n))} 🌟</span><span>${_t(Br(n))}</span></div>
      </div></div>
      <div class="btnrow noprint"><button class="primary" id="scok">متابعة اللعب ◀</button>
      <button class="ghost" id="scprint">🖨️ طباعة الشهادة (A4)</button></div>`,"wide printwrap");return at("#scok",this.panel).onclick=()=>this._fin(null),at("#scprint",this.panel).onclick=()=>this.printAs("print-cert"),o}certificate(){let t=this.g.save,e=te.reduce((n,r)=>n+(t.stars[r]||0),0),i=this.simple("🎉 مبارك!",`<div class="a4land certpage print-area"><div class="cert big">
      <h2>${Rt.certificate.title}</h2>
      <p>نشهد بأنّ ${t.kind==="girl"?"البطلة":"البطل"}</p>
      <div class="cname">${_t(t.name||kr(t.kind))}</div>
      <p>${Rt.certificate.body}</p>
      <div class="cst">${"★".repeat(Math.round(e/te.length))}</div>
      <p>مجموع النجوم: ${gt(e)} من ${gt(te.length*3)} &nbsp;•&nbsp; لآلئ المعرفة: ${gt(t.pearls.length)} من ${gt(ln.length)}</p>
      <p>${Rt.certificate.closing}</p>
      <div class="certfoot"><span>التاريخ: ${_t(ms(Date.now()))}</span><span>مع تحيات ${_t(Bs(t.setup))} 🌟</span><span>${_t(Br(t.setup))}</span></div></div></div>
      <div class="btnrow noprint"><button class="primary" id="cok">متابعة اللعب ◀</button><button class="ghost" id="cprint">🖨️ طباعة الشهادة (A4)</button></div>`,"wide printwrap");return at("#cok",this.panel).onclick=()=>this._fin(null),at("#cprint",this.panel).onclick=()=>this.printAs("print-cert"),i}};var od=new Error("stage-abort"),uh=class{constructor(t,e){this.g=t,this.id=e,this.diff=t.save.diff,this.mistakes=0,this.objs=[],this.ups=[],this.orbs=[],this.npcs=[],this.colliders=[],this.time=0,this.start=null,this._cool={},this.abortP=new Promise((i,n)=>this._abort=n),this.abortP.catch(()=>{}),this.dead=!1}get ui(){return this.g.ui}get P(){return this.g.world.P}get player(){return this.g.player}get sky(){return this.g.sky}get fx(){return this.g.particles}get sfx(){return this.g.audio.sfx}get female(){return this.player.kind==="girl"}pick(...t){return t[Math.min(this.diff,t.length-1)]}setup(){}async run(){}abort(){this.dead=!0,this._abort(od)}guard(t){return Promise.race([t,this.abortP])}say(t){return this.guard(this.ui.dialog(t))}async ask(t,e){let i=await this.guard(this.ui.quiz(t,{title:e}));return this.mistakes+=i,i}async order(t,e,i){let n=await this.guard(this.ui.order(t,e,i));return this.mistakes+=Math.min(n,3),n}async match(t,e,i){let n=await this.guard(this.ui.match(t,e,i));return this.mistakes+=Math.min(n,3),n}cine(t,e,i,n){return this.guard(this.g.cinematic(t,e,i,n))}miss(t,e=null,i=1.6){if(e){if(this._cool[e]>this.time)return!1;this._cool[e]=this.time+i}return this.mistakes++,this.sfx.wrong(),t&&this.ui.toast(t,"bad"),!0}good(t,e,i=16766042){this.sfx.correct(),t&&this.ui.toast(t,"good"),e&&this.fx.burst(e,i,30,5,1.1,.42,5)}pressE(){return!this.ui.busy&&this.g.input.take("interact")}add(t){return this.g.scene.add(t),this.objs.push(t),t}remove(t){if(!t)return;t.parent&&t.parent.remove(t),Hp(t);let e=this.objs.indexOf(t);e>=0&&this.objs.splice(e,1);let i=this.orbs.indexOf(t);i>=0&&this.orbs.splice(i,1)}gy(t,e){return this.g.world.groundAt(t,e)}dist(t,e){let i=this.player.pos;return Math.hypot(i.x-t,i.z-e)}onUpdate(t){return this.ups.push(t),t}offUpdate(t){let e=this.ups.indexOf(t);e>=0&&this.ups.splice(e,1)}until(t){return this.guard(new Promise(e=>{let i=(n,r)=>{let a=t(n,r);a&&(this.offUpdate(i),e(a))};this.onUpdate(i)}))}sleep(t){let e=0;return this.until(i=>(e+=i)>=t)}objective(t,e=""){this.ui.setObjective(t,e)}counter(t){this.ui.setCounter(t)}marker(t,e,i=16766042,n=2.4,r=40){let a=Wc(i,n,r);return a.position.set(t,this.gy(t,e),e),this.add(a)}async goTo(t,e,i,n="",r=3,a=16766042){let o=this.marker(t,e,a);this.objective(i,n),this.g.navTarget={x:t,z:e},await this.until(()=>this.dist(t,e)<r),this.g.navTarget=null,this.remove(o),this.sfx.collect()}orb(t,e,i,n,r,a={},o=.45,l={}){let c=Xc(n,o,r,{scale:.8,...l});return c.position.set(t,e,i),Object.assign(c.userData,a,{baseY:e,ph:Math.random()*6}),this.add(c),this.orbs.push(c),c}touching(t,e=1.35){let i=this.player.pos,n=t.position.x-i.x,r=t.position.z-i.z;if(n*n+r*r>e*e)return!1;let a=t.position.y-(i.y+.9);return a>-1.7&&a<1.25}label(t,e,i,n,r={}){let a=oi(t,r);return a.position.set(e,i,n),this.add(a)}npc(t,e,i,n={}){let r=nh({kind:t,...n});return r.group.position.set(e,this.gy(e,i),i),r.group.rotation.y=n.yaw||0,r.homeYaw=n.yaw||0,this.add(r.group),this.npcs.push(r),n.solid!==!1&&this.colliders.push({x:e,z:i,r:.45*r.scale,br:.45*r.scale}),r}ring(t,e,i,n,r=0){let a=[];for(let o=0;o<n;o++){let l=r+o/n*Math.PI*2;a.push({x:t+Math.sin(l)*i,z:e+Math.cos(l)*i,a:l})}return a}randIn(t,e,i,n,r=[],a=2.5){for(let l=0;l<60;l++){let c=Math.random()*Math.PI*2,h=i+Math.random()*(n-i),u=t+Math.sin(c)*h,d=e+Math.cos(c)*h;if(r.some(x=>Math.hypot(x.x-u,x.z-d)<a))continue;let[f,p]=this.g.world.resolve(u,d,.8,this.colliders);if(!(Math.abs(f-u)+Math.abs(p-d)>.01)&&!(this.dist(u,d)<3))return{x:u,z:d}}let o=Math.random()*6.283;return{x:t+Math.sin(o)*n,z:e+Math.cos(o)*n}}enter(t,e){let i=this.dist(t.x,t.z)<e;return()=>{let n=this.dist(t.x,t.z)<e,r=n&&!i;return i=n,r}}yawTo(t,e,i,n){return Math.atan2(i-t,n-e)}update(t,e){this.time+=t;for(let n of this.orbs)n.userData.static||(n.position.y=n.userData.baseY+Math.sin(e*2.2+n.userData.ph)*.16,n.userData.core&&(n.userData.core.rotation.y+=t*1.5));let i=this.player.pos;for(let n of this.npcs)if(n.update(t,n.moveSpeed||0,!0),!n.moveSpeed){let r=n.group.position,o=Math.hypot(i.x-r.x,i.z-r.z)<6?Math.atan2(i.x-r.x,i.z-r.z):n.homeYaw;n.group.rotation.y+=Math.atan2(Math.sin(o-n.group.rotation.y),Math.cos(o-n.group.rotation.y))*Math.min(1,t*4)}for(let n of this.objs)n.userData.update&&n.userData.update(e,t);if(!this.ui.busy)for(let n of this.ups.slice())n(t,e)}cleanup(){for(let t of this.objs.slice())this.remove(t);this.objs=[],this.orbs=[],this.npcs=[],this.ups=[],this.ui.setCounter(null),this.ui.setTimer(null),this.ui.setMeter(null)}};function Nb(s,t,e=3.2,i=3.8){let n=new Ht,r=new Vt;r.box(.5,i,.5,15985366,-e/2,i/2,0),r.box(.5,i,.5,15985366,e/2,i/2,0),r.box(.75,.35,.75,14856266,-e/2,.17,0),r.box(.75,.35,.75,14856266,e/2,.17,0),r.torus(e/2,.27,15985366,0,i,0,0,18,Math.PI),r.torus(e/2+.28,.07,14856266,0,i,0,0,18,Math.PI),n.add(r.mesh(me.flat));let a=e/2-.25,o=new br;o.moveTo(-a,0),o.lineTo(-a,i),o.absarc(0,i,a,Math.PI,0,!0),o.lineTo(a,0),o.lineTo(-a,0);let l=new ue({color:s,transparent:!0,opacity:.32,blending:be,side:he,depthWrite:!1,toneMapped:!1}),c=new ct(new La(o,16),l);n.add(c);let h=oi(t,{scale:.95});h.position.y=i+e/2+1,n.add(h);let u=Math.random()*6;return n.userData.update=d=>{l.opacity=.26+Math.sin(d*3+u)*.1},n.userData.setColor=d=>l.color.set(d),n.userData.label=h,n}function Am(s,t,e,i,n,r,a=3.2){let o=Nb(t,e,a);o.position.set(i,s.gy(i,n),n),o.rotation.y=r,s.add(o);for(let l of[-a/2,a/2]){let[c,h]=yi(l,0,r);s.colliders.push({x:i+c,z:n+h,r:.38,br:.38})}return o}var OE={x:nt.garden.x,z:nt.garden.z,h:nt.garden.h};var xo=3716835,ld=6280842,Rm=16747069,dh=16777215,fh=class extends uh{setup(){this.C={x:nt.sawm.x,z:nt.sawm.z,y:nt.sawm.h},this.pond={x:nt.pond.x,z:nt.pond.z},this.start={x:-66,z:148,yaw:Math.atan2(this.pond.x+66,this.pond.z-148)}}async run(){let t=this.C,e=this.pond;await this.say(Hi.water.intro);let i=this.pick(5,7,9),n=[];for(let d=0;d<i;d++){let f=d/i*Math.PI*2+.4,p=e.x+Math.sin(f)*11,x=e.z+Math.cos(f)*11,m=this.diff===2&&d%2===0;n.push(this.orb(p,this.gy(p,x)+(m?2.6:1.35),x,xo,"بخار الماء",{},.45,{size:44}))}let r=0;this.counter(`فقاعات البخار ${gt(0)} / ${gt(i)}`),this.objective("اجمع فقاعات بخار الماء حول البركة",this.diff===2?"بعضها عالٍ: اقفز بالمسافة لتلتقطها":"حرارة الشمس تبخّر الماء فيصعد"),await this.until(()=>{for(let d of n)!d.parent||!this.touching(d)||(this.good(null,d.position,xo),this.sfx.collect(),this.remove(d),r++,this.counter(`فقاعات البخار ${gt(r)} / ${gt(i)}`),r===Math.ceil(i/2)&&this.ui.toast("يصعد البخار إلى الأعلى حيث الهواء أبرد…","gold",3));return r>=i}),this.counter(null),this.sky.setWeather("cloudy"),this.fx.fountain(new L(e.x,t.y+6,e.z),[xo,dh,12577279],120,10),await this.say(Hi.water.condense),await this.order("خطوات دورة الماء",Hi.water.order[this.diff],"اضغط الخطوات بالترتيب الصحيح من التبخّر إلى التجمّع"),this.good("تكوّنت السحابة!",new L(e.x,t.y+9,e.z),dh),await this.say(Hi.water.rain),this.sky.setWeather("rain");let a=Hi.water.gates,o=[-13.5,-4.5,4.5,13.5],c=(this.diff===0?a.map((d,f)=>f):an(a.map((d,f)=>f))).map((d,f)=>{let p=t.x+o[f],x=t.z-16,m=Am(this,[xo,dh,12176854,Rm][d],a[d].name,p,x,Math.PI);return{gi:d,x:p,z:x,g:m}}),h=this.diff===0?[0,2]:this.diff===1?[0,1,2]:an([0,1,2,3]),u=0;for(let d of h){u++,this.counter(`بوابة الطقس ${gt(u)} / ${gt(h.length)}`),this.objective(a[d].clue,"اركض إلى بوابة الطقس الصحيحة"),this.ui.toast(a[d].clue,"gold",4.5);let f=c.map(m=>this.enter(m,1.6)),p=this.pick(35,25,18),x=null;await this.until(m=>{if(!x&&(p-=m,this.ui.setTimer(p),p<=0)){this.miss(`انتهى الوقت! الجواب: ${a[d].name}.`);let g=c.find(y=>y.gi===d);x=this.marker(g.x,g.z,ld,1.6,12),this.ui.setTimer(null)}for(let g=0;g<c.length;g++)if(f[g]()){if(c[g].gi===d)return!0;this.miss(`ليس هذا «${a[d].name}». فكّر مرة أخرى!`,"gate"+c[g].gi,2.5)}return!1}),this.ui.setTimer(null),x&&this.remove(x),this.good(`صحيح: ${a[d].name}!`,new L(this.player.pos.x,this.player.pos.y+1.5,this.player.pos.z),ld)}for(let d of c)this.remove(d.g);this.counter(null),this.objective(""),this.sky.setWeather("clear"),this.sfx.win(),this.fx.fountain(new L(e.x,t.y+4,e.z),[xo,ld,Rm,dh],160,13),await this.say(Hi.water.after)}};var Ub={water:fh},Cm=Rt.saveKey,Fb={name:"",kind:"boy",diff:0,quality:null,sound:!0,stars:{},pearls:[],seenIntro:!1,finale:!1,pos:null,setup:{...mo},missions:{},students:[],activeStudentId:null},ph=s=>new Promise(t=>setTimeout(t,s*1e3)),hn=new L,ks=new L,mh=class{constructor(){this.mode="boot",this.stage=null,this.cine=null,this.navTarget=null,this.t=0,this.frameN=0,this.saveT=0,this._pendingLight=null,this.fireworks=!1}loadSave(){let t=null;try{t=JSON.parse(localStorage.getItem(Cm)||"null")}catch{t=null}let e=Object.assign(JSON.parse(JSON.stringify(Fb)),t||{});if(e.setup=Ci(e.setup),(!e.missions||typeof e.missions!="object")&&(e.missions={}),e.students=(Array.isArray(e.students)?e.students:[]).map(ch).filter(Boolean),!e.students.length&&(e.name||Object.keys(e.stars||{}).length||e.seenIntro)){let n=lh(e.name||"طالب",e.kind,e.setup.grade);Object.assign(n,{diff:e.diff,stars:e.stars,pearls:e.pearls,missions:e.missions,seenIntro:e.seenIntro,finale:e.finale,pos:e.pos}),e.students=[n],e.activeStudentId=n.id}let i=e.students.find(n=>n.id===e.activeStudentId)||e.students[0];i&&(e.activeStudentId=i.id,Object.assign(e,{name:i.name,kind:i.kind,diff:i.diff,stars:i.stars,pearls:i.pearls,missions:i.missions,seenIntro:i.seenIntro,finale:i.finale,pos:i.pos}));try{let n=_m(location.search);n&&(e.setup=n,e.kind=n.studentKind)}catch{}return e}missionRec(t){return this.save.missions[t]||(this.save.missions[t]=zs()),this.save.missions[t]}syncActiveStudent(){let t=this.save,e=(t.students||[]).find(i=>i.id===t.activeStudentId);e&&Object.assign(e,{kind:t.kind,diff:t.diff,stars:t.stars,pearls:t.pearls,missions:t.missions,seenIntro:t.seenIntro,finale:t.finale,pos:t.pos})}switchStudent(t){let e=this.save;this.syncActiveStudent();let i=(e.students||[]).find(n=>n.id===t);if(!i)return!1;if(e.activeStudentId=i.id,Object.assign(e,{name:i.name,kind:i.kind,diff:i.diff,stars:i.stars,pearls:i.pearls,missions:i.missions,seenIntro:i.seenIntro,finale:i.finale,pos:i.pos}),this.pearls)for(let n of this.pearls)n.visible=!e.pearls.includes(n.userData.i);return this.persist(),!0}persist(){this.syncActiveStudent();try{localStorage.setItem(Cm,JSON.stringify(this.save))}catch{}}async init(){let t=document.getElementById("bootbar"),e=document.getElementById("boottxt"),i=(u,d)=>{t.style.width=Math.round(u*100)+"%",d&&(e.textContent=d)},n=()=>new Promise(u=>requestAnimationFrame(()=>setTimeout(u,0)));i(.05,"تحميل الخطوط العربية…");try{await Promise.race([Promise.all(["900 40px Cairo","700 40px Cairo","400 40px Cairo","700 40px Amiri"].map(u=>document.fonts.load(u,"بسم"))),ph(3)])}catch{}this.save=this.loadSave();let r=matchMedia("(pointer: coarse)").matches;this.save.quality===null&&(this.save.quality=r?0:1);let a=this.save.quality,o=document.getElementById("c");try{this.renderer=new Ec({canvas:o,antialias:!1,powerPreference:"high-performance"})}catch(u){throw Rt.features.recite&&(document.getElementById("bootrecite").hidden=!1),u}let l=this.renderer;l.shadowMap.enabled=!0,l.shadowMap.type=Rs,l.toneMapping=Ps,l.toneMappingExposure=1,this.scene=new da,this.camera=new di(58,1,.3,4e3),this.sky=new Oc(this.scene),this.particles=new Vc(this.scene),this.audio=new ih,this.input=new eh(o),this.ui=new hh(this),this.input.onTouchMode=()=>this.ui.setTouch(),this.input.onJoy=(u,d,f,p,x)=>this.ui.joy(u,d,f,p,x),r&&(this.input.isTouch=!0,this.ui.setTouch()),i(.15,"بناء الجزيرة والمعالم…"),await n(),this.world=new jc(this.scene,this.sky,this.particles,{veg:[.45,.75,1][a]},u=>i(.15+u*.75)),i(.92,"تجهيز الشخصيات…"),await n(),this.player=new sh(this,this.save.kind),this.player.teleport(0,30,Math.PI),this.lantern=gm(),this.lantern.position.set(1,9,30),this.scene.add(this.lantern);let c=new Ue(4,4,{type:We,samples:a>=1?4:0});this.composer=new Pc(l,c),this.composer.addPass(new Ic(this.scene,this.camera)),this.bloom=new Nr(new st(256,256),.5,.65,1),this.composer.addPass(this.bloom),this.composer.addPass(new Lc),this.buildPearls(),this.buildSiteMarkers(),this.missionGates=new Kc(this),this.missionPlay=new Qc(this),this.applySettings(),this.refreshWorld();try{l.compile(this.scene,this.camera)}catch{}i(1,"جاهز!"),this._lw=0,this._lh=0,this.resize(),this.last=performance.now(),requestAnimationFrame(u=>this.frame(u));let h=document.getElementById("boot");h.style.opacity="0",setTimeout(()=>h.remove(),900),window.addEventListener("beforeunload",()=>this.persist()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.persist()}),this.showMenu()}applySettings(){let t=this.save,e=t.quality,i=window.devicePixelRatio||1;this.renderer.setPixelRatio([Math.min(i,1),Math.min(i,1.5),Math.min(i,2)][e]),this.bloom.enabled=e>=1;let n=[1024,2048,4096][e],r=this.sky.sun.shadow;r.mapSize.x!==n&&(r.mapSize.set(n,n),r.map&&(r.map.dispose(),r.map=null)),this.audio.setEnabled(t.sound),this._lw=0,this.ui.updateProgress()}resize(){let t=this.renderer.domElement,e=Math.max(2,t.clientWidth||innerWidth),i=Math.max(2,t.clientHeight||innerHeight);e===this._lw&&i===this._lh||(this._lw=e,this._lh=i,this.renderer.setSize(e,i,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,i),this.camera.aspect=e/i,this.camera.fov=e/i<.8?70:58,this.camera.clearViewOffset(),this.mode==="menu"&&e>=940?this.camera.setViewOffset(e,i,Math.min(.24*e,255),0,e,i):this.mode==="menu"&&i>=760&&e<700&&this.camera.setViewOffset(e,i,0,i*.335,e,i),this.particles.scale.value=i*this.renderer.getPixelRatio()*.9)}isDone(t){return!!this.save.stars[t]}isUnlocked(t){let e=te.indexOf(t);return e===0||this.isDone(t)||this.isDone(te[e-1])}nextStageId(){return te.find(t=>!this.isDone(t))||null}refreshWorld(){let t=this.save.stars,e=this._pendingLight,i=l=>!!t[l]&&l!==e,[n,r]=Rt.progressGroups,a=te.filter(l=>ge[l].kind===n.kind).map(i),o=r?te.filter(l=>ge[l].kind===r.kind).map(i):[];for(;a.length<5;)a.push(!1);for(;o.length<6;)o.push(!1);this.world.monument&&this.world.monument.setProgress(a,o),this.world.peak&&this.world.peak.setLit(i("shahada")),this.refreshSiteMarkers(),this.ui.updateProgress()}buildSiteMarkers(){this.siteMarkers={};for(let t of te){let e=ti[t],i=ge[t],n=new Ht,r=Wc(16766042,2.4,70),a=oi(`${i.icon} ${i.title}`,{scale:1});a.position.y=5.4,n.add(r,a),n.position.set(e.x,this.world.groundAt(e.x,e.z),e.z),n.userData={m:r,l:a},this.scene.add(n),this.siteMarkers[t]=n}}refreshSiteMarkers(){let t=this.nextStageId();for(let e of te){let i=this.siteMarkers[e],n=this.isDone(e),r=this.isUnlocked(e);i.visible=r&&this.mode!=="stage",i.userData.m.userData.setColor(n?6284186:16766042);let a=i.userData.m.children[2];a.visible=e===t,i.userData.l.setText(`${ge[e].icon} ${ge[e].title}${n?" "+"★".repeat(this.save.stars[e]):""}`)}}buildPearls(){let t=cs(777),e=this.world,i=[],n=[...Object.values(ti),{x:0,z:0}];for(let r=0;r<6e3&&i.length<ln.length;r++){let a=-320+t()*570,o=-240+t()*480,l=e.heightAt(a,o);if(l<2.2||l>40||i.some(u=>Math.hypot(u.x-a,u.z-o)<34)||n.some(u=>Math.hypot(u.x-a,u.z-o)<14))continue;let[c,h]=e.resolve(a,o,.9);Math.abs(c-a)+Math.abs(h-o)>.01||i.push({x:a,z:o})}this.pearls=i.map((r,a)=>{let o=Xc(8376831,.32);return o.position.set(r.x,e.groundAt(r.x,r.z)+1.3,r.z),o.userData.i=a,o.userData.baseY=o.position.y,o.visible=!this.save.pearls.includes(a),this.scene.add(o),o})}updatePearls(t,e){let i=this.player.pos;for(let n of this.pearls){if(!n.visible)continue;n.position.y=n.userData.baseY+Math.sin(e*2+n.userData.i)*.2,n.userData.core.rotation.y+=t*2;let r=n.position.x-i.x,a=n.position.z-i.z;r*r+a*a<2.2&&Math.abs(n.position.y-(i.y+1))<1.6&&this.mode!=="menu"&&(n.visible=!1,this.save.pearls.includes(n.userData.i)||this.save.pearls.push(n.userData.i),this.persist(),this.audio.sfx.collect(),this.particles.burst(n.position,8376831,30,4,1,.4,4),this.ui.toast(`💎 لؤلؤة معرفة (${gt(this.save.pearls.length)} / ${gt(ln.length)}): ${ln[n.userData.i]}`,"gold",6.5),this.ui.updateProgress())}}cinematic(t,e,i,{hold:n=!1,lookTo:r=null}={}){return new Promise(a=>{this.cine&&this.cine.res&&this.cine.res(),this.cine={curve:new _r(t),look:e.clone(),lookTo:r?r.clone():null,t:0,dur:i,hold:n,res:a,done:!1}})}endCine(){if(!this.cine)return;let t=this.cine;this.cine=null,t.done||t.res()}updateCine(t){let e=this.cine;e.t+=t;let i=oe(e.t/e.dur,0,1),n=i*i*(3-2*i);this.camera.position.copy(e.curve.getPoint(n)),hn.copy(e.look),e.lookTo&&hn.lerp(e.lookTo,n),this.camera.lookAt(hn),i>=1&&!e.done&&(e.done=!0,e.res(),e.hold||(this.cine=null))}previewKind(t){t!==this.player.kind&&(this.player.setKind(t),this.player.syncVisual(0))}async showMenu(){this.mode="menu",this._lw=0,this.player.setFlying(!1),this.ui.showHud(!1),this.ui.setObjective(""),this.ui.setPrompt(null),this.ui.setNav(null),this.sky.speed=.06;let t=await this.ui.mainMenu();this.audio.init();let e=Em(this.save.students,t.name,{kind:t.kind,grade:this.save.setup.grade});if(this.switchStudent(e.student.id),t.fresh){Object.assign(e.student,{stars:{},pearls:[],missions:{},seenIntro:!1,finale:!1,pos:null}),Object.assign(this.save,{stars:e.student.stars,pearls:e.student.pearls,missions:e.student.missions,seenIntro:!1,finale:!1,pos:null});for(let i of this.pearls)i.visible=!0}if(this.save.name=e.student.name,this.save.kind=e.student.kind,this.save.diff=t.diff,t.kind=e.student.kind,this.persist(),this.previewKind(t.kind),this.applySettings(),this.sky.speed=.02,this.ui.showHud(!0),this.refreshWorld(),!this.save.seenIntro)this.player.teleport(0,30,Math.PI),await this.intro();else{let i=this.save.pos;i&&Math.abs(i.x)<400&&Math.abs(i.z)<400?this.player.teleport(i.x,i.z,i.yaw):this.player.teleport(0,30,Math.PI),this.mode="free",this.ui.banner(`أهلًا بعودتك يا ${this.save.name||kr(this.save.kind)}!`,"تابع مهامك")}}async intro(){this.mode="cutscene";let t=[[-70,70,140],[80,60,90],[110,55,-40],[20,45,-120],[-60,40,-40],[-14,18,46]].map(i=>new L(...i)),e=this.cinematic(t,new L(0,10,0),20,{hold:!0});this.ui.banner(Rt.title,Rt.islandName),await this.ui.dialog(Hi.welcome),await Promise.race([e,ph(.1)]),this.endCine(),this.save.seenIntro=!0,this.persist(),this.mode="free",this.ui.toast(this.input.isTouch?Hi.controlsTouch:Hi.controls,"gold",9)}hudAction(t){if(!(this.mode==="menu"||this.mode==="boot")){if(t==="sound"){this.save.sound=!this.save.sound,this.applySettings(),this.persist();return}this.ui.busy||(t==="pause"?this.openPause():t==="map"?this.openMap():t==="journal"?this.ui.journal():t==="missions"?this.openMissions():t==="fly"&&this.toggleFlight())}}toggleFlight(){this.mode!=="free"||this.cine||this.ui.busy||this.player.frozen||(this.player.setFlying(!this.player.flying),this.player.flying?this.ui.toast(this.input.isTouch?"تحوّلت إلى حمامة! اضغط باستمرار على ↑ للصعود أو ↓ للنزول.":"تحوّلت إلى حمامة! المسافة للصعود، و C للنزول، و F للهبوط والعودة لهيئتك."):this.ui.toast("هبطت وعدت إلى هيئتك."))}async openMissions(){let t=await this.ui.missions(this.mode==="free"&&!this.stage);this.persist(),t&&this.mode==="free"&&!this.stage&&await this.travel(t)}async openPause(){let t=await this.ui.pause();if(t==="map")return this.openMap();if(t==="journal")return this.ui.journal();if(t==="missions"){await this.openMissions();return}if(t==="settings"){await this.ui.settings(),this.persist();return}if(t==="how")return this.ui.howTo();if(t==="menu")return this.stage&&this.quitStage(!0),this.cine&&this.endCine(),this.persist(),this.showMenu()}async openMap(){let t=await this.ui.map();if(t){if(this.stage||this.mode!=="free"){this.ui.toast("أكمل التحدّي الحالي أو اخرج منه أولًا","bad");return}await this.travel(t)}}siteSpot(t){let e=ti[t];if(e.angle!==void 0)return{x:nt.garden.x+Math.sin(e.angle)*30,z:nt.garden.z+Math.cos(e.angle)*30,yaw:Math.atan2(-Math.sin(e.angle),-Math.cos(e.angle))};let i=-e.x,n=30-e.z,r=Math.hypot(i,n)||1,a=e.x+i/r*7,o=e.z+n/r*7;return{x:a,z:o,yaw:Math.atan2(e.x-a,e.z-o)}}async travel(t){if(this.mode="cutscene",this.player.setFlying(!1),this.audio.sfx.whoosh(),await this.ui.fade(!0,.4),t==="plaza")this.player.teleport(0,30,Math.PI);else{let e=this.siteSpot(t);this.player.teleport(e.x,e.z,e.yaw)}await this.ui.fade(!1,.4),this.mode="free"}async startStage(t){if(this.stage||this.mode!=="free")return;let e=ge[t],i=new Ub[t](this,t);this.stage=i,this.mode="stage",this.player.setFlying(!1),this.navTarget=null,this.ui.setPrompt(null),this.audio.sfx.whoosh(),await this.ui.fade(!0,.45),this.sky.speed=0,this.sky.setWeather("clear"),i.setup(),this.player.extraColliders=i.colliders;for(let f of i.colliders)f.br===void 0&&(f.br=f.hw!==void 0?Math.hypot(f.hw,f.hd):f.r);let n=this.missionRec(t);n.attempts++,n.lastPlayedAt=Date.now(),n.startedAt||(n.startedAt=n.lastPlayedAt),this._mission={id:t,t0:performance.now(),quizCorrect:0,quizTotal:0},this.persist();let r=i.start||this.siteSpot(t);this.player.teleport(r.x,r.z,r.yaw),this.refreshSiteMarkers(),this.ui.setStage(e.full),await this.ui.fade(!1,.45),this.ui.banner(e.full,e.place);let a=!1;try{await i.run();for(let x of i.colliders)x.br===void 0&&(x.br=x.r);i.objective("اختبار المهمة","أجب عن الأسئلة لتحصل على النجوم");let f=xm(t,this.save.diff),p=await i.ask(f,"اختبار: "+e.title);this._mission&&(this._mission.quizTotal=f.length,this._mission.quizCorrect=f.length-p),a=!0}catch(f){f!==od&&(console.error(f),this.ui.toast("حدث خطأ غير متوقع، أعد المحاولة","bad"))}if(!a){this.recordMission(t,i,!1),this.stage===i&&this.endStage(i);return}let[o,l]=e.thr,c=i.mistakes,h=c<=o?3:c<=l?2:1,u=!this.isDone(t);if(this.save.stars[t]=Math.max(this.save.stars[t]||0,h),this.recordMission(t,i,!0,h),this.persist(),u&&(this._pendingLight=t),this.endStage(i),this.mode="cutscene",this.audio.sfx.win(),this.particles.fountain(this.player.pos.clone(),[16766042,16777215,8380576,8376831],140,13),await this.ui.result({id:t,stars:h})==="replay")return this._pendingLight=null,this.refreshWorld(),this.mode="free",this.startStage(t);await this.ui.stageCertificate(t,h),await this.celebrate(t,u)}recordMission(t,e,i,n=0){if(e&&e._recorded)return;e&&(e._recorded=!0);let r=this.missionRec(t),a=Date.now();this._mission&&this._mission.id===t&&(r.seconds+=Math.max(0,(performance.now()-this._mission.t0)/1e3),r.quizCorrect+=this._mission.quizCorrect,r.quizTotal+=this._mission.quizTotal,i&&this._mission.quizTotal&&(!r.bestQuizTotal||this._mission.quizCorrect/this._mission.quizTotal>r.bestQuizCorrect/r.bestQuizTotal)&&(r.bestQuizCorrect=this._mission.quizCorrect,r.bestQuizTotal=this._mission.quizTotal),this._mission=null),r.mistakes+=e?e.mistakes:0,r.lastPlayedAt=a,i&&(r.completions++,r.completedAt=a,r.stars=Math.max(r.stars||0,n),r.bestMistakes=r.bestMistakes===null?e?e.mistakes:0:Math.min(r.bestMistakes,e?e.mistakes:0)),this.persist()}endStage(t){t.cleanup(),this.stage=null,this.mode="free";let e=this.player;e.extraColliders=null,e.frozen=!1,e.speedMul=1,e.char.setOutfit("normal"),e.char.setCarry(null),this.endCine(),this.navTarget=null,this.ui.setStage(null),this.ui.setObjective(""),this.ui.setNav(null),this.ui.setPrompt(null),this.sky.setWeather("clear"),this.sky.animateTo(10,2.5).then(()=>{this.stage||(this.sky.speed=.02)}),this.refreshWorld()}quitStage(t=!1){let e=this.stage;e&&(this.recordMission(e.id,e,!1),e.abort(),this.ui.closeAll(),this.endStage(e),t||this.ui.toast("خرجتَ من التحدّي، ويمكنك العودة إليه متى شئت.","gold"))}async celebrate(t,e){let i=ge[t],n=i.kind===Rt.progressGroups[0].kind;if(!e){this.mode="free",this.showNextHint();return}let r=te.filter(y=>ge[y].kind===i.kind),a=r.indexOf(t),o=n?a/5*Math.PI*2:a/6*Math.PI*2+Math.PI/6,l=n?12:25.5,c=nt.plaza.h+1.08,h=Math.sin(o)*l,u=-Math.cos(o)*l;this.mode="cutscene",await this.ui.fade(!0,.5);let d=l+(n?9:5);this.player.teleport(Math.sin(o)*d,-Math.cos(o)*d,Math.atan2(-Math.sin(o),Math.cos(o)));let f=new L(h,c+(n?7.5:4.4),u),p=[],x=n?15:9;for(let y=0;y<=4;y++){let M=o-.8+y*.4;p.push(new L(h+Math.sin(M)*x,c+(n?4:2.6)+y*.7,u-Math.cos(M)*x))}let m=this.cinematic(p,f,7);await this.ui.fade(!1,.5),await ph(.9),this._pendingLight=null,this.refreshWorld(),this.audio.sfx.win(),this.particles.fountain(new L(h,c+(n?13:5),u),[16766042,16777215,n?16771488:8376831],180,12);let g=te.filter(y=>this.isDone(y)).length;if(this.ui.banner(n?`أضاء عمود ${i.title}!`:`أضاء مصباح ${i.title}!`,`${gt(g)} من ${gt(te.length)} ${Rt.progressUnit}`),await m,this.mode="free",te.every(y=>this.isDone(y))){this.save.finale||await this.finale();return}if(t==="hajj"){let y=this.cinematic([this.camera.position.clone(),new L(30,34,40)],new L(0,18,0),4,{hold:!0});this.mode="cutscene",await this.ui.dialog(["ما شاء الله تبارك الله! أضأتَ أعمدة الإسلام الخمسة، فاكتملت القبّة فوقها!","تذكّر: هذه الأركان هي الأعمدة التي يقوم عليها بناء الإسلام.","والآن إلى «حديقة الإيمان» في الشمال الشرقي، لنتعلّم أركان الإيمان الستة ونضيء مصابيحها."]),await y,this.endCine(),this.mode="free"}this.showNextHint()}showNextHint(){let t=this.nextStageId();t&&this.ui.toast(`التالي: ${ge[t].full} — اتبع السهم الذهبي ونور ${Rt.companionName}`,"gold",5)}async finale(){this.mode="cutscene",await this.ui.fade(!0,.6),this.sky.setTime(20.2),this.player.teleport(0,34,Math.PI);let t=[];for(let i=0;i<=8;i++){let n=i/8*Math.PI*2+.4;t.push(new L(Math.sin(n)*52,24+Math.sin(i)*5,Math.cos(n)*52))}let e=this.cinematic(t,new L(0,13,0),26,{hold:!0});await this.ui.fade(!1,.6),this.fireworks=!0,this.audio.sfx.win(),this.ui.banner("ما شاء الله!",`اكتملت ${Rt.title}`),await this.ui.dialog(Hi.finale),await Promise.race([e,ph(.1)]),this.endCine(),this.fireworks=!1,this.save.finale=!0,this.persist(),this.mode="free",await this.ui.certificate(),this.sky.animateTo(9.5,3).then(()=>this.sky.speed=.02),this.ui.toast("تجوّل في الجزيرة، واجمع لآلئ المعرفة، وأعد المراحل لتجمع كل النجوم!","gold",7)}updateFree(){let t=this.player.pos,e=this.missionGates&&this.missionGates.nearest;if(e){let o=e.site;if(e.state==="locked"){let l=(()=>{try{return JSON.parse(localStorage.getItem("rihlat-aloloom-v1")||"null")||{}}catch{return{}}})(),c=(l.students||[]).find(h=>h.id===l.activeStudentId)||null;this.ui.setPrompt(`🔒 ${o.icon} ${o.title} — ${pm(c,o.id)}`,!0)}else this.ui.setPrompt(`${o.icon} ${e.state==="done"?"أعد المهمة":"ابدأ المهمة"}: ${o.title}${e.stars?" "+"★".repeat(e.stars):""} — ${this.input.isTouch?"المس زر التفاعل":"اضغط E"}`),!this.ui.busy&&this.input.take("interact")&&window.ALOLOOM_MISSIONS_ENGINE&&window.ALOLOOM_MISSIONS_ENGINE.openMission(o.id)}if(e){let o=this.missionGates.nextTarget();o&&(this.ui.setObjective(`المهمة التالية: ${o.icon} ${o.title}`,`اذهب إلى بوابتها في «${o.zone}» — اتبع السهم الذهبي، أو افتح «مهامي ١٦» وانتقل إليها`),this.navTarget={x:o.x,z:o.z});return}let i=null,n=4.4;for(let o of te){let l=ti[o],c=Math.hypot(t.x-l.x,t.z-l.z);c<n&&(n=c,i=o)}if(i){let o=ge[i];if(this.isUnlocked(i)){let l=this.save.stars[i];this.ui.setPrompt(`${o.icon} ${l?"أعد المهمة":"ابدأ المهمة"}: ${o.full}${l?" "+"★".repeat(l):""}`),!this.ui.busy&&this.input.take("interact")&&this.startStage(i)}else{let l=te[te.indexOf(i)-1];this.ui.setPrompt(`🔒 أكمل «${ge[l].title}» أولًا`,!0)}}else this.ui.setPrompt(null);let r=this.nextStageId();if(r){let o=ge[r];this.ui.setObjective(`المهمة التالية: ${o.full}`,`اذهب إلى «${o.place}» — اتبع السهم الذهبي`),this.navTarget=ti[r]}else this.ui.setObjective(`أتممتَ ${Rt.title}! 🌟`,"تجوّل واجمع لآلئ المعرفة وأعد المراحل لتجمع النجوم"),this.navTarget=null;let a=this.missionGates&&this.missionGates.nextTarget();a&&(this.ui.setObjective(`المهمة التالية: ${a.icon} ${a.title}`,`اذهب إلى بوابتها في «${a.zone}» — اتبع السهم الذهبي، أو افتح «مهامي ١٦» وانتقل إليها`),this.navTarget={x:a.x,z:a.z})}updateLantern(t,e){let i=this.lantern,n=this.player.pos,r=this.player.camYaw;hn.set(n.x+Math.cos(r)*.9-Math.sin(r)*.6,n.y+2.3+Math.sin(e*2)*.12,n.z-Math.sin(r)*.9-Math.cos(r)*.6);let a=this.navTarget;if(a&&this.mode!=="menu"){let l=a.x-n.x,c=a.z-n.z,h=Math.hypot(l,c);if(h>6){let u=Math.min(2.4,h*.2)*(.6+.4*Math.sin(e*1.6));hn.x+=l/h*u,hn.z+=c/h*u}}i.position.distanceToSquared(hn)>400&&i.position.copy(hn),i.position.x=Fe(i.position.x,hn.x,4,t),i.position.y=Fe(i.position.y,hn.y,4,t),i.position.z=Fe(i.position.z,hn.z,4,t),i.rotation.y+=t*.8;let o=this.sky.night;i.userData.light.intensity=3+o*18,i.userData.halo.scale.setScalar(1.4+o*1.2+Math.sin(e*3)*.08)}updateNav(){let t=this.navTarget;if(!t||this.mode==="menu"||this.cine){this.ui.setNav(null);return}let e=this.player.pos,i=t.x-e.x,n=t.z-e.z,r=Math.hypot(i,n);if(r<5){this.ui.setNav(null);return}this.camera.getWorldDirection(ks),ks.y=0,ks.normalize();let a=-ks.z,o=ks.x,l=Math.atan2(i*a+n*o,i*ks.x+n*ks.z);this.ui.setNav(l,r)}frame(t){requestAnimationFrame(c=>this.frame(c));let e=Math.min(.05,Math.max(1e-4,(t-this.last)/1e3));if(this.last=t,this.ui.recitation){this.input.endFrame();return}this.t+=e,this.frameN++;let i=this.t,n=this.ui,r=this.input;this.resize(),r.frame(e),Zu.value=i,Xu.value=i;let a=(this.mode==="free"||this.mode==="stage")&&!this.cine&&!n.busy;a&&r.take("fly")&&this.toggleFlight(),this.mode!=="menu"?this.player.update(e,r,a):this.player.syncVisual(e),this.cine?this.world.focus.copy(this.cine.look):this.world.focus.copy(this.player.pos),this.sky.update(e,this.camera,this.world.focus),this.world.update(e,i),this.stage&&this.stage.update(e,i),this.particles.update(e),this.updatePearls(e,i),this.updateLantern(e,i);for(let c in this.siteMarkers){let h=this.siteMarkers[c];h.visible&&h.userData.m.userData.update(i)}this.missionGates&&this.missionGates.update(e,i);let o=this.missionPlay&&this.missionPlay.update(e,i);if(this.mode==="free"&&!o&&this.updateFree(),n.setFlight(this.mode==="free",this.player.flying),(this.mode==="free"||this.mode==="stage")&&!n.busy&&!this.cine&&(r.take("pause")?this.openPause():r.take("map")?this.openMap():r.take("journal")&&n.journal()),this.fireworks&&Math.random()<e*3){let c=[16766042,8376831,16740259,8380576,16777215,12946431],h=Math.random()*6.28,u=10+Math.random()*30;this.particles.burst(new L(Math.sin(h)*u,34+Math.random()*18,Math.cos(h)*u),c[Math.floor(Math.random()*c.length)],70,9,1.8,.55,3),this.audio.sfx.pop()}if(this.mode==="menu"){let c=i*.046-.24,u=this.camera.aspect<.8?81:Math.max(47,75/this.camera.aspect);this.camera.position.set(Math.sin(c)*u,21+Math.sin(i*.13)*4,Math.cos(c)*u),this.camera.lookAt(0,15,0)}else this.cine?this.updateCine(e):this.player.updateCamera(e,this.camera);this.world.monument&&this.world.monument.updateLabels(this.camera.position,this.mode!=="menu");for(let c of this.world.signLabels||[]){let h=this.camera.position.distanceTo(c.position);c.material.opacity=Sn(h),c.visible=this.mode!=="menu"&&c.material.opacity>.01}if(this.updateNav(),this.mode!=="menu"&&this.frameN%4===0&&n.drawMinimap(),this.mode==="stage"&&this._mission&&this.frameN%300===0){let c=this.missionRec(this._mission.id);c.seconds+=Math.max(0,(performance.now()-this._mission.t0)/1e3),this._mission.t0=performance.now(),c.lastPlayedAt=Date.now(),this.persist()}if(this.mode==="free"&&this.player.onGround&&(this.saveT+=e,this.saveT>6)){this.saveT=0;let c=this.player.pos;this.save.pos={x:+c.x.toFixed(1),z:+c.z.toFixed(1),yaw:+this.player.yaw.toFixed(2)},this.persist()}let l=this.world.heightAt(this.player.pos.x,this.player.pos.z);this.audio.update(e,{night:this.sky.night,coast:1-De(1,7,l),rain:this.sky.rain,high:De(20,40,this.player.pos.y)}),this.composer.render(e),r.endFrame()}};var cd=document.getElementById("bootrecite");cd.onclick=()=>po();var Pm=document.getElementById("bootprayer");Pm.onclick=()=>po(void 0,{prayer:!0});var Ob=new mh;Ob.init().catch(s=>{console.error(s);let t=document.getElementById("boottxt");Pm.hidden=cd.hidden,t&&(t.textContent=cd.hidden?"تعذّر تشغيل اللعبة: "+(s&&s.message?s.message:s):"تعذّر تشغيل الرسوم ثلاثية الأبعاد (WebGL). يمكنك فتح ركن التسميع.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
