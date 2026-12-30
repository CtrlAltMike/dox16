/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{async function nr(i,e=!1){let t=await fetch(i);if(!t.ok)throw Error("Could not load "+i+" ("+t.status+")");let n=e?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))):t;return new Uint8Array(await n.arrayBuffer())}var Gs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},If=0,yu=1,Df=2;var _u=1,Lf=2,zi=3,qn=0,mn=1,Gt=2,cs=0,lr=1,va=2,bu=3,Mu=4,xa=5,ki=100,Uf=101,kf=102,Ff=103,Nf=104,zf=200,vo=201,Bf=202,Of=203,wl=204,Sl=205,Vf=206,Gf=207,Jl=208,Hf=209,Wf=210,Xf=211,qf=212,Yf=213,Zf=214,$l=0,Ql=1,ec=2,cr=3,tc=4,nc=5,ic=6,sc=7,wu=0,jf=1,Kf=2,hs=0,Jf=1,$f=2,Qf=3,ep=4,tp=5,np=6,ip=7;var Su=300,Mr=301,wr=302,rc=303,oc=304,ya=306,hr=1e3,li=1001,Tl=1002,kn=1003,sp=1004;var _a=1005;var en=1006,ac=1007;var sn=1008;var Bi=1009,Tu=1010,Au=1011,xo=1012,lc=1013,di=1014,Ei=1015,yo=1016,cc=1017,hc=1018,_o=1020,Eu=35902,Cu=35899,Ru=1021,Pu=1022,fi=1023,io=1026,bo=1027,uc=1028,dc=1029,Mo=1030,fc=1031;var pc=1033,ba=33776,Ma=33777,wa=33778,Sa=33779,mc=35840,gc=35841,vc=35842,xc=35843,yc=36196,_c=37492,bc=37496,Mc=37808,wc=37809,Sc=37810,Tc=37811,Ac=37812,Ec=37813,Cc=37814,Rc=37815,Pc=37816,Ic=37817,Dc=37818,Lc=37819,Uc=37820,kc=37821,Fc=36492,Nc=36494,zc=36495,Bc=36283,Oc=36284,Vc=36285,Gc=36286;var Yo=2300,Al=2301,bl=2302,cu=2400,hu=2401,uu=2402;var rp=3200,op=3201;var ap=0,lp=1,us="",Xn="srgb",ur="srgb-linear",Zo="linear",xt="srgb";var ar=7680;var du=519,cp=512,hp=513,up=514,Ta=515,dp=516,fp=517,pp=518,mp=519,El=35044,Ws=35048;var Iu="300 es",Ai=2e3,jo=2001;var Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Ho=Math.PI/180,so=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function S0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function T0(i,e,t){return i!==e?(t-i)/(e-i):0}function Wo(i,e,t){return(1-t)*i+t*e}function A0(i,e,t,n){return Wo(i,e,1-Math.exp(-t*n))}function E0(i,e=1){return e-Math.abs(Du(i,e*2)-e)}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function P0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function I0(i,e){return i+Math.random()*(e-i)}function D0(i){return i*(.5-Math.random())}function L0(i){i!==void 0&&(ef=i);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U0(i){return i*Ho}function k0(i){return i*so}function F0(i){return(i&i-1)===0&&i!==0}function N0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function z0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function B0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te={DEG2RAD:Ho,RAD2DEG:so,generateUUID:Ui,clamp:nt,euclideanModulo:Du,mapLinear:S0,inverseLerp:T0,lerp:Wo,damp:A0,pingpong:E0,smoothstep:C0,smootherstep:R0,randInt:P0,randFloat:I0,randFloatSpread:D0,seededRandom:L0,degToRad:U0,radToDeg:k0,isPowerOfTwo:F0,ceilPowerOfTwo:N0,floorPowerOfTwo:z0,setQuaternionFromProperEuler:B0,normalize:vt,denormalize:Ti},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*v,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let S=Math.sqrt(x),M=Math.atan2(S,p*w);g=Math.sin(g*M)/S,a=Math.sin(a*M)/S}let y=a*w;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+v*y,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new P,tf=new Je,rt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],w=s[1],x=s[4],y=s[7],S=s[2],M=s[5],E=s[8];return r[0]=o*v+a*w+l*S,r[3]=o*g+a*x+l*M,r[6]=o*p+a*y+l*E,r[1]=c*v+h*w+u*S,r[4]=c*g+h*x+u*M,r[7]=c*p+h*y+u*E,r[2]=f*v+d*w+m*S,r[5]=f*g+d*x+m*M,r[8]=f*p+d*y+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new rt;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=ro("canvas");return i.style.display="block",i}var nf={};function oo(i){i in nf||(nf[i]=!0,console.warn(i))}function vp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),i}var dt=O0();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function no(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=ro("canvas")),Or.width=e.width,Or.height=e.height;let s=Or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ss(t[n]/255)*255):t[n]=ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G0=0,Vh=new P,bn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=en,o=sn,a=fi,l=Bi,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ui(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hr:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hr:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Su;bn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,S=(p+1)/2,M=(h+f)/4,E=(u+v)/4,A=(m+g)/4;return x>y&&x>S?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=E/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=A/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ko=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),Ja.subVectors(this.max,Fo),Vr.subVectors(e.a,Fo),Gr.subVectors(e.b,Fo),Hr.subVectors(e.c,Fo),Cs.subVectors(Gr,Vr),Rs.subVectors(Hr,Gr),ir.subVectors(Vr,Hr);let t=[0,-Cs.z,Cs.y,0,-Rs.z,Rs.y,0,-ir.z,ir.y,Cs.z,0,-Cs.x,Rs.z,0,-Rs.x,ir.z,0,-ir.x,-Cs.y,Cs.x,0,-Rs.y,Rs.x,0,-ir.y,ir.x,0];return!Gh(t,Vr,Gr,Hr,Ja)||(t=[1,0,0,0,1,0,0,0,1],!Gh(t,Vr,Gr,Hr,Ja))?!1:($a.crossVectors(Cs,Rs),t=[$a.x,$a.y,$a.z],Gh(t,Vr,Gr,Hr,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new P,new P,new P,new P,new P,new P,new P,new P],Mi=new P,Ka=new dn,Vr=new P,Gr=new P,Hr=new P,Cs=new P,Rs=new P,ir=new P,Fo=new P,Ja=new P,$a=new P,sr=new P;function Gh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){sr.fromArray(i,r);let a=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var H0=new dn,No=new P,Hh=new P,ui=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):H0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Hh)),this.expandByPoint(No.copy(e.center).sub(Hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},es=new P,Wh=new P,Qa=new P,Ps=new P,Xh=new P,el=new P,qh=new P,Us=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wh.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Wh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=Ps.dot(this.direction),l=-Ps.dot(Qa),c=Ps.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(Qa,f),d}intersectSphere(e,t){es.subVectors(e.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,s,r){Xh.subVectors(t,e),el.subVectors(n,e),qh.crossVectors(Xh,el);let o=this.direction.dot(qh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);let l=a*this.direction.dot(el.crossVectors(Ps,el));if(l<0)return null;let c=a*this.direction.dot(Xh.cross(Ps));if(c<0||l+c>o)return null;let h=-a*Ps.dot(qh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,X0)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Is.crossVectors(n,Hn),Is.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Is.crossVectors(n,Hn)),Is.normalize(),tl.crossVectors(Hn,Is),s[0]=Is.x,s[4]=tl.x,s[8]=Hn.x,s[1]=Is.y,s[5]=tl.y,s[9]=Hn.y,s[2]=Is.z,s[6]=tl.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],w=n[3],x=n[7],y=n[11],S=n[15],M=s[0],E=s[4],A=s[8],b=s[12],_=s[1],T=s[5],R=s[9],D=s[13],k=s[2],z=s[6],L=s[10],F=s[14],N=s[3],G=s[7],Z=s[11],H=s[15];return r[0]=o*M+a*_+l*k+c*N,r[4]=o*E+a*T+l*z+c*G,r[8]=o*A+a*R+l*L+c*Z,r[12]=o*b+a*D+l*F+c*H,r[1]=h*M+u*_+f*k+d*N,r[5]=h*E+u*T+f*z+d*G,r[9]=h*A+u*R+f*L+d*Z,r[13]=h*b+u*D+f*F+d*H,r[2]=m*M+v*_+g*k+p*N,r[6]=m*E+v*T+g*z+p*G,r[10]=m*A+v*R+g*L+p*Z,r[14]=m*b+v*D+g*F+p*H,r[3]=w*M+x*_+y*k+S*N,r[7]=w*E+x*T+y*z+S*G,r[11]=w*A+x*R+y*L+S*Z,r[15]=w*b+x*D+y*F+S*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],w=u*g*c-v*f*c+v*l*d-a*g*d-u*l*p+a*f*p,x=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,y=h*v*c-m*u*c+m*a*d-o*v*d-h*a*p+o*u*p,S=m*u*l-h*v*l-m*a*f+o*v*f+h*a*g-o*u*g,M=t*w+n*x+s*y+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=w*E,e[1]=(v*f*r-u*g*r-v*s*d+n*g*d+u*s*p-n*f*p)*E,e[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*E,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*E,e[4]=x*E,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*E,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=y*E,e[9]=(m*u*r-h*v*r-m*n*d+t*v*d+h*n*p-t*u*p)*E,e[10]=(o*v*r-m*a*r+m*n*c-t*v*c-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*E,e[12]=S*E,e[13]=(h*v*s-m*u*s+m*n*f-t*v*f-h*n*g+t*u*g)*E,e[14]=(m*a*s-o*v*s-m*n*l+t*v*l+o*n*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,w=l*c,x=l*h,y=l*u,S=n.x,M=n.y,E=n.z;return s[0]=(1-(v+p))*S,s[1]=(d+y)*S,s[2]=(m-x)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(f+p))*M,s[6]=(g+w)*M,s[7]=0,s[8]=(m+x)*E,s[9]=(g-w)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),a=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],wi.copy(this);let c=1/r,h=1/o,u=1/a;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ai,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Ai)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===jo)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Ai)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===jo)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new P,wi=new Ve,W0=new P(0,0,0),X0=new P(1,1,1),Is=new P,tl=new P,Hn=new P,of=new Ve,af=new Je,Mt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mt.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,lf=new P,Xr=new Je,ts=new Ve,nl=new P,zo=new P,Y0=new P,Z0=new Je,cf=new P(1,0,0),hf=new P(0,1,0),uf=new P(0,0,1),df={type:"added"},j0={type:"removed"},qr={type:"childadded",child:null},Yh={type:"childremoved",child:null},Yn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Mt,n=new Je,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new rt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(cf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nl.copy(e):nl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(zo,nl,this.up):ts.lookAt(nl,zo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(ts),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Yn.DEFAULT_UP=new P(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new P,ns=new P,Zh=new P,is=new P,Yr=new P,Zr=new P,ff=new P,jh=new P,Kh=new P,Jh=new P,$h=new Rt,Qh=new Rt,eu=new Rt,Li=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),ns.subVectors(n,t),Zh.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ns),l=Si.dot(Zh),c=ns.dot(ns),h=ns.dot(Zh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $h.setScalar(0),Qh.setScalar(0),eu.setScalar(0),$h.fromBufferAttribute(e,t),Qh.fromBufferAttribute(e,n),eu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($h,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(eu,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),ns.subVectors(e,t),Si.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Si.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,n),Zr.subVectors(r,n),jh.subVectors(e,n);let l=Yr.dot(jh),c=Zr.dot(jh);if(l<=0&&c<=0)return t.copy(n);Kh.subVectors(e,s);let h=Yr.dot(Kh),u=Zr.dot(Kh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Yr,o);Jh.subVectors(e,r);let d=Yr.dot(Jh),m=Zr.dot(Jh);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Zr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ff.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(ff,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},il={h:0,s:0,l:0};function tu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Du(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tu(o,r,e+1/3),this.g=tu(o,r,e),this.b=tu(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xn){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return dt.workingToColorSpace(_n.copy(this),e),Math.round(nt(_n.r*255,0,255))*65536+Math.round(nt(_n.g*255,0,255))*256+Math.round(nt(_n.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Xn){dt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==Xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(il);let n=Wo(Ds.h,il.h,t),s=Wo(Ds.s,il.s,t),r=Wo(Ds.l,il.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ot;ot.NAMES=xp;var K0=0,ks=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=lr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Sl,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Sl&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rs=class extends ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mt,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new P,sl=new he,J0=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}};var Jo=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $o=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},$0=0,ai=new Ve,nu=new Yn,jr=new P,Wn=new dn,Bo=new dn,un=new P,ht=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?$o:Jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Wn.min,Bo.min),Wn.expandByPoint(un),un.addVectors(Wn.max,Bo.max),Wn.expandByPoint(un)):(Wn.expandByPoint(Bo.min),Wn.expandByPoint(Bo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(e,c),un.add(jr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;let c=new P,h=new P,u=new P,f=new he,d=new he,m=new he,v=new P,g=new P;function p(A,b,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(T),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(T),a[A].add(v),a[b].add(v),a[_].add(v),l[A].add(g),l[b].add(g),l[_].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,b=w.length;A<b;++A){let _=w[A],T=_.start,R=_.count;for(let D=T,k=T+R;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new P,y=new P,S=new P,M=new P;function E(A){S.fromBufferAttribute(s,A),M.copy(S);let b=a[A];x.copy(b),x.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(M,b);let T=y.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,T)}for(let A=0,b=w.length;A<b;++A){let _=w[A],T=_.start,R=_.count;for(let D=T,k=T+R;D<k;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new st(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Ve,rr=new Us,rl=new ui,mf=new P,ol=new P,al=new P,ll=new P,iu=new P,cl=new P,gf=new P,hl=new P,Ge=class extends Yn{constructor(e=new ht,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){cl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(iu.fromBufferAttribute(u,e),o?cl.addScaledVector(iu,h):cl.addScaledVector(iu.sub(t),h))}t.add(cl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),rr.copy(e.ray).recast(e.near),!(rl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(rl,mf)===null||rr.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),rr.copy(e.ray).applyMatrix4(pf),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,S=x;y<S;y+=3){let M=a.getX(y),E=a.getX(y+1),A=a.getX(y+2);s=ul(this,p,e,n,c,h,u,M,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let w=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=ul(this,o,e,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,S=x;y<S;y+=3){let M=y,E=y+1,A=y+2;s=ul(this,p,e,n,c,h,u,M,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let w=g,x=g+1,y=g+2;s=ul(this,o,e,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Q0(i,e,t,n,s,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;hl.copy(a),hl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hl);return c<t.near||c>t.far?null:{distance:c,point:hl.clone(),object:i}}function ul(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ol),i.getVertexPosition(l,al),i.getVertexPosition(c,ll);let h=Q0(i,e,t,n,ol,al,ll,gf);if(h){let u=new P;Li.getBarycoord(gf,ol,al,ll,u),s&&(h.uv=Li.getInterpolatedAttribute(s,a,l,c,u,new he)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Li.getNormal(ol,al,ll,f.normal),h.face=f,h.barycoord=u}return h}var Zn=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function m(v,g,p,w,x,y,S,M,E,A,b){let _=y/E,T=S/A,R=y/2,D=S/2,k=M/2,z=E+1,L=A+1,F=0,N=0,G=new P;for(let Z=0;Z<L;Z++){let H=Z*T-D;for(let O=0;O<z;O++){let q=O*_-R;G[v]=q*w,G[g]=H*x,G[p]=k,c.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[p]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(O/E),u.push(1-Z/A),F+=1}}for(let Z=0;Z<A;Z++)for(let H=0;H<E;H++){let O=f+H+z*Z,q=f+H+z*(Z+1),ue=f+(H+1)+z*(Z+1),Me=f+(H+1)+z*Z;l.push(O,q,Me),l.push(q,ue,Me),N+=6}a.addGroup(d,N,b),d+=N,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function e2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var yp={clone:Sr,merge:wn},t2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t2,this.fragmentShader=n2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=e2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Qo=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new P,vf=new he,xf=new he,Ct=class extends Qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,vf,xf),t.subVectors(xf,vf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,Jr=1,Pl=class extends Yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Kr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Kr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new Ct(Kr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Kr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ea=class extends bn{constructor(e=[],t=Mr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Il=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:cs});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===sn&&(t.minFilter=en),new Pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ci=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i2={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var os=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mt,this.environmentIntensity=1,this.environmentRotation=new Mt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new P,Fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ns=class extends bn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=kn,h=kn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Ve,yf=new Ve,dl=[],_f=new dn,s2=new Ve,Oo=new Ge,Vo=new ui,dr=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),_f.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Vo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),yf.multiplyMatrices(n,$r),Oo.matrixWorld=yf,Oo.raycast(e,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,t.push(l)}dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,uc,Ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},su=new P,r2=new P,o2=new rt,In=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=su.subVectors(n,t).cross(r2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(su),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||o2.getNormalMatrix(e),s=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new ui,a2=new he(.5,.5),fl=new P,as=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],w=r[12],x=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-m,S-w).normalize(),s[1].setComponents(c+o,d+h,p+m,S+w).normalize(),s[2].setComponents(c+a,d+u,p+v,S+x).normalize(),s[3].setComponents(c-a,d-u,p-v,S-x).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,S-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,S-y).normalize(),t===Ai)s[5].setComponents(c+l,d+f,p+g,S+y).normalize();else if(t===jo)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=a2.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Dl=class extends ks{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bf=new Ve,fu=new Us,pl=new ui,ml=new P,fr=class extends Yn{constructor(e=new ht,t=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;bf.copy(s).invert(),fu.copy(e.ray).applyMatrix4(bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);ml.fromBufferAttribute(u,g),Mf(ml,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)ml.fromBufferAttribute(u,m),Mf(ml,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mf(i,e,t,n,s,r,o){let a=fu.distanceSqToPoint(i);if(a<t){let l=new P;fu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fn=class extends bn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ls=class extends bn{constructor(e,t,n=di,s,r,o,a=kn,l=kn,c,h=io,u=1){if(h!==io&&h!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ta=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var na=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;w(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function w(){let y=new P,S=new P,M=0,E=(t-e)/n;for(let A=0;A<=r;A++){let b=[],_=A/r,T=_*(t-e)+e;for(let R=0;R<=s;R++){let D=R/s,k=D*l+a,z=Math.sin(k),L=Math.cos(k);S.x=T*z,S.y=-_*n+g,S.z=T*L,u.push(S.x,S.y,S.z),y.set(z,E,L).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-_),b.push(m++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let _=v[b][A],T=v[b+1][A],R=v[b+1][A+1],D=v[b][A+1];(e>0||b!==0)&&(h.push(_,T,D),M+=3),(t>0||b!==r-1)&&(h.push(T,R,D),M+=3)}c.addGroup(p,M,0),p+=M}function x(y){let S=m,M=new he,E=new P,A=0,b=y===!0?e:t,_=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let T=m;for(let R=0;R<=s;R++){let k=R/s*l+a,z=Math.cos(k),L=Math.sin(k);E.x=b*L,E.y=g*_,E.z=b*z,u.push(E.x,E.y,E.z),f.push(0,_,0),M.x=z*.5+.5,M.y=L*.5*_+.5,d.push(M.x,M.y),m++}for(let R=0;R<s;R++){let D=S+R,k=T+R;y===!0?h.push(k,k+1,D):h.push(k+1,k,D),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ll=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let x=new P,y=new P,S=new P;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],y),d(t[M+2],S),l(x,y,S,w)}function l(w,x,y,S){let M=S+1,E=[];for(let A=0;A<=M;A++){E[A]=[];let b=w.clone().lerp(y,A/M),_=x.clone().lerp(y,A/M),T=M-A;for(let R=0;R<=T;R++)R===0&&A===M?E[A][R]=b:E[A][R]=b.clone().lerp(_,R/T)}for(let A=0;A<M;A++)for(let b=0;b<2*(M-A)-1;b++){let _=Math.floor(b/2);b%2===0?(f(E[A][_+1]),f(E[A+1][_]),f(E[A][_])):(f(E[A][_+1]),f(E[A+1][_+1]),f(E[A+1][_]))}}function c(w){let x=new P;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(w),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let w=new P;for(let x=0;x<r.length;x+=3){w.x=r[x+0],w.y=r[x+1],w.z=r[x+2];let y=g(w)/2/Math.PI+.5,S=p(w)/Math.PI+.5;o.push(y,1-S)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){let x=o[w+0],y=o[w+2],S=o[w+4],M=Math.max(x,y,S),E=Math.min(x,y,S);M>.9&&E<.1&&(x<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),S<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,x){let y=w*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function m(){let w=new P,x=new P,y=new P,S=new P,M=new he,E=new he,A=new he;for(let b=0,_=0;b<r.length;b+=9,_+=6){w.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),M.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),S.copy(w).add(x).add(y).divideScalar(3);let T=g(S);v(M,_+0,w,T),v(E,_+2,x,T),v(A,_+4,y,T)}}function v(w,x,y,S){S<0&&w.x===1&&(o[x]=w.x-1),y.x===0&&y.z===0&&(o[x]=S/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Ve;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var gl=new P,ru=new ku,ou=new ku,au=new ku,Kn=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(gl.subVectors(s[0],s[1]).add(s[0]),c=gl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ru.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),ou.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),au.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ou.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),au.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ru.calc(l),ou.calc(l),au.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function l2(i,e){let t=1-i;return t*t*e}function c2(i,e){return 2*(1-i)*i*e}function h2(i,e){return i*i*e}function Xo(i,e,t,n){return l2(i,e)+c2(i,t)+h2(i,n)}function u2(i,e){let t=1-i;return t*t*t*e}function d2(i,e){let t=1-i;return 3*t*t*i*e}function f2(i,e){return 3*(1-i)*i*i*e}function p2(i,e){return i*i*i*e}function qo(i,e,t,n,s){return u2(i,e)+d2(i,t)+f2(i,n)+p2(i,s)}var ia=class extends jn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends jn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y),qo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends jn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends jn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends jn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends jn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y),Xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(wf(a,l.x,c.x,h.x,u.x),wf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Kn,CubicBezierCurve:ia,CubicBezierCurve3:kl,EllipseCurve:fo,LineCurve:sa,LineCurve3:Fl,QuadraticBezierCurve:ra,QuadraticBezierCurve3:oa,SplineCurve:aa}),zl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Nl[s.type]().fromJSON(s))}return this}},la=class extends zl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ra(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ia(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new fo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ni=class extends la{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new la().fromJSON(s))}return this}};function m2(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_p(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_2(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ca(r,o,t,a,l,c,0),o}function _p(i,e,t,n,s){let r;if(s===I2(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Sf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Sf(o/n|0,i[o],i[o+1],r);return r&&po(r,r.next)&&(ua(r),r=r.next),r}function pr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(po(t,t.next)||Vt(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ca(i,e,t,n,s,r,o){if(!i)return;!o&&r&&T2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?v2(i,n,s,r):g2(i)){e.push(l.i,i.i,c.i),ua(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=x2(pr(i),e),ca(i,e,t,n,s,r,2)):o===2&&y2(i,e,t,n,s,r):ca(pr(i),e,t,n,s,r,1);break}}}function g2(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Go(s,a,r,l,o,c,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v2(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Vt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),p=pu(d,m,e,t,n),w=pu(v,g,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=w;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Go(a,h,l,u,c,f,x.x,x.y)&&Vt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Go(a,h,l,u,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Go(a,h,l,u,c,f,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Go(a,h,l,u,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function x2(i,e){let t=i;do{let n=t.prev,s=t.next.next;!po(n,s)&&Mp(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),ua(t),ua(t.next),t=i=s),t=t.next}while(t!==i);return pr(t)}function y2(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C2(o,a)){let l=wp(o,a);o=pr(o,o.next),l=pr(l,l.next),ca(o,e,t,n,s,r,0),ca(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _2(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=_p(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(E2(c))}s.sort(b2);for(let r=0;r<s.length;r++)t=M2(s[r],t);return t}function b2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function M2(i,e){let t=w2(i,e);if(!t)return e;let n=wp(t,i);return pr(n,n.next),pr(t,t.next)}function w2(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(po(i,t))return t;do{if(po(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&S2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function S2(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function T2(i,e,t,n){let s=i;do s.z===0&&(s.z=pu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,A2(s)}function A2(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function pu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function E2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function bp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Go(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&bp(i,e,t,n,s,r,o,a)}function C2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!R2(i,e)&&(ha(i,e)&&ha(e,i)&&P2(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||po(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function po(i,e){return i.x===e.x&&i.y===e.y}function Mp(i,e,t,n){let s=xl(Vt(i,e,t)),r=xl(Vt(i,e,n)),o=xl(Vt(t,n,i)),a=xl(Vt(t,n,e));return!!(s!==r&&o!==a||s===0&&vl(i,t,e)||r===0&&vl(i,n,e)||o===0&&vl(t,i,n)||a===0&&vl(t,e,n))}function vl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xl(i){return i>0?1:i<0?-1:0}function R2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function P2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wp(i,e){let t=mu(i.i,i.x,i.y),n=mu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sf(i,e,t,n){let s=mu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I2(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gu=class{static triangulate(e,t,n=2){return m2(e,t,n)}},hi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tf(e),Af(n,e);let o=e.length;t.forEach(Tf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Af(n,t[l]);let a=gu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Af(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var mr=class i extends ht{constructor(e=new Ni([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:D2,x,y=!1,S,M,E,A;p&&(x=p.getSpacedPoints(h),y=!0,f=!1,S=p.computeFrenetFrames(h,!1),M=new P,E=new P,A=new P),f||(g=0,d=0,m=0,v=0);let b=a.extractPoints(c),_=b.shape,T=b.holes;if(!hi.isClockWise(_)){_=_.reverse();for(let $=0,Q=T.length;$<Q;$++){let ne=T[$];hi.isClockWise(ne)&&(T[$]=ne.reverse())}}function D($){let ne=10000000000000001e-36,ae=$[0];for(let ve=1;ve<=$.length;ve++){let de=ve%$.length,xe=$[de],qe=xe.x-ae.x,je=xe.y-ae.y,U=qe*qe+je*je,C=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ae.x),Math.abs(ae.y)),W=ne*C*C;if(U<=W){$.splice(de,1),ve--;continue}ae=xe}}D(_),T.forEach(D);let k=T.length,z=_;for(let $=0;$<k;$++){let Q=T[$];_=_.concat(Q)}function L($,Q,ne){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(Q,ne)}let F=_.length;function N($,Q,ne){let ae,ve,de,xe=$.x-Q.x,qe=$.y-Q.y,je=ne.x-$.x,U=ne.y-$.y,C=xe*xe+qe*qe,W=xe*U-qe*je;if(Math.abs(W)>Number.EPSILON){let ie=Math.sqrt(C),me=Math.sqrt(je*je+U*U),ce=Q.x-qe/ie,Be=Q.y+xe/ie,we=ne.x-U/me,ze=ne.y+je/me,Oe=((we-ce)*U-(ze-Be)*je)/(xe*U-qe*je);ae=ce+xe*Oe-$.x,ve=Be+qe*Oe-$.y;let _e=ae*ae+ve*ve;if(_e<=2)return new he(ae,ve);de=Math.sqrt(_e/2)}else{let ie=!1;xe>Number.EPSILON?je>Number.EPSILON&&(ie=!0):xe<-Number.EPSILON?je<-Number.EPSILON&&(ie=!0):Math.sign(qe)===Math.sign(U)&&(ie=!0),ie?(ae=-qe,ve=xe,de=Math.sqrt(C)):(ae=xe,ve=qe,de=Math.sqrt(C/2))}return new he(ae/de,ve/de)}let G=[];for(let $=0,Q=z.length,ne=Q-1,ae=$+1;$<Q;$++,ne++,ae++)ne===Q&&(ne=0),ae===Q&&(ae=0),G[$]=N(z[$],z[ne],z[ae]);let Z=[],H,O=G.concat();for(let $=0,Q=k;$<Q;$++){let ne=T[$];H=[];for(let ae=0,ve=ne.length,de=ve-1,xe=ae+1;ae<ve;ae++,de++,xe++)de===ve&&(de=0),xe===ve&&(xe=0),H[ae]=N(ne[ae],ne[de],ne[xe]);Z.push(H),O=O.concat(H)}let q;if(g===0)q=hi.triangulateShape(z,T);else{let $=[],Q=[];for(let ne=0;ne<g;ne++){let ae=ne/g,ve=d*Math.cos(ae*Math.PI/2),de=m*Math.sin(ae*Math.PI/2)+v;for(let xe=0,qe=z.length;xe<qe;xe++){let je=L(z[xe],G[xe],de);Ce(je.x,je.y,-ve),ae===0&&$.push(je)}for(let xe=0,qe=k;xe<qe;xe++){let je=T[xe];H=Z[xe];let U=[];for(let C=0,W=je.length;C<W;C++){let ie=L(je[C],H[C],de);Ce(ie.x,ie.y,-ve),ae===0&&U.push(ie)}ae===0&&Q.push(U)}}q=hi.triangulateShape($,Q)}let ue=q.length,Me=m+v;for(let $=0;$<F;$++){let Q=f?L(_[$],O[$],Me):_[$];y?(E.copy(S.normals[0]).multiplyScalar(Q.x),M.copy(S.binormals[0]).multiplyScalar(Q.y),A.copy(x[0]).add(E).add(M),Ce(A.x,A.y,A.z)):Ce(Q.x,Q.y,0)}for(let $=1;$<=h;$++)for(let Q=0;Q<F;Q++){let ne=f?L(_[Q],O[Q],Me):_[Q];y?(E.copy(S.normals[$]).multiplyScalar(ne.x),M.copy(S.binormals[$]).multiplyScalar(ne.y),A.copy(x[$]).add(E).add(M),Ce(A.x,A.y,A.z)):Ce(ne.x,ne.y,u/h*$)}for(let $=g-1;$>=0;$--){let Q=$/g,ne=d*Math.cos(Q*Math.PI/2),ae=m*Math.sin(Q*Math.PI/2)+v;for(let ve=0,de=z.length;ve<de;ve++){let xe=L(z[ve],G[ve],ae);Ce(xe.x,xe.y,u+ne)}for(let ve=0,de=T.length;ve<de;ve++){let xe=T[ve];H=Z[ve];for(let qe=0,je=xe.length;qe<je;qe++){let U=L(xe[qe],H[qe],ae);y?Ce(U.x,U.y+x[h-1].y,x[h-1].x+ne):Ce(U.x,U.y,u+ne)}}}K(),le();function K(){let $=s.length/3;if(f){let Q=0,ne=F*Q;for(let ae=0;ae<ue;ae++){let ve=q[ae];Pe(ve[2]+ne,ve[1]+ne,ve[0]+ne)}Q=h+g*2,ne=F*Q;for(let ae=0;ae<ue;ae++){let ve=q[ae];Pe(ve[0]+ne,ve[1]+ne,ve[2]+ne)}}else{for(let Q=0;Q<ue;Q++){let ne=q[Q];Pe(ne[2],ne[1],ne[0])}for(let Q=0;Q<ue;Q++){let ne=q[Q];Pe(ne[0]+F*h,ne[1]+F*h,ne[2]+F*h)}}n.addGroup($,s.length/3-$,0)}function le(){let $=s.length/3,Q=0;oe(z,Q),Q+=z.length;for(let ne=0,ae=T.length;ne<ae;ne++){let ve=T[ne];oe(ve,Q),Q+=ve.length}n.addGroup($,s.length/3-$,1)}function oe($,Q){let ne=$.length;for(;--ne>=0;){let ae=ne,ve=ne-1;ve<0&&(ve=$.length-1);for(let de=0,xe=h+g*2;de<xe;de++){let qe=F*de,je=F*(de+1),U=Q+ae+qe,C=Q+ve+qe,W=Q+ve+je,ie=Q+ae+je;$e(U,C,W,ie)}}}function Ce($,Q,ne){l.push($),l.push(Q),l.push(ne)}function Pe($,Q,ne){Ze($),Ze(Q),Ze(ne);let ae=s.length/3,ve=w.generateTopUV(n,s,ae-3,ae-2,ae-1);B(ve[0]),B(ve[1]),B(ve[2])}function $e($,Q,ne,ae){Ze($),Ze(Q),Ze(ae),Ze(Q),Ze(ne),Ze(ae);let ve=s.length/3,de=w.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);B(de[0]),B(de[1]),B(de[3]),B(de[1]),B(de[2]),B(de[3])}function Ze($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function B($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return L2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,e.options)}},D2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(f,1-m),new he(v,1-p)]:[new he(a,1-l),new he(h,1-u),new he(d,1-m),new he(g,1-p)]}};function L2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gr=class i extends Ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vr=class i extends ht{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new he,d=new P,m=new P,v=new P,g=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let w=0;w<=t;w++){let x=n+w*h*s,y=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=w/t,f.y=M/(e.length-1),a.push(f.x,f.y);let E=l[3*M+0]*y,A=l[3*M+1],b=l[3*M+0]*S;c.push(E,A,b)}}for(let w=0;w<t;w++)for(let x=0;x<e.length-1;x++){let y=x+w*e.length,S=y,M=y+e.length,E=y+e.length+1,A=y+1;r.push(S,M,A),r.push(E,A,M)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mt=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let w=p*f-o;for(let x=0;x<c;x++){let y=x*u-r;m.push(y,-w,0),v.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let x=w+c*p,y=w+c*(p+1),S=w+1+c*(p+1),M=w+1+c*p;d.push(x,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var da=class i extends ht{constructor(e=new Ni([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;hi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let w=m[g];hi.isClockWise(w)===!0&&(m[g]=w.reverse())}let v=hi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let w=m[g];d=d.concat(w)}for(let g=0,p=d.length;g<p;g++){let w=d[g];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let g=0,p=v.length;g<p;g++){let w=v[g],x=w[0]+u,y=w[1]+u,S=w[2]+u;n.push(x,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return U2(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function U2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var xr=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let w=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;u.x=-e*Math.cos(s+M*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+M*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(M+y,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let x=h[p][w+1],y=h[p][w],S=h[p+1][w],M=h[p+1][w+1];(p!==0||o>0)&&d.push(x,y,M),(p!==n-1||l<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yr=class i extends ht{constructor(e=new oa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new he,h=new P,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),w(),p()}function g(x){h=e.getPointAt(x/t,h);let y=o.normals[x],S=o.binormals[x];for(let M=0;M<=s;M++){let E=M/s*Math.PI*2,A=Math.sin(E),b=-Math.cos(E);l.x=b*y.x+A*S.x,l.y=b*y.y+A*S.y,l.z=b*y.z+A*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let S=(s+1)*(x-1)+(y-1),M=(s+1)*x+(y-1),E=(s+1)*x+y,A=(s+1)*(x-1)+y;m.push(S,M,A),m.push(M,E,A)}}function w(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Bl=class extends ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function k2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _r=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vl=class extends _r{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=e,a=2*t-n;break;case uu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:o=e,l=2*n-t;break;case uu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,w=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+w*o[c+S]+x*o[l+S]+y*o[u+S];return r}},Gl=class extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Hl=class extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yl(t,this.TimeBufferType),this.values=yl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yl(e.times,Array),values:yl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Al:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&k2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Al;var Bs=class extends Jn{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Yo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends _r{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Je.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Jn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Yo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="vector";var Ml={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Zl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sp=new Zl,mo=class{constructor(e){this.manager=e!==void 0?e:Sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=new WeakMap,jl=class extends mo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ml.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Qr.get(o);u===void 0&&(u=[],Qr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ro("img");function l(){h(),t&&t(this);let u=Qr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Qr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ml.remove(`image:${e}`);let f=Qr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ml.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var br=class extends mo{constructor(e){super(e)}load(e,t,n,s){let r=new bn,o=new jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Vs=class extends Qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Kl=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Fu="\\[\\]\\.:\\/",F2=new RegExp("["+Fu+"]","g"),Nu="[^"+Fu+"]",N2="[^"+Fu.replace("\\.","")+"]",z2=/((?:WC+[\/:])*)/.source.replace("WC",Nu),B2=/(WCOD+)?/.source.replace("WCOD",N2),O2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),V2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),G2=new RegExp("^"+z2+B2+O2+V2+"$"),H2=["material","materials","bones","map"],vu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F2,"")}static parseTrackName(e){let t=G2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);H2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=vu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I4=new Float32Array(1);var Ef=new Ve,Mn=class{constructor(e,t,n=0,s=1/0){this.ray=new Us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ef.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ef),this}intersectObject(e,t=!0,n=[]){return xu(e,this,n,t),n.sort(Cf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xu(e[s],this,n,t);return n.sort(Cf),n}};function Cf(i,e){return i.distance-e.distance}function xu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xu(r[o],e,t,!0)}}var go=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Rf=new he,pa=class{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rf).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pf=new P,_l=new P,eo=new P,to=new P,lu=new P,W2=new P,X2=new P,ma=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Pf.subVectors(e,this.start),_l.subVectors(this.end,this.start);let n=_l.dot(_l),r=_l.dot(Pf)/n;return t&&(r=nt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=W2,n=X2){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;eo.subVectors(c,a),to.subVectors(h,l),lu.subVectors(a,l);let u=eo.dot(eo),f=to.dot(to),d=to.dot(lu);if(u<=s&&f<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(u<=s)r=0,o=d/f,o=nt(o,0,1);else{let m=eo.dot(lu);if(f<=s)o=0,r=nt(-m/u,0,1);else{let v=eo.dot(to),g=u*f-v*v;g!==0?r=nt((v*d-m*f)/g,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=nt(-m/u,0,1)):o>1&&(o=1,r=nt((v-m)/u,0,1))}}return t.copy(a).add(eo.multiplyScalar(r)),n.copy(l).add(to.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ga=class extends Fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function zu(i,e,t,n){let s=q2(n);switch(t){case Ru:return i*e;case uc:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case Mo:return i*e*2/s.components*s.byteLength;case fc:return i*e*2/s.components*s.byteLength;case Pu:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case pc:return i*e*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case mc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Nc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q2(i){switch(i){case Bi:case Tu:return{byteLength:1,components:1};case xo:case Au:case yo:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case di:case lc:case Ei:return{byteLength:4,components:1};case Eu:case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function J2(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q2=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Kg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Jg=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a3=`#if defined( USE_POINTS_UV )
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
#endif`,l3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f3=`#ifdef USE_MORPHTARGETS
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
#endif`,p3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_3=`#ifdef USE_NORMALMAP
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
#endif`,b3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,E3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,U3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,k3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,N3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z3=`#ifdef USE_SKINNING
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
#endif`,B3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O3=`#ifdef USE_SKINNING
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
#endif`,V3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X3=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q3=`#ifdef USE_TRANSMISSION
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$3=`uniform sampler2D t2D;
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,xv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,bv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,wv=`#define TOON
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
}`,Sv=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:$2,alphahash_pars_fragment:Q2,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:vg,color_pars_fragment:xg,color_pars_vertex:yg,color_vertex:_g,common:bg,cube_uv_reflection_fragment:Mg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Eg,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Dg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:kg,fog_pars_vertex:Fg,fog_fragment:Ng,fog_pars_fragment:zg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Og,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Hg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Jg,lights_fragment_maps:$g,lights_fragment_end:Qg,logdepthbuf_fragment:e3,logdepthbuf_pars_fragment:t3,logdepthbuf_pars_vertex:n3,logdepthbuf_vertex:i3,map_fragment:s3,map_pars_fragment:r3,map_particle_fragment:o3,map_particle_pars_fragment:a3,metalnessmap_fragment:l3,metalnessmap_pars_fragment:c3,morphinstance_vertex:h3,morphcolor_vertex:u3,morphnormal_vertex:d3,morphtarget_pars_vertex:f3,morphtarget_vertex:p3,normal_fragment_begin:m3,normal_fragment_maps:g3,normal_pars_fragment:v3,normal_pars_vertex:x3,normal_vertex:y3,normalmap_pars_fragment:_3,clearcoat_normal_fragment_begin:b3,clearcoat_normal_fragment_maps:M3,clearcoat_pars_fragment:w3,iridescence_pars_fragment:S3,opaque_fragment:T3,packing:A3,premultiplied_alpha_fragment:E3,project_vertex:C3,dithering_fragment:R3,dithering_pars_fragment:P3,roughnessmap_fragment:I3,roughnessmap_pars_fragment:D3,shadowmap_pars_fragment:L3,shadowmap_pars_vertex:U3,shadowmap_vertex:k3,shadowmask_pars_fragment:F3,skinbase_vertex:N3,skinning_pars_vertex:z3,skinning_vertex:B3,skinnormal_vertex:O3,specularmap_fragment:V3,specularmap_pars_fragment:G3,tonemapping_fragment:H3,tonemapping_pars_fragment:W3,transmission_fragment:X3,transmission_pars_fragment:q3,uv_pars_fragment:Y3,uv_pars_vertex:Z3,uv_vertex:j3,worldpos_vertex:K3,background_vert:J3,background_frag:$3,backgroundCube_vert:Q3,backgroundCube_frag:ev,cube_vert:tv,cube_frag:nv,depth_vert:iv,depth_frag:sv,distanceRGBA_vert:rv,distanceRGBA_frag:ov,equirect_vert:av,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:dv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:vv,meshnormal_frag:xv,meshphong_vert:yv,meshphong_frag:_v,meshphysical_vert:bv,meshphysical_frag:Mv,meshtoon_vert:wv,meshtoon_frag:Sv,points_vert:Tv,points_frag:Av,shadow_vert:Ev,shadow_frag:Cv,sprite_vert:Rv,sprite_frag:Pv},De={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Oi={basic:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ot(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:wn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:wn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ot(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:wn([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:wn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:wn([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:wn([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:wn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:wn([De.lights,De.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Oi.physical={uniforms:wn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Hc={r:0,b:0,g:0},Tr=new Mt,Iv=new Ve;function Dv(i,e,t,n,s,r,o){let a=new ot(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,S=m(x);S===null?p(a,l):S&&S.isColor&&(p(S,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,y){let S=m(y);S&&(S.isCubeTexture||S.mapping===ya)?(h===void 0&&(h=new Ge(new Zn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Sr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Tr.copy(y.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(Tr)),h.material.toneMapped=dt.getTransfer(S.colorSpace)!==xt,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ge(new mt(2,2),new Ne({name:"BackgroundMaterial",uniforms:Sr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(S.colorSpace)!==xt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Hc,Uu(i)),n.buffers.color.setClear(Hc.r,Hc.g,Hc.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:g,dispose:w}}function Lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,T,R,D,k){let z=!1,L=u(D,R,T);r!==L&&(r=L,c(r.object)),z=d(_,D,R,k),z&&m(_,D,R,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(_,T,R,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,T,R){let D=R.wireframe===!0,k=n[_.id];k===void 0&&(k={},n[_.id]=k);let z=k[T.id];z===void 0&&(z={},k[T.id]=z);let L=z[D];return L===void 0&&(L=f(l()),z[D]=L),L}function f(_){let T=[],R=[],D=[];for(let k=0;k<t;k++)T[k]=0,R[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,T,R,D){let k=r.attributes,z=T.attributes,L=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let Z=k[N],H=z[N];if(H===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(H=_.instanceColor)),Z===void 0||Z.attribute!==H||H&&Z.data!==H.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function m(_,T,R,D){let k={},z=T.attributes,L=0,F=R.getAttributes();for(let N in F)if(F[N].location>=0){let Z=z[N];Z===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let H={};H.attribute=Z,Z&&Z.data&&(H.data=Z.data),k[N]=H,L++}r.attributes=k,r.attributesNum=L,r.index=D}function v(){let _=r.newAttributes;for(let T=0,R=_.length;T<R;T++)_[T]=0}function g(_){p(_,0)}function p(_,T){let R=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;R[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),k[_]!==T&&(i.vertexAttribDivisor(_,T),k[_]=T)}function w(){let _=r.newAttributes,T=r.enabledAttributes;for(let R=0,D=T.length;R<D;R++)T[R]!==_[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function x(_,T,R,D,k,z,L){L===!0?i.vertexAttribIPointer(_,T,R,k,z):i.vertexAttribPointer(_,T,R,D,k,z)}function y(_,T,R,D){v();let k=D.attributes,z=R.getAttributes(),L=T.defaultAttributeValues;for(let F in z){let N=z[F];if(N.location>=0){let G=k[F];if(G===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(G=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(G=_.instanceColor)),G!==void 0){let Z=G.normalized,H=G.itemSize,O=e.get(G);if(O===void 0)continue;let q=O.buffer,ue=O.type,Me=O.bytesPerElement,K=ue===i.INT||ue===i.UNSIGNED_INT||G.gpuType===lc;if(G.isInterleavedBufferAttribute){let le=G.data,oe=le.stride,Ce=G.offset;if(le.isInstancedInterleavedBuffer){for(let Pe=0;Pe<N.locationSize;Pe++)p(N.location+Pe,le.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<N.locationSize;Pe++)g(N.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Pe=0;Pe<N.locationSize;Pe++)x(N.location+Pe,H/N.locationSize,ue,Z,oe*Me,(Ce+H/N.locationSize*Pe)*Me,K)}else{if(G.isInstancedBufferAttribute){for(let le=0;le<N.locationSize;le++)p(N.location+le,G.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let le=0;le<N.locationSize;le++)g(N.location+le);i.bindBuffer(i.ARRAY_BUFFER,q);for(let le=0;le<N.locationSize;le++)x(N.location+le,H/N.locationSize,ue,Z,H*Me,H/N.locationSize*le*Me,K)}}else if(L!==void 0){let Z=L[F];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(N.location,Z);break;case 3:i.vertexAttrib3fv(N.location,Z);break;case 4:i.vertexAttrib4fv(N.location,Z);break;default:i.vertexAttrib1fv(N.location,Z)}}}}w()}function S(){A();for(let _ in n){let T=n[_];for(let R in T){let D=T[R];for(let k in D)h(D[k].object),delete D[k];delete T[R]}delete n[_]}}function M(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let R in T){let D=T[R];for(let k in D)h(D[k].object),delete D[k];delete T[R]}delete n[_.id]}function E(_){for(let T in n){let R=n[T];if(R[_.id]===void 0)continue;let D=R[_.id];for(let k in D)h(D[k].object),delete D[k];delete R[_.id]}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Uv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Bi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ei&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function Fv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new In,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,x=w*4,y=p.clippingState||null;l.value=y,y=h(m,f,x,d);for(let S=0;S!==x;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Nv(i){let e=new WeakMap;function t(o,a){return a===rc?o.mapping=Mr:a===oc&&(o.mapping=wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===rc||a===oc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Il(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var So=4,Tp=[.125,.215,.35,.446,.526,.582],Cr=20,Bu=new Vs,Ap=new ot,Ou=null,Vu=0,Gu=0,Hu=!1,Er=(1+Math.sqrt(5))/2,wo=1/Er,Ep=[new P(-Er,wo,0),new P(Er,wo,0),new P(-wo,0,Er),new P(wo,0,Er),new P(0,Er,-wo),new P(0,Er,wo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],zv=new P,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=zv}=r;Ou=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ou,Vu,Gu),this._renderer.xr.enabled=Hu,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ou=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:yo,format:fi,colorSpace:ur,depthBuffer:!1},s=Cp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bv(r)),this._blurMaterial=Ov(r,e,t)}return s}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Bu)}_sceneToCubeUV(e,t,n,s,r){let l=new Ct(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ap),u.toneMapping=hs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new rs({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new Ge(new Zn,v),p=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,p=!0):(v.color.copy(Ap),p=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let S=this._cubeSize;Wc(s,y*S,x>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Mr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ep[(s-r-1)%Ep.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cr-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Cr;g>Cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cr}`);let p=[],w=0;for(let E=0;E<Cr;++E){let A=E/v,b=Math.exp(-A*A/2);p.push(b),E===0?w+=b:E<g&&(w+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;let y=this._sizeLods[s],S=3*y*(s>x-So?s-x+So:0),M=4*(this._cubeSize-y);Wc(t,S,M,3*y,2*y),l.setRenderTarget(t),l.render(u,Bu)}};function Bv(i){let e=[],t=[],n=[],s=i,r=i-So+1+Tp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-So?l=Tp[o-i+So-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,w=new Float32Array(v*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,A=M>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];w.set(b,v*m*M),x.set(f,g*m*M);let _=[M,M,M,M,M,M];y.set(_,p*m*M)}let S=new ht;S.setAttribute("position",new st(w,v)),S.setAttribute("uv",new st(x,g)),S.setAttribute("faceIndex",new st(y,p)),e.push(S),s>So&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cp(i,e,t){let n=new At(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ov(i,e,t){let n=new Float32Array(Cr),s=new P(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Rp(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Pp(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Qu(){return`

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
	`}function Vv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===rc||l===oc,h=l===Mr||l===wr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new qc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new qc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Gv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let x=0,y=w.length;x<y;x+=3){let S=w[x+0],M=w[x+1],E=w[x+2];f.push(S,M,M,E,E,S)}}else if(m!==void 0){let w=m.array;v=m.version;for(let x=0,y=w.length/3-1;x<y;x+=3){let S=x+0,M=x+1,E=x+2;f.push(S,M,M,E,E,S)}}else return;let g=new(Lu(f)?$o:Jo)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Wv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*v[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qv(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*u),E=new Ko(M,y,S,u);E.type=Ei,E.needsUpdate=!0;let A=x*4;for(let _=0;_<u;_++){let T=g[_],R=p[_],D=w[_],k=y*S*4*_;for(let z=0;z<T.count;z++){let L=z*A;d===!0&&(s.fromBufferAttribute(T,z),M[k+L+0]=s.x,M[k+L+1]=s.y,M[k+L+2]=s.z,M[k+L+3]=0),m===!0&&(s.fromBufferAttribute(R,z),M[k+L+4]=s.x,M[k+L+5]=s.y,M[k+L+6]=s.z,M[k+L+7]=0),v===!0&&(s.fromBufferAttribute(D,z),M[k+L+8]=s.x,M[k+L+9]=s.y,M[k+L+10]=s.z,M[k+L+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new he(y,S)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var jp=new bn,Ip=new ls(1,1),Kp=new Ko,Jp=new lo,$p=new ea,Dp=[],Lp=[],Up=new Float32Array(16),kp=new Float32Array(9),Fp=new Float32Array(4);function Ao(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zc(i,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function $v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),on(t,n)}}function Qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;kp.set(n),i.uniformMatrix3fv(this.addr,!1,kp),on(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),on(t,n)}}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ip.compareFunction=Ta,r=Ip):r=jp,t.setTexture2D(e||r,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jp,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$p,s)}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kp,s)}function fx(i){switch(i){case 5126:return Zv;case 35664:return jv;case 35665:return Kv;case 35666:return Jv;case 35674:return $v;case 35675:return Qv;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}function px(i,e){i.uniform1fv(this.addr,e)}function mx(i,e){let t=Ao(e,this.size,2);i.uniform2fv(this.addr,t)}function gx(i,e){let t=Ao(e,this.size,3);i.uniform3fv(this.addr,t)}function vx(i,e){let t=Ao(e,this.size,4);i.uniform4fv(this.addr,t)}function xx(i,e){let t=Ao(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yx(i,e){let t=Ao(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _x(i,e){let t=Ao(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bx(i,e){i.uniform1iv(this.addr,e)}function Mx(i,e){i.uniform2iv(this.addr,e)}function wx(i,e){i.uniform3iv(this.addr,e)}function Sx(i,e){i.uniform4iv(this.addr,e)}function Tx(i,e){i.uniform1uiv(this.addr,e)}function Ax(i,e){i.uniform2uiv(this.addr,e)}function Ex(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Rx(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jp,r[o])}function Px(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jp,r[o])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$p,r[o])}function Dx(i,e,t){let n=this.cache,s=e.length,r=Zc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Kp,r[o])}function Lx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return vx;case 35674:return xx;case 35675:return yx;case 35676:return _x;case 5124:case 35670:return bx;case 35667:case 35671:return Mx;case 35668:case 35672:return wx;case 35669:case 35673:return Sx;case 5125:return Tx;case 36294:return Ax;case 36295:return Ex;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Dx}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fx(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function Np(i,e){i.seq.push(e),i.map[e.id]=e}function Ux(i,e,t){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Np(t,c===void 0?new Xu(a,i,e):new qu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Yu(a),Np(t,u)),t=u}}}var To=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ux(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kx=37297,Fx=0;function Nx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bp=new rt;function zx(i){dt._getMatrix(Bp,dt.workingColorSpace,i);let e=`mat3( ${Bp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Zo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nx(i.getShaderSource(e),a)}else return r}function Bx(i,e){let t=zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ox(i,e){let t;switch(e){case Jf:t="Linear";break;case $f:t="Reinhard";break;case Qf:t="Cineon";break;case ep:t="ACESFilmic";break;case np:t="AgX";break;case ip:t="Neutral";break;case tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xc=new P;function Vx(){dt.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Hx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Aa(i){return i!==""}function Vp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(Xx,Yx)}var qx=new Map;function Yx(i,e){let t=ct[e];if(t===void 0){let n=qx.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zu(t)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(Zx,jx)}function jx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Kx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Jx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mr:case wr:e="ENVMAP_TYPE_CUBE";break;case ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $x(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function Qx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wu:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Kf:e="ENVMAP_BLENDING_ADD";break}return e}function ey(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ty(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Kx(t),c=Jx(t),h=$x(t),u=Qx(t),f=ey(t),d=Gx(t),m=Hx(r),v=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Aa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(g=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?ct.tonemapping_pars_fragment:"",t.toneMapping!==hs?Ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),o=Zu(o),o=Vp(o,t),o=Gp(o,t),a=Zu(a),a=Vp(a,t),a=Gp(a,t),o=Hp(o),a=Hp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=w+g+o,y=w+p+a,S=zp(s,s.VERTEX_SHADER,x),M=zp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,M),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(M)||"",z=R.trim(),L=D.trim(),F=k.trim(),N=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,M);else{let Z=Op(s,S,"vertex"),H=Op(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+Z+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||F==="")&&(G=!1);G&&(T.diagnostics={runnable:N,programLog:z,vertexShader:{log:L,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(S),s.deleteShader(M),A=new To(s,v),b=Wx(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,kx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var ny=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}};function iy(i,e,t,n,s,r,o){let a=new co,l=new ju,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,_,T,R,D){let k=R.fog,z=D.geometry,L=b.isMeshStandardMaterial?R.environment:null,F=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),N=F&&F.mapping===ya?F.image.height:null,G=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,H=Z!==void 0?Z.length:0,O=0;z.morphAttributes.position!==void 0&&(O=1),z.morphAttributes.normal!==void 0&&(O=2),z.morphAttributes.color!==void 0&&(O=3);let q,ue,Me,K;if(G){let lt=Oi[G];q=lt.vertexShader,ue=lt.fragmentShader}else q=b.vertexShader,ue=b.fragmentShader,l.update(b),Me=l.getVertexShaderID(b),K=l.getFragmentShaderID(b);let le=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Ce=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,$e=!!b.map,Ze=!!b.matcap,B=!!F,$=!!b.aoMap,Q=!!b.lightMap,ne=!!b.bumpMap,ae=!!b.normalMap,ve=!!b.displacementMap,de=!!b.emissiveMap,xe=!!b.metalnessMap,qe=!!b.roughnessMap,je=b.anisotropy>0,U=b.clearcoat>0,C=b.dispersion>0,W=b.iridescence>0,ie=b.sheen>0,me=b.transmission>0,ce=je&&!!b.anisotropyMap,Be=U&&!!b.clearcoatMap,we=U&&!!b.clearcoatNormalMap,ze=U&&!!b.clearcoatRoughnessMap,Oe=W&&!!b.iridescenceMap,_e=W&&!!b.iridescenceThicknessMap,Le=ie&&!!b.sheenColorMap,ee=ie&&!!b.sheenRoughnessMap,Ee=!!b.specularMap,ye=!!b.specularColorMap,Ae=!!b.specularIntensityMap,V=me&&!!b.transmissionMap,pe=me&&!!b.thicknessMap,be=!!b.gradientMap,Re=!!b.alphaMap,ge=b.alphaTest>0,re=!!b.alphaHash,Ie=!!b.extensions,We=hs;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(We=i.toneMapping);let it={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:ue,defines:b.defines,customVertexShaderID:Me,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&D.instanceColor!==null,instancingMorph:Ce&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ur,alphaToCoverage:!!b.alphaToCoverage,map:$e,matcap:Ze,envMap:B,envMapMode:B&&F.mapping,envMapCubeUVHeight:N,aoMap:$,lightMap:Q,bumpMap:ne,normalMap:ae,displacementMap:f&&ve,emissiveMap:de,normalMapObjectSpace:ae&&b.normalMapType===lp,normalMapTangentSpace:ae&&b.normalMapType===ap,metalnessMap:xe,roughnessMap:qe,anisotropy:je,anisotropyMap:ce,clearcoat:U,clearcoatMap:Be,clearcoatNormalMap:we,clearcoatRoughnessMap:ze,dispersion:C,iridescence:W,iridescenceMap:Oe,iridescenceThicknessMap:_e,sheen:ie,sheenColorMap:Le,sheenRoughnessMap:ee,specularMap:Ee,specularColorMap:ye,specularIntensityMap:Ae,transmission:me,transmissionMap:V,thicknessMap:pe,gradientMap:be,opaque:b.transparent===!1&&b.blending===lr&&b.alphaToCoverage===!1,alphaMap:Re,alphaTest:ge,alphaHash:re,combine:b.combine,mapUv:$e&&v(b.map.channel),aoMapUv:$&&v(b.aoMap.channel),lightMapUv:Q&&v(b.lightMap.channel),bumpMapUv:ne&&v(b.bumpMap.channel),normalMapUv:ae&&v(b.normalMap.channel),displacementMapUv:ve&&v(b.displacementMap.channel),emissiveMapUv:de&&v(b.emissiveMap.channel),metalnessMapUv:xe&&v(b.metalnessMap.channel),roughnessMapUv:qe&&v(b.roughnessMap.channel),anisotropyMapUv:ce&&v(b.anisotropyMap.channel),clearcoatMapUv:Be&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:we&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(b.sheenRoughnessMap.channel),specularMapUv:Ee&&v(b.specularMap.channel),specularColorMapUv:ye&&v(b.specularColorMap.channel),specularIntensityMapUv:Ae&&v(b.specularIntensityMap.channel),transmissionMapUv:V&&v(b.transmissionMap.channel),thicknessMapUv:pe&&v(b.thicknessMap.channel),alphaMapUv:Re&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ae||je),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&($e||Re),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:O,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:$e&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gt,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)_.push(T),_.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(w(_,b),x(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function x(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=m[b.type],T;if(_){let R=Oi[_];T=yp.clone(R.uniforms)}else T=b.uniforms;return T}function S(b,_){let T;for(let R=0,D=h.length;R<D;R++){let k=h[R];if(k.cacheKey===_){T=k,++T.usedTimes;break}}return T===void 0&&(T=new ty(i,_,b,r),h.push(T)),T}function M(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:A}}function sy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ry(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||ry),n.length>1&&n.sort(f||Xp),s.length>1&&s.sort(f||Xp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function oy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qp,i.set(n,[o])):s>=r.length?(o=new qp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ot};break;case"SpotLight":t={position:new P,direction:new P,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function ly(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cy=0;function hy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uy(i){let e=new ay,t=ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ve,o=new Ve;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,w=0,x=0,y=0,S=0,M=0,E=0;c.sort(hy);for(let b=0,_=c.length;b<_;b++){let T=c[b],R=T.color,D=T.intensity,k=T.distance,z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*D,u+=R.g*D,f+=R.b*D;else if(T.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(T.sh.coefficients[L],D);E++}else if(T.isDirectionalLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,N=t.get(T);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=T.shadow.matrix,w++}n.directional[d]=L,d++}else if(T.isSpotLight){let L=e.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(R).multiplyScalar(D),L.distance=k,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,n.spot[v]=L;let F=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,F.updateMatrices(T),T.castShadow&&M++),n.spotLightMatrix[v]=F.matrix,T.castShadow){let N=t.get(T);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=z,y++}v++}else if(T.isRectAreaLight){let L=e.get(T);L.color.copy(R).multiplyScalar(D),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=L,g++}else if(T.isPointLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let F=T.shadow,N=t.get(T);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=T.shadow.matrix,x++}n.point[m]=L,m++}else if(T.isHemisphereLight){let L=e.get(T);L.skyColor.copy(T.color).multiplyScalar(D),L.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[p]=L,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,A.directionalLength=d,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=E,n.version=cy++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function Yp(i){let e=new uy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yp(i),e.set(s,[a])):r>=o.length?(a=new Yp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
}`;function my(i,e,t){let n=new as,s=new he,r=new he,o=new Rt,a=new Bl({depthPacking:op}),l=new Ol,c={},h=t.maxTextureSize,u={[qn]:mn,[mn]:qn,[Gt]:Gt},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:fy,fragmentShader:py}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ht;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(M,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(cs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=p!==zi&&this.type===zi,k=p===zi&&this.type!==zi;for(let z=0,L=M.length;z<L;z++){let F=M[z],N=F.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let G=N.getFrameExtents();if(s.multiply(G),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,N.mapSize.y=r.y)),N.map===null||D===!0||k===!0){let H=this.type!==zi?{minFilter:kn,magFilter:kn}:{};N.map!==null&&N.map.dispose(),N.map=new At(s.x,s.y,H),N.map.texture.name=F.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let Z=N.getViewportCount();for(let H=0;H<Z;H++){let O=N.getViewport(H);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),R.viewport(o),N.updateMatrices(F,H),n=N.getFrustum(),y(E,A,N.camera,F,this.type)}N.isPointLightShadow!==!0&&this.type===zi&&w(N,A),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,_,T)};function w(M,E){let A=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new At(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function x(M,E,A,b){let _=null,T=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)_=T;else if(_=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=_.uuid,D=E.uuid,k=c[R];k===void 0&&(k={},c[R]=k);let z=k[D];z===void 0&&(z=_.clone(),k[D]=z,E.addEventListener("dispose",S)),_=z}if(_.visible=E.visible,_.wireframe=E.wireframe,b===zi?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let R=i.properties.get(_);R.light=A}return _}function y(M,E,A,b,_){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===zi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let D=e.update(M),k=M.material;if(Array.isArray(k)){let z=D.groups;for(let L=0,F=z.length;L<F;L++){let N=z[L],G=k[N.materialIndex];if(G&&G.visible){let Z=x(M,G,b,_);M.onBeforeShadow(i,M,E,A,D,Z,N),i.renderBufferDirect(A,null,D,Z,M,N),M.onAfterShadow(i,M,E,A,D,Z,N)}}}else if(k.visible){let z=x(M,k,b,_);M.onBeforeShadow(i,M,E,A,D,z,null),i.renderBufferDirect(A,null,D,z,M,null),M.onAfterShadow(i,M,E,A,D,z,null)}}let R=M.children;for(let D=0,k=R.length;D<k;D++)y(R[D],E,A,b,_)}function S(M){M.target.removeEventListener("dispose",S);for(let A in c){let b=c[A],_=M.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var gy={[$l]:Ql,[ec]:ic,[tc]:sc,[cr]:nc,[Ql]:$l,[ic]:ec,[sc]:tc,[nc]:cr};function vy(i,e){function t(){let V=!1,pe=new Rt,be=null,Re=new Rt(0,0,0,0);return{setMask:function(ge){be!==ge&&!V&&(i.colorMask(ge,ge,ge,ge),be=ge)},setLocked:function(ge){V=ge},setClear:function(ge,re,Ie,We,it){it===!0&&(ge*=We,re*=We,Ie*=We),pe.set(ge,re,Ie,We),Re.equals(pe)===!1&&(i.clearColor(ge,re,Ie,We),Re.copy(pe))},reset:function(){V=!1,be=null,Re.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,be=null,Re=null,ge=null;return{setReversed:function(re){if(pe!==re){let Ie=e.get("EXT_clip_control");re?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),pe=re;let We=ge;ge=null,this.setClear(We)}},getReversed:function(){return pe},setTest:function(re){re?le(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(re){be!==re&&!V&&(i.depthMask(re),be=re)},setFunc:function(re){if(pe&&(re=gy[re]),Re!==re){switch(re){case $l:i.depthFunc(i.NEVER);break;case Ql:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case nc:i.depthFunc(i.GEQUAL);break;case ic:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=re}},setLocked:function(re){V=re},setClear:function(re){ge!==re&&(pe&&(re=1-re),i.clearDepth(re),ge=re)},reset:function(){V=!1,be=null,Re=null,ge=null,pe=!1}}}function s(){let V=!1,pe=null,be=null,Re=null,ge=null,re=null,Ie=null,We=null,it=null;return{setTest:function(lt){V||(lt?le(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!V&&(i.stencilMask(lt),pe=lt)},setFunc:function(lt,zt,Wt){(be!==lt||Re!==zt||ge!==Wt)&&(i.stencilFunc(lt,zt,Wt),be=lt,Re=zt,ge=Wt)},setOp:function(lt,zt,Wt){(re!==lt||Ie!==zt||We!==Wt)&&(i.stencilOp(lt,zt,Wt),re=lt,Ie=zt,We=Wt)},setLocked:function(lt){V=lt},setClear:function(lt){it!==lt&&(i.clearStencil(lt),it=lt)},reset:function(){V=!1,pe=null,be=null,Re=null,ge=null,re=null,Ie=null,We=null,it=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,x=null,y=null,S=null,M=null,E=new ot(0,0,0),A=0,b=!1,_=null,T=null,R=null,D=null,k=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=F>=1):N.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=F>=2);let G=null,Z={},H=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),q=new Rt().fromArray(H),ue=new Rt().fromArray(O);function Me(V,pe,be,Re){let ge=new Uint8Array(4),re=i.createTexture();i.bindTexture(V,re),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<be;Ie++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(pe+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return re}let K={};K[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(cr),ne(!1),ae(yu),le(i.CULL_FACE),$(cs);function le(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ce(V,pe){return u[V]!==pe?(i.bindFramebuffer(V,pe),u[V]=pe,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Pe(V,pe){let be=d,Re=!1;if(V){be=f.get(pe),be===void 0&&(be=[],f.set(pe,be));let ge=V.textures;if(be.length!==ge.length||be[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ie=ge.length;re<Ie;re++)be[re]=i.COLOR_ATTACHMENT0+re;be.length=ge.length,Re=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Re=!0);Re&&i.drawBuffers(be)}function $e(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let Ze={[ki]:i.FUNC_ADD,[Uf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};Ze[Ff]=i.MIN,Ze[Nf]=i.MAX;let B={[zf]:i.ZERO,[vo]:i.ONE,[Bf]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[Wf]:i.SRC_ALPHA_SATURATE,[Jl]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Of]:i.ONE_MINUS_SRC_COLOR,[Sl]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[Xf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Yf]:i.CONSTANT_ALPHA,[Zf]:i.ONE_MINUS_CONSTANT_ALPHA};function $(V,pe,be,Re,ge,re,Ie,We,it,lt){if(V===cs){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),V!==xa){if(V!==g||lt!==b){if((p!==ki||y!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,y=ki),lt)switch(V){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,x=null,S=null,M=null,E.set(0,0,0),A=0,g=V,b=lt}return}ge=ge||pe,re=re||be,Ie=Ie||Re,(pe!==p||ge!==y)&&(i.blendEquationSeparate(Ze[pe],Ze[ge]),p=pe,y=ge),(be!==w||Re!==x||re!==S||Ie!==M)&&(i.blendFuncSeparate(B[be],B[Re],B[re],B[Ie]),w=be,x=Re,S=re,M=Ie),(We.equals(E)===!1||it!==A)&&(i.blendColor(We.r,We.g,We.b,it),E.copy(We),A=it),g=V,b=!1}function Q(V,pe){V.side===Gt?oe(i.CULL_FACE):le(i.CULL_FACE);let be=V.side===mn;pe&&(be=!be),ne(be),V.blending===lr&&V.transparent===!1?$(cs):$(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Re=V.stencilWrite;a.setTest(Re),Re&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),de(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function ae(V){V!==If?(le(i.CULL_FACE),V!==T&&(V===yu?i.cullFace(i.BACK):V===Df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),T=V}function ve(V){V!==R&&(L&&i.lineWidth(V),R=V)}function de(V,pe,be){V?(le(i.POLYGON_OFFSET_FILL),(D!==pe||k!==be)&&(i.polygonOffset(pe,be),D=pe,k=be)):oe(i.POLYGON_OFFSET_FILL)}function xe(V){V?le(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function qe(V){V===void 0&&(V=i.TEXTURE0+z-1),G!==V&&(i.activeTexture(V),G=V)}function je(V,pe,be){be===void 0&&(G===null?be=i.TEXTURE0+z-1:be=G);let Re=Z[be];Re===void 0&&(Re={type:void 0,texture:void 0},Z[be]=Re),(Re.type!==V||Re.texture!==pe)&&(G!==be&&(i.activeTexture(be),G=be),i.bindTexture(V,pe||K[V]),Re.type=V,Re.texture=pe)}function U(){let V=Z[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(V){q.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function ee(V){ue.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ue.copy(V))}function Ee(V,pe){let be=c.get(pe);be===void 0&&(be=new WeakMap,c.set(pe,be));let Re=be.get(V);Re===void 0&&(Re=i.getUniformBlockIndex(pe,V.name),be.set(V,Re))}function ye(V,pe){let Re=c.get(pe).get(V);l.get(pe)!==Re&&(i.uniformBlockBinding(pe,Re,V.__bindingPointIndex),l.set(pe,Re))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,Z={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,x=null,y=null,S=null,M=null,E=new ot(0,0,0),A=0,b=!1,_=null,T=null,R=null,D=null,k=null,q.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:oe,bindFramebuffer:Ce,drawBuffers:Pe,useProgram:$e,setBlending:$,setMaterial:Q,setFlipSided:ne,setCullFace:ae,setLineWidth:ve,setPolygonOffset:de,setScissorTest:xe,activeTexture:qe,bindTexture:je,unbindTexture:U,compressedTexImage2D:C,compressedTexImage3D:W,texImage2D:Oe,texImage3D:_e,updateUBOMapping:Ee,uniformBlockBinding:ye,texStorage2D:we,texStorage3D:ze,texSubImage2D:ie,texSubImage3D:me,compressedTexSubImage2D:ce,compressedTexSubImage3D:Be,scissor:Le,viewport:ee,reset:Ae}}function xy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return d?new OffscreenCanvas(U,C):ro("canvas")}function v(U,C,W){let ie=1,me=je(U);if((me.width>W||me.height>W)&&(ie=W/Math.max(me.width,me.height)),ie<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ce=Math.floor(ie*me.width),Be=Math.floor(ie*me.height);u===void 0&&(u=m(ce,Be));let we=C?m(ce,Be):u;return we.width=ce,we.height=Be,we.getContext("2d").drawImage(U,0,0,ce,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ce+"x"+Be+")."),we}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(U,C,W,ie,me=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ce=C;if(C===i.RED&&(W===i.FLOAT&&(ce=i.R32F),W===i.HALF_FLOAT&&(ce=i.R16F),W===i.UNSIGNED_BYTE&&(ce=i.R8)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ce=i.R8UI),W===i.UNSIGNED_SHORT&&(ce=i.R16UI),W===i.UNSIGNED_INT&&(ce=i.R32UI),W===i.BYTE&&(ce=i.R8I),W===i.SHORT&&(ce=i.R16I),W===i.INT&&(ce=i.R32I)),C===i.RG&&(W===i.FLOAT&&(ce=i.RG32F),W===i.HALF_FLOAT&&(ce=i.RG16F),W===i.UNSIGNED_BYTE&&(ce=i.RG8)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ce=i.RG8UI),W===i.UNSIGNED_SHORT&&(ce=i.RG16UI),W===i.UNSIGNED_INT&&(ce=i.RG32UI),W===i.BYTE&&(ce=i.RG8I),W===i.SHORT&&(ce=i.RG16I),W===i.INT&&(ce=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),W===i.UNSIGNED_INT&&(ce=i.RGB32UI),W===i.BYTE&&(ce=i.RGB8I),W===i.SHORT&&(ce=i.RGB16I),W===i.INT&&(ce=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),W===i.UNSIGNED_INT&&(ce=i.RGBA32UI),W===i.BYTE&&(ce=i.RGBA8I),W===i.SHORT&&(ce=i.RGBA16I),W===i.INT&&(ce=i.RGBA32I)),C===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),C===i.RGBA){let Be=me?Zo:dt.getTransfer(ie);W===i.FLOAT&&(ce=i.RGBA32F),W===i.HALF_FLOAT&&(ce=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ce=Be===xt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(U,C){let W;return U?C===null||C===di||C===_o?W=i.DEPTH24_STENCIL8:C===Ei?W=i.DEPTH32F_STENCIL8:C===xo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===di||C===_o?W=i.DEPTH_COMPONENT24:C===Ei?W=i.DEPTH_COMPONENT32F:C===xo&&(W=i.DEPTH_COMPONENT16),W}function S(U,C){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==kn&&U.minFilter!==en?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function M(U){let C=U.target;C.removeEventListener("dispose",M),A(C),C.isVideoTexture&&h.delete(C)}function E(U){let C=U.target;C.removeEventListener("dispose",E),_(C)}function A(U){let C=n.get(U);if(C.__webglInit===void 0)return;let W=U.source,ie=f.get(W);if(ie){let me=ie[C.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(U),Object.keys(ie).length===0&&f.delete(W)}n.remove(U)}function b(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let W=U.source,ie=f.get(W);delete ie[C.__cacheKey],o.memory.textures--}function _(U){let C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(C.__webglFramebuffer[ie]))for(let me=0;me<C.__webglFramebuffer[ie].length;me++)i.deleteFramebuffer(C.__webglFramebuffer[ie][me]);else i.deleteFramebuffer(C.__webglFramebuffer[ie]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let ie=0;ie<C.__webglFramebuffer.length;ie++)i.deleteFramebuffer(C.__webglFramebuffer[ie]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ie=0;ie<C.__webglColorRenderbuffer.length;ie++)C.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ie]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=U.textures;for(let ie=0,me=W.length;ie<me;ie++){let ce=n.get(W[ie]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(W[ie])}n.remove(U)}let T=0;function R(){T=0}function D(){let U=T;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),T+=1,U}function k(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function z(U,C){let W=n.get(U);if(U.isVideoTexture&&xe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let ie=U.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,U,C);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function L(U,C){let W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){K(W,U,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function F(U,C){let W=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){K(W,U,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function N(U,C){let W=n.get(U);if(U.version>0&&W.__version!==U.version){le(W,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}let G={[hr]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},Z={[kn]:i.NEAREST,[sp]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[sn]:i.LINEAR_MIPMAP_LINEAR},H={[cp]:i.NEVER,[mp]:i.ALWAYS,[hp]:i.LESS,[Ta]:i.LEQUAL,[up]:i.EQUAL,[pp]:i.GEQUAL,[dp]:i.GREATER,[fp]:i.NOTEQUAL};function O(U,C){if(C.type===Ei&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===en||C.magFilter===ac||C.magFilter===_a||C.magFilter===sn||C.minFilter===en||C.minFilter===ac||C.minFilter===_a||C.minFilter===sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Z[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Z[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,H[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===kn||C.minFilter!==_a&&C.minFilter!==sn||C.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function q(U,C){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",M));let ie=C.source,me=f.get(ie);me===void 0&&(me={},f.set(ie,me));let ce=k(C);if(ce!==U.__cacheKey){me[ce]===void 0&&(me[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),me[ce].usedTimes++;let Be=me[U.__cacheKey];Be!==void 0&&(me[U.__cacheKey].usedTimes--,Be.usedTimes===0&&b(C)),U.__cacheKey=ce,U.__webglTexture=me[ce].texture}return W}function ue(U,C,W){return Math.floor(Math.floor(U/W)/C)}function Me(U,C,W,ie){let ce=U.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,W,ie,C.data);else{ce.sort((_e,Le)=>_e.start-Le.start);let Be=0;for(let _e=1;_e<ce.length;_e++){let Le=ce[Be],ee=ce[_e],Ee=Le.start+Le.count,ye=ue(ee.start,C.width,4),Ae=ue(Le.start,C.width,4);ee.start<=Ee+1&&ye===Ae&&ue(ee.start+ee.count-1,C.width,4)===ye?Le.count=Math.max(Le.count,ee.start+ee.count-Le.start):(++Be,ce[Be]=ee)}ce.length=Be+1;let we=i.getParameter(i.UNPACK_ROW_LENGTH),ze=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let _e=0,Le=ce.length;_e<Le;_e++){let ee=ce[_e],Ee=Math.floor(ee.start/4),ye=Math.ceil(ee.count/4),Ae=Ee%C.width,V=Math.floor(Ee/C.width),pe=ye,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ae,V,pe,be,W,ie,C.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,we),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function K(U,C,W){let ie=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ie=i.TEXTURE_3D);let me=q(U,C),ce=C.source;t.bindTexture(ie,U.__webglTexture,i.TEXTURE0+W);let Be=n.get(ce);if(ce.version!==Be.__version||me===!0){t.activeTexture(i.TEXTURE0+W);let we=dt.getPrimaries(dt.workingColorSpace),ze=C.colorSpace===us?null:dt.getPrimaries(C.colorSpace),Oe=C.colorSpace===us||we===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let _e=v(C.image,!1,s.maxTextureSize);_e=qe(C,_e);let Le=r.convert(C.format,C.colorSpace),ee=r.convert(C.type),Ee=x(C.internalFormat,Le,ee,C.colorSpace,C.isVideoTexture);O(ie,C);let ye,Ae=C.mipmaps,V=C.isVideoTexture!==!0,pe=Be.__version===void 0||me===!0,be=ce.dataReady,Re=S(C,_e);if(C.isDepthTexture)Ee=y(C.format===bo,C.type),pe&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ee,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Ee,_e.width,_e.height,0,Le,ee,null));else if(C.isDataTexture)if(Ae.length>0){V&&pe&&t.texStorage2D(i.TEXTURE_2D,Re,Ee,Ae[0].width,Ae[0].height);for(let ge=0,re=Ae.length;ge<re;ge++)ye=Ae[ge],V?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ye.width,ye.height,Le,ee,ye.data):t.texImage2D(i.TEXTURE_2D,ge,Ee,ye.width,ye.height,0,Le,ee,ye.data);C.generateMipmaps=!1}else V?(pe&&t.texStorage2D(i.TEXTURE_2D,Re,Ee,_e.width,_e.height),be&&Me(C,_e,Le,ee)):t.texImage2D(i.TEXTURE_2D,0,Ee,_e.width,_e.height,0,Le,ee,_e.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ee,Ae[0].width,Ae[0].height,_e.depth);for(let ge=0,re=Ae.length;ge<re;ge++)if(ye=Ae[ge],C.format!==fi)if(Le!==null)if(V){if(be)if(C.layerUpdates.size>0){let Ie=zu(ye.width,ye.height,C.format,C.type);for(let We of C.layerUpdates){let it=ye.data.subarray(We*Ie/ye.data.BYTES_PER_ELEMENT,(We+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,We,ye.width,ye.height,1,Le,it)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ye.width,ye.height,_e.depth,Le,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Ee,ye.width,ye.height,_e.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ye.width,ye.height,_e.depth,Le,ee,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Ee,ye.width,ye.height,_e.depth,0,Le,ee,ye.data)}else{V&&pe&&t.texStorage2D(i.TEXTURE_2D,Re,Ee,Ae[0].width,Ae[0].height);for(let ge=0,re=Ae.length;ge<re;ge++)ye=Ae[ge],C.format!==fi?Le!==null?V?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,ye.width,ye.height,Le,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Ee,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ye.width,ye.height,Le,ee,ye.data):t.texImage2D(i.TEXTURE_2D,ge,Ee,ye.width,ye.height,0,Le,ee,ye.data)}else if(C.isDataArrayTexture)if(V){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ee,_e.width,_e.height,_e.depth),be)if(C.layerUpdates.size>0){let ge=zu(_e.width,_e.height,C.format,C.type);for(let re of C.layerUpdates){let Ie=_e.data.subarray(re*ge/_e.data.BYTES_PER_ELEMENT,(re+1)*ge/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,_e.width,_e.height,1,Le,ee,Ie)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Le,ee,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,_e.width,_e.height,_e.depth,0,Le,ee,_e.data);else if(C.isData3DTexture)V?(pe&&t.texStorage3D(i.TEXTURE_3D,Re,Ee,_e.width,_e.height,_e.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Le,ee,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,_e.width,_e.height,_e.depth,0,Le,ee,_e.data);else if(C.isFramebufferTexture){if(pe)if(V)t.texStorage2D(i.TEXTURE_2D,Re,Ee,_e.width,_e.height);else{let ge=_e.width,re=_e.height;for(let Ie=0;Ie<Re;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Ee,ge,re,0,Le,ee,null),ge>>=1,re>>=1}}else if(Ae.length>0){if(V&&pe){let ge=je(Ae[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ee,ge.width,ge.height)}for(let ge=0,re=Ae.length;ge<re;ge++)ye=Ae[ge],V?be&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Le,ee,ye):t.texImage2D(i.TEXTURE_2D,ge,Ee,Le,ee,ye);C.generateMipmaps=!1}else if(V){if(pe){let ge=je(_e);t.texStorage2D(i.TEXTURE_2D,Re,Ee,ge.width,ge.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,ee,_e)}else t.texImage2D(i.TEXTURE_2D,0,Ee,Le,ee,_e);g(C)&&p(ie),Be.__version=ce.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function le(U,C,W){if(C.image.length!==6)return;let ie=q(U,C),me=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+W);let ce=n.get(me);if(me.version!==ce.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let Be=dt.getPrimaries(dt.workingColorSpace),we=C.colorSpace===us?null:dt.getPrimaries(C.colorSpace),ze=C.colorSpace===us||Be===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Oe=C.isCompressedTexture||C.image[0].isCompressedTexture,_e=C.image[0]&&C.image[0].isDataTexture,Le=[];for(let re=0;re<6;re++)!Oe&&!_e?Le[re]=v(C.image[re],!0,s.maxCubemapSize):Le[re]=_e?C.image[re].image:C.image[re],Le[re]=qe(C,Le[re]);let ee=Le[0],Ee=r.convert(C.format,C.colorSpace),ye=r.convert(C.type),Ae=x(C.internalFormat,Ee,ye,C.colorSpace),V=C.isVideoTexture!==!0,pe=ce.__version===void 0||ie===!0,be=me.dataReady,Re=S(C,ee);O(i.TEXTURE_CUBE_MAP,C);let ge;if(Oe){V&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ae,ee.width,ee.height);for(let re=0;re<6;re++){ge=Le[re].mipmaps;for(let Ie=0;Ie<ge.length;Ie++){let We=ge[Ie];C.format!==fi?Ee!==null?V?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,We.width,We.height,Ee,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,Ae,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,We.width,We.height,Ee,ye,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,Ae,We.width,We.height,0,Ee,ye,We.data)}}}else{if(ge=C.mipmaps,V&&pe){ge.length>0&&Re++;let re=je(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Ae,re.width,re.height)}for(let re=0;re<6;re++)if(_e){V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Le[re].width,Le[re].height,Ee,ye,Le[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ae,Le[re].width,Le[re].height,0,Ee,ye,Le[re].data);for(let Ie=0;Ie<ge.length;Ie++){let it=ge[Ie].image[re].image;V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,it.width,it.height,Ee,ye,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,Ae,it.width,it.height,0,Ee,ye,it.data)}}else{V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee,ye,Le[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ae,Ee,ye,Le[re]);for(let Ie=0;Ie<ge.length;Ie++){let We=ge[Ie];V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,Ee,ye,We.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,Ae,Ee,ye,We.image[re])}}}g(C)&&p(i.TEXTURE_CUBE_MAP),ce.__version=me.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function oe(U,C,W,ie,me,ce){let Be=r.convert(W.format,W.colorSpace),we=r.convert(W.type),ze=x(W.internalFormat,Be,we,W.colorSpace),Oe=n.get(C),_e=n.get(W);if(_e.__renderTarget=C,!Oe.__hasExternalTextures){let Le=Math.max(1,C.width>>ce),ee=Math.max(1,C.height>>ce);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ce,ze,Le,ee,C.depth,0,Be,we,null):t.texImage2D(me,ce,ze,Le,ee,0,Be,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),de(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,me,_e.__webglTexture,0,ve(C)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,me,_e.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(U,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let ie=C.depthTexture,me=ie&&ie.isDepthTexture?ie.type:null,ce=y(C.stencilBuffer,me),Be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=ve(C);de(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ce,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,U)}else{let ie=C.textures;for(let me=0;me<ie.length;me++){let ce=ie[me],Be=r.convert(ce.format,ce.colorSpace),we=r.convert(ce.type),ze=x(ce.internalFormat,Be,we,ce.colorSpace),Oe=ve(C);W&&de(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ze,C.width,C.height):de(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,ze,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ze,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(C.depthTexture);ie.__renderTarget=C,(!ie.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),z(C.depthTexture,0);let me=ie.__webglTexture,ce=ve(C);if(C.depthTexture.format===io)de(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(C.depthTexture.format===bo)de(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function $e(U){let C=n.get(U),W=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let ie=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ie){let me=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ie.removeEventListener("dispose",me)};ie.addEventListener("dispose",me),C.__depthDisposeCallback=me}C.__boundDepthTexture=ie}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ie=U.texture.mipmaps;ie&&ie.length>0?Pe(C.__webglFramebuffer[0],U):Pe(C.__webglFramebuffer,U)}else if(W){C.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ie]),C.__webglDepthbuffer[ie]===void 0)C.__webglDepthbuffer[ie]=i.createRenderbuffer(),Ce(C.__webglDepthbuffer[ie],U,!1);else{let me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ce)}}else{let ie=U.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ce(C.__webglDepthbuffer,U,!1);else{let me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(U,C,W){let ie=n.get(U);C!==void 0&&oe(ie.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&$e(U)}function B(U){let C=U.texture,W=n.get(U),ie=n.get(C);U.addEventListener("dispose",E);let me=U.textures,ce=U.isWebGLCubeRenderTarget===!0,Be=me.length>1;if(Be||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=C.version,o.memory.textures++),ce){W.__webglFramebuffer=[];for(let we=0;we<6;we++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[we]=[];for(let ze=0;ze<C.mipmaps.length;ze++)W.__webglFramebuffer[we][ze]=i.createFramebuffer()}else W.__webglFramebuffer[we]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let we=0;we<C.mipmaps.length;we++)W.__webglFramebuffer[we]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Be)for(let we=0,ze=me.length;we<ze;we++){let Oe=n.get(me[we]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&de(U)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let we=0;we<me.length;we++){let ze=me[we];W.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[we]);let Oe=r.convert(ze.format,ze.colorSpace),_e=r.convert(ze.type),Le=x(ze.internalFormat,Oe,_e,ze.colorSpace,U.isXRRenderTarget===!0),ee=ve(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Le,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,W.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),O(i.TEXTURE_CUBE_MAP,C);for(let we=0;we<6;we++)if(C.mipmaps&&C.mipmaps.length>0)for(let ze=0;ze<C.mipmaps.length;ze++)oe(W.__webglFramebuffer[we][ze],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze);else oe(W.__webglFramebuffer[we],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);g(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let we=0,ze=me.length;we<ze;we++){let Oe=me[we],_e=n.get(Oe),Le=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Le=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,_e.__webglTexture),O(Le,Oe),oe(W.__webglFramebuffer,U,Oe,i.COLOR_ATTACHMENT0+we,Le,0),g(Oe)&&p(Le)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(we=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ie.__webglTexture),O(we,C),C.mipmaps&&C.mipmaps.length>0)for(let ze=0;ze<C.mipmaps.length;ze++)oe(W.__webglFramebuffer[ze],U,C,i.COLOR_ATTACHMENT0,we,ze);else oe(W.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,we,0);g(C)&&p(we),t.unbindTexture()}U.depthBuffer&&$e(U)}function $(U){let C=U.textures;for(let W=0,ie=C.length;W<ie;W++){let me=C[W];if(g(me)){let ce=w(U),Be=n.get(me).__webglTexture;t.bindTexture(ce,Be),p(ce),t.unbindTexture()}}}let Q=[],ne=[];function ae(U){if(U.samples>0){if(de(U)===!1){let C=U.textures,W=U.width,ie=U.height,me=i.COLOR_BUFFER_BIT,ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(U),we=C.length>1;if(we)for(let Oe=0;Oe<C.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let ze=U.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Oe=0;Oe<C.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);let _e=n.get(C[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,W,ie,0,0,W,ie,me,i.NEAREST),l===!0&&(Q.length=0,ne.length=0,Q.push(i.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Q.push(ce),ne.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Oe=0;Oe<C.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Oe]);let _e=n.get(C[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ve(U){return Math.min(s.maxSamples,U.samples)}function de(U){let C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xe(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function qe(U,C){let W=U.colorSpace,ie=U.format,me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==ur&&W!==us&&(dt.getTransfer(W)===xt?(ie!==fi||me!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=z,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=N,this.rebindTextures=Ze,this.setupRenderTarget=B,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=de}function yy(i,e){function t(n,s=us){let r,o=dt.getTransfer(s);if(n===Bi)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===yo)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Pu)return i.RGB;if(n===fi)return i.RGBA;if(n===io)return i.DEPTH_COMPONENT;if(n===bo)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===Mo)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===wa||n===Sa)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===vc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===_c||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===_c)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===wc||n===Sc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Dc||n===Lc||n===Uc||n===kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Nc||n===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Oc||n===Vc||n===Gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ne({vertexShader:_y,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Ju,p={},w=t.getContextAttributes(),x=null,y=null,S=[],M=[],E=new he,A=null,b=new Ct;b.viewport=new Rt;let _=new Ct;_.viewport=new Rt;let T=[b,_],R=new Kl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=S[K];return le===void 0&&(le=new ho,S[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=S[K];return le===void 0&&(le=new ho,S[K]=le),le.getGripSpace()},this.getHand=function(K){let le=S[K];return le===void 0&&(le=new ho,S[K]=le),le.getHandSpace()};function z(K){let le=M.indexOf(K.inputSource);if(le===-1)return;let oe=S[le];oe!==void 0&&(oe.update(K.inputSource,K.frame,c||o),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",F);for(let K=0;K<S.length;K++){let le=M[K];le!==null&&(M[K]=null,S[K].disconnect(le))}D=null,k=null,g.reset();for(let K in p)delete p[K];e.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",F),w.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Ce=null,Pe=null;w.depth&&(Pe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=w.stencil?bo:io,Ce=w.stencil?_o:di);let $e={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new At(f.textureWidth,f.textureHeight,{format:fi,type:Bi,depthTexture:new ls(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new At(d.framebufferWidth,d.framebufferHeight,{format:fi,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(K){for(let le=0;le<K.removed.length;le++){let oe=K.removed[le],Ce=M.indexOf(oe);Ce>=0&&(M[Ce]=null,S[Ce].disconnect(oe))}for(let le=0;le<K.added.length;le++){let oe=K.added[le],Ce=M.indexOf(oe);if(Ce===-1){for(let $e=0;$e<S.length;$e++)if($e>=M.length){M.push(oe),Ce=$e;break}else if(M[$e]===null){M[$e]=oe,Ce=$e;break}if(Ce===-1)break}let Pe=S[Ce];Pe&&Pe.connect(oe)}}let N=new P,G=new P;function Z(K,le,oe){N.setFromMatrixPosition(le.matrixWorld),G.setFromMatrixPosition(oe.matrixWorld);let Ce=N.distanceTo(G),Pe=le.projectionMatrix.elements,$e=oe.projectionMatrix.elements,Ze=Pe[14]/(Pe[10]-1),B=Pe[14]/(Pe[10]+1),$=(Pe[9]+1)/Pe[5],Q=(Pe[9]-1)/Pe[5],ne=(Pe[8]-1)/Pe[0],ae=($e[8]+1)/$e[0],ve=Ze*ne,de=Ze*ae,xe=Ce/(-ne+ae),qe=xe*-ne;if(le.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qe),K.translateZ(xe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Pe[10]===-1)K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let je=Ze+xe,U=B+xe,C=ve-qe,W=de+(Ce-qe),ie=$*B/U*je,me=Q*B/U*je;K.projectionMatrix.makePerspective(C,W,ie,me,je,U),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function H(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let le=K.near,oe=K.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),R.near=_.near=b.near=le,R.far=_.far=b.far=oe,(D!==R.near||k!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,k=R.far),R.layers.mask=K.layers.mask|6,b.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let Ce=K.parent,Pe=R.cameras;H(R,Ce);for(let $e=0;$e<Pe.length;$e++)H(Pe[$e],Ce);Pe.length===2?Z(R,b,_):R.projectionMatrix.copy(b.projectionMatrix),O(K,R,Ce)};function O(K,le,oe){oe===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=so*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(K){return p[K]};let q=null;function ue(K,le){if(h=le.getViewerPose(c||o),m=le,h!==null){let oe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;oe.length!==R.cameras.length&&(R.cameras.length=0,Ce=!0);for(let B=0;B<oe.length;B++){let $=oe[B],Q=null;if(d!==null)Q=d.getViewport($);else{let ae=u.getViewSubImage(f,$);Q=ae.viewport,B===0&&(e.setRenderTargetTextures(y,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(y))}let ne=T[B];ne===void 0&&(ne=new Ct,ne.layers.enable(B),ne.viewport=new Rt,T[B]=ne),ne.matrix.fromArray($.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray($.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&(R.matrix.copy(ne.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ce===!0&&R.cameras.push(ne)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let B=u.getDepthInformation(oe[0]);B&&B.isValid&&B.texture&&g.init(B,s.renderState)}if(Pe&&Pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let B=0;B<oe.length;B++){let $=oe[B].camera;if($){let Q=p[$];Q||(Q=new ta,p[$]=Q);let ne=u.getCameraImage($);Q.sourceTexture=ne}}}}for(let oe=0;oe<S.length;oe++){let Ce=M[oe],Pe=S[oe];Ce!==null&&Pe!==void 0&&Pe.update(Ce,le,c||o)}q&&q(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let Me=new Zp;Me.setAnimationLoop(ue),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}},Ar=new Mt,My=new Ve;function wy(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Uu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),x=w.envMap,y=w.envMapRotation;x&&(g.envMap.value=x,Ar.copy(y),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),g.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(Ar)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){let y=x.program;n.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(m(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",g));let S=x.program;n.updateUBOMapping(w,S);let M=e.render.frame;r[w.id]!==M&&(f(w),r[w.id]=M)}function h(w){let x=u();w.__bindingPointIndex=x;let y=i.createBuffer(),S=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let x=s[w.id],y=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,E=y.length;M<E;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,_=A.length;b<_;b++){let T=A[b];if(d(T,M,b,S)===!0){let R=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],k=0;for(let z=0;z<D.length;z++){let L=D[z],F=v(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,R+k,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,k),k+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,x,y,S){let M=w.value,E=x+"_"+y;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:S[E]=M.clone(),!0;{let A=S[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return S[E]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function m(w){let x=w.uniforms,y=0,S=16;for(let E=0,A=x.length;E<A;E++){let b=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,T=b.length;_<T;_++){let R=b[_],D=Array.isArray(R.value)?R.value:[R.value];for(let k=0,z=D.length;k<z;k++){let L=D[k],F=v(L),N=y%S,G=N%F.boundary,Z=N+G;y+=G,Z!==0&&S-Z<F.storage&&(y+=S-Z),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=F.storage}}}let M=y%S;return M>0&&(y+=S-M),w.__size=y,w.__cache={},this}function v(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){let x=w.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Yc=class{constructor(e={}){let{canvas:t=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,w=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Xn;let M=0,E=0,A=null,b=-1,_=null,T=new Rt,R=new Rt,D=null,k=new ot(0),z=0,L=t.width,F=t.height,N=1,G=null,Z=null,H=new Rt(0,0,L,F),O=new Rt(0,0,L,F),q=!1,ue=new as,Me=!1,K=!1,le=new Ve,oe=new P,Ce=new Rt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Ze(){return A===null?N:1}let B=n;function $(I,X){return t.getContext(I,X)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),B===null){let X="webgl2";if(B=$(X,I),B===null)throw $(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,ne,ae,ve,de,xe,qe,je,U,C,W,ie,me,ce,Be,we,ze,Oe,_e,Le,ee,Ee,ye,Ae;function V(){Q=new Gv(B),Q.init(),Ee=new yy(B,Q),ne=new kv(B,Q,e,Ee),ae=new vy(B,Q),ne.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),ve=new Xv(B),de=new sy,xe=new xy(B,Q,ae,de,ne,Ee,ve),qe=new Nv(y),je=new Vv(y),U=new J2(B),ye=new Lv(B,U),C=new Hv(B,U,ve,ye),W=new Yv(B,C,U,ve),_e=new qv(B,ne,xe),we=new Fv(de),ie=new iy(y,qe,je,Q,ne,ye,we),me=new wy(y,de),ce=new oy,Be=new dy(Q),Oe=new Dv(y,qe,je,ae,W,d,l),ze=new my(y,W,ne),Ae=new Sy(B,ve,ne,ae),Le=new Uv(B,Q,ve),ee=new Wv(B,Q,ve),ve.programs=ie.programs,y.capabilities=ne,y.extensions=Q,y.properties=de,y.renderLists=ce,y.shadowMap=ze,y.state=ae,y.info=ve}V();let pe=new $u(y,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(L,F,!1))},this.getSize=function(I){return I.set(L,F)},this.setSize=function(I,X,te=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=I,F=X,t.width=Math.floor(I*N),t.height=Math.floor(X*N),te===!0&&(t.style.width=I+"px",t.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(L*N,F*N).floor()},this.setDrawingBufferSize=function(I,X,te){L=I,F=X,N=te,t.width=Math.floor(I*te),t.height=Math.floor(X*te),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(H)},this.setViewport=function(I,X,te,se){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,X,te,se),ae.viewport(T.copy(H).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(O)},this.setScissor=function(I,X,te,se){I.isVector4?O.set(I.x,I.y,I.z,I.w):O.set(I,X,te,se),ae.scissor(R.copy(O).multiplyScalar(N).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(I){ae.setScissorTest(q=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,te=!0){let se=0;if(I){let Y=!1;if(A!==null){let Se=A.texture.format;Y=Se===pc||Se===fc||Se===dc}if(Y){let Se=A.texture.type,Ue=Se===Bi||Se===di||Se===xo||Se===_o||Se===cc||Se===hc,He=Oe.getClearColor(),Fe=Oe.getClearAlpha(),Qe=He.r,tt=He.g,Ye=He.b;Ue?(m[0]=Qe,m[1]=tt,m[2]=Ye,m[3]=Fe,B.clearBufferuiv(B.COLOR,0,m)):(v[0]=Qe,v[1]=tt,v[2]=Ye,v[3]=Fe,B.clearBufferiv(B.COLOR,0,v))}else se|=B.COLOR_BUFFER_BIT}X&&(se|=B.DEPTH_BUFFER_BIT),te&&(se|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe.dispose(),ce.dispose(),Be.dispose(),de.dispose(),qe.dispose(),je.dispose(),W.dispose(),ye.dispose(),Ae.dispose(),ie.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Wt),pe.removeEventListener("sessionend",ii),xn.stop()};function be(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let I=ve.autoReset,X=ze.enabled,te=ze.autoUpdate,se=ze.needsUpdate,Y=ze.type;V(),ve.autoReset=I,ze.enabled=X,ze.autoUpdate=te,ze.needsUpdate=se,ze.type=Y}function ge(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function re(I){let X=I.target;X.removeEventListener("dispose",re),Ie(X)}function Ie(I){We(I),de.remove(I)}function We(I){let X=de.get(I).programs;X!==void 0&&(X.forEach(function(te){ie.releaseProgram(te)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,te,se,Y,Se){X===null&&(X=Pe);let Ue=Y.isMesh&&Y.matrixWorld.determinant()<0,He=x0(I,X,te,se,Y);ae.setMaterial(se,Ue);let Fe=te.index,Qe=1;if(se.wireframe===!0){if(Fe=C.getWireframeAttribute(te),Fe===void 0)return;Qe=2}let tt=te.drawRange,Ye=te.attributes.position,ut=tt.start*Qe,bt=(tt.start+tt.count)*Qe;Se!==null&&(ut=Math.max(ut,Se.start*Qe),bt=Math.min(bt,(Se.start+Se.count)*Qe)),Fe!==null?(ut=Math.max(ut,0),bt=Math.min(bt,Fe.count)):Ye!=null&&(ut=Math.max(ut,0),bt=Math.min(bt,Ye.count));let Xt=bt-ut;if(Xt<0||Xt===1/0)return;ye.setup(Y,se,He,te,Fe);let Pt,Tt=Le;if(Fe!==null&&(Pt=U.get(Fe),Tt=ee,Tt.setIndex(Pt)),Y.isMesh)se.wireframe===!0?(ae.setLineWidth(se.wireframeLinewidth*Ze()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(Y.isLine){let Ke=se.linewidth;Ke===void 0&&(Ke=1),ae.setLineWidth(Ke*Ze()),Y.isLineSegments?Tt.setMode(B.LINES):Y.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else Y.isPoints?Tt.setMode(B.POINTS):Y.isSprite&&Tt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ke=Y._multiDrawStarts,Bt=Y._multiDrawCounts,ft=Y._multiDrawCount,Vn=Fe?U.get(Fe).bytesPerElement:1,Br=de.get(se).currentProgram.getUniforms();for(let Gn=0;Gn<ft;Gn++)Br.setValue(B,"_gl_DrawID",Gn),Tt.render(Ke[Gn]/Vn,Bt[Gn])}else if(Y.isInstancedMesh)Tt.renderInstances(ut,Xt,Y.count);else if(te.isInstancedBufferGeometry){let Ke=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Bt=Math.min(te.instanceCount,Ke);Tt.renderInstances(ut,Xt,Bt)}else Tt.render(ut,Xt)};function it(I,X,te){I.transparent===!0&&I.side===Gt&&I.forceSinglePass===!1?(I.side=mn,I.needsUpdate=!0,$i(I,X,te),I.side=qn,I.needsUpdate=!0,$i(I,X,te),I.side=Gt):$i(I,X,te)}this.compile=function(I,X,te=null){te===null&&(te=I),p=Be.get(te),p.init(X),x.push(p),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),I!==te&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let se=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Se=Y.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let He=Se[Ue];it(He,te,Y),se.add(He)}else it(Se,te,Y),se.add(Se)}),p=x.pop(),se},this.compileAsync=function(I,X,te=null){let se=this.compile(I,X,te);return new Promise(Y=>{function Se(){if(se.forEach(function(Ue){de.get(Ue).currentProgram.isReady()&&se.delete(Ue)}),se.size===0){Y(I);return}setTimeout(Se,10)}Q.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let lt=null;function zt(I){lt&&lt(I)}function Wt(){xn.stop()}function ii(){xn.start()}let xn=new Zp;xn.setAnimationLoop(zt),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(I){lt=I,pe.setAnimationLoop(I),I===null?xn.stop():xn.start()},pe.addEventListener("sessionstart",Wt),pe.addEventListener("sessionend",ii),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(X),X=pe.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,X,A),p=Be.get(I,x.length),p.init(X),x.push(p),le.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ue.setFromProjectionMatrix(le,Ai,X.reversedDepth),K=this.localClippingEnabled,Me=we.init(this.clippingPlanes,K),g=ce.get(I,w.length),g.init(),w.push(g),pe.enabled===!0&&pe.isPresenting===!0){let Se=y.xr.getDepthSensingMesh();Se!==null&&er(Se,X,-1/0,y.sortObjects)}er(I,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(G,Z),$e=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,$e&&Oe.addToRenderList(g,I),this.info.render.frame++,Me===!0&&we.beginShadows();let te=p.state.shadowsArray;ze.render(te,I,X),Me===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,Y=g.transmissive;if(p.setupLights(),X.isArrayCamera){let Se=X.cameras;if(Y.length>0)for(let Ue=0,He=Se.length;Ue<He;Ue++){let Fe=Se[Ue];Es(se,Y,I,Fe)}$e&&Oe.render(I);for(let Ue=0,He=Se.length;Ue<He;Ue++){let Fe=Se[Ue];si(g,I,Fe,Fe.viewport)}}else Y.length>0&&Es(se,Y,I,X),$e&&Oe.render(I),si(g,I,X);A!==null&&E===0&&(xe.updateMultisampleRenderTarget(A),xe.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,X),ye.resetDefaultState(),b=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],Me===!0&&we.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function er(I,X,te,se){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ue.intersectsSprite(I)){se&&Ce.setFromMatrixPosition(I.matrixWorld).applyMatrix4(le);let Ue=W.update(I),He=I.material;He.visible&&g.push(I,Ue,He,te,Ce.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ue.intersectsObject(I))){let Ue=W.update(I),He=I.material;if(se&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ce.copy(I.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ce.copy(Ue.boundingSphere.center)),Ce.applyMatrix4(I.matrixWorld).applyMatrix4(le)),Array.isArray(He)){let Fe=Ue.groups;for(let Qe=0,tt=Fe.length;Qe<tt;Qe++){let Ye=Fe[Qe],ut=He[Ye.materialIndex];ut&&ut.visible&&g.push(I,Ue,ut,te,Ce.z,Ye)}}else He.visible&&g.push(I,Ue,He,te,Ce.z,null)}}let Se=I.children;for(let Ue=0,He=Se.length;Ue<He;Ue++)er(Se[Ue],X,te,se)}function si(I,X,te,se){let Y=I.opaque,Se=I.transmissive,Ue=I.transparent;p.setupLightsView(te),Me===!0&&we.setGlobalState(y.clippingPlanes,te),se&&ae.viewport(T.copy(se)),Y.length>0&&Ji(Y,X,te),Se.length>0&&Ji(Se,X,te),Ue.length>0&&Ji(Ue,X,te),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Es(I,X,te,se){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new At(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?yo:Bi,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Se=p.state.transmissionRenderTarget[se.id],Ue=se.viewport||T;Se.setSize(Ue.z*y.transmissionResolutionScale,Ue.w*y.transmissionResolutionScale);let He=y.getRenderTarget(),Fe=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Se),y.getClearColor(k),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),$e&&Oe.render(te);let tt=y.toneMapping;y.toneMapping=hs;let Ye=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),Me===!0&&we.setGlobalState(y.clippingPlanes,se),Ji(I,te,se),xe.updateMultisampleRenderTarget(Se),xe.updateRenderTargetMipmap(Se),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let bt=0,Xt=X.length;bt<Xt;bt++){let Pt=X[bt],Tt=Pt.object,Ke=Pt.geometry,Bt=Pt.material,ft=Pt.group;if(Bt.side===Gt&&Tt.layers.test(se.layers)){let Vn=Bt.side;Bt.side=mn,Bt.needsUpdate=!0,hn(Tt,te,se,Ke,Bt,ft),Bt.side=Vn,Bt.needsUpdate=!0,ut=!0}}ut===!0&&(xe.updateMultisampleRenderTarget(Se),xe.updateRenderTargetMipmap(Se))}y.setRenderTarget(He,Fe,Qe),y.setClearColor(k,z),Ye!==void 0&&(se.viewport=Ye),y.toneMapping=tt}function Ji(I,X,te){let se=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Se=I.length;Y<Se;Y++){let Ue=I[Y],He=Ue.object,Fe=Ue.geometry,Qe=Ue.group,tt=Ue.material;tt.allowOverride===!0&&se!==null&&(tt=se),He.layers.test(te.layers)&&hn(He,X,te,Fe,tt,Qe)}}function hn(I,X,te,se,Y,Se){I.onBeforeRender(y,X,te,se,Y,Se),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(y,X,te,se,I,Se),Y.transparent===!0&&Y.side===Gt&&Y.forceSinglePass===!1?(Y.side=mn,Y.needsUpdate=!0,y.renderBufferDirect(te,X,se,Y,I,Se),Y.side=qn,Y.needsUpdate=!0,y.renderBufferDirect(te,X,se,Y,I,Se),Y.side=Gt):y.renderBufferDirect(te,X,se,Y,I,Se),I.onAfterRender(y,X,te,se,Y,Se)}function $i(I,X,te){X.isScene!==!0&&(X=Pe);let se=de.get(I),Y=p.state.lights,Se=p.state.shadowsArray,Ue=Y.state.version,He=ie.getParameters(I,Y.state,Se,X,te),Fe=ie.getProgramCacheKey(He),Qe=se.programs;se.environment=I.isMeshStandardMaterial?X.environment:null,se.fog=X.fog,se.envMap=(I.isMeshStandardMaterial?je:qe).get(I.envMap||se.environment),se.envMapRotation=se.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",re),Qe=new Map,se.programs=Qe);let tt=Qe.get(Fe);if(tt!==void 0){if(se.currentProgram===tt&&se.lightsStateVersion===Ue)return Qd(I,He),tt}else He.uniforms=ie.getUniforms(I),I.onBeforeCompile(He,y),tt=ie.acquireProgram(He,Fe),Qe.set(Fe,tt),se.uniforms=He.uniforms;let Ye=se.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=we.uniform),Qd(I,He),se.needsLights=_0(I),se.lightsStateVersion=Ue,se.needsLights&&(Ye.ambientLightColor.value=Y.state.ambient,Ye.lightProbe.value=Y.state.probe,Ye.directionalLights.value=Y.state.directional,Ye.directionalLightShadows.value=Y.state.directionalShadow,Ye.spotLights.value=Y.state.spot,Ye.spotLightShadows.value=Y.state.spotShadow,Ye.rectAreaLights.value=Y.state.rectArea,Ye.ltc_1.value=Y.state.rectAreaLTC1,Ye.ltc_2.value=Y.state.rectAreaLTC2,Ye.pointLights.value=Y.state.point,Ye.pointLightShadows.value=Y.state.pointShadow,Ye.hemisphereLights.value=Y.state.hemi,Ye.directionalShadowMap.value=Y.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ye.spotShadowMap.value=Y.state.spotShadowMap,Ye.spotLightMatrix.value=Y.state.spotLightMatrix,Ye.spotLightMap.value=Y.state.spotLightMap,Ye.pointShadowMap.value=Y.state.pointShadowMap,Ye.pointShadowMatrix.value=Y.state.pointShadowMatrix),se.currentProgram=tt,se.uniformsList=null,tt}function zr(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=To.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Qd(I,X){let te=de.get(I);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function x0(I,X,te,se,Y){X.isScene!==!0&&(X=Pe),xe.resetTextureUnits();let Se=X.fog,Ue=se.isMeshStandardMaterial?X.environment:null,He=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ur,Fe=(se.isMeshStandardMaterial?je:qe).get(se.envMap||Ue),Qe=se.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,tt=!!te.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ye=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,bt=!!te.morphAttributes.color,Xt=hs;se.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let Pt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Tt=Pt!==void 0?Pt.length:0,Ke=de.get(se),Bt=p.state.lights;if(Me===!0&&(K===!0||I!==_)){let Rn=I===_&&se.id===b;we.setState(se,I,Rn)}let ft=!1;se.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Bt.state.version||Ke.outputColorSpace!==He||Y.isBatchedMesh&&Ke.batching===!1||!Y.isBatchedMesh&&Ke.batching===!0||Y.isBatchedMesh&&Ke.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ke.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ke.instancing===!1||!Y.isInstancedMesh&&Ke.instancing===!0||Y.isSkinnedMesh&&Ke.skinning===!1||!Y.isSkinnedMesh&&Ke.skinning===!0||Y.isInstancedMesh&&Ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ke.instancingMorph===!1&&Y.morphTexture!==null||Ke.envMap!==Fe||se.fog===!0&&Ke.fog!==Se||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==we.numPlanes||Ke.numIntersection!==we.numIntersection)||Ke.vertexAlphas!==Qe||Ke.vertexTangents!==tt||Ke.morphTargets!==Ye||Ke.morphNormals!==ut||Ke.morphColors!==bt||Ke.toneMapping!==Xt||Ke.morphTargetsCount!==Tt)&&(ft=!0):(ft=!0,Ke.__version=se.version);let Vn=Ke.currentProgram;ft===!0&&(Vn=$i(se,X,Y));let Br=!1,Gn=!1,ko=!1,Ot=Vn.getUniforms(),ri=Ke.uniforms;if(ae.useProgram(Vn.program)&&(Br=!0,Gn=!0,ko=!0),se.id!==b&&(b=se.id,Gn=!0),Br||_!==I){ae.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ot.setValue(B,"projectionMatrix",I.projectionMatrix),Ot.setValue(B,"viewMatrix",I.matrixWorldInverse);let Un=Ot.map.cameraPosition;Un!==void 0&&Un.setValue(B,oe.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Ot.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ot.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Gn=!0,ko=!0)}if(Y.isSkinnedMesh){Ot.setOptional(B,Y,"bindMatrix"),Ot.setOptional(B,Y,"bindMatrixInverse");let Rn=Y.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ot.setValue(B,"boneTexture",Rn.boneTexture,xe))}Y.isBatchedMesh&&(Ot.setOptional(B,Y,"batchingTexture"),Ot.setValue(B,"batchingTexture",Y._matricesTexture,xe),Ot.setOptional(B,Y,"batchingIdTexture"),Ot.setValue(B,"batchingIdTexture",Y._indirectTexture,xe),Ot.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ot.setValue(B,"batchingColorTexture",Y._colorsTexture,xe));let oi=te.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&_e.update(Y,te,Vn),(Gn||Ke.receiveShadow!==Y.receiveShadow)&&(Ke.receiveShadow=Y.receiveShadow,Ot.setValue(B,"receiveShadow",Y.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ri.envMap.value=Fe,ri.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&X.environment!==null&&(ri.envMapIntensity.value=X.environmentIntensity),Gn&&(Ot.setValue(B,"toneMappingExposure",y.toneMappingExposure),Ke.needsLights&&y0(ri,ko),Se&&se.fog===!0&&me.refreshFogUniforms(ri,Se),me.refreshMaterialUniforms(ri,se,N,F,p.state.transmissionRenderTarget[I.id]),To.upload(B,zr(Ke),ri,xe)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(To.upload(B,zr(Ke),ri,xe),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ot.setValue(B,"center",Y.center),Ot.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Ot.setValue(B,"normalMatrix",Y.normalMatrix),Ot.setValue(B,"modelMatrix",Y.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Rn=se.uniformsGroups;for(let Un=0,Nh=Rn.length;Un<Nh;Un++){let tr=Rn[Un];Ae.update(tr,Vn),Ae.bind(tr,Vn)}}return Vn}function y0(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function _0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,X,te){let se=de.get(I);se.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),de.get(I.texture).__webglTexture=X,de.get(I.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:te,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let te=de.get(I);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let b0=B.createFramebuffer();this.setRenderTarget=function(I,X=0,te=0){A=I,M=X,E=te;let se=!0,Y=null,Se=!1,Ue=!1;if(I){let Fe=de.get(I);if(Fe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(B.FRAMEBUFFER,null),se=!1;else if(Fe.__webglFramebuffer===void 0)xe.setupRenderTarget(I);else if(Fe.__hasExternalTextures)xe.rebindTextures(I,de.get(I.texture).__webglTexture,de.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Fe.__boundDepthTexture!==Ye){if(Ye!==null&&de.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(I)}}let Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ue=!0);let tt=de.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?Y=tt[X][te]:Y=tt[X],Se=!0):I.samples>0&&xe.useMultisampledRTT(I)===!1?Y=de.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?Y=tt[te]:Y=tt,T.copy(I.viewport),R.copy(I.scissor),D=I.scissorTest}else T.copy(H).multiplyScalar(N).floor(),R.copy(O).multiplyScalar(N).floor(),D=q;if(te!==0&&(Y=b0),ae.bindFramebuffer(B.FRAMEBUFFER,Y)&&se&&ae.drawBuffers(I,Y),ae.viewport(T),ae.scissor(R),ae.setScissorTest(D),Se){let Fe=de.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,Fe.__webglTexture,te)}else if(Ue){let Fe=X;for(let Qe=0;Qe<I.textures.length;Qe++){let tt=de.get(I.textures[Qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,te,Fe)}}else if(I!==null&&te!==0){let Fe=de.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fe.__webglTexture,te)}b=-1},this.readRenderTargetPixels=function(I,X,te,se,Y,Se,Ue,He=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe){ae.bindFramebuffer(B.FRAMEBUFFER,Fe);try{let Qe=I.textures[He],tt=Qe.format,Ye=Qe.type;if(!ne.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-se&&te>=0&&te<=I.height-Y&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+He),B.readPixels(X,te,se,Y,Ee.convert(tt),Ee.convert(Ye),Se))}finally{let Qe=A!==null?de.get(A).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(I,X,te,se,Y,Se,Ue,He=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ue!==void 0&&(Fe=Fe[Ue]),Fe)if(X>=0&&X<=I.width-se&&te>=0&&te<=I.height-Y){ae.bindFramebuffer(B.FRAMEBUFFER,Fe);let Qe=I.textures[He],tt=Qe.format,Ye=Qe.type;if(!ne.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+He),B.readPixels(X,te,se,Y,Ee.convert(tt),Ee.convert(Ye),0);let bt=A!==null?de.get(A).__webglFramebuffer:null;ae.bindFramebuffer(B.FRAMEBUFFER,bt);let Xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vp(B,Xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.deleteBuffer(ut),B.deleteSync(Xt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,te=0){let se=Math.pow(2,-te),Y=Math.floor(I.image.width*se),Se=Math.floor(I.image.height*se),Ue=X!==null?X.x:0,He=X!==null?X.y:0;xe.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,Ue,He,Y,Se),ae.unbindTexture()};let M0=B.createFramebuffer(),w0=B.createFramebuffer();this.copyTextureToTexture=function(I,X,te=null,se=null,Y=0,Se=null){Se===null&&(Y!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=Y,Y=0):Se=0);let Ue,He,Fe,Qe,tt,Ye,ut,bt,Xt,Pt=I.isCompressedTexture?I.mipmaps[Se]:I.image;if(te!==null)Ue=te.max.x-te.min.x,He=te.max.y-te.min.y,Fe=te.isBox3?te.max.z-te.min.z:1,Qe=te.min.x,tt=te.min.y,Ye=te.isBox3?te.min.z:0;else{let oi=Math.pow(2,-Y);Ue=Math.floor(Pt.width*oi),He=Math.floor(Pt.height*oi),I.isDataArrayTexture?Fe=Pt.depth:I.isData3DTexture?Fe=Math.floor(Pt.depth*oi):Fe=1,Qe=0,tt=0,Ye=0}se!==null?(ut=se.x,bt=se.y,Xt=se.z):(ut=0,bt=0,Xt=0);let Tt=Ee.convert(X.format),Ke=Ee.convert(X.type),Bt;X.isData3DTexture?(xe.setTexture3D(X,0),Bt=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(xe.setTexture2DArray(X,0),Bt=B.TEXTURE_2D_ARRAY):(xe.setTexture2D(X,0),Bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);let ft=B.getParameter(B.UNPACK_ROW_LENGTH),Vn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Br=B.getParameter(B.UNPACK_SKIP_PIXELS),Gn=B.getParameter(B.UNPACK_SKIP_ROWS),ko=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Pt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,tt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ye);let Ot=I.isDataArrayTexture||I.isData3DTexture,ri=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let oi=de.get(I),Rn=de.get(X),Un=de.get(oi.__renderTarget),Nh=de.get(Rn.__renderTarget);ae.bindFramebuffer(B.READ_FRAMEBUFFER,Un.__webglFramebuffer),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nh.__webglFramebuffer);for(let tr=0;tr<Fe;tr++)Ot&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.get(I).__webglTexture,Y,Ye+tr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,de.get(X).__webglTexture,Se,Xt+tr)),B.blitFramebuffer(Qe,tt,Ue,He,ut,bt,Ue,He,B.DEPTH_BUFFER_BIT,B.NEAREST);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||de.has(I)){let oi=de.get(I),Rn=de.get(X);ae.bindFramebuffer(B.READ_FRAMEBUFFER,M0),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,w0);for(let Un=0;Un<Fe;Un++)Ot?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oi.__webglTexture,Y,Ye+Un):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oi.__webglTexture,Y),ri?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rn.__webglTexture,Se,Xt+Un):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rn.__webglTexture,Se),Y!==0?B.blitFramebuffer(Qe,tt,Ue,He,ut,bt,Ue,He,B.COLOR_BUFFER_BIT,B.NEAREST):ri?B.copyTexSubImage3D(Bt,Se,ut,bt,Xt+Un,Qe,tt,Ue,He):B.copyTexSubImage2D(Bt,Se,ut,bt,Qe,tt,Ue,He);ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ri?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Bt,Se,ut,bt,Xt,Ue,He,Fe,Tt,Ke,Pt.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,Se,ut,bt,Xt,Ue,He,Fe,Tt,Pt.data):B.texSubImage3D(Bt,Se,ut,bt,Xt,Ue,He,Fe,Tt,Ke,Pt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Se,ut,bt,Ue,He,Tt,Ke,Pt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Se,ut,bt,Pt.width,Pt.height,Tt,Pt.data):B.texSubImage2D(B.TEXTURE_2D,Se,ut,bt,Ue,He,Tt,Ke,Pt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ft),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Br),B.pixelStorei(B.UNPACK_SKIP_ROWS,Gn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ko),Se===0&&X.generateMipmaps&&B.generateMipmap(Bt),ae.unbindTexture()},this.initRenderTarget=function(I){de.get(I).__webglFramebuffer===void 0&&xe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?xe.setTextureCube(I,0):I.isData3DTexture?xe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?xe.setTexture2DArray(I,0):xe.setTexture2D(I,0),ae.unbindTexture()},this.resetState=function(){M=0,E=0,A=null,ae.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Qp={type:"change"},td={type:"start"},tm={type:"end"},jc=new Us,em=new In,Ty=Math.cos(70*Te.DEG2RAD),an=new P,Nn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6,Kc=class extends ga{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Je,this._lastTargetPosition=new P,this._quat=new Je().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new go,this._sphericalDelta=new go,this._scale=1,this._panOffset=new P,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new P,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ey.bind(this),this._onPointerDown=Ay.bind(this),this._onPointerUp=Cy.bind(this),this._onContextMenu=ky.bind(this),this._onMouseWheel=Iy.bind(this),this._onKeyDown=Dy.bind(this),this._onTouchStart=Ly.bind(this),this._onTouchMove=Uy.bind(this),this._onMouseDown=Ry.bind(this),this._onMouseMove=Py.bind(this),this._interceptControlDown=Fy.bind(this),this._interceptControlUp=Ny.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qp),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jc.origin.copy(this.object.position),jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jc.direction))<Ty?this.object.lookAt(this.target):(em.setFromNormalAndCoplanarPoint(this.object.up,this.target),jc.intersectPlane(em,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(Qp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ay(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ey(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Cy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tm),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ry(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(td)}function Py(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Iy(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(tm))}function Dy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ly(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(td)}function Uy(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function ky(i){this.enabled!==!1&&i.preventDefault()}function Fy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ny(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ea=new P;function pi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ea.copy(e),Ea[n]=0,Ea.normalize();let c=.5*o/(o+a),h=1-Ea.angleTo(i)/l;return Math.sign(Ea[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Rr=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new P,g=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[w+0]=pi(v,c,"z","y",r,n),d[w+1]=1-pi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[w+0]=1-pi(v,c,"z","y",r,n),d[w+1]=1-pi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[w+0]=1-pi(v,c,"x","z",r,e),d[w+1]=pi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[w+0]=1-pi(v,c,"x","z",r,e),d[w+1]=1-pi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[w+0]=1-pi(v,c,"x","y",r,e),d[w+1]=1-pi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[w+0]=pi(v,c,"x","y",r,e),d[w+1]=1-pi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Eo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ht,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=nm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function nm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new st(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ca=.427792,id=3,Jc=67,Co=89,nd=97,Pr=new P(-2.354,Ca+.0173,-1.629),im=new Je().setFromEuler(new Mt(-Math.PI/2,Math.PI-.15,0,"YXZ")),sd=new P(-2.274,Ca+38e-5,-1.461),rd=new Je().setFromEuler(new Mt(-Math.PI/2,Math.PI+.66,0,"YXZ")),Xs={black:{id,x:-2.22,z:-1.654,angle:.206,ink:"#1e2230"},burgundy:{id:Jc,x:-2.248,z:-1.667,angle:.246,ink:"#652038"}};function Ra(i){return new P(i.x-.074*Math.sin(i.angle),Ca+.0056,i.z-.074*Math.cos(i.angle))}function sm(i,e){if(e===nd){let t=i.attributes.position;i.setIndex(Array.from(i.index.array).filter(n=>t.getX(n)<-2.6))}return e!==id&&e!==Jc&&e!==Co}function rm(i){let e=new Map;function t(s,r,o="pad"){let a=o+s;e.has(a)||e.set(a,{id:s,object:o,pieces:[]}),e.get(a).pieces.push(r.index?r.toNonIndexed():r)}function n(s,r,o,a,l){let c=new Rr(o,r,a,2,l);t(nd,c.rotateY(-.15).translate(Pr.x,Ca+s+r/2,Pr.z))}n(0,.015,.1,.114,65e-5),n(.015,.0017,.0999,.1139,24e-5),n(.0167,6e-4,.1,.114,16e-5);for(let[s,{id:r,x:o,z:a,angle:l}]of Object.entries(Xs)){let h=function(f,d){let m=d.map(([g,p])=>new he(p*.001,g*.001)),v=new vr(m,32);t(f,v.rotateX(Math.PI/2).rotateY(l).translate(o,c,a),s)},c=Ca+.0056;h(r,[[-58,5.3],[-57.6,5.5],[54,5.5],[65,5.3],[67,5.1],[67,0]]),h(Co,[[-74,0],[-73.6,.5],[-71,.72],[-70.7,1.34],[-60,5.22],[-59.2,5.6],[-58.2,5.6],[-58,5.3]]),h(Co,[[34,5.45],[34.2,5.6],[35.7,5.6],[35.9,5.45]]),h(Co,[[64,5.24],[64.3,5.6],[66,5.6],[66.5,5.2],[67,3.85],[70,3.85],[70.4,3.5],[70.4,0]]);let u=new Rr(.0026,.0011,.027,2,5e-4);t(Co,u.rotateX(.055).translate(0,.00655,.0515).rotateY(l).translate(o,c,a),s)}return Array.from(e.values(),({id:s,object:r,pieces:o})=>{let a=Eo(o),l=a.attributes.normal,c=new st(new Float32Array(l.count*3),3);for(let f=0;f<l.count;f++){let d=Math.max(0,l.getY(f)),m=Math.max(0,.6*l.getY(f)+.8*l.getZ(f)),v=Te.smoothstep(-a.attributes.position.getX(f),2.31,2.403);c.setXYZ(f,.22+.17*d,(.22+.74*v)*m,.13+.11*d)}a.setAttribute("incident",c),a.setAttribute("lightuv",new st(new Float32Array(l.count*2),2));let h=i[s];if(s===Jc){let{vertexShader:f,fragmentShader:d,side:m,uniforms:v}=i[id];h=new Ne({vertexShader:f,fragmentShader:d,side:m,uniforms:{...v,base:i[Jc].uniforms.base}})}let u=new Ge(a,h);return u.name=s===nd?"Family | Notepad":"Family | Pens",u.userData.group=7,u.userData.stationery=r,u.userData.brass=s===Co,u})}var od="Merry Christmas! :-) Love, Dad",ad=["M566 888 Q595 819 628 741","M567 781 C585 731 723 700 713 772 C700 863 560 925 546 881 Q543 869 569 862","M762 816 C747 794 703 829 695 860 C686 900 739 850 767 804 Q715 930 809 832","M851 811 C828 790 779 853 796 869 C824 893 925 687 894 704 C876 717 813 894 862 861 Q887 842 902 819"],zy=["M211 224 C183 241 211 264 245 228 C282 189 306 120 311 133 C319 147 262 311 251 304 C244 299 350 144 381 147 C402 149 335 295 347 289 Q421 163 459 139 C476 128 464 159 452 185 C418 258 401 346 464 275","M454 287 C478 275 519 230 493 231 C462 229 421 346 509 277 L548 229 Q552 231 525 297 C557 237 583 215 582 240 Q579 264 610 237 L621 222 Q629 220 599 294 C613 262 660 200 654 234 Q650 260 689 224","M690 222 C678 254 660 297 685 283 Q709 267 735 219 C714 275 679 394 649 364 C627 341 715 303 771 257","M251 398 C287 353 260 322 201 351 C115 392 60 522 143 528 Q197 534 255 458","M230 495 C277 436 338 334 315 341 C292 344 245 467 232 518 C258 473 307 411 284 477 C266 530 301 507 326 477 L354 436 Q358 435 329 508 C350 471 392 402 386 443 Q384 470 427 436","M427 435 Q386 523 429 494 C460 472 490 410 493 432 C493 447 466 434 479 465 C502 509 454 515 451 492 Q474 503 513 467 Q548 428 582 367 C570 383 504 536 556 494 Q580 478 609 431 Q617 419 585 503 C615 450 654 397 631 463 L618 496 C650 435 694 397 668 459 Q642 529 705 460","M760 440 C760 405 711 434 698 475 C685 517 731 486 762 425 Q713 550 798 449 C822 422 829 413 833 422 C834 436 805 430 819 458 C846 509 786 500 792 481 Q807 490 841 468","M441 399 l4 -7","M508 427 Q558 416 616 416","M911 339 Q896 390 874 451","M864 483 q6 -8 4 0 q-3 6 -6 1","M453 606 c9 -10 10 6 2 7 q-8 0 -2 -7","M447 651 c9 -11 11 6 3 7 q-9 1 -3 -7","M483 629 l47 -3","M552 570 C599 594 586 659 540 684","M178 848 C212 855 319 735 265 741 C223 746 234 859 169 900 Q136 920 156 893 C195 847 259 928 315 885","M332 835 C302 804 256 919 311 883 C338 862 340 824 321 827 Q316 846 361 826 Q348 883 355 893 C363 903 420 813 405 818 Q393 846 428 846 C475 827 460 796 432 833 C400 876 418 922 482 856","M487 878 Q490 898 466 920",...ad];function ld(){let i=document.createElement("canvas");i.width=1e3,i.height=1140;let e=i.getContext("2d"),t=document.createElementNS("http://www.w3.org/2000/svg","path"),n=[],s=0,r;for(let h of zy){t.setAttribute("d",h);let u=t.getTotalLength(),f=Math.ceil(u/2),d=[];for(let p=0;p<=f;p++)d.push(t.getPointAtLength(u*p/f));let m=d[0],v=r?Math.hypot(r.x-m.x,r.y-m.y):0,g=s+Math.min(370,60+v*.45);s=g+Math.max(62,u*.91),n.push({start:g,end:s,points:d}),r=d[f]}let o=0,a=0;function l(h){e.clearRect(0,0,1e3,1140),e.lineCap="round",e.strokeStyle=h,o=a=0}function c(h){for(;o<n.length;){let{start:u,end:f,points:d}=n[o],m=d.length-1;if(h<u){let g=n[o-1],p=g?g.points.at(-1):d[0],w=d[0],x=Math.max(0,(h-(g?.end||0))/(u-(g?.end||0))),y=x*x*(3-2*x),S=Math.sin(Math.PI*x);return{x:p.x+(w.x-p.x)*y,y:p.y+(w.y-p.y)*y-13*S,lift:S}}let v=Math.min(m,Math.floor(m*(h-u)/(f-u)));for(;a<v;){let g=d[a++],p=d[a];e.lineWidth=6.2+1.1*(p.y-g.y)+.38*Math.sin(a*.21),e.beginPath(),e.moveTo(g.x,g.y),e.lineTo(p.x,p.y),e.stroke()}if(v<m)return{x:d[a].x,y:d[a].y,lift:0};o++,a=0}return{x:r.x,y:r.y,lift:0}}return{sheet:i,trace:c,reset:l,duration:s}}var cd=`varying vec3 p;
varying vec3 n;
uniform sampler2D ink;
uniform float night;
uniform float lift;
uniform vec3 nib;
uniform vec3 axis;
uniform vec3 finish;
uniform float gold;

float noiseAt(vec2 q){
  vec3 v=fract(vec3(floor(q).xyx)*vec3(.11369,.13787,.16731));
  v+=dot(v,v.yzx+19.19);
  return fract((v.x+v.y)*v.z);
}

void main(){
  vec3 normal=normalize(n);
  vec3 light=normalize(vec3(-.54,.74,.88));
  vec3 color;
#ifdef PAPER
  vec2 st=p.xy/vec2(100.,114.)+.5;
  vec4 mark=texture2D(ink,st);
  float fiber=noiseAt(st*vec2(830.,950.))-.5;
  float pulp=noiseAt(st*vec2(1710.,560.))-.5;
  float soft=.87+.11*st.y-.052*st.x+.038*sin(4.*st.x+2.*st.y);
  color=vec3(.738,.874,.394)*soft+vec3(.071*fiber+.034*pulp);
  // The front edge shows stacked sheets rather than a solid green block.
  if(p.z<-.15){
    float rows=.5+.5*sin(31.4*p.z);
    color*=.73+.08*rows;
  }
  #ifdef LOOSE
  // Keep the writing legible when the full sheet occupies only a few
  // dozen pixels. The desk lighting stays fixed as the reader moves.
  color=mix(color,mark.rgb,min(1.,mark.a*1.44));
  color*=mix(.73+.14*st.y+.06*st.x,1.,lift);
  color*=mix(vec3(1.),vec3(.77,.73,.61),night*(1.-lift));
  #else
  if(p.z>-.01)color=mix(color,mark.rgb,mark.a);
  color*=.58+.59*max(0.,dot(light,normal));
  // Project the shaft from its actual height. The tip is sharp and the
  // shadow fans out as the barrel rises from the sheet.
  vec2 slope=vec2(.47,-.68);
  vec2 ray=axis.xy+axis.z*slope;
  vec2 delta=p.xy-nib.xy-slope*nib.z;
  float along=clamp(dot(delta,ray)/max(.01,dot(ray,ray)),0.,144.);
  float high=max(0.,nib.z+axis.z*along);
  float radius=min(.58+along*.33,5.6);
  float blur=1.2+high*.52;
  float width=length(delta-ray*along);
  float shade=(1.-smoothstep(max(0.,radius-blur),radius+blur,width))*radius/(radius+.56*blur);
  float contact=exp(-length(p.xy-nib.xy)*.72-.44*nib.z);
  color*=1.-.41*shade-.39*contact;
  #endif
#else
  // Long window reflections follow the round lacquer and brass as it tilts.
  vec3 r=reflect(vec3(0.,0.,-1.),normal);
  float diffuse=max(0.,dot(normal,light));
  float rim=1.-abs(normal.z);
  float band=smoothstep(.74,.99,dot(r,normalize(vec3(-.47,.81,.34))));
  float shine=pow(max(0.,dot(r,light)),24.);
  float edge=smoothstep(.56,.83,r.y)*.43+.24*pow(rim,2.);
  color=finish*(.48+.67*diffuse)+vec3(.82,.91,1.)*(.26*band+.34*shine+.25*edge);
  if(gold>.5){
    float stripe=sin(7.*r.y+2.*r.x);
    color=vec3(.94,.658,.275)*(.64+.24*diffuse+.18*stripe+.16*r.x);
    color+=vec3(1.,.947,.72)*(.45*band+.82*shine+.55*edge);
  }
#endif
  gl_FragColor=vec4(color*mix(vec3(1.),vec3(.98,.845,.699),night),1.);
}
`;var ds=i=>document.getElementById(i),hd=Te.smootherstep,om=`
 varying vec3 p;
 varying vec3 n;
 void main(){
   p=position;n=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;function am({camera:i,renderer:e,meshes:t,stop:n,freeze:s,queue:r,reduce:o,night:a}){let l=ds("note"),c=ds("noteActions"),h=ds("writeAgain"),u=t.filter($=>$.userData.stationery),f=new os,d=new Vs,m=new At(4,4,{generateMipmaps:!0,minFilter:sn,depthBuffer:!1}),v={value:0},g=new Ge(new mt(2,2),new Ne({uniforms:{photo:{value:m.texture},lift:v},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D photo;uniform float lift;varying vec2 st;
     void main(){
       vec3 room=textureLod(photo,st,4.4*lift).rgb;
       float edge=dot(st-.5,st-.5);
       gl_FragColor=vec4(room*mix(1.,.52-.55*edge,lift),1.);
     }`}));g.frustumCulled=!1,g.renderOrder=-10,f.add(g);let p=new P,w=new P,x=new P(0,1,0),y=new Fn(document.createElement("canvas"));y.generateMipmaps=!1,y.minFilter=en;let S={};for(let $ of u){let Q=$.userData.stationery,ne=Xs[Q],ae=ne?Ra(ne):Pr,ve=ne?new Je().setFromEuler(new Mt(Math.PI/2,ne.angle,0,"YXZ")):im;if(!S[Q]){let qe=new ci;S[Q]={group:qe,anchor:ae,rotation:ve},f.add(qe)}let de=$.geometry.clone().translate(-ae.x,-ae.y,-ae.z).applyQuaternion(ve.clone().invert()).scale(1e3,1e3,1e3),xe=new Ne({vertexShader:om,fragmentShader:cd,defines:ne?{}:{PAPER:1},uniforms:{ink:{value:y},nib:{value:p},axis:{value:w},night:a,gold:{value:$.userData.brass?1:0},finish:{value:Q==="burgundy"?new P(.54,.12,.235):new P(.094,.105,.128)}}});S[Q].group.add(new Ge(de,xe))}let M=new Fn(document.createElement("canvas"));M.anisotropy=4;let E=new mt(100,114,16,16),A=E.attributes.position;for(let $=0;$<A.count;$++){let Q=Math.max(0,(A.getX($)-A.getY($)-72)/35);A.setZ($,2.8*Q*Q)}E.computeVertexNormals();let b=new Ne({vertexShader:om,fragmentShader:cd,defines:{PAPER:1,LOOSE:1},uniforms:{ink:{value:M},night:a,lift:v}}),_=new Ge(E,b);_.position.copy(sd),_.quaternion.copy(rd),_.scale.setScalar(.001),_.name="Family | Christmas note",_.visible=!1,u.find($=>$.userData.stationery==="pad").add(_);let R=new Ge(E,b);S.sheet={group:R,anchor:sd,rotation:rd},f.add(R);let D=S.pad.group.children[0].material.uniforms.ink,k="dox16.christmasNote.pen",z,L,F,N,G,Z,H,O,q,ue,Me,K=!1;function le(){let $=M.image;$.width=z.sheet.width,$.height=z.sheet.height,$.getContext("2d").drawImage(z.sheet,0,0),M.needsUpdate=!0,K=!0}try{let $=localStorage.getItem(k);Object.hasOwn(Xs,$)&&(z=ld(),z.reset(Xs[$].ink),z.trace(1/0),le(),_.visible=!0)}catch{}function oe($=!1){z??=ld(),y.image=z.sheet,z.reset(Xs[L].ink),y.needsUpdate=!0,O=!1,q=!1,G=!0,Me=0,F=$?z.duration+950:0,h.disabled=!1,h.textContent="Finish now",ds("noteText").textContent=""}function Ce($="black"){if(!l.open){n(),ue=$==="sheet",L=$==="pad"?"black":$;for(let[Q,{group:ne}]of Object.entries(S))ne.visible=Q===L||!ue&&Q==="pad";for(let Q of u)Q.visible=!S[Q.userData.stationery].group.visible;_.visible=!1,H=o.matches?1:0,Z=!1,N=!0,h.hidden=ue,ue?(q=!0,G=!0,ds("noteText").textContent=od):(D.value=y,oe(o.matches)),document.body.classList.add("writing"),l.showModal(),ds("putNoteBack").focus({preventScroll:!0})}}function Pe(){if(l.open){for(let $ of u)$.visible=!0;_.visible=K,v.value=0,document.body.classList.remove("writing"),l.close(),m.setSize(4,4),r()}}function $e(){if(!Z){if(o.matches){Pe();return}O&&!ue&&(D.value=null,R.visible=!0),Z=!0,h.disabled=!0}}ds("pickPen").onclick=()=>Ce(),ds("putNoteBack").onclick=$e,h.onclick=()=>{q?oe():F=z.duration+950},l.oncancel=$=>{$.preventDefault(),$e()};function Ze($,Q,ne,ae){let{anchor:ve,group:de}=$,xe=ve.clone().project(i),qe=-ve.clone().applyMatrix4(i.matrixWorldInverse).z,je=innerHeight*i.projectionMatrix.elements[5]/(2e3*Math.max(.03,qe)),U=v.value;de.position.set(xe.x*innerWidth/2,xe.y*innerHeight/2,0).lerp(Q,U),de.position.y+=innerHeight*.06*Math.sin(Math.PI*U),de.quaternion.copy(i.quaternion).invert().multiply($.rotation).slerp(ne,U),de.scale.setScalar(Te.lerp(je,ae,U))}function B($){if(N){let C=Math.min(1600,Math.ceil(innerWidth*e.getPixelRatio()));m.setSize(C,Math.max(1,Math.round(C*innerHeight/innerWidth))),s(m);let W=innerWidth/2,ie=innerHeight/2;Object.assign(d,{left:-W,right:W,bottom:-ie,top:ie,near:1,far:1e4}),d.position.z=5e3,d.updateProjectionMatrix(),N=!1,G=!0}if(q&&!ue&&!Z&&(Me+=$,Me>=2.5&&($e(),!l.open))||!G&&q&&!Z&&H===1)return;if(G=!1,H=Te.clamp(H+$*(Z?-1.55:1.8),0,1),Z&&H===0){Pe();return}v.value=hd(H,0,1);let Q=c.getBoundingClientRect().top,ne=new Je().setFromEuler(new Mt(-.145,.028,.034));if(ue){let C=Math.min(innerWidth/112,Math.max(1,Q-30)/128,7.8);Ze(S.sheet,new P(0,(innerHeight-Q)*.5,0),ne,C),e.render(f,d);return}H===1&&!q&&!Z&&(F+=$*1e3);let ae=F-170,ve=z.trace(Math.max(ae,0));if(!O&&ae>=z.duration){O=!0,le();try{localStorage.setItem(k,L)}catch{}}q||(y.needsUpdate=!0);let de=hd(ae-z.duration,100,760),xe=Math.min(innerWidth/(114+24*de),Math.max(1,Q-30)/128,7.8),qe=new P(-13*xe*de,(innerHeight-Q)*.5,0);if(Ze(S.pad,qe,ne,xe),R.visible){Ze(S.sheet,qe,ne,xe);let C=Math.sin(Math.PI*v.value);R.position.y+=10*xe*C,R.position.z+=xe*(.3+28*C)}p.set(ve.x/10-50,57-ve.y/10,ve.lift*4+8*(1-hd(ae,-170,0))),p.lerp(new P(60,-54,6),de),p.z+=Math.sin(de*Math.PI)*18,w.set(.65-.0019*p.x,-.29+.0015*p.y+.04*Math.sin(ae*.002),.74).lerp(new P(.09,.595,.798),de).normalize();let je=new Je().setFromUnitVectors(x,w);je.multiply(new Je().setFromAxisAngle(x,Math.PI-.4));let U=p.clone().multiplyScalar(xe).applyQuaternion(ne).add(qe);Ze(S[L],U,ne.clone().multiply(je),xe),e.render(f,d),!q&&de===1&&H===1&&(q=!0,h.textContent="Write again",ds("noteText").textContent=od)}return{sheet:_,open:Ce,close:Pe,paint:B,resize(){N=!0},get active(){return l.open}}}function cm(){let i=new P(-5.419,1.49,-3.376),e=new P(-5.675,1.492,-3.985),t=new Ve().lookAt(i,e,new P(0,1,0));return[i.toArray(),new Je().setFromRotationMatrix(t).toArray(),.394]}function Oy(i){let e=i.sampleRate,t=i.createBuffer(1,Math.ceil(3.5*e),e),n=t.getChannelData(0),s=[[491,.057,.44],[968,.125,.54],[970.1,.057,.46],[1166,.042,.35],[1453,.026,.27],[1987,.091,.32],[1991,.046,.29],[2634,.042,.17],[3075,.056,.12],[3907,.035,.087],[4876,.021,.057],[6251,.016,.027]];for(let[r,o,a]of s){let l=2*Math.PI*r/e,c=Math.exp(-1/(e*a)),h=Math.min(n.length,Math.ceil(e*a*8)),u=o;for(let f=0;f<h;f++,u*=c)n[f]+=u*Math.sin(f*l)}for(let r=0;r<e*.04;r++){let o=r/e;n[r]+=(.073*Math.sin(2*Math.PI*338*o)+.1*(Math.random()-.5))*Math.exp(-o/.005),n[r]*=Math.min(1,o/.0012)}for(let[r,o]of[[.011,.14],[.019,-.091],[.032,.073],[.057,.045]]){let a=Math.round(r*e);for(let l=n.length-1;l>=a;l--)n[l]+=o*n[l-a]}for(let r=1;r<e*.04;r++)n[n.length-r]*=r/(e*.04);return t}var Vi,lm,Pa=new Set;async function hm(){(!Vi||Vi.state==="closed")&&(Vi=new AudioContext({latencyHint:"interactive"}),lm=Oy(Vi)),Vi.state!=="running"&&await Vi.resume();let i=Vi.createBufferSource(),e=Vi.createGain();e.gain.value=.74;let t=Vi.currentTime;if(Pa.size>=3){let s=Pa.values().next().value;s.level.gain.setTargetAtTime(0,t,.009),s.source.stop(t+.06),Pa.delete(s)}let n={source:i,level:e};Pa.add(n),i.buffer=lm,i.connect(e).connect(Vi.destination),i.onended=()=>Pa.delete(n),i.start(t)}function um(i,e){let t=e.filter(p=>p.name==="Kitchen | Ships bell"),n=e.filter(p=>p.isMesh&&p.userData.group<=10&&!p.material.transparent&&!t.includes(p)),s=new Mn,r=new P(-5.686044,1.478,-3.98525),o=new P,a=t.map(({geometry:p,material:w})=>{let{position:x,normal:y}=p.attributes,S=w.uniforms.id.value===89,M=[];for(let E=0;E<x.count;E++){let A=x.getX(E),b=x.getY(E);if(x.getZ(E)<-4.04||!S&&b>1.534)continue;let T=S?b<1.46:b<1.44;M.push({i:E,x:A,y:b,nx:y.getX(E),ny:y.getY(E),tongue:T})}return p.boundingSphere.radius+=.04,x.setUsage(Ws),y.setUsage(Ws),{p:x,n:y,vertices:M}});function l(p){if(i.position.y>2.75||i.position.z<-4.11)return!1;function w(E,A){s.setFromCamera({x:E*2/innerWidth-1,y:1-A*2/innerHeight},i);let b=s.intersectObjects(t,!1)[0];if(!b)return!1;s.far=b.distance-5e-4;let _=s.intersectObjects(n,!1).length>0;return s.far=1/0,!_}if(w(p.clientX,p.clientY))return!0;let x=innerHeight*i.projectionMatrix.elements[5]/(2*r.distanceTo(i.position));if(p.pointerType!=="touch"||x*.1>60)return!1;o.copy(r).project(i);let y=(1+o.x)*innerWidth/2-p.clientX,S=(1-o.y)*innerHeight/2-p.clientY,M=Math.min(1,10/Math.max(1,Math.hypot(y,S)));return w(p.clientX+y*M,p.clientY+S*M)}let c=null,h=1,u=0,f=0,d,m;function v(){d=u,m=f,h=-h,c=performance.now()}function g(p){if(c===null)return!1;let w=Math.max(0,(p-c)/1e3);w>=1.9?(c=null,u=f=0):(u=Math.exp(-3.6*w)*(d*Math.cos(12*w)+h*.2*Math.sin(12*w)),f=Math.exp(-4.2*w)*(m*Math.cos(18*w)+h*.42*Math.sin(18*w)));let x=Math.cos(u),y=Math.sin(u),S=Math.cos(f),M=Math.sin(f);for(let{p:E,n:A,vertices:b}of a){for(let{i:_,x:T,y:R,nx:D,ny:k,tongue:z}of b){let L=z?S:x,F=z?M:y,N=T-r.x,G=R-1.5444;E.setX(_,T+(L-1)*N-F*G),E.setY(_,R+F*N+(L-1)*G),A.setX(_,L*D-F*k),A.setY(_,F*D+L*k)}E.needsUpdate=A.needsUpdate=!0}return!0}return{hit:l,swing:v,update:g}}function dm(i,e,[t,n,s]){let r=e.getBoundingClientRect(),o=Math.min(r.height,r.width/1.5),a=i.clientX-r.left-r.width/2,l=i.clientY-r.top-r.height/2;if(Math.abs(a)>.75*o||Math.abs(l)>.5*o)return!1;let c=new Je().fromArray(n).invert(),h=new P(-5.686044,1.48,-3.98525).sub(new P().fromArray(t)).applyQuaternion(c),u=-.5*o/(Math.tan(s/2)*h.z),f=a-h.x*u,d=l+h.y*u,m=(v,g,p)=>Math.hypot(f/Math.max(11,u*g),(d-v*u)/Math.max(14,u*p))<=1;return m(-.027,.029,.053)||m(.022,.052,.025)||m(.05,.013,.018)}function fm(){let i=new P(-6.43,.936,-7.39),e=new P(-6.598,.804,-8.15),t=new Ve().lookAt(i,e,new P(0,1,0));return[i.toArray(),new Je().setFromRotationMatrix(t).toArray(),.528]}function ud(i,e,t,n,s,r,o){let a=new Ni,l=i/2,c=e/2;return a.moveTo(-l+t,-c),a.lineTo(l-t,-c).quadraticCurveTo(l,-c,l,-c+t),a.lineTo(l,c-t).quadraticCurveTo(l,c,l-t,c),a.lineTo(-l+t,c).quadraticCurveTo(-l,c,-l,c-t),a.lineTo(-l,-c+t).quadraticCurveTo(-l,-c,-l+t,-c),{shape:a,project(h,u){let f=Te.clamp(.5+h/i,0,1),d=Te.clamp(.5-u/e,0,1);return[0,1].map(m=>(1-d)*((1-f)*n[m]+f*s[m])+d*((1-f)*o[m]+f*r[m]))}}}function pm(i,e,t){let n=new Ni,s=.098;for(let r of t){let o=r.map((a,l)=>s*(l%2?e-a:a-i));o.length===2&&n.moveTo(...o),o.length===4&&n.quadraticCurveTo(...o),o.length===6&&n.bezierCurveTo(...o)}return n.closePath(),{shape:n,project:(r,o)=>[992+i+r/s,688+e-o/s]}}function Vy(){return pm(210,1164,[[68,998],[40,906,91,945,124,951],[141,954,159,935,216,939],[281,942,300,976,325,983],[354,990,392,973,396,1004],[397,1016,376,1034,376,1049],[407,1152,324,1366,252,1390],[233,1399,177,1375,105,1373],[56,1369,22,1291,22,1170],[22,1095,33,1053,68,998]])}function Gy(){return pm(376,447,[[307,171],[301,122,284,77],[399,29,396,84,434,136],[450,143,465,144],[554,31,563,20,673,26],[683,151,572,137,558,186],[582,194,604,207],[749,138,760,391,684,516],[635,469,673,401,680,317],[668,335,646,390],[631,475,582,557,532,619],[531,672,490,715,512,789],[521,826,528,851,515,871],[422,800,385,771,420,692],[366,703,303,693],[282,727,319,762],[247,744,265,674],[229,649,201,607],[175,715,29,680,20,639],[23,613,83,610,111,584],[129,553,147,519,178,500],[156,351,243,227,307,171]])}function Hy(){let i=new mt(2,2,40,40),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=n*Math.sqrt(1-s*s/2),o=s*Math.sqrt(1-n*n/2);e.setXYZ(t,18.8*r,26.4*o,9.2*Math.sqrt(Math.max(0,1-r*r-o*o))-.15)}return i.rotateZ(-.47).translate(3.1,2.1,0),i.computeVertexNormals(),i}function Wy(i,e,t){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");s.translate(128,128),s.scale(2,-2),s.rotate(e),s.beginPath();for(let a of i.getPoints(10))s.lineTo(a.x,a.y);s.closePath(),s.shadowColor="rgba(25,15,10,.46)",s.shadowOffsetX=t*.56,s.shadowOffsetY=t,s.shadowBlur=t*1.8,s.fill();let r=new rs({map:new Fn(n),transparent:!0,depthWrite:!1}),o=new Ge(new mt(128,128),r);return o.rotation.z=-e,o}function Xy(i,e){return new Ne({uniforms:{faces:{value:e},isNight:i.isNight,secondary:i.secondary,bathPlane:i.bathPlane},vertexShader:`
      varying vec2 st;
      varying vec3 wp,axis;
      void main(){
        st=uv;
        wp=(modelMatrix*vec4(position,1.)).xyz;
        axis=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:`
      uniform sampler2D faces;
      uniform float isNight,secondary;
      uniform vec2 bathPlane;
      varying vec2 st;
      varying vec3 wp,axis;
      void main(){
        if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
        vec3 n=normalize(axis);
        vec3 view=normalize(cameraPosition-wp);
        vec3 light=normalize(vec3(-.76,1.,.89));
        vec3 ink=texture2D(faces,st).rgb;
        float front=smoothstep(.02,.58,n.z);
        vec3 color=mix(vec3(.105,.095,.083)+ink*.16,ink,front);
        float shine=pow(max(dot(n,normalize(view+light)),0.),38.);
        color=color*(.59+.27*max(dot(n,light),0.))+.098*shine+.015;
        color*=mix(vec3(1.,.982,.972),vec3(.86,.655,.46),isNight);
        if(secondary>2.5)color*=.5;
        gl_FragColor=vec4(color,1.);
      }`})}function mm(i,e){let t=Xy(i,e);function n(s,{shape:r,project:o},a,l,c,h,u){let d=new mr(r,{depth:h-.86,curveSegments:9,bevelThickness:.43,bevelSize:.43,bevelSegments:3});d.translate(0,0,.43);function m(g){let{position:p,uv:w}=g.attributes;for(let x=0;x<p.count;x++){let[y,S]=o(p.getX(x),p.getY(x));w.setXY(x,y/e.image.width,S/e.image.height)}return new Ge(g,t)}let v=m(d);return v.name="Kitchen | "+s,v.userData.group=8,v.position.set(a,l,-8.15225),v.rotation.z=Te.degToRad(c),v.scale.setScalar(.001),v.add(Wy(r,v.rotation.z,h)),u&&v.add(m(u.translate(0,0,h))),v}return[n("YAY! SCIENCE!",ud(86,49,2.5,[425,30],[960,712],[571,1007],[34,319]),-6.818,.901,-23,2.5),n("Sea turtle photograph",ud(85,59,1,[1025,60],[1880,25],[1928,619],[1060,663]),-6.52,.854,5,3.3),n("YAY! GEEKS!",ud(88,49,2.6,[26,1164],[928,1076],[970,1588],[62,1679]),-6.735,.708,11,2.5),n("Pink owl",Vy(),-6.667,.768,19,3.1),n("Spotted turtle",Gy(),-6.414,.747,-12,5.5,Hy())]}var gm="Do your homework! - Dad";function vm(){let i=new P(-5.394,1.363,-3.375),e=new P(-5.787,1.343,-4.046),t=new Ve().lookAt(i,e,new P(0,1,0));return[i.toArray(),new Je().setFromRotationMatrix(t).toArray(),.354]}function qy(){let i=document.createElement("canvas");i.width=1360,i.height=1560;let e=i.getContext("2d");e.scale(2,2),e.fillStyle="#fff",e.fillRect(0,0,680,780),e.translate(41,35),e.scale(.88,.88),e.strokeStyle="#172479",e.lineCap="round",e.lineJoin="round";function t(r,o=6.8){e.lineWidth=o,e.stroke(new Path2D(r))}function n(r,o,a){e.save(),e.translate(r,o),e.scale(.456,.456),e.translate(-545,-882);for(let l of ad.slice(0,a))t(l,15.2);e.restore()}n(125,236,2),t("M246 192 C229 174 195 237 224 232 C244 228 262 178 239 194 Q240 208 263 198"),t("M315 187 C302 207 288 253 332 203 L344 184 C331 217 304 290 285 272 C269 255 339 222 359 199"),t("M385 185 C365 170 336 235 368 224 C389 217 395 173 377 186 Q380 201 403 190"),t("M409 183 C383 234 403 239 435 189 L440 181 Q418 242 458 199"),t("M464 181 Q457 204 449 221 C459 201 483 166 486 182 Q485 196 504 182"),t("M95 376 C109 343 151 275 133 292 C123 300 102 351 94 378 C115 343 148 319 131 356 Q119 390 156 354"),t("M181 334 C165 319 130 390 166 374 C184 366 195 323 176 334 Q172 348 202 338"),t("M205 332 L191 373 C217 330 241 312 219 370 C248 319 267 318 252 355 Q243 383 281 348"),t("M278 353 C311 352 317 318 294 331 C271 345 269 398 328 341"),t("M334 328 Q315 401 352 343 L361 327 C344 383 373 366 390 326 Q392 343 411 331"),t("M433 325 C415 306 382 374 415 362 C433 354 445 313 425 324 Q429 337 455 325"),t("M460 322 Q453 343 445 361 C463 329 480 305 483 321 Q484 334 497 322"),t("M493 358 C508 324 543 260 529 274 C519 281 501 336 492 357 M499 344 Q514 326 536 315 M509 336 Q522 373 548 344"),t("M585 273 C581 290 573 315 566 330 M559 351 q-3 6 1 3 l2 -4",7.4),t("M328 517 Q343 516 361 514",6.4),n(384,535,4);let s=new Fn(i);return s.anisotropy=4,s}function xm(i,e){let{position:t,normal:n,uv:s}=i.attributes;for(let r=0;r<t.count;r++)t.getY(r)>1.28&&t.getZ(r)>-4.046&&n.getZ(r)>.99?s.setXY(r,1024*(t.getX(r)+5.793249)/.067361,1024*(t.getY(r)-1.28122)/.077083):s.setXY(r,0,0);e.uniforms.image.value=qy()}var ms=i=>new P(2088.25-4.17,i-.5212,1376.7-4.46);var eh=new P(-5.55,1.45,.28),Yy=ms(70),Zy=ms(220),fd=ms(192),$c=new ma,dd=new P,fs=new P,Ro=new P,ym=new Uint8Array(4);function gd(i){let r=i%90,o=r<45?Math.min(41,r):Math.max(0,41-(r-45)),a=520*.3048/36;return o<5?a*o*o/10:o>36?a*(36-(41-o)**2/10):a*(o-5/2)}function _m(i){let e=new Mt().setFromQuaternion(i.quaternion,"YXZ"),t=Math.atan2(i.position.x-fd.x,i.position.z-fd.z),n=Math.atan(.72*i.aspect*Math.tan(Te.degToRad(i.getEffectiveFOV()/2)));e.y>t+n&&(e.y=t+n,i.quaternion.setFromEuler(e))}function Qc(i,e,t){return t.copy(e).applyMatrix4(i.matrixWorldInverse),t.z>=0?!1:(t.applyMatrix4(i.projectionMatrix),t.set((1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5,0),!0)}function jy(i,e){if(!Qc(e,Yy,$c.start)||!Qc(e,Zy,$c.end))return!1;fs.set(i.clientX,i.clientY,0),$c.closestPointToPoint(fs,!0,Ro);let t=$c.distance()/150,n=i.pointerType==="touch"?21:8;return!(fs.distanceTo(Ro)>n+22*t||(Qc(e,fd,dd),fs.distanceTo(Ro)>n+6*t&&Math.hypot((fs.x-dd.x)/(n+22*t),(fs.y-dd.y)/(n+10*t))>1))}var bm=new P(-652.3-4.17,15.5-.5212,288-4.46),ps=16384/(2*Math.PI),pd=(i,e,t)=>{let n=(i-16384)/ps;return new P(t*Math.sin(n)-4.17,t*Math.tan(e/ps)-.5212,-t*Math.cos(n)-4.46)},Mm=pd(8901,12,754),mi="Sleepless in Seattle",th={"Queen Anne Hill":i=>Ia(i,pd(7270,157,660),14.8),"Westlake marinas":i=>Ia(i,pd(8650,99,704),10.6),[mi]:i=>Ia(i,Mm,1.03)},Ky=[[8873,8919,13],[8887,8911,19],[8898,8909,24]],Gi=new P,Jy=[[10665,11708,19],[10712,10947,57],[11100,11140,91],[11131,11196,109],[11158,11171,130],[11196,11284,75],[11228,11244,97],[11383,11438,53],[11533,11708,56]],wm=new P(-803.3-4.17,29-.5212,1228.7-4.46),md=[];for(let i=-45;i<=65;i++){let e=i*7.62,t=Math.abs(i),n=Math.hypot(803.3+e,1228.7),s=8192+ps*Math.atan2(803.3+e,1228.7),r=52.1-.025*e,o=i<0?12:14,a=t<=16?(t-3)/13:1-(t-16)/o,l=i>39?2:i<-36?6:(t<=16?7:9)+(t<=16?27.5:25.5)*Math.max(0,a)**2,c=h=>ps*Math.atan2(h,n);md.push([s-12,s+12,c(r+3.2),c(r-l-1.2)]),[-36,-28,-16,16,30,39].includes(i)&&md.push([s-11,s+11,c(r-l+3),c(t===16?1:10)])}function $y(i,e){let t=innerWidth,n=innerHeight;if(Gi.set(2*i.clientX/t-1,1-2*i.clientY/n,.5).unproject(e).sub(e.position).normalize(),Gi.x>=0||Gi.z<=0)return!1;let s=e.position.x+4.17,r=e.position.z+4.46,o=Math.hypot(Gi.x,Gi.z),a=Gi.x/o,l=Gi.z/o,c=l>-a*2.85,h=l>-a*.92,u=c?754:h?1468:705,f=s*a+r*l,d=s*l-r*a,m=Math.sqrt(u*u-d*d)-f,v=16384+ps*Math.atan2(s+a*m,-r-l*m),g=ps*Math.atan2(e.position.y+.5212+m*Gi.y/o,u),p=(i.pointerType==="touch"?21:8)*2*ps/(n*e.projectionMatrix.elements[5]),w=c?Ky:h?md:Jy;if(v<w[0][0]-p||v>(c?8919:w.at(-1)[1])+p||g<-p||g>132+p)return!1;let x=1/0,y,S;for(let[A,b,_,T=1]of w){let R=Te.clamp(v,A,b),D=Te.clamp(g,T,_),k=(v-R)**2+(g-D)**2;k<x&&(x=k,y=R,S=D)}if(x>p*p)return!1;fs.set(i.clientX,i.clientY,0);let M=(y-16384)/ps,E=u*Math.tan(S/ps);return Gi.set(u*Math.sin(M)-4.17,E-.5212,-u*Math.cos(M)-4.46),Qc(e,Gi,Ro)?c?mi:h?"Aurora Bridge":"Gas Works Park":!1}function Sm(i,e,t,n){let s=jy(i,e)?"Space Needle":$y(i,e);if(!s)return null;function r(o){let a=Math.floor(o.x*n.width/innerWidth),l=Math.floor(o.y*n.height/innerHeight);return a<0||a>=n.width||l<0||l>=n.height?!1:(t.readRenderTargetPixels(n,a,n.height-1-l,1,1,ym),ym[3]<250)}return r(fs)&&(fs.distanceToSquared(Ro)<.25||r(Ro))?s:null}function Ia(i,e,t){let n=new Ve().lookAt(new P().fromArray(i),e,new P(0,1,0));return[i,new Je().setFromRotationMatrix(n).toArray(),Te.degToRad(t)]}var Tm=i=>Ia(i,bm,12.8),Am=i=>Ia(i,wm,12.4);function Em(i,e){let t=i.quaternion.clone(),n=i.getEffectiveFOV(),s=e==="Gas Works Park",r=e==="Aurora Bridge",o=e===mi,a=o?Math.min(1,i.aspect/1.25):1,l=o?1.03:r?Math.min(Math.max(4.55,9.85/i.aspect),n*.51):s?Math.min(Math.max(4.35,4.55/i.aspect),n*.64):Math.min(6.4,n*.48),c=Math.min(69+2501.22*Math.tan(Te.degToRad(l/2)),Te.lerp(192,145,Te.smoothstep(l,2.8,6.4))),h=new Ve().lookAt(i.position,o?Mm:r?wm:s?bm:ms(c),i.up),u=new Je().setFromRotationMatrix(h),f=Math.tan(Te.degToRad(l/2))/Math.tan(Te.degToRad(n/2)),d=performance.now();return m=>{let v=Te.smoothstep(m-d,0,510);return i.quaternion.slerpQuaternions(t,u,1-(1-v)**2),i.fov=l,i.zoom=f**(1-v)*a**v,i.updateProjectionMatrix(),v<1}}var Qn=[.83,.91,1],Hi=[.28,.64,1],qs=[.14,1,.7],zn=[1,.54,.15],$n=[1,.86,.59],Ys=[1,.11,.27],Da=[.64,.29,1],gs=35.4+551*.3048,vs=35.4+520*.3048,nh=35.4+112*.3048,Qy=9.81,Cm=4.6,e_=i=>Math.max(0,Math.min(i,1));function ih(i,e,t){let n=-Math.expm1(-e.drag*t)/e.drag;return i.x=e.x+e.vx*n+Cm*(t-n),i.y=e.y+e.vy*n+Qy*(n-t)/e.drag,i.z=e.z+e.vz*n,i}function t_(){let i=161231,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=(g,p)=>g+(p-g)*e(),n=[],s=[],r=[],o=(g,p,w,x,y,S,M,E,A,b)=>{let{x:_,y:T,z:R}=p,D={start:g,x:_,y:T,z:R,vx:w,vy:x,vz:y,drag:S,life:M,color:E,size:A,tail:b,seed:e()*100};return n.push(D),D};function a(g,p,w,x,y,S){s.push({start:g,x:p.x,y:p.y,z:p.z,color:w,width:x,life:y,light:S,seed:e()*20})}function l(g,p,w,x){o(g,p,0,0,0,1,.22,w,x,0),a(g,p,w,x*2.1,1.6,.31)}function c(g,p,w,x,y){r.push({time:g,...p,kind:"burst",size:x}),l(g,p,w,x*.64),a(g,p,w,x*1.85,7.4,.16);let S=Math.round(x*(y?2.8:3.8));for(let M=0;M<S;M++){let E=t(0,Math.PI*2),A=t(-1,1),b=x*t(.82,1.65),_=b*Math.sqrt(1-A*A),T=e()<.16?$n:w;o(g+e()*.055,p,_*Math.cos(E),b*A,_*Math.sin(E),t(.74,1.12),y?t(2.2,3.85):t(.84,1.85),T,t(.82,1.76),y?t(.36,.86):t(.06,.24))}}function h(g,p,w,x,y,S,M,E=0,A=!1){r.push({time:g,...p,kind:"launch",size:Math.hypot(w,x,y)});let b=o(g,p,w,x,y,.32,S,M,2.9,.64),_={};for(let T=0;T<52;T++){let R=S*T/52;ih(_,b,R);let D=t(.025,.125);o(g+R,_,w*D+t(-2.6,2.6),x*D+t(-2,2),y*D,1.5,t(.28,1.26),e()<.56?M:$n,t(.49,1.26),.05),T%6===0&&a(g+R,_,M,t(9,19),t(4.5,7),.185)}E&&c(g+S,ih(_,b,S),M,E,A)}function u(g,p,w,x,y,S,M,E=0){let A=p===gs?4:p===vs?17:10;for(let b=-w;b<=w;b++){if(!b&&p!==gs)continue;let _=b/w,T=x*_+t(-.028,.028),R=y*t(.91,1.08),D=g+Math.abs(b)*E,k={x:p===gs?A*_:Math.sign(_)*A,y:p,z:t(-4,5)};Math.abs(b)===1&&l(g,k,M,13),h(D,k,Math.sin(T)*R,Math.cos(T)*R,t(-28,28),S*t(.89,1.12),M)}}function f(g,p,w,x,y=!1){let S=p.length;l(g,{x:0,y:gs,z:0},p[0],17);for(let M=0;M<S;M++){let E=S===1?0:2*M/(S-1)-1;h(g+Math.abs(E)*.23,{x:4*E,y:gs,z:0},E*w,t(73,88)-24*E*E,t(-22,22),t(1.21,1.55),p[M],x*t(.86,1.12),y)}}function d(g,p){for(let w of[-1,1])for(let x=0;x<4;x++){let y=nh+x*23,S={x:w*(10-x*1.55),y,z:3},M=g+x*.14;l(M,S,p,10),h(M,S,w*t(34,48),57-x*6,t(-9,12),1.17,p),h(M+.06,S,w*t(20,32),70-x*6,10,1.36,Qn)}}function m(g){r.push({time:g,x:0,y:vs,z:0,kind:"curtain"});for(let p=0;p<136;p++){let w=t(0,Math.PI*2),x=Math.sin(w),y=Math.cos(w),S=t(9,39);o(g+t(0,.76),{x:16*x,y:vs,z:16*y},S*x,t(2,17),S*y,.59,t(2.1,4.3),e()<.32?$n:zn,t(.75,1.42),.6)}}u(0,gs,5,1.03,89,1.44,Qn),u(0,vs,3,1.32,70,1.23,zn),d(0,Hi),f(.46,[qs,Qn,qs],48,28),u(1.85,vs,3,1.32,59,1.28,Hi,.1),u(3.35,nh,3,.68,85,1.6,Qn,.11),f(3.76,[Hi,Qn,Da,Qn,Hi],66,26),u(6.47,vs,4,1.38,86,1.48,Ys,.12),f(7.14,[Ys,$n,Ys],62,33,!0),m(8.51),d(10.7,zn),u(11.1,gs,6,1.32,81,1.69,zn,.09),f(12.56,[zn,$n,zn],69,31,!0),u(13.98,gs,4,1.19,54,1.36,$n,.083);for(let g=0;g<5;g++){let p=g%2===0?-1:1;h(16.36+.48*g,{x:p*14,y:vs,z:0},p*(74-12*g),69+g*6,0,1.33,[Hi,qs,Da,Ys,Qn][g],24)}u(18.9,nh,4,.89,76,1.6,qs,.09),f(20.22,[qs,Hi,Qn,Hi,qs],73,28),d(22.86,Da),f(23.26,[Da,Ys,Da],59,34),u(25.67,vs,4,1.35,80,1.55,zn,.07),f(26.4,[$n,zn,$n,zn,$n],75,29,!0),m(27.85),u(30.35,nh,4,1.04,93,1.76,Hi,.085),d(30.95,Ys),f(31.32,[Ys,Qn,Ys],64,31),f(32.73,[Hi,qs,Qn,qs,Hi],80,26),d(34.2,zn),u(34.65,vs,5,1.45,89,1.65,$n,.054),u(35.14,gs,6,1.25,100,1.56,Qn),f(35.54,[zn,$n,zn,Qn,zn,$n,zn],84,37,!0),d(36.33,$n),m(36.95);let v=(g,p)=>g.start-p.start;return{sparks:n.sort(v),clouds:s.sort(v),reports:r}}function Rm(){let{sparks:i,clouds:e,reports:t}=t_(),n=32768,s=new uo(new Float32Array(8*n),8).setUsage(Ws),r=new ht;r.setAttribute("position",new Fs(s,3,0)),r.setAttribute("light",new Fs(s,3,3)),r.setAttribute("shape",new Fs(s,2,6));let o=new Ne({transparent:!0,blending:va,depthTest:!1,depthWrite:!1,uniforms:{pixels:{value:1}},vertexShader:`
         uniform float pixels;
         attribute vec3 light;
         attribute vec2 shape;
         varying vec3 energy;
         varying float cloud;
         void main(){
            vec4 eye=modelViewMatrix*vec4(position,1.);
            float d=shape.x*pixels/-eye.z;
            gl_PointSize=max(1.65,d);
            energy=light*min(1.,d/1.65);
            cloud=shape.y;
            if(cloud>0.)energy=mix(energy,vec3(dot(energy,vec3(.25,.55,.2))),.55);
            gl_Position=projectionMatrix*eye;
         }`,fragmentShader:`
         varying vec3 energy;
         varying float cloud;
         float noise(vec2 p){
            vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
            vec4 a=vec4(0.,1.,117.,118.)+i.x+117.*i.y;
            a=fract(sin(a)*4375.3);
            return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);
         }
         void main(){
            vec2 p=gl_PointCoord*2.-1.;
            float d=dot(p,p);
            if(d>1.)discard;
            float w=1.-d;
            if(cloud>0.){
               vec2 q=p*2.4+cloud;
               q+=noise(q+.34);
               w*=.08+.94*noise(q)+.55*noise(2.75*q)+.34*noise(7.7*q);
               w=max(0.,w-.32)*.61;
            }
            gl_FragColor=vec4(energy*w*w,1.);
         }`}),a=new fr(r,o);a.frustumCulled=!1;let l=0;function c(f,d,m,v,g=0){if(v<.003||l>=s.array.length)return;let p=s.array;p[l++]=f.x,p[l++]=f.y,p[l++]=f.z,p[l++]=m[0]*v,p[l++]=m[1]*v,p[l++]=m[2]*v,p[l++]=d,p[l++]=g}let h={};function u(f,d,m){l=0,o.uniforms.pixels.value=d;for(let v of i){let g=f-v.start;if(g<0)break;if(g>=v.life)continue;let p=e_((1-g/v.life)*2.8);if(!v.tail){c(v,v.size*(.7+g*2),v.color,(m?.29:1.5)*p);continue}let w=v.size>2,x=w||m?1:.76+.24*Math.sin(g*39+v.seed),y=p*x*(m?.72:1);c(ih(h,v,g),v.size*1.65,v.color,y*1.22),w&&c(h,2.35,Qn,y*1.5);let S=Math.min(v.tail,g),M=Math.ceil(S*(w?150:32));for(let E=1;E<=M;E++){let A=S*E/M,b=1-A/v.tail;c(ih(h,v,g-A),v.size*(.55+.44*b),v.color,y*b*(w?.83:.51))}}for(let v of e){let g=f-v.start;if(g<0)break;if(g>=v.life)continue;let p=g/v.life;h.x=v.x+g*Cm+Math.sin(v.seed+g)*g*.39,h.y=v.y+g*2.2,h.z=v.z,c(h,v.width*(.48+p*1.72),v.color,v.light*(1-p)**2,v.seed+.1)}s.clearUpdateRanges(),s.addUpdateRange(0,l),s.needsUpdate=l>0,r.setDrawRange(0,l/8)}return{points:a,sample:u,reports:t}}var n_=Math.sqrt(1.4*287.05*(273.15+5)),vd=eh.clone().sub(ms(0)),Im=Math.hypot(vd.x,vd.z);function Pm({time:i,x:e,y:t,z:n}){return i+Math.hypot(e,t-vd.y,Im-n)/n_}function i_(i,e,t){let n=Math.ceil((Math.max(...i.map(Pm))+5)*t),s=[new Float32Array(n),new Float32Array(n)];for(let[r,o]of i.entries()){let{kind:a,size:l,x:c}=o,h=Math.sin((r+1)*123.45),u=a==="burst",f=a==="curtain",d=f?9:u?h<0?3:6:h<0?0:1.5,m=f?2.5:u?3:1.5,v=f?.86:u?.78-.009*(l-28)+.065*h:.58+.14*h,g=f?.038:u?.32*(l/30):.052*(l/75),p=.14+c/Im,w=Math.round(Pm(o)*t);for(let x=0;x<2;x++){let y=g*(1+(x?p:-p)),S=e[x],M=s[x],E=Math.round((d+m)*t)-1;for(let A=w,b=d*t;b<E;A++,b+=v){let _=Math.floor(b);M[A]+=y*(S[_]+(b-_)*(S[_+1]-S[_]))}}}for(let r of s)for(let o=0;o<n;o++)r[o]=.84*Math.tanh(1.65*r[o]);return s}async function s_(i){let e=await fetch(window.fireworkSamples||"assets/fireworks.wav");if(!e.ok)throw Error("Missing firework samples");let t=22050,n=new OfflineAudioContext(2,1,t),s=await n.decodeAudioData(await e.arrayBuffer()),r=i_(i,[s.getChannelData(0),s.getChannelData(1)],t),o=n.createBuffer(2,r[0].length,t);return r.forEach((a,l)=>o.copyToChannel(a,l)),o}function Dm(i){let e,t,n,s,r,o,a=!1;function l(){let d=!a&&e.state==="running";i.querySelector("span").textContent=d?"Mute":"Enable sound",i.title=d?"Mute fireworks":"Hear the fireworks about 7\xBD seconds after each flash",i.classList.toggle("audible",d)}function c(){e&&!a&&e.state!=="running"&&e.resume().catch(l)}function h(d){try{e||(e=new AudioContext,t=e.createGain(),t.connect(e.destination),e.onstatechange=l),c(),l(),i.hidden=!1,s||(s=s_(d).then(m=>{n=m}).catch(m=>{console.warn("Firework audio unavailable",m),s=null,i.hidden=!0}))}catch{i.hidden=!0}}function u(){r&&(r.stop(),r.disconnect(),r=null)}function f(d){if(!n||e.state!=="running"||d>=n.duration)return;let m=e.currentTime;r&&Math.abs(m-o-d)<.15||(u(),o=m-d,r=e.createBufferSource(),r.buffer=n,r.connect(t),r.start(Math.max(m,o),Math.max(0,d)))}return i.onclick=()=>{a=!a&&e.state==="running",t.gain.setTargetAtTime(a?0:1,e.currentTime,.012),c(),l()},{open:h,sync:f,stop:u,unlock:c,close(){u(),e?.state==="running"&&e.suspend().catch(()=>{})}}}var gi=`uniform sampler2D horizon;
uniform sampler2D needleDetail;
uniform float elevatorHeight;
#ifdef NEW_YEAR
uniform float seconds;
#endif
uniform sampler2D parkDetail;
uniform sampler2D auroraDetail;
uniform sampler2D westDetail;
uniform float isNight;
uniform float blueHour;
uniform float interior;
uniform float cut;
uniform float secondary;
uniform vec3 sun;
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunVP;
varying vec3 wp;
const float PI=3.14159265;
const float lakeY=-.5212;
float sat(float v){return clamp(v,0.,1.);}
float shadowAt(highp sampler2DShadow map,mat4 vp,vec3 p,vec3 normal){
    vec3 q=(vp*vec4(p+normal*.009,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    if(edge>.499)return 1.;
    float sum=0.;
    q.z-=.00026;
    vec2 tap=vec2(.00032,.00019);
    for(int k=0;k<4;k++){
        sum+=texture(map,q+vec3(tap,0.));
        tap=vec2(-tap.y,tap.x);
    }
    return mix(.25*sum,1.,smoothstep(.405,.496,edge));
}
float sunlightAt(vec3 p,vec3 normal){return shadowAt(sunDepth,sunVP,p,normal);}
float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
}
vec3 grade(vec3 x){
    // Filmic shoulder with a soft roll-off to paper white
    x=max(x,vec3(.0));
    vec3 c=mix(x, .56+.45*(1.-exp(-max(vec3(.0),x-.56)*2.22)),step(vec3(.56),x));
    vec3 s=1.055*pow(c,vec3(.41666))-.055;
    s=mix(c*12.92,s,step(vec3(.00313),c));
    return clamp(s*1.04-.021,0.,1.);
}
float skyGrain(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
vec3 bankDetail(sampler2D atlas,vec3 base,vec2 pos,vec2 dx,vec2 dy,float halfCore,float extent,float height){
    float middle=clamp(pos.x,-halfCore,halfCore);
    vec2 uv=vec2(.5+(pos.x*2.+middle*6.)/4096.,(pos.y/height+isNight)*.5);
    vec2 gain=vec2(abs(pos.x)<halfCore?32.:8.,480./height);
    vec3 detail=textureGrad(atlas,uv,dx*gain,dy*gain).rgb;
    float fade=smoothstep(0.,36.,extent-abs(pos.x))*smoothstep(0.,28.,pos.y)
               *smoothstep(0.,23.,height-pos.y);
    return mix(base,detail,fade);
}
#ifdef WEST_WATER
vec2 westRipple(vec2 pos);
#endif
// The two reaches overlap by 48 skyline columns. Sample both there so
// filtering across their edges never pulls the opposite shore into view.
vec3 westBank(vec3 base,vec2 pos,vec2 dx,vec2 dy){
    #ifdef WEST_WATER
    if(pos.y<0.)pos+=westRipple(pos);
    #endif
    vec2 p=vec2(pos.x-5392.,320.-pos.y);
    vec2 uv=p*2.+vec2(0.,isNight*1536.);
    vec2 ddx=dx*vec2(8.,.46875),ddy=dy*vec2(8.,.46875);
    vec3 bank=base;
    if(p.x<2040.)bank=textureGrad(westDetail,uv/4096.,ddx,ddy).rgb;
    if(p.x>2008.){
        vec3 north=textureGrad(westDetail,(uv+vec2(-4000.,768.))/4096.,ddx,ddy).rgb;
        bank=p.x>=2040.?north:mix(bank,north,smoothstep(2008.,2040.,p.x));
    }
    float fade=smoothstep(0.,68.,min(p.x,4048.-p.x))*smoothstep(0.,39.,p.y)*smoothstep(0.,28.,384.-p.y);
    vec2 home=vec2(pos.x-8838.,42.-pos.y);
    vec2 edge=min(home,vec2(128.,64.)-home);
    if(min(edge.x,edge.y)>0.){
        vec2 detail=(home*16.+vec2(2048.*isNight,3072.))/4096.;
        vec3 dock=textureGrad(westDetail,detail,8.*ddx,8.*ddy).rgb;
        bank=mix(bank,dock,smoothstep(0.,14.,edge.x)*smoothstep(0.,8.,edge.y));
    }
    return mix(base,bank,fade);
}
// Use the short angular distance across the panorama wrap. An unwrapped
// gradient at the seam would select the coarsest mip in a two-pixel strip.
vec3 skylineSample(vec2 st,vec3 d,float elevation,vec2 horizontal,vec2 offset,float forward,vec2 across){
    vec2 dx=dFdx(st),dy=dFdy(st);
    dx.x-=floor(dx.x+.5);
    dy.x-=floor(dy.x+.5);
    vec3 base=textureGrad(horizon,st,dx,dy).rgb;
    #ifdef NEW_YEAR
    // Grade the haze before adding the separate fine steelwork.
    float altitude=2501.22*d.y/max(.01,length(d.xz));
    vec3 haze=mix(vec3(.075,.104,.18),vec3(.012,.022,.056),smoothstep(35.,380.,altitude));
    base*=mix(vec3(1.),vec3(.61,.76,.99),smoothstep(18.,81.,altitude));
    base=mix(base,haze,smoothstep(69.,208.,altitude));
    #endif
    // Keep the central machinery and trusses at 8x resolution, with the
    // surrounding neighborhood at 2x horizontally. Both day/night pairs
    // include the shore seen through the structures and the first ripples.
    float column=fract(st.x)*16384.;
    float level=640.-st.y*960.;
    if(column>5392.&&column<9440.&&level<320.&&level> -64.)
        base=westBank(base,vec2(column,level),dx,dy);
    vec2 bridge=vec2(column-9688.,st.y*960.-480.);
    if(abs(bridge.x)<448.&&bridge.y>0.&&bridge.y<240.){
        return bankDetail(auroraDetail,base,bridge,dx,dy,192.,448.,240.);
    }
    vec2 park=vec2(column-11200.,st.y*960.-448.);
    if(abs(park.x)<544.&&park.y>0.&&park.y<224.){
        return bankDetail(parkDetail,base,park,dx,dy,160.,544.,224.);
    }
    // The Space Needle stands well behind Westlake. Project it at its
    // own range, and use the nearer city's depth mask in shoreline space.
    const vec2 pixels=vec2(16384.,960.);
    vec2 shore=st*pixels-vec2(5616.,400.);
    if(abs(shore.x)>390.||abs(shore.y-112.)>490.)return base;
    const float range=2501.22;
    float run=sqrt(max(1.,range*range-dot(across,across)))-forward;
    vec2 site=offset+horizontal*run;
    float a=atan(site.x,-site.y);
    float slope=(elevation+run*d.y/max(.0001,length(d.xz)))/range;
    float el=atan(slope);
    vec2 xy=vec2(a,-el)*(16384./(2.*PI))+vec2(-5616.,240.);
    if(abs(xy.x)>31.||abs(xy.y-112.)>111.)return base;

    // Four packed tiles from tools/lake/needle.hpp. Filter premultiplied
    // light and coverage together so narrow beams survive at deck distance.
    vec2 scale=1./vec2(256.,224.);
    vec2 uv=xy*scale+vec2(.125,0.);
    dx*=pixels*scale;dy*=pixels*scale;
    // Preserve the distance fade used by the original three-tile atlas.
    vec2 fadeScale=vec2(4./3.,1.);
    float footprint=max(length(dx*fadeScale),length(dy*fadeScale));
    if(footprint>.14)return base;
    vec3 steel=textureGrad(needleDetail,uv+vec2(isNight*.25,0.),dx,dy).rgb;
    float coverage=textureGrad(needleDetail,uv+vec2(.5,0.),dx,dy).r;

    // The north cab runs about four metres nearer than the stair core.
    // Project its height in metres into the same angular space as the tower.
    if(abs(xy.x-2.)<6.){
        float z=(range-4.)*slope-35.4-elevatorHeight;
        float aa=clamp(112.*(abs(dx.y)+abs(dy.y)),.08,2.);
        if(abs(z)<2.1+aa){
            vec3 track=textureGrad(needleDetail,uv+vec2(.75,0.),dx,dy).rgb;
            float car=1.-smoothstep(2.1-aa,2.1+aa,abs(z));
            float glass=1.-smoothstep(.88-aa,.88+aa,abs(z-.12));
            float cap=smoothstep(1.80-aa,1.80+aa,z);
            float skirt=smoothstep(-1.83-aa,-1.83+aa,z);
            vec3 body=mix(vec3(.99,.64,.10),vec3(.75,.36,.055),isNight);
            vec3 pane=mix(vec3(.11,.18,.23)+.10*z,vec3(1.,.91,.64),isNight);
            vec3 paint=mix(body*(.97+.04*z),vec3(1.,.86,.56),cap);
            paint=mix(vec3(.16,.17,.19),paint,skirt);
            vec3 cab=(track.r+.66*track.g)*mix(paint,pane,glass)
                    +track.b*mix(paint,vec3(.23,.18,.13),glass);
            float opacity=car*dot(track,vec3(1.));
            steel=steel*(1.-opacity)+car*cab;
            coverage+=(1.-coverage)*opacity;
        }
    }
    #ifdef NEW_YEAR
    // Coloured floods on the legs and gallery. Preserve the red beacon.
    float h=slope*range;
    float wash=.5+.5*sin(seconds*1.24+h*.041);
    vec3 lamps=mix(vec3(.43,.62,1.14),vec3(.84,.39,1.1),wash);
    steel*=mix(lamps,vec3(1.),smoothstep(209.,217.,h));
    #endif
    float block=0.;
    if(shore.y>0.){
        bool wide=abs(shore.x)>90.;
        vec2 ratio=vec2(wide?1./12.:1./3.,1.);
        vec2 occ=shore*scale*ratio+vec2(.625,0.);
        occ.y=clamp(occ.y,.01,.99);
        vec2 masks=textureGrad(needleDetail,occ,dx*ratio,dy*ratio).gb;
        block=shore.y>224.?1.:(wide?masks.y:masks.x);
    }
    float edge=min(32.-abs(xy.x),112.-abs(xy.y-112.));
    float blend=smoothstep(1.,7.,edge)*(1.-smoothstep(.051,.14,footprint));
    return base+(steel-base*coverage)*blend*(1.-block);
}
// The Seattle scene was rendered at lake level, azimuth zero due east.
// Trace the waterline around the basin, with a separate reach through
// the ship canal. Use the distance to the first piers, not the tops of
// the hills, when projecting the view from a different deck height.
float bankDistance(vec2 dir){
    float az=degrees(atan(dir.x,-dir.y));
    if(az<0.)az+=360.;
    float r=550.+565.*smoothstep(36.,78.,az);
    r+=170.*smoothstep(76.,91.,az);
    r-=663.*smoothstep(102.,164.,az);
    r+=135.*smoothstep(175.,198.,az);
    r+=680.*smoothstep(197.,214.,az);
    r-=490.*smoothstep(214.,227.,az);
    r-=326.*smoothstep(227.,244.,az);
    r+=315.*smoothstep(250.,269.,az);
    r=mix(r,754.,smoothstep(190.,194.,az)*(1.-smoothstep(197.,200.,az)));
    r=mix(r,1468.,smoothstep(198.,203.,az)*(1.-smoothstep(223.,229.,az)));
    r=mix(r,705.,smoothstep(230.,234.,az)*(1.-smoothstep(258.,264.,az)));
    return mix(r,550.,smoothstep(276.,311.,az));
}
vec3 environment(vec3 d,float elevation){
    vec2 horizontal=d.xz*inversesqrt(max(.000001,dot(d.xz,d.xz)));
    float dist=bankDistance(horizontal);
    vec2 offset=cameraPosition.xz+vec2(4.17,4.46);
    float forward=dot(offset,horizontal);
    vec2 across=offset-horizontal*forward;
    float run=sqrt(max(1.,dist*dist-dot(across,across)))-forward;
    vec2 site=offset+horizontal*run;
    float u=atan(site.x,-site.y)/(2.*PI);
    float v=atan(elevation*length(d.xz)+run*d.y,dist*length(d.xz));
    // Both atlases cover 360 degrees horizontally with square angular texels.
    vec3 photo=skylineSample(vec2(u,.6666667-v*(16384./(960.*2.*PI))),d,elevation,horizontal,offset,forward,across);
    vec3 farcol;
    if(isNight<.5){
        vec3 high=mix(vec3(.414,.653,.865),vec3(.192,.426,.718),smoothstep(.28,1.46,v));
        farcol=mix(photo,high,smoothstep(.182,.245,v));
        float air=smoothstep(.023,.20,v);
        farcol*=mix(vec3(1.),vec3(.92,.978,1.024),air);
        if(v>.075 && secondary<1.5){
            vec2 p=d.xz/(max(.012,d.y)+.06)*vec2(3.7,6.3);
            float wisps=.57*skyGrain(p)+.26*skyGrain(2.7*p)+.12*skyGrain(6.2*p)+.05*skyGrain(13.*p);
            farcol=mix(farcol,vec3(1.,.986,.96),smoothstep(.46,.81,wisps)*.44*smoothstep(.075,.35,v));
        }
        farcol=mix(farcol,vec3(.274,.45,.588),1.-smoothstep(-.122,-.084,v));
        farcol=mix(farcol,vec3(1.,.961,.875),.13*pow(max(.0,dot(d,sun)),7.));
    }else{
        farcol=mix(photo,vec3(.045,.065,.105),smoothstep(.182,.245,v));
        farcol=mix(farcol,vec3(.047,.08,.135),1.-smoothstep(-.09,-.013,v));
    }
    if(blueHour>.001){
       vec2 cloud=d.xy*6.5+vec2(3.621,6.54);
       float f=.52*skyGrain(cloud)+.26*skyGrain(cloud*2.24)+.145*skyGrain(cloud*4.3)+.075*skyGrain(cloud*10.1);
       vec3 dusk=mix(vec3(.017,.03,.127),vec3(.089,.316,.63),smoothstep(.246,.784,f));
       vec3 lights=photo;
       vec3 evening=mix(lights*vec3(.79,.78,.805),dusk,smoothstep(.103,.205,v));
       farcol=mix(farcol,evening,blueHour*smoothstep(-.012,.007,v));
    }
    return farcol;
}
`;var La=`uniform sampler2D ripples;
uniform float timer;

// The lake and the sunlight it throws onto the ceiling share these wakes.
const mat2 wakeAxis=mat2(.934,.358,-.358,.934);
vec2 wakeUV(vec2 p){
    return p*wakeAxis*vec2(.043,.058)+timer*vec2(.006,-.019);
}

// In the foreground scene north is -X and east is -Z. The first
// coordinate increases downwind from the southwest, the second across it.
const mat2 breezeAxes=mat2(-.70710678,-.70710678,.70710678,-.70710678);
float lakeBreeze(vec2 p){
    vec2 a=p*breezeAxes;
    // Each patch rides the breeze at 2.8 m/s. Give the leading edge
    // some curvature and leave a softer trail as the chop dies down.
    vec2 advected=vec2(a.x-2.8*timer,a.y);
    float time=1.2-advected.x/2.8+2.4*(skyGrain(advected*.092)-.5);
    float event=floor((time+2.)/24.);
    float seed=hash(vec2(71.4,event));
    float age=time-24.*event-4.7*seed;
    float front=smoothstep(.7,3.8,age)*(1.-smoothstep(5.4+seed,10.9+2.*seed,age));
    float patches=skyGrain(advected*vec2(.142,.066)+event*3.87);
    float broken=skyGrain(advected*vec2(.37,.16)+.12*timer);
    return front*(.74+.25*seed)*smoothstep(.062,.619,.72*patches+.28*broken);
}
vec2 windSlope(vec2 p,float strength){
    // Short gravity waves propagate more slowly than the gust itself.
    vec2 a=p*breezeAxes;
    vec2 q=a*vec2(.29,.123)-timer*vec2(.128,.003);
    vec2 fine=texture2D(ripples,q,-.32).rg*2.-1.;
    vec2 across=texture2D(ripples,vec2(.41*a.x-.10*a.y,.16*a.y+.074*a.x)
                          -timer*vec2(.15,.021)+.013*fine,-.28).rg*2.-1.;
    return strength*((fine*vec2(.161,.051)+across*vec2(.084,.031))*transpose(breezeAxes));
}
`;var sh=`uniform sampler2D reflections;
uniform highp sampler2DShadow harborDepth;
uniform mat4 harborVP;
uniform sampler2D buildings;
uniform mat4 mirrorVP;
varying vec2 coords;
// Beyond the end of the near water mesh, ripple the reflected image under
// the piers in shoreline coordinates. Keep hulls and the waterline pinned.
vec2 westRipple(vec2 pos){
    float d=-pos.y;
    float az=pos.x*(2.*PI/16384.);
    vec2 direction=vec2(sin(az),-cos(az));
    vec2 p=direction*bankDistance(direction);
    float breeze=lakeBreeze(p);
    vec2 wave=vec2(pos.x-8192.,d);
    float swell=skyGrain(wave*vec2(.25,1.35)-timer*vec2(.26,1.12))-.5;
    float chop=skyGrain(wave*vec2(.84,4.52)+timer*vec2(-.54,1.63))-.5;
    return vec2(swell*.52+chop*.22,swell+chop*.42)*smoothstep(0.,3.,d)
        *(1.-smoothstep(27.,61.,d))*(.38+.92*breeze);
}
float slabDistance(vec2 point,vec2 center,vec2 halfSize){
    vec2 d=abs(point-center)-halfSize;
    return max(d.x,d.y);
}
vec3 lake(vec3 dir, vec3 backdrop){
    float above=cameraPosition.y-lakeY;
    vec3 spot=cameraPosition-dir*above/min(-.00001,dir.y);
    float depth=length(spot.xz-cameraPosition.xz);
    if(depth>350.)return backdrop;
    vec2 uv=spot.xz;
    float t=timer;
    // Long, low wakes cross a shorter wind chop. Rotate the slope vectors
    // back into lake coordinates and compress the windward faces.
    mat2 b=mat2(-.54,.84,-.84,-.54);
    vec2 l=(texture2D(ripples,wakeUV(uv),-.2).rg*2.-1.)*transpose(wakeAxis);
    vec2 m=(texture2D(ripples,uv*b*vec2(.119,.188)+.009*l+t*vec2(.012,.039),-.35).rg*2.-1.)*transpose(b);
    vec2 s=texture2D(ripples,uv*vec2(.30,.46)+.006*m-t*vec2(.031,.076),-.22).rg*2.-1.;
    float gust=skyGrain(uv*.176+t*.033);
    float breeze=lakeBreeze(uv);
    // Keep the persistent wakes. Wind exposes the open reach first, with
    // quieter water between the slips, at the tender and under the piers.
    float pierLee=smoothstep(-4.,1.8,uv.y)+smoothstep(10.,18.,-uv.x);
    float yachtLee=smoothstep(.8,2.8,length(vec2(uv.x+10.,max(0.,abs(uv.y+1.3)-1.15))));
    float slipsLee=smoothstep(-1.,3.6,slabDistance(uv,vec2(-86.5,-21.),vec2(22.,32.)));
    breeze*=mix(.36,1.,min(1.,pierLee))*mix(.32,1.,yachtLee)*mix(.4,1.,slipsLee);
    vec2 slope=l*.056+(m*.075+s*.038)*(.27+.74*gust+.53*breeze)+windSlope(uv,breeze);
    float dist=length(spot-cameraPosition);
    float far=smoothstep(17.,70.,depth);
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    vec3 r=reflect(dir,n);
    float f=pow(1.-sat(dot(-dir,n)),4.5);
    // Moving the sample in world space preserves reflection direction
    // when walking round the house or looking straight down off the pier.
    vec3 flatRay=vec3(dir.x,-dir.y,dir.z);
    vec4 pr=mirrorVP*vec4(spot+(r-flatRay)*dist*mix(.26,.48,far),1.);
    vec2 coord=.5+.5*pr.xy/pr.w;
    vec3 mirrorColor=textureLod(reflections,clamp(coord,vec2(.001),vec2(.999)),.49+1.6*far+1.46*breeze).rgb;
    float edge=smoothstep(0.,.058,min(min(coord.x,coord.y),1.-max(coord.x,coord.y)));
    vec3 skyReflection=environment(normalize(vec3(r.x,max(.003,r.y),r.z)),0.);
    vec3 refl=mix(skyReflection,mirrorColor,edge*(1.-far*.32));
    vec2 df=abs(spot.xz-vec2(-4.32,-4.16))-vec2(4.59,5.11);
    float pier=max(abs(spot.x-1.588)-.95,abs(spot.z+38.5)-39.);
    float east=max(abs(spot.x+4.36)-4.56,abs(spot.z+43.6)-33.56);
    float west=max(abs(spot.x-7.19)-4.35,abs(spot.z+38.1)-38.92);
    float dock=min(min(pier,east),west);
    // The water is horizontal in XZ. Terminate shadows at the ends of
    // the individual piers so they never run out across the open lake.
    vec2 berth=-spot.xz/.3048;
    float slips=max(abs(berth.x-78.)-33.,abs(berth.y-188.5)-65.5);
    slips=min(slips,max(abs(berth.x+93.)-36.,abs(berth.y-127.8)-126.4));
    slips=min(slips,max(abs(berth.x+191.)-40.,abs(berth.y-124.75)-129.25));
    slips=min(slips,max(abs(berth.x+280.)-18.,abs(berth.y-130.5)-123.5));
    dock=min(dock,min(slips,274.-berth.y)*.3048);
    // Match the apartment pilings, pool deck and stepped docks traced in plan.
    vec2 aerial=vec2(150.+(berth.y+61.)/.378,505.-(berth.x-199.8)/.378);
    float shade=slabDistance(aerial,vec2(800.,283.),vec2(248.,206.));
    shade=min(shade,slabDistance(aerial,vec2(488.,283.),vec2(74.,62.)));
    shade=min(shade,slabDistance(aerial,vec2(264.,127.),vec2(115.,12.)));
    shade=min(shade,slabDistance(aerial,vec2(462.,95.),vec2(94.,10.)));
    shade=min(shade,slabDistance(aerial,vec2(262.,473.),vec2(114.,12.)));
    shade=min(shade,slabDistance(aerial,vec2(462.,500.),vec2(95.,12.)));
    shade=min(shade,slabDistance(aerial,vec2(161.,192.),vec2(12.,77.)));
    shade=min(shade,slabDistance(aerial,vec2(161.,406.),vec2(12.,74.)));
    float sunlit=smoothstep(-3.,18.,shade);
    dock=min(dock,shade*.115);
    float occl=smoothstep(-.67,1.2,min(dock,max(df.x,df.y)));
    float light=1.;
    if(isNight<.5 && depth<48.){
        vec3 ripple=spot+vec3(slope.x,0.,slope.y)*.35;
        vec3 up=vec3(0.,1.,0.);
        float direct=sunlightAt(ripple,up);
        // Transmission into the water scatters the shadow of an overhang.
        vec3 delta=vec3(.046,0.,.084);
        for(int i=0;i<4;i++){
            direct+=sunlightAt(ripple+delta,up);
            delta.xz=vec2(-delta.z,delta.x);
        }
        light=mix(direct*.2,1.,smoothstep(36.,48.,depth));
    }
    if(isNight<.5 && spot.x< -56. && spot.x> -116. && spot.z< -16. && spot.z> -82.){
        float harborLight=shadowAt(harborDepth,harborVP,spot+vec3(slope.x,0.,slope.y)*.62,vec3(0.,1.,0.));
        light*=mix(1.,harborLight,smoothstep(56.,63.,-spot.x)*smoothstep(16.,28.,-spot.z));
    }
    occl*=.47+.53*light;
    // Model the sheltered water around the tender using its straight
    // sides, tapered stern and rounded bow. Distances are in metres.
    vec2 hull=vec2(spot.x+10.016,spot.z);
    float along=clamp(hull.y,-2.38,-.17);
    float radius=.854-.077*smoothstep(1.97,2.51,-along);
    float margin=length(hull-vec2(0.,along))-radius+.083*slope.x;
    float stern=abs(abs(hull.x)-.663)-.135;
    margin=max(margin,min(-2.54-hull.y,stern));
    float shelter=1.-smoothstep(-.23,.59,margin);
    float edgeLight=exp(-max(0.,margin)*6.2);
    occl*=1.-.89*shelter;
    float alignment=sat(dot(r,sun));
    float glitter=sat(dot(r.xz/max(.0001,length(r.xz)),normalize(sun.xz)));
    float glint=pow(alignment,1750.)*3.6+.36*pow(alignment,210.);
    glint+=pow(glitter,36.)*pow(sat(.55+5.*dot(slope,dir.xz)),8.)*.41;
    float crest=dot(slope,vec2(.26,.71));
    // Unpolarized air/water Fresnel with a diffuse, silt-coloured return.
    // Reflection and volume scattering add in linear light.
    float c0=max(.045,dot(-dir,n));
    float c1=sqrt(1.-.5625*(1.-c0*c0));
    float rs=(.75*c0-c1)/(.75*c0+c1);
    float rp=(c0-.75*c1)/(c0+.75*c1);
    float fres=.5*(rs*rs+rp*rp);
    vec3 deep=mix(vec3(.008,.037,.046),vec3(.012,.061,.098),occl);
    deep*=.56+.45*occl+.16*gust-.092*breeze;
    float up=smoothstep(-.12,.48,r.y);
    float gather=.71+.29*up;
    float wave=dot(slope,dir.xz)+.21*slope.y;
    float sheen=clamp(.051+1.01*fres+.73*wave,.02,.91);
    vec3 surface=sqrt(mix(deep,refl*refl*gather,sheen));
    float bank=smoothstep(-.12,.53,min(dock,max(df.x,df.y)));
    surface*=mix(vec3(.59,.72,.76),vec3(1.),bank);
    surface*=1.-.35*shelter;
    surface*=mix(vec3(.863,.89,.935),vec3(1.),light);
    // Diffuse return from the white tubes broken up by the short chop.
    surface+=edgeLight*vec3(.068,.094,.099)*(.45+smoothstep(-.05,.09,slope.y));
    surface+=vec3(.032,.058,.069)*wave*3.;
    // At altitude the individual short waves cover less than a pixel.
    // The changes in wind speed over the different reaches are still visible.
    float aerialView=smoothstep(8.,36.,above);
    float fetch=.64*skyGrain(uv*.057)+.36*skyGrain(uv*vec2(.13,.24));
    surface*=1.+aerialView*(.36*(fetch-.5)+.13*(gust-.5));
    // Unresolved wavelets broaden reflected highlights at grazing angles.
    // From overhead their rough facets scatter skylight into darker water.
    surface=mix(surface,vec3(.144,.291,.39),breeze*(.325+.16*aerialView)*occl);
    surface+=breeze*(wave+.03*crest)*vec3(.29,.397,.426);
    surface=mix(surface,vec3(.378,.55,.676),.18*far);
    surface+=vec3(1.,.973,.896)*glint*occl;
    if(isNight>.5){
        surface=mix(vec3(.009,.021,.05),refl,.19+.52*f)+vec3(.032*dot(l,vec2(.5,.5)));
        // The bright waterfront lights scatter vertically on the longer waves.
        float u=atan(dir.x,-dir.z)/(2.*PI)+.0041*slope.x;
        float shift=slope.y*.176;
        vec3 lights=textureLod(horizon,vec2(u,.634+shift),1.76).rgb;
        lights=max(lights,.9*textureLod(horizon,vec2(u,.594+shift),2.16).rgb);
        lights=max(lights,.87*textureLod(horizon,vec2(u,.541+shift),2.15).rgb);
        float strength=smoothstep(.0,.45,lights.r-.29)*exp(5.6*dir.y)*occl;
        surface+=lights*lights*vec3(.84,.64,.43)*strength*(.77+2.8*crest+.12*breeze);
        #ifdef DECK_SHOW
        surface+=deckReflection(r,breeze)*occl*(.24+.62*f);
        #endif
    }
    surface*=.49+.51*sunlit;
    vec3 c=mix(surface,backdrop,smoothstep(110.,345.,depth));
    return c;
}
void main(){
   vec4 fg=texture2D(buildings,coords);
   vec3 color=fg.rgb;
   // Evaluate the skyline gradients once on both sides of the horizon
   // and silhouettes. Diverging before dFdx produces a horizontal bright seam.
   vec3 dir=normalize(wp);
   vec3 backdrop=environment(dir,cameraPosition.y-lakeY);
   #ifdef DECK_SHOW
   backdrop=deckSky(dir,backdrop);
   #endif
   if(fg.a<.999){
      vec3 bg=dir.y<0.?lake(dir,backdrop):backdrop;
      // Expose for the room when looking out. Keep the bright shore and
      // cloud tones in range with a photographic highlight shoulder.
      vec3 windowLight=bg*(1.42-.42*smoothstep(.45,1.,bg));
      bg=mix(bg,windowLight,interior*(1.-isNight)*.82);
      color+=bg*(1.-fg.a)*(1.+.049*isNight*interior);
   }
    // Small print contrast adjustment after compositing the glazing
    // with the lake, maintaining the colour of the midtones.
    color=clamp(color,0.,1.);
    color+=.128*(1.-isNight)*color*(color-.48)*(1.-color)*2.;
    float vignette=1.-.129*pow(length(coords-.5)*1.414,2.);
   gl_FragColor=vec4(color*vignette,1.);
}
`;var xd=`// Keep the original angular scale in both lenses. Sample the same emission
// map for sky, scattered light and rippled lake reflections.
uniform sampler2D sparks;
uniform float calm;
uniform vec2 extent;
uniform vec2 horizonUV;
uniform float lod;
vec3 lightAt(vec2 uv,float level){
    return textureLod(sparks,uv,max(0.,level+lod)).rgb;
}
// Gather overlapping, rotated samples so isolated flares have a soft
// circular bloom even when a bright spark straddles a coarse texel.
vec3 bloom(vec2 st,float level){
    vec2 r=vec2(.37,.17)*exp2(level),s=vec2(r.y,-r.x);
    r/=extent;s/=extent;
    return .2*(lightAt(st,level)+lightAt(st+r,level)+lightAt(st-r,level)
               +lightAt(st+s,level)+lightAt(st-s,level));
}
vec3 burstLight(vec2 st,vec3 core){
    vec3 glow=.69*lightAt(st,1.25)+1.24*bloom(st,2.6)+1.67*bloom(st,3.76)+1.93*bloom(st,4.9);
    return 1.-exp(-(core+glow)*mix(1.36,.88,calm));
}
#ifdef DECK_SHOW
uniform mat4 sparkVP;
uniform float focusLod;
vec2 sparkCoord(vec3 dir){
    vec4 q=sparkVP*vec4(dir,0.);
    return .5+.5*q.xy/max(.001,q.w);
}
vec3 deckSky(vec3 dir,vec3 skyline){
    // Fade the top of the panorama into a dim layer of high cloud.
    // The city glow dies away with elevation.
    if(dir.y>.086){
        vec2 p=dir.xz*1.65/(dir.y+.12)+vec2(-.004*timer,0.);
        float veil=.6*skyGrain(p)+.28*skyGrain(p*2.7)+.12*skyGrain(p*6.2);
        vec3 sky=vec3(.011,.021,.044)+vec3(.068,.065,.083)*exp(-7.*dir.y);
        sky+=vec3(.026,.023,.026)*smoothstep(.32,.8,veil);
        skyline=mix(skyline,sky,smoothstep(.086,.176,dir.y));
    }
    vec2 uv=sparkCoord(dir);
    vec2 edge=min(uv,1.-uv);
    if(seconds<0.||min(edge.x,edge.y)<=0.)return skyline;
    vec3 core=textureLod(sparks,uv,max(0.,focusLod-.45)).rgb;
    return skyline+burstLight(uv,core*2.5)*smoothstep(0.,.055,min(edge.x,edge.y));
}
vec3 deckReflection(vec3 ray,float breeze){
    vec2 uv=sparkCoord(ray);
    vec2 edge=min(uv,1.-uv);
    if(seconds<0.||min(edge.x,edge.y)<=0.)return vec3(0.);
    // Collect both sharp glints and the broader wash on rougher facets.
    vec3 sheen=lightAt(uv,3.25+breeze)*2.4+lightAt(uv,5.1)*3.6;
    return (1.-exp(-sheen))*smoothstep(0.,.09,min(edge.x,edge.y));
}
#else
varying vec2 coords;
void main(){
    vec2 st=coords;
    vec3 dir=normalize(wp);
    vec2 m=(st-horizonUV)*extent;
    float t=seconds*(1.-calm);
    float water=1.-smoothstep(-6.,-2.,m.y);
    vec2 wave=vec2(m.x*.17,m.y*1.75);
    float chop=skyGrain(wave+vec2(t*.6,t*2.3));
    float swell=skyGrain(wave*.52-vec2(.25*t,t*1.8));
    vec3 ripple=vec3(dir.z*(swell-.5),.8*chop-.4,-dir.x*(swell-.5));
    vec3 sky=environment(normalize(dir+ripple*.002*water),cameraPosition.y-lakeY);
    float noise=skyGrain(m*.017+vec2(-t*.032,0.))+.48*skyGrain(m*.037);
    sky+=.021*(noise-.68)*smoothstep(74.,156.,m.y);
    vec3 fire=texture2D(sparks,st).rgb;
    // Fine horizontal wavelets shear the coloured light into a vertical
    // column. Sample higher parts of the display on the steeper facets.
    if(water>0.){
        float glint=skyGrain(wave*vec2(2.7,1.4)+vec2(-t,t*3.1));
        vec2 source=horizonUV+vec2(m.x+(swell-.5)*42.+(glint-.5)*16.,
                                   88.+chop*195.+glint*42.)/extent;
        vec3 streak=lightAt(source,4.5)*2.3+lightAt(source,5.5)*4.;
        float ripple=pow(max(.0,.59*glint+.41*swell),3.);
        sky*=1.+water*(chop-.5)*.56;
        sky+=water*(streak*vec3(.9,.85,.81)*ripple*5.+vec3(.018,.032,.089)*swell);
    }
    vec3 color=sky+burstLight(st,fire);
    color*=1.-.32*dot(st-.5,st-.5);
    gl_FragColor=vec4(color,1.);
}
#endif
`;var vi=i=>document.getElementById(i),yd=i=>String(i).padStart(2,"0");function Lm(i){let e=Math.floor(i),t=e<0;vi("showDate").textContent=t?"December 31":"January 1";let n=Math.floor(e/3600)%12||12;vi("showTime").textContent=t?"11:59:"+yd(60+e):n+":"+yd(Math.floor(e/60)%60)+":"+yd(e%60),vi("meridiem").textContent=t?"PM":e%86400<43200?"AM":"PM",vi("greeting").textContent=e>=0&&e<6?"Happy New Year!":""}function c_(i,e,t,n){let s=new Ct(40,1,.025,800);s.position.copy(eh);let r=new Ct(10,1,1,4e3);r.position.copy(s.position);let o=ms(0),a=r.position.clone().sub(o),l=Math.hypot(a.x,a.z),{points:c,sample:h,reports:u}=Rm();c.position.copy(o),c.rotation.y=Math.atan2(a.x,a.z);let f=new At(1,1,{generateMipmaps:!0,minFilter:sn,depthBuffer:!1}),d={...e,isNight:{value:1},blueHour:{value:0},horizon:{value:t},elevatorHeight:{value:0},secondary:{value:0},interior:{value:0},sparks:{value:f.texture},seconds:{value:-15},calm:{value:0},rayTransform:{value:new Ve},extent:{value:new he},horizonUV:{value:new he},lod:{value:0},timer:{value:0},sparkVP:{value:new Ve},focusLod:{value:0}},m=(E,A)=>new Ne({uniforms:d,depthWrite:!1,depthTest:!1,defines:E,vertexShader:`
         uniform mat4 rayTransform;
         varying vec3 wp;
         varying vec2 coords;
         void main(){
            coords=uv;
            wp=(rayTransform*vec4(position.xy,0.,1.)).xyz;
            gl_Position=vec4(position.xy,0.,1.);
         }`,fragmentShader:A}),v=m({NEW_YEAR:1,DECK_SHOW:1},gi+La+xd+sh),g=m({NEW_YEAR:1},gi+xd),p=new Ge(new mt(2,2),v);p.frustumCulled=!1;let w=!1,x=new he;function y(){i.getDrawingBufferSize(x);let E=Math.min(1,Math.sqrt(235e4/(x.x*x.y)));f.setSize(Math.ceil(x.x*E),Math.ceil(x.y*E)),r.aspect=x.x/x.y;let A=Math.max(441,304/r.aspect);r.fov=Te.radToDeg(2*Math.atan(.5*A/l)),r.lookAt(ms(A*.345)),r.updateProjectionMatrix(),r.updateMatrixWorld(),d.extent.value.set(A*r.aspect,A);let b=o.clone().project(r);d.horizonUV.value.set(.5+.5*b.x,.5+.5*b.y),d.lod.value=Math.log2(f.height/A*.5),d.sparkVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),s.aspect=r.aspect;let _=Te.clamp(s.aspect*.358,.45,.72);s.fov=Te.radToDeg(2*Math.atan(_/s.aspect)),s.rotation.set(.012,Math.atan2(a.x,a.z)+.207,0,"YXZ"),s.updateProjectionMatrix(),s.updateMatrixWorld(),d.focusLod.value=Math.log2(f.height*r.projectionMatrix.elements[5]/(x.y*s.projectionMatrix.elements[5])),n(s)}let S=new ot;function M(E,A){(x.x!==i.domElement.width||x.y!==i.domElement.height)&&y(),d.seconds.value=E,d.timer.value=A?0:E+15,d.calm.value=A?1:0,h(E,f.height*.5*r.projectionMatrix.elements[5],A),i.getClearColor(S);let b=i.getClearAlpha();i.setRenderTarget(f),i.setClearColor(0,0),i.render(c,r),i.setRenderTarget(null),i.setClearColor(S,b);let _=w?r:s;d.rayTransform.value.extractRotation(_.matrixWorld).multiply(_.projectionMatrixInverse),p.material=w?g:v,i.render(p,_)}return{render:M,reports:u,toggle(){return w=!w,w},dispose(){f.dispose(),p.geometry.dispose(),v.dispose(),g.dispose(),c.geometry.dispose(),c.material.dispose()}}}function Um({renderer:i,env:e,skyline:t,cacheDeck:n,reduce:s,resume:r}){let o=vi("midnight"),a=Dm(vi("yearSound")),l,c,h,u;function f(){a.stop(),c=null,h=null,u=-15,Lm(-15)}function d(){l||(l=c_(i,e,t,n),a.open(l.reports),vi("yearLens").textContent="Close-up",document.body.classList.add("celebrating"),o.showModal()),f()}function m(){l&&(a.close(),o.close(),document.body.classList.remove("celebrating"),l.dispose(),l=null,r())}function v(g){c===null&&(c=g);let p=Math.round((g-c-15e3)*1e3)/1e6;a.sync(p),Math.floor(p)!==u&&(Lm(p),u=Math.floor(p)),p>=0&&p<6&&(vi("greeting").style.opacity=Math.min(1,p*2,6-p)),l.render(p,s.matches)}return document.addEventListener("visibilitychange",()=>{l&&(document.hidden?(h=performance.now(),a.stop()):c!==null&&h!=null&&(c+=performance.now()-h))}),vi("replayYear").onclick=()=>{a.unlock(),f()},vi("yearLens").onclick=()=>{vi("yearLens").textContent=l.toggle()?"Deck view":"Close-up"},vi("endYear").onclick=m,o.oncancel=g=>{g.preventDefault(),m()},{open:d,close:m,paint:v,get active(){return!!l}}}var _d=new Map;function km(i,[e,t,,,n]){if(_d.has(i))return _d.get(i);let s=document.createElement("canvas"),r=Math.round(500*n),o=500;s.width=r,s.height=o;let a=s.getContext("2d"),l=i,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,h="#192f40",u="#fff5da";function f(T,R,D,k,z){a.fillStyle=z,a.fillRect(T,R,D,k)}function d(T,R,D,k){a.fillStyle=k,a.beginPath(),a.arc(T,R,D,0,2*Math.PI),a.fill()}function m(T,R){a.fillStyle=R,a.fill(new Path2D(T))}function v(...T){let R=a.createLinearGradient(0,0,0,460);T.forEach((D,k)=>R.addColorStop(k/(T.length-1),D)),f(0,0,r,o,R)}function g(T,R,D,k,z,L="Georgia",F="left",N=r-60){a.textAlign=F,a.fillStyle=z,a.font="bold "+k+"px "+L,a.fillText(T,R,D,N)}function p(T,R,D,k=1){let z="M0 500",L=c()*90,F=0;for(let N=0;N<r+6;N+=5)F=.8*F+c()*k*6-k*3,z+=" L"+N+" "+(T+R*(.46*Math.sin(N/82+L)+.28*Math.sin(N/28+L*2)+.14*Math.sin(N/12+L))+F);m(z+" V500Z",D)}function w(T,R,D,k){f(T-D*.016,R-D,D*.032,D,k);for(let z=0;z<8;z++){let L=R-D+D*z*.104,F=D*(.055+z*.02);m("M"+T+" "+(L-.09*D)+"l"+F+" "+.21*D+" -"+F+" -"+.02*D+" -"+F+" "+.02*D+"Z",k)}}function x(){v("#060d21","#1f3154","#5c7088");for(let F=0;F<620;F++)d(r*c(),c()*o,c()**3*1.6,"#fff9");let T=["#d1c6be","#b6a495","#ffc872","#eee1c0","#cc6039","#d29263","#edd18d","#63d6dc","#4a77ed","#cab294"],R=i===500?497:384,D=i===500?372:221,k=i===500?248:i===506?111:154,z=()=>{a.beginPath(),a.ellipse(R,D,244,42,-.32,0,Math.PI*2),a.strokeStyle="#ebd3a9",a.lineWidth=21,a.stroke(),a.lineWidth=4,a.strokeStyle="#9b8560",a.stroke()};if(i===506&&z(),a.save(),d(R,D,k,T[i-500]),a.clip(),[500,501,503,509].includes(i))for(let F=0;F<740;F++){let N=R+(c()-.5)*345,G=D+(c()-.5)*335,Z=c()**4*17+.8;d(N,G,Z,"#fff3"),d(N-1,G+2,Z,"#10051136")}else for(let F=0;F<74;F++){let N=D+(c()-.5)*340;m("M148 "+N+" q92 -24 209 1 t202 -6 v"+c()**3*17+" Q292 "+(N+9)+" 148 "+N,c()>.5?"#94422932":"#ffffff33")}let L=a.createRadialGradient(R-89,D-81,10,R-53,D-42,k+65);if(L.addColorStop(0,"#fff7"),L.addColorStop(.46,"#fff0"),L.addColorStop(.82,"#08051bba"),L.addColorStop(1,"#0a0c1e"),d(R,D,k,L),a.restore(),i===506&&(a.save(),a.clip(new Path2D("M100 319L679 130V425H100Z")),z(),a.restore()),i===500){d(105,124,44,"#7ecff3"),d(119,133,40,"#10233c"),m("M410 94H458V113H410Z M448 96H522V112H448Z M462 96V63H501V96Z","#e4c581"),m("M419 111L400 149H406L426 111Z M510 110L541 138H535L503 110Z",u),g("XX",69,360,96,"#ffda92");return}if(i!==509){a.save(),a.translate(147,i%2?279:145),a.rotate(.28*(i%5-2));for(let F of[-89,17]){f(F,0,74,29,"#cfdfdf");for(let N=0;N<8;N++)f(F+2+9*N,2,7.5,25,"#385fa0")}f(-18,-5,36,38,"#cb8944"),f(-13,0,19,30,"#fece6e"),m("M-42 -32Q0 19 42 -32Z","#d5d8d5"),f(-2,-54,4,32,"#eef0df"),a.restore()}}function y(){let T=i-510,R=[194,190,229,130,202][T],D=[158,190,110,176,196][T];v(["#2585b8","#52638a","#829dc0","#28849c","#736c91"][T],"#ffe4ae","#add4db"),d(88+T*44,134,54,"#fff0bb"),p(282,36,"#636d81"),f(0,288,r,160,"#256680");for(let L=0;L<172;L++)f(c()*r,c()*125+286,c()*46,c()*2,"#f8fcff88");p(331,41,"#67675a"),p(355,40,"#203c49"),a.save(),a.translate(R,D);let k=323-D,z=T===1?55:T===4?72:36;m("M-21 0H21L"+z+" "+k+" H-"+z+"Z","#fff8dc"),m("M4 0H21L"+z+" "+k+" H6Z","#a0aab0");for(let L=30;L<k-10;L+=38)f(-1,L,8,15,h);f(-25,-38,50,38,h),f(-16,-33,30,20,"#ffd179"),f(-33,-6,66,9,h),m("M-33 -37L0 -61L33 -37Z",T===0?"#b6382c":h),f(-2,-71,4,23,h),a.restore(),f(R-77,272,54,50,u),m("M"+(R-87)+" 275l34 -27 36 27Z","#984633");for(let L=0;L<48;L++){let F=c()*r;T>0&&T<4&&Math.abs(F-R)>85&&w(F,370,c()*128+44,L%2?h:"#205058")}p(393,15,h)}function S(){let T=i-515,R=T>=3,D=R?"#542e4a":"#183444";if(v(["#2e7b95","#16355f","#78adc3","#6f4573","#397cc6","#a43455"][T],R?"#ffd383":"#c3e3e5","#fff3cf"),d(111+77*T,130,58,"#fff0b7"),p(224,68,R?"#d48054":"#7199ae"),p(256,51,R?"#a95848":"#42738a"),T===1&&(m("M0 305L127 226 202 205 299 123 326 112 350 79 410 85 448 121 520 199 690 315Z","#416484"),m("M124 231L296 120 320 116 350 79 410 85 463 149 516 199 433 139 460 187 392 147 412 197 364 137 289 221 319 149 216 240 243 183Z","#fffef3")),T===2&&(m("M0 216L78 143 117 184 218 69 281 153 320 130 416 226 518 110 611 165 690 88V334H0Z","#fff5ed"),p(212,46,"#92c7d8"),p(264,34,"#367690")),T===3&&(m("M0 200H170L218 257H291L324 342H0Z M460 318L508 201H556L561 178H690V362Z","#c45433"),m("M0 243H202L218 257H0Z M500 220H690V245H495Z","#ffb560")),T===4&&m("M40 326L115 124 149 105 285 77 406 76 468 155 540 326H419Q257 -46 143 326Z","#b44827"),!R){f(0,285,r,130,"#529ea6");for(let k=0;k<390;k++)f(c()*r,c()*120+289,c()*64,1.3,"#fffcdf77")}if(p(355,55,R?"#963f35":"#225564"),T===2&&(m("M0 284L53 302 94 281 194 305 355 347 376 392H0Z","#c5e9e8"),m("M430 288L501 313 523 260 631 311 690 290V414H523Z","#9ad8e0")),T===0||T===1)for(let k=0;k<80;k++){let z=c()*r;w(z,400,c()*Math.abs(z-332)*.63+21,D)}p(391,39,D)}function M(){let T=i-521;if(v(["#3478a0","#516b8d","#1c7292","#167885","#754263","#00a2a0","#1c618e","#824e75"][T],"#ffcf8b","#ed7051"),d(550-44*T,171,58,"#fff1b0"),p(243,T<4?20:86,"#b45943"),p(270,28,"#804443"),f(0,278,r,153,T<4?"#a19752":"#dc8348"),T===1){m("M152 272 C230 -30 426 -30 508 272 H478 C420 -2 242 -2 183 272Z","#fff0c3");for(let D=0;D<46;D++){let k=20+c()*100;f(D*16,278-k,15,k,h)}}T===6&&m("M0 280L120 207L135 122H194L239 265H415L470 173H552L608 275Z","#944036"),T===7&&f(0,254,370,170,"#327788");let R=T%2;a.save(),R&&(a.translate(r,0),a.scale(-1,1)),m("M0 412Q400 347 374 316T343 277H361Q402 283 450 317T405 415Z","#fff0b3"),m("M0 412Q419 347 378 316T347 277H357Q398 283 440 317T396 415Z","#313a47"),m("M174 407Q441 338 398 313Q470 345 212 407Z","#ffc64c");for(let D=1;D<13;D++){let k=D*D*.93,z=461+k*1.4;f(z,277-k*.95,k*.049,k*1.57,h),f(z-.13*k,277-.77*k,k*.31,k*.046,h)}if(a.restore(),T===2||T===4){let D=T===2?547:120;f(D-20,179,40,152,"#efcc86"),m("M"+(D-65)+" 78h130v108h-130Z","#b63130"),g(T===2?"GAS":"CAF\xC9",D,150,42,u,"Arial","center")}if((T===3||T===5)&&(a.save(),a.translate(T===3?184:148,146),a.rotate(-.14),f(-11,15,22,212,h),f(-109,-47,218,97,"#473044"),a.strokeStyle="#efad5e",a.lineWidth=5,a.strokeRect(-104,-42,208,87),g(T===3?"MOTEL":"DINER",0,21,50,"#ffcab8","Arial","center"),a.restore()),T===7)for(let[D,k]of[[117,94],[220,144]]){f(D,k,12,380-k,h);for(let z=0;z<8;z++)a.save(),a.translate(D+6,k),a.rotate(z*.76),m("M0 0Q37 -46 92 15Q30 -8 0 0Z",h),a.restore()}a.save(),a.translate(R?542:135,T>1?263:166),T>1&&a.scale(.63,.63),f(-8,0,16,204,h),m("M-92 -62L-65 -92Q-36 -78 0 -94Q36 -78 65 -92L92 -62Q74 -34 83 6Q101 68 0 99Q-101 68 -83 6Q-74 -34 -92 -62Z","#fff4ce"),g("R O U T E",0,-40,23,h,"Arial","center"),f(-73,-30,146,4,h),g("66",0,56,98,h,"Arial","center"),a.restore()}f(0,0,r,o,"#fdfbed"),a.save(),a.beginPath(),a.rect(18,18,r-36,o-36),a.clip(),i<510?x():i<515?y():i<521?S():M();let E=i>=521?e.replace(" \xB7 ","   /   "):e.split(" \xB7 ")[0];f(0,406,r,o,h),f(0,406,r,3,"#dda95a"),g(E,31,454,34,u,"Georgia","left",r*.58),g("USA  "+t,r-32,454,25,u,"Arial","right",r*.28),a.restore();let A=a.getImageData(0,0,r,o),b=A.data;for(let T=0;T<b.length;T+=4){let R=(c()-.5)*18+(c()-.5)*11;b[T]+=R,b[T+1]+=R,b[T+2]+=R}a.putImageData(A,0,0),a.globalCompositeOperation="destination-out";for(let T=0;T<r;T+=15)d(T,0,4.8,h),d(T,o,4.8,h);for(let T=0;T<o;T+=15)d(0,T,4.8,h),d(r,T,4.8,h);let _=s.toDataURL("image/webp",.91);return _d.set(i,_),_}var Ir=[{title:"U.S. \xB7 1846\u20131898",cloth:"#a71122",dark:!0,pages:[[[2,7,8,9],[10,12,15,24,25],[29,30,31,32],[33,34,35,37],[42,43,44,45,48]],[[50,51,52,53,54],[59,60,65,67],[68,69,73],[75,76,77],[78,79,80]],[[81,82,83],[84,85,86],[87,88,89],[90,92,94],[95,97,98,99,100]],[[101,105,106],[108,119,110],[120,112,122],[114,123,116]]]},{title:"U.S. \xB7 1901\u20131941",cloth:"#00734d",dark:!1,pages:[[[128,129,130],[131,132,133],[143,140,141,142],[147,148],[149,150,151,152]],[[154,155,156],[162,163,164,165],[170,172,171],[188,189],[190,191]],[[179,178,181,183],[185,184],[192,193,194],[195,201,202],[198,199,200]],[[205,206,210],[215,216,217],[218,219,220],[221,222,223,224],[230,231,232],[235,238]]]},{title:"U.S. \xB7 1950\u20132026",cloth:"#164a96",dark:!0,pages:[[[246,253,254],[255,256,251],[248,249,250],[260,271,273],[262,263,265]],[[272,267,268],[270,274,275],[277,278,500],[501,502,503]],[[504,505,506],[507,508,509],[510,511,512,513,514],[515,516,517]],[[518,519,520],[521,522,523],[524,525],[526,527,528]]]},{title:"Around the world",cloth:"#24252b",dark:!0,pages:[[[319,320,321,322],[324,325,327],[328,329,330],[350,351],[352,401,402]],[[403,384,385,386,387],[388,390,391,392],[393,381,382,383],[379,380,405],[406,404,355]],[[357,358,359,360],[361,362],[363,364],[353,354,356],[366,367,368]],[[365,369,370],[371,372,373,374],[375,376,377,378],[344,345,346],[347,348,349]]]},{title:"Former countries",cloth:"#92182a",dark:!1,pages:[[[341,413,414],[333,334,335],[336,337,338],[339,340,342],[415,416,326]],[[300,301,302],[303,304,305],[394,395,396],[397,398,399,400]],[[306,307,308,309],[418,417,311],[310,343],[312,313],[331,332]],[[407,408,409],[410,411,412],[315,316],[318,317]]]}],Ua={2:["Providence postmaster\u2019s provisional","5\xA2",1846,"United States",1.3722],7:["Benjamin Franklin","5\xA2",1847,"United States",.7921],8:["Benjamin Franklin","5\xA2",1847,"United States",.7624],9:["George Washington","10\xA2",1847,"United States",.7947],10:["Benjamin Franklin","1\xA2",1851,"United States",.7585],12:["Benjamin Franklin","1\xA2",1851,"United States",.7867],15:["George Washington","3\xA2",1851,"United States",.7969],24:["Andrew Jackson","2\xA2",1863,"United States",.8203],25:["Abraham Lincoln","15\xA2",1866,"United States",.8161],29:["Horse and rider","2\xA2",1869,"United States",.9975],30:["Locomotive","3\xA2",1869,"United States",1],31:["George Washington","6\xA2",1869,"United States",1.0061],32:["Shield and eagle","10\xA2",1869,"United States",1.0313],33:["S.S. Adriatic","12\xA2",1869,"United States",1.01],34:["Landing of Columbus","15\xA2",1869,"United States",1.0154],35:["Declaration of Independence","24\xA2",1869,"United States",1.0092],37:["Abraham Lincoln","90\xA2",1869,"United States",.988],42:["Benjamin Franklin","1\xA2","1870s","United States",.8052],43:["Andrew Jackson","2\xA2","1870s","United States",.8389],44:["Andrew Jackson","2\xA2","1870s","United States",.8503],45:["George Washington","3\xA2","1870s","United States",.8375],48:["Edwin M. Stanton","7\xA2","1870s","United States",.8224],50:["Thomas Jefferson","10\xA2","1870s","United States",.7911],51:["Winfield Scott","24\xA2","1870s","United States",.8197],52:["Alexander Hamilton","30\xA2","1870s","United States",.8224],53:["Alexander Hamilton","30\xA2","1870s","United States",.8503],54:["Oliver Hazard Perry","90\xA2","1870s","United States",.8117],59:["Abraham Lincoln","6\xA2","1870s","United States",.8143],60:["Edwin M. Stanton","7\xA2","1870s","United States",.8091],65:["George Washington","2\xA2",1883,"United States",.8547],67:["George Washington","2\xA2",1887,"United States",.8039],68:["Benjamin Franklin","1\xA2",1890,"United States",.8475],69:["George Washington","2\xA2",1890,"United States",.885],73:["Daniel Webster","10\xA2",1890,"United States",.8897],75:["Columbus in sight of land","1\xA2",1893,"United States",1.4493],76:["Landing of Columbus","2\xA2",1893,"United States",1.4327],77:["Flagship of Columbus","3\xA2",1893,"United States",1.4205],78:["Fleet of Columbus","4\xA2",1893,"United States",1.4205],79:["Columbus seeking aid","5\xA2",1893,"United States",1.4493],80:["Welcome in Barcelona","6\xA2",1893,"United States",1.4286],81:["Restored to favor","8\xA2",1893,"United States",1.4245],82:["At the Spanish court","10\xA2",1893,"United States",1.4881],83:["Announcing the discovery","15\xA2",1893,"United States",1.5106],84:["La R\xE1bida","30\xA2",1893,"United States",1.4749],85:["Recall of Columbus","50\xA2",1893,"United States",1.4409],86:["Isabella pledging her jewels","$1",1893,"United States",1.4409],87:["Columbus in chains","$2",1893,"United States",1.5244],88:["The third voyage","$3",1893,"United States",1.4925],89:["Isabella and Columbus","$4",1893,"United States",1.4837],90:["Christopher Columbus","$5",1893,"United States",1.4925],92:["Flagship of Columbus","3\xA2",1893,"United States",1.4925],94:["At the Spanish court","10\xA2",1893,"United States",1.4827],95:["Benjamin Franklin","1\xA2",1894,"United States",.8881],97:["George Washington","2\xA2",1894,"United States",.8621],98:["Andrew Jackson","3\xA2",1894,"United States",.8895],99:["James Garfield","6\xA2",1894,"United States",.9031],100:["William T. Sherman","8\xA2",1894,"United States",.8811],101:["Daniel Webster","10\xA2",1894,"United States",.8594],105:["Benjamin Franklin","1\xA2",1898,"United States",.8489],106:["Abraham Lincoln","4\xA2",1898,"United States",.8979],108:["Marquette on the Mississippi","1\xA2",1898,"United States",1.4761],119:["Farming in the West","2\xA2",1898,"United States",1.4834],110:["Buffalo hunt","4\xA2",1898,"United States",1.4943],120:["Fr\xE9mont in the Rockies","5\xA2",1898,"United States",1.5152],112:["Guarding the wagon train","8\xA2",1898,"United States",1.4933],122:["Hardships of emigration","10\xA2",1898,"United States",1.5023],114:["Western mining","50\xA2",1898,"United States",1.5067],123:["Western cattle in storm","$1",1898,"United States",1.4837],116:["Mississippi River bridge","$2",1898,"United States",1.5082],128:["Fast lake navigation","1\xA2",1901,"United States",1.3101],129:["Fast express","2\xA2",1901,"United States",1.3115],130:["Automobile","4\xA2",1901,"United States",1.3169],131:["Niagara Falls bridge","5\xA2",1901,"United States",1.3333],132:["Sault Ste. Marie locks","8\xA2",1901,"United States",1.3075],133:["Fast ocean navigation","10\xA2",1901,"United States",1.3101],143:["Benjamin Harrison","13\xA2",1902,"United States",.8633],140:["Ulysses S. Grant","4\xA2",1903,"United States",.8622],141:["Abraham Lincoln","5\xA2",1903,"United States",.8937],142:["Daniel Webster","10\xA2",1903,"United States",.85],147:["George Washington \xB7 Plate strip","2\xA2",1903,"United States",1.8436],148:["Robert Livingston","1\xA2",1904,"United States",1.4164],149:["Thomas Jefferson","2\xA2",1904,"United States",1.4164],150:["James Monroe","3\xA2",1904,"United States",1.3889],151:["William McKinley","5\xA2",1904,"United States",1.3928],152:["Louisiana Purchase","10\xA2",1904,"United States",1.4451],154:["John Smith","1\xA2",1907,"United States",1.2853],155:["Founding of Jamestown","2\xA2",1907,"United States",1.269],156:["Pocahontas","5\xA2",1907,"United States",1.3624],162:["Benjamin Franklin","1\xA2",1908,"United States",.9066],163:["George Washington","2\xA2",1908,"United States",.9016],164:["George Washington","3\xA2",1908,"United States",.8992],165:["George Washington","15\xA2",1908,"United States",.8824],170:["Abraham Lincoln","2\xA2",1909,"United States",.8772],172:["George Washington","1\xA2",1912,"United States",.8897],171:["Parcel post \xB7 Postal clerk","1\xA2",1913,"United States",1.4793],188:["Vasco N\xFA\xF1ez de Balboa","1\xA2",1913,"United States",1.3333],189:["Pedro Miguel Locks","2\xA2",1913,"United States",1.3021],190:["Golden Gate","5\xA2",1913,"United States",1.292],191:["San Francisco Bay","10\xA2",1913,"United States",1.3021],179:["Benjamin Franklin","11\xA2",1915,"United States",.8772],178:["Benjamin Franklin","$1","1910s","United States",.9141],181:["Benjamin Franklin","13\xA2",1919,"United States",.8834],183:["Benjamin Franklin","$2",1920,"United States",1.1236],185:["Curtiss Jenny","24\xA2",1918,"United States",1.1329],184:["Inverted Jenny","24\xA2",1918,"United States",1.0761],192:["Mayflower","1\xA2",1920,"United States",1.2988],193:["Landing of the Pilgrims","2\xA2",1920,"United States",1.2821],194:["Mayflower Compact","5\xA2",1920,"United States",1.3089],195:["Huguenot\u2013Walloon ship","1\xA2",1924,"United States",1.4817],201:["Sloop Restauration","2\xA2",1925,"United States",1.1192],202:["Viking ship","5\xA2",1925,"United States",1.1131],198:["Washington at Cambridge","1\xA2",1925,"United States",1.5625],199:["Birth of Liberty","2\xA2",1925,"United States",1.5773],200:["The Minute Man","5\xA2",1925,"United States",1.5674],205:["Wright Flyer","2\xA2",1928,"United States",1.5652],206:["Aeronautics conference","5\xA2",1928,"United States",1.5616],210:["Graf Zeppelin","65\xA2",1930,"United States",2.139],215:["El Capitan, Yosemite","1\xA2",1934,"United States",.6397],216:["Grand Canyon","2\xA2",1934,"United States",1.6875],217:["Mount Rainier","3\xA2",1934,"United States",1.6],218:["Mesa Verde","4\xA2",1934,"United States",1.5359],219:["Old Faithful, Yellowstone","5\xA2",1934,"United States",.6317],220:["Crater Lake","6\xA2",1934,"United States",1.541],221:["Acadia","7\xA2",1934,"United States",1.5975],222:["Zion","8\xA2",1934,"United States",.6299],223:["Glacier","9\xA2",1934,"United States",1.6102],224:["Great Smoky Mountains","10\xA2",1934,"United States",.6519],230:["John Paul Jones and John Barry","1\xA2",1936,"United States",1.5491],231:["Decatur and Macdonough","2\xA2",1937,"United States",1.5679],232:["Farragut and Porter","3\xA2",1937,"United States",1.5517],235:["Alaska Territory \xB7 Denali","3\xA2",1937,"United States",1.5476],238:["Twin-engine transport","10\xA2",1941,"United States",1.5361],246:["U.S. Supreme Court","3\xA2",1950,"United States",1.5385],253:["Thomas Jefferson \xB7 Coil pair","2\xA2",1954,"United States",1.773],254:["Statue of Liberty","3\xA2",1954,"United States",.8666],255:["Certified mail","15\xA2",1955,"United States",.6452],256:["Children\u2019s friendship","3\xA2",1956,"United States",1.5337],251:["Whooping crane","3\xA2",1957,"United States",.6548],248:["Wild turkey","3\xA2",1956,"United States",1.5528],249:["Pronghorn","3\xA2",1956,"United States",1.548],250:["King salmon","3\xA2",1956,"United States",1.5385],260:["Project Mercury","4\xA2",1962,"United States",1.539],271:["Amelia Earhart","8\xA2",1963,"United States",.6531],273:["Montgomery Blair","15\xA2",1963,"United States",1.5217],262:["Robert H. Goddard","8\xA2",1964,"United States",1.5521],263:["John F. Kennedy","5\xA2",1964,"United States",1.5552],265:["Mary Cassatt \xB7 Mr. ZIP margin","5\xA2",1966,"United States",2.4194],272:["Johnny Appleseed","5\xA2",1966,"United States",.6346],267:["George Washington","5\xA2",1967,"United States",.8651],268:["National Grange","5\xA2",1967,"United States",.6489],270:["First Man on the Moon","10\xA2",1969,"United States",1.494],274:["Edgar Lee Masters","6\xA2",1970,"United States",.6344],275:["Environmental conservation","4 \xD7 6\xA2",1970,"United States",1.5491],277:["Love","8\xA2",1973,"United States",1.5714],278:["Robert Frost","10\xA2",1974,"United States",.6427],500:["Lunar landing \xB7 20 years","$2.40",1989,"United States",1.38],501:["Mercury \xB7 Space exploration","29\xA2",1991,"United States",1.38],502:["Venus \xB7 Space exploration","29\xA2",1991,"United States",1.38],503:["Moon \xB7 Space exploration","29\xA2",1991,"United States",1.38],504:["Mars \xB7 Space exploration","29\xA2",1991,"United States",1.38],505:["Jupiter \xB7 Space exploration","29\xA2",1991,"United States",1.38],506:["Saturn \xB7 Space exploration","29\xA2",1991,"United States",1.38],507:["Uranus \xB7 Space exploration","29\xA2",1991,"United States",1.38],508:["Neptune \xB7 Space exploration","29\xA2",1991,"United States",1.38],509:["Pluto \xB7 Space exploration","29\xA2",1991,"United States",1.38],510:["Diamond Head","41\xA2",2007,"United States",.75],511:["Five Finger","41\xA2",2007,"United States",.75],512:["Grays Harbor","41\xA2",2007,"United States",.75],513:["Umpqua River","41\xA2",2007,"United States",.75],514:["St. George Reef","41\xA2",2007,"United States",.75],515:["Acadia \xB7 National parks","Forever",2016,"United States",1.38],516:["Mount Rainier \xB7 National parks","Forever",2016,"United States",1.38],517:["Glacier Bay \xB7 National parks","Forever",2016,"United States",1.38],518:["Grand Canyon \xB7 National parks","Forever",2016,"United States",1.38],519:["Arches \xB7 National parks","Forever",2016,"United States",1.38],520:["Haleakal\u0101 \xB7 National parks","Forever",2016,"United States",1.38],521:["Route 66 \xB7 Illinois","Forever",2026,"United States",1.38],522:["Route 66 \xB7 Missouri","Forever",2026,"United States",1.38],523:["Route 66 \xB7 Kansas","Forever",2026,"United States",1.38],524:["Route 66 \xB7 Oklahoma","Forever",2026,"United States",1.38],525:["Route 66 \xB7 Texas","Forever",2026,"United States",1.38],526:["Route 66 \xB7 New Mexico","Forever",2026,"United States",1.38],527:["Route 66 \xB7 Arizona","Forever",2026,"United States",1.38],528:["Route 66 \xB7 California","Forever",2026,"United States",1.38],319:["Threepenny beaver","3 pence",1851,"Canada",1.2878],320:["Victoria \xB7 Large Queen","6\xA2",1868,"Canada",.88],321:["Imperial penny postage","2\xA2",1898,"Canada",1.3763],322:["George V","5\xA2",1922,"Canada",.8549],324:["Slanted numeral","60 r\xE9is",1844,"Brazil",1.4414],325:["Pedro II","10 r\xE9is",1866,"Brazil",.8013],327:["Ceres","1 real",1856,"Corrientes",.8822],328:["Christopher Columbus \xB7 Pair","5 and 10 centavos",1853,"Chile",1.6708],329:["Pacific Steam Navigation Company","1 real",1857,"Peru",1.2313],330:["Lima\u2013Callao railway","5 centavos",1871,"Peru",.9844],350:["Confederation arms \xB7 Block","8 \xD7 20 centavos",1859,"Granadine Confederation",1.4682],351:["Confederation arms \xB7 Strip","5 \xD7 2\xBD centavos",1859,"Granadine Confederation",3.2491],352:["Liberty","10 centavos",1877,"United States of Colombia",.8735],401:["Post Office \xB7 Victoria","1 penny",1847,"Mauritius",.9],402:["Post Paid \xB7 Victoria","2 pence",1848,"Mauritius",.87],403:["Penny Red \xB7 Plate 148","1 penny","19th century","Great Britain",.8427],384:["Ceres","40 centimes",1850,"France",.85],385:["Napoleon III","1 centime","1860s","France",.845],386:["Isabella II","6 cuartos",1850,"Spain",.8109],387:["Isabella II \xB7 Color error","2 reales",1851,"Spain",.83],388:["Lion and axe","4 skilling",1855,"Norway",.8339],390:["Victor Emmanuel II","15 centesimi",1863,"Kingdom of Italy",.9576],391:["Victor Emmanuel II","40 centesimi",1863,"Kingdom of Italy",.8426],392:["Giuseppe Garibaldi","15 centesimi",1910,"Kingdom of Italy",.7978],393:["Turin\u2013Rome air mail","25 centesimi",1917,"Kingdom of Italy",1.5566],381:["Sphinx and pyramid","1 piastre",1867,"Egypt",1.2638],382:["Fuad I","50 piastres",1926,"Egypt",.559],383:["Suez Canal Company","20 centimes",1868,"Egypt",1.2987],379:["Lion of Judah","4 guerches",1894,"Ethiopia",.835],380:["Throne of Solomon","\xBC guerche",1909,"Ethiopia",.6801],405:["Elizabeth II","10 shillings",1953,"Nigeria",1.576],406:["Coronation pair \xB7 George VI","2 \xD7 \xBD penny",1937,"South Africa",1.5388],404:["Lion","50 cents",1964,"Kenya",.872],355:["Universal postage","1 penny",1901,"New Zealand",.8267],357:["Dragons","48 mon",1871,"Japan",1.0184],358:["Cherry blossoms","10 sen",1872,"Japan",.9003],359:["New Year \xB7 Mount Fuji","1\xBD sen",1935,"Japan",.8414],360:["Nikk\u014D National Park","2 sen",1938,"Japan",.6164],361:["Letter Writing Week \xB7 Kyoto","24 yen",1958,"Japan",1.3459],362:["Letter Writing Week \xB7 Sailing ships","30 yen",1959,"Japan",1.3563],363:["Letter Writing Week \xB7 Hakone","30 yen",1961,"Japan",1.3382],364:["Letter Writing Week \xB7 Nihonbashi","40 yen",1962,"Japan",1.3487],353:["George V","1 penny",1914,"Australia",.8357],354:["Kangaroo and map","\xA32",1913,"Australia",.7687],356:["Inverted Lake Taup\u014D","4 pence",1904,"New Zealand",.8491],366:["Queen Victoria","4 annas",1854,"India",.9302],367:["Queen Victoria \xB7 Imprimatur","2 annas",1856,"India",.8743],368:["Edward VII","1 rupee",1902,"India",.8403],365:["Lion Capital of Ashoka","1\xBD annas",1947,"India",.6078],369:["Mahatma Gandhi","10 rupees",1948,"India",.6634],370:["Shatrunjaya temples","15 rupees",1949,"India",1.3426],371:["Small Dragon","1 candareen",1885,"Imperial China",.8606],372:["Coiling dragon","\xBD cent",1897,"Imperial China",.8591],373:["Carp","20 cents",1902,"Imperial China",.8641],374:["Coiling dragon","7 cents",1908,"Imperial China",.8744],375:["Coiling dragon","3 cents",1910,"Imperial China",.846],376:["Temple of Heaven","2 cents",1909,"Imperial China",1.3178],377:["Chinese junk","5 cents",1923,"Republic of China",.9042],378:["Reaper","20 cents",1923,"Republic of China",.8829],344:["King Chulalongkorn","1 solot",1883,"Siam",.8594],345:["King Chulalongkorn","1 att",1883,"Siam",.8056],346:["King Chulalongkorn","1 sio",1883,"Siam",.8578],347:["King Chulalongkorn","1 sik",1883,"Siam",.8808],348:["King Chulalongkorn","1 fueang",1883,"Siam",.8473],349:["King Chulalongkorn","1 salung",1883,"Siam",.8621],341:["Black One","1 kreuzer",1849,"Kingdom of Bavaria",.9862],413:["Imperial arms","3 kreuzer",1850,"Austrian Empire",.8389],414:["Tughra \xB7 Block of four","",1863,"Ottoman Empire",.7369],333:["Victor Emmanuel II","5 centesimi",1851,"Kingdom of Sardinia",.8813],334:["Fleur-de-lis","5 centesimi",1852,"Duchy of Parma",.8179],335:["Estense eagle","25 centesimi",1852,"Duchy of Modena",.8778],336:["Lion of Tuscany","1 crazia",1853,"Grand Duchy of Tuscany",.8511],337:["Naples \xB7 Royal arms","\xBD grano",1858,"Kingdom of the Two Sicilies",.9853],338:["Sicily \xB7 Ferdinand II","\xBD grano",1859,"Kingdom of the Two Sicilies",.9007],339:["Provisional government","\xBD bajocco",1859,"Romagna",.8533],340:["Crossed keys","2 centesimi",1867,"Papal States",1.1691],342:["Imperial yacht","5 marks","Early 1900s","German Caroline Islands",1.4578],415:["Germania \xB7 Overprint","2 pfennig",1920,"Free City of Danzig",.8507],416:["City view","1 gulden","1930s","Free City of Danzig",1.3394],326:["Confederation arms","5 centavos",1858,"Argentine Confederation",1.0239],300:["Prague Castle \xB7 Hrad\u010Dany","200 h","1918\u201320","Czechoslovakia",1.2097],301:["Breaking the chains","50 h",1920,"Czechoslovakia",.8689],302:["Newspaper post \xB7 Falcon","2 h",1918,"Czechoslovakia",1.0124],303:["Chain breaker \xB7 Verigar","15 h",1919,"Kingdom of Serbs, Croats and Slovenes",.9767],304:["King Peter I","2 dinars",1921,"Kingdom of Serbs, Croats and Slovenes",.8822],305:["King Alexander","1 dinar",1923,"Kingdom of Serbs, Croats and Slovenes",.8487],394:["Royal portrait","3 dinars",1926,"Kingdom of Serbs, Croats and Slovenes",.8105],395:["Alexander I","30 dinars",1931,"Yugoslavia",.8075],396:["Peter II","1 dinar",1935,"Yugoslavia",.8329],397:["Partisan","6 dinars",1945,"Yugoslavia",1.25],398:["Fruit harvest","10 dinars","1950s","Yugoslavia",.7989],399:["Sisak ironworks","10 dinars","1950s","Yugoslavia",.7678],400:["Railways","50 dinars",1986,"Yugoslavia",1.1254],306:["Imperial arms","10 kopeks",1857,"Russian Empire",.7294],307:["Sword breaking a chain","35 kopeks",1918,"Soviet Russia",.8072],308:["Surcharged 250 rubles","7,500 rubles",1922,"Soviet Russia",.93],309:["Surcharged 50 kopeks","30 rubles","1920s","Soviet Russia",.7462],418:["Republic arms","2 kopeks",1921,"Far Eastern Republic",.8005],417:["Chita issue","20 kopeks",1922,"Far Eastern Republic",.7032],311:["Hammer and compass \xB7 Official mail","12 pfennig",1954,"East Germany",.8667],310:["Postal centenary \xB7 Mounted courier","10 kopeks",1958,"Soviet Union",1.3783],343:["Union of Egypt and Syria","15 milliemes",1958,"United Arab Republic",.51],312:["Orange tree","1 penny",1868,"Orange Free State",.8567],313:["V.R.I. overprint","1 penny",1900,"Orange Free State",.8581],331:["Victoria Falls","1 shilling",1955,"Rhodesia and Nyasaland",1.2179],332:["Kariba hydroelectric station","3 pence",1960,"Rhodesia and Nyasaland",1.5],407:["Hawaiian Missionary","13\xA2",1851,"Kingdom of Hawai\u02BBi",.7301],408:["Kamehameha III","13\xA2",1853,"Kingdom of Hawai\u02BBi",.8],409:["Kamehameha V","5\xA2",1866,"Kingdom of Hawai\u02BBi",.7916],410:["Mataio Kek\u016Ban\u0101o\u02BBa","18\xA2",1871,"Kingdom of Hawai\u02BBi",.8356],411:["Princess Victoria Kam\u0101malu","1\xA2",1878,"Kingdom of Hawai\u02BBi",.7878],412:["Queen Lili\u02BBuokalani","2\xA2",1891,"Kingdom of Hawai\u02BBi",.8174],315:["Heraldic flowers","5 pence",1860,"Newfoundland",.9967],316:["Francis Bacon","6\xA2",1910,"Newfoundland",.7722],318:["Colonial Building","20\xA2",1928,"Newfoundland",1.25],317:["Balbo flight \xB7 Air mail","$4.50",1933,"Newfoundland",1.5202]},rh=i=>i>=500?km(i,Ua[i]):window.stampScans?.[i]||"assets/stamps/"+i+".webp";var kt=i=>document.getElementById(i),bd=(i,e,t)=>Math.max(e,Math.min(t,i)),Po=(i,e,t)=>{let n=document.createElement(i);return n.className=e,t&&(n.textContent=t),n};function h_(i){let e=kt("stampLoupe"),t=kt("stampGlass"),n=kt("specimen"),s=new Map,r,o=1,a=0,l=0,c,h,u=!1;function f(){let x=Math.max(0,(n.width*o-t.clientWidth)/2+14),y=Math.max(0,(n.height*o-t.clientHeight)/2+14);a=bd(a,-x,x),l=bd(l,-y,y),n.style.transform="translate("+a+"px,"+l+"px) scale("+o+")",kt("actualSize").textContent=Math.round(o*100)+"%",kt("smallerStamp").disabled=o===1,kt("largerStamp").disabled=o===4,t.style.cursor=o===1?"zoom-in":s.size?"grabbing":"grab"}function d(x,y=0,S=0){let M=bd(x,1,4);a=y-(y-a)*M/o,l=S-(S-l)*M/o,o=M,o===1&&(a=l=0),f()}function m(x,y){let S=t.getBoundingClientRect();return[x-S.left-S.width/2,y-S.top-S.height/2]}function v(x,y){let[S,M,E,A,b]=Ua[y];g(x),kt("specimenName").textContent=S,kt("specimenInfo").textContent=[A,E,M,y>=500?"Illustration":null].filter(Boolean).join("  \xB7  "),n.src=rh(y),n.alt=S;let _=x.querySelector("img").getBoundingClientRect();if(n.style.aspectRatio=b,n.style.setProperty("--ratio",b),e.showModal(),d(1),!i.matches){let T=n.getBoundingClientRect(),R=_.left+_.width/2-T.left-T.width/2,D=_.top+_.height/2-T.top-T.height/2;h=n.animate([{transform:"translate("+R+"px,"+D+"px) scale("+_.width/T.width+")"},{transform:"translate("+R*.56+"px,"+D*.56+"px) scale(.73) rotate(-3deg)",offset:.4},{transform:"none"}],{duration:360,easing:"cubic-bezier(.2,.65,.2,1)"})}}function g(x){r=x,r.classList.add("empty")}function p(){if(!e.open)return;h?.cancel();let x=r.querySelector("img").getBoundingClientRect(),y=n.getBoundingClientRect();if(r.classList.remove("empty"),e.close(),s.clear(),c=null,r.focus({preventScroll:!0}),!i.matches&&x.width){let S=y.left+y.width/2-x.left-x.width/2,M=y.top+y.height/2-x.top-x.height/2;r.querySelector("img").animate([{transform:"translate("+S+"px,"+M+"px) scale("+y.width/x.width+")"},{transform:"none"}],{duration:280,easing:"ease-out"})}}kt("putBack").onclick=p,kt("smallerStamp").onclick=()=>d(o/1.5),kt("largerStamp").onclick=()=>d(o*1.5),kt("actualSize").onclick=()=>d(1),e.oncancel=x=>{x.preventDefault(),p()},window.addEventListener("keydown",x=>{if(!(!e.open||x.ctrlKey||x.metaKey||x.altKey)){if(x.key==="Escape")p();else if(["+","="].includes(x.key))d(o*1.5);else if(x.key==="-")d(o/1.5);else if(x.key==="0")d(1);else if(x.key.startsWith("Arrow"))a+=x.key==="ArrowRight"?-48:x.key==="ArrowLeft"?48:0,l+=x.key==="ArrowDown"?-48:x.key==="ArrowUp"?48:0,f();else return;x.preventDefault()}}),t.onwheel=x=>{x.preventDefault(),d(o*Math.exp(-x.deltaY*.0035),...m(x.clientX,x.clientY))};function w(){let[x,y]=s.values();return y?{u:(x.x+y.x)/2,v:(x.y+y.y)/2,d:Math.hypot(x.x-y.x,x.y-y.y)||1}:{u:x.x,v:x.y,d:1}}return t.onpointerdown=x=>{x.button===0&&(u=!1,h?.finish(),t.setPointerCapture(x.pointerId),s.set(x.pointerId,{x:x.clientX,y:x.clientY}),c={...w(),tap:s.size===1,over:x.target===n},f())},t.onpointermove=x=>{if(!s.has(x.pointerId)||!c)return;s.set(x.pointerId,{x:x.clientX,y:x.clientY});let y=w(),S=y.u-c.u,M=y.v-c.v;c.tap&&Math.hypot(S,M)<5||(a+=S,l+=M,d(o*y.d/c.d,...m(y.u,y.v)),c=y)},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{s.delete(x.pointerId)&&(x.type==="pointerup"&&c?.tap&&(c.over?d(o>1?1:2.2,...m(x.clientX,x.clientY)):u=!0),c=s.size?w():null,f())},t.onclick=()=>{u&&p()},window.addEventListener("resize",()=>{e.open&&d(1)}),{lift:v,putBack:p,mount:g,get active(){return e.open}}}function Fm({reduce:i,stop:e}){let t=kt("albumReader"),n=kt("stampBook"),s=kt("albumPages"),r=kt("volume"),o=matchMedia("(max-aspect-ratio:1/1)"),a=h_(i),l=Ir.map(()=>0),c=0,h=null,u,f=!1,d=()=>o.matches?1:2,m=()=>Ir[c],v=()=>Math.floor(l[c]/d())*d(),g=()=>m().pages.length;for(let M of Ir)r.add(new Option(M.title));function p(M,E){let A=m().pages[M],b=Po("section","albumLeaf "+E);b.setAttribute("aria-label",m().title+", page "+(M+1));let _=Po("div","leafContents");for(let T of A){let R=Po("div","stockStrip"),D=T.reduce((z,L)=>z+Ua[L][4],0),k=Math.min(110/A.length,(96-T.length*2.2)/D);for(let z of T){let[L,F,N,G,Z]=Ua[z],H=Po("button","mounted"),O=Po("img","stampImage");O.draggable=!1,O.alt=L,z<500&&!window.stampScans&&O.addEventListener("error",()=>setTimeout(()=>{O.isConnected&&(O.src=rh(z))},300),{once:!0}),O.src=rh(z),H.dataset.stamp=z,H.style.width=k*Z+"%",H.style.aspectRatio=Z,H.style.setProperty("--tilt",(z*17%23-11)*.115+"deg"),H.style.setProperty("--offset",(z*3%7-3)*.45+"%"),H.setAttribute("aria-label",["Examine "+L,G,F,N].filter(Boolean).join(", ")),H.setAttribute("aria-haspopup","dialog"),H.append(O),H.onclick=q=>{h||f&&q.detail||!O.naturalWidth||(l[c]=M,a.lift(H,z))},R.append(H)}_.append(R)}return b.append(_),b}function w(){h&&(h.cancel(),h=null);let M=v(),E=d();n.classList.toggle("onePage",E===1),t.style.setProperty("--cover",m().cloth),n.classList.toggle("blackStock",m().dark),s.replaceChildren(p(M,E===1?"right":"left")),E===2&&s.append(p(M+1,"right")),kt("pageBack").disabled=M===0,kt("pageAhead").disabled=M+E>=g(),kt("leafCount").textContent=(E===1?M+1:M+1+" \u2013 "+(M+2))+" / "+g(),s.inert=!1}function x(M){let E=v()+d()*M;if(h||E<0||E>=g())return;if(l[c]=E,i.matches){w();return}let A=M>0,b=d()===1,_=s.querySelector(b||A?".right":".left"),T=b?"right":A?"left":"right",R=p(E+(!b&&!A?1:0),T),D=b?R:p(E+(A?1:0),A?"right":"left");_.before(D),_.style.zIndex=2;let k=Po("div","glassine "+(b||A?"right":"left"));_.after(k),k.animate([{opacity:0,transform:"rotateY(0deg)"},{opacity:.82,transform:"rotateY(0deg)",offset:.24},{opacity:.67,transform:"rotateY("+-M*75+"deg)",offset:.58},{opacity:.14,transform:"rotateY("+-M*179+"deg)"}],{duration:b?215:450,easing:"ease-in-out"}),s.inert=!0;let z=M*-90,L={transform:"rotateY("+z+"deg)",filter:"brightness(.68)"},F={transform:"rotateY(0)",filter:"brightness(1)"};h=_.animate([F,L],{duration:215,easing:"ease-in",fill:"forwards"}),h.onfinish=()=>{if(_.remove(),b){w();return}s.append(R),R.style.zIndex=2,h=R.animate([{...L,transform:"rotateY("+-z+"deg)"},F],{duration:245,easing:"ease-out"}),h.onfinish=w}}function y(M=0){t.open||(e(),c=M,document.body.classList.add("browsing"),r.selectedIndex=c,w(),t.showModal(),kt("closeAlbum").focus())}function S(){t.open&&(a.putBack(),h?.cancel(),h=null,u=null,document.body.classList.remove("browsing"),t.close(),s.replaceChildren())}return r.onchange=()=>{c=r.selectedIndex,w(),kt("closeAlbum").focus()},kt("closeAlbum").onclick=S,kt("pageAhead").onclick=()=>x(1),kt("pageBack").onclick=()=>x(-1),t.oncancel=M=>{M.preventDefault(),S()},window.addEventListener("keydown",M=>{if(!(!t.open||a.active||M.defaultPrevented||M.target===r||M.metaKey||M.ctrlKey||M.altKey)){if(M.key==="Escape")S();else if(M.key==="ArrowLeft"||M.key==="PageUp")x(-1);else if(M.key==="ArrowRight"||M.key==="PageDown")x(1);else return;M.preventDefault()}}),n.onpointerdown=M=>{M.isPrimary&&M.button===0&&!h&&(f=!1,u=[M.clientX,M.clientY])},n.onpointermove=M=>{!u||!M.isPrimary||Math.abs(M.clientX-u[0])>12&&(f=!0,n.setPointerCapture(M.pointerId))},n.onpointerup=M=>{if(!u||!M.isPrimary)return;let E=M.clientX-u[0],A=M.clientY-u[1];u=null,Math.abs(E)>36&&Math.abs(E)>Math.abs(A)&&(f=!0,x(E<0?1:-1))},n.onpointercancel=()=>{u=null},n.onclick=M=>{if(f){f=!1;return}if(M.target.closest("button"))return;let E=n.getBoundingClientRect(),A=(M.clientX-E.left)/E.width;(A<.22||A>.78)&&x(A>.5?1:-1)},o.addEventListener("change",()=>{if(!t.open)return;let M=a.active&&s.querySelector(".empty").dataset.stamp;w(),M&&a.mount(s.querySelector('[data-stamp="'+M+'"]'))}),{open:y,close:S,get active(){return t.open}}}var oh=[[-1.96485,-1.60778,.59894,.079,76],[-1.9853,-1.6207,.5659,-.022,70],[-1.97819,-1.61568,.53249,.068,12],[-1.98318,-1.61722,.49927,-.01,86],[-1.99426,-1.6193,.46604,.101,96]],ah=.0285,u_=.42854,Bm=i=>u_+(5-i)*ah,Om=new dn(new P(-2.18,.427,-1.79),new P(-1.78,.62,-1.44));function d_(i,e){for(let t of[...e]){if(t.name!=="Family | Books and stationery")continue;let n=t.material.uniforms.id.value,s=oh.findIndex(f=>f[4]===n);if(s<0&&n!==91)continue;let r=t.geometry,o=r.attributes.position,a=new P,l=new Int8Array(o.count).fill(-1);for(let f=0;f<o.count;f++){if(a.fromBufferAttribute(o,f),!Om.containsPoint(a))continue;let d=s>=0?s:[.5625,.5293,.4962,.4631,0].findIndex(x=>a.y>x);l[f]=d,d===2&&(a.x-=.009,a.z-=.022);let[m,v,g,p]=oh[d],w=(a.z-v)*Math.cos(p)-(a.x-m)*Math.sin(p);o.setXYZ(f,a.x+.087*w*Math.sin(p),Bm(d)+(a.y-g)*ah/.0375,a.z-.087*w*Math.cos(p))}r.computeBoundingSphere();let c=Array.from(oh,()=>[]),h=[],u=r.index.array;for(let f=0;f<u.length;f+=3)(c[l[u[f]]]||h).push(u[f],u[f+1],u[f+2]);r.setIndex(h);for(let[f,d]of c.entries()){if(!d.length)continue;let m=n===91,v=new ot(m?Ir[f].dark?"#383842":"#f7f5ef":Ir[f].cloth);!m&&f===0&&v.multiplyScalar(.72);let g=new ht;for(let[y,S]of Object.entries(r.attributes))g.setAttribute(y,S);g.setIndex(d);let p=t.material,w=new Ne({vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,side:p.side,uniforms:{...p.uniforms,base:{value:new P(...v)},id:{value:m?91:94},rough:{value:m?.78:.59},cloth:{value:0}}}),x=new Ge(g,w);x.name=m?"Album | Leaves":"Album | Binding",x.userData={group:t.userData.group,volume:f},i.add(x),e.push(x)}}}function Vm(){let i=new P(-2.465,.922,-2.18),e=new Ct;return e.position.copy(i),e.lookAt(-2.058,.469,-1.628),[i.toArray(),e.quaternion.toArray(),Te.degToRad(43)]}function Nm(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.lineWidth=3.2,i.strokeRect(-50,-50,100,100),i.beginPath();for(let s=0;s<24;s++){let r=Math.PI*s/12,o=s%2?34:s%6?39:52;i.lineTo(o*Math.cos(r),o*Math.sin(r))}i.closePath(),i.stroke(),i.fill(new Path2D("M0 -30L6 -6 30 0 6 6 0 30 -6 6 -30 0 -6 -6Z")),i.restore()}function zm(i,e){let t=document.createElement("canvas");t.width=i?900:1200,t.height=i?1200:96;let n=t.getContext("2d");if(n.strokeStyle=n.fillStyle="#ffcf62",i){for(let o of[303,313])n.fillRect(o,0,5,1200);Nm(n,154,1027,78);let r=n.createLinearGradient(22,0,53,0);for(let[o,a]of[[0,"#0000"],[.4,"#2c0c0080"],[.59,"#ffffff24"],[1,"#fff0"]])r.addColorStop(o,a);n.fillStyle=r,n.fillRect(22,0,31,1200)}else{for(let r of[13,302,596,890,1160])n.fillRect(r,0,5,96),n.fillRect(r+24,0,5,96);Nm(n,1030,48,67)}let s=new Fn(t);return s.anisotropy=8,new Ne({transparent:!0,depthWrite:!1,uniforms:{image:{value:s},night:e},vertexShader:`varying vec2 st; varying vec3 view;
     void main(){
       st=uv;vec4 p=modelViewMatrix*vec4(position,1.);
       view=transpose(normalMatrix)*p.xyz;
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:`varying vec2 st;varying vec3 view;uniform sampler2D image;uniform float night;
     void main(){
       vec4 t=texture2D(image,st);
       float glint=.5+.5*sin(st.x*8.+st.y*5.+normalize(view).x*14.);
       vec3 foil=mix(vec3(.88,.59,.17),vec3(1.,.935,.63),glint);
       vec3 paint=mix(t.rgb,foil,smoothstep(.04,.14,t.r-t.b));
       gl_FragColor=vec4(paint*mix(vec3(1.),vec3(.83,.56,.33),night),t.a);
     }`})}function Gm({scene:i,meshes:e,night:t,camera:n}){d_(i,e);let s=zm(!0,t),r=zm(!1,t);oh.forEach(([d,m,,v],g)=>{let p=Bm(g),w=new Ge(new mt(.242,.332),s);w.position.set(d,p+3e-4,m),w.rotation.set(-Math.PI/2,-Math.PI/2-v,0,"YXZ");let x=new Ge(new mt(.33,ah*.935),r);x.position.set(d+.12545*Math.sin(v),p-ah*.5,m-.12545*Math.cos(v)),x.rotation.y=Math.PI-v;for(let y of[w,x])y.name="Album | Gold tooling",y.userData.group=7,i.add(y),e.push(y)});let o=new Mn,a=Om.clone().expandByPoint(new P(-2.46,.42,-1.84)),l=new he,c=new P,h=Object.entries(Xs).map(([d,m])=>({name:d,a:Ra(m),b:Ra(m).add(new P(Math.sin(m.angle),0,Math.cos(m.angle)).multiplyScalar(.144))}));h.push({name:"pad",a:Pr,b:Pr});function u(d){return c.copy(d).project(n),new he((c.x+1)*innerWidth/2,(1-c.y)*innerHeight/2)}let f=e.filter(d=>d.isMesh&&d.userData.group<=10&&!d.material.transparent);return(d,m)=>{if(n.position.y>3.4||a.distanceToPoint(n.position)>5.5||(o.setFromCamera({x:d.clientX*2/innerWidth-1,y:1-d.clientY*2/innerHeight},n),!o.ray.intersectsBox(a)))return null;let v=o.intersectObjects(f,!1)[0],g=v?.object;if(!g)return null;if(g.userData.stationery)return g.userData.stationery;if(g.userData.volume!=null)return g.userData.volume;if(g.name!=="Family | Coffee table")return null;if(m.visible&&o.intersectObject(m,!1)[0]?.distance<v.distance)return"sheet";let p=l.set(d.clientX,d.clientY),w=d.pointerType==="touch"?19:7,x=null;for(let{a:y,b:S,name:M}of h){let E=u(y),A=u(S).sub(E),b=Te.clamp(p.clone().sub(E).dot(A)/(A.lengthSq()||1),0,1),_=p.distanceTo(E.addScaledVector(A,b));_<w&&(w=_,x=M)}return x}}var Hm=`uniform float isNight;
uniform float secondary;
uniform vec2 bathPlane;
varying vec3 wp,axis;
varying vec2 weave;

float fleck(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
}

void main(){
    if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
    vec3 n=normalize(axis);
    vec3 eye=normalize(cameraPosition-wp);
    float rim=pow(1.-abs(dot(n,eye)),3.);
    float windowLight=clamp(dot(n,vec3(.25,.57,.782)),0.,1.);
    float fill=dot(n,vec3(-.52,.74,-.426));
    float nap=fleck(floor((wp.xy+wp.z*vec2(.56,.78))*1210.))-.5;
    float light=.74+.18*fill+.35*windowLight+.12*n.y;
    vec3 col;
    #ifdef PLAID
        // Red and near-black yarn cross in diagonal pairs in the mixed
        // squares. Average the twill before its pitch drops below a pixel.
        vec2 p=weave/.048+vec2(.43,.28);
        vec2 d=clamp(fwidth(p),vec2(.003),vec2(.9));
        vec2 yarn=smoothstep(-d*.52,d*.52,abs(mod(p,2.)-1.)-.5);
        float phase=21.*(p.x-p.y)+.135*nap;
        float thread=sin(6.283185*phase);
        float detail=1.-smoothstep(.19,.65,fwidth(phase));
        float twill=.50+.48*detail*smoothstep(-.5,.5,thread)-.24*detail;
        float red=mix(yarn.x,yarn.y,twill);
        col=mix(vec3(.077,.061,.078),vec3(.934,.041,.149),red);
        float gather=.61+.39*smoothstep(.041,.086,weave.y);
        gather*=1.-.38*smoothstep(.299,.372,weave.y);
        col*=light*gather*(1.+.24*nap+.044*thread*detail);
        col+=vec3(.073,.055,.057)*rim+.024*nap;
    #else
        float tufts=sin(125.*wp.x+5.*sin(32.*wp.y+62.*wp.z));
        float shade=.71+.11*tufts+.29*nap;
        #ifdef HAIR
           shade=weave.x*(.71+.68*weave.y)+.075*nap;
        #endif
        col=mix(vec3(.267,.196,.156),vec3(.955,.912,.845),clamp(shade-.33,.0,1.));
        col=col*light+.048*rim+.067*windowLight;
    #endif
    col*=mix(vec3(1.),vec3(.78,.57,.408)*(.88+.2*fill),isNight);
    if(secondary>2.5)col*=.5;
    gl_FragColor=vec4(col,1.);
}
`;var{sin:qt,cos:ys,PI:Zs,sqrt:p_,pow:wd}=Math,xs=P,lh=i=>Math.exp(-i*i),js=.8;function Sd(i,e,t){i*=js,e=.0485+(e-.0485)*js,t*=js;let n=Te.clamp(e/.075,0,1.293),s=Math.max(e-.075*n,0),r=.957+(.048+t)*ys(n)-s*.962+Math.min(e+.11,0)*.09,o=-.473-(.048+t)*qt(n)-s*.274-Math.min(e,0);return new xs(-2.95-i,r,o)}function Md(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<e;l++){let[c,h,u]=t(a/i,l*2*Zs/e);if(n.push(c.x,c.y,c.z),s.push(h,u),a===i)continue;let f=a*e+l,d=a*e+(l+1)%e;r.push(f,f+e,d,d,f+e,d+e)}let o=new ht;return o.setAttribute("position",new et(n,3)),o.setAttribute("uv",new et(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function m_(i,e){let t=qt(e),n=ys(e),s=1-i,r=.156*wd(s,.81)+.009,o=.72-.15*qt(Zs*i)+.25*i*i,a=r*t,l=-.116+.284*i+.027*qt(Zs*i)+qt(o)*a,c=.035+.207*i-.017*qt(Zs*i)+.008*qt(8*i+1)-ys(o)*a,h=t-.16*qt(6*i+.7),u=.011*qt(8*h+1.1)+.006*qt(16*t+5*i)-.025*lh((h+.26)*5.4)+.017*lh((h-.48)*4)+.009*qt(23*i+4*t)*lh((i-.77)*5),d=.003+(.021+.034*s+u)*(1+n)*.5*Te.smoothstep(i,-.015,.21)+.007*lh((i-.87)*8);return[Sd(l,c,d),a+.004*qt(5*t+3*i)*s,.367*i+.009*qt(4*t+6*i)*s]}function g_(i,e){let t=2*i-1,n=wd(Math.max(0,1-wd(t,10)),.45),s=.172*t,r=-.043*qt(e)*n+.005*ys(t*8)-.009*t*t,o=-.118+.659*s+.752*r,a=.039-.752*s+.659*r,l=.034+.028*n*ys(e)+.003*qt(17*t+e);return[Sd(o,a,l),s,e]}function v_(i,e){let t=.041*(1+.038*qt(5*e)*qt(7*Zs*i)),n=new xs(-ys(Zs*i),qt(Zs*i)*qt(e),qt(Zs*i)*ys(e));return[Sd(.181,.265,.048).addScaledVector(n,t*js),i,e]}function x_(i){let t=new st(new Float32Array(201600),3),n=new st(new Float32Array(22400*9),3),s=new st(new Float32Array(22400*6),2),r=1612;function o(){return r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296}let a=new xs,l=new xs,c=new xs,h=new xs,u=new xs,f=new xs,d=new xs,m=0;for(let g of i){let{position:p,normal:w}=g.attributes,x=g.index.array,y=[],S=0;for(let A=0;A<x.length;A+=3)a.fromBufferAttribute(p,x[A]),l.fromBufferAttribute(p,x[A+1]).sub(a),c.fromBufferAttribute(p,x[A+2]).sub(a),S+=l.cross(c).length(),y.push(S);let M=m===0?16400:22400,E=0;for(let A=m;A<M;A++){let b=S*(A-m+o())/(M-m);for(;y[E]<b;)E++;let _=3*E,T=p_(o()),R=T*o();h.setScalar(0),u.setScalar(0);for(let L=0;L<3;L++){let F=L===0?1-T:L===1?T-R:R;h.addScaledVector(a.fromBufferAttribute(p,x[_+L]),F),u.addScaledVector(a.fromBufferAttribute(w,x[_+L]),F)}u.normalize();let D=qt(95*h.x+57*h.z+2*qt(103*h.y)),k=ys(134*h.y-81*h.x+D);a.set(.39*D+.16,.43*k-.36,.46*ys(97*h.x-123*h.z)),l.set(o()-.5,o()-.5,o()-.5),d.copy(u).add(a).addScaledVector(l,.47).normalize(),f.crossVectors(d,l).setLength((19e-5+64e-5*o())*js),d.multiplyScalar((.009+.012*o()+.003*k)*js).add(h);let z=.76+.18*D+.12*k+.47*o();for(let L=0;L<3;L++){let F=3*A+L,N=L===2?d:a.copy(h).addScaledVector(f,L?1:-1);t.setXYZ(F,N.x,N.y,N.z),n.setXYZ(F,u.x,u.y,u.z),s.setXY(F,z,L===2?1:0)}}m=M}let v=new ht;return v.setAttribute("position",t),v.setAttribute("normal",n),v.setAttribute("uv",s),v}function Wm(i){let e=Md(72,28,g_),t=Md(26,40,v_);function n(s,r,o){let a=new Ne({uniforms:{isNight:i.isNight,secondary:i.secondary,bathPlane:i.bathPlane},defines:{[o]:1},side:Gt,fragmentShader:Hm,vertexShader:`
        varying vec3 wp,axis;
        varying vec2 weave;
        void main(){
          wp=position;axis=normal;weave=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`}),l=new Ge(r,a);return l.name="Family | Christmas hat \xB7 "+s,l.userData.group=7,l}return[n("Buffalo plaid",Md(88,96,m_),"PLAID"),n("Cuff",e,"FUR"),n("Pom-pom",t,"FUR"),n("Guard hairs",x_([e,t]),"HAIR")]}var Xm=(i,e,t)=>Math.max(e,Math.min(t,i));function ka(i){let e=Math.sin(i*12.9898+56.39)*43758.5453;return 2*(e-Math.floor(e))-1}function y_(i){let e=(i-66)/44,t=-3.5+5.7*ka(i)+7*e**3;return 440*2**((i-69+t/100)/12)}function qm(){let i,e,t,n=new Set;function s(){if(!i){i=new AudioContext({latencyHint:"interactive"});let l=i.createDynamicsCompressor();l.threshold.value=-12,l.knee.value=9,l.ratio.value=5,l.attack.value=.003,l.release.value=.21,l.connect(i.destination),e=i.createGain(),e.gain.value=.224,e.connect(l);let c=i.createConvolver(),h=i.sampleRate,u=i.createBuffer(2,Math.floor(h*.82),h);for(let m=0;m<2;m++){let v=u.getChannelData(m),g=0;for(let p=Math.floor(h*.011);p<v.length;p++)g=.78*g+.22*(2*Math.random()-1),v[p]=g*Math.exp(-8*p/v.length)}c.buffer=u;let f=i.createGain();f.gain.value=.95,e.connect(c).connect(f).connect(l),t=i.createBuffer(1,Math.floor(h*.09),h);let d=t.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=(2*Math.random()-1)*Math.exp(-6*m/d.length)}if(i.state!=="running")return i.resume()}function r(l,c,h,u){let f=i.createBufferSource(),d=i.createBiquadFilter(),m=i.createGain();f.buffer=t,d.type="lowpass",d.frequency.value=h,m.gain.value=u,f.connect(d).connect(m).connect(l),f.start(c)}function o(l,c){if(!e)return;let h=i.currentTime;for(let b of n)b.note===l&&b.stop(.023);n.size>=16&&n.values().next().value.stop(.018);let u=i.createStereoPanner(),f=i.createGain();u.pan.value=(l-64)*.009,f.connect(u).connect(e);let d=y_(l),m=Xm((l-29)/74,0,1),v=2.2*2**(-(l-42)/29),g=h+.002,p=g+Math.min(13,v*7),w=[],x={note:l,stop(b){if(!n.delete(x))return;let _=Math.max(i.currentTime,g+.04);f.gain.setTargetAtTime(0,_,b);for(let T of w)T.stop(_+b*7)}};n.add(x),r(u,g,1060+m*1250,1.7*c);for(let b of[118,272,520,974]){let _=i.createOscillator(),T=i.createGain();_.frequency.value=b+12*ka(l+b),T.gain.setValueAtTime(1e-4,g),T.gain.exponentialRampToValueAtTime(.196*c,g+.003),T.gain.exponentialRampToValueAtTime(1e-4,g+.128),_.connect(T).connect(f),_.start(g),_.stop(g+.14)}let y=(2.55+1.05*ka(l+37))*(1.55-m),S=l<32?[0]:l<45?[0,y]:[0,-y,y*.84],M=28e-5+65e-5*(1-m)**6+.0031*m**6,E=.8+c*.81,A=c*(.8+.22*m);for(let b=1;b<=22;b++){let _=d*b*Math.sqrt((1+M*b*b)/(1+M));if(_>=Math.min(12800,i.sampleRate*.45))break;let T=Math.abs(Math.sin(b*Math.PI/8.16)),R=b===1?.51+.55*m:2*T*(1+.24*ka(l*61+b))*Math.exp(-_/(3850*E))/b**(.76+.42*m);if(R<.002)continue;let D=v/(1+.115*(b-1)**1.34),k=b<=7?S.length:1;for(let z=0;z<k;z++){let L=i.createOscillator(),F=i.createGain();L.frequency.value=_*2**(S[z]/1200);let N=A*R*(z===0?1:.35)/(1+.35*(k-1)),G=g+z*62e-6+5e-4*(1+ka(b*143+l)),Z=G+.001+(.0031-.002*m)/b,H=Z+Math.min(.135,.9*D,.54/b),O=Math.min(p,H+D*6);F.gain.setValueAtTime(0,G),F.gain.linearRampToValueAtTime(N,Z),F.gain.exponentialRampToValueAtTime(N*(b===1?.64:b===2?.5:.59/b**.4),H),F.gain.exponentialRampToValueAtTime(N*45e-5,O),L.connect(F).connect(f),w.length===0&&(L.onended=()=>n.delete(x)),w.push(L),L.start(G),L.stop(O)}}}function a(l){for(let c of n)c.note===l&&l<89&&c.stop(.041+.057*Xm((63-l)/42,0,1))}return{prepare:s,strike:o,damp:a,quiet(){for(let l of n)l.stop(.022)}}}var Ci=i=>document.getElementById(i),ch=-3.532632,hh=.025865,Ad=-3.926,Ym="AWSEDFTGYHUJK",Zm=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],Td=i=>Zm[i%12]+(Math.floor(i/12)-1),jm=i=>ch+(i-26)*hh;function __(i){let e=[],t=[],n=[];for(let s=21;s<=108;s++){let r=Zm[s%12].includes("\u266F"),o=t.length+(r?0:.5),a={n:s,sharp:r,u:o,x:jm(o),vertices:[],down:!1};e[s]=a,r?n[o]=a:t.push(a)}for(let s of i){if(s.name!=="Family | Keyboard")continue;let r=s.material.uniforms.id.value;if(r!==39&&r!==81)continue;let o=s.geometry,{position:a,normal:l}=o.attributes;a.setUsage(Ws);for(let c=0;c<o.index.count;c+=3){let h=o.index.getX(c);o.index.setX(c,o.index.getX(c+1)),o.index.setX(c+1,h)}for(let c=0;c<a.count;c++){let h=2*ch-a.getX(c),u=a.getY(c);if(a.setX(c,h),l.setX(c,-l.getX(c)),r===39&&u<.73)continue;let f=26+(h-ch)/hh,d=r===39?n[Math.round(f)]:t[Math.floor(f)];d.p=a,d.vertices.push(c,u,Math.max(0,a.getZ(c)-Ad)*(d.sharp?.087:.065))}o.computeBoundingSphere()}return{keys:e,white:t,black:n}}function Km({camera:i,meshes:e,queue:t,sit:n,resize:s}){let{keys:r,white:o,black:a}=__(e),l=Ci("instrument"),c=Ci("keybed"),h=Ci("sustain"),u=qm(),f=new Map,d=new Set,m=new Mn,v=new P,g=new dn(new P(-4.3,.02,-4.36),new P(-2.76,1.13,-3.54)),p=e.filter(O=>O.isMesh&&O.userData.group<=10&&!O.material.transparent),w=/^Family \| (Upright case|Keyboard|Lattice music desk|Piano bench)$/,x,y=4,S=!1,M=!1,E=()=>12*(y+1);function A(O){m.setFromCamera({x:O.clientX*2/innerWidth-1,y:1-O.clientY*2/innerHeight},i)}function b(O){let{x:q,y:ue,z:Me}=i.position;if(ue>2.65||Me<-3.78||Me>0||q<-5.8||q>0||(A(O),!m.ray.intersectsBox(g)))return!1;let K=m.intersectObjects(p,!1)[0];return!!K&&w.test(K.object.name)&&K.point.y<1.13}function _(O){A(O);let{origin:q,direction:ue}=m.ray;function Me(Ce){return m.ray.at((Ce-q.y)/ue.y,v),(v.x-ch)/hh+26}let K=Me(.76066),le=a[Math.round(K)];if(le&&Math.abs(K-le.u)<.282&&v.z>=Ad&&v.z<=-3.823)return le;let oe=Me(.743);if(v.z>=Ad-.004&&v.z<=-3.761)return o[Math.floor(oe)]}function T(O){if(!O.tag)return;let{sharp:q,down:ue,x:Me,tag:K}=O;v.set(Me,(q?.76066:.743)-(ue?.008:0),q?-3.854:-3.793).project(i),K.style.left=(1+v.x)*50+"%",K.style.top=(1-v.y)*50+"%",K.classList.toggle("pressed",ue)}function R(){let O=Math.max(y===1?11.4:9.4,Math.min(25,innerWidth/57),i.aspect*11),q=O*.5,ue=Math.min(26,q*.92-.18),Me=y===1?ue:Te.clamp(r[E()].u+3.5,ue,52-ue),K=jm(Me);i.position.set(K,1.26,-3.57),i.lookAt(K,.743,-3.845),i.zoom=1;let le=i.position.distanceTo(v.set(K,.743,-3.845));i.fov=Te.radToDeg(2*Math.atan(hh*q/(le*i.aspect))),i.updateProjectionMatrix(),i.updateMatrixWorld(),Ci("octave").textContent=Td(E())+" \u2013 "+Td(E()+12),Ci("lower").disabled=y===1,Ci("higher").disabled=y===7,c.replaceChildren(),c.style.setProperty("--key-size",Math.min(15,innerWidth/O*.37)+"px");for(let oe of r){if(!oe||(oe.tag=null,Math.abs(oe.u-Me)>q+1))continue;let Ce=document.createElement("span");Ce.className=oe.sharp?"ebony":"natural",Ce.textContent=Ym[oe.n-E()]||"",Ce.dataset.note=Td(oe.n),Ce.setAttribute("aria-hidden","true"),c.append(Ce),oe.tag=Ce,T(oe)}t()}function D(O,q){O.down=q;let{vertices:ue,p:Me}=O;for(let K=0;K<ue.length;K+=3)Me.setY(ue[K],ue[K+1]-(q?ue[K+2]:0));Me.needsUpdate=!0,T(O),t()}function k(){let O=()=>{Ci("playHint").textContent="Sound unavailable. Check your browser\u2019s audio settings."};try{u.prepare()?.catch(O)}catch{O()}}function z(O){let q=f.get(O);if(q){f.delete(O);for(let ue of f.values())if(ue===q)return;D(q,!1),M||S?d.add(q.n):u.damp(q.n)}}function L(O,q,ue=.78){f.get(O)!==q&&(z(O),q&&(f.set(O,q),!q.down&&(d.delete(q.n),k(),u.strike(q.n,ue),D(q,!0))))}function F(){if(h.setAttribute("aria-pressed",String(M||S)),!(M||S)){for(let O of d)u.damp(O);d.clear()}}function N(){for(let O of f.keys())z(O);S=M=!1,F(),u.quiet()}function G(O){let q=Te.clamp(y+O,1,7);if(q!==y){for(let ue of f.keys())z(ue);y=q,R()}}function Z(){l.open||(n(),x={position:i.position.clone(),rotation:i.quaternion.clone(),fov:i.fov,zoom:i.zoom,aspect:i.aspect},document.body.classList.add("playing"),l.showModal(),c.focus(),k(),R())}function H(){l.open&&(N(),i.position.copy(x.position),i.quaternion.copy(x.rotation),i.fov=x.fov,i.zoom=x.zoom,i.updateProjectionMatrix(),document.body.classList.remove("playing"),l.close(),i.aspect!==x.aspect&&s(),t())}return Ci("playPiano").onclick=Z,Ci("leavePiano").onclick=H,l.oncancel=O=>{O.preventDefault(),H()},Ci("lower").onclick=()=>{G(-1),c.focus()},Ci("higher").onclick=()=>{G(1),c.focus()},h.onclick=()=>{S=!S,F(),c.focus()},c.onpointerdown=O=>{O.button===0&&(O.preventDefault(),c.focus(),c.setPointerCapture(O.pointerId),L(O.pointerId,_(O),O.pointerType==="pen"?.47+.52*O.pressure:.79))},c.onpointermove=O=>{c.hasPointerCapture(O.pointerId)?L(O.pointerId,_(O),.65):O.pointerType==="mouse"&&(c.style.cursor=_(O)?"pointer":"default")},c.onpointerup=c.onpointercancel=c.onlostpointercapture=O=>z(O.pointerId),c.oncontextmenu=O=>O.preventDefault(),l.onkeydown=O=>{if(O.ctrlKey||O.altKey||O.metaKey)return;let q=Ym.indexOf(O.key.toUpperCase());if(O.key==="Escape"){O.preventDefault(),H();return}if(O.code==="Space"&&O.target.tagName==="BUTTON")return;let ue=["z","ArrowLeft"].includes(O.key)?-1:["x","ArrowRight"].includes(O.key)?1:0;q<0&&!ue&&O.code!=="Space"||(O.preventDefault(),!O.repeat&&(ue?G(ue):q>=0?L(O.code,r[E()+q],O.shiftKey?.98:.77):(M=!0,F())))},l.onkeyup=O=>{O.code==="Space"&&(M=!1,F()),z(O.code)},window.addEventListener("blur",N),document.addEventListener("visibilitychange",()=>{document.hidden&&N()}),{hit:b,open:Z,close:H,resize(){l.open&&R()},get active(){return l.open}}}var Ht=new Li,uh=new P,Jm=new he,$m=new he,Qm=new he,dh=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,s=e?e.count/3:t.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,u=3*l+1,f=3*l+2;e&&(h=e.getX(h),u=e.getX(u),f=e.getX(f)),n&&(c=n.getX(h)+n.getX(u)+n.getX(f)),Ht.a.fromBufferAttribute(t,h),Ht.b.fromBufferAttribute(t,u),Ht.c.fromBufferAttribute(t,f),c*=Ht.getArea(),r[l]=c}let o=new Float32Array(s),a=0;for(let l=0;l<s;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,s){let r=this._sampleFaceIndex();return this._sampleFace(r,e,t,n,s)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,n=0,s=t.length-1,r=-1;for(;n<=s;){let o=Math.ceil((n+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?s=o-1:n=o+1}return r}_sampleFace(e,t,n,s,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),Ht.a.fromBufferAttribute(this.positionAttribute,c),Ht.b.fromBufferAttribute(this.positionAttribute,h),Ht.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(Ht.a,o).addScaledVector(Ht.b,a).addScaledVector(Ht.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(Ht.a.fromBufferAttribute(this.normalAttribute,c),Ht.b.fromBufferAttribute(this.normalAttribute,h),Ht.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(Ht.a,o).addScaledVector(Ht.b,a).addScaledVector(Ht.c,1-(o+a)).normalize()):Ht.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(Ht.a.fromBufferAttribute(this.colorAttribute,c),Ht.b.fromBufferAttribute(this.colorAttribute,h),Ht.c.fromBufferAttribute(this.colorAttribute,u),uh.set(0,0,0).addScaledVector(Ht.a,o).addScaledVector(Ht.b,a).addScaledVector(Ht.c,1-(o+a)),s.r=uh.x,s.g=uh.y,s.b=uh.z),r!==void 0&&this.uvAttribute!==void 0&&(Jm.fromBufferAttribute(this.uvAttribute,c),$m.fromBufferAttribute(this.uvAttribute,h),Qm.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(Jm,o).addScaledVector($m,a).addScaledVector(Qm,1-(o+a))),this}};var e1=`// The room and inspection pass both composite in display space.
varying vec3 normalV,pointV,local;
varying float shadeV;
varying vec2 stitch;
uniform float isNight,lift,finish;
uniform vec3 tint;
uniform sampler2D printMap;

float grain(vec3 p){
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z)-.5;
}
void main(){
    vec3 n=normalize(normalV),eye=normalize(-pointV);
    vec3 light=normalize(vec3(-.62,.79,.58));
    float key=dot(n,light);
    float sky=max(0.,dot(n,normalize(vec3(.55,.48,-.7))));
    float edge=1.-clamp(dot(n,eye),0.,1.);
    float gloss=max(0.,dot(n,normalize(eye+light)));
    float nearView=1.-smoothstep(.75,2.,-pointV.z);
    float fuzz=grain(floor(local*vec3(52.,33.,52.)));
    float soft=.62+.398*key+.18*sky+.069*n.y;
    vec3 col=tint;
    if(finish<1.5){
        // Short, brushed backing between the tufts. Each guard hair has
        // a slightly darker root and a translucent-looking yellow tip.
        float tuft=sin(19.*local.x+11.*local.y+25.*local.z+
                    2.4*sin(13.*local.z-5.*local.y));
        float nap=(.95+nearView*(.158*fuzz+.05*tuft))*(shadeV>0.?shadeV:1.);
        if(finish>.5)nap=stitch.x*(.913+.272*stitch.y)+.045*fuzz;
        col*=nap*soft;
        col+=vec3(.98,.99,.58)*(.1*sky+.15*edge*edge+.058*pow(gloss,9.));
        col+=vec3(.047,.031,.011)*(1.-max(key,0.));
    }else if(finish<2.5){
        col*=.24+.78*soft+nearView*.14*fuzz;
        col+=.059*edge*edge;
    }else if(finish<3.5){
        // The yellow plastic eyes have a little black horseshoe print.
        vec2 iris=(local.xy-vec2(.255,.054))/vec2(.237,.562);
        float black=(1.-smoothstep(.93,1.04,length(iris)))*
                    smoothstep(.50,.62,length(iris-vec2(0.,.451)));
        col=mix(col,vec3(.035,.021,.008),black)*(.52+.6*soft);
        col+=vec3(1.,1.,.93)*(.67*pow(gloss,136.)+.12*pow(gloss,13.));
        col+=.19*pow(edge,3.);
    }else if(finish<4.5){
        vec3 r=reflect(-eye,n);
        col*=.45+.37*r.y+.24*sin(9.*r.y-4.*r.x)+.7*pow(gloss,12.);
        col+=.39*smoothstep(.8,.92,sin(r.y*12.+3.*r.x))+.3*edge*edge;
    }else{
        col=texture2D(printMap,stitch).rgb*(.55+.54*soft)+.12*pow(gloss,16.);
    }
    col*=mix(vec3(.89,.88,.85),vec3(1.),lift);
    col*=mix(vec3(1.),vec3(.76,.54,.39),isNight*(1.-lift));
    gl_FragColor=vec4(col,1.);
}
`;var{cos:bs,sin:Sn,PI:xi,exp:M_,abs:fh,sqrt:w_}=Math,{lerp:Bn,smoothstep:Ks}=Te,fn=P,t1=.0254,Dn=i=>M_(-i*i),Ed=new fn(-4.65,.493,-1.575),ph=xi/2+.31;function n1(){let i=new fn(-3.86,.91,-1.89),e=Ed.clone().add(new fn(.036,.15,-.01)),t=new Ve().lookAt(i,e,new fn(0,1,0));return[i.toArray(),new Je().setFromRotationMatrix(t).toArray(),.659]}var S_=`
  attribute float shade;
  varying float shadeV;
  varying vec3 normalV,pointV,local;
  varying vec2 stitch;
  void main(){
      local=position;stitch=uv;shadeV=shade;
      normalV=normalMatrix*normal;
      vec4 p=modelViewMatrix*vec4(position,1.);
      pointV=p.xyz;
      gl_Position=projectionMatrix*p;
  }`;function Dr(i,e,t=36){let n=new Kn(i.map(([c,h,u])=>new fn(h,c,u))),s=new Kn(i.map(([c,,,h=0,u=0])=>new fn(h,c,u)),!1,"catmullrom"),r=[],o=[],a=4*(i.length-1);for(let c=0;c<=a;c++){let h=n.getPoint(c/a),u=s.getPoint(c/a);for(let f=0;f<t;f++){let d=f*2*xi/t,m=new fn(u.x+h.x*Sn(d),h.y,u.z+h.z*bs(d));if(e&&e(m,d),r.push(...m),c===a)continue;let v=c*t+f,g=c*t+(f+1)%t;o.push(v,g,v+t,g,g+t,v+t)}}let l=new ht;return l.setAttribute("position",new et(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function _s(i,e=0,t=0,n=0){let s=new ci;return s.position.set(e,t,n),i.add(s),s}function Ri(i,e,t,n=0,s=0,r=0){let o=new Ge(e,t);return o.position.set(n,s,r),i.add(o),o}function mh(i,e,t,n){let s=Ri(i,new xr(1,36,24),e,...t);return s.scale.set(...n),s}function Js(i,e,t,n,s=!1){let r=new Kn(t.map(o=>new fn(...o)),s);return Ri(i,new yr(r,t.length*5,n,8,s),e)}function T_(i){let e=125;function t(){return e=1664525*e+1013904223>>>0,e/4294967296}let n=new fn,s=new fn,r=new fn,o=new fn,a=new fn;function l(u,f,d,m){let v=d*2+1,g=new st(new Float32Array(f*v*3),3),p=new st(new Int8Array(g.array.length),3,!0),w=new st(new Float32Array(f*v*2),2),x=d>1?[]:null,y=new fn,S=new fn;for(let A=0;A<f;A++){let b=m(),_=t()-.5;for(let T=0;T<=d;T++){let R=T/d,D=A*v+2*T;y.lerpVectors(n,r,R),d>1&&(y.x+=Sn(xi*R)*(.22*_+.036*Sn(10*R+A)),y.z+=Sn(xi*R)*.16*Sn(5*R+2*A));for(let k=0;k<(T<d?2:1);k++){let z=D+k;S.copy(y).addScaledVector(o,(k?1:-1)*(1-R)),g.setXYZ(z,S.x,S.y,S.z),p.setXYZ(z,s.x,s.y,s.z),w.setXY(z,b,R)}x&&T>0&&x.push(D-2,D-1,D),x&&T>0&&T<d&&x.push(D,D-1,D+1)}}let M=new ht;M.setAttribute("position",g),M.setAttribute("normal",p),M.setAttribute("uv",w),x&&M.setIndex(x);let E=Ri(u,M,i);E.raycast=()=>{},E.userData.pile=!0}function c(u,f,d,m,v=()=>1){let g=u.geometry,p=g.attributes.position,w=Float32Array.from({length:p.count},(y,S)=>v(n.fromBufferAttribute(p,S)));g.setAttribute("shade",new st(w,1));let x=new dh(u).setRandomGenerator(t).build();l(u,f,1,()=>{x.sample(n,s);let y=Sn(9*n.x+8*n.z+2*Sn(5*n.y)),S=bs(15*n.x-7*n.y+13*n.z),M=d*(.66+.52*t()+.15*y)*(m?m(n):1);return a.set(t()-.5,t()-.5,t()-.5),r.set(.35*y,-1.45+.23*S,.36*S).add(s).addScaledVector(a,.31).setLength(M),o.crossVectors(a,r).setLength(.016+.017*t()),r.add(n),(.91+.21*t()+.082*S+.055*y)*v(n)})}function h(u,f,d,m,v){l(u,v,5,()=>{let g=t()*2*xi,p=m*w_(t());return n.set(...f),n.x+=bs(g)*p,n.z+=Sn(g)*p,n.y+=m*(t()-.5),r.set(...d).multiplyScalar(.25+t()*.94).add(n),r.x+=m*1.5*(t()-.5),r.z+=m*1.5*(t()-.5),s.set(.6*bs(g),.39,.7*Sn(g)+.52).normalize(),o.set(t()-.5,t()-.5,t()-.5).setLength(.007+.01*t()),.74+.43*t()})}return{coat:c,tuft:h}}function A_(i,{metal:e,ink:t,make:n}){let s=[[-.49,.66],[.49,.66],[.49,.44],[.62,.36],[.62,-.36],[.49,-.44],[.49,-.66],[-.49,-.66],[-.49,-.44],[-.62,-.36],[-.62,.36],[-.49,.44]],r=new Ni(s.map(u=>new he(...u))),o=new mr(r,{depth:.26,bevelThickness:.05,bevelSize:.043,bevelSegments:4});Ri(i,o,e,0,0,-.16);let a=document.createElement("canvas");a.width=448,a.height=480;let l=a.getContext("2d");l.fillStyle="#393e47",l.fillRect(0,0,448,480),l.fillStyle="#fff",l.font="bold 86px Georgia",l.fillText("REI",22,237),l.beginPath(),l.moveTo(139,309),l.lineTo(214,367),l.lineTo(139,425),l.lineTo(64,367),l.closePath(),l.fillStyle="#ed3417",l.fill(),l.strokeStyle="#ffdab5",l.lineWidth=7,l.stroke(),l.fillStyle="#ffd26d",l.fillRect(113,345,52,44),l.fillStyle="white",l.fillRect(326,94,8,278);for(let u of[122,234,346]){l.fillStyle="#15151c",l.fillRect(253,u-39,152,78);let f=l.createLinearGradient(256,0,402,0);["#5c5955","#e8e5df","#ede6d8","#65615e"].forEach((d,m)=>f.addColorStop(m/3,d)),l.fillStyle=f,l.fillRect(259,u-30,139,60),l.fillStyle="#262425",l.font="bold 56px monospace",l.fillText("9 0 1",246,u+18)}let c=new da(r),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.5+h.getX(u)/1.24,.5+h.getY(u)/1.32);Ri(i,c,n(16777215,5,new Fn(a)),0,0,.152),Js(i,e,[[-.33,-.61,0],[-.33,-.96,0]],.062);for(let u of[-1,1])Js(i,e,[[u*.32,.64,0],[u*.36,.86,-.023]],.059);Js(i,t,[[-.36,.83,-.02],[-.89,1.22,-.4],[-1.22,1.39,-1.6],[-.73,1.4,-2.68],[.47,1.37,-2.75],[1.21,1.3,-1.72],[.95,1.14,-.57],[.36,.83,-.02]],.045)}function E_(i,{fur:e,felt:t,ink:n,eye:s},{coat:r,tuft:o}){let a=Dr([[0,0,0],[.22,.92,.9],[.53,1.45,1.33],[1.16,1.98,1.76],[1.85,2.14,1.87],[2.43,2.04,1.75],[3.06,1.73,1.53],[3.76,1.18,1.12],[4.27,.63,.58],[4.47,.22,.27],[4.51,0,0]],(f,d)=>{let m=fh(f.x),v=f.y,g=Math.max(0,bs(d)),p=Dn(15*(fh(d-xi)-2.29+.079*(v-2)));f.z+=g*(.26*Dn(1.45*(v-1.78))-.115*Dn(3.2*(v-2.68))*Dn(2*(m-.83))+.158*Dn(4*(v-3.06-.18*Dn(3*(m-.97))))-.17*p+.11*Dn(3.6*(v-1.94))*Dn(2*(m-.95))),f.x*=1-.058*p},80),l=Ri(i,a,e);r(l,21600,.155,f=>f.z>1.24?.35:.89,f=>.76+.24*Ks(f.y,0,1.13)-.235*Dn(3.6*(f.y-2.72))*Dn(1.6*(fh(f.x)-.78))*Ks(f.z,.6,1.05)),o(i,[-.04,4.29,0],[-.21,1.085,.09],.268,565),o(i,[.04,4.13,-.01],[.53,.894,-.2],.28,159);let c=new Mn;function h(f,d,m){return c.set(new fn(f,d,3),new fn(0,0,-1)),[f,d,c.intersectObject(l,!1)[0].point.z+m]}let u=[];for(let f=-16;f<=16;f++){let d=f/16;u.push(h(1.28*d,1.3+.23*d*d+.045*d,.043))}u.unshift(h(-1.3,1.59,.042),h(-1.325,1.54,.041)),u.push(h(1.345,1.645,.042),h(1.31,1.72,.039)),Js(i,n,u,.036),mh(i,t,h(0,2.285,.034),[.318,.213,.24]).rotation.z=-.07;for(let f of[-1,1]){o(i,[f*1.87,1.85,-.15],[f*.42,-1.09,-.44],.245,125);let d=_s(i,...h(f*.735,2.71,.054));d.rotation.order="YXZ",d.rotation.set(-.191,f*.405,-f*.093),d.scale.x=-f,mh(d,n,[0,0,0],[.572,.381,.156]),mh(d,s,[0,-.006,.032],[.546,.34,.185]);for(let v of[1,-1])Js(d,n,[[-.45,.015,.03],[-.56,.025*v,.032],[-.66,v*.105,.027]],.035);let m=[];for(let v=0;v<=12;v++){let g=v/12;m.push(h(f*(.18+1.06*g),3+.243*Sn(g*xi)+.08*g,.009))}Js(i,e,m,.101)}}function C_(i,e,t){let s=[Dr([[-1.61,0,0],[-1.47,.59,.18],[-1.18,.79,.24],[-.67,.765,.284],[-.12,.605,.29],[.2,.51,.253],[.32,0,0]])];for(let[r,o,a,l,c]of[[-.56,.07,-.79,1.25,.231],[-.51,0,-.236,1.54,.214],[-.148,0,-.043,1.69,.218],[.22,0,.118,1.53,.21],[.555,-.033,.315,1.24,.189]]){let h=Dr([[-l,0,0],[-l+.106,c*.69,.105],[-l*.7,c*.9,.154],[-l*.34,c*1.03,.177],[0,c,.165],[.29,0,0]],u=>u.z+=.104*u.y*u.y,16);s.push(h.rotateZ(a*t).translate(r*t,a<-.6?-.75:-1.17,o))}Ri(i,Eo(s),e)}function R_(i,e,t,n,s){let{fur:r,felt:o,twine:a}=n,{coat:l,tuft:c}=s,h=t,u=_s(e,h*1.618,5.14,0);l(Ri(u,Dr([[-5.13,0,0,h*.15],[-5,.52,.52,h*.15],[-4.64,.625,.644,h*.16],[-3.51,.67,.67,h*.23],[-2.51,.655,.627,h*.256,-.09],[-2.24,.641,.65,h*.254,-.09],[-1.37,.694,.699,h*.12],[-.38,.756,.733],[.22,.59,.626],[.56,0,0]]),r),8100,.178,null,v=>.85+.15*Ks(v.x*h,-.48,.39));let f=_s(u,h*.15,-4.94,0);C_(f,o,h);let d=_s(i,h*1.175,.978,.45);l(Ri(d,Dr([[-5.15,0,0],[-5.036,.592,.56],[-4.62,.771,.744],[-3.45,.789,.81],[-2.15,.799,.82,0,.067],[-.97,.87,.866],[-.16,.927,.94],[.41,.817,.806],[.82,0,0]]),r),10100,.192,null,v=>.63+.37*Ks(-v.y,.036,1.84)-.14*Dn(3*(v.y+5)));let m=_s(d,0,-4.93,0);if(l(Ri(m,Dr([[-3.27,0,0],[-3.08,.29,.26],[-2.45,.546,.44],[-1.44,.727,.592],[-.802,.803,.61],[-.28,.73,.565],[.108,.501,.545],[.35,0,0]]),r),4800,.164,null,v=>.72+.28*Ks(-v.y,.031,.8)),c(m,[0,-3.02,.025],[h*.09,-1.04,.095],.228,315),h<0){let v=Array.from({length:24},(g,p)=>[.668*Sn(p*xi/12),-.095,.622*bs(p*xi/12)]);Js(m,a,v,.026,!0),Js(m,a,[[-.644,-.095,0],[-.842,-.015,.094],[-.9,-.166,.114],[-1.06,-.272,.092]],.024)}return v=>{let g=Ks(v,.11+h*.045,.93)+.047*Sn(xi*v*2.7)*Sn(xi*v);d.rotation.set(Bn(-1.482,-.04,g),h*Bn(.25,.07,v),h*Bn(.013,.045,v),"YXZ"),m.rotation.set(Bn(-.86+.085*h,-.204,v),0,h*Bn(.31,.26,v)),u.rotation.set(Bn(h===1?-.39:-.32,-.117,v),0,h*Bn(.365,.541+h*.042,v),"ZXY"),f.rotation.set(Bn(h===1?.32:-.111,-.08,v),h*Bn(.23,.39,v),h*.12)}}function P_(){let i=new mt(.41,.48),e=new Ne({vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;
      void main(){
        vec2 q=vec2(abs(p.x),p.y);
        float hips=exp(-16.*dot(q-vec2(0.,.215),q-vec2(0.,.215)));
        vec2 leg=(q-vec2(.163-.32*q.y,-.073))*vec2(12.,5.);
        gl_FragColor=vec4(.02,.009,.016,.65*max(hips,exp(-dot(leg,leg))));
      }`,transparent:!0,depthWrite:!1}),t=new Ge(i,e);return t.rotation.set(-xi/2,ph,0,"YXZ"),t.position.copy(Ed).addScaledVector(new fn(Sn(ph),0,bs(ph)),.109),t.position.y+=.002,t}function i1(i,e){function t(d,m,v=null){let g=new ot(d).convertLinearToSRGB();return new Ne({vertexShader:S_,fragmentShader:e1,side:m===1?Gt:qn,uniforms:{isNight:i,lift:e,tint:{value:g},finish:{value:m},printMap:{value:v}}})}let n={make:t,fur:t(12374847,0),felt:t(13289815,2),eye:t(16765952,3),ink:t(1775894,2),metal:t(15064785,4),twine:t(14269579,2)},s=T_(t(13231175,1)),r=new ci;r.name="Family | Grinch doll",r.position.copy(Ed),r.position.y+=2.54*t1,r.rotation.y=ph,r.scale.setScalar(t1);let o=_s(r,0,-2.54,0),a=_s(o,0,.98,0),l=Dr([[-.995,0,0],[-.935,1.336,1.12],[-.59,2.042,1.634],[.129,2.55,2.028],[1.36,2.805,2.31,0,.114],[2.67,2.688,2.29,0,.135],[3.76,2.33,1.95],[4.97,1.841,1.527],[5.514,1.58,1.304],[5.973,1.197,1.056],[6.605,1.023,1.085],[6.91,0,0]],(d,m)=>{let v=.089*Dn(18*Sn(m))+.145*Dn(6*(d.y+.28-.24*bs(m*2)));d.z-=bs(m)*v,d.x-=Sn(m)*v},64);s.coat(Ri(a,l,n.fur),32100,.208,d=>d.y>5.54?1.95:1,d=>.99-.29*Ks(d.y,4.47,6.59)-.26*Dn(1.33*(d.y+.69))-.13*Dn(d.y-4.53)*Ks(fh(d.x),.9,1.91));let c=_s(a,0,6.369,.09);E_(c,n,s);let h=_s(a,.035,5.507,1.567);h.rotation.set(-.413,.019,-.158),A_(h,n),mh(a,t(13443108,2),[.545,4.831,1.47],[.275,.53,.117]).rotation.set(-.3,0,.52);let u=[-1,1].map(d=>R_(o,a,d,n,s));function f(d){a.rotation.set(Bn(-.232,0,d),0,Bn(.049,0,d)),c.rotation.set(Bn(-.048,.058,d),Bn(.101,.018,d),Bn(-.133,-.058,d));for(let m of u)m(d)}return f(0),{figure:r,contact:P_(),pose:f}}var s1=.78117889,Fa=new P(-7.14146376,s1+1.97*.0254,-2.66913354),Cd=2.14;function r1(){let i=Fa.clone(),e=new P(0,.39,.405).applyAxisAngle(new P(0,1,0),Cd-.22).add(Fa),t=new Ve().lookAt(e,i,new P(0,1,0));return[e.toArray(),new Je().setFromRotationMatrix(t).toArray(),.645]}var I_=`
  varying vec3 N,point;
  varying vec2 loc;
  uniform sampler2D grain;
  uniform float picked,isNight;
  void main(){
    vec3 wood=texture2D(grain,loc).rgb;
    vec3 n=normalize(N),v=normalize(-point);
    vec3 sky=normalize(vec3(-.64,.79,.39));
    vec3 windowLight=normalize(vec3(.76,.55,-.47));
    float diffuse=.5+.5*dot(sky,n);
    float gloss=pow(max(dot(n,normalize(v+sky)),0.),49.);
    float side=pow(max(dot(n,normalize(v+windowLight)),0.),65.);
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 c=wood*(.758+.361*diffuse+.044*picked+.108*max(dot(windowLight,n),0.));
    c+=vec3(1.,.976,.94)*(.113*gloss+.142*side+.045*edge);
    c*=mix(vec3(1.),vec3(.68,.55,.44),isNight*(1.-picked));
    gl_FragColor=vec4(c,1.);
  }`;function o1(i,e,t,n,s){e.flipY=!1,e.anisotropy=8;let r=new Ge(i,new Ne({vertexShader:t,fragmentShader:I_,uniforms:{grain:{value:e},picked:n,isNight:s}}));r.name="Family | Hawaii candy dish",r.position.copy(Fa),r.rotation.y=Cd;let o=new Ge(new mt(.451,.396),new Ne({vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*vec2(.451,.396)-vec2(.002,-.004);
        float r=length(p/vec2(.073,.064));
        float shade=.59*(1.-smoothstep(.79,1.13,r))+.34*exp(-.88*r*r);
        vec2 q=p+vec2(-.019,.012);
        shade+=.16*exp(-2.*dot(q/vec2(.138,.107),q/vec2(.138,.107)));
        gl_FragColor=vec4(.082,.038,.015,min(.94,shade));
      }`,transparent:!0,depthWrite:!1}));return o.rotation.set(-Math.PI/2,Cd,0,"YXZ"),o.position.set(Fa.x,s1+45e-5,Fa.z),o.renderOrder=1,{figure:r,contact:o,title:"Hawaii candy dish",label:"candy dish",pickup:"Pick up dish",size:"12 \xD7 8 in",frontTilt:.63,inspection:[.64,0,0,2.84,2.84],points:i.attributes.position,stride:4}}var a1=1.12045133,gh=new P(-2.966,a1+4*.0254,-4.135);function l1(){let i=new P(-2.798,1.277,-3.633),e=gh.clone().add(new P(-.009,.002,.005)),t=new Ve().lookAt(i,e,new P(0,1,0));return[i.toArray(),new Je().setFromRotationMatrix(t).toArray(),.626]}var D_=`
  varying vec3 N,point;
  varying vec2 loc;
  uniform sampler2D grain;
  uniform float picked,isNight;
  void main(){
    vec3 wood=texture2D(grain,loc).rgb;
    vec3 n=normalize(N),v=normalize(-point);
    vec3 key=normalize(vec3(-.52,.68,.62));
    vec3 rim=normalize(vec3(.87,.41,-.19));
    float soft=.5+.5*dot(n,key);
    float reflection=pow(max(dot(n,normalize(v+key)),0.),69.);
    float edge=pow(max(dot(n,normalize(v+rim)),0.),89.);
    float wax=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 light=wood*(.815+.25*soft+.084*picked);
    light+=vec3(1.,.96,.89)*(.109*reflection+.14*edge+.047*wax);
    // A small, sharper catchlight on the inset eyes.
    float bead=1.-smoothstep(.078,.162,wood.r);
    light+=bead*(.4*pow(reflection,2.)+.31*pow(edge,2.));
    light*=mix(vec3(1.),vec3(.74,.58,.46),isNight*(1.-picked));
    gl_FragColor=vec4(light,1.);
  }`;function c1(i,e,t,n,s){e.flipY=!1,e.anisotropy=8;let r=new Ge(i,new Ne({vertexShader:t,fragmentShader:D_,uniforms:{grain:{value:e},picked:n,isNight:s}}));r.name="Family | Belize keepsake",r.position.copy(gh),r.rotation.y=-.69;let o=new Ge(new mt(.158,.158),new Ne({vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*.158;
        float r=length(p/vec2(.029,.037));
        float shade=.62*(1.-smoothstep(.8,1.23,r))+.26*exp(-r*r*.81);
        gl_FragColor=vec4(.046,.019,.007,shade);
      }`,transparent:!0,depthWrite:!1}));return o.rotation.set(-Math.PI/2,r.rotation.y,0,"YXZ"),o.position.set(gh.x,a1+45e-5,gh.z),o.renderOrder=1,{figure:r,contact:o,title:"Belize keepsake",label:"carved bird",pickup:"Pick up bird",size:"8 in tall",initialTurn:-1.03,inspection:[.39,0,0,1.97,1.97],points:i.attributes.position,stride:5}}var L_=.0254,h1=3.52852,vh=new P(-1.331,h1+4*L_,-8.642);function u1(){let i=new P(-1.411,3.756,-8.141),e=vh.clone().add(new P(-.014,.004,-.008)),t=new Ve().lookAt(i,e,new P(0,1,0));return[i.toArray(),new Je().setFromRotationMatrix(t).toArray(),.644]}var U_=`
  varying vec3 N,point;
  varying vec2 loc;
  uniform sampler2D grain;
  uniform float picked,isNight;
  void main(){
    vec3 ink=texture2D(grain,loc).rgb;
    vec3 n=normalize(N),view=normalize(-point);
    vec3 key=normalize(vec3(-.55,.78,.6));
    float soft=clamp(dot(n,key)*.5+.5,0.,1.);
    float sheen=pow(max(dot(n,normalize(view+key)),0.),31.);
    float edge=pow(1.-clamp(dot(n,view),0.,1.),3.);
    float metal=smoothstep(.24,.67,ink.r);
    float copper=smoothstep(.04,.27,ink.r-ink.b);
    vec3 glint=mix(vec3(.92,.96,1.),vec3(1.,.69,.44),copper);
    vec3 color=ink*(.83+.22*soft+.073*picked);
    color+=.018*edge+metal*glint*(.144*sheen+.063*edge);
    color*=mix(vec3(1.),vec3(.77,.61,.48),isNight*(1.-picked));
    gl_FragColor=vec4(color,1.);
  }`;function d1(i,e,t,n,s){e.flipY=!1,e.anisotropy=8;let r=new Ge(i,new Ne({vertexShader:t,fragmentShader:U_,uniforms:{grain:{value:e},picked:n,isNight:s}}));r.name="Office bedroom | School project",r.position.copy(vh),r.rotation.y=-.135;let o=new Ge(new mt(.175,.175),new Ne({vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*.175;
        vec2 d=abs(p)-.045;
        float base=length(max(d,0.));
        float shade=.56*exp(-base*base*19000.)+.19*exp(-dot(p,p)*332.);
        gl_FragColor=vec4(.085,.052,.036,shade);
      }`,transparent:!0,depthWrite:!1}));return o.rotation.set(-Math.PI/2,r.rotation.y,0,"YXZ"),o.position.set(vh.x,h1+35e-5,vh.z),o.renderOrder=1,{figure:r,contact:o,title:"School project",label:"sculpture",pickup:"Pick up sculpture",size:"8 in tall",frontTilt:.323,inspection:[.22429,-.01358,-.00313,1.12,1.12],points:i.attributes.position,stride:5}}var f1=[["Dock & entrance",["Moorage","Fairview dock","Dock connections","Dock approach","Buddha","Front door","Entry hall"]],["Living spaces",["Living room","Family room","Piano","Belize keepsake","Window sofa","Grinch","Stamp albums","Lake windows","Christmas tree","Deck tree"]],["Kitchen & dining",["Dining room","Candy dish","Kitchen","Homework note","Ship\u2019s bell","Kitchen passage","Galley","Refrigerator magnets","Picture window","Boat at the window"]],["Downstairs",["Downstairs hall","Main bath","Office","Landing bookcase","Stair landing"]],["Upstairs",["Upstairs","Primary bedroom","Bedroom windows","Bedroom closet","Office bedroom","Living room overlook","iMac desk","School project","Upper bath","Shower","Terrace"]],["Lake Union",["Deck to downtown","Space Needle","Queen Anne Hill","Westlake marinas","Sleepless in Seattle","Gas Works Park","Aurora Bridge","Marina","Union Harbor close-up","Union Harbor","Tender","Tender bow","Lake Union at night","Downtown at night"]],["Outside the house",["Waterline","Lakefront","North elevation","West elevation","Bird\u2019s-eye"]]],Io=f1.flatMap(([,i])=>i),gt=i=>document.getElementById(i);function p1(i,e,t){let n=gt("tools"),s=gt("more"),r=()=>n.close();s.onclick=()=>{t(),n.showModal(),xh(),n.scrollTop=0,s.setAttribute("aria-expanded","true")},n.onclose=()=>{s.setAttribute("aria-expanded","false"),xh()},n.onclick=o=>{if(o.target!==n)return;let a=n.getBoundingClientRect();(o.clientX<a.left||o.clientX>a.right||o.clientY<a.top||o.clientY>a.bottom)&&r()},n.addEventListener("click",o=>{o.target.closest("button")&&r()},!0);for(let o of[gt("view"),gt("jump")]){for(let[a,l]of f1){let c=document.createElement("optgroup");c.label=a;for(let h of l)c.append(new Option(i(h),h));o.append(c)}o.onchange=()=>{let a=o.value;o===gt("jump")&&(o.value=""),r(),o.blur(),e(a)}}}function xh(){let i=gt("quick"),e=gt("localActions"),t=gt("dockActions"),n=document.body.classList,s=n.contains("atDock")||n.contains("moorage");if(s?t.replaceChildren(gt("walk"),gt("dockTour"),gt("pierWalk"),gt("exterior"),gt("newYear")):(gt("front").after(gt("exterior")),e.append(gt("walk")),gt("tourActions").append(gt("newYear"))),e.prepend(gt("zoomOut"),gt("findHome"),gt("door"),gt("ringBell"),gt("playPiano"),gt("browseStamps"),gt("pickPen")),gt("viewActions").append(gt("mode")),!s&&!gt("tools").open){let r=n.contains("touring")&&!n.contains("paused"),a=(n.contains("photos")?["mode"]:r?["zoomOut"]:["zoomOut","findHome","door","walk","ringBell","playPiano","browseStamps","newYear"]).find(l=>!gt(l).hidden&&(l!=="newYear"||gt(l).classList.contains("featured")));a&&i.append(gt(a))}i.hidden=!i.childElementCount}var Tn=i=>document.getElementById(i),Do=Te.clamp,Wi=Te.lerp,yh=Tn("spin"),yi=Tn("pickup"),$s=Tn("inspect"),Lr=Tn("turn"),_h=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;point=p.xyz;loc=uv;
    gl_Position=projectionMatrix*p;
  }`,k_=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  uniform sampler2D grain;uniform float picked;uniform float isNight;
  void main(){
    vec3 base=texture2D(grain,loc).rgb;
    vec3 n=normalize(N), v=normalize(-point);
    vec3 l=normalize(vec3(-.54,.72,.65));
    float soft=max(0.,dot(n,l)*.72+.28);
    float side=max(0.,dot(n,normalize(vec3(.82,.53,-.44))));
    float rim=pow(clamp(1.-dot(v,n),0.,1.),3.);
    float polish=pow(max(0.,dot(n,normalize(l+v))),30.);
    vec3 ambient=mix(vec3(.575,.56,.535),vec3(.750,.738,.725),picked);
    vec3 radiance=ambient+vec3(.35,.34,.32)*soft+vec3(.20,.212,.219)*side;
    vec3 c=base*radiance+polish*.054+rim*(.048+.115*side);
    // The photographs retain broad light and shade in the carved grooves.
    // Use a soft fill for inspection so fine, dark lines remain readable.
    vec3 fill=base*(.938+.084*soft+.053*side)+.012*polish+rim*(.011+.048*side);
    c=mix(c,fill,picked);
    c*=mix(vec3(1.),vec3(.82,.66,.49),isNight*(1.-picked));
    gl_FragColor=vec4(c,1.);
  }`,F_="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}",N_=`
 varying vec2 st;
 uniform sampler2D photograph;
 uniform float lift;
 void main(){
    vec2 q=st-.5;
    vec3 col=textureLod(photograph,st,4.78*lift).rgb;
    vec3 shade=mix(vec3(.05,.088,.107),vec3(.247,.275,.26),exp(-7.*dot(q,q)));
    vec3 bg=col*.215+shade*.804;
    gl_FragColor=vec4(mix(col,bg,lift),1.);
 }`;async function bh(i){let e=await nr(i.mesh,!0),t=0,n=i.count?[i.count,i.indices]:new Uint32Array(e.buffer,e.byteOffset,2);i.count||(t=8);let s=(c,h,u,f=!0)=>{let d=new c(h*u),m=new Uint8Array(d.buffer),v=m.length/h;for(let g=0;g<v;g++)for(let p=g;p<m.length;p+=v)m[p]=e[t++];if(f)for(let g=u;g<d.length;g++)d[g]+=d[g-u];return d},r=new ht,o=n[0],a=Float32Array.from(s(Int16Array,o,3),c=>c*.0254/(i.units??6200));r.setAttribute("position",new st(a,3)),r.setAttribute("normal",new st(s(Int8Array,o,3,!1),3,!0)),r.setAttribute("uv",new st(s(Uint16Array,o,2),2,!0));let l=s(Int32Array,n[1],1);if(r.setIndex(new st(new Uint32Array(l.buffer),1)),t!==e.length)throw Error("Figure data length mismatch");return r}function z_(i){let e=[],t=new P;i.pose(1),i.figure.updateMatrixWorld(!0);let n=new Ve().makeRotationFromQuaternion(i.figure.quaternion.clone().invert());return i.figure.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.attributes.position;for(let o=0;o<r.count;o+=s.userData.pile?137:17)t.fromBufferAttribute(r,o).applyMatrix4(s.matrixWorld).sub(i.figure.position).applyMatrix4(n),e.push(...t)}),i.pose(0),new et(e,3)}async function m1({scene:i,camera:e,renderer:t,night:n,reduce:s,data:r,canvas:o,repaint:a,freeze:l,stopMoving:c,meshes:h}){let u=new br,[f,d,m,v,g,p,w,x]=await Promise.all([bh(r),u.loadAsync(r.map),bh({mesh:window.schoolMesh||"assets/school-project.bin"}),u.loadAsync(window.schoolPaint||"assets/school-project.jpg"),bh({mesh:window.belizeMesh||"assets/belize.bin"}),u.loadAsync(window.belizeWood||"assets/belize.jpg"),bh({mesh:window.dishMesh||"assets/hawaii.bin",units:5e3}),u.loadAsync(window.dishWood||"assets/hawaii.jpg")]);d.anisotropy=4,d.flipY=!1;let y={value:0},S=new Ge(f,new Ne({vertexShader:_h,fragmentShader:k_,uniforms:{picked:y,grain:{value:d},isNight:n}}));S.name="Welcome | Laughing Buddha",S.position.fromArray(r.anchor),S.rotation.y=Math.PI;let M=new Ge(new mt(.283,.212),new Ne({vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){vec2 r=abs((st-vec2(.45,.51))*2.);
      float d=pow(pow(r.x,2.45)+pow(r.y,2.45),1./2.45);
      gl_FragColor=vec4(.052,.032,.021,(1.-smoothstep(.38,.96,d))*.67);}`,transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.copy(S.position),M.position.y-=.1261,M.renderOrder=1;let E={figure:S,contact:M,title:"Laughing Buddha",label:"Buddha",pickup:"Pick up Buddha",size:"10 in tall\xA0 \xD7\xA0 7 in wide",inspection:r.inspection,points:f.attributes.position,stride:17},A={...i1(n,y),title:"The Grinch",label:"Grinch",pickup:"Pick up the Grinch",size:"21 in tall",inspection:[1.3,0,0,2.5,2.5],stride:1};A.points=z_(A);let b=d1(m,v,_h,y,n),_=c1(g,p,_h,y,n),T=o1(w,x,_h,y,n),R=Tn("inscription"),D=!1,k=!1,z=!1,L=0,F=null;for(let ee of[E,A,b,_,T])ee.anchor=ee.figure.position.clone(),ee.homeRotation=ee.figure.quaternion.clone(),i.add(ee.figure,ee.contact);let N=h.filter(ee=>ee.name.startsWith("Office bedroom |")&&!ee.material.transparent),G=h.filter(ee=>ee.name.startsWith("Family |")&&!ee.material.transparent),Z=new os,H=new Ct(32,1,.005,20),O=new At(4,4,{generateMipmaps:!0,minFilter:sn,depthBuffer:!1}),q=new Ge(new mt(2,2),new Ne({uniforms:{lift:y,photograph:{value:O.texture}},vertexShader:F_,fragmentShader:N_,depthTest:!1,depthWrite:!1}));q.frustumCulled=!1,q.renderOrder=-10,Z.add(q);let ue=new Mn,Me=new P,K=new P,le=new Je,oe,Ce=!1,Pe=!1,$e=!1,Ze=null,B=0,$=0,Q=0,ne=0,ae=!1,ve=!1,de=!1,xe=!0;function qe(ee){xe=ee==="full",E.figure.visible=E.contact.visible=xe&&!(Ce&&oe===E),b.figure.visible=b.contact.visible=ee!=="main"&&!(Ce&&oe===b),_.figure.visible=_.contact.visible=ee!=="upper"&&!(Ce&&oe===_),T.figure.visible=T.contact.visible=ee!=="upper"&&!(Ce&&oe===T),A.figure.visible=A.contact.visible=ee!=="upper"&&!(Ce&&oe===A),yi.hidden=!0}function je(ee,Ee,ye=!1){if(ae=D=k=!1,yi.hidden=!0,!ee||!xe||Ce)return;let Ae=e.position;if(D=!ye&&Ae.y<2.7&&Ae.z>-4.08&&Ae.z<0&&Ae.x<0&&Ae.distanceTo(_.anchor)<5.4,k=!ye&&Ae.y<2.7&&Ae.z<-1.48&&Ae.z>-4.02&&Ae.x>-8.3&&Ae.distanceTo(T.anchor)<4.55,Ae.y>2.7){if(Ae.x<-2.67||Ae.x>0||Ae.z<-8.72||Ae.z>-4.45||Ae.distanceTo(b.anchor)>4.4)return;oe=b}else if(Ae.z<=E.anchor.z+.003&&Ae.x>=-1.449&&Ae.distanceTo(E.anchor)<=(ye?4.1:2.57))oe=E;else if(k&&(Ee==="Candy dish"||Ee==="Dining room"||Ae.distanceTo(T.anchor)<1.12))oe=T;else if(D&&(Ee==="Piano"||Ee===_.title||Ae.distanceTo(_.anchor)<1.28))oe=_;else if(!ye&&Ae.x>A.anchor.x&&Ae.z>-3.98&&Ae.distanceTo(A.anchor)<4.6)oe=A;else return;let{anchor:V}=oe;ae=oe===A||oe===b||oe===_,K.copy(V).project(e);let{x:pe,y:be,z:Re}=K;if(Re<0||Re>1||Math.abs(pe)>.998||Math.abs(be)>.995||(ae=!0,!(oe===_||oe===T?!0:oe===b?Ee==="iMac desk"||Ee==="School project"||Ae.distanceTo(V)<1.56:oe===A?Ee==="Grinch":ye||Ee==="Front door"||Ee==="Buddha"||Ae.distanceTo(V)<=1.82)))return;yi.textContent!==oe.pickup&&(yi.textContent=oe.pickup);let re=(pe+1)*innerWidth*.5,Ie=(1-be)*innerHeight*.5;Me.copy(V),Me.y+=oe===A?.254:oe===E?.144:.106,Me.project(e);let We=(1-Me.y)*innerHeight*.5;if(oe===T){let xn=.153*innerHeight*.5/(Ae.distanceTo(V)*Math.tan(e.getEffectiveFOV()*Math.PI/360));We=Ie-xn*.68}yi.hidden=!1;let it=yi.offsetWidth/2,lt=Tn("navigation").querySelector("header").getBoundingClientRect().bottom,zt="above",Wt=re,ii=We-18;if(ii<lt+41){zt="side";let xn=oe===T?1.65:oe===A?.59:.84;Wt=Do(re+Math.abs(Ie-We)*xn+it+17,it+8,innerWidth-it-10),ii=oe===A?Wi(Ie,We,.3):Ie,Wt-it<re+Math.abs(Ie-We)*(oe===T?1.48:.57)&&(zt="below",Wt=re,ii=Math.min(innerHeight-84,Ie+Math.abs(Ie-We)+39))}if(ii<lt+15||Ie<lt+4||innerHeight<315){yi.hidden=!0;return}yi.dataset.place=zt,yi.style.left=Do(Wt,it+8,innerWidth-it-8)+"px",yi.style.top=ii+"px"}function U(ee,Ee=!1){if(Ce||!ae&&!D&&!k)return!1;ue.setFromCamera({x:ee.clientX*2/innerWidth-1,y:1-ee.clientY*2/innerHeight},e);for(let pe of[T,_]){if(pe===T?!k:!D)continue;let be=ue.ray.distanceToPoint(pe.anchor);if(be<(pe===T?.196:.139)){let Re=ue.intersectObject(pe.figure,!1)[0],ge=e.position.distanceTo(pe.anchor);if(Re||ee.pointerType==="touch"&&be<.056&&ge>1){let re=ue.intersectObjects(G,!1)[0];if(!re||re.distance>=(Re?.distance??ge))return Ee&&(oe=pe,ae=!0),!0}}}if(!ae||oe===_||oe===T)return!1;let{figure:ye,anchor:Ae}=oe,V=ue.ray.distanceToPoint(Ae);if(oe===b){if(V>.135)return!1;let pe=ue.intersectObject(ye,!1)[0],be=ee.pointerType==="touch"&&V<.066&&e.position.distanceTo(Ae)>1;if(!pe&&!be)return!1;let Re=ue.intersectObjects(N,!1)[0];return!Re||Re.distance>=(pe?.distance??e.position.distanceTo(Ae))}if(oe===A){if(V>.33)return!1;let pe=ue.intersectObject(ye,!0)[0],be=pe?.distance;if(!pe&&ee.pointerType==="touch"&&(Me.copy(Ae),Me.y+=.099,ue.ray.distanceToPoint(Me)<.144&&(be=e.position.distanceTo(Me))),!be)return!1;let Re=ue.intersectObjects(G,!1)[0];return!Re||Re.distance>=be}return ee.pointerType==="touch"&&V<.145?!0:V>.166?!1:!!ue.intersectObject(ye,!1).length}function C(ee){z=ee,R.textContent=ee?"Whole bird":"Inscription",R.setAttribute("aria-pressed",String(ee)),$s.classList.toggle("reading",ee),ve=!0}function W(ee){F=null,z&&(Q=0,ne=.105,C(!1)),$e=ee,ve=!0,yh.textContent=$e?"Pause spin":"Spin",yh.setAttribute("aria-pressed",String($e))}function ie(){if(Ce||!xe||!ae)return;let{figure:ee,contact:Ee,title:ye,label:Ae,size:V}=oe;Tn("statueName").textContent=ye,Tn("objectHint").textContent="Drag to turn\xA0 \xB7\xA0 "+V,Lr.setAttribute("aria-label","Rotate the "+Ae),c(),$s.classList.toggle("wide",oe===_||oe===T),Tn("overhead").hidden=Tn("underside").hidden=oe!==T,R.hidden=oe!==_,L=0,C(!1),Ce=!0,Pe=!1,$=0,Q=oe.initialTurn??0,ne=oe.frontTilt??0,de=ve=!0,B=s.matches?1:0,W(!s.matches),Ee.visible=!1,yi.hidden=!0,o.style.cursor="",Z.add(ee),$s.style.setProperty("--held",0),$s.showModal(),yh.focus({preventScroll:!0}),document.body.classList.add("holding"),a()}function me(){if(!Ce)return;let{figure:ee,contact:Ee,anchor:ye,homeRotation:Ae}=oe;oe.pose?.(0),Ce=!1,Pe=!1,Ze=null,y.value=0,ee.position.copy(ye),ee.quaternion.copy(Ae),i.add(ee),ee.visible=Ee.visible=xe,document.body.classList.remove("holding"),$s.close(),O.setSize(4,4),a()}function ce(){!Ce||Pe||(Pe=!0,Ze=null,ve=!0,s.matches&&me())}let Be=new Ve,we=new P;function ze(ee=!1){let{points:Ee,stride:ye,inspection:[Ae,V,pe,be,Re]}=oe,ge=-1/0,re=1/0,Ie=1/0,We=-1/0;Be.makeRotationFromQuaternion(le);for(let Es=0;Es<Ee.count;Es+=ye){if(we.fromBufferAttribute(Ee,Es),ee&&we.y>-.039)continue;we.applyMatrix4(Be);let Ji=1/(Ae-we.z),hn=(we.x-V)*be*Ji,$i=(we.y-pe)*Re*Ji;ge=Math.max(ge,$i),re=Math.min(re,$i),Ie=Math.min(Ie,hn),We=Math.max(We,hn)}let it=innerHeight,lt=innerWidth,zt=Tn("caption").getBoundingClientRect().bottom,Wt=Tn("objectActions").getBoundingClientRect().top,ii=Do(it*.026,12,38),xn=Math.max(.14,(Wt-zt-2*ii)/it),er=oe===T?1.14:oe===A?.56:oe===E?.9:.46,si=ee?Math.min(.7/(ge-re),.86*lt/(it*(We-Ie))):Math.min(.798,xn/Math.max(1,ge-re),.91*lt/(it*Math.max(er,We-Ie)));return ee?{fit:si,x:0,y:(1-(zt+Wt)/it-(ge+re)*si)*.936}:{fit:si,x:-(Ie+We)*si*it/lt,y:1-(zt+Wt)/it-(ge+re)*si}}function Oe(ee){if(!Ce)return;let{figure:Ee,homeRotation:ye,anchor:Ae,inspection:[V,pe,be,Re,ge]}=oe;if(de){let hn=Math.min(1600,Math.floor(innerWidth*t.getPixelRatio()));O.setSize(hn,Math.max(1,Math.round(hn*innerHeight/innerWidth))),l(O),de=!1,ve=!0}if(ee<0&&(ee=0),!ve&&!$e&&!Pe&&B===1)return;if(ve=!1,B=Do(B+(Pe?-ee/.45:ee/.62),0,1),Pe&&B<=0){me();return}let re=Te.smootherstep(B,0,1);if(y.value=re,oe.pose?.(re),$s.style.setProperty("--held",re),!Pe&&B>=1&&$e&&!Ze&&($+=ee,Q+=ee*.44*Te.smoothstep($,2.2,3.18)),F&&!Pe){F.t=Math.min(1,F.t+ee/.58);let hn=Te.smootherstep(F.t,0,1);ne=Wi(F.from,F.to,hn),Q=F.yaw*(1-hn),hn===1?F=null:ve=!0}let Ie=innerHeight,We=innerWidth;if(oe===_){let hn=z&&!Pe?1:0;L=s.matches?hn:L+Do(hn-L,-ee/.61,ee/.61),L!==hn&&(ve=!0)}let it=Te.smootherstep(L,0,.57),lt=it?Wi(Math.atan2(Math.sin(Q),Math.cos(Q)),0,it):Q;le.setFromEuler(new Mt(Wi(ne,.105,it),lt,0,"XYZ"));let zt=ze();if(L>.35){let hn=ze(!0),$i=Te.smootherstep(L,.35,1);for(let zr of["fit","x","y"])zt[zr]=Wi(zt[zr],hn[zr],$i)}H.aspect=We/Ie*Wi(1,ge/Re,re),H.fov=Wi(e.getEffectiveFOV(),Math.atan(.5/(ge*zt.fit))*360/Math.PI,re),H.updateProjectionMatrix();let Wt=Math.tan(H.fov*Math.PI/360),ii=Ae.clone().applyMatrix4(e.matrixWorldInverse),xn=Ae.clone().project(e),er=new Je().copy(e.quaternion).invert().multiply(ye),si=Math.exp(Wi(Math.log(Math.max(.1,-ii.z)),Math.log(V),re)),Es=Wi(xn.x,zt.x,re),Ji=Wi(xn.y,zt.y,re)+.21*re*(1-re);Ee.position.set(Es*si*Wt*H.aspect-re*pe,Ji*si*Wt-re*be,-si),Ee.quaternion.copy(er).slerp(le,re),t.render(Z,H)}R.onclick=()=>{oe!==_||Pe||(Ze=null,z||W(!1),C(!z),a())},yi.onclick=ie,Tn("return").onclick=ce;function _e(ee){if(Ze=null,W(!1),oe===T&&!s.matches){let Ee=ye=>Math.atan2(Math.sin(ye),Math.cos(ye));F={from:ee+Ee(ne-ee),to:ee,yaw:Ee(Q),t:0}}else Q=0,ne=ee;a()}Tn("forward").onclick=()=>_e(oe.frontTilt??0),Tn("overhead").onclick=()=>_e(Math.PI/2),Tn("underside").onclick=()=>_e(-Math.PI/2);function Le(ee){return oe===T?ee:Do(ee,-.94,1.2)}return yh.onclick=()=>{$=3.2,W(!$e)},$s.oncancel=ee=>{ee.preventDefault(),ce()},$s.onkeydown=ee=>{ee.key==="Escape"&&(ee.preventDefault(),ee.stopPropagation(),ce()),["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(ee.key)&&(ee.preventDefault(),W(!1),Q+=(ee.key==="ArrowRight"?1:ee.key==="ArrowLeft"?-1:0)*Math.PI/12,ne=Le(ne+(ee.key==="ArrowDown"?1:ee.key==="ArrowUp"?-1:0)*.13)),ee.key===" "&&ee.target.tagName!=="BUTTON"&&(ee.preventDefault(),$=3.2,W(!$e))},Lr.onpointerdown=ee=>{Pe||Ze||ee.button!==0||(Lr.setPointerCapture(ee.pointerId),Ze={id:ee.pointerId,x:ee.clientX,y:ee.clientY,amount:0})},Lr.onpointermove=ee=>{if(!Ze||ee.pointerId!==Ze.id)return;let Ee=ee.clientX-Ze.x,ye=ee.clientY-Ze.y;if(Ze.amount+=Math.hypot(Ee,ye),Ze.amount>3){W(!1);let Ae=4.85/Math.min(innerHeight,innerWidth);Q+=Ee*Ae,ne=Le(ne+ye*Ae)}Ze.x=ee.clientX,Ze.y=ee.clientY},Lr.onpointerup=ee=>{!Ze||ee.pointerId!==Ze.id||(Ze.amount<4&&($=3.2,W(!$e)),Ze=null)},Lr.onpointercancel=Lr.onlostpointercapture=()=>{Ze=null},{locate:je,hit:U,placement:qe,open:ie,restore:me,paint:Oe,resize(){Ce&&(de=!0)},get held(){return Ce}}}var g1=`uniform sampler2D rooms;
uniform vec3 bounds[36]; // eye, minimum and maximum per room, see rooms.js

int roomAt(vec3 p){
    if(p.x>0.12)return 10;
    if(p.x< -8.41 || (p.x< -8.03 && p.z< -4.31 && p.y<2.66))return 11;
    if(p.y>2.66 && p.z< -4.30){
        if(p.x< -4.79)return 3;
        return p.x< -2.6 && p.z< -6.52 ? 5 : 6;
    }
    if(p.z> -4.32)return p.x< -5.78 ? 2 : 0;
    if(p.x> -1.57 && p.z> -6.48)return 8;
    if(p.x< -5.54)return 1;
    if(p.z< -6.88)return p.x< -3.49 ? 4 : 7;
    return 9;
}

// Octahedral maps have equal detail in all directions and fit on a single
// ordinary texture with six prefiltered lobes, from a mirror to diffuse.
vec2 octUV(vec3 v){
    v/=max(1.e-6,dot(abs(v),vec3(1.)));
    vec2 folded=(1.-abs(v.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),v.xy));
    return .5+.5*(v.z<0.?folded:v.xy);
}
vec3 radianceTile(vec2 origin,vec2 ray,float level){
    float size=256.*exp2(-level);
    vec2 offset=level==0.?vec2(0.):vec2(256.,256.-2.*size);
    vec2 uv=origin+offset+clamp(ray*size,vec2(.6),vec2(size-.6));
    vec3 encoded=textureLod(rooms,uv/1536.,0.).rgb;
    return 4.*encoded*encoded;
}
vec3 roomLight(int i,vec3 p,vec3 r,float finish){
    // Reproject the reflected ray onto the walls, keeping the sill in
    // place when the eye moves along a polished counter.
    vec3 origin=bounds[i*3],lo=bounds[i*3+1],hi=bounds[i*3+2];
    p=clamp(p,lo+.005,hi-.005);
    vec3 t=mix(p-lo,hi-p,step(vec3(0.),r))/max(abs(r),vec3(.00001));
    float hit=min(t.x,min(t.y,t.z));
    vec3 projected=normalize(p+r*hit-origin);
    vec2 ray=octUV(mix(projected,r,smoothstep(.17,.91,finish)));
    float index=float(i)+12.*isNight;
    vec2 tile=vec2(mod(index,4.)*384.,floor(index*.25)*256.);
    float lod=min(4.999,finish*5.);
    return mix(radianceTile(tile,ray,floor(lod)),radianceTile(tile,ray,floor(lod)+1.),fract(lod));
}
`;var v1=[[[-2.84,1.34,-2.06],[-5.81,0,-4.4],[0,3.3,0]],[[-6.65,1.38,-5.94],[-7.98,0,-8.96],[-5.45,2.52,-4.18]],[[-6.58,1.43,-2.64],[-8.35,0,-4.18],[-5.8,2.6,-1.4]],[[-6.58,4.13,-6.19],[-8.36,2.76,-8.53],[-4.82,5.1,-4.38]],[[-4.66,1.46,-7.62],[-5.56,0,-9.02],[-3.47,2.49,-6.83]],[[-3.58,4.18,-7.54],[-4.74,2.76,-9.03],[-2.57,5.1,-6.62]],[[-1.76,4.12,-6.72],[-2.58,2.76,-9.01],[0,5.1,-4.31]],[[-1.85,1.32,-7.73],[-3.42,0,-9.03],[-.33,2.55,-6.42]],[[-.89,1.37,-5.5],[-1.58,0,-6.54],[1.1,2.7,-4.37]],[[-5.12,1.44,-5.54],[-5.48,0,-7.1],[-1.53,2.61,-3.68]],[[1.53,1.48,-6.93],[.05,-.42,-12.3],[3.23,3.65,.32]],[[-8.93,1.58,-2.89],[-16,-.51,-12.25],[-8.07,5.1,5.2]]];var x1=`varying vec2 st;
uniform vec2 texel;
uniform vec4 lens;
uniform highp sampler2D depthMap;

vec3 samplePosition(vec2 uv){
    float depth=textureLod(depthMap,uv,0.).r;
    return vec3((uv-.5)*lens.xy,-1.)/mix(lens.z,lens.w,depth);
}
vec3 tangentAt(vec2 uv,vec2 stepUV,vec3 center){
    vec3 a=samplePosition(uv+stepUV)-center;
    vec3 b=center-samplePosition(uv-stepUV);
    return abs(a.z)<abs(b.z)?a:b;
}
void main(){
    vec2 uv=(floor(st/texel)+.5)*texel;
    vec3 p=samplePosition(uv);
    float z=-p.z;
    if(z>27.){gl_FragColor=vec4(0.);return;}
    vec3 n=normalize(cross(tangentAt(uv,vec2(texel.x,0.),p),tangentAt(uv,vec2(0.,texel.y),p)));
    float pixel=z*lens.y*texel.y;
    float radius=clamp(.27/pixel,5.,72.);
    float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec2 ray=vec2(cos(angle),sin(angle));
    float shade=0.;
    const int N=18;
    for(int j=0;j<N;j++){
       float fraction=(float(j)+.65)/float(N);
       vec2 q=uv+round(ray*(1.5+radius*fraction*fraction))*texel;
       vec3 delta=samplePosition(q)-p;
       float d2=dot(delta,delta);
       float cosine=max(0.,dot(n,delta)*inversesqrt(d2+.0000001)-.094);
       float falloff=1.-smoothstep(.001,.126,d2);
       if(all(greaterThan(q,vec2(0.))) && all(lessThan(q,vec2(1.))))shade+=cosine*falloff;
       ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
    }
    // Keep log depth with the estimate for the edge-aware upscale.
    float key=(log2(z)+6.)/12.;
    gl_FragColor=vec4(shade*2./float(N)*(1.-smoothstep(11.,27.,z)),key,0.,1.);
}
`;var y1=`varying vec2 st;
uniform sampler2D colorMap;
uniform highp sampler2D depthMap;
uniform sampler2D fieldMap;
uniform vec4 lens;
void main(){
   vec4 color=texture2D(colorMap,st);
   float z=1./mix(lens.z,lens.w,texture2D(depthMap,st).r);
   if(z<27.){
      float key=(log2(z)+6.)/12.;
      vec2 size=vec2(textureSize(fieldMap,0));
      vec2 center=st*size;
      float shade=0.,total=.01;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
         vec2 uv=floor(center)+.5+vec2(float(i),float(j));
         vec2 sampleRG=textureLod(fieldMap,uv/size,0.).rg;
         vec2 delta=uv-center;
         float w=exp2(-.74*dot(delta,delta)-abs(sampleRG.y-key)*225.);
         shade+=sampleRG.x*w;
         total+=w;
      }
      float contact=shade/total;
      color.rgb*=exp2(-contact*vec3(.73,.79,.85));
   }
   gl_FragColor=color;
}
`;function _1(i){i.depthTexture=new ls(i.width,i.height,di);let e=new At(1,1,{depthBuffer:!1}),t=new At(1,1,{depthBuffer:!1}),n={colorMap:{value:i.texture},depthMap:{value:i.depthTexture},fieldMap:{value:e.texture},lens:{value:new Rt},texel:{value:new he}},s=`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,r=new mt(2,2),o=c=>{let h=new Ge(r,new Ne({vertexShader:s,fragmentShader:c,uniforms:n,depthTest:!1,depthWrite:!1}));return h.frustumCulled=!1,h},a=o(x1),l=o(y1);return{texture:t.texture,render(c,h){let{width:u,height:f}=i;e.setSize(Math.ceil(u/2),Math.ceil(f/2)),t.setSize(u,f);let d=h.projectionMatrix.elements;n.lens.value.set(2/d[0],2/d[5],1/h.near,1/h.far),n.texel.value.set(1/u,1/f),c.setRenderTarget(e),c.render(a,h),c.setRenderTarget(t),c.render(l,h),c.setRenderTarget(null)}}}function b1(){let i=[],t=new Ct;t.rotation.y=-Math.PI/2;let n=new as,s=new Ve;function r(a,l){a.computeBoundingBox();let c=a.boundingBox,{min:h,max:u}=c,f=u.z-h.z,d=u.y-h.y,m=Math.min(768,1280/Math.max(f,d)),v=new At(Math.round(f*m),Math.round(d*m),{generateMipmaps:!0,minFilter:sn}),g=new Rt(h.z,h.y,1/f,1/d),p={value:null};return i.push({box:c,target:v,texture:p,eye:new P,night:null}),new Ne({vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,side:l.side,transparent:!0,depthWrite:!1,defines:{DOCK_GLASS:1,PIER_RANGE:10 .toFixed(1)},uniforms:{...l.uniforms,pierView:p,pierUV:{value:g}}})}function o(a,l,c,h,u){let f=u.position;n.setFromProjectionMatrix(s.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let d of i){let{box:m,target:v,texture:g,eye:p}=d,{min:w,max:x}=m,y=f.x-x.x;y<=.001||m.distanceToPoint(f)>=10||!n.intersectsBox(m)||p.equals(f)&&d.night===h.isNight.value||(t.position.set(x.x-y,f.y,f.z),t.updateMatrixWorld(),t.projectionMatrix.makePerspective(w.z-f.z,x.z-f.z,x.y-f.y,w.y-f.y,y,u.far),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),g.value=null,c.visible=!0,h.secondary.value=1,a.setRenderTarget(v),a.render(l,t),a.setRenderTarget(null),h.secondary.value=0,c.visible=!1,g.value=v.texture,p.copy(f),d.night=h.isNight.value)}}return{register:r,render:o}}function M1(i){let e=[],t=53209,n=16712,s=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(a,l,c){let h=a==="Shore | Fairview bank and pavement";if(!h&&!/^Eastlake \| (Trees and parking|Hillside block|Back gardens)/.test(a)||![22,44,45,46,57].includes(l))return;let u=c.index.array,f=[],d=h?72:60,m=h?36:32;for(let v=0;v<u.length;){let g=u[v+1],p=!h&&u[v]===g+13&&u[v+2]===g+2&&u[v+59]===g+14,w=c.attributes.position.getX(g),x=!1;if(!p&&w<-39&&w>-138&&u[v]>=g+12&&u[v]<=g+16&&v+d<=u.length){let _=u.subarray(v,v+d);x=Math.min(..._)===g&&Math.max(..._)===g+m-1&&new Set(_).size===m}if(!p&&!x){f.push(u[v++],u[v++],u[v++]);continue}let y=t;p||(t=n);let S=new dn,M=new P;for(let _=0;_<m;_++)S.expandByPoint(M.fromBufferAttribute(c.attributes.position,g+_));let E=S.getCenter(new P),A=S.getSize(M).multiplyScalar(.54),b=s();for(let _=0;_<6;_++){let T=_*2.4+s()*.8,R=_?.51+s()*.24:0,D=new P(Math.cos(T)*R,_?s()*1.1-.64:.41,Math.sin(T)*R).multiply(A),k=A.clone().multiplyScalar(_?.43+.31*s():.79);k.y*=1.1;let z=new Ve().compose(D.add(E),new Je().setFromEuler(new Mt(s()*.8,T,s()*.45)),k),L=new ot().setRGB(.105+b*.16,.208+b*.15,.108+b*.036).multiplyScalar(.82+s()*.37);e.push([z,L])}p||(n=t,t=y),v+=d}f.length!==u.length&&c.setIndex(f)}function o(){if(!e.length)return null;let a=new Ne({uniforms:{isNight:i.isNight,sun:i.sun},vertexShader:`
        varying vec3 world,shade;
        uniform vec3 sun;
        void main(){
           world=(instanceMatrix*vec4(position,1.)).xyz;
           float direct=dot(normalize(mat3(instanceMatrix)*normal),sun);
           shade=instanceColor*(.74+.39*direct+.31*max(0.,direct));
           gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
        }`,fragmentShader:`
        uniform float isNight;
        varying vec3 world,shade;
        float speckle(vec3 p){
           p=fract(floor(p)*.1031);
           p+=dot(p,p.zyx+33.33);
           return fract((p.x+p.y)*p.z);
        }
        void main(){
           float leaf=.54*speckle(world*2.6)+.31*speckle(world*6.3)+.15*speckle(world*13.9);
           if(leaf<.23)discard;
           vec3 c=shade*(.36+1.22*leaf)+vec3(.149,.146,.057)*smoothstep(.58,.82,leaf);
           float haze=.10+.25*smoothstep(85.,240.,distance(world,cameraPosition));
           c=mix(c,vec3(.59,.68,.78),haze);
           gl_FragColor=vec4(c*mix(vec3(1.),vec3(.09,.094,.153),isNight),1.);
        }`}),l=new dr(new gr(1,0),a,e.length);return e.forEach(([c,h],u)=>{l.setMatrixAt(u,c),l.setColorAt(u,h)}),l.userData.group=19,l.name="Eastlake | Canopy",e.length=0,l}return{gather:r,finish:o}}var w1=[[94,-845,-1601,-805,-1602,-806,-1611,-708,-1614,-707,-1601,-696,-1599,-695,-1559,-709,-1558,-709,-1542,-844,-1542],[93,-4807,-2487,-4793,-2538,-4784,-2535,-4777,-2561,-4787,-2563,-4770,-2625,-4671,-2606,-4673,-2598,-4649,-2592,-4655,-2568,-4638,-2563,-4636,-2570,-4569,-2553,-4571,-2545,-4538,-2536,-4580,-2394,-4592,-2398,-4599,-2375,-4644,-2386,-4640,-2405,-4648,-2407,-4652,-2390,-4703,-2402,-4696,-2427,-4751,-2441,-4747,-2458,-4798,-2465,-4796,-2470,-4804,-2471,-4800,-2485],[84,-5058,-2741,-5056,-2767,-5068,-2766,-5064,-2832,-4851,-2830,-4851,-2821,-4814,-2820,-4816,-2757,-4832,-2757,-4827,-2677,-4840,-2677,-4841,-2650,-4890,-2652,-4889,-2672,-4898,-2673,-4898,-2652,-4944,-2654,-4944,-2673,-4952,-2673,-4952,-2655,-4999,-2656,-4999,-2676,-5009,-2677,-5009,-2658,-5055,-2660,-5055,-2685,-5071,-2686,-5066,-2741],[93,-4782,-2724,-4781,-2751,-4793,-2751,-4789,-2816,-4686,-2819,-4686,-2811,-4663,-2806,-4576,-2809,-4577,-2800,-4541,-2799,-4543,-2731,-4555,-2732,-4557,-2704,-4548,-2704,-4550,-2651,-4565,-2652,-4566,-2627,-4611,-2628,-4611,-2648,-4621,-2648,-4621,-2629,-4666,-2631,-4666,-2652,-4676,-2652,-4676,-2638,-4723,-2640,-4722,-2659,-4733,-2660,-4734,-2641,-4781,-2642,-4780,-2669,-4794,-2669,-4792,-2724],[98,-4966,-2943,-4970,-3053,-4866,-3049,-4865,-3036,-4847,-3036,-4848,-3005,-4865,-3005,-4867,-2952,-4904,-2952,-4904,-2943],[72,-4747,-3064,-4747,-3047,-4720,-3047,-4720,-3012,-4744,-3013,-4745,-2943,-4790,-2944,-4789,-2960,-4823,-2960,-4822,-3048,-4801,-3048,-4801,-3064],[70,-4659,-2974,-4661,-3027,-4570,-3032,-4568,-2993,-4551,-2993,-4550,-2951,-4570,-2950,-4568,-2898,-4657,-2898,-4668,-2974],[97,-4774,-3138,-4567,-3137,-4572,-3072,-4762,-3071,-4762,-3089,-4774,-3089],[121,-4021,-2690,-3938,-2689,-3942,-2466,-3958,-2452,-4024,-2493],[76,-2498,-2494,-2498,-2514,-2513,-2514,-2510,-2685,-2409,-2680,-2409,-2598,-2419,-2598,-2424,-2557,-2425,-2452,-2475,-2452,-2475,-2494],[94,-2256,-2549,-2161,-2546,-2163,-2447,-2256,-2450],[97,-2255,-2590,-2254,-2689,-2161,-2686,-2162,-2588],[97,-1843,-2695,-1843,-2689,-1795,-2695,-1781,-2689,-1783,-2581,-1877,-2580,-1879,-2690],[102,-1781,-2552,-1780,-2448,-1878,-2447,-1878,-2555],[68,-1573,-2691,-1569,-2521,-1608,-2522,-1608,-2510,-1649,-2510,-1654,-2691],[99,-4254,-3111,-4196,-3109,-4197,-3089,-4172,-3088,-4177,-2955,-4190,-2956,-4192,-2910,-4251,-2909,-4252,-2954,-4282,-2955,-4277,-3089,-4255,-3088],[91,-4034,-3059,-4019,-3059,-4016,-3066,-3901,-3064,-3901,-3057,-3888,-3057,-3890,-2947,-3940,-2941,-3940,-2947,-3977,-2943,-3977,-2949,-3985,-2949,-3985,-2941,-4021,-2942,-4021,-2950,-4036,-2950],[100,-4015,-3224,-3895,-3222,-3896,-3213,-3884,-3212,-3885,-3123,-3900,-3123,-3901,-3103,-4015,-3104,-4014,-3126,-4031,-3127,-4028,-3216,-4015,-3216],[99,-3859,-3214,-3847,-3213,-3847,-3221,-3727,-3220,-3727,-3210,-3715,-3210,-3717,-3120,-3732,-3121,-3732,-3100,-3846,-3102,-3846,-3123,-3862,-3124],[96,-3813,-2937,-3849,-2938,-3849,-2948,-3861,-2948,-3861,-3049,-3847,-3049,-3847,-3065,-3729,-3064,-3729,-3054,-3718,-3053,-3720,-2944,-3733,-2944,-3733,-2938,-3777,-2945,-3777,-2938,-3808,-2938,-3812,-2946],[97,-3561,-3057,-3498,-3057,-3497,-2935,-3562,-2934,-3562,-2989,-3570,-2989,-3570,-3003,-3561,-3003],[102,-3383,-3051,-3320,-3052,-3314,-2957,-3322,-2939,-3380,-2937,-3381,-2989,-3392,-2988,-3392,-3006,-3382,-3007],[103,-3472,-3057,-3409,-3055,-3410,-2939,-3471,-2935,-3477,-3001,-3471,-3001],[100,-3291,-3048,-3229,-3049,-3224,-2956,-3229,-2940,-3291,-2935,-3291,-2989,-3302,-2989,-3302,-3002,-3291,-3002],[196,-1554,-4147,-1515,-4147,-1515,-4162,-1249,-4161,-1249,-4145,-1212,-4145,-1211,-3862,-1250,-3863,-1251,-3844,-1341,-3844,-1341,-3819,-1425,-3819,-1425,-3843,-1515,-3844,-1515,-3865,-1554,-3865],[57,-1971,-4090,-1970,-3862,-2045,-3861,-2046,-4017,-2031,-4017,-2031,-4090],[160,-1517,-3608,-1027,-3611,-1023,-3363,-1059,-3326,-1059,-3304,-1519,-3304,-1567,-3346,-1566,-3549,-1517,-3550],[55,-2843,-1339,-2622,-1338,-2623,-1243,-2640,-1243,-2640,-1151,-2861,-1152,-2861,-1246,-2846,-1246],[101,-3308,-1679,-3396,-1681,-3399,-1836,-3304,-1813,-3301,-1728],[91,-1369,-1305,-1343,-1305,-1343,-1320,-1288,-1320,-1288,-1336,-1229,-1336,-1230,-1192,-1363,-1189,-1363,-1201,-1370,-1201],[49,-1112,-1424,-1110,-1552,-1103,-1552,-1103,-1563,-1027,-1561,-1020,-1542,-1021,-1493,-1027,-1493,-1027,-1367,-994,-1367,-992,-1307,-985,-1307,-984,-1282,-994,-1281,-993,-1214,-1074,-1212,-1083,-1268,-1073,-1268,-1074,-1316,-1087,-1316,-1088,-1364,-1104,-1363,-1102,-1424],[71,-975,-2105,-968,-2105,-969,-2150,-854,-2150,-854,-2106,-845,-2106,-844,-2082,-854,-2082,-854,-2010,-957,-2010,-957,-2018,-968,-2018],[74,-2247,-2138,-2174,-2140,-2171,-2032,-2244,-2030],[23,-3031,-1268,-3066,-1267,-3064,-1220,-3167,-1219,-3169,-1342,-3031,-1343],[103,1896,-1669,1776,-1669,1777,-1751,1826,-1751,1826,-1743,1839,-1751,1839,-1743,1849,-1743,1849,-1750,1897,-1750,1902,-1686],[117,1761,-1589,1898,-1588,1898,-1479,1759,-1480],[98,2193,-2198,2248,-2198,2248,-2173,2265,-2173,2265,-2160,2271,-2160,2271,-2017,2168,-2016,2168,-2160,2192,-2160],[184,-473,-3575,-228,-3576,-227,-3327,-478,-3325],[90,1375,-3567,1471,-3568,1471,-3558,1606,-3567,1607,-3519,1594,-3518,1594,-3503,1609,-3503,1610,-3423,1583,-3423,1583,-3410,1592,-3411,1593,-3356,1499,-3358,1499,-3365,1387,-3356,1386,-3410,1396,-3410,1396,-3423,1373,-3423],[89,1365,-3997,1455,-3997,1455,-3985,1468,-3985,1468,-3997,1524,-3998,1526,-3871,1366,-3879],[93,1529,-4043,1366,-4042,1365,-4121,1521,-4121],[96,1725,-3994,1725,-3879,1661,-3879,1661,-3885,1654,-3879,1551,-3880,1551,-3994,1652,-3994,1652,-3982,1660,-3982,1660,-3994],[94,1748,-3997,1821,-3996,1823,-3982,1823,-3996,1897,-3996,1896,-3900,1837,-3894,1837,-3900,1769,-3895,1769,-3901,1748,-3901],[100,1722,-4040,1550,-4040,1550,-4121,1722,-4121,1730,-4088,1722,-4088],[101,1750,-4121,1811,-4120,1809,-4038,1751,-4038],[108,1895,-4032,1829,-4038,1829,-4119,1892,-4119],[111,2298,-2562,2292,-2571,2292,-2675,2321,-2675,2321,-2691,2421,-2691,2421,-2675,2459,-2675,2451,-2478,2420,-2478,2420,-2461,2319,-2461,2319,-2478,2289,-2478,2289,-2562],[75,2290,-3042,2392,-3043,2392,-3030,2395,-3042,2450,-3043,2450,-2933,2300,-2931,2300,-2947,2291,-2947],[94,2470,-3042,2628,-3038,2627,-2928,2468,-2934],[76,2287,-3197,2341,-3197,2341,-3187,2347,-3187,2347,-3197,2439,-3201,2447,-3195,2447,-3088,2288,-3085],[68,2483,-3201,2635,-3196,2635,-3083,2476,-3087,2476,-3188,2483,-3188],[71,2943,-2675,2943,-2590,2862,-2590,2862,-2675],[133,5015,-3516,5015,-3615,4982,-3615,4981,-4088,5582,-3937,5539,-3766,5456,-3766,5452,-3055,4982,-3054,4981,-3516],[89,461,-1588,563,-1589,565,-1404,462,-1403],[76,2525,-2074,2525,-2107,2508,-2107,2508,-2121,2524,-2121,2523,-2174,2506,-2175,2506,-2189,2523,-2189,2522,-2223,2501,-2223,2501,-2263,2626,-2264,2622,-2033,2499,-2034,2499,-2074],[108,2815,-1718,2757,-1719,2756,-1770,2763,-1770,2763,-1854,2771,-1854,2771,-1880,2747,-1880,2748,-1952,2764,-1954,2765,-2131,2849,-2130,2849,-2146,3191,-2144,3116,-2059,3153,-2026,2928,-1758,2916,-1756,2916,-1730,2908,-1731,2909,-1719,2848,-1718,2848,-1733,2816,-1733],[96,2557,-4150,2600,-4150,2600,-4103,2623,-4103,2623,-4037,2603,-4037,2603,-3989,2527,-3991,2528,-4135,2557,-4135],[95,-2393,-2315,-2243,-2312,-2244,-2218,-2395,-2220],[35,-2416,-1388,-2313,-1386,-2319,-1212,-2422,-1216],[93,-2855,-3619,-2851,-3448,-2884,-3447,-2884,-3432,-2965,-3431,-2965,-3453,-3033,-3453,-3035,-3617],[78,-2851,-3305,-2853,-3471,-2670,-3474,-2668,-3307],[75,-1735,-3561,-1602,-3561,-1601,-3447,-1734,-3451],[61,-2153,-2181,-2097,-2181,-2097,-2196,-2058,-2196,-2056,-2039,-2151,-2039],[81,-3475,-2645,-3469,-2681,-3379,-2681,-3379,-2661,-3372,-2661,-3372,-2577,-3413,-2576,-3413,-2545,-3473,-2545],[49,-1328,-1731,-1254,-1731,-1251,-1547,-1240,-1547,-1239,-1514,-1250,-1514,-1250,-1472,-1368,-1471,-1371,-1663,-1327,-1664],[103,-1694,-3079,-1694,-3047,-1682,-3047,-1682,-3032,-1635,-3031,-1635,-3045,-1624,-3045,-1624,-3078,-1585,-3078,-1585,-3063,-1566,-3063,-1566,-3026,-1584,-3026,-1583,-2946,-1734,-2945,-1734,-3026,-1748,-3026,-1748,-3074],[59,-3031,-2210,-3019,-2210,-3020,-2229,-2938,-2230,-2936,-2077,-3021,-2076,-3022,-2136,-3033,-2135],[98,-2393,-4015,-2397,-3846,-3031,-3848,-3031,-4015],[72,-470,-3238,-290,-3232,-290,-3184,-279,-3184,-278,-3146,-284,-3146,-284,-3121,-290,-3121,-290,-3090,-468,-3080],[65,-2414,-2171,-2325,-2173,-2324,-2119,-2301,-2119,-2300,-2076,-2318,-2075,-2318,-2036,-2372,-2034,-2371,-2091,-2415,-2090],[104,2943,-2542,2943,-2694,3129,-2695,3129,-2755,3172,-2755,3172,-2700,3236,-2700,3236,-2543],[96,-992,-3850,-992,-4151,-678,-4150,-678,-3850],[53,-832,-3300,-836,-3619,-653,-3621,-648,-3303],[64,-683,-3200,-678,-3123,-806,-3119,-808,-3202],[89,-785,-3102,-714,-3102,-713,-2962,-728,-2962,-728,-2954,-817,-2953,-818,-3018,-784,-3018],[106,-680,-2682,-676,-2568,-668,-2569,-666,-2396,-815,-2394,-819,-2680],[97,459,-2296,526,-2296,526,-2218,459,-2218],[62,4442,-2578,4529,-2446,4018,-2112,3932,-2244],[90,550,-2297,616,-2296,615,-2218,549,-2219],[106,2778,-2195,2788,-2195,2786,-2366,2777,-2366,2777,-2385,3211,-2390,3211,-2380,3316,-2381,3316,-2372,3335,-2372,3335,-2344,3366,-2344,3366,-2303,3318,-2297,3319,-2240,3287,-2239,3288,-2225,3267,-2224,3267,-2170,3101,-2175,3100,-2272,2986,-2270,2987,-2171,2778,-2168],[45,-3209,-2254,-3180,-2255,-3180,-2276,-3138,-2276,-3136,-2138,-3164,-2138,-3164,-2123,-3190,-2123,-3190,-2137,-3207,-2137],[66,-3343,-2353,-3250,-2354,-3248,-2176,-3340,-2175],[59,-4934,-2210,-4840,-2166,-4886,-2070,-4980,-2114],[50,-2847,-2220,-2810,-2220,-2809,-2198,-2801,-2198,-2800,-2043,-2889,-2041,-2891,-2192,-2847,-2193],[96,-2503,-2255,-2428,-2257,-2427,-2140,-2449,-2139,-2448,-2032,-2535,-2032,-2536,-2147,-2502,-2148],[62,-1542,-2228,-1542,-2309,-1413,-2310,-1412,-2230,-1441,-2229,-1441,-2220,-1461,-2220,-1461,-2229,-1499,-2229,-1498,-2221,-1516,-2220,-1516,-2230],[50,-4307,-2233,-4277,-2295,-4186,-2251,-4221,-2178,-4233,-2184,-4245,-2160,-4300,-2186,-4283,-2222],[82,-2013,-2229,-1930,-2231,-1928,-2092,-2011,-2091],[72,-1590,-2047,-1722,-2046,-1725,-2253,-1744,-2253,-1744,-2318,-1572,-2320,-1571,-2240,-1593,-2239],[53,-811,-2313,-663,-2313,-663,-2215,-701,-2215,-701,-2068,-691,-2068,-691,-2014,-811,-2014],[73,-686,-1725,-685,-1642,-784,-1641,-785,-1723],[88,-827,-1402,-813,-1402,-811,-1485,-643,-1488,-643,-1447,-655,-1447,-658,-1168,-813,-1169,-812,-1302,-837,-1303],[43,-203,-1275,-174,-1275,-174,-1264,-112,-1264,-113,-1190,-168,-1190,-168,-1181,-197,-1181,-197,-1189,-207,-1190],[51,564,-2169,607,-2169,607,-2155,622,-2155,622,-2041,603,-2041,603,-2031,547,-2041,547,-2157,564,-2157],[60,526,-2031,450,-2039,450,-2159,477,-2159,477,-2171,506,-2171,506,-2159,526,-2159],[58,645,-2675,782,-2677,785,-2501,648,-2499],[103,2283,-4015,2282,-4114,2351,-4114,2352,-4099,2378,-4099,2377,-4116,2416,-4117,2423,-3922,2266,-3920,2265,-4014],[83,1948,-3565,1984,-3565,1984,-3546,2009,-3546,2009,-3515,2022,-3516,2022,-3487,2011,-3487,2011,-3439,2022,-3439,2022,-3344,1978,-3344,1979,-3329,1922,-3328,1927,-3549,1948,-3549],[83,1927,-2494,1934,-2494,1933,-2587,1966,-2588,1960,-2665,1964,-2671,2040,-2672,2039,-2588,2071,-2588,2071,-2492,2081,-2493,2081,-2458,2004,-2457,2004,-2442,1933,-2444],[25,884,-4098,929,-4098,929,-4106,941,-4107,946,-4096,946,-4121,971,-4121,972,-4098,991,-4098,992,-4034,975,-4034,975,-4011,940,-4011,940,-4034,886,-4034,885,-4052,866,-4051,865,-4078,884,-4078],[58,-5,-2470,103,-2470,103,-2388,-5,-2388],[103,-93,-3078,-74,-3078,-74,-3112,-19,-3113,-19,-3078,5,-3079,7,-2946,-1,-2945,-1,-2932,-35,-2931,-35,-2943,-90,-2942],[27,2505,-4030,2447,-4030,2446,-4131,2465,-4131,2465,-4145,2513,-4145,2513,-4117,2504,-4117],[69,1394,-3114,1527,-3114,1534,-2963,1387,-2963],[97,1208,-2495,1207,-2691,1308,-2691,1303,-2481,1272,-2481,1272,-2495],[76,1179,-4148,1361,-4148,1361,-4044,1305,-4044,1305,-4033,1263,-4033,1263,-4010,1274,-4010,1274,-4026,1333,-4026,1333,-3862,1178,-3862],[95,822,-2691,982,-2691,983,-2467,840,-2467,840,-2606,822,-2606],[111,344,-4046,460,-4046,460,-4007,483,-4006,483,-4046,603,-4045,602,-3878,344,-3879],[49,1934,-4073,2038,-4072,2037,-3986,2053,-3986,2052,-3943,1918,-3945,1919,-3989,1933,-3989],[78,1742,-3450,1654,-3449,1654,-3558,1664,-3558,1664,-3577,1736,-3577],[86,1559,-3155,1708,-3156,1710,-2945,1561,-2944],[69,612,-2539,611,-2514,550,-2514,550,-2541,534,-2541,536,-2669,623,-2667,622,-2538],[58,-87,-3299,-87,-3617,34,-3618,34,-3596,43,-3596,36,-3530,43,-3530,43,-3505,36,-3505,43,-3383,35,-3383,35,-3344,42,-3344,36,-3295],[58,3291,-3702,3494,-3755,3463,-3710,3288,-3376],[32,2955,-4050,3001,-4061,2968,-4193,3087,-4222,3154,-3960,3036,-3930,3029,-3955,2982,-3944],[54,1763,-2546,1774,-2546,1773,-2687,1801,-2688,1801,-2702,1852,-2702,1852,-2689,1882,-2689,1889,-2466,1774,-2462,1764,-2467],[62,567,-3377,567,-3366,598,-3365,598,-3301,445,-3301,446,-3610,536,-3610,534,-3377],[60,356,-2676,427,-2677,423,-2518,342,-2517,342,-2493,326,-2493,326,-2478,272,-2478,270,-2638,357,-2639],[56,931,-3598,984,-3598,995,-3575,993,-3373,940,-3373,940,-3406,886,-3406,885,-3568,923,-3568],[88,320,-3587,380,-3587,380,-3532,421,-3533,422,-3374,373,-3374,373,-3379,279,-3374,278,-3532,320,-3532],[103,47,-3104,103,-3104,103,-3069,125,-3069,126,-2942,24,-2941,23,-3071,47,-3071],[109,1918,-3140,2082,-3141,2083,-2956,1920,-2955],[30,1360,-3473,1175,-3474,1176,-3610,1361,-3608],[93,2109,-2625,2158,-2620,2162,-2649,2208,-2648,2210,-2621,2260,-2624,2259,-2499,2248,-2499,2247,-2441,2120,-2441,2121,-2529,2108,-2529],[89,1658,-3358,1741,-3358,1741,-3381,1768,-3381,1767,-3526,1744,-3526,1743,-3607,1910,-3608,1910,-3527,1883,-3526,1883,-3382,1906,-3382,1908,-3301,1658,-3296],[72,3113,-3668,3257,-3705,3251,-3679,3253,-3410,3120,-3375,3118,-3478,3135,-3479,3134,-3586,3119,-3586],[34,685,-4010,685,-4047,668,-4047,668,-4094,785,-4094,785,-3906,636,-3906,636,-4010],[83,688,-3146,773,-3146,773,-3124,789,-3125,784,-2964,650,-2964,650,-3125,688,-3125],[84,522,-3188,555,-3188,555,-3175,575,-3175,575,-3118,613,-3118,613,-2989,458,-2989,458,-3129,497,-3129,497,-3171,522,-3171],[59,149,-2665,234,-2666,233,-2506,178,-2505,178,-2518,136,-2518,134,-2653],[31,-218,-3621,-129,-3619,-129,-3515,-218,-3515],[51,2525,-3298,2523,-3608,2641,-3608,2642,-3299],[52,2222,-4092,2282,-4093,2282,-4032,2222,-4065],[99,2222,-4100,2222,-4011,2238,-4011,2238,-3906,2077,-3906,2077,-4100],[59,-115,-2654,-64,-2654,-63,-2636,-41,-2636,-39,-2465,-65,-2465,-65,-2453,-114,-2453],[51,2255,-3045,2217,-3045,2217,-3009,2196,-3009,2196,-2981,2106,-2981,2105,-3102,2238,-3102,2238,-3083,2255,-3083],[75,1208,-3408,1234,-3408,1234,-3422,1303,-3423,1303,-3360,1332,-3360,1332,-3306,1303,-3306,1303,-3299,1209,-3305],[67,120,-3612,244,-3617,247,-3297,121,-3294,114,-3346,121,-3346,114,-3472,120,-3472,120,-3504,113,-3504,113,-3532,121,-3532,121,-3569,113,-3569],[91,-187,-3097,-133,-3098,-132,-3061,-111,-3062,-109,-2934,-211,-2933,-213,-3061,-187,-3062],[162,3297,-2656,3320,-2644,3363,-2726,3293,-2763,3416,-2998,3622,-2890,3544,-2741,3563,-2731,3436,-2489,3282,-2569,3298,-2599,3273,-2612],[90,2775,-3480,2789,-3485,2780,-3521,2879,-3544,2879,-3566,2858,-3565,2858,-3590,2906,-3591,2907,-3615,3009,-3623,3010,-3373,2782,-3321,2782,-3362,2790,-3364,2786,-3384,2793,-3386],[75,3014,-3168,3091,-3263,3064,-3278,3075,-3301,3104,-3286,3114,-3309,3223,-3261,3199,-3216,3112,-3102,2980,-3004,2837,-2953,2767,-2945,2756,-3090,2782,-3092,2784,-3061,2906,-3096],[44,2303,-3608,2419,-3607,2418,-3297,2302,-3297],[89,2042,-3567,2265,-3576,2267,-3392,2133,-3385,2133,-3391,2080,-3390,2079,-3464,2044,-3464],[84,1763,-3110,1802,-3110,1802,-3121,1873,-3113,1873,-3088,1889,-3088,1888,-2948,1789,-2943,1789,-2949,1745,-2949,1747,-3088,1763,-3088],[49,1639,-2637,1675,-2637,1675,-2619,1702,-2619,1702,-2591,1715,-2591,1715,-2555,1705,-2555,1706,-2487,1608,-2485,1606,-2617,1639,-2617],[90,1587,-2495,1490,-2495,1489,-2662,1586,-2663],[75,1369,-2495,1367,-2627,1454,-2629,1456,-2497],[80,1185,-3158,1340,-3158,1339,-2942,1185,-2943],[55,824,-4036,871,-4036,872,-4024,911,-4022,912,-3978,976,-3978,982,-3891,898,-3890,894,-3960,895,-3889,826,-3889],[45,836,-3181,985,-3182,986,-3096,931,-3096,931,-3030,985,-3030,985,-2943,838,-2942],[80,733,-3549,718,-3549,717,-3448,631,-3448,631,-3555,644,-3555,644,-3580,718,-3580,718,-3572,733,-3572],[105,445,-2667,529,-2667,530,-2516,522,-2516,523,-2474,460,-2474,458,-2518,447,-2518],[64,313,-3891,266,-3891,266,-4036,313,-4036],[107,148,-3074,313,-3075,313,-2988,293,-2987,293,-2922,168,-2921,167,-2988,148,-2988],[96,88,-4062,255,-4063,255,-3859,85,-3858],[70,73,-2558,-9,-2558,-9,-2687,73,-2687],[141,57,-3879,-50,-3873,-50,-3881,-87,-3881,-87,-3927,-96,-3927,-98,-4131,64,-4131,65,-3927,57,-3926],[48,-227,-3327,-226,-3457,-176,-3458,-176,-3470,-154,-3470,-141,-3454,-137,-3424,-124,-3424,-124,-3397,-137,-3398,-142,-3301,-220,-3301,-220,-3328],[57,-262,-2590,-245,-2590,-245,-2672,-164,-2673,-164,-2642,-153,-2642,-152,-2594,-162,-2594,-162,-2567,-178,-2567,-178,-2542,-165,-2542,-164,-2493,-176,-2493,-176,-2458,-258,-2457],[63,-278,-3060,-279,-2935,-470,-2935,-470,-3061],[88,-411,-2677,-319,-2671,-319,-2388,-470,-2388,-470,-2671,-411,-2671],[52,291,-1533,222,-1533,220,-1741,245,-1741,245,-1756,272,-1757,273,-1741,295,-1741],[52,2183,-1532,2183,-1611,2119,-1611,2119,-1701,2424,-1703,2425,-1612,2379,-1611,2379,-1521,2424,-1521,2424,-1428,2119,-1426,2118,-1520,2157,-1520,2157,-1531],[53,2359,-1522,2358,-1609,2212,-1607,2212,-1520],[77,2129,-2026,1929,-2029,1931,-2190,2015,-2189,2015,-2176,2083,-2175,2083,-2189,2132,-2188],[62,-81,-2239,51,-2241,53,-2043,-80,-2042],[25,3199,-1502,3258,-1451,3214,-1400,3155,-1452],[102,1761,-1389,1860,-1389,1861,-1202,1762,-1202],[69,817,-1720,982,-1722,983,-1625,819,-1624],[93,699,-1707,786,-1708,786,-1670,799,-1671,801,-1611,788,-1611,789,-1578,701,-1576],[95,780,-1272,780,-1236,793,-1236,793,-1182,780,-1182,780,-1171,670,-1170,669,-1271],[57,933,-1255,933,-1232,950,-1231,951,-1171,840,-1170,838,-1253],[72,650,-2237,786,-2239,788,-2036,652,-2035],[93,627,-1278,630,-1171,574,-1171,574,-1277],[81,371,-1641,388,-1640,386,-1611,408,-1610,408,-1584,429,-1583,422,-1457,379,-1458,380,-1483,330,-1485,346,-1635,371,-1634],[104,-453,-2240,-351,-2239,-352,-2214,-237,-2213,-237,-2239,-130,-2239,-131,-2057,-454,-2059],[58,-286,-1379,-372,-1379,-372,-1411,-475,-1411,-474,-1497,-286,-1497],[69,92,-1342,146,-1342,147,-1196,92,-1196],[99,1891,-2041,1852,-2041,1852,-2029,1797,-2029,1797,-2043,1763,-2042,1762,-2179,1802,-2179,1802,-2233,1850,-2233,1850,-2181,1890,-2181],[100,103,-2214,197,-2214,197,-2179,305,-2178,305,-2214,420,-2214,419,-2045,103,-2045],[69,579,-1739,672,-1740,673,-1602,580,-1601],[64,323,-1278,421,-1276,422,-1156,340,-1155,340,-1228,324,-1228],[52,2497,-1700,2604,-1701,2606,-1437,2592,-1437,2593,-1373,2501,-1372],[51,92,-1425,91,-1509,194,-1510,196,-1421,164,-1421,164,-1409,121,-1408,121,-1422],[38,3032,-1298,3083,-1257,3048,-1215,2998,-1257],[103,490,-1239,483,-1293,541,-1294,544,-1171,464,-1170,462,-1239],[98,167,-1295,251,-1295,253,-1181,168,-1181],[54,3724,-2121,3866,-2001,3476,-1543,3334,-1662],[22,3087,-1254,3143,-1204,3107,-1165,3052,-1215],[44,2383,-2051,2383,-2162,2375,-2162,2375,-2183,2384,-2183,2384,-2207,2451,-2207,2449,-2007,2384,-2007,2384,-2031,2377,-2031,2377,-2051],[47,2079,-1579,1942,-1578,1941,-1758,2080,-1758],[79,854,-1557,963,-1556,962,-1425,873,-1425,873,-1487,854,-1487],[50,4875,-2411,4965,-2389,4942,-2299,4852,-2322],[49,4843,-2637,4932,-2612,4905,-2518,4816,-2543],[49,4887,-2412,4798,-2438,4825,-2530,4913,-2505],[46,4666,-2191,4831,-2241,4841,-2207,4676,-2157],[63,4634,-2378,4713,-2677,4830,-2646,4750,-2346],[118,2599,-2718,2599,-2697,2610,-2697,2610,-2677,2599,-2677,2599,-2653,2612,-2653,2611,-2619,2599,-2619,2599,-2501,2612,-2501,2612,-2479,2600,-2473,2612,-2473,2612,-2439,2600,-2440,2600,-2421,2481,-2421,2482,-2718],[94,342,-3196,432,-3195,432,-3142,342,-3142],[97,342,-3112,432,-3113,432,-3060,342,-3060],[122,340,-3030,433,-3030,433,-2927,339,-2927],[106,-470,-1188,-470,-1297,-423,-1297,-423,-1280,-288,-1280,-284,-1168,-323,-1168,-323,-1184,-331,-1184,-331,-1168,-367,-1168,-367,-1184,-376,-1184,-376,-1168,-413,-1168,-413,-1181,-424,-1181,-424,-1196,-434,-1196,-434,-1183],[27,-1372,-2286,-1360,-2286,-1360,-2307,-1293,-2308,-1292,-2253,-1277,-2237,-1277,-2206,-1369,-2206,-1363,-2264,-1372,-2264],[109,-2150,-1750,-2067,-1750,-2068,-1681,-2150,-1682],[114,-2152,-1650,-2069,-1649,-2070,-1581,-2153,-1580],[120,-2154,-1552,-2072,-1551,-2072,-1479,-2155,-1479],[165,-2291,-3631,-1968,-3631,-1963,-3604,-1937,-3604,-1934,-3584,-1891,-3584,-1891,-3609,-1750,-3599,-1750,-3443,-1934,-3443,-1934,-3305,-2068,-3305,-2068,-3320,-2134,-3320,-2134,-3304,-2298,-3304,-2298,-3613,-2291,-3613],[78,-2278,-1714,-2249,-1714,-2248,-1720,-2186,-1714,-2187,-1634,-2279,-1635],[118,-2283,-1487,-2284,-1581,-2184,-1581,-2184,-1487],[79,-2366,-1720,-2314,-1714,-2314,-1634,-2405,-1635,-2405,-1714],[113,-2411,-1487,-2411,-1582,-2312,-1582,-2312,-1487],[76,-2895,-2563,-2896,-2689,-2785,-2696,-2783,-2564],[107,-2781,-2510,-2778,-2415,-2895,-2412,-2895,-2458,-2888,-2458,-2895,-2507,-2839,-2507,-2838,-2518,-2819,-2518,-2819,-2511],[71,1665,-1468,1549,-1468,1548,-1596,1664,-1597],[88,989,-2080,978,-2080,978,-2042,887,-2041,887,-2028,847,-2028,846,-2204,874,-2204,874,-2263,993,-2260],[96,1556,-1342,1613,-1342,1613,-1353,1669,-1353,1669,-1367,1732,-1367,1732,-1239,1727,-1239,1727,-1227,1672,-1227,1672,-1216,1615,-1216,1615,-1202,1563,-1202,1563,-1214,1556,-1214],[41,-43,-1510,-3,-1510,-1,-1422,-29,-1422,-29,-1411,-75,-1411,-75,-1422,-104,-1422,-106,-1530,-44,-1530],[48,-169,-1411,-259,-1411,-257,-1602,-137,-1601,-137,-1513,-168,-1514],[45,2283,-2207,2351,-2208,2351,-2182,2360,-2183,2360,-2162,2351,-2162,2352,-2051,2359,-2051,2359,-2034,2351,-2034,2351,-2008,2286,-2007],[99,1705,-2034,1565,-2034,1566,-2181,1597,-2181,1593,-2252,1728,-2259,1728,-2179,1705,-2179],[59,1498,-2127,1525,-2127,1525,-2019,1371,-2018,1370,-2123,1398,-2123,1398,-2132,1497,-2133],[104,1358,-1262,1357,-1373,1367,-1374,1366,-1478,1392,-1478,1391,-1574,1369,-1599,1321,-1599,1321,-1585,1204,-1583,1200,-1724,1416,-1727,1416,-1706,1458,-1706,1486,-1685,1501,-1652,1502,-1632,1515,-1631,1516,-1557,1502,-1557,1503,-1537,1515,-1537,1517,-1440,1501,-1440,1502,-1417,1514,-1417,1515,-1332,1502,-1332,1502,-1301,1519,-1301,1520,-1203,1373,-1206,1372,-1262],[61,1183,-2122,1210,-2122,1210,-2132,1313,-2131,1312,-2122,1340,-2122,1339,-2017,1183,-2018],[54,702,-1504,794,-1502,795,-1456,790,-1446,767,-1446,766,-1399,702,-1400],[52,94,-1750,127,-1750,127,-1743,194,-1743,196,-1658,161,-1658,161,-1647,101,-1646],[44,-359,-1760,-273,-1761,-273,-1731,-169,-1732,-168,-1644,-358,-1643],[37,-401,-1775,-373,-1775,-374,-1738,-361,-1737,-362,-1646,-394,-1645,-395,-1596,-468,-1597,-467,-1759,-401,-1759],[64,-1249,-2167,-1156,-2168,-1154,-2034,-1248,-2033],[91,-1772,-1537,-1853,-1537,-1853,-1226,-1983,-1226,-1982,-1638,-1899,-1637,-1899,-1718,-1772,-1718],[90,-2851,-1554,-2748,-1558,-2748,-1467,-2851,-1467],[83,-3295,-1431,-3235,-1431,-3235,-1412,-3194,-1412,-3194,-1237,-3253,-1237,-3253,-1260,-3295,-1260],[84,-4111,-2109,-4111,-1680,-4137,-1625,-4234,-1671,-4254,-1670,-4262,-1680,-4259,-1700,-4252,-1702,-4260,-1789,-4254,-1799,-4260,-1886,-4253,-1897,-4260,-1928,-4254,-1947,-4260,-1985,-4254,-1995,-4260,-2086,-4254,-2100,-4124,-2099,-4124,-2109],[53,-4768,-1986,-4676,-1946,-4707,-1876,-4731,-1887,-4739,-1870,-4807,-1900],[68,-922,-1639,-924,-1723,-828,-1725,-827,-1640],[56,-1899,-2049,-1901,-2221,-1804,-2230,-1804,-2218,-1767,-2219,-1764,-2051],[56,-3155,-1653,-3154,-1733,-3028,-1733,-3028,-1726,-2878,-1731,-2874,-1675,-2879,-1653],[81,-3413,-1486,-3360,-1485,-3360,-1469,-3315,-1468,-3316,-1296,-3375,-1297,-3375,-1311,-3419,-1311],[62,-1164,-1622,-1199,-1622,-1202,-1731,-1193,-1731,-1194,-1741,-1147,-1742,-1146,-1724,-1114,-1724,-1118,-1592,-1164,-1591],[88,-3534,-1536,-3483,-1535,-3483,-1511,-3439,-1510,-3440,-1343,-3500,-1344,-3500,-1367,-3539,-1367],[54,-4833,-1492,-4803,-1479,-4806,-1472,-4789,-1464,-4838,-1353,-4902,-1381,-4856,-1489,-4838,-1481],[94,-1125,-1468,-1125,-1351,-1145,-1351,-1145,-1300,-1126,-1300,-1133,-1221,-1189,-1221,-1189,-1420,-1176,-1420,-1176,-1468],[68,-1379,-2160,-1293,-2162,-1291,-2035,-1312,-2035,-1312,-2024,-1341,-2022,-1341,-2036,-1378,-2036],[68,-1731,-1718,-1622,-1719,-1612,-1539,-1740,-1537,-1742,-1651,-1730,-1651],[50,-2843,-1652,-2843,-1731,-2717,-1731,-2717,-1725,-2696,-1725,-2696,-1733,-2566,-1733,-2562,-1675,-2564,-1652],[93,-3235,-1606,-3235,-1671,-3289,-1671,-3289,-1787,-3200,-1787,-3200,-1671,-3177,-1671,-3177,-1606],[90,-2719,-1555,-2569,-1557,-2568,-1468,-2611,-1466,-2611,-1478,-2625,-1478,-2625,-1467,-2718,-1466],[55,-4959,-1549,-4891,-1520,-4946,-1394,-5014,-1424],[75,-3432,-1673,-3492,-1673,-3492,-1689,-3539,-1690,-3537,-1850,-3525,-1850,-3525,-1876,-3477,-1875,-3477,-1860,-3444,-1859,-3444,-1836,-3434,-1836,-3430,-1792],[32,-4195,-1288,-4173,-1278,-4179,-1265,-3874,-1130,-3877,-1122,-3786,-1082,-3801,-1049,-3892,-1089,-3886,-1103,-3938,-1126,-3984,-1022,-4312,-1167,-4308,-1318,-4202,-1271],[53,-4646,-1199,-4575,-1168,-4629,-1047,-4700,-1078],[56,-4768,-1256,-4703,-1227,-4758,-1105,-4823,-1134],[93,-3163,-1558,-3012,-1557,-3012,-1466,-3104,-1467,-3104,-1477,-3120,-1477,-3120,-1467,-3164,-1468],[44,-3659,-1763,-3652,-1961,-3624,-1960,-3624,-1968,-3569,-1958,-3572,-1861,-3561,-1860,-3562,-1822,-3572,-1822,-3574,-1761],[53,-4908,-2038,-4809,-2001,-4844,-1910,-4942,-1946],[91,-3664,-1576,-3568,-1574,-3569,-1532,-3560,-1532,-3560,-1486,-3574,-1487,-3581,-1421,-3615,-1421,-3615,-1402,-3625,-1393,-3638,-1392,-3650,-1402,-3650,-1421,-3667,-1422],[62,-1023,-2175,-1028,-2081,-1037,-2081,-1036,-2032,-1064,-2031,-1064,-2018,-1124,-2016,-1126,-2183,-1045,-2185,-1045,-2175],[101,-1409,-1456,-1541,-1457,-1540,-1561,-1409,-1560],[65,-2648,-2171,-2564,-2173,-2562,-2036,-2612,-2036,-2612,-2020,-2645,-2020],[87,-2982,-1556,-2880,-1557,-2879,-1467,-2981,-1466],[96,-3994,-1896,-3839,-1891,-3839,-1853,-3850,-1853,-3851,-1818,-3839,-1818,-3839,-1778,-3852,-1778,-3852,-1743,-3841,-1743,-3842,-1691,-3851,-1691,-3852,-1671,-3821,-1671,-3820,-1756,-3710,-1756,-3711,-1591,-3729,-1591,-3730,-1471,-3777,-1471,-3777,-1483,-3827,-1483,-3826,-1504,-3863,-1504,-3863,-1516,-3900,-1516,-3900,-1541,-3934,-1541,-3934,-1553,-3973,-1553,-3973,-1570,-4008,-1570,-4008,-1582,-4041,-1582,-4039,-1714,-3971,-1714,-3970,-1737,-4049,-1738,-4048,-1791,-4036,-1791,-4035,-1870,-3995,-1870],[58,-4989,-1356,-4924,-1326,-4981,-1203,-5046,-1233],[65,-1021,-1735,-1020,-1625,-1104,-1623,-1106,-1724,-1098,-1724,-1099,-1751,-1065,-1751,-1065,-1735],[101,-1523,-1723,-1394,-1720,-1396,-1619,-1526,-1623],[54,-1558,-2146,-1414,-2148,-1413,-2089,-1424,-2088,-1423,-2033,-1449,-2032,-1449,-2019,-1526,-2018,-1527,-2032,-1549,-2032],[105,-1689,-1342,-1418,-1344,-1417,-1212,-1692,-1213],[94,-2289,-1237,-2286,-1384,-2199,-1383,-2200,-1361,-2155,-1361,-2154,-1393,-2075,-1392,-2072,-1247,-2097,-1248,-2097,-1214,-2145,-1215,-2145,-1200,-2252,-1202,-2269,-1223,-2269,-1237],[90,-2545,-1584,-2545,-1725,-2451,-1723,-2453,-1621,-2438,-1620,-2440,-1516,-2512,-1518,-2510,-1584],[55,-2769,-2148,-2671,-2154,-2670,-2118,-2659,-2119,-2659,-2054,-2694,-2054,-2694,-2036,-2752,-2036,-2753,-2085,-2769,-2084],[36,-4603,-1452,-4531,-1421,-4617,-1229,-4690,-1260],[53,-4770,-1379,-4734,-1393,-4721,-1425,-4694,-1435,-4690,-1444,-4649,-1461,-4637,-1454,-4694,-1353,-4683,-1351,-4696,-1320,-4707,-1324,-4716,-1303,-4767,-1324,-4757,-1349],[58,-4721,-2119,-4710,-2089,-4740,-2016,-4840,-2057,-4801,-2151],[56,-4875,-1307,-4812,-1278,-4870,-1156,-4933,-1185],[68,-987,-3129,-930,-3130,-928,-3047,-914,-3047,-913,-2978,-970,-2978,-970,-2959,-1019,-2958,-1021,-3061,-1e3,-3061,-1e3,-3088,-986,-3088],[77,-2129,-2694,-2045,-2693,-2045,-2451,-2129,-2451],[115,-2357,-3155,-2302,-3154,-2307,-3080,-2266,-3079,-2264,-3168,-2236,-3168,-2236,-3152,-2191,-3152,-2194,-2952,-2360,-2953],[98,-2528,-2518,-2628,-2516,-2629,-2565,-2618,-2565,-2620,-2691,-2531,-2693],[78,-4123,-3226,-4122,-3139,-4262,-3137,-4264,-3224],[53,-1025,-2524,-1100,-2522,-1102,-2646,-1091,-2646,-1091,-2665,-1081,-2666,-1081,-2680,-1039,-2681,-1039,-2669,-1027,-2669],[70,-3793,-2566,-3901,-2564,-3903,-2703,-3788,-2704],[62,-4662,-3618,-4550,-3619,-4549,-3290,-4661,-3290],[65,-4681,-3168,-4680,-3236,-4574,-3234,-4574,-3226,-4557,-3226,-4557,-3198,-4568,-3198,-4569,-3161],[55,-3681,-3169,-3621,-3168,-3621,-3147,-3608,-3146,-3618,-2973,-3704,-2974,-3701,-3147,-3682,-3147],[98,-3905,-3617,-3388,-3617,-3388,-3423,-3218,-3423,-3219,-3313,-3231,-3301,-3495,-3302,-3495,-3292,-3522,-3292,-3522,-3347,-3579,-3347,-3579,-3356,-3642,-3356,-3642,-3346,-3905,-3346],[96,-4817,-4121,-4561,-4121,-4557,-4034,-4580,-4035,-4574,-3907,-4803,-3908,-4797,-4035,-4822,-4035],[101,-1334,-2680,-1226,-2681,-1223,-2458,-1269,-2458,-1269,-2448,-1291,-2448,-1291,-2458,-1331,-2457],[100,-866,-2548,-990,-2547,-991,-2686,-866,-2687],[62,-1735,-2686,-1688,-2687,-1688,-2669,-1670,-2669,-1668,-2529,-1692,-2528,-1692,-2519,-1750,-2518,-1752,-2662,-1734,-2662],[59,-2708,-3183,-2669,-3183,-2669,-3168,-2649,-3168,-2652,-2988,-2734,-2993,-2732,-3175,-2709,-3174],[36,-2816,-2975,-2845,-2975,-2845,-2989,-2870,-2989,-2870,-3051,-2856,-3051,-2856,-3069,-2785,-3071,-2783,-2990,-2816,-2989],[77,-2921,-2910,-2921,-2955,-2961,-2954,-2961,-2988,-2981,-2987,-2983,-3108,-2890,-3109,-2888,-2971,-2880,-2971,-2879,-2910],[81,-4292,-2709,-4075,-2712,-4073,-2588,-4290,-2584],[77,-1187,-3896,-1186,-3951,-1201,-3951,-1201,-4001,-1188,-4001,-1187,-4024,-1043,-4023,-1043,-4e3,-1017,-3999,-1019,-3846,-1044,-3847,-1044,-3825,-1186,-3827,-1186,-3848,-1201,-3848,-1200,-3896],[100,-2383,-2539,-2384,-2687,-2294,-2681,-2293,-2553,-2329,-2553,-2329,-2540],[82,-2609,-3173,-2526,-3172,-2527,-2980,-2520,-2980,-2520,-2912,-2612,-2912],[89,-3021,-2989,-3178,-2989,-3178,-3091,-3021,-3091],[54,-3869,-2418,-3820,-2419,-3820,-2432,-3665,-2437,-3660,-2303,-3752,-2299,-3752,-2324,-3808,-2322,-3808,-2340,-3866,-2338],[85,-4882,-4085,-4875,-3911,-4975,-3908,-4979,-4082],[59,-4985,-3216,-4896,-3215,-4898,-3109,-4976,-3111,-4975,-3184,-4985,-3184],[94,-1064,-2964,-1159,-2962,-1160,-3049,-1145,-3050,-1145,-3070,-1190,-3070,-1191,-3185,-1033,-3187,-1032,-3070,-1065,-3070],[82,-1395,-2608,-1394,-2536,-1411,-2536,-1410,-2461,-1542,-2459,-1542,-2474,-1550,-2474,-1551,-2566,-1533,-2566,-1533,-2584,-1550,-2584,-1551,-2675,-1523,-2681,-1519,-2675,-1481,-2675,-1480,-2685,-1435,-2675,-1397,-2689,-1374,-2681,-1372,-2608],[76,-3636,-2412,-3526,-2413,-3523,-2323,-3635,-2320],[83,-4288,-3606,-3992,-3607,-3992,-3499,-4179,-3499,-4178,-3304,-4288,-3304],[89,-2922,-2518,-2942,-2517,-2943,-2534,-2995,-2534,-2997,-2673,-2944,-2673,-2944,-2691,-2915,-2692,-2913,-2546,-2921,-2545],[54,-3227,-2454,-3360,-2452,-3362,-2573,-3353,-2573,-3354,-2637,-3330,-2638,-3331,-2696,-3259,-2697,-3258,-2636,-3238,-2637,-3237,-2569,-3229,-2570],[51,-5003,-2436,-4904,-2395,-4944,-2298,-5043,-2339],[112,-5108,-3418,-5099,-3418,-5106,-3516,-5102,-3528,-5065,-3528,-5065,-3552,-5016,-3553,-5015,-3506,-4847,-3509,-4847,-3530,-4804,-3525,-4805,-3556,-4758,-3557,-4758,-3540,-4741,-3540,-4741,-3530,-4700,-3530,-4697,-3360,-4753,-3359,-4753,-3367,-5101,-3361],[64,-2446,-3611,-2326,-3612,-2324,-3303,-2444,-3303],[100,-1920,-2966,-2051,-2966,-2051,-2993,-2057,-2993,-2056,-3150,-2031,-3150,-2031,-3184,-1940,-3184,-1940,-3148,-1915,-3148,-1914,-2991,-1920,-2991],[67,-4164,-3379,-4019,-3379,-4019,-3304,-4164,-3303],[91,-836,-3619,-833,-3378,-883,-3377,-884,-3441,-971,-3440,-973,-3537,-985,-3537,-986,-3575,-971,-3575,-971,-3617],[62,-1122,-2528,-1197,-2528,-1198,-2680,-1139,-2681,-1139,-2648,-1123,-2648],[82,-1368,-3173,-1222,-3174,-1221,-3080,-1251,-3080,-1250,-2961,-1337,-2960,-1338,-3080,-1368,-3080],[107,-1582,-3111,-1733,-3111,-1733,-3190,-1666,-3198,-1666,-3182,-1645,-3182,-1645,-3195,-1583,-3189],[48,-1785,-3118,-1778,-2954,-1885,-2952,-1887,-3117],[79,-1976,-2687,-1903,-2679,-1901,-2537,-1909,-2537,-1909,-2491,-1971,-2491,-1971,-2531,-2004,-2530,-2004,-2662,-1976,-2663],[71,-2162,-3119,-2079,-3120,-2078,-2982,-2138,-2972,-2138,-2983,-2165,-2983],[119,-2502,-3016,-2487,-3016,-2493,-3162,-2463,-3162,-2463,-3170,-2383,-3169,-2384,-3100,-2403,-3100,-2395,-2995,-2416,-2995,-2424,-2927,-2498,-2927],[40,-2556,-3306,-2556,-3325,-2548,-3325,-2548,-3429,-2556,-3429,-2557,-3474,-2546,-3474,-2547,-3580,-2556,-3580,-2557,-3606,-2485,-3606,-2483,-3303],[39,-2583,-3323,-2582,-3305,-2655,-3303,-2660,-3604,-2583,-3606,-2582,-3579,-2594,-3579,-2592,-3476,-2584,-3476,-2583,-3435,-2591,-3435,-2589,-3330],[77,-2756,-2542,-2758,-2685,-2746,-2685,-2747,-2705,-2689,-2706,-2689,-2687,-2655,-2687,-2647,-2485,-2690,-2484,-2690,-2497,-2715,-2499,-2717,-2543],[75,-3134,-2677,-3131,-2514,-3202,-2514,-3204,-2689,-3163,-2690,-3162,-2677],[74,-3496,-2390,-3404,-2392,-3402,-2269,-3412,-2269,-3411,-2235,-3484,-2233,-3485,-2252,-3494,-2252],[61,-3639,-2696,-3543,-2697,-3542,-2613,-3531,-2613,-3531,-2572,-3542,-2572,-3541,-2537,-3637,-2536],[41,-3774,-2701,-3655,-2702,-3655,-2483,-3773,-2482],[87,-4148,-2960,-4144,-3106,-4049,-3104,-4052,-2959],[50,-4849,-2371,-4762,-2330,-4809,-2236,-4897,-2284,-4863,-2367],[56,-1522,-3078,-1421,-3080,-1421,-3055,-1409,-3055,-1407,-2960,-1436,-2960,-1436,-2952,-1517,-2950,-1517,-2962,-1541,-2961,-1542,-3059,-1521,-3060]];function S1(i){return Math.max(0,-i-110)*.112}function T1(i,e,t,n){if(["Eastlake | Waterfront and hillside","Eastlake | Back gardens and canopy"].includes(i))for(let s=t*3;s<(t+n)*3;s+=3)e[s+1]-=S1(e[s+2])}function A1(i){let e=[],t=[],n=[];function s(c,h,u,f,d,m){e.push(c.x,h,c.y),t.push(u,f,d,m)}function r(c,h,u,f,d,m){let v=e.length/3,g=Math.max(1,Math.round(c.distanceTo(h)/2.76)),p=(f-u)/2.93;s(c,u,0,p,d,m),s(h,u,g,p,d,m),s(h,f,g,0,d,m),s(c,f,0,0,d,m),n.push(v,v+1,v+2,v,v+2,v+3)}for(let[c,...h]of w1){let u=[];for(let _=0;_<h.length;_+=2)u.push(new he(h[_]/10,h[_+1]/10));let f=new pa().setFromPoints(u),{x:d,y:m}=u[0],v=Math.abs(Math.sin(d*177+m*67)*132.8)%1,g=_=>.835+.201*(-_.y-96.012)-S1(_.y),p=g(f.max),w=g(f.min),x=c*.1,y=(p+w)*.5+x,S=f.getSize(new he),M=Math.max(S.x,S.y)<22&&v<.63&&x<12,E=M?Math.min(2.6,x*.23,S.x*.25):0,A=y-E;for(let _=0;_<u.length;_++)r(u[_],u[(_+1)%u.length],p-1.4,A,v,0);let b=f.getCenter(new he);if(M)for(let _=0;_<u.length;_++){let T=u[_],R=u[(_+1)%u.length],D=e.length/3;s(T,A,0,0,v,1),s(R,A,0,0,v,1),s(b,y,0,0,v,1),n.push(D,D+1,D+2)}else{let _=e.length/3;for(let T of u)s(T,A,0,0,v,1);for(let T of hi.triangulateShape(u,[]))n.push(...T.map(R=>R+_))}}let o=new ht;o.setAttribute("position",new et(e,3)),o.setAttribute("detail",new et(t,4)),o.setIndex(n);let a=new Ne({uniforms:{sun:i.sun,isNight:i.isNight},side:Gt,vertexShader:`
      varying vec3 world;
      attribute vec4 detail;
      varying vec4 bay;
      void main(){
        bay=detail;
        world=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 bay;
      varying vec3 world;
      uniform vec3 sun;
      uniform float isNight;
      void main(){
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
        float seed=bay.z;
        vec2 st=fract(bay.xy);
        float blind=fract(sin(dot(floor(bay.xy),vec2(23.42,73.6))+seed*19.)*408.2);
        vec3 paint=mix(vec3(.61,.53,.39),vec3(.94,.92,.87),seed);
        if(seed<.19)paint=vec3(.59,.33,.215);
        if(seed>.82)paint=vec3(.4,.51,.55);
        float light=.49+.52*max(0.,dot(n,sun));
        vec3 color=light*paint;
        vec3 lit=vec3(0.);
        if(bay.w>.5)color=light*mix(vec3(.17,.18,.2),vec3(.47,.42,.39),seed);
        else if(st.x>.18&&st.x<.82&&st.y>.24&&st.y<.79){
          color=mix(vec3(.09,.14,.16),vec3(.33,.44,.51),blind);
          if(st.x<.22||st.x>.78||st.y>.74||abs(st.x-.5)<.02)color=paint*light;
          else if(blind>.68)lit=vec3(.92,.68,.39)*(.31+.65*seed);
        }else if(st.y<.09)color*=.61;
        color=mix(color,color*vec3(.10,.12,.18)+lit,isNight);
        float haze=smoothstep(45.,450.,length(cameraPosition-world));
        gl_FragColor=vec4(mix(color,vec3(.65,.74,.81)*(1.-.89*isNight),.073+.34*haze),1.);
      }`}),l=new Ge(o,a);return l.name="Eastlake | Mapped hillside",l.userData.group=19,l}var E1=`
varying vec3 normalW,span;
flat varying vec4 detail;
varying vec2 st;

// Anti-aliased periodic lines. Fade into their average coverage at distance.
float stripe(float p,float width){
    float px=max(.001,fwidth(p));
    float d=abs(fract(p+.5)-.5);
    return mix(1.-smoothstep(width-.53*px,width+.53*px,d),2.*width,smoothstep(.32,.93,px));
}
float nearEdge(vec2 uv){
    vec2 a=min(uv,1.-uv);
    return min(a.x,a.y);
}
float shape(vec2 p,vec2 r,float blur){
    vec2 q=abs(p)-r;
    return 1.-smoothstep(-blur,blur,max(q.x,q.y));
}
vec3 glass(vec3 n,vec3 eye,float sunlit,bool rail){
    vec2 id=detail.zw;
    float a=id.x,b=id.y,k=hash(id*93.),f=hash(id*57.);
    float face=max(.02,dot(n,eye));
    float glancing=pow(1.-face,3.);
    vec3 bounce=reflect(-eye,n);
    // Small differences in tilt and bow break up the image of the bank.
    vec3 tangent=vec3(n.z,0.,-n.x);
    vec2 bow=(id-.5)*.043+(st-.5)*vec2(.009,-.014);
    vec3 sky=environment(normalize(bounce+tangent*bow.x+vec3(0.,bow.y,0.)),wp.y-lakeY);
    sky=mix(sky,vec3(.43,.53,.59)*(1.-.90*isNight),.155);
    if(rail||abs(n.y)>.5)return sky*vec3(.69,.83,.86)+vec3(.04,.064,.078)*(1.-.88*isNight);

    // Project the view through the frame into a shallow room. Curtains
    // are just inside the glass, with walls and furniture further back.
    vec2 metres=vec2(max(span.x,span.z),span.y);
    vec2 slope=-vec2(dot(eye,tangent),eye.y)/face/metres;
    vec2 ray=sign(slope)*.5+.5;
    vec2 limits=abs(ray-st)/max(vec2(.0001),abs(slope));
    float depth=min(2.7,min(limits.x,limits.y));
    vec2 hit=st+slope*depth;
    vec2 lamp=vec2(.28+.44*b,.738+.131*f);
    float penthouse=step(16.49,wp.y)*step(1.8,metres.x);
    vec2 delta=(st+mix(.83,.31,penthouse)*slope-lamp)*metres;
    float lit=step(.464,k);
    float chandelier=max(step(.72,f),step(16.3,wp.y))*step(.15,a);
    float bright=mix(.034+.045*b,.53+.39*a,lit);
    vec3 warm=mix(vec3(1.,.635,.336),vec3(1.,.889,.699),b);
    float lampGlow=exp(-1.35*length(delta));
    float surface=depth>2.69?.69:(limits.x<limits.y?.44+.24*ray.x:.41+.52*hit.y);
    vec3 room=mix(vec3(.168,.166,.146)*(.52+f),warm*bright*(.48+.86*lampGlow),isNight)*surface;
    float sofa=shape(st+.89*slope-vec2(.58,.045),vec2(.32,.19),.022)*step(.26,b);
    float shelf=shape(st+1.12*slope-vec2(.14,.16),vec2(.13,.52),.018)*step(.58,a);
    room*=1.-.69*max(sofa,shelf);

    vec2 uv=st+.069*slope;
    float left=step(.15,k)*(.032+.239*k);
    float right=step(.35,f)*(.084+.245*f);
    float fold=uv.x*metres.x*5.8+.18*sin(uv.y*4.+a*8.);
    float curtain=1.-smoothstep(-.012,.012,min(uv.x-left,1.-right-uv.x)+.018*sin(uv.y*4.+a*8.));
    float linen=.78+.16*cos(6.283*fold)+.08*sin(2.31*fold);
    vec3 cloth=mix(vec3(.82,.756,.645),vec3(.594,.675,.696),k);
    room=mix(room,linen*mix(cloth*(.46+.25*b),warm*bright*.68,isNight),curtain*.91);
    float bulb=1.-smoothstep(.026,.094,length(delta));
    float cord=shape(delta-vec2(0.,.31),vec2(.006,.252),.014);
    room*=1.-.48*cord*chandelier;
    room+=chandelier*(1.-curtain)*mix(.76*step(.53,k),lit,isNight)*warm*(bulb*1.74+.22*exp(-8.*length(delta)));

    // Some occupants leave the shades up, others draw them part way.
    float shadeHeight=a<.39?1.04:(a>.746?-.05:1.-(a-.39)*2.16);
    float cover=smoothstep(-.012,.01,uv.y-shadeHeight)*(1.-penthouse);
    vec3 shades=mix(vec3(.512,.632,.55),vec3(.886,.802,.68),b)*(.66+.34*f);
    shades=mix(shades,warm*(.055+.69*bright),isNight);
    shades*=.966-.22*stripe(uv.y*metres.y*17.,.085)-.27*exp(-104.*abs(uv.y-shadeHeight));
    room=mix(room,shades,cover*.91);
    float reflectivity=.223+.312*b+.327*glancing;
    reflectivity*=1.-.34*cover;
    vec3 c=mix(room*mix(.534+.466*sunlit,1.,isNight),sky*vec3(.82,.943,1.),min(.84,reflectivity*(1.-.58*lit*isNight)));
    c+=warm*penthouse*(bulb+.46*exp(-6.4*length(delta)));
    c+=vec3(.018,.029,.034)*(1.-isNight);
    return c*(.68+.32*smoothstep(.0,.069,nearEdge(st)));
}
void main(){
    if(wp.y<lakeY)discard;
    int kind=int(detail.x+.5);
    vec3 n=normalize(normalW),eye=normalize(cameraPosition-wp);
    float face=sat(dot(eye,n)),up=max(0.,n.y);
    float visible=sunlightAt(wp+n*.021,n);
    float direct=visible*sqrt(max(0.,dot(n,sun)));
    vec2 p=abs(n.y)>.65?wp.xz:vec2(abs(n.x)>.68?wp.z:wp.x,wp.y);
    float noise=skyGrain(p*1.93)-.5;
    float fleck=hash(floor(p*79.))-.5;
    float weather=skyGrain(p*vec2(15.2,.66))-.5;
    float ao=1.,alpha=1.,spec=0.;
    vec3 albedo=vec3(.83,.81,.75);
    if(kind==0){
        float course=(p.y-4.785)*6.;
        albedo=vec3(.934,.896,.794);
        float cap=(wp.z> -35.84&&wp.z< -29.53&&abs(wp.x+86.8225)>16.13&&abs(wp.x+86.8225)<21.46)?19.135:16.265;
        float stain=exp(-abs(p.y-4.88)*3.8)+exp(-abs(p.y-cap)*4.);
        albedo*=1.+.027*noise+.022*fleck+.042*weather-(.092+.075*weather)*stain;
        albedo*=1.-.071*stripe(course,.043)+.024*stripe(course-.165,.048);
        albedo*=1.-.061*stripe(p.x*.281+.5*floor(course/7.),.003);
        ao*=.76+.24*smoothstep(0.,.58,abs(cap-p.y));
        // Recesses behind the balcony slabs and at the two inner courts.
        if(n.z>.9&&wp.z>-30.32&&wp.z<-30.2){
            float x=abs(wp.x+86.8225);
            float deck=min(abs(x-5.25),abs(x-12.319));
            ao*=1.-.31*(1.-smoothstep(2.4,3.89,deck))*smoothstep(.0,.94,fract((p.y-4.71)/2.87));
            ao*=1.-.27*exp(-3.*abs(x-16.17));
        }
        if(wp.z< -52.14&&wp.z> -69.8)
            ao*=1.-.22*exp(-.63*min(abs(wp.x+95.),abs(wp.x+78.41)))*abs(n.z);
    }else if(kind==2){
        albedo=vec3(.174,.193,.2);
        spec=.12;
    }else if(kind==3){
        albedo=vec3(.875,.868,.823)*(1.+.034*weather+.041*fleck);
        spec=.044;
    }else if(kind==4){
        albedo=vec3(.456,.533,.604)*(1.+.082*weather+.041*noise+.055*fleck);
        if(max(span.x,span.z)>3.)albedo*=1.-.29*stripe(p.x/1.38,.008)+.08*stripe(p.x/1.38-.018,.006);
        spec=.166;
    }else if(kind==5){
        albedo=vec3(.526,.523,.505)*(.959+.162*noise+.153*skyGrain(.37*p)+.267*fleck);
        albedo*=1.-.153*stripe(p.x*.415,.009)-.112*stripe(p.y*.21,.005);
        ao*=.64+.36*smoothstep(0.,.054,nearEdge(st));
    }else if(kind==6){
        albedo=vec3(.763,.739,.682)*(1.+.084*noise+.124*weather+.147*fleck);
        ao*=.74+.26*smoothstep(0.,.61,min(abs(wp.y-4.772),abs(wp.y-2.22)));
    }else if(kind==7||kind==15){
        float slat=stripe(p.y*(kind==7?7.5:8.3),.144);
        float grid=max(slat,.78*stripe(p.x*4.6,.057));
        albedo=kind==7?mix(vec3(.081,.115,.128),vec3(.53,.525,.491),grid)
                      :mix(vec3(.51,.474,.412),vec3(.892,.847,.736),.43+.57*slat);
        albedo*=.86+.082*noise+.15*weather+.066*fleck;
        ao*=.69+.31*smoothstep(0.,.22,nearEdge(st));
    }else if(kind==8||kind==14){
        albedo=vec3(.484,.375,.279)*(.96+.256*noise+.152*fleck+.29*skyGrain(p*vec2(1.,36.)));
    }else if(kind==9){
        float leaf=hash(floor((wp.xy+wp.z*vec2(.55,-.74))*42.));
        if(leaf<.112)discard;
        albedo=mix(vec3(.064,.135,.084),vec3(.358,.417,.159),leaf)*(.78+.63*up);
    }else if(kind==10){
        albedo=vec3(.61,.29,.181);
    }else if(kind==11){
        albedo=vec3(.851,.793,.658);
    }else if(kind==12){
        albedo=vec3(.131,.149,.152);
        spec=.06;
    }else if(kind==17){
        albedo=vec3(.62,.209,.144);
    }else if(kind==18){
        albedo=vec3(.37,.243,.161);
    }else if(kind==19){
        float fade=smoothstep(.0,.48,st.y+.089*noise);
        albedo=vec3(.817,.771,.677)*(.82+.18*fade+.048*noise+.065*weather+.044*fleck);
        ao*=.72+.28*smoothstep(.0,.069,nearEdge(st));
    }else if(kind==20){
        albedo=vec3(.95,.254,.11);
    }
    if(wp.y<4.79){
        ao*=.86+.14*smoothstep(0.,.58,4.79-wp.y);
        ao*=.57+.43*smoothstep(1.49,2.5,wp.y);
    }
    vec3 ambient=vec3(.584,.633,.718)*(.96+.23*n.y);
    vec3 day=ambient+vec3(.556,.521,.455)*direct;
    vec3 night=vec3(.145,.176,.25)*(.92+.3*n.y)+vec3(.082,.041,.011)*exp(-.72*abs(wp.y-3.));
    vec2 wharf=vec2(wp.x+63.574,mod(wp.z+30.308+7.02,14.04)-7.02);
    night+=vec3(.473,.276,.118)*exp(-.58*dot(wharf,wharf)-1.36*abs(wp.y-2.58));
    if(wp.z>-30.34&&wp.y>4.79&&wp.y<16.265){
        float x=wp.x+86.8225+2.989;
        float u=min(abs(abs(x)-5.25),abs(abs(x)-12.319));
        float v=mod(wp.y-4.785,2.87)-1.751;
        night+=vec3(.791,.49,.225)*exp(-2.68*length(vec3(u,v,wp.z+30.174)));
    }
    vec3 c=albedo*ao*mix(day,night,isNight);
    c+=spec*(.42*pow(1.-face,3.)+.83*pow(sat(dot(reflect(-eye,n),sun)),42.)*visible)*(1.-.87*isNight);
    if(kind==1||kind==16){
        c=glass(n,eye,visible,kind==16);
        if(kind==16)alpha=.188+.4*pow(1.-face,3.)+.124*(1.-smoothstep(0.,.048,nearEdge(st)));
    }
    if(kind==13)c=mix(vec3(.827,.819,.73),vec3(1.25,.898,.521),isNight);
    c*=detail.y;
    vec3 air=mix(vec3(.62,.723,.808),vec3(.048,.074,.147),isNight);
    c=mix(c,air,clamp(.00146*distance(cameraPosition,wp),.02,.22));
    gl_FragColor=vec4(c,alpha);
}
`;var Rd=0,C1=1,gn=2,ei=3,An=4,R1=5,Na=6,Ur=7,P1=8,W_=9,I1=10,za=11,_i=12,D1=13,Mh=14,Ba=15,Pd=16,L1=17,X_=18,wh=19,q_=20,ln=4.785,Ms=2.87,Oa=ln+4*Ms,Sh={x0:-108.252,x1:-65.393,z0:-52.15,z1:-30.258},Id={x0:-95,x1:-78.41,z0:-69.78,z1:-52.15},Y_={x0:-104.45,x1:-69.31,z0:-79.8,z1:-69.78};function U1(i){let e=223516,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=[],s=[],r=[],o=[];function a(x,y,S,M,E,A,b,_,T,R){let D=new Ve;D.compose(new P(y,S,M),R||new Je,new P(E,A,b)),x.push([D,_,T,t(),t()])}function l(x,y,S,M,E,A,b,_=1){a(b===Pd?o:n,x,y,S,M,E,A,b,_)}function c(x,y,S,M,E=1){let A=y.clone().sub(x),b=A.length(),_=x.clone().lerp(y,.5),T=new Je().setFromUnitVectors(new P(0,1,0),A.normalize());a(s,_.x,_.y,_.z,S,b,S,M,E,T)}function h(x,y,S=0,M=1){let E=(L,F,N)=>S?new P(x+N*S,F,y-L):new P(x+L,F,y+N*M),A=(L,F,N,G,Z,H,O,q)=>{S?l(x+N*S,F,y-L,H,Z,G,O,q):l(x+L,F,y+N*M,G,Z,H,O,q)},b=(L,F,N,G=_i,Z=1)=>c(E(...L),E(...F),N,G,Z);function _(L,F,N,G,Z,H,O=!1,q=1){A(L,F,N+.002,G+.102,Z+.111,.024,gn,.59),A(L,F,N+.049,G,Z,.025,C1,q);for(let ue of[-1,1])A(L+ue*(G/2+.016),F,N+.072,.049,Z+.063,.109,gn),A(L,F+ue*(Z/2+.013),N+.079,G+.088,.04,.111,gn);A(L,F-Z/2-.071,N+.068,G+.17,.054,.167,ei,.93),A(L,F+Z/2+.071,N+.058,G+.13,.025,.132,An,.88);for(let ue=1;ue<H;ue++)A(L+(ue/H-.5)*G,F,N+.074,.04,Z,.062,gn);O&&A(L,F-.297*Z,N+.076,G,.046,.065,gn,.92)}function T(L,F,N,G,Z){let H=E(L,F+.135,N),O=.62+.56*t();a(s,H.x,F+.156,H.z,Z,.31,Z,t()<.47?I1:Na,O),a(s,H.x,F+.291,H.z,Z+.024,.052,Z+.024,I1,O),G>.78&&b([L,F+.3,N],[L,F+G*.94,N],.032,Mh);let q=.78+.22*Math.sin(L*11.8+F);for(let ue=0;ue<12;ue++){let Me=ue*2.4,K=(.17+t()*.96)*Z,le=.092+Z*(.27+t()*.56);a(r,H.x+Math.sin(Me)*K*1.26,F+.28+G*(.19+.83*t())*q,H.z+Math.cos(Me)*K,le,le*(.69+.91*t()),le,W_,.56+t()*.95)}}function R(L,F,N,G){A(L,F+.37,N,.61,.11,.56,G),A(L,F+.63,N-.25,.59,.47,.092,G,.94);for(let Z of[-1,1]){A(L+.272*Z,F+.54,N,.053,.047,.55,_i);for(let H of[-1,1])A(L+.27*Z,F+.285,N+.21*H,.036,.55,.037,_i)}}function D(L,F,N,G){let Z=N*.5;A(L,F+.022,.846,N,.146,1.87,Na),A(L,F+.046,1.782,N+.024,.179,.083,ei),A(L,F-.072,1.701,N-.012,.069,.128,gn);for(let q of[-Z,Z])A(L+q,F+.046,.85,.087,.17,1.86,ei),A(L+q,F+1.146,.899,.053,.059,1.78,gn),A(L+q,F+.242,.899,.043,.048,1.78,gn),A(L+q,F+.687,.918,.014,.86,1.68,Pd),A(L+q,F+.617,.06,.057,1.08,.064,gn);for(let q of[1.146,.242])A(L,F+q,1.776,N+.042,.054,.065,gn);let H=Math.ceil(N/1.47);for(let q=0;q<=H;q++)A(L+(q/H-.5)*N,F+.618,1.772,.047,1.064,.048,gn),q<H&&A(L+((q+.5)/H-.5)*N,F+.691,1.772,N/H-.067,.858,.016,Pd);let O=G%2?1:-1;if(G%5!==1&&T(L+O*(Z-.54),F+.107,1.23,.29+.83*t(),.19+.103*t()),G%4===2&&T(L+O*(Z-1.25),F+.107,1.28,.22,.17),G%4!==0){let q=[za,L1,_i,za,P1][G%5],ue=L-O*(.33+.21*Math.sin(G*5.73));R(ue-.82,F+.11,.84,q),G%3&&R(ue+.82,F+.11,.84,q),b([ue,F+.09,1.05],[ue,F+.72,1.05],.041);let Me=E(ue,F+.77,1.05);a(s,Me.x,Me.y,Me.z,.394,.067,.394,P1,1)}if(G%3===0){let q=L-O*(Z-.78);A(q,F+.82,.96,.85,.39,.54,_i),A(q,F+.62,.96,1.11,.06,.58,An);for(let ue of[-.3,.3])A(q+ue,F+.37,.96,.067,.57,.47,gn)}if(G===2||G===13){let q=G===2?-.61:1.34;A(L+q,F+.904,1.819,.86,.52,.048,G===2?L1:za,.85),A(L+q,F+1.035,1.85,.86,.063,.023,G===2?za:_i)}}function k(L,F,N,G=0){A(L,3.507,G+.013,F+.11,1.935,.047,_i),A(L,3.507,G+.044,F,1.822,.035,N,.82+t()*.21);for(let H of[-1,1])A(L+H*(F*.5+.065),3.507,G+.093,.105,2.056,.2,ei,.84),A(L,3.507+H*.958,G+.093,F+.234,.096,.191,ei,.92);if(N===wh)A(L,3.507,G+.091,.027,1.822,.065,ei,.87),A(L-.097,3.507-.103,G+.136,.044,.22,.062,An),A(L+.097,3.507-.103,G+.136,.044,.22,.062,An);else if(N===Ur)for(let H of[-.25,0,.25])A(L+H*F,3.507,G+.116,.041,1.82,.074,ei,.81);else for(let H of[-.525,0,.52])A(L,3.507+H,G+.105,F,.064,.113,ei,.81)}function z(L,F,N,G,Z){for(let O of[-1,1]){let q=L+.316*O;b([q,N,F+.36],[q,G+.892,F+.36],.035,An),b([q,G+.892,F+.36],[q,G+.892,F-.13],.035,An),b([q,G+.892,F-.13],[q,G,F-.13],.035,An);for(let ue=N+.2;ue<G;ue+=1.56)b([q,ue,F],[q,ue,F+.36],.024,An)}for(let O=N+.13;O<G;O+=.306)b([L-.31,O,F+.36],[L+.31,O,F+.36],.021,An);if(!Z)return;let H=(O,q)=>[L+.44*Math.cos(O*Math.PI/8),q,F+.31+.78*Math.sin(O*Math.PI/8)];for(let O=0;O<=8;O++)if(O%2===0&&b(H(O,N+2.21),H(O,G+.526),.017,gn),O<8)for(let q=N+2.21;q<G+.63;q+=1.28)b(H(O,q),H(O+1,q),.023,An)}return{window:_,put:A,bar:b,service:k,balcony:D,ladder:z,planter:T}}function u(x,y,S,M,E,A,b=0){let _=E+A;function T(R,D,k,z,L,F){l(x,R,y-b/2,D,k,z-b,L,F),b&&l(x,R,y+(z-b)/2-.01,S-10.5,k,b+.02,L,F)}T(E+.061,S+.264,.117,M+.26,_i),T(E+A*.5+.013,S+.23,A-.077,M+.226,An),T(_+.021,S+.322,.086,M+.323,ei,.91),T(_+.074,S-.145,.028,M-.146,R1);for(let R of[-1,1])l(x,_+.14,y+R*(M*.5+.036),b&&R>0?S-10.5:S+.26,.18,.194,An),l(x+R*(S*.5+.036),_+.14,y-b/2,.194,.18,M+.23-b,An);return _+.12}function f({x0:x,x1:y,z0:S,z1:M},E){let A=(x+y)/2,b=(S+M)/2,_=y-x,T=M-S,R=2.196;l(A,(ln+R)/2,b,_-.7,ln-R,T-.7,Na),l(A,(Oa+ln)/2,b,_,Oa-ln,T,Rd),l(A,ln+.008,b,_+.286,.213,T+.275,ei),l(A,ln-.121,b,_+.16,.096,T+.16,gn,.75);let D=u(A,b,_,T,Oa,E?.602:.475,E?5.68:0),k=h(A,M),z=h(A,S,0,-1),L=5.26;for(let N of[-1,1]){let G=h(N>0?y:x,M,N),Z=N*(_-L)/2;if(E){let H=A+Z,O=M-2.52,q=Oa+Ms;l(H,(q+ln)/2,O,L,q-ln,6.14,Rd),l(H,ln+.016,O,L+.22,.197,6.35,ei),u(H,O,L,6.14,q,.855);let ue=h(H-N*L/2,M,-N);for(let Me=0;Me<5;Me++){let K=ln+Ms*(Me+.536);if(k.window(Z,K,.552,L-.364,2.14,5,Me!==3),G.window(1.05,K,0,2.707,2.105,2,Me!==3),G.window(4.346,K+.06,0,1.633,Me===4?1.925:1.01,2,Me===4),Me===4){ue.window(2.922,K,0,2.08,1.81,2);continue}G.window(6.87,K+.06,0,1.622,1.01,2);for(let le=0;le<4;le++)G.window(9.921+le*3.384,K,0,2.24,1.764,2,!0)}k.ladder(N*15.74,0,2.294,D,!0);for(let[Me,K]of[[2.108,wh],[5.61,Ba],[9.11,wh],[12.61,Ur],[16.11,Ur],[19.61,Ba]])G.service(Me,3.067,K,-.347);G.bar([.03,2.312,-.109],[.03,ln,-.109],.067,X_)}else{let H=Math.floor(T/3.32);for(let O=0;O<H;O++){let q=(O+.5)*T/H,ue=T>12&&O===2&&N>0;for(let Me=0;Me<4;Me++)G.window(q,ln+Ms*Me+(ue?1.34:1.55),0,ue?2.92:2.16,ue?2.28:1.76,2,!ue);G.service(q,T/H-.58,O%2?Ba:Ur,-.347)}}if(T<12)for(let H=0;H<2;H++){let O=N*(_/2-2.38-H*4.43);for(let q=0;q<4;q++)k.window(O,ln+Ms*(q+.54),0,2.68,1.885,2,!0);k.service(O,3.74,Ur,-.347)}if(E||T<12){let H=E?3:4;for(let O=0;O<H;O++){let q=N*(_/2-2.275-O*4.295);for(let ue=0;ue<4;ue++)z.window(q,ln+Ms*(ue+.54),0,2.88,1.778,3,!0);z.service(q,3.29,Ur,-.347)}}for(let H of[E?2.979:.274,T-.27]){G.bar([H,ln,.091],[H,Oa,.091],.066,ei,.82);for(let O=0;O<4;O++)G.put(H,ln+.48+Ms*O,.102,.164,.047,.153,gn)}}if(E){for(let N=0;N<4;N++){let G=ln+N*Ms;for(let Z of[-1,1]){for(let H=0;H<2;H++){let O=Z*(5.25+H*7.069);k.window(O,G+1.39,0,5.61,2.304,4,!1,.77),k.balcony(O,G,5.984,4*N+2*H+(Z>0?1:0)),k.put(O-2.989,G+1.751,.104,.116,.268,.114,D1)}k.window(Z*1.034,G+1.61,0,1.225,1.023,2),k.window(Z*8.782,G+1.61,0,.905,.995,1)}}for(let N=-5;N<=5;N++)k.service(N*3.779,3.33,Math.abs(N)<3?Ur:Math.abs(N)===4?wh:Ba,-.35);for(let N of[-20.409,-13.08,-5.87,5.53,13.43,20.648])k.put(N,3.5,-.2,.289,2.52,.392,Na)}let F=E?[[-9.18,6.09,5.44,5.65],[8.92,5.96,6.4,5.17],[-1.1,-1.22,4.8,4.68]]:[[1.85,0,3.88,3.73]];for(let[N,G,Z,H]of F)l(A+N,D+.625,b+G,Z,1.255,H,Rd,.94),l(A+N,D+1.305,b+G,Z+.26,.158,H+.26,An),l(A+N,D+1.39,b+G,Z-.064,.055,H-.064,R1,.87),l(A+N,D+.58,b+G+H*.5,Z*.72,.774,.082,Ba,.64);for(let N=0;N<Math.floor(_/5.7);N++)for(let G=0;G<Math.floor(T/6.15);G++){let Z=(N+.5)*_/Math.floor(_/5.7)-_/2,H=(G+.5)*T/Math.floor(T/6.15)-T/2;E&&Math.abs(Z)>15.8&&H>4||F.some(([O,q,ue,Me])=>Math.abs(Z-O)<ue*.5+1.12&&Math.abs(H-q)<Me*.5+1.12)||(l(A+Z,D+.014,b+H,1.58,.095,1.472,_i),l(A+Z,D+.146,b+H,1.255,.233,1.23,ei),l(A+Z,D+.275,b+H,1.12,.063,1.09,gn),l(A+Z,D+.335,b+H,.97,.058,.92,C1,.87),t()<.58&&c(new P(A+Z-1.28,D,b+H),new P(A+Z-1.28,D+.408,b+H),.107,An))}}f(Sh,!0),f(Id,!1),f(Y_,!1);let d=h(Id.x1,Id.z1,1);for(let x=0;x<4;x++)d.balcony(8.815,ln+Ms*x,4.28,18+x);let m=h(Sh.x1,Sh.z1,1);for(let x=0;x<10;x++){let y=x*4.68+.05;m.put(y,1.711,1.068,4.686,.238,.295,Mh,.75),m.put(y,1.51,.7,.42,.34,2.28,Mh,.69),x%3===0&&(m.put(y,2.355,1.819,.162,.34,.179,_i),m.put(y,2.583,1.819,.164,.135,.188,D1),m.put(y,2.666,1.819,.208,.053,.227,_i)),x%2===0&&(m.put(y,2.532,1.243,.478,.688,.433,Na),m.put(y,2.892,1.243,.532,.064,.487,An),m.put(y,2.66,1.471,.192,.127,.022,gn))}m.ladder(5.16,2.258,-.77,2.32,!1),m.ladder(31.08,2.258,-.77,2.32,!1);for(let x of[1.94,7.51,25.16,29.04,33.5,38.95])m.planter(x,2.197,1.06,.39+t()*1.06,.31);for(let x of[-106.31,-99.8,-94.35,-87.26,-79.81,-71.53,-66.43])l(x,1.659,-29.09,.369,.25,1.77,Mh);function v(x,y,S){let M=E=>[y+.288*Math.cos(E*Math.PI/12),2.867+.288*Math.sin(E*Math.PI/12),S];for(let E=0;E<24;E++)x.bar(M(E-.56),M(E+.56),.068,E%6===0?za:q_);x.put(y,2.752,S-.093,.044,1.1,.047,_i)}v(m,12.48,2.117),v(h(-86.82,Sh.z1),8.67,2.271);let g={...i,sunDepth:i.harborDepth,sunVP:i.harborVP},p=`
    attribute vec4 panel;
    varying vec3 wp,normalW,span;
    flat varying vec4 detail;
    varying vec2 st;
    void main(){
      wp=(instanceMatrix*vec4(position,1.)).xyz;
      mat3 a=mat3(instanceMatrix);
      span=vec3(length(a[0]),length(a[1]),length(a[2]));
      normalW=normalize(a*(normal/(span*span)));
      detail=panel;
      st=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`;function w(x,y,S,M=!1){let E=new Float32Array(x.length*4);y.setAttribute("panel",new zs(E,4));let A=new Ne({uniforms:g,vertexShader:p,fragmentShader:gi+E1,transparent:M,depthWrite:!M}),b=new dr(y,A,x.length);return x.forEach(([_,T,R,D,k],z)=>{b.setMatrixAt(z,_),E.set([T,R,D,k],z*4)}),b.name="North shore | Union Harbor "+S,b.userData.group=21,b}return[w(n,new Zn,"buildings"),w(s,new na(1,1,1,9),"metalwork and pots"),w(r,new gr(1,0),"plantings"),w(o,new Zn,"balcony glass",!0)]}function k1(i,e){return i==="Family | Indoor tree"&&![11,13,71].includes(e)||i==="Dock | Planters"&&![11,38].includes(e)}var Z_=`
  attribute vec3 pigment;
  attribute float type;
  varying vec3 wp,normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    wp=position;normalAtPoint=normal;color=pigment;leafUV=uv;kind=type;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,j_=gi+`
  varying vec3 normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    vec3 v=normalize(cameraPosition-wp);
    vec3 n=normalize(normalAtPoint);
    if(dot(n,v)<0.)n=-n;
    vec3 pigment=color;
    float brightness=.45+.55*smoothstep(.38,.86,wp.y);
    vec3 light=sun;
    if(wp.x<0.){
      brightness=.38+.55*smoothstep(.78,1.36,wp.y);
      light=normalize(vec3(.24,.44,1.));
    }
    vec3 scatter=vec3(.41,.51,.26);
    if(kind>.5){
      float x=abs(leafUV.x),y=leafUV.y;
      float detail=1.-smoothstep(.12,.89,fwidth(x));
      float spine=exp(-x*30.)*(1.-y);
      float vein=pow(.5+.5*cos((y-.18*x)*55.),13.)*(1.-x);
      float speckle=skyGrain(leafUV*vec2(8.,28.));
      pigment*=.78+.31*speckle+.19*y;
      if(kind<1.5){
        pigment*=1.+detail*(.68*spine+.26*vein);
        pigment=mix(pigment,pigment*vec3(1.4,1.26,.66),smoothstep(.75,1.,x));
      }else{
        pigment*=.49+.67*smoothstep(.0,.95,y);
        scatter=vec3(.67,.39,.34);
      }
    }
    float facing=dot(n,light),through=pow(max(0.,-dot(light,v)),3.);
    vec3 energy=vec3(.34,.4,.48)*(.67+.36*n.y)+vec3(1.43,1.27,.93)*max(0.,facing);
    energy+=scatter*max(0.,-facing)*(.9+1.6*through)*step(.5,kind);
    float shine=pow(max(0.,dot(n,normalize(light+v))),19.);
    vec3 c=pigment*energy*brightness+vec3(.84,.9,.99)*(.106*shine+.034*pow(1.-abs(dot(n,v)),3.))*brightness;
    c*=mix(vec3(1.),vec3(.27,.156,.077),isNight);
    gl_FragColor=vec4(secondary>2.5?.5*sqrt(c):grade(c),1.);
  }`;function F1(i){let e=new Ne({vertexShader:Z_,fragmentShader:j_,uniforms:i,side:Gt}),t=1718,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=(y,S,M)=>new P(y,S,M),r=(y,S,M)=>s(y*Math.cos(S),M,y*Math.sin(S)),o=Math.PI*2,a=[],l=[],c=[],h=[],u=[];function f(y,S,M,E,A){a.push(y.x,y.y,y.z),l.push(...S),h.push(M,E),c.push(A)}function d(y,S){u.push(y,y+1,S,S,y+1,S+1)}function m(y){let S=new ht;for(let[E,A,b]of[["position",a,3],["pigment",l,3],["uv",h,2],["type",c,1]])S.setAttribute(E,new et(A,b)),A.length=0;S.setIndex(u.slice()),u.length=0,S.computeVertexNormals();let M=new Ge(S,e);return M.userData.group=y,M.name=y===7?"Family | Potted tree":"Dock | Flowers",M}function v(y,S,M,E,A=!1){let b=S.clone().sub(y).normalize(),_=s(1,0,0).cross(b).normalize(),T=_.clone().cross(b),R=A?[.117,.059,.023]:[.058,.114,.018];for(let D=0;D<=5;D++){let k=_.clone().multiplyScalar(Math.cos(D*o/5)).addScaledVector(T,Math.sin(D*o/5)),z=c.length;f(y.clone().addScaledVector(k,M),R,0,0,0),f(S.clone().addScaledVector(k,E),R,0,1,0),D&&d(z-2,z)}}function g(y,S,M,E,A,b,_,T=!1,R=!1){let D=r(1,S+Math.PI/2,n()*.78-.39).normalize(),k=r(1,S,0),z=(n()-.5)*.95,L=T?4:6;for(let F=0;F<=L;F++){let N=F/L,G=E*(.021+Math.pow(Math.max(0,Math.sin(Math.PI*N)),T?.37:R?.58:.86)*(T?.38+1.2*N:1)),Z=y.clone().addScaledVector(k,M*N);Z.y+=A*N-b*N*N;for(let H=-1;H<=1;H++){let O=Z.clone().addScaledVector(D,H*G);O.y+=G*(z*H*N+Math.abs(H)*(T?.38:-.26)),f(O,_,H,N,T?2:1),F&&H<1&&d(c.length-4,c.length-1)}}}function p(y,S,M,E=!1){let A=n(),b=.49+n()*.98,_=[.027+A*.068,.084+A*.125,.013+A*.028].map(T=>T*b);g(y,S,M,M*(E?.47:.213),M*(.11+.92*n()),M*(E?.45:.56+n()*.41),_,!1,E)}let w=s(-.774,.654,-.37);for(let y=0;y<5;y++){let S=2.4*y,M=.64-.061*y+.045*n(),E=w.clone().add(r(.012,S,0));for(let A=1;A<=8;A++){let b=A/8,_=w.clone().add(r(.014+(.058+.023*y)*b,S+.28*n(),M*b));if(v(E,_,.009-.006*b,.008-.006*b,!0),A>=3)for(let T=0;T<2;T++){let R=S+.49*A+(T?-.82:1.83)+n()*.65,D=_.clone().add(r(.045+n()*.058,R,.041+n()*.055));v(_,D,.0027,.0013);for(let k=0;k<5;k++){let z=R+1.24*k,L=D.clone().add(r(.018,z,n()*.026));v(D,L,.0011,7e-4),p(L,z,.066+n()*.064)}}E=_}}let x=m(7);for(let[y,S]of[[2.298,-3.743],[2.323,-5.252],[.826,-7.013]]){let M=s(y,.364,S);for(let E=0;E<16;E++){let A=E*2.4,b=E<10,_=M.clone().add(r(.07*n(),A,0)),T=b?.319+.152*n():.158+.091*n(),R=.083+n()*.14;for(let k=1;k<=5;k++){let z=M.clone().add(r(R*k/5,A+n()*.26,T*k/5));if(v(_,z,.005-5e-4*k,.0045-55e-5*k),k<5)for(let L=0;L<3;L++)p(z,k*1.29+A+L*2.1,.067+n()*.06,!0);_=z}if(!b)continue;let D=n()<.3;for(let k=0;k<9;k++){let z=_.clone().add(r(.036*Math.sqrt(k/9),k*2.4,.034-.0033*k));v(_,z,.0012,.001);let L=.61+.52*n();for(let F=0;F<6;F++){let N=F*1.047+k,G=(D?[.93,.83,.72]:[.69,.014,.042]).map(Z=>Z*L);g(z,N,.018+n()*.007,.011,.022+n()*.014,.016,G,!0)}g(z,A+k,.006,.005,.013,0,[1,.52,.12],!0)}}}return[x,m(13)]}function N1(i,e,t){let n=new ht,s=[],r=[],o=[],a=12,l=4*(a+1);return t.forEach(([c,h,u,f],d)=>{for(let m=0;m<4;m++)for(let v=0;v<=a;v++){let g=(m+v/a)*Math.PI/2,p=(h-f)*(m===0||m===3?1:-1)+f*Math.cos(g),w=(u-f)*(m<2?1:-1)+f*Math.sin(g),x=s.length/3;if(s.push(i+p,c,e+w),r.push(p,w),d){let y=(x+1)%l===0?x+1-l:x+1;o.push(x-l,y-l,x,x,y-l,y)}}}),n.setIndex(o),n.setAttribute("position",new et(s,3)),n.setAttribute("uv",new et(r,2)),n.computeVertexNormals(),n}function z1(i,e,t){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let a=i.attributes.normal.getX(o),l=n.getZ(o)<-5.45,c=t===8?.92-n.getY(o):.884-n.getY(o)+(t===10?2.7676:0),h=t===8?(l?.21:.137)-.067*a:.133;s[3*o]=Math.sqrt(h*(1-.69*Te.smoothstep(c,0,.18))),s[3*o+2]=.29}i.setAttribute("incident",new st(s,3)),i.setAttribute("lightuv",new st(new Float32Array(n.count*2),2));let r=new Ge(i,e);return r.userData.group=t,r.name=t===8?"Kitchen | Galley fittings":"Vanity | Porcelain",r}function B1(i){let e=new Map,t=29,n=4,s=3;function r(m,v,g=0,p=0,w=0){e.has(m)||e.set(m,[]);let x=v.index?v.toNonIndexed():v;e.get(m).push(x.translate(g,p,w))}function o(m,v,g,p,w,x,y,S=.003){r(m,new Rr(w,x,y,2,S),v,g,p)}function a(m,v,g,p){let w=p.map(([x,y])=>new he(y,x));r(m,new vr(w,32),v,0,g)}function l(m,v,g,p){let w=new Kn(g.map(([x,y])=>new P(x,y,v)));r(m,new yr(w,42,p,16,!1))}let c=-6.007,h=-7.654;r(60,N1(-7.3594,-6.0045,[[.916,.234,.39,.06],[.923,.234,.39,.06],[.929,.231,.387,.058],[.931,.224,.38,.057],[.931,.199,.343,.058],[.929,.188,.331,.055],[.923,.181,.325,.051],[.91,.177,.321,.048],[.775,.161,.305,.048],[.752,.155,.299,.047],[.738,.143,.287,.046],[.731,.122,.269,.045],[.721,.035,.035,.0349]])),o(t,h,.932,c,.089,.024,.415,.01),o(s,h,.922,c,.088,.003,.417,.001);for(let m of[-1,1]){let v=c+.142*m;a(t,h,v,[[.94,.035],[.951,.035],[.956,.03],[.97,.027],[.971,.024],[.974,.024],[.977,.029],[.999,.028],[1.003,.023],[1.004,0]]),o(t,h,.994,v+m*.059,.024,.016,.127,.0075),a(m===1?58:52,h,v,[[1.003,.01],[1.005,.009],[1.005,0]])}a(t,h,c,[[.943,.04],[.95,.039],[.956,.033],[.98,.031],[.982,.029],[.986,.029],[.988,.032],[1.009,.028],[1.013,.019],[1.014,0]]),l(t,c,[[h,.99],[h+.006,1.033],[-7.602,1.068],[-7.535,1.087],[-7.456,1.093],[-7.414,1.081],[-7.402,1.058],[-7.402,1.046]],.014),a(t,-7.402,c,[[1.032,.016],[1.034,.017],[1.049,.017],[1.051,.014]]),a(s,-7.402,c,[[1.032,0],[1.032,.014],[1.034,.014]]);let u=c-.299;a(t,h,u,[[.919,.021],[.93,.021],[.935,.018],[.978,.013],[.987,.01],[.987,0]]),o(t,h,.961,u-.024,.011,.012,.053),l(t,u,[[h,.98],[h,1.11],[h+.015,1.141],[h+.068,1.16],[h+.113,1.143],[h+.136,1.101]],.005),o(n,-7.52,1.431,-4.731,.082,.022,.836),o(15,-7.52,1.419,-4.731,.061,.006,.816);let f=-4.902;o(n,-7.627,1.135,f,.011,.121,.076);for(let m of[1.163,1.107]){o(60,-7.62,m,f,.006,.039,.035);for(let v of[-1,1])o(3,-7.616,m+.004,f+.00635*v,.002,.008,.002,5e-4);o(3,-7.616,m-.008,f,.002,.004,.004,8e-4)}let d=[];for(let[m,v]of e)d.push(z1(Eo(v),i[m],8));for(let m of[9,10]){let v=N1(-3.743,-7.9065,[[.881,.251,.346,.209],[.889,.251,.346,.209],[.895,.247,.342,.209],[.897,.24,.335,.205],[.897,.174,.221,.163],[.893,.159,.203,.154],[.879,.146,.189,.145],[.764,.131,.168,.129],[.718,.112,.151,.111],[.696,.088,.114,.087],[.684,.032,.032,.0319]]);m===10&&v.translate(-.7132,2.7676,-.2591),d.push(z1(v,i[60],m))}return d}function Dd(i,e,t,n,s=!1){let o=new At(2048,2048,{depthBuffer:!0}),a=new ls(2048,2048,di);a.compareFunction=Ta,a.minFilter=a.magFilter=en,o.depthTexture=a;let l=s?36:10,c=new Vs(-l,l,l,-l,.1,s?124:50),h=s?new P(-86.8,8,-54):new P(-4.35,1.6,-4.2);c.position.copy(h).addScaledVector(n,s?62:24),c.lookAt(h),c.updateMatrixWorld();let u=new rs({colorWrite:!1,side:Gt}),f=t.filter(d=>d.visible&&(d.material.transparent||d.userData.group===19||s&&d.userData.group!==21));for(let d of f)d.visible=!1;e.overrideMaterial=u,i.setRenderTarget(o),i.render(e,c),i.setRenderTarget(null),e.overrideMaterial=null;for(let d of f)d.visible=!0;return u.dispose(),{depth:a,matrix:new Ve().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)}}var O1=`uniform float timer;
uniform highp sampler2DShadow harborDepth;
uniform mat4 harborVP;
uniform sampler2D image;
uniform sampler2D bathTex;
#ifdef DOCK_GLASS
uniform sampler2D pierView;
uniform vec4 pierUV;
#endif
uniform mat4 bathVP;
uniform vec2 bathPlane;
uniform sampler2D illumination;
uniform sampler2D transfer;
uniform highp sampler3D daylight;
uniform vec3 base;
uniform float metal;
uniform float rough;
uniform float alpha;
uniform float id;
uniform float door;
uniform float hingeAngle;
uniform float wood;
uniform float cloth;
uniform float cedar;
uniform float glow;
#ifdef FIR
uniform float leaf;
uniform float bulb;
varying vec3 holiday;
#endif
uniform float artGain;
uniform float outdoor;
varying vec2 tex;
varying vec2 atlas;
varying vec3 norm;
varying vec3 vertexLight;
// FINISHES
// Look up the irradiance facing each axis on this side of the surface.
// Offset just past half a cell so the wall itself cannot darken the lookup.
vec4 daylightAt(vec3 pos,vec3 n){
    vec3 size=vec3(56.,36.,60.);
    vec3 p=clamp((pos+.133*n+vec3(8.56,.08,9.36))/.16+.5,vec3(.5),size-.5);
    vec3 uv=p/(size*vec3(2.,3.,1.));
    vec3 side=step(n,vec3(0.))*.5;
    vec4 x=texture(daylight,uv+vec3(side.x,0.,0.));
    vec4 y=texture(daylight,uv+vec3(side.y,1./3.,0.));
    vec4 z=texture(daylight,uv+vec3(side.z,2./3.,0.));
    vec3 w=n*n;
    return (w.x*x*x+w.y*y*y+w.z*z*z)*vec4(2.,2.,2.,1.);
}
// Suppress Monte Carlo variation on painted walls. Limit the kernel to
// neighbours with similar illumination so it cannot blur a window shadow.
float denoiseSky(vec2 center,float value){
    vec2 dx=1.73/vec2(textureSize(illumination,0));
    float total=value*1.5,weights=1.5;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        if(i==0 && j==0)continue;
        float sampleLight=textureLod(illumination,center+dx*vec2(float(i),float(j)),0.).r;
        float w=1.-smoothstep(.029,.101,abs(sampleLight-value));
        total+=w*sampleLight;
        weights+=w;
    }
    return total/weights;
}
// Higher density ray tracing on surfaces receiving small, detailed shadows.
// The red channel is short-range visibility. Green carries diffuse daylight.
vec2 receiver(vec3 p,vec3 n){
    if(n.y<.84)return vec2(-1.);
    vec2 st=(p.xz+vec2(9.1,9.2))/vec2(9.6,20.8);
    if(id==41. && (abs(p.y-.9205)<.005 || abs(p.y-1.1339)<.005))
        st=vec2(0.,.75)+(p.xz+vec2(8.1,7.7))/vec2(5.3,16.);
    else if(p.x>.28 && p.x<2.88 && abs(p.y+.016)<.019 && p.z<.8 && p.z> -9.7)
        st=vec2(.5,.75)+(p.xz-vec2(.28,-9.7))/vec2(5.2,42.);
    else if(p.x< -9.08 || p.x>.48 || p.z< -9.18 || p.z>1.17)return vec2(-1.);
    else if(abs(p.y-2.777)<.012 && p.z< -4.08)st.y+=.5;
    else if(abs(p.y)>.017)return vec2(-1.);
    vec2 d=vec2(.87/1024.,.87/2048.);
    return .25*(texture2D(transfer,st+d).rg+texture2D(transfer,st-d).rg
              +texture2D(transfer,st+d*vec2(1.,-1.)).rg+texture2D(transfer,st-d*vec2(1.,-1.)).rg);
}
void main(){
    if(wp.y<lakeY-.001)discard;
    vec3 plan=vec3(-wp.x,-wp.z,wp.y)/.3048;
    if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
    if(id==64.){
        // An opaque backing for the reverse, the secondary passes and cutaways.
        // Never let a vanity sample the panoramic environment as a metal.
        vec3 room=mix(vec3(.67,.652,.62),vec3(.31,.269,.219),isNight);
        if(secondary<.5 && abs(wp.x-bathPlane.x)<.001 && abs(bathPlane.y)>.5){
            vec4 coord=bathVP*vec4(wp,1.);
            vec2 uv=coord.xy/coord.w*.5+.5;
            vec4 reflectedRoom=texture2D(bathTex,uv);
            room=reflectedRoom.rgb+room*(1.-reflectedRoom.a);
        }
        gl_FragColor=vec4(room*vec3(.915,.957,.945)+vec3(.023,.024,.027),1.);
        return;
    }
    vec3 eye=normalize(cameraPosition-wp);
    vec3 n=normalize(norm);
    if(dot(n,eye)<0.)n=-n;
    float ndv=sat(dot(n,eye));
    vec3 reflected=reflect(-eye,n);
    float fr=pow(1.-ndv,4.);
    vec3 env=environment(reflected,wp.y-lakeY);
    if(door==1.&&(id==5.||id==14.)){
        vec2 paneUV=vec2(dot(wp.xz-vec2(-.5696712,-4.4016168),vec2(cos(hingeAngle),-sin(hingeAngle))),wp.y);
        vec2 ripples=vec2(skyGrain(paneUV*vec2(92.,36.)),skyGrain(paneUV*vec2(61.,97.)))-.5;
        vec3 d=normalize(reflected+vec3(ripples*.137,.0));
        vec3 glass=environment(d,wp.y-lakeY)*vec3(.79,.88,.928)+vec3(.067,.081,.076);
        // Etched inner pane, with reflections confined to the beveled perimeter.
        float bevel=step(.08,1.-abs(dot(n,vec3(sin(hingeAngle),0.,cos(hingeAngle)))));
        float facing=smoothstep(-.25,.25,dot(eye,vec3(sin(hingeAngle),0.,cos(hingeAngle))));
        if(secondary<2.5){
            vec3 dock=grade(roomLight(8,wp,d,.08));
            glass=mix(glass,dock,.83);
        }
        float grain=skyGrain(paneUV*257.)-.5;
        float flutes=sin(paneUV.x*764.+ripples.y*2.4);
        vec3 frosted=mix(vec3(.567,.621,.627),vec3(1.,.966,.851),facing);
        frosted*=.82+.22*smoothstep(1.,1.8,wp.y)+.18*ripples.x+.23*grain+.054*flutes;
        frosted*=mix(vec3(1.),vec3(.44,.35,.263),isNight);
        vec3 transmitted=mix(frosted,glass,.23+.19*fr+.12*bevel);
        if(id==14.)gl_FragColor=vec4(transmitted,.76+.11*fr);
        else gl_FragColor=vec4(mix(frosted,glass,.41+.48*bevel),.2+.19*fr+.27*bevel);

        return;
    }
    if(id==5.){
        if(secondary>2.5)discard;
        #ifdef DOCK_GLASS
        if(eye.x>0.&&cut<.5){
            vec2 uv=(wp.zy-pierUV.xy)*pierUV.zw;
            float fade=secondary>0.?1.:smoothstep(.75*PIER_RANGE,PIER_RANGE,distance(cameraPosition,wp));
            vec3 pier=texture2D(pierView,uv).rgb;
            if(fade>0.)pier=mix(pier,grade(roomLight(10,wp,reflected,.12)),fade);
            float coating=mix(.24,.085,isNight);
            float weight=mix(coating,.9,pow(1.-abs(eye.x),5.));
            gl_FragColor=vec4(pier*vec3(.93,.975,1.),weight);
            return;
        }
        #endif
        vec3 pane=env;
        bool inner=interior>.5 && secondary==0. && wp.z> -9.17 && wp.x> -8.52 && wp.x<.24;
        if(inner)pane=grade(roomLight(roomAt(wp+.12*n),wp,reflected,.045));
        // The cottage windows across the pier are visible in the glass as
        // well. Use the dock capture here to avoid a recursive mirror pass.
        else if(abs(wp.x-3.31)<.05 && wp.z> -16. && wp.z< -1. && n.x< -.9)
            pane=grade(roomLight(10,wp,reflected,.12));
        // The two side walls across the narrow gap are outside the probe
        // box. Sample by direction so their reflections don't pin to a corner.
        else if(n.z>.9 && wp.z> -11. && wp.z< -10. && wp.x> -8.4 && wp.x<10.2)
            pane=grade(roomLight(10,bounds[30],reflected,.16));
        vec3 col=pane*vec3(.864,.936,.96)+vec3(.01,.02,.024);
        float al=inner ? .051+.48*fr : .39+.57*fr;
        if(isNight>.5)al=inner?.19+.42*fr:al*.42;
        gl_FragColor=vec4(col,al);
        return;
    }
    vec3 alb=texture2D(image,tex).rgb;
    // The pool on the elevated terrace has a different surface from the lake.
    if(glow < -2.5){
        vec2 p=wp.xz;
        float shimmer=skyGrain(4.1*p+vec2(timer*.06,.0));
        float ripple=abs(sin(11.*p.x+4.*shimmer)*cos(p.y*13.+shimmer*6.5));
        vec3 color=mix(vec3(.123,.593,.716),vec3(.45,.85,.875),.3+.4*shimmer+.3*pow(ripple,4.));
        gl_FragColor=vec4(color*mix(1.,.38,isNight),1.);
        return;
    }
    // Backlit iMac screen with a faint reflection of the side window.
    if(glow < -1.5){
        gl_FragColor=vec4(alb*(.94-.2*isNight)+env*(.025+.09*fr),1.);
        return;
    }
    if((door==1.||door==2.)&&id==13.)alb=alb*vec3(1.08,1.10,1.14);
    if(artGain>0.)alb=pow(alb,vec3(.936))*pow(artGain,.451);
    if(outdoor>.5){
        // Small wear marks and sun bleaching on board ends and dock fittings.
        vec2 coords=wp.xy+wp.z*vec2(.4773,.9541);
        float patina=.5*hash(floor(coords*204.))+.3*hash(floor(coords*34.))+.2*hash(floor(coords*7.))-.5;
        float crossGrain=.015*cos(998.*wp.y+sin(12.*(wp.x+wp.z))*2.);
        alb*=1.+.135*patina+crossGrain;
    }
    float pattern=dot(alb,vec3(.25,.62,.13));
    if(cedar>.5){
        vec2 wall=vec2(wp.x+wp.z,wp.y);
        float bleaching=skyGrain(wall*vec2(1.93,1.18));
        float rain=skyGrain(wall*vec2(25.,2.9))*.65+skyGrain(wall*vec2(81.,6.7))*.35;
        float stain=skyGrain(wall*vec2(93.,10.5));
        float m=smoothstep(-.14,.54,wp.y+.055*sin(wp.x*23.+wp.z*23.));
        alb=mix(alb,vec3(.668,.623,.584),.09+.27*bleaching);
        alb*=mix(vec3(.696,.72,.748),vec3(1.086,1.04,1.),smoothstep(.0,.864,rain));
        alb*=.935+.125*stain;
        alb*=mix(vec3(.77,.81,.685),vec3(1.009,1.009,1.028),m);
        float lines=sin(tex.x*1935.+sin(tex.y*61.))*sin(tex.x*1398.+tex.y*11.);
        alb+=.029*lines*(1.-smoothstep(.0003,.003,fwidth(tex.x)));
    }
    if(id==36.){
        // Mineral granules and tab shadow on the exposed shingle course
        vec2 p=vec2(wp.x,-wp.z+.10973);
        float row=floor(p.y/.134112);
        float across=fract(p.x/.34+hash(vec2(row,2.))*.85);
        float shade=.84+.19*hash(vec2(row, floor(p.x/.34+hash(vec2(row,2.))*.85)));
        float footprint=fwidth(p.y)/.134112;
        shade*=mix(.55+.45*smoothstep(.0,.115,fract(p.y/.134112)),.97,smoothstep(.15,.6,footprint));
        shade*=.74+.26*smoothstep(.0,.018,across);
        alb=(alb*1.03+.105)*shade;
    }
    if(id==37.)alb=alb*vec3(1.09,1.095,1.03);
    if(id==16.)alb=alb*vec3(1.15,1.17,1.19);
    if(id==48.)alb*=vec3(.84,.94,.93);
    if(id==47.)alb=alb*vec3(1.155,1.135,1.12);
    if(cloth>.0){
        float nap=sin(tex.x*1508.)*cos(tex.y*1486.)*.034;
        alb+=nap*(1.-smoothstep(.00035,.004,length(fwidth(tex))));
    }
    if(wood+cloth>0.){
        vec3 dx=dFdx(wp),dy=dFdy(wp);
        vec3 t1=cross(dy,n),t2=cross(n,dx);
        float det=dot(dx,t1);
        vec3 grad=(t1*dFdx(pattern)+t2*dFdy(pattern))*sign(det);
        n=normalize(n-grad*(wood*.00185+cloth*.00097)/(abs(det)+.00000003));
    }
    vec3 albedo=pow(max(alb,vec3(.001)),vec3(2.2))*base;
    vec3 screenX=dFdx(wp),screenY=dFdy(wp);
    if(cloth>.5 && id!=113. && id!=17.)upholstery(albedo,n,screenX,screenY);
    if(id==85.)grainMap(albedo,n,screenX,screenY);
    if(id==79.||id==80.||id==94.)hideGrain(albedo,n,screenX,screenY);
    vec3 v=atlas.x<.00001?vertexLight:texture2D(illumination,atlas).rgb;
    if(atlas.x>.00001 && (id==2.||id==4.||id==8.||id==41.||id==50.))v.x=denoiseSky(atlas,v.x);
    vec3 light=v*v;
    float sky=light.x;
    float direct=light.y;
    float lamp=light.z/.55;
    vec2 field=receiver(wp,normalize(norm));
    if(field.x>=0. && cut<.5){
        float occlusion=1.-field.x;
        sky=mix(sky,field.y*field.y*1.14,.44);
        sky*=1.-.76*occlusion;
        lamp*=1.-.71*occlusion;
        direct*=1.-.69*occlusion;
    }
    if(id==8.&&plan.x>27.10&&plan.x<27.70&&plan.y<13.3&&plan.z<8.9){
        float ring=length(plan.yz-vec2(9.54,4.02));
        float nearFrame=1.-smoothstep(2.59,2.85,ring);
        sky=mix(sky,.137+.018*n.y+.011*(plan.z-4.),nearFrame);
        lamp=mix(lamp,.241+.024*(plan.z-4.),nearFrame);
    }
    // Continuous bounced light across the thin plaster segments of the arch.
    if(id==2.&&abs(plan.x-5.36)<.007&&plan.y>10.38&&plan.y<14.43&&abs(n.x)>.99){
        float lower=1.-smoothstep(.03,1.3,plan.z);
        float shade=.185-.033*lower+.018*smoothstep(5.,7.2,plan.z);
        sky=mix(shade,sky,.28);
        lamp=max(lamp,.085);
    }
    if(plan.x>1.31&&plan.x<4.98&&plan.y>10.39&&plan.y<14.4&&abs(plan.z-.008)<.012){
        sky=max(sky,.135+.03*smoothstep(1.5,4.95,plan.x));
    }
    float open=smoothstep(.11,.39,sky);
    vec3 skyTint=mix(vec3(1.045,.985,.927),vec3(.75,.92,1.20),open);
    float access=smoothstep(.018,.235,sky);
    vec3 indirect=(sky*(1.02+.38*access)+.0035)*skyTint;
    if(interior>0. && isNight<.5 && cut<.5 && wp.y>-.025 && wp.x<.03 && wp.x> -8.42 && wp.z> -9.04 && wp.z<.04){
        vec4 irradiance=daylightAt(wp,n);
        // Reuse the fine surface visibility for contact. Limit light bleeding
        // through a partition when a probe straddles the window or roof.
        float limit=.044+1.73*sky;
        float blocked=1.-smoothstep(.0,.128,sky);
        vec3 bounced=irradiance.rgb*min(1.,limit/(irradiance.g+.001));
        bounced*=1.-.42*blocked*blocked;
        bounced=mix(bounced,vec3(bounced.g),.16);
        float exposed=min(irradiance.a,sky*1.4);
        vec3 diffuse=1.53*bounced*vec3(.975,1.,1.038)+vec3(.029,.052,.072)*exposed;
        indirect=mix(indirect,diffuse,.695*interior);
    }
    vec3 sunlit=vec3(1.17,1.038,.867)*direct;
    bool outdoors=wp.x>0. || wp.z>0. || wp.x< -8.39 || wp.z< -9.075 || (wp.x< -5.81 && wp.z> -1.4);
    if(isNight<.5 && cut<.5 && outdoors && distance(wp,vec3(-4.,1.,-4.))<13.){
        float lit=sunlightAt(wp,n);
        sunlit*=.14+.86*lit;
        float exposure=lit*max(0.,dot(n,sun))*smoothstep(.17,.46,sky);
        sunlit+=vec3(.395,.33,.254)*exposure;
        indirect*=mix(vec3(.78,.829,.92),vec3(1.),lit);
    }
    // Keep the piles and the wharf in the same light as the building.
    if(isNight<.5 && wp.x< -60. && wp.x> -112. && wp.z< -18. && wp.z> -81. && wp.y<5.){
        float lit=shadowAt(harborDepth,harborVP,wp+.024*n,n);
        sunlit*=.11+.89*lit;
        indirect*=mix(vec3(.56,.636,.73),vec3(1.),lit);
        float splash=1.-smoothstep(-.21,.32,wp.y+.113*skyGrain(wp.xz*7.7));
        albedo*=mix(vec3(1.),vec3(.48,.527,.343),splash);
        albedo*=.96+.085*skyGrain(vec2((wp.x+wp.z)*34.,wp.y*2.3));
    }
    float interiorGain=mix(1.,2.63,interior);
    bool sitting=plan.x<19.1&&plan.x>.2&&plan.y>0.&&plan.y<14.4&&plan.z<12.6;
    if(sitting)sunlit*=.93;
    vec3 lighting=(indirect+sunlit)*interiorGain;
    if(isNight>.5)lighting=vec3(.068,.106,.167)*sky+vec3(2.35,1.31,.69)*lamp*(.76+.36*interior);
    // Under-cabinet strip over the cutting board, with soft falloff along
    // the worktop and up the inside corner of the backsplash.
    if(wp.x< -6.66 && wp.x> -7.835 && wp.y<1.445 && wp.y>.58 && wp.z< -4.14 && wp.z> -5.89){
        vec3 L=vec3(-7.52,1.419,clamp(wp.z,-5.139,-4.323))-wp;
        float attenuation=max(0.,dot(n,normalize(L)))*max(0.,-normalize(L).y)/(.12+dot(L,L));
        lighting+=vec3(1.,.907,.761)*.213*attenuation*smoothstep(.0,.156,L.y)*(1.-smoothstep(.11,.66,abs(L.z)));
    }
    if(cut>.0)lighting=mix(lighting,vec3(.68+.36*n.y)*(.43+min(sky*3.,.73)),.64);
    if((door==1.||door==2.)&&isNight<.5){
        lighting+=vec3(.262,.208,.17)*(.55+.45*abs(n.z))*(1.-.48*interior);
    }
    if(wp.x> -1.65 && wp.x<.36 && wp.z> -5.78 && wp.z< -4.4 && wp.y<2.7){
        vec3 toLight=vec3(-.392,1.752,-4.673)-wp;
        float dist=length(toLight);
        float upDown=.52+.48*abs(toLight.y/(dist+.01));
        float falloff=(1.-smoothstep(.48,.97,dist))/(.037+dist*dist);
        lighting+=vec3(1.,.545,.215)*falloff*upDown*(.072+.21*isNight)*max(.12,dot(n,normalize(toLight)));
    }
    if(artGain>0.)lighting=mix(lighting,vec3(.83,.809,.794)*mix(1.,.14,isNight),mix(.38,.68,isNight));
    if(id>=66.&&outdoor<.5&&isNight<.5)lighting+=vec3(.065,.056,.046)*(.15+.85*access);
    float ndl=sat(dot(n,sun));
    vec3 H=normalize(sun+eye);
    float spec=pow(sat(dot(n,H)),max(2.,2./max(.00015,pow(rough,4.)) -2.));
    vec3 col=albedo*lighting*(1.-.69*metal);
    float visibility=sat(2.75*sky+.04);
    float fres=.038+.66*fr;
    float gloss=1.-rough;
    vec3 specular=mix(vec3(fres),albedo,metal);
    vec3 ambientSpec=mix(vec3(.33,.355,.4),env*env,gloss);
    ambientSpec*=visibility*mix(1.,.13,isNight);
    bool local=secondary<2.5 && cut<.5 && wp.x> -12.5 && wp.x<2.9 && wp.z> -10.4 && wp.z<1.35;
    int station=roomAt(wp);
    if(local && (rough<.56 || metal>.4) && cloth<.5){
        // Clear coat on the piano, laminate, fine-grained leather and vitreous glaze.
        float finish=rough;
        if(id==4.)finish=.36;
        if(id==13.)finish=.221;
        if(id==41.)finish=.24;
        if(id==29.)finish=.113;
        vec3 incident=roomLight(station,wp,reflect(-eye,n),finish);
        // Keep the window bright in the polished metal and the dark parts
        // of the room dark, even at the limited range of the RGB atlas.
        if(id==29.){
            float window=smoothstep(.22,.76,incident.g);
            incident*=.53+1.42*window;
            incident+=vec3(.24,.295,.35)*window*(1.-isNight);
        }
        float fresnel=pow(1.-sat(dot(eye,n)),5.);
        vec3 f0=mix(vec3(.042),albedo,metal);
        vec3 brdf=mix(f0,max(f0,vec3(1.-finish)),fresnel);
        float blockage=mix(.14,1.,smoothstep(.006,.154,sky));
        if(isNight>.5)blockage=max(blockage,sat(lamp*3.));
        col*=1.-(1.-metal)*brdf;
        float hardGloss=id==13.||id==41.||id==60.?2.18:1.4;
        col+=incident*brdf*blockage*(1.-.48*finish*finish)*mix(hardGloss,1.17,metal);
    }else{
        col+=ambientSpec*specular*gloss*(1.+metal*.72);
    }
    // Preserve the falloff of window light in the maple's satin finish.
    float highlight=id==85.?smoothstep(0.,.18,direct):step(.01,direct);
    col+=vec3(1.,.925,.86)*specular*spec*(.56+gloss*1.1)*highlight*ndl*(1.-isNight);
    col+=albedo*cloth*pow(1.-ndv,2.3)*lighting*.62+cloth*vec3(.007)*sqrt(visibility)*(1.-.85*isNight);
    if(id==47.||id==48.||id==57.){
        float weave=hash(floor(tex*412.));
        float rim=pow(1.-sat(dot(eye,n)),1.97);
        col=col*(.961+.083*weave)+mix(vec3(.23,.265,.268),vec3(.12,.198,.213),step(47.9,id))*rim*sqrt(sky)*(.6+.66*weave)*(1.-.89*isNight);
    }
    if(id>=66.&&cloth>.5){
        float weave=hash(floor((wp.xy+wp.z*vec2(.612,.813))*620.))-.5;
        float stitch=sin(1100.*(wp.z+wp.x))*sin(1245.*wp.y);
        col*=1.+.103*weave+.023*stitch;
        col+=vec3(.038,.032,.03)*(.5+weave*.2)*pow(1.-ndv,2.)*(1.-.7*isNight);
    }
    if(id==79.||id==80.||id==82.||id==94.||id==98.){
        float sheen=smoothstep(.33,.95,dot(reflected,normalize(vec3(0.,.35,1.))));
        col=col*.86+vec3(.018,.017,.016)*(sheen+.24)*mix(.45,1.,sat(sky*4.))*(1.-.67*isNight);
        col*=.97+.069*hash(floor((wp.xy+wp.z*vec2(.445,.788))*640.));
    }
    if(glow<0.){
        vec3 warm=vec3(1.,.59,.24);
        float pool=.75+.23*sin(plan.x*.6+plan.y*.62+plan.z*.3);
        col+=isNight*(-glow)*warm*pool;
    }else col+=glow*vec3(1.25,1.01,.63);
    if(id==15. && door==2. && wp.y<2.2){
        float heat=1.-smoothstep(.009,.119,abs(wp.y-1.75));
        col=vec3(1.04,.573,.207)*(.69+1.27*heat+.19*hash(floor(wp.xy*718.)));
    }
    if(plan.x> -8.28&&plan.x<1.48&&plan.y>23.6&&plan.y<32.2){
        float k=sat(1.-distance(plan,vec3(-2.2,27.3,2.8))*.16);
        col+=k*(1.-.93*isNight)*(.21*albedo+vec3(.016,.018,.021));
    }
    #ifdef FIR
    vec3 warmth=vec3(1.,.654,.381);
    float slope=.4+.6*max(dot(n,normalize(vec3(.69,.4,-.714))),0.);
    float canopy=1.-smoothstep(1.6,2.63,abs(plan.z-3.41));
    // The nearby kitchen light warms the white rims and the glaze on the ornaments.
    vec3 fill=mix(vec3(.114,.105,.085),warmth*vec3(.541,.539,.471),isNight)*slope;
    vec3 lights=holiday*(.245+isNight*.865);
    fill*=mix(.62,.51,step(1.485,plan.z));
    col+=albedo*(fill+lights)*(1.-metal*.59);
    col+=lights*vec3(.031,.026,.02)*(.6+gloss);
    // Reflections move across the lacquer, glass and round plastic eyes with the camera.
    if(id==153.||id==155.||id==165.||id==167.||id==173.||id==152.){
       vec3 front=normalize(vec3(.692,.0,-.72));
       float catchlight=pow(sat(dot(reflected,normalize(front+vec3(.41,.87,.03)))),62.);
       float pin=pow(sat(dot(reflected,normalize(front+vec3(-.48,.44,.02)))),158.);
       float edge=pow(max(.0,1.-ndv),2.54);
       float line=pow(max(.0,1.-abs(reflected.y-.12)),23.);
       if(id==153.||id==173.||id==152.){
          col*=.28+.62*ndv+.22*n.y;
          col+=albedo*.26*n.y*n.y+.226*env*env+.064*edge;
          col+=vec3(.91,.69,.48)*(catchlight*.93+pin*1.22+line*.081);
       }else if(id==167.){
          col*=.28;
          col+=vec3(.154,.079,.048)*catchlight+vec3(.78,.652,.515)*pin+.032*edge;
       }else{
          col*=.67+.173*ndv+.092*n.y;
          col+=vec3(.98,.807,.645)*(.28*catchlight+.45*pin+.037*line)+.134*edge;
       }
    }
    col+=albedo*leaf*(.216+isNight*.117)*canopy;
    if(bulb>.5){
       float core=pow(sat(dot(n,eye)),2.);
       col=base*(1.52+isNight*2.22)+vec3(.13+.66*core);
    }
    #endif
    if(secondary>2.5){
        gl_FragColor=vec4(.5*sqrt(max(col,vec3(0.))),alpha);
        return;
    }
    vec3 display=grade(col);
    // A continuous reflection across neighbouring window banks, broken up
    // by blinds, reveals and the different depths of the rooms behind them.
    if((id==117.||id==126.||id==132.)&&abs(n.y)<.16&&distance(wp.xz,vec2(-4.2,-4.5))>8.){
        float along=abs(n.x)>.6?wp.z:wp.x;
        vec2 bay=vec2(along/1.69,(wp.y-.26)/2.69);
        float key=hash(floor(bay)+floor(wp.x+wp.z-along));
        float curtain=smoothstep(.33,.48,abs(fract(bay.x)-.5))*step(.63,key);
        float blind=step(key,.31)*smoothstep(.5+key,.53+key,fract(bay.y));
        vec3 room=mix(vec3(.04,.06,.072),vec3(.58,.544,.457),max(curtain,blind));
        vec3 view=mix(room,env*vec3(.65,.78,.827),.34+.42*fr+.14*key);
        vec3 lit=env*.28+vec3(.66,.442,.206)*step(.58,key)*(.51+.37*blind+.25*curtain);
        display=mix(display,mix(view,lit,isNight),.69);
    }
    if(id==63.&&plan.x< -3.25){
        float fleck=hash(floor(wp.xz*427.))-.5;
        vec3 runner=vec3(.196,.205,.215)*(.96+.148*fleck+.058*sin(wp.z*640.));
        display=mix(runner*mix(1.,.25,isNight),display,.24);
    }
    if(id==42.)display*=vec3(.726,1.02,1.085);
    if((door==1.||door==2.)&&(id==9.||id==61.)){
        float k=smoothstep(-.45,.66,reflected.y);
        float band=pow(max(.0,1.-abs(reflected.y-.39)),12.);
        vec3 alloy=mix(vec3(.24,.115,.038),vec3(.97,.787,.43),k)+band*vec3(.36,.33,.32);
        display=mix(display,alloy*mix(.975,.7,isNight),.42);
    }
    if(id==29.||id==20.){
        float line=pow(sat(dot(n,normalize(vec3(.16,.48,.89)))),42.);
        float band=pow(abs(reflected.y),1.45);
        vec3 chrome=mix(vec3(.085,.103,.12),vec3(.77,.825,.86),smoothstep(-.16,.38,reflected.y));
        chrome+=.34*band+.42*line;
        display=mix(display,chrome*mix(.54,1.0,open)*mix(1.,.3,isNight),local && wp.z<0.?.13:(id==29.?.78:.33));
    }
    if(id==38.){
        display*=vec3(1.36,1.17,.945)*(.94+.1*hash(floor(wp.xy*310.)));
        display+=vec3(.086,.043,.019)*(1.-isNight);
    }
    if(plan.y>262.&&plan.y<950.&&(id==44.||id==45.||id==46.||id==57.||id==22.)&&plan.z>3.){
       // Break up distant clusters of leaves while keeping the silhouette stable in world space.
       vec2 a=wp.xy+wp.z*vec2(.715,1.056);
       float canopy=hash(floor(a*5.3))*.46+hash(floor(a*11.))*.32+hash(floor(a*21.))*.22;
       float fringe=hash(floor(a*8.3+2.));
       if(fringe<.33*(1.-ndv)+.057)discard;
       display*=vec3(.54,.636,.51)*(.53+canopy*1.08);
       display+=vec3(.129,.161,.052)*smoothstep(.52,.91,canopy)*(1.-isNight);
    }
    if(plan.y>266.||abs(plan.x)>41.)display=mix(display,vec3(.61,.704,.79)*mix(1.,.098,isNight),.034+.36*smoothstep(54.,300.,length(wp-cameraPosition)));
    if(plan.y>812.&&id==22.)display=mix(display,environment(-eye,cameraPosition.y-lakeY),smoothstep(815.,1220.,plan.y));
    if((id==119.||id==118.)&&plan.x<.4){
       float twist=.062*cos(dot(plan,vec3(70.,63.,-108.))+sin(dot(n,vec3(11.,8.,9.))));
       display*=.93+twist+.108*hash(floor((wp.xy+wp.z)*470.));
    }
    float grain=(hash(gl_FragCoord.xy)-.5)*.013;
    gl_FragColor=vec4(display+grain,alpha);
}
`;var V1=`// Surface details in metres. Keep thread, grain and seams fixed to the
// furniture at every zoom, and filter out detail smaller than a pixel.
vec3 perturb(vec3 n,vec3 dx,vec3 dy,float height){
    vec3 a=cross(dy,n),b=cross(n,dx);
    float det=dot(dx,a);
    vec3 slope=a*dFdx(height)+b*dFdy(height);
    return normalize(n-slope*sign(det)/(abs(det)+.000000025));
}

uniform float hatScale;
void upholstery(inout vec3 albedo,inout vec3 n,vec3 dx,vec3 dy){
    vec2 p=vec2(wp.x+.67*wp.z,wp.y+.77*wp.z);
    float scale=max(length(dx),length(dy));
    float fine=1.-smoothstep(.0007,.0032,scale);
    vec2 thread=p*vec2(464.,377.);
    float weave=sin(thread.x*6.283)*cos(thread.y*6.283);
    float slub=skyGrain(p*238.)-.5;
    float fibre=skyGrain(p*vec2(94.,378.))-.5;
    albedo*=1.+.14*slub+.12*fibre+.118*fine*weave;
    float relief=(.00025*weave+.00044*fibre)*fine+.00027*slub;
    if(wp.x< -1.815 && wp.x> -4.21 && wp.z> -1.15 && wp.y<1.02){
        // Two close rows of piping follow the three separate seat pads.
        float x=mod(wp.x+3.0108144+.33528,.67056)-.33528;
        // Soft contact from the hat around the rounded cushion. Its pile
        // and the hanging tip extend beyond the screen-space shadow.
        if((id==76.||id==73.) && abs(wp.x+2.95)<.4 && wp.y>.63){
            vec2 r=vec2(-wp.z-.473,wp.y-.957);
            float arc=.075*atan(max(.0,r.x),max(.0001,r.y));
            float t=min(arc,.097)+min(.0,r.x)+max(.0,.970-wp.y)*1.04;
            vec2 bend=vec2(0.,.0485);
            vec2 q=bend+(vec2(-wp.x-2.95,t)-bend)/hatScale;
            vec2 p=q-vec2(-.118,.044),dir=vec2(.659,-.752);
            float brim=length(p-dir*clamp(dot(p,dir),-.153,.153))-.06;
            float pom=length(q-vec2(.18,.273))-.042;
            float fold=max(max(-dot(p,vec2(.752,.659)),p.x-.29),
                           max(p.y-.146-.154*p.x,1.65*p.x-.30-p.y));
            float dist=min(fold,min(brim,pom));
            albedo*=.42+.27*smoothstep(-.018,.026,dist)+.31*smoothstep(-.01,.078,dist);
        }
        if(id==88. && wp.y<.5 && wp.z<-.59){
            float dist=abs(abs(wp.y-.4002)-.063+.0017*sin(28.*wp.x));
            float rim=smoothstep(.18,.8,abs(n.z)+abs(n.x));
            float cord=(1.-smoothstep(.001,.004+scale*.38,dist))*rim;
            float seam=(1.-smoothstep(.003,.009+scale*.44,dist))*rim;
            relief+=.0034*cord-.0016*seam;
            albedo*=1.-.43*seam+.36*cord;
        }
        // A slight pull in the linen around the covered buttons.
        if(id==76. && wp.y>.455 && wp.z<-.44 && wp.z>-.67 && n.z<-.5 && wp.x< -2. && wp.x> -4.02){
            vec2 q=vec2(abs(x)-.1402,wp.y-.747);
            float radius=length(q);
            float pull=exp(-radius*radius*350.);
            float button=1.-smoothstep(.007,.011+.3*scale,radius);
            float fold=pow(max(0.,1.-abs(q.x-.37*q.y)*95.),2.);
            relief+=.009*button-.014*pull-.004*fold*pull;
            albedo*=1.-.34*pull+.26*button-.16*fold*pull;
        }
    }
    n=perturb(n,dx,dy,relief);
}
void grainMap(inout vec3 albedo,inout vec3 n,vec3 dx,vec3 dy){
    vec2 p=vec2(wp.x,wp.z+wp.y);
    if(id==85. && wp.z< -1.3 && wp.z> -1.85 && wp.x> -3.2 && wp.x< -1.7 && wp.y<.45){
        // The cut ends of the maple show the continuation of the growth rings.
        float board=floor((p.y+.04)*9.);
        float drift=skyGrain(p*vec2(1.87,8.));
        float u=p.y+.013*drift+.0018*sin(13.*p.x+board)+.04*hash(vec2(board,.5));
        float ring=skyGrain(vec2(4.3*p.x,u*196.));
        float fine=skyGrain(vec2(9.3*p.x,u*570.));
        float growth=sin(457.*u+6.*ring);
        float grain=(.135*growth+.31*(ring-.5)+.16*(fine-.5));
        float vis=1.-smoothstep(.002,.016,length(fwidth(p)));
        albedo*=vec3(.91,.938,1.04)*(.954+.092*hash(vec2(board,12.))+grain*vis);
        n=perturb(n,dx,dy,.00038*grain*vis);
    }
}
void hideGrain(inout vec3 albedo,inout vec3 n,vec3 dx,vec3 dy){
    vec2 p=wp.xy+wp.z*vec2(.68,.87);
    vec2 seed=p*281.;
    float detail=1.-smoothstep(.001,.006,max(length(dx),length(dy)));
    float pebbles=skyGrain(seed)+.49*skyGrain(seed*1.89)-.735;
    float wear=skyGrain(12.*p)-.5;
    float ridges=sin(p.y*358.+8.*skyGrain(p*11.))*smoothstep(.52,.94,skyGrain(p*9.));
    albedo*=.98+.26*pebbles*detail+.12*wear+.074*ridges;
    n=perturb(n,dx,dy,detail*.00057*pebbles+.00044*ridges+.0012*wear);
}
`;var G1=`uniform highp sampler2D roomDepth;
varying vec4 clip;
varying float facing;

void main(){
    vec2 uv=.5+.5*clip.xy/clip.w;
    float depth=texture2D(roomDepth,uv).r;
    float tolerance=.0000006+fwidth(gl_FragCoord.z);
    if(isNight>.5 || facing<=0. || wp.z< -3.8 || abs(depth-gl_FragCoord.z)>tolerance)discard;

    // Trace the flat-water reflection back to the lake. Broad wakes bend
    // the bands of focused light while smaller waves split and rejoin them.
    vec2 p=wp.xz+(wp.y-lakeY)*sun.xz/sun.y;
    vec2 swell=textureLod(ripples,wakeUV(p),3.2).rg-.5;
    float breeze=lakeBreeze(p);
    vec2 q=p+vec2(.37,.26)*swell+.52*windSlope(p,breeze);
    float a=dot(q,vec2(5.2,22.1))-1.54*timer;
    float b=dot(q,vec2(-8.8,12.7))+.96*timer;
    float c=dot(q,vec2(9.2,5.3))+.74*timer;
    float folds=sin(a+.55*sin(c)+.34*cos(1.8*c-.36*b))+.63*sin(b+.57*sin(c))+.28*cos(c-b);
    float focus=exp(-6.5*folds*folds);
    float glint=.73+.27*cos(b+.56*sin(c));
    float reach=exp(-.65*abs(wp.z+1.25))*smoothstep(-3.8,-2.9,wp.z);
    float gain=reach*sqrt(facing)*(.012+.345*focus*glint*(1.-.24*breeze));
    gl_FragColor=vec4(gain*vec3(1.,.91,.73),1.);
}
`;var J=i=>document.getElementById(i),tn=J("scene"),Lh=J("view"),H1=J("status"),[On,En,Q_]=window.library,pt=window.compact,t0=new P().fromArray(pt.cams.Marina[0]),e4=new P(-70.2,7.72,-38.95),t4=new Ve().lookAt(t0,e4,new P(0,1,0));pt.cams["Union Harbor close-up"]=[t0.toArray(),new Je().setFromRotationMatrix(t4).toArray(),.446];On["Union Harbor close-up"]=window.harborView||"assets/views/union-harbor-close-up.jpg";pt.cams["Refrigerator magnets"]=fm();On["Refrigerator magnets"]=window.fridgeView||"assets/views/refrigerator-magnets.jpg";var Fr="Ship\u2019s bell";pt.cams[Fr]=cm();On[Fr]=window.bellView||"assets/views/ships-bell.jpg";pt.cams["Homework note"]=vm();On["Homework note"]=window.homeworkView||"assets/views/homework-note.jpg";pt.cams["Candy dish"]=r1();On["Candy dish"]=window.dishView||"assets/views/candy-dish.jpg";pt.cams["Belize keepsake"]=l1();On["Belize keepsake"]=window.belizeView||"assets/views/belize-keepsake.jpg";pt.cams["School project"]=u1();On["School project"]=window.schoolView||"assets/views/school-project.jpg";pt.cams.Grinch=n1();On.Grinch=window.grinchView||"assets/views/grinch.jpg";pt.cams["Stamp albums"]=Vm();On["Stamp albums"]=window.albumView||"assets/views/stamp-albums.jpg";pt.cams["Space Needle"]=[pt.cams["Deck to downtown"][0],new Je().setFromEuler(new Mt(.046,-2.15,0,"YXZ")).toArray(),Te.degToRad(8.5)];On["Space Needle"]=window.needleView||"assets/views/space-needle.jpg";pt.cams["Gas Works Park"]=Tm(pt.cams.Terrace[0]);On["Gas Works Park"]=window.parkView||"assets/views/gas-works-park.jpg";pt.cams["Aurora Bridge"]=Am(pt.cams.Terrace[0]);On["Aurora Bridge"]=window.auroraView||"assets/views/aurora-bridge.jpg";for(let[i,e]of Object.entries(th))pt.cams[i]=e(pt.cams.Terrace[0]),On[i]=window.westFrames?.[i]||"assets/views/"+i.toLowerCase().replaceAll(" ","-")+".jpg";var Wd=()=>fe==="Space Needle"||fe==="Gas Works Park"||fe==="Aurora Bridge"||fe in th;En["Kitchen passage"]=En.Kitchen;En["Boat at the window"]=En.Kitchen;En["Deck tree"]=En["Christmas tree"];En.Upstairs=En["Bedroom windows"];En["Picture window"]=En.Kitchen;var Zt=new os,j=new Ct(50,1,.025,800),Ft=new Ct,n0=["Union Harbor","Tender","Tender bow","Moorage","Waterline","Lakefront","West elevation","North elevation","Bird\u2019s-eye","Lake Union at night"],n4=new P(-4.2,2.11,-4.1),i4=-.5212,Eh,Lo,Ch,yt,St,pn=!1,Lt="3d",fe="Family room",Et="full",_t=!0,Yi=!1,ti=!1,ws,Uo,vn,Rh=!0;var qi=!1,i0=0;var Xd=null,Uh,Qs,s0,ji,bi,Nr,Ss=!1,ni=null,Vd=!1,Gd,Di=!1,at=null,Kt=null,Nt=null,Ki=null,Pi={value:0},r0=b1(),qd=performance.now(),Ts=()=>fe==="Front door",qa=["Kitchen","Kitchen passage"],o0=["Upstairs","Primary bedroom","Bedroom windows"],Ya=i=>i==="Office"?"Downstairs bedroom":i==="Main bath"?"Downstairs bathroom":i==="Office bedroom"?"Upstairs office / bedroom":i==="Terrace"?"Upper deck":i,a0=()=>!location.hash||location.hash==="#home-tour"?"Dock approach":["#small-bedroom","#downstairs-bedroom"].includes(location.hash)?"Office":location.hash==="#hall-walk"?"Kitchen passage":location.hash==="#dressing-room"?"Office bedroom":location.hash==="#upper-deck"?"Terrace":Io.find(i=>location.hash==="#"+i.toLowerCase().replaceAll(" ","-").replace("\u2019",""))||"Family room",Ii={},nn=[],Jt=new Set,Xe={blueHour:{value:0},hatScale:{value:js},needleDetail:{value:null},elevatorHeight:{value:gd(23)},parkDetail:{value:null},auroraDetail:{value:null},westDetail:{value:null},sunDepth:{value:null},sunVP:{value:null},harborDepth:{value:null},harborVP:{value:null},rooms:{value:null},bounds:{value:new Float32Array(v1.flat(2))},hingeAngle:Pi,eyePos:{value:j.position},bathTex:{value:null},bathPlane:{value:new he},bathVP:{value:new Ve},horizon:{value:null},isNight:{value:0},cut:{value:0},secondary:{value:0},interior:{value:0},sun:{value:new P(.26,.63,.84).normalize()},illumination:{value:null},ripples:{value:null},buildings:{value:null},reflections:{value:null},mirrorVP:{value:new Ve},timer:{value:0}},Ld=async(i,e)=>{["day","night","aurora","needle","west"].includes(i)&&e.startsWith("assets/")&&(e+="?v=westlake2");let t=await new br().loadAsync(e);t.flipY=!1,t.wrapS=t.wrapT=hr,["needle","park","aurora","west"].includes(i)?(t.wrapS=t.wrapT=li,t.anisotropy=4,Xe[i+"Detail"].value=t):i==="lights"||i==="rooms"?(t.wrapS=t.wrapT=li,t.generateMipmaps=!1,t.minFilter=en):(["day","night"].includes(i)&&(t.wrapT=li),t.anisotropy=4),Ii[i]=t},s4=async()=>{let{mesh:i,verts:e,indices:t}=pt,n=await nr(i,!0),s=0;function r(m,v,g,p=!1){let w=new m(v*g),x=new Uint8Array(w.buffer),y=x.length/v;for(let S=0;S<y;S++)for(let M=S;M<x.length;M+=y)x[M]=n[s++];if(p)for(let S=g;S<w.length;S++)w[S]+=w[S-g];return w}let o=r(Int16Array,e,3,!0),a=r(Int8Array,e,3),l=r(Int16Array,e,2,!0),c=r(Uint16Array,e,2),h=r(Uint8Array,e,3),u=r(Uint32Array,t,1,!0);if(s!==n.length)throw Error("Incomplete model");let f=new Float32Array(o.length),d=0;for(let[,,,m,,v,g,p,w]of pt.lists){let x=d+3*m;for(;d<x;d+=3)f[d]=o[d]/w+v,f[d+1]=o[d+1]/w+g,f[d+2]=o[d+2]/w+p}if(d!==f.length)throw Error("Mesh length mismatch");return{ps:f,normals:a,uv:l,st:c,colors:h,ids:u}},Ud=`
 uniform float door;uniform vec3 eyePos;uniform float hingeAngle;
 #ifdef FIR
 attribute vec3 festoon;
 varying vec3 holiday;
 #endif
 attribute vec2 lightuv; attribute vec3 incident;
 varying vec3 wp; varying vec3 norm; varying vec2 tex;
 varying vec3 vertexLight; varying vec2 atlas;
 void main(){
   wp=position;norm=normal;tex=uv/1024.;atlas=lightuv;
   if(door==1.){
     float angle=hingeAngle;
     mat2 swing=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
     vec2 hinge=vec2(-.5696712,-4.4016168);
     wp.xz=hinge+swing*(wp.xz-hinge);
     norm.xz=swing*norm.xz;
   }
   if(door==3.){
     // On the upper floor keep the pane open across the width of the walkable threshold.
     vec3 nearest=position.y>2.65?vec3(clamp(eyePos.x,-6.83,-6.19),4.22,-4.375):vec3(-6.42,1.48,-1.45);
     float opening=1.-smoothstep(.34,1.08,distance(eyePos,nearest));
     if(wp.x> -6.86)wp.x-=opening*.829;
   }
   #ifdef FIR
   holiday=festoon;
   #endif
   vertexLight=incident;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,r4="varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}";function o4(i){let e=0,t=[];for(let[n,s,r,o]of pt.lists){let a=pt.mats[r];if(n===22&&a.name.startsWith("zzz Light ")){if(o%81!==0)throw Error("Fir bulb topology changed");for(let l=e;l<e+o;l+=81){let h=new dn().setFromArray(i.subarray(l*3,(l+81)*3)).getCenter(new P);t.push([h.x,h.y,h.z,...a.emissiveFactor])}}e+=o}return t}function a4(i,e){let t=i.attributes.position.array,n=new Float32Array(t.length);for(let s=0;s<t.length;s+=3){let r=t[s],o=t[s+1],a=t[s+2];for(let l=0;l<e.length;l++){let c=e[l],h=c[1]-o;if(Math.abs(h)>.278)continue;let u=c[0]-r,f=c[2]-a,d=u*u+h*h+f*f;if(d>.074)continue;let m=.00261*(1-d/.074)/(46e-5+d);n[s]+=m*c[3],n[s+1]+=m*c[4],n[s+2]+=m*c[5]}}i.setAttribute("festoon",new st(n,3))}function l4(i){let e=new ht;e.setAttribute("position",new et(i.flatMap(s=>s.slice(0,3)),3)),e.setAttribute("spark",new et(i.flatMap(s=>s.slice(3)),3));let t=new Ne({uniforms:{isNight:Xe.isNight,height:{value:800}},depthTest:!0,depthWrite:!1,transparent:!0,blending:xa,blendSrc:vo,blendDst:vo,blendEquation:ki,vertexShader:`
     attribute vec3 spark;varying vec3 tint;uniform float height;
     void main(){
       vec4 p=modelViewMatrix*vec4(position,1.);
       p.z+=.012;
       tint=spark;
       gl_PointSize=clamp(height*.091*projectionMatrix[1][1]/max(.045,-p.z),2.,224.);
       gl_Position=projectionMatrix*p;
     }`,fragmentShader:`
     varying vec3 tint;uniform float isNight;
     void main(){
       vec2 d=gl_PointCoord-.5;
       float r=length(d)*2.;
       float bloom=.84*exp(-19.*r)+.39*exp(-5.2*r)+.09*exp(-3.*r*r);
       float bright=1.-smoothstep(.025,.067,r);
       vec3 halo=mix(.055,.89,isNight)*(bloom*pow(tint,vec3(.65))+vec3(bright*.74));
       gl_FragColor=vec4(halo,0.);
     }`}),n=new fr(e,t);n.name="Fir | Glints",n.userData.group=22,n.renderOrder=4,n.onBeforeRender=s=>{t.uniforms.height.value=s.getRenderTarget()?.height||s.domElement.height},Zt.add(n),nn.push(n)}function c4({ps:i,normals:e,uv:t,st:n,colors:s,ids:r},o,a,l){if(l.length!==2016*60*6*4)throw Error("Incomplete daylight map");let f=new Uint8Array(l.length);for(let R=0;R<6;R++)for(let D=0;D<60;D++)for(let k=0;k<36;k++){let z=224*(k+36*(D+60*R)),L=224*(R%2+2*(k+36*(Math.floor(R/2)+3*D)));f.set(l.subarray(z,z+224),L)}let d=new lo(f,112,108,60);d.minFilter=d.magFilter=en,d.needsUpdate=!0,Xe.daylight={value:d};let m=new Ns(a,1024,2048,Mo);m.minFilter=m.magFilter=en,m.needsUpdate=!0,Xe.transfer={value:m};let v=new Ns(new Uint8Array([255,255,255,255]),1,1);v.needsUpdate=!0,Xe.illumination.value=Ii.lights,Xe.rooms.value=Ii.rooms||v;let g=gi+g1+O1.replace("// FINISHES",V1),p=pt.mats.map((R,D)=>{let k=R.pbrMetallicRoughness,z=k.baseColorFactor||[1,1,1,1],L=D===5||z[3]<1,F={...Xe,door:{value:0},image:{value:Ii[D]||v},id:{value:D},alpha:{value:z[3]},base:{value:new P(...z)},metal:{value:R.name==="Wool carpet"?0:Math.min(1,k.metallicFactor??1)},rough:{value:k.roughnessFactor??1},glow:{value:R.name==="zzzzzz Pool water"?-3:R.name==="zzzzz Seattle desktop"?-2:R.name==="z Reflecting windows"?-.36:R.name==="z Linen shade"?-.54:R.name==="z Deep window"?-.093:R.emissiveTexture?0:R.emissiveFactor?1:0},artGain:{value:R.extras?.art_gain||0},outdoor:{value:R.name.startsWith("z ")?1:0},cedar:{value:D>=21&&D<=25?1:0},wood:{value:[10,13,16,26,31,32,35,36,37,42].includes(D)||D>=21&&D<=25?1:0},cloth:{value:[17,43,47,48,49,50,57,66,67,68,72,73,74,75,76,84,86,88,95,100].includes(D)||D>=101&&D<=113||R.name==="zz Navy outdoor cushions"?1:0}};return new Ne({uniforms:F,transparent:L,side:D===5?qn:Gt,depthWrite:!L,vertexShader:Ud,fragmentShader:g})}),w=o4(i);l4(w);let x=M1(Xe),y=0,S=0;for(let[R,D,k,z,L]of pt.lists){let N=function(O,q,ue,Me=!1){F.setAttribute(O,new st(q.subarray(ue*y,ue*(y+z)),ue,Me))};if(D==="North shore | Waterfront apartments"||D.startsWith("Eastlake | Hillside block")||k1(D,k)||k===60&&(D==="Kitchen | Sink & taps"||D.startsWith("Vanity | Basin and fittings"))){y+=z,S+=L;continue}if(R===19&&T1(D,i,y,z),R===20){let O=D==="Tender | Painter and spring line";for(let q=3*y;q<3*(y+z);q+=3)i[q+1]-=.056*(O?Te.smoothstep(-i[q],8.81,9.13):1)}let F=new ht;if(N("position",i,3),N("normal",e,3,!0),N("uv",t,2),N("lightuv",n,2,!0),N("incident",s,3,!0),F.setIndex(new st(r.subarray(S,S+L),1)),F.computeBoundingSphere(),D==="Family | Books and stationery"&&!sm(F,k)){y+=z,S+=L;continue}if(D==="Kitchen | Sink & taps"&&k===29){let O=[];for(let q=0;q<L;q+=3)F.attributes.position.getY(F.index.getX(q))<.8&&O.push(F.index.getX(q),F.index.getX(q+1),F.index.getX(q+2));F.setIndex(O)}R===19&&x.gather(D,k,F);let G=p[k];k===5&&D.endsWith("\xB7 south | Glazing")&&(G=r0.register(F,G)),D==="Kitchen | Things on the breakfast bar"&&k===140&&xm(F,G);let Z=0;if(R===22){a4(F,w);let O=pt.mats[k],q=O.name.startsWith("zzz Light ");G=new Ne({defines:{FIR:1},vertexShader:Ud,fragmentShader:g,side:Gt,uniforms:{...G.uniforms,bulb:{value:q?1:0},leaf:{value:O.name.startsWith("zzz Fir ")?1:0}}})}D.startsWith("Front door |")&&(Z=1),D.startsWith("Vestibule |")&&(Z=2),(D==="Dining \xB7 west | Glazing"||D==="Upper \xB7 west | Glazing")&&k===5&&(Z=3),Z&&(G=new Ne({vertexShader:Ud,fragmentShader:g,side:G.side,transparent:G.transparent,depthWrite:G.depthWrite,uniforms:{...G.uniforms,door:{value:Z}}}));let H=new Ge(F,G);H.name=D,H.userData.group=R,Z===1&&(H.frustumCulled=!1),Zt.add(H),nn.push(H),y+=z,S+=L}let M=x.finish(),E=A1(Xe);Zt.add(E),nn.push(E);for(let R of U1(Xe))Zt.add(R),nn.push(R);M&&(Zt.add(M),nn.push(M));for(let R of F1(Xe))Zt.add(R),nn.push(R);for(let R of B1(p))Zt.add(R),nn.push(R);for(let R of mm(Xe,Ii.magnetFaces))Zt.add(R),nn.push(R);for(let R of rm(p))Zt.add(R),nn.push(R);for(let R of Wm(Xe))Zt.add(R),nn.push(R);let A=(R,D,k,z,L,F,N,G,Z,H)=>{let O=new Zn((D-R)*.3048,(F-L)*.3048,(z-k)*.3048);O.translate(-(R+D)*.1524,(L+F)*.1524,-(k+z)*.1524);let q=O.getAttribute("position"),ue=O.getAttribute("normal"),Me=new Float32Array(q.count*3);for(let le=0;le<q.count;le++){O.attributes.uv.setXY(le,(q.getX(le)+q.getZ(le))*768,q.getY(le)*-486);let oe=new P().fromBufferAttribute(ue,le);Me[3*le]=Math.sqrt(Z*(.86+.18*oe.y)),Me[3*le+1]=Math.sqrt(H*Math.max(oe.dot(Xe.sun.value),0)),Me[3*le+2]=.17}O.setAttribute("incident",new st(Me,3)),O.setAttribute("lightuv",new st(new Float32Array(q.count*2),2));let K=new Ge(O,p[N]);K.userData.group=G,K.name="Joinery",nn.push(K),Zt.add(K)};A(27.09,27.34,4.625,4.87,-.07,10.62,26,4,.31,.76);for(let R=0;R<18;R++){let D=13.76+R*.164;A(25.001,25.043,D,D+.157,3.025,3.175,39,8,.115,0)}for(let R=0;R<3;R++){let D=25.011+R*.17;A(D,D+.162,16.693,16.727,3.025,3.175,39,8,.115,0)}ws=new Ge(new xr(580,48,32),new Ne({side:mn,depthWrite:!1,uniforms:Xe,vertexShader:r4,fragmentShader:gi+`
 void main(){
    vec3 dir=normalize(wp-cameraPosition);
    vec3 col=environment(dir,cameraPosition.y-lakeY);
    // Capture incident radiance at half scale in square-root space.
    if(secondary>2.5)col*=mix(.54,.91,interior)*(1.-.41*isNight);
    gl_FragColor=vec4(col*(1.+.043*interior),1.);
 }`})),ws.renderOrder=-3,ws.frustumCulled=!1,Ch=new At(1080,720,{depthBuffer:!0,generateMipmaps:!0,minFilter:sn}),Xe.reflections.value=Ch.texture,Eh=new At(1050,710,{depthBuffer:!0}),Lo=new At(1080,720,{depthBuffer:!0,samples:Math.min(4,yt.capabilities.maxSamples)}),Gd=_1(Lo),Xe.buildings.value=Gd.texture;let b=new Ns(o,512,512,Mo);b.wrapS=b.wrapT=hr,b.magFilter=en,b.minFilter=sn,b.generateMipmaps=!0,b.anisotropy=4,b.needsUpdate=!0,Xe.ripples.value=b,Uo=new Ge(new mt(2,2),new Ne({uniforms:Xe,defines:{WEST_WATER:1},vertexShader:`
 uniform mat4 rayTransform;
 varying vec2 coords;varying vec3 wp;
 void main(){
   vec2 ndc=position.xy;
   coords=ndc*.5+.5;
   wp=(rayTransform*vec4(ndc,0.,1.)).xyz;
   gl_Position=vec4(ndc,0.,1.);
 }`,fragmentShader:gi+La+sh,depthTest:!1,depthWrite:!1})),Xe.rayTransform={value:new Ve},Uo.frustumCulled=!1,Zt.add(ws);let _=nn.find(R=>R.name==="Roof | Exposed pine"),T=new Ge(_.geometry,new Ne({uniforms:{...Xe,roomDepth:{value:Lo.depthTexture}},depthTest:!1,depthWrite:!1,transparent:!0,blending:xa,blendSrc:Jl,blendDst:vo,vertexShader:`
     uniform vec3 sun;
     varying vec4 clip;
     varying vec3 wp;
     varying float facing;
     void main(){
       wp=position;
       facing=max(0.,dot(normal,vec3(sun.x,-sun.y,sun.z)));
       clip=projectionMatrix*viewMatrix*vec4(wp,1.);
       gl_Position=clip;
     }`,fragmentShader:gi+La+G1}));T.name="Lake | Reflected sunlight",Uo.add(T)}var h4=[{plane:-11.431*.3048,sign:-1,disc:new ui(new P(-11.431,5.35,-25.94).multiplyScalar(.3048),.42)},{plane:-15.469*.3048,sign:1,disc:new ui(new P(-15.469,14.37,-26.79).multiplyScalar(.3048),.54)}],W1=new as,u4=new Ve;function d4(){let{x:i,y:e}=j.position;Xe.bathPlane.value.set(0,0),Xe.bathTex.value=null;let{plane:t,sign:n,disc:s}=h4[e>2.8?1:0];if((i-t)*n<.001||s.center.distanceToSquared(j.position)>91||(W1.setFromProjectionMatrix(u4.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse)),!W1.intersectsSphere(s)))return;Xe.bathPlane.value.set(t,n);let r=j.getWorldDirection(new P);Ft.position.copy(j.position),Ft.position.x=t*2-i,r.x*=-1,Ft.up.set(0,1,0).applyQuaternion(j.quaternion),Ft.up.y*=-1,Ft.up.z*=-1,Ft.lookAt(r.add(Ft.position)),Ft.projectionMatrix.copy(j.projectionMatrix),Ft.updateMatrixWorld(),Xe.bathVP.value.multiplyMatrices(Ft.projectionMatrix,Ft.matrixWorldInverse),ws.visible=!1,Xe.secondary.value=2,yt.setRenderTarget(Eh),yt.render(Zt,Ft),yt.setRenderTarget(null),Xe.bathTex.value=Eh.texture,Xe.secondary.value=0}function f4(){if(!_t||Et!=="full"||["Tender","Tender bow","Union Harbor"].includes(fe))return;let i=j.position.clone().sub(St.target),e=Math.hypot(i.x,i.z);if(e<.05)return;let t=Te.smoothstep(-i.z/e,.27,.88),n=Te.smoothstep(i.x/e,.34,.95)*Te.smoothstep(-i.z/e,-.76,-.22),s=Math.max(t*.71,n*.535,fe==="Bird\u2019s-eye"?.69:0);if(s>0&&i.y/e<Math.tan(s)){let r=i.length(),o=r*Math.cos(s)/e;i.x*=o,i.z*=o,i.y=r*Math.sin(s),j.position.copy(St.target).add(i),j.lookAt(St.target)}}var Ph=()=>fe==="Moorage"&&Et==="full"&&Lt==="3d";function p4(){let i=J("homePin");if(!Ph()){i.hidden=!0;return}let e=Yt(15,12.6,18.7).project(j),t=(e.x+1)*innerWidth*.5,n=(1-e.y)*innerHeight*.5;i.hidden=Math.abs(e.z)>1||t<9||t>innerWidth-9||n<23||n>innerHeight-23,!i.hidden&&(i.classList.toggle("right",t<135),i.style.left=t+"px",i.style.top=n+"px")}function l0(i){if(r0.render(yt,Zt,ws,Xe,i),!bi?.active){let e=i.getWorldDirection(new P);Ft.position.copy(i.position),Ft.position.y=i4*2-i.position.y,e.y*=-1,Ft.up.set(0,1,0).applyQuaternion(i.quaternion),Ft.up.x*=-1,Ft.up.z*=-1,Ft.lookAt(e.add(Ft.position)),Ft.projectionMatrix.copy(i.projectionMatrix),Ft.updateMatrixWorld(),Xe.mirrorVP.value.multiplyMatrices(Ft.projectionMatrix,Ft.matrixWorldInverse),ws.visible=!0,Xe.secondary.value=1,yt.setRenderTarget(Ch),yt.render(Zt,Ft),yt.setRenderTarget(null),ws.visible=!1,Xe.secondary.value=0}Xe.rayTransform.value.extractRotation(i.matrixWorld).multiply(i.projectionMatrixInverse),yt.setRenderTarget(Lo),yt.setClearColor(0,0),yt.render(Zt,i),yt.setRenderTarget(null),Gd.render(yt,i)}function m4(i){let e=Et,t={isNight:1,blueHour:0,interior:0,horizon:Ii.night,eyePos:i.position,bathTex:null},n={};e!=="full"&&Ih("full");for(let s in t)n[s]=Xe[s].value,Xe[s].value=t[s];try{l0(i)}finally{for(let s in n)Xe[s].value=n[s];e!=="full"&&Ih(e)}}function Hd(){if(!pn||Lt!=="3d")return;f4();let{x:i,y:e,z:t}=j.position;Xe.blueHour.value=Yi?1-Te.smoothstep(Math.hypot(i+8.12,t-.279,e-1.07),3.8,7.6):0;let n=!_t&&i<.03&&i>-8.36&&t<0&&t>-9.05&&!(i<-5.8&&t>-1.49)&&!(e>3.35&&t>-4.41&&i<-5.71);if(Xe.interior.value=n?1:0,!_t&&e>3.35&&i<-5.88&&i>-8.25&&t>-5.1&&t<-3.6&&(Xe.interior.value=Te.smoothstep(-t,3.94,4.94)),!_t&&i>-1.46&&t<-3.17&&t>-6.04&&e<2.65){let r=Te.smoothstep(t,-4.89,-4.015);Xe.interior.value=Te.smoothstep(-i,.065,.672)*r}j.updateMatrixWorld(),p4();let s=$t()||Za()&&i>0;if(ni?.locate(!_t&&Et==="full"&&!Nt&&!bi?.active,fe,s),d4(),Et==="full"){l0(j),yt.render(Uo,j);return}yt.render(Zt,j)}function Ut(){Rh=!0,i0=performance.now()}function kh(){if(!pn)return;ni?.resize(),ji?.resize();let i=Math.max(innerWidth,1),e=Math.max(innerHeight,1),t=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(345e4/(i*e)));yt.setPixelRatio(t),yt.setSize(i,e,!1);let n=Math.min(1600,Math.ceil(i*t*.85));if(Lo.setSize(Math.floor(i*t),Math.floor(e*t)),Eh.setSize(Math.min(1050,n),Math.max(1,Math.round(Math.min(1050,n)*e/i))),Ch.setSize(n,Math.max(1,Math.round(n*e/i))),j.aspect=i/e,bi?.active)return bi.resize();if(["Christmas tree","Deck tree"].includes(fe))j.zoom=Math.min(.889,Math.max(.586,j.aspect*1.07));else if(_t){if(j.zoom=Math.min(1,j.aspect/1.38),Et==="full"&&fe==="Bird\u2019s-eye")j.zoom=Math.min(.78,j.aspect/1.145);else if(Et==="full"&&fe==="Moorage"){let s=j.aspect<.89;if(s!==Vd){let o=j.position.clone().sub(St.target);o.applyAxisAngle(new P(0,1,0),(s?1:-1)*.435),j.position.copy(St.target).add(o),Vd=s,St.update()}let r=1-Math.max(0,(s?122:102)/e-.132);j.zoom=(s?Math.min(.9,j.aspect/.46):Math.min(.945,j.aspect/.98))*Math.max(.68,r)}}else fe==="Aurora Bridge"&&!Nt?j.zoom=Math.min(1,j.aspect/.8):fe===mi&&!Ki?j.zoom=Math.min(1,j.aspect/1.25):fe==="Dock connections"?j.zoom=Math.min(1,j.aspect/1.228):["Fairview dock","Dock approach"].includes(fe)?j.zoom=Math.min(1,j.aspect/.99):["Kitchen","Kitchen passage","Galley","Downstairs hall","Main bath","Office","Upstairs","Office bedroom","Living room overlook","iMac desk","Primary bedroom","Bedroom windows","Terrace","Boat at the window","Upper bath","Shower","Bedroom closet","Marina","Stair landing"].includes(fe)?j.zoom=h0(fe):fe==="Union Harbor close-up"?j.zoom=Math.min(1,j.aspect/1.52):fe==="Refrigerator magnets"?j.zoom=Math.min(1,j.aspect/1.44):fe===Fr||fe==="Homework note"?j.zoom=Math.min(1,j.aspect/.72):fe==="Candy dish"?j.zoom=Math.min(1,j.aspect/1.15):fe==="Dining room"?j.zoom=Math.min(1,j.aspect/.7):fe==="Belize keepsake"?j.zoom=Math.min(1,j.aspect/.67):fe==="School project"?j.zoom=Math.min(1,j.aspect/.66):fe==="Grinch"?j.zoom=Math.min(1,j.aspect/.68):fe==="Stamp albums"?j.zoom=Math.min(1,j.aspect/1.24):fe==="Piano"?j.zoom=Math.min(1,j.aspect/.88):fe==="Family room"?j.zoom=Math.min(1,j.aspect/1.363):$t()?j.zoom=Kd():Ts()?j.zoom=Math.min(innerHeight<540?.85:.954,j.aspect/.84):fe==="Buddha"&&(j.zoom=Math.min(.91,j.aspect/1.17));if(["Terrace","Deck to downtown","Lake windows","Marina","Picture window","Boat at the window","Window sofa"].includes(fe)){let s=Te.degToRad(fe==="Boat at the window"?47:42);j.zoom=Math.max(j.zoom,j.aspect*Math.tan(Te.degToRad(j.fov*.5))/Math.tan(s))}j.updateProjectionMatrix(),Ut()}function Yd(){Xe.isNight.value=Yi?1:0,Xe.horizon.value=Yi?Ii.night:Ii.day,J("time").textContent=Yi?"Daylight":"Night",J("time").setAttribute("aria-pressed",String(Yi)),Ut()}function Ih(i){Et=i,ni?.placement(Et);let e=Et==="main"?[3,4,5,6,10]:Et==="upper"?[1,2,4,5,7,8,9]:[];for(let t of nn){let n=t.userData.group;t.visible=n>=13?Et==="full":!e.includes(n)&&!(Et==="upper"&&(n===6&&!t.name.startsWith("Terrace")||n===3&&t.name.startsWith("Stairs")))}Xe.cut.value=Et==="full"?0:1,ws.visible=!1,Zt.background=Et==="full"?null:new ot(14411494),document.querySelectorAll("[data-floor]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.floor===Et)))}function X1(i){if(i==="full")return jt(fe);Ih(i);let e=Et==="main"?1.4:3.72;St.minDistance=6.4,St.maxDistance=38,St.maxPolarAngle=Math.PI*.505,St.target.set(-4.2,e,-4.4),j.position.set(1,e+(Et==="upper"?15:19),1.4),j.fov=45,j.zoom=1,St.update(),kh(),Cn()}function jt(i){if(i==="Space Needle"&&(qd=performance.now()),ji?.close(),Qs?.close(),bi?.close(),Nt=Ki=null,tn.style.cursor="",ni?.restore(),Zi(),at=null,Di=!1,Pi.value=0,fe=i,Lh.value=i,Ss=!1,Jt.clear(),vn=null,ti=!1,_t=n0.includes(i),pn){Ih("full"),Yi=i==="Christmas tree"||i.endsWith("at night")||Xd===!0,Yd();let[e,t,n]=pt.cams[i];if(j.position.fromArray(e),kr=i==="Stair landing"||i==="Landing bookcase"?Jd(-e[0]/.3048,-e[2]/.3048):e[1]>3?9.1:0,j.quaternion.fromArray(t),j.fov=n*180/Math.PI,j.zoom=1,j.near=_t?.365:["Marina","Union Harbor close-up"].includes(i)?.18:.025,St.enabled=_t&&Lt==="3d",_t){if(Vd=!1,St.maxDistance=["Moorage","Union Harbor"].includes(i)?215:38,St.maxPolarAngle=["Moorage","Union Harbor"].includes(i)?Math.PI*.39:Math.PI*.505,St.minDistance=i==="Union Harbor"?34:i==="Moorage"?23:["Tender","Tender bow"].includes(i)?1.82:i==="Bird\u2019s-eye"?15:6.4,St.target.copy(n4),["Union Harbor","Tender","Tender bow","Moorage","Bird\u2019s-eye","Waterline","Lakefront","West elevation","North elevation"].includes(i)){let s=new P(0,0,-1).applyQuaternion(j.quaternion),o=({"Union Harbor":3.4,Tender:.79,"Tender bow":-.58,Moorage:5.84,"Bird\u2019s-eye":4.4,Waterline:6.33,Lakefront:7.1,"West elevation":7.54,"North elevation":7.26}[i]*.3048-j.position.y)/s.y;St.target.copy(j.position).addScaledVector(s,o)}i==="Lake Union at night"&&St.target.set(-5.02,2.36,-4.02),St.update()}kh(),["Deck to downtown","Downtown at night"].includes(i)&&_m(j)}Cn()}function Cn(){let i=ja(),e=!!(ke||at)?.paused;document.body.classList.toggle("touring",i||$t()),document.body.classList.toggle("paused",e),document.body.classList.toggle("atDock",$t()),J("guide").hidden=!i||!!Nt,J("pause").textContent=e?"Resume":"Pause",J("resumeTour").hidden=!Ln||i||qi||!!Nt,Ln&&(J("resumeAt").textContent=Ya(Ln.destination),J("resumeLabel").textContent=Ln.journey||Ln.tour.shortcut||Ln.tour.hallOnly?"Resume walk":"Resume tour"),J("continueWalk").hidden=qi||!!Nt||!i&&!Ln,J("continueWalk").textContent=i?e?"Resume walk":"Continue walk":J("resumeLabel").textContent,J("tour").textContent=i||Ln?"Restart from dock":"Guided tour";let t=Lt==="gallery";J("zoomOut").hidden=!Nt&&fe!==mi||t,J("findHome").hidden=t||!!Nt||!["Westlake marinas","Queen Anne Hill"].includes(fe);let n=["Stamp albums","Living room","Window sofa","Family room"].includes(fe)&&!Za();J("browseStamps").hidden=!n,J("pickPen").hidden=t||!n,J("ringBell").hidden=fe!==Fr,J("playPiano").hidden=t||!["Piano","Family room"].includes(fe);let s=Ph(),r=$t();J("newYear").hidden=!pn||t,J("newYear").classList.toggle("featured",["Space Needle","Deck to downtown","Downtown at night","Terrace"].includes(fe)),document.body.classList.toggle("moorage",s),J("homePin").hidden=!s,J("dockWelcome").hidden=!(r||s),J("pierWalk").hidden=!s,J("dockTour").hidden=!r,J("dockTitle").textContent=s?"Eastlake \xB7 Fairview Ave E":"Dox #16",J("dockHint").textContent=s?"16 homes on the dock \xB7 Drag to orbit":"Drag to look \xB7 Tap the door to enter",t&&(J("pickup").hidden=!0),J("tree").hidden=t||fe==="Christmas tree",J("portrait").hidden=fe!=="Christmas tree"&&fe!=="Deck tree",J("portrait").textContent=Ss?"Wide view":"Tree portrait",document.body.classList.toggle("verticalPhoto",t&&(Ss||ti&&["Deck tree","Christmas tree"].includes(fe))),J("tour").hidden=qi,J("hall").hidden=qi||t||ke?.hallOnly===!0,J("upstairs").hidden=fe==="Upstairs"||t,J("kitchen").hidden=fe==="Kitchen"||t;let o=t&&ti&&En[fe]===En.Kitchen;document.body.classList.toggle("wide",o),o||(document.body.classList.remove("enlarged"),J("photoWrap").scrollLeft=0),J("mode").setAttribute("aria-pressed",String(t)),document.body.classList.toggle("photos",t),J("floors").hidden=!_t||t,J("family").hidden=fe==="Family room"||t,J("study").hidden=!En[fe],J("study").textContent=ti?"Blender render":"Original photo",J("front").hidden=t||Ts(),J("door").hidden=t||!Ts()||!!at||r,J("door").disabled=!!at,J("door").textContent=Di?"Close door":"Open door",J("door").setAttribute("aria-pressed",String(Di));let a=o0.includes(fe),l=qa.includes(fe);J("walk").hidden=t||i||!a&&!l&&!_t&&!Ts()&&fe!=="Buddha"&&!["Dock approach","Fairview dock"].includes(fe),J("walk").textContent=a?"Walk onto deck":l?"Walk into kitchen":"Walk inside",J("exterior").hidden=s||t,J("exterior").textContent="Moorage",J("mode").hidden=qi,J("mode").textContent=t?"Back to 3D":"Saved views",J("time").hidden=t,J("reset").hidden=t||i||r,J("hereName").textContent=Ya(fe),xh(),J("pad").hidden=t||_t,J("hint").textContent=Ts()&&!t?"Click the door to open or close \xB7 WASD to walk \xB7 Hold Shift to pan":t?ti?o?"Tap the panorama to enlarge":fe==="Family room"?"Family photograph":"Reference photograph":"Blender render":Et!=="full"?"Double-click a room to enter":_t?"Drag to orbit \xB7 Scroll to zoom":"Drag to look \xB7 WASD or arrows to walk \xB7 Hold Shift to pan",!t&&Nt?J("hint").textContent="Drag to pan \xB7 Click again or press Esc to zoom out":fe==="Stamp albums"?J("hint").textContent=t?"Select Stamp albums to browse the collection":"Tap a book, pen or notepad \xB7 Drag to look around":!t&&fe==="School project"?J("hint").textContent="Tap the sculpture to pick it up \xB7 Drag to look around":!t&&fe==="Grinch"?J("hint").textContent="Tap the Grinch to pick him up \xB7 Drag to look around":!t&&fe==="Candy dish"?J("hint").textContent="Tap the dish to pick it up \xB7 Drag to look around":!t&&fe==="Belize keepsake"?J("hint").textContent="Tap the bird to pick it up \xB7 Drag to look around":fe===Fr||!t&&qa.includes(fe)?J("hint").textContent=t?"Tap the bell to ring it":"Tap the bell to ring it \xB7 Drag to look around":!t&&fe==="Piano"?J("hint").textContent="Select the piano to play \xB7 Drag to look around":!t&&fe==="Aurora Bridge"?J("hint").textContent="Click the Aurora Bridge to zoom in \xB7 Drag to look":!t&&fe==="Gas Works Park"?J("hint").textContent="Click Gas Works Park to zoom in \xB7 Drag to look":!t&&fe===mi?J("hint").textContent="Floating home on Westlake \xB7 Tap the house to zoom out":!t&&fe in th?J("hint").textContent="Drag to explore the shore \xB7 Scroll to zoom":!t&&["Deck to downtown","Downtown at night","Space Needle"].includes(fe)&&(J("hint").textContent="Click the Space Needle to zoom in \xB7 Drag to look"),t&&(J("photo").src=ti?En[fe]:Ss?En["Tree portrait"]:On[fe],J("photo").alt=fe===Fr?"A brass ship\u2019s bell above the green notes. Tap to ring it.":fe==="Refrigerator magnets"?"Yay! Science!, Yay! Geeks!, a sea turtle photo, a spotted turtle and a pink owl on the refrigerator":fe==="Homework note"?gm:(ti?"Original photograph of ":Wd()?"View from the deck of ":"Blender render of ")+fe)}function kd(i){jt(Io[(Io.indexOf(fe)+i+Io.length)%Io.length])}var Th={w:"up",a:"left",s:"down",d:"right",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right"};function g4(i){if(!pn||Lt!=="3d"||!_t||Et==="full")return;let e=new he(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),t=new Mn;t.setFromCamera(e,j);let n=Et==="upper",s=new In(new P(0,1,0),n?-2.774:0),r=t.ray.intersectPlane(s,new P);if(!r)return;let o=-r.x/.3048,a=-r.z/.3048,l=n?["Upper bath","Shower","Bedroom closet","Upstairs","Primary bedroom","Office bedroom","Living room overlook","iMac desk","Bedroom windows","Terrace"]:["Front door","Entry hall","Family room","Piano","Window sofa","Lake windows","Living room","Dining room","Kitchen","Kitchen passage","Galley","Picture window","Boat at the window","Marina","Union Harbor","Christmas tree","Deck tree","Downstairs hall","Main bath","Office","Deck to downtown"],c=null,h=1/0;for(let f of l){let[d]=pt.cams[f],m=Math.hypot(d[0]-r.x,d[2]-r.z);m<h&&(h=m,c=f)}if(h>3.25)return;let u=m0(o,a,n);jt(c),u&&(j.position.x=r.x,j.position.z=r.z),Ut()}function q1(){at||Ts()&&J("door").disabled||(Di=!Di,Cn(),Ut())}var Yt=(i,e,t)=>new P(-i*.3048,t*.3048,-e*.3048),c0=()=>[244,232,220,208,196,184,172,160,148,136,124,112,99,88,77,65,54,43,35,29].map(i=>Yt(-5.15,i,5.12));function v4(){if(cn.matches)return Xi(!1,!0);jt("Fairview dock");let[,i,e,t,n,s,r]=jd()[0].keys[0],o=new Kn([j.position.clone(),...c0(),Yt(-4.68,27.7,4.99),Yt(-3.89,26.48,4.77),Yt(i,e,t)]),a=new Je().setFromEuler(new Mt(Te.degToRad(s),Te.degToRad(n),0,"YXZ"));at={elapsed:0,path:o,arrival:{initial:j.quaternion.clone(),look:a,fov:r,startFov:j.fov}},Fh(),Cn(),Ut()}function x4(i){if(i>=44e3||cn.matches)return Xi(!1,!0);let{path:e,arrival:t}=at,n=44e3-i,s=n>2e3?i/43e3:1-n*n/(4e3*43e3),r=Te.smoothstep(i,39600,44e3);j.position.copy(e.getPointAt(s)),j.quaternion.slerpQuaternions(t.initial,t.look,r),j.zoom=Te.lerp(Math.min(1,j.aspect/.99),Kd(),r),j.fov=Te.lerp(t.startFov,t.fov,r),j.updateProjectionMatrix(),Ut()}function y4(){let i=Pi.value,e=fe==="Fairview dock",t=e||fe==="Dock approach"||fe==="Moorage"||fe==="Bird\u2019s-eye";jt(e?"Fairview dock":t?"Dock approach":"Front door"),Pi.value=i;let n=j.position.clone(),s=t?[Yt(-5.04,22.3,4.96),Yt(-4.94,19.14,4.87),Yt(-4.37,17.43,4.78),Yt(-2.8,16.776,4.69),Yt(-.04,16.785,4.62),Yt(1.85,16.87,4.55)]:[];e&&s.unshift(...c0(),Yt(-5.15,26.25,5.12));let r=new Kn([n,...s,Yt(2.965,16.605,4.45),Yt(3.16,14.884,4.66),Yt(3.23,13.3,4.72),Yt(3.655,12.57,4.74),Yt(4.45,12.33,4.75),Yt(5.9,12.32,4.75),Yt(7.33,12.11,4.76),Yt(8.48,11.21,4.76)]);at={elapsed:0,path:r,fov:j.fov,initialZoom:j.zoom,dock:t,fromShore:e,offset:e?(252.89-26.25)*.3048/r.getLength():0},Di=!t||i>.5,Fh(),Cn(),Ut()}function Zd(i,e=!1){let{dock:t,fromShore:n,offset:s}=at;at.elapsed+=i*1e3;let r=at.arrival?44e3:n?55400:t?11400:5600,o=e?r:Math.max(0,at.elapsed-260);if(J("duration").style.transform="scaleX("+Math.min(o/r,1)+")",at.arrival)return x4(o);let a=n?44e3:0,l=cn.matches?1:Te.clamp((o-a)/(t?11400:5600),0,1),c=n?l+l*l-l*l*l:l*l*(3-2*l),h=cn.matches?1:n?Te.smoothstep(o,0,a):0;j.position.copy(at.path.getPointAt(s*(n?cn.matches?1:Math.min(1,o/a):0)+(1-s)*c));let u=(d,m)=>Te.smoothstep(c,d,m),f=t?2.826+(n?.315*(1-Te.smoothstep(o,a-3900,a+400)):0)-1.258*u(.135,.371)+1.515*u(.47,.659)-1.506*u(.684,.811)+1.354*u(.845,1):3.042-1.471*u(.318,.637)+1.36*u(.683,1);t&&c>.495&&(Di=!0),j.rotation.set(-.09+.062*Te.smoothstep(c,.05,.68),f,0,"YXZ"),j.zoom=Te.lerp(at.initialZoom,1,t?u(.38,.97):u(.05,.96)),j.fov=t?at.fov+(n?17.8*h:0)+24*u(.08,.55)-14.5*u(.775,1):Te.lerp(at.fov,69,u(.13,.88)),j.updateProjectionMatrix(),l>=1&&(at=null,Di=!1,fe="Living room",Lh.value=fe,j.zoom=1,j.updateProjectionMatrix(),Cn()),Ut()}function jd(i="Primary bedroom"){let e=(r,o)=>{let[a,l,c]=pt.cams[r],h=new Mt().setFromQuaternion(new Je().fromArray(l),"YXZ");return[o,-a[0]/.3048,-a[2]/.3048,a[1]/.3048,h.y*180/Math.PI,h.x*180/Math.PI,c*180/Math.PI]},t=[];function n(r,o,a,l=[],c=!1){let h=e(r,a),u=[...l,h];for(let f=1;f<u.length;f++){let d=u[f][4]-u[f-1][4];u[f][4]-=360*Math.round(d/360)}t.push({name:r,cut:c,keys:u,duration:a,total:a+o})}let s=[0,-3.36,24.96,4.6,152.35,-9.1,50];return t.push({name:"Front door",dock:!0,keys:[s],duration:0,total:0}),n("Living room",1.85,12.84,[[...s],[1.2,-3.48,24.78,4.66,148,-8,52],[2.95,-4.46,21.18,4.7,142,-9,62],[4.38,-4.13,17.68,4.66,116,-11,70],[5.92,-1.073,16.85,4.57,113,-13,73],[7.28,1.93,16.89,4.45,149,-11,80],[8.1,3.036,16.47,4.48,177,-5,80],[9.5,3.22,13.16,4.72,147,-5,76],[10.46,4.49,12.32,4.8,95,-4,73],[11.5,6.802,12.08,4.8,127,-4,71]]),t.at(-1).entry=!0,n("Family room",3.3,0,[],!0),n("Kitchen",4.45,3.65,[e("Family room",0)]),n("Kitchen passage",1.45,2.74,[e("Kitchen",0),[1.32,18.96,8.38,4.83,-9,-7,66]]),n("Galley",3.95,8.08,[e("Kitchen passage",0),[1.84,16.94,14.56,4.79,1,-9,66],[3.06,16.94,17.72,4.77,19,-9,68],[4.35,17.078,19.73,4.78,68,-7,68],[5.63,18.573,19.98,4.754,92,-7,68],[6.87,19.65,20.392,4.71,123,-9,67]]),n("Boat at the window",4.45,3.25,[[0,25.048,10.945,4.666,82,-4,62],[1.7,25.135,10.339,4.998,90,-9,63]],!0),n("Christmas tree",5.66,3.47,[[0,21.026,6.114,4.27,142.9,-8.9,48],[1.276,21.226,5.197,3.96,139.3,-7.7,49]],!0),n("Downstairs hall",2.7,5.95,[e("Kitchen passage",0),[1.82,16.94,14.66,4.78,0,-7,67],[3.54,16.982,19.11,4.77,-7,-8,68],[4.81,17.4,21.2,4.77,-33,-9,70]],!0),n("Main bath",3.48,3.22,[e("Downstairs hall",0),[1.47,15.76,22.74,4.76,-23,-8,70],[2.36,15.54,23.83,4.83,-19,-9,68]]),n("Office",3.45,8.12,[e("Main bath",0),[1.72,15.125,22.747,4.78,-54,-8,68],[2.79,13.837,22.687,4.747,-88,-8,68],[4.24,10.826,22.647,4.74,-86,-12,65],[5.24,8.96,22.945,4.67,-85,-16,62],[6.09,8.207,24.201,4.64,-98,-21,63],[7.03,8.787,25.928,4.59,-113,-20,62]]),n("Stair landing",1.1,9.15,[[0,16.724,15.864,4.774,-83,15,68],[1.44,15.22,16.302,4.77,-88,14,68],e("Landing bookcase",2.88),e("Landing bookcase",4.44),[5.33,12.405,16.479,8.111,-80,-16,68],[6.2,11.39,16.458,9.21,-51,-14,68],[7.24,10.416,17.323,9.25,0,2,68],[8.21,10.214,18.852,9.21,57,11,66]],!0),n("Upstairs",3.6,6.96,[e("Stair landing",0),[1.04,11.4,19.547,9.27,88,25,68],[2.8,13.777,19.596,12.09,87,17,68],[3.86,15.22,19.627,13.752,83,4,67],[5.41,16.928,20.31,13.793,92,-5,64]]),n("Office bedroom",3.5,3.85,[[0,12.91,22.81,13.836,-90,-7,67],[1.72,9.493,22.78,13.82,-92,-7,67],[2.87,7.464,22.912,13.55,-127,-8,65]],!0),n("Living room overlook",3.52,3.56,[e("Office bedroom",0),[1.88,6.28,20.421,13.779,-177,-13,60]]),n("iMac desk",3.55,2.88,[[0,6.65,19.317,13.87,-26,-9,64],[1.38,5.81,20.365,13.63,-22,-11,62]],!0),n("Upper bath",3.5,3.33,[[0,11.83,22.858,13.856,5,-16,67],[1.92,11.59,24.594,13.841,33,-15,67]],!0),n("Primary bedroom",4,3.29,[[0,11.88,22.75,13.864,84,-9,65],[1.58,13.97,22.72,13.866,93,-6,65]],!0),n("Terrace",4.6,8.76,[e(i,0),[1.67,17.563,20.789,13.798,125,-8,65],[3.22,18.121,17.293,13.712,130,-8,65],[4.91,20.865,16.46,13.79,158,-7,64],[6.22,21.324,14.361,13.8,171,-9,63],[7.36,21.948,12.487,13.875,170,-11,62]]),t}function h0(i){let e=Math.min(1,Math.max(.57,j.aspect/1.39));return i==="Boat at the window"||i==="Marina"?Math.min(e,Math.max(.36,j.aspect*.766)):i==="Office"?Math.min(e,Math.max(.4,j.aspect*1.04)):e}function _4(i,e){let t=i.keys;if(e>=i.duration)return t[t.length-1];let n=Math.max(0,t.findIndex(c=>c[0]>e)-1),s=t[n],r=t[n+1],o=r[0]-s[0],a=Te.clamp((e-s[0])/o,0,1);function l(c,h){if(c<=0||c>=t.length-1)return 0;let[u,f,d]=[t[c-1],t[c],t[c+1]],m=(f[h]-u[h])/(f[0]-u[0]),v=(d[h]-f[h])/(d[0]-f[0]);return m*v>0?2*m*v/(m+v):0}return s.map((c,h)=>h===0?e:c+(r[h]-c)*a*a*(3-2*a)+o*a*(1-a)*((1-a)*l(n,h)-a*l(n+1,h)))}var ke=null,Ln=null,$t=()=>!!ke?.chapters[ke.index]?.dock,ja=()=>!!at||!!(ke&&!$t()),Za=()=>ke?.chapters[ke.index]?.entry&&ke.time<10.5,u0=()=>at?at.arrival?"Front door":"Living room":ke.chapters[ke.index].name,Kd=()=>Math.min(1,Math.max(.58,j.aspect/.65),innerHeight<480?.85:1);function Va(i=!1){if(!$t()||ni?.held)return;ke.walkOnly=!i,i&&(Ln=null);let[e,t]=ke.chapters[1].keys,n=new Mt().setFromQuaternion(j.quaternion,"YXZ"),s=Te.radToDeg(n.y);e[4]=s-360*Math.round((s-t[4])/360),e[5]=Te.radToDeg(n.x),e[6]=j.getEffectiveFOV(),Jt.clear(),vn=Kt=null,tn.style.cursor="",As(1,!1)}function Zi(i=!0){!ke&&!at||(i&&!$t()&&!Ln&&(Ln={tour:ke,journey:at,active:fe,destination:u0()}),ke=at=null,Jt.clear(),vn=Kt=null,tn.style.cursor="",J("veil").style.opacity=0,Cn(),Ut())}function Y1(){if(!Ln||!pn)return;let i=Ln;Ln=null,Lt="3d",jt(i.active),i.journey?(at=i.journey,at.paused=at.explored=!1,Fh(),Cn(),Zd(0)):(ke=i.tour,ke.paused=ke.walkOnly=!1,As(ke.index,!1,ke.time))}function Ha(){let i=ke||at;!ja()||i.paused||Nt||(i.paused=!0,J("veil").style.opacity=0,Cn())}function Fd(){if(!ja())return;let i=ke||at;if(!i.paused)return Ha();Jt.clear(),vn=Kt=null,i.paused=!1,Cn(),i.explored&&!cn.matches&&J("veil").animate([{opacity:1},{opacity:0}],{duration:330,easing:"ease-out"}),i.explored=!1,Ut()}function Fh(){let i=at||ke,e=!!at||i.shortcut||i.walkOnly;J("walkName").textContent=e?"Walking to":i.hallOnly?"Hall walk":"Home tour",J("stopCount").textContent=e?"":i.index+1+" / "+i.chapters.length,J("stopName").textContent=Ya(u0()),J("backStop").hidden=e,J("backStop").disabled=i.index===0,J("nextStop").textContent=e?"Skip walk":i.index===i.chapters.length-1?"Finish":"Next";let t=J("stops");t.hidden=e,e||(t.replaceChildren(...i.chapters.map((n,s)=>new Option(s+1+" \xB7 "+Ya(n.name),s))),t.value=i.index),J("duration").style.transform="scaleX(0)"}function Nd(i){if(at){if(i<0)return;Zd(0,!0)}else if(ke?.shortcut){if(i>0){let e=ke.chapters.at(-1).name;Zi(!1),jt(e)}}else ke?.walkOnly&&i>0?As(1,!0):ke&&As(ke.index+i,!0)}function b4(){if(!pn)return;Zi();let i=qa.includes(fe),e=i?"Galley":"Terrace";if(cn.matches)return jt(e);let t=jd(i?"Primary bedroom":fe),n=i?t.filter(s=>s.name==="Galley"||fe==="Kitchen"&&s.name==="Kitchen passage"):[t.at(-1)];Jt.clear(),vn=null,at=null,Ss=!1,ti=!1,ke={index:0,chapters:n.map(s=>({...s,total:s.duration})),time:0,paused:!1,shortcut:!0},As(0,!1)}function Xi(i=!1,e=!1){if(!pn)return;Lt="3d",jt(i?"Kitchen passage":"Front door");let t=jd(),n=i?t.filter(s=>["Downstairs hall","Main bath","Office"].includes(s.name)):t;!e&&!i&&(Ln=null),ke={index:0,chapters:n,time:0,paused:!1,walkOnly:e,hallOnly:i},As(0,!1)}function As(i,e,t){if(i>=ke.chapters.length){Zi(!1);return}ke.index=Math.max(i,0);let n=ke.chapters[ke.index];fe=n.name,Lh.value=fe,Jt.clear(),vn=Kt=null,n.dock&&(ke.paused=!1,Pi.value=0,Di=!1),Yi=n.name==="Christmas tree"||Xd===!0,Yd(),ke.time=t??(e||cn.matches?n.duration:0),ke.explored=!1,n.dock||Fh(),Cn(),d0(0)}function d0(i){let e=ke.chapters[ke.index];if(e.dock&&i>0)return;let t=Za();ke.time+=i,t&&!Za()&&Cn();let n=ke.walkOnly&&e.entry&&ke.time>=e.duration;if(n&&(ke.time=e.duration),!e.dock&&ke.time>=e.total){if(ke.shortcut&&ke.index===ke.chapters.length-1){Zi(!1),jt(e.name);return}return As(ke.index+1,!1)}let[,s,r,o,a,l,c]=_4(e,ke.time),h=Jd(s,r);kr=h!==null&&Math.abs(o-4.7-h)<.8?h:o>11?9.1:0,j.position.copy(Yt(s,r,o)),j.rotation.set(l*Math.PI/180,a*Math.PI/180,0,"YXZ");let u=h0(e.name);j.zoom=e.dock?Kd():e.entry?Te.lerp(1,u,Te.smoothstep(ke.time,0,3)):e.name==="Christmas tree"?Math.min(.95,Math.max(.586,j.aspect*1.04)):u,j.fov=c,j.updateProjectionMatrix();let f=e.cut?1-Te.smoothstep(ke.time,0,.43):0,d=ke.chapters[ke.index+1]?.cut?Te.smoothstep(ke.time,e.total-.37,e.total):0;J("veil").style.opacity=cn.matches||ke.paused?0:Math.max(f,d);let m=ke.walkOnly&&!e.dock?ke.time/e.duration:(ke.index+(e.dock?0:ke.time/e.total))/ke.chapters.length;J("duration").style.transform="scaleX("+m+")",n&&Zi(),Ut()}function f0(){if(Nr?.close(),location.hash==="#new-years-eve"&&pn){jt("Downtown at night"),p0();return}location.hash==="#hall-walk"&&pn?Xi(!0):(!location.hash||location.hash==="#home-tour")&&pn?Xi(!1,!0):jt(a0())}function M4(i){let e=-j.position.x/.3048,t=-j.position.z/.3048,n=!_t&&j.position.y<2.52&&e>1.45&&e<4.89&&t>11.35&&t<17.48;if(Ts()){let o=!!at||n;if(J("door").disabled!==o&&(J("door").disabled=o),!at){let a=n?"Door open":Di?"Close door":"Open door";J("door").textContent!==a&&(J("door").textContent=a)}}let s=Di||n||Za()?1.58825:0;if(Math.abs(s-Pi.value)<1e-5)return;let r=i*2.77;Pi.value=cn.matches?s:Pi.value+Te.clamp(s-Pi.value,-r,r),Ut()}function zd(i){let e=new Mn;e.setFromCamera(new he(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),j);let t=Yt(1.869,14.441,0);e.ray.origin.sub(t).applyAxisAngle(j.up,-Pi.value).add(t),e.ray.direction.applyAxisAngle(j.up,-Pi.value);let n=e.ray.intersectPlane(new In(new P(0,0,1),4.4313348),new P);return n&&n.x>-1.396&&n.x<-.573&&n.y>.018&&n.y<2.13}function Z1(i){return pn&&!_t&&Lt==="3d"&&!$t()&&!Nt?s0(i,ji.sheet):null}function j1(i){return pn&&!_t&&Lt==="3d"&&!$t()&&!Nt&&Uh.hit(i)}function Bd(){Lt==="3d"&&!cn.matches&&Uh.swing(),hm().catch(()=>{J("hint").textContent="Sound unavailable. Check your browser\u2019s audio settings."})}function K1(i){return!ti&&[Fr,"Homework note",...qa].includes(fe)&&dm(i,J("photo"),pt.cams[fe])}function J1(i){return pn&&!_t&&Lt==="3d"&&!$t()&&!Nt&&bi.hit(i)}function $1(i){return pn&&Lt==="3d"&&Et==="full"&&!$t()&&Sm(i,j,yt,Lo)}function Ga(i){if(!Nt&&fe===mi&&(!i||i===mi))return jt("Westlake marinas");if(Jt.clear(),tn.style.cursor="",Nt){let{name:e,rotation:t,fov:n,zoom:s}=Nt;fe=e,_t=n0.includes(fe),j.quaternion.copy(t),j.fov=n,j.zoom=s,j.updateProjectionMatrix(),Nt=Ki=null}else{if(Nt={name:fe,rotation:j.quaternion.clone(),fov:j.fov,zoom:j.zoom},i==="Space Needle"){let e=Xe.elevatorHeight.value,t=j.getEffectiveFOV()>15;(e<38||e>151||t&&(e<76||e>114))&&(qd=performance.now())}fe=i,_t=!1,Ki=Em(j,i),cn.matches&&Dh()}Lh.value=fe,St.enabled=_t,Cn(),Ut()}function Dh(){Ki&&(Ki(1/0),Ki=null,Ut())}function p0(){Dh(),Jt.clear(),vn=Kt=null,Nr.open()}function w4(){J("newYear").onclick=p0,J("zoomOut").onclick=()=>Ga(),J("findHome").onclick=()=>Ga(mi),p1(Ya,jt,Wa),J("dockTour").onclick=()=>Va(!0),J("resumeTour").onclick=Y1,J("continueWalk").onclick=()=>{ja()?(ke||at).paused&&Fd():Y1()},J("stops").onchange=()=>{let e=J("stops"),t=Number(e.value);e.blur(),As(t,!0)},J("tree").onclick=()=>jt("Christmas tree"),J("tour").onclick=()=>{$t()||Xi(),Va(!0)},J("homePin").onclick=()=>Xi(!1,!0),J("pierWalk").onclick=v4,J("hall").onclick=()=>Xi(!0),J("upstairs").onclick=()=>jt("Upstairs"),J("kitchen").onclick=()=>jt("Kitchen"),J("pause").onclick=Fd,J("backStop").onclick=()=>Nd(-1),J("nextStop").onclick=()=>Nd(1),J("exitTour").onclick=()=>Zi(),J("ringBell").onclick=Bd,J("photo").onpointermove=e=>{J("photo").style.cursor=K1(e)?"pointer":""},J("photo").onclick=e=>{if(K1(e))return Bd();if(!document.body.classList.contains("wide"))return;let t=document.body.classList.toggle("enlarged");J("photoWrap").scrollLeft=t?J("photo").width*(fe==="Kitchen passage"?.64:fe==="Kitchen"?.515:.191)-innerWidth/2:0,J("hint").textContent=t?"Scroll sideways \xB7 Tap to fit":"Tap the panorama to enlarge"},J("next").onclick=()=>kd(1),J("prior").onclick=()=>kd(-1),J("exterior").onclick=()=>jt("Moorage"),J("front").onclick=()=>Xi(!1,!0),J("door").onclick=q1,J("walk").onclick=()=>{if(Ph()&&Xi(!1,!0),$t())return Va();if(o0.includes(fe)||qa.includes(fe))return b4();if(Ts()||fe==="Buddha"||["Fairview dock","Dock approach"].includes(fe)||_t&&Et==="full")return y4();jt(Et==="upper"?"Primary bedroom":"Lake windows")},window.addEventListener("hashchange",()=>{Lt==="gallery"&&!qi&&J("mode").click(),f0()}),J("reset").onclick=()=>Et!=="full"?X1(Et):jt(fe),J("mode").onclick=()=>{Nt&&Ga(),Zi(),Ss=!1,Lt=Lt==="3d"?"gallery":"3d",ti=!1,St&&(St.enabled=_t&&Lt==="3d"),at=null,Jt.clear(),Cn(),Ut()},J("family").onclick=()=>jt("Family room"),J("portrait").onclick=()=>{Lt==="3d"&&J("mode").click(),ti=!1,Ss=!Ss,Cn()},J("study").onclick=()=>{Ss=!1,Lt==="3d"&&J("mode").click(),ti=!ti,Cn()},J("time").onclick=()=>{Yi=!Yi,Xd=Yi,Yd()},document.querySelectorAll("[data-floor]").forEach(e=>e.onclick=()=>X1(e.dataset.floor)),document.querySelectorAll("[data-move]").forEach(e=>{e.onpointerdown=t=>{Ha(),e.setPointerCapture(t.pointerId),Jt.add(e.dataset.move)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>Jt.delete(e.dataset.move)}),tn.ondblclick=g4;let i=null;tn.onclick=()=>{typeof i=="number"?Qs.open(i):i&&ji.open(i),i=null},tn.onpointerdown=e=>{if(i=null,!e.isPrimary||e.button!==0){Kt=null;return}Dh(),Kt=[e.clientX,e.clientY],!_t&&(vn=Kt,tn.setPointerCapture(e.pointerId))},tn.onpointermove=e=>{if(e.isPrimary){if(!vn&&!Kt){tn.style.cursor=j1(e)||Z1(e)!=null||J1(e)||ni?.hit(e)||$t()&&zd(e)?"pointer":!e.buttons&&$1(e)?Nt||fe===mi?"zoom-out":"zoom-in":"";return}if(Kt){let t=e.pointerType==="touch"?10:5;if(Math.hypot(Kt[0]-e.clientX,Kt[1]-e.clientY)<t)return;Kt=null,tn.style.cursor=""}!vn||_t||(Ha(),g0((vn[0]-e.clientX)*.0035,(vn[1]-e.clientY)*.0035),vn=[e.clientX,e.clientY])}},tn.onpointerup=e=>{if(e.isPrimary){if(Kt&&Math.hypot(Kt[0]-e.clientX,Kt[1]-e.clientY)<(e.pointerType==="touch"?10:5)){let t=$1(e),n=Z1(e);j1(e)?Bd():n!=null?i=n:ni?.hit(e,!0)?ni.open():J1(e)?bi.open():$t()?zd(e)&&Va():t?Ga(t):(Ts()||fe==="Dock approach"||fe==="Entry hall"||fe==="Buddha")&&zd(e)&&q1()}vn=Kt=null}},tn.onpointercancel=tn.onlostpointercapture=e=>{e.isPrimary&&(Kt=vn=null)},tn.addEventListener("wheel",e=>{_t||(Ha(),$d(),Dh(),j.zoom=Te.clamp(j.zoom*Math.exp(-e.deltaY*.001),$t()?.52:.72,3),j.updateProjectionMatrix(),Ut())},{passive:!0}),window.addEventListener("resize",kh),window.addEventListener("blur",()=>{Jt.clear(),Xa=!1,vn=Kt=null}),window.addEventListener("keydown",e=>{if(Nr?.active||J("tools").open||(Xa=e.shiftKey,ji?.active||Qs?.active||bi?.active||e.defaultPrevented||ni?.held||e.target.tagName==="SELECT"||e.metaKey||e.ctrlKey||e.altKey))return;if(e.key==="Escape"&&(Nt||fe===mi)&&Lt==="3d")return Ga();if(ke||at){if(e.key==="Escape"){Zi();return}if($t()){if(e.key==="PageDown"||["Enter"," "].includes(e.key)&&e.target.tagName!=="BUTTON"){e.preventDefault(),e.repeat||Va();return}if(e.key==="PageUp"){e.preventDefault(),As(0,!1);return}let n=Th[e.key.toLowerCase()];if(n&&(e.shiftKey||e.key.startsWith("Arrow"))){e.preventDefault(),Jt.add(n);return}}if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault(),Fd();return}if(e.key==="PageDown"||e.key==="PageUp"){e.preventDefault(),Nd(e.key==="PageDown"?1:-1);return}Th[e.key.toLowerCase()]&&($t()?Zi():Ha())}if(e.key==="Escape"){if(Ph())return Xi(!1,!0);Lt==="gallery"&&!qi&&J("mode").click();return}(e.key==="PageDown"||e.key==="PageUp")&&kd(e.key==="PageDown"?1:-1);let t=Th[e.key.toLowerCase()];!_t&&Lt==="3d"&&t&&(e.preventDefault(),Jt.add(t))}),window.addEventListener("keyup",e=>{Xa=e.shiftKey,Jt.delete(Th[e.key.toLowerCase()])})}var S4=[[.54,18.52,.66,9.82],[5.86,18.45,9.78,14.11],[2.45,4.72,10.91,14.1],[3.16,6.23,11.08,13.67],[2.41,4.09,13.85,15.49],[18.28,19.45,5.86,12.24],[19.2,26.79,5.58,12.36],[19.18,20.2,12.06,12.65],[20.01,22.31,4.31,5.96],[5.99,7.99,13.78,20.64],[1.87,10.28,20.36,28.86],[15.63,17.92,13.77,17.55],[15.99,17.92,17.36,23.44],[16.01,22.13,18.99,20.94],[19.27,22.13,17.38,23.8],[20.47,22.36,23.15,26.16],[9.45,17.92,21.926,23.44],[14.405,16.002,23.21,24.966],[13.639,15.914,24.54,28.7],[-.66,29.03,-3.21,-.52],[-.66,-.42,-1.1,30.5],[-.53,.56,10.82,15.56],[-.6,4.28,15.22,19.3],[-.6,.61,16.74,30.5],[-.66,29.03,30.25,30.52],[28.04,29.11,-1.91,30.49],[26.49,28.37,13.74,30.37],[19.49,28.8,-.86,4.52],[-.6,.38,11.46,13.4]],T4=[[15.73,26.87,15.34,26.36],[15.1,16.1,18.53,20.85],[9.24,16.63,21.87,23.68],[7.76,10.02,21.96,23.55],[.57,8.11,15.22,23.68],[.63,5.26,23.34,29.15],[11.2,12.6,23.43,25.11],[6.9,15.15,24.87,28.9],[10.19,11.94,24.57,25.08],[20.32,22.39,13.41,15.97],[19.76,26.78,5.62,13.88]],A4=[[5.775,13.99,.5,3.923],[13.83,17.78,1.25,8.56],[5.43,10.65,4.19,6.26],[.25,3.47,.41,6.42],[1.325,5.114,6.21,9.54],[17.86,18.62,12.58,14.18],[9.76,13.46,11.4,12.98],[8.87,14.31,12.01,14.39],[13.68,15.47,12.9,14.23],[20.1,21.92,11.62,13.36],[24.23,26.05,11.62,13.36],[23.119,24.813,5.827,7.58],[22.615,24.31,10.013,11.88],[24.81,26.28,7.815,9.534],[1.3,5.18,19.99,27.04],[12.12,13.6,24.47,29.4],[15.886,16.78,24.35,26.84],[26.05,29.43,16.01,28.16],[7.12,12.52,-1.65,-.17]],E4=[[.225,8.5,14.825,18.03],[.22,5.83,26.86,29.6],[2.146,4.91,24.58,27.31],[15.939,18.813,14.842,16.771],[19.37,27.4,17.69,25.43],[24.93,27.03,16.84,17.92],[24.93,27.03,25.17,26.279],[13.52,16.06,25.03,28.52],[6.21,9.01,24.39,29.43],[9.297,11.05,27.047,29.46]],Q1=(i,e,t)=>e>=i[0]&&e<=i[1]&&t>=i[2]&&t<=i[3],m0=(i,e,t)=>!t&&i>=-7.43&&i<=-2.98&&e>=-1.51&&e<=282.9?e>253.52?i>=-7.38&&i<=-3.09:!(i>=-3.7&&[4.36,8.9,10.16,18.21,23.01,27.35,29.54,76,111.47,159,203,245].some(n=>Math.abs(e-n)<.86)||i<=-6.72&&[12.28,13.7,17.23,22.1,31.09,54,96.5,139,183,222].some(n=>Math.abs(e-n)<.84)):!t&&i>=-3.72&&i<.45&&e>=15.64&&e<18.04?!0:!(!(t?T4:S4).some(n=>Q1(n,i,e))||(t?E4:A4).some(n=>Q1(n,i,e))||!t&&Math.hypot(i-1.318,e-15.37)<.72||!t&&Math.hypot(i-26.645,e+.916)<1.79||!t&&Math.hypot(i-23.43,e-8.757)<1.99),Jd=(i,e)=>i<9.18||i>15.88||e<15.21||e>20.83||i<9.82&&e<18.29||i>11.16&&Math.abs(e-18.04)<.29?null:4.55+(e<18?-4.55:4.55)*Te.clamp((i-11.4)/3.82,0,1),kr=0,Xa=!1;function $d(){ja()&&!Nt&&((ke||at).explored=!0)}function g0(i,e){if($d(),Wd()){let n=.174*(j.fov/8.5)/j.zoom;i*=n,e*=n}let t=new Mt().setFromQuaternion(j.quaternion,"YXZ");t.y+=i,t.x=Te.clamp(t.x+e,-1.47,1.47),j.quaternion.setFromEuler(t),Ut()}function C4(i,e=!1){let t=Number(Jt.has("right"))-Number(Jt.has("left")),n=Number(Jt.has("up"))-Number(Jt.has("down"));if(!t&&!n)return;if(Xa||e){let h=1.25*i/(Math.hypot(t,n)*(Wd()?1:Math.max(1,j.zoom)));return g0(-t*h,n*h)}$d(),j.near>.025&&(j.near=.025,j.updateProjectionMatrix());let s=j.getWorldDirection(new P);s.y=0,s.normalize();let r=new P().crossVectors(s,j.up),o=s.multiplyScalar(n);o.addScaledVector(r,t).normalize().multiplyScalar(i*1.24);let a=j.position,l=(h,u)=>{let f=-(a.x+h)/.3048,d=-(a.z+u)/.3048,m=Jd(f,d),v=kr>4.55?9.1:0;if(m!==null&&Math.abs(kr-m)<.62)v=m;else if(Math.abs(kr-v)>.65||!m0(f,d,v>0))return;kr=v,a.x+=h,a.z+=u};l(o.x,0),l(0,o.z);let c=a.x>.72&&a.x<2.39?Te.clamp((-a.z/.3048-254)*.14,0,2.8):0;a.y=Te.lerp(a.y,(4.78+kr+c)*.3048,Math.min(1,i*13)),Ut()}var cn=matchMedia("(prefers-reduced-motion: reduce)"),e0=performance.now(),Od=0;function Ah(i){if(qi)return;let e=Math.min(ke||at?.19:.072,Math.max(0,(i-e0)*.001));if(e0=i,Nr?.active){document.hidden||Nr.paint(i),requestAnimationFrame(Ah);return}if(ni?.held||ji?.active){document.hidden||(ji?.active?ji:ni).paint(e),requestAnimationFrame(Ah);return}if(Lt==="3d"){if(Ki)Ki(i)||(Ki=null),Ut();else if(!document.hidden&&!J("tools").open&&!Qs?.active&&!bi?.active&&!Kt&&!J("pickup").matches(":active")&&!J("stops").matches(":is(:open)")){let n=ke||at;$t()||Nt||!n||n.paused?Jt.size&&!_t&&C4(Math.min(.072,e),$t()||!!Nt):ke?d0(e):Zd(e)}M4(e),Uh.update(i)&&Ut()}Xe.elevatorHeight.value=gd(23+(cn.matches?0:Math.max(0,i-qd)*.001));let t=fe==="Space Needle"?32:i-i0>65e3?185:49;Rh&&Lt==="3d"&&!document.hidden?(Xe.timer.value=cn.matches?0:i*.001,Rh=!1,Hd(),Od=i):!Qs?.active&&!bi?.active&&Lt==="3d"&&Et==="full"&&!document.hidden&&!cn.matches&&i-Od>=t&&(Xe.timer.value=i*.001,yt.render(Uo,j),Od=i),requestAnimationFrame(Ah)}function v0(i){qi||(Nr?.close(),ji?.close(),Qs?.close(),bi?.close(),ni?.restore(),J("pickup").hidden=!0,qi=!0,pn=!1,console.error(i),pn||(fe=a0()),Lt="gallery",J("loading").hidden=!0,J("navigation").hidden=!1,J("error").hidden=!1,jt(fe))}function Wa(){vn=Kt=null,Jt.clear(),Xa=!1,tn.style.cursor=""}async function R4(){w4(),Qs=Fm({reduce:cn,stop:Wa}),J("browseStamps").onclick=()=>Qs.open(),yt=new Yc({canvas:tn,antialias:!0,powerPreference:"high-performance",alpha:!1}),yt.debug.onShaderError=(l,c,h,u)=>{throw new Error("GL shader: "+l.getShaderInfoLog(h)+" "+l.getShaderInfoLog(u))},tn.addEventListener("webglcontextlost",()=>v0(Error("WebGL context lost"))),H1.textContent="Loading wood, glass and water\u2026";let i=Object.entries({...Q_,lights:pt.lights,needle:window.needleDetail||"assets/textures/needle.png",magnetFaces:window.magnetFaces||"assets/textures/magnets.jpg",park:window.parkDetail||"assets/textures/gas-works.jpg",west:window.westDetail||"assets/textures/westlake.jpg",aurora:window.auroraDetail||"assets/textures/aurora.jpg"}).map(([l,c])=>Ld(l,c));typeof CAPTURE>"u"&&i.push(Ld("rooms",window.roomAtlas||"assets/rooms.jpg?v=daylight"));let[e,t,n,s]=await Promise.all([s4(),nr(window.swell),nr(window.transferMap||"assets/transfer.bin",!0),nr(window.daylightMap||"assets/daylight.bin",!0),...i,Ld("panorama",En.Kitchen)]);pt.mats.forEach((l,c)=>{l.name.startsWith("zz ")&&l.extras?.art_gain&&(Ii[c]=Ii.panorama)}),H1.textContent="Applying light and reflections\u2026",c4(e,t,n,s),Uh=um(j,nn),s0=Gm({scene:Zt,meshes:nn,camera:j,night:Xe.isNight}),bi=Km({camera:j,meshes:nn,queue:Ut,resize:kh,sit:Wa});let r=Dd(yt,Zt,nn,Xe.sun.value);Xe.sunDepth.value=r.depth,Xe.sunVP.value=r.matrix;let o=Dd(yt,Zt,nn,Xe.sun.value,!0);Xe.harborDepth.value=o.depth,Xe.harborVP.value=o.matrix;let a=l=>{Hd(),yt.setRenderTarget(l),yt.render(Uo,j),yt.setRenderTarget(null)};ji=am({camera:j,renderer:yt,meshes:nn,stop:Wa,freeze:a,queue:Ut,reduce:cn,night:Xe.isNight}),ni=await m1({scene:Zt,meshes:nn,camera:j,renderer:yt,night:Xe.isNight,reduce:cn,data:pt.carving,canvas:tn,repaint:Ut,stopMoving:Wa,freeze:a}),St=new Kc(j,tn),St.enablePan=!1,St.maxPolarAngle=Math.PI*.505,St.minDistance=6.4,St.maxDistance=38,St.addEventListener("change",Ut),Nr=Um({renderer:yt,env:Xe,skyline:Ii.night,cacheDeck:m4,reduce:cn,resume:Ut}),pn=!0,f0(),Hd(),Rh=!1,J("navigation").hidden=!1,J("loading").hidden=!0,requestAnimationFrame(Ah)}R4().catch(v0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
