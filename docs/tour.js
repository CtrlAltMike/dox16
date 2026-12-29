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
(()=>{async function Wi(i,e=!1){let t=await fetch(i);if(!t.ok)throw Error("Could not load "+i+" ("+t.status+")");let n=e?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))):t;return new Uint8Array(await n.arrayBuffer())}var Ni={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$h=0,cc=1,jh=2;var hc=1,Qh=2,Zn=3,zn=0,qt=1,Ft=2,di=0,$i=1,uc=2,dc=3,fc=4,ha=5,qn=100,eu=101,tu=102,nu=103,iu=104,su=200,Xr=201,ru=202,ou=203,No=204,Fo=205,au=206,lu=207,cu=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,ua=0,da=1,fa=2,ji=3,pa=4,ma=5,ga=6,xa=7,pc=0,gu=1,xu=2,fi=0,vu=1,_u=2,yu=3,Mu=4,bu=5,Su=6,wu=7;var mc=300,ls=301,cs=302,va=303,_a=304,qr=306,Qi=1e3,Tn=1001,Oo=1002,ln=1003,Tu=1004;var Yr=1005;var Xt=1006,ya=1007;var _n=1008;var Kn=1009,gc=1010,xc=1011,Ys=1012,Ma=1013,Pn=1014,kn=1015,Zs=1016,ba=1017,Sa=1018,Ks=1020,vc=35902,_c=35899,yc=1021,Mc=1022,In=1023,Ns=1026,Js=1027,wa=1028,Ta=1029,$s=1030,Ea=1031;var Aa=1033,Zr=33776,Kr=33777,Jr=33778,$r=33779,Ca=35840,Ra=35841,Pa=35842,Ia=35843,Da=36196,La=37492,Ua=37496,Na=37808,Fa=37809,Oa=37810,Ba=37811,za=37812,ka=37813,Va=37814,Ha=37815,Ga=37816,Wa=37817,Xa=37818,qa=37819,Ya=37820,Za=37821,Ka=36492,Ja=36494,$a=36495,ja=36283,Qa=36284,el=36285,tl=36286;var Mr=2300,Bo=2301,Lo=2302,jl=2400,Ql=2401,ec=2402;var Eu=3200,Au=3201;var Cu=0,Ru=1,pi="",gn="srgb",es="srgb-linear",br="linear",ht="srgb";var Ki=7680;var tc=519,Pu=512,Iu=513,Du=514,jr=515,Lu=516,Uu=517,Nu=518,Fu=519,nc=35044;var bc="300 es",Bn=2e3,Sr=2001;var Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,xr=Math.PI/180,Fs=180/Math.PI;function js(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Sc(i,e){return(i%e+e)%e}function Cf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rf(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function Pf(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function If(i,e=1){return e-Math.abs(Sc(i,e*2)-e)}function Df(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Uf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nf(i,e){return i+Math.random()*(e-i)}function Ff(i){return i*(.5-Math.random())}function Of(i){i!==void 0&&(Mh=i);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bf(i){return i*xr}function zf(i){return i*Fs}function kf(i){return(i&i-1)===0&&i!==0}function Vf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gf(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re={DEG2RAD:xr,RAD2DEG:Fs,generateUUID:js,clamp:He,euclideanModulo:Sc,mapLinear:Cf,inverseLerp:Rf,lerp:vr,damp:Pf,pingpong:If,smoothstep:Df,smootherstep:Lf,randInt:Uf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Of,degToRad:Bf,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Hf,setQuaternionFromProperEuler:Gf,normalize:nn,denormalize:Ls},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),T=Math.atan2(E,p*b);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}let v=a*b;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Al.copy(this).projectOnVector(e),this.sub(Al)}reflect(e){return this.sub(Al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new R,bh=new bt,Xe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],_=s[4],v=s[7],E=s[2],T=s[5],P=s[8];return r[0]=o*x+a*b+c*E,r[3]=o*g+a*_+c*T,r[6]=o*p+a*v+c*P,r[1]=l*x+h*b+u*E,r[4]=l*g+h*_+u*T,r[7]=l*p+h*v+u*P,r[2]=d*x+f*b+m*E,r[5]=d*g+f*_+m*T,r[8]=d*p+f*v+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cl=new Xe;function wc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){let i=Os("canvas");return i.style.display="block",i}var Sh={};function Bs(i){i in Sh||(Sh[i]=!0,console.warn(i))}function Bu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let i={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[es]:{primaries:e,whitePoint:n,transfer:br,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var et=Wf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Os("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xf=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rl(s[o].image)):r.push(Rl(s[o]))}else r=Rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qf=0,Pl=new R,rn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Xt,o=_n,a=In,c=Kn,l=i.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=js(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=mc;rn.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(f+1)/2,E=(p+1)/2,T=(h+d)/4,P=(u+x)/4,I=(m+g)/4;return _>v&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=P/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=P/r,s=I/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ks=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),lo.subVectors(this.max,hr),vs.subVectors(e.a,hr),_s.subVectors(e.b,hr),ys.subVectors(e.c,hr),Mi.subVectors(_s,vs),bi.subVectors(ys,_s),Xi.subVectors(vs,ys);let t=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Xi.z,Xi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Xi.z,0,-Xi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Xi.y,Xi.x,0];return!Il(t,vs,_s,ys,lo)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,vs,_s,ys,lo))?!1:(co.crossVectors(Mi,bi),t=[co.x,co.y,co.z],Il(t,vs,_s,ys,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new R,new R,new R,new R,new R,new R,new R,new R],Nn=new R,ao=new cn,vs=new R,_s=new R,ys=new R,Mi=new R,bi=new R,Xi=new R,hr=new R,lo=new R,co=new R,qi=new R;function Il(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),l=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Yf=new cn,ur=new R,Dl=new R,En=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Dl)),this.expandByPoint(ur.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new R,Ll=new R,ho=new R,Si=new R,Ul=new R,uo=new R,Nl=new R,Ci=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ho),a=Si.dot(this.direction),c=-Si.dot(ho),l=Si.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(ho,d),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Ul.subVectors(t,e),uo.subVectors(n,e),Nl.crossVectors(Ul,uo);let o=this.direction.dot(Nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);let c=a*this.direction.dot(uo.crossVectors(Si,uo));if(c<0)return null;let l=a*this.direction.dot(Ul.cross(Si));if(l<0||c+l>o)return null;let h=-a*Si.dot(Nl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zf,e,Kf)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),wi.crossVectors(n,pn),wi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),wi.crossVectors(n,pn)),wi.normalize(),fo.crossVectors(pn,wi),s[0]=wi.x,s[4]=fo.x,s[8]=pn.x,s[1]=wi.y,s[5]=fo.y,s[9]=pn.y,s[2]=wi.z,s[6]=fo.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],_=n[7],v=n[11],E=n[15],T=s[0],P=s[4],I=s[8],S=s[12],M=s[1],C=s[5],L=s[9],U=s[13],F=s[2],H=s[6],O=s[10],X=s[14],z=s[3],ie=s[7],Q=s[11],ne=s[15];return r[0]=o*T+a*M+c*F+l*z,r[4]=o*P+a*C+c*H+l*ie,r[8]=o*I+a*L+c*O+l*Q,r[12]=o*S+a*U+c*X+l*ne,r[1]=h*T+u*M+d*F+f*z,r[5]=h*P+u*C+d*H+f*ie,r[9]=h*I+u*L+d*O+f*Q,r[13]=h*S+u*U+d*X+f*ne,r[2]=m*T+x*M+g*F+p*z,r[6]=m*P+x*C+g*H+p*ie,r[10]=m*I+x*L+g*O+p*Q,r[14]=m*S+x*U+g*X+p*ne,r[3]=b*T+_*M+v*F+E*z,r[7]=b*P+_*C+v*H+E*ie,r[11]=b*I+_*L+v*O+E*Q,r[15]=b*S+_*U+v*X+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],b=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,_=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,E=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,T=t*b+n*_+s*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return e[0]=b*P,e[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*P,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*P,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,e[4]=_*P,e[5]=(h*g*r-m*d*r+m*s*f-t*g*f-h*s*p+t*d*p)*P,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*P,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*P,e[8]=v*P,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*P,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*P,e[12]=E*P,e[13]=(h*x*s-m*u*s+m*n*d-t*x*d-h*n*g+t*u*g)*P,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*P,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=c*l,_=c*h,v=c*u,E=n.x,T=n.y,P=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+v)*E,s[2]=(m-_)*E,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+_)*P,s[9]=(g-b)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let l=1/r,h=1/o,u=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Bn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Sr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Bn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Sr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new R,Fn=new Ze,Zf=new R(0,0,0),Kf=new R(1,1,1),wi=new R,fo=new R,pn=new R,Eh=new Ze,Ah=new bt,Rt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rt.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jf=0,Ch=new R,bs=new bt,oi=new Ze,po=new R,dr=new R,$f=new R,jf=new bt,Rh=new R(1,0,0),Ph=new R(0,1,0),Ih=new R(0,0,1),Dh={type:"added"},Qf={type:"removed"},Ss={type:"childadded",child:null},Fl={type:"childremoved",child:null},xn=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Rt,n=new bt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Xe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?po.copy(e):po.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(dr,po,this.up):oi.lookAt(po,dr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(oi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xn.DEFAULT_UP=new R(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new R,ai=new R,Ol=new R,li=new R,ws=new R,Ts=new R,Lh=new R,Bl=new R,zl=new R,kl=new R,Vl=new St,Hl=new St,Gl=new St,Ai=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ai.subVectors(n,t),Ol.subVectors(e,t);let o=On.dot(On),a=On.dot(ai),c=On.dot(Ol),l=ai.dot(ai),h=ai.dot(Ol),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),Vl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,n),Gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Gl,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ai.subVectors(e,t),On.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Ts.subVectors(r,n),Bl.subVectors(e,n);let c=ws.dot(Bl),l=Ts.dot(Bl);if(c<=0&&l<=0)return t.copy(n);zl.subVectors(e,s);let h=ws.dot(zl),u=Ts.dot(zl);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ws,o);kl.subVectors(e,r);let f=ws.dot(kl),m=Ts.dot(kl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ts,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Lh.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Lh,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Sc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return et.workingToColorSpace($t.copy(this),e),Math.round(He($t.r*255,0,255))*65536+Math.round(He($t.g*255,0,255))*256+Math.round(He($t.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=gn){et.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(mo);let n=vr(Ti.h,mo.h,t),s=vr(Ti.s,mo.s,t),r=vr(Ti.l,mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new je;je.NAMES=zu;var ep=0,Ri=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=js(),this.name="",this.type="Material",this.blending=$i,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Fo,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rt,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new R,go=new he,tp=0,lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var Tr=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},np=0,wn=new Ze,Xl=new xn,Es=new R,mn=new cn,fr=new cn,Wt=new R,xt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wc(e)?Er:Tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(mn.min,fr.min),mn.expandByPoint(Wt),Wt.addVectors(mn.max,fr.max),mn.expandByPoint(Wt)):(mn.expandByPoint(fr.min),mn.expandByPoint(fr.max))}mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(Es.fromBufferAttribute(e,l),Wt.add(Es)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new R,c[I]=new R;let l=new R,h=new R,u=new R,d=new he,f=new he,m=new he,x=new R,g=new R;function p(I,S,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[I].add(x),a[S].add(x),a[M].add(x),c[I].add(g),c[S].add(g),c[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,S=b.length;I<S;++I){let M=b[I],C=M.start,L=M.count;for(let U=C,F=C+L;U<F;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new R,v=new R,E=new R,T=new R;function P(I){E.fromBufferAttribute(s,I),T.copy(E);let S=a[I];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(T,S);let C=v.dot(c[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,C)}for(let I=0,S=b.length;I<S;++I){let M=b[I],C=M.start,L=M.count;for(let U=C,F=C+L;U<F;U+=3)P(e.getX(U+0)),P(e.getX(U+1)),P(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new Ze,Yi=new Ci,xo=new En,Nh=new R,vo=new R,_o=new R,yo=new R,ql=new R,Mo=new R,Fh=new R,bo=new R,rt=class extends xn{constructor(e=new xt,t=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ql.fromBufferAttribute(u,e),o?Mo.addScaledVector(ql,h):Mo.addScaledVector(ql.sub(t),h))}t.add(Mo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(xo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(xo,Nh)===null||Yi.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Uh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,E=_;v<E;v+=3){let T=a.getX(v),P=a.getX(v+1),I=a.getX(v+2);s=So(this,p,e,n,l,h,u,T,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=So(this,o,e,n,l,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,E=_;v<E;v+=3){let T=v,P=v+1,I=v+2;s=So(this,p,e,n,l,h,u,T,P,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,_=g+1,v=g+2;s=So(this,o,e,n,l,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ip(i,e,t,n,s,r,o,a){let c;if(e.side===qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===zn,a),c===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(bo);return l<t.near||l>t.far?null:{distance:l,point:bo.clone(),object:i}}function So(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,vo),i.getVertexPosition(c,_o),i.getVertexPosition(l,yo);let h=ip(i,e,t,n,vo,_o,yo,Fh);if(h){let u=new R;Ai.getBarycoord(Fh,vo,_o,yo,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,c,l,u,new he)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,c,l,u,new he)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};Ai.getNormal(vo,_o,yo,d.normal),h.face=d,h.barycoord=u}return h}var An=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function m(x,g,p,b,_,v,E,T,P,I,S){let M=v/P,C=E/I,L=v/2,U=E/2,F=T/2,H=P+1,O=I+1,X=0,z=0,ie=new R;for(let Q=0;Q<O;Q++){let ne=Q*C-U;for(let ce=0;ce<H;ce++){let Be=ce*M-L;ie[x]=Be*b,ie[g]=ne*_,ie[p]=F,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=T>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ce/P),u.push(1-Q/I),X+=1}}for(let Q=0;Q<I;Q++)for(let ne=0;ne<P;ne++){let ce=d+ne+H*Q,Be=d+ne+H*(Q+1),Te=d+(ne+1)+H*(Q+1),Ne=d+(ne+1)+H*Q;c.push(ce,Be,Ne),c.push(Be,Te,Ne),z+=6}a.addGroup(f,z,S),f+=z,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var ku={clone:hs,merge:jt},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ar=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new R,Oh=new he,Bh=new he,Nt=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Oh,Bh),t.subVectors(Bh,Oh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=-90,Cs=1,Vo=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(As,Cs,e,t);s.layers=this.layers,this.add(s);let r=new Nt(As,Cs,e,t);r.layers=this.layers,this.add(r);let o=new Nt(As,Cs,e,t);o.layers=this.layers,this.add(o);let a=new Nt(As,Cs,e,t);a.layers=this.layers,this.add(a);let c=new Nt(As,Cs,e,t);c.layers=this.layers,this.add(c);let l=new Nt(As,Cs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Cr=class extends rn{constructor(e=[],t=ls,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ho=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:di});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===_n&&(t.minFilter=Xt),new Vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ji=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ji;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ns=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rt,this.environmentIntensity=1,this.environmentRotation=new Rt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pi=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ln,h=ln,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Ze,zh=new Ze,wo=[],kh=new cn,lp=new Ze,pr=new rt,mr=new En,is=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),kh.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(kh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),mr.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),zh.multiplyMatrices(n,Rs),pr.matrixWorld=zh,pr.raycast(e,wo);for(let o=0,a=wo.length;o<a;o++){let c=wo[o];c.instanceId=r,c.object=this,t.push(c)}wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(s*this.count),s,this.count,wa,kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yl=new R,cp=new R,hp=new Xe,sn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yl.subVectors(n,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hp.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new En,up=new he(.5,.5),To=new R,ss=class{constructor(e=new sn,t=new sn,n=new sn,s=new sn,r=new sn,o=new sn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],_=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-m,E-b).normalize(),s[1].setComponents(l+o,f+h,p+m,E+b).normalize(),s[2].setComponents(l+a,f+u,p+x,E+_).normalize(),s[3].setComponents(l-a,f-u,p-x,E-_).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,p-g,E-v).normalize();else if(s[4].setComponents(l-c,f-d,p-g,E-v).normalize(),t===Bn)s[5].setComponents(l+c,f+d,p+g,E+v).normalize();else if(t===Sr)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=up.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Go=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vh=new Ze,ic=new Ci,Eo=new En,Ao=new R,Rr=class extends xn{constructor(e=new xt,t=new Go){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;Vh.copy(s).invert(),ic.copy(e.ray).applyMatrix4(Vh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Ao.fromBufferAttribute(u,g),Hh(Ao,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ao.fromBufferAttribute(u,m),Hh(Ao,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hh(i,e,t,n,s,r,o){let a=ic.distanceSqToPoint(i);if(a<t){let c=new R;ic.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hi=class extends rn{constructor(e,t,n=Pn,s,r,o,a=ln,c=ln,l,h=Ns,u=1){if(h!==Ns&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pr=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wo=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new R,v=new R,E=new R;for(let T=0;T<t.length;T+=3)f(t[T+0],_),f(t[T+1],v),f(t[T+2],E),c(_,v,E,b)}function c(b,_,v,E){let T=E+1,P=[];for(let I=0;I<=T;I++){P[I]=[];let S=b.clone().lerp(v,I/T),M=_.clone().lerp(v,I/T),C=T-I;for(let L=0;L<=C;L++)L===0&&I===T?P[I][L]=S:P[I][L]=S.clone().lerp(M,L/C)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){let M=Math.floor(S/2);S%2===0?(d(P[I][M+1]),d(P[I+1][M]),d(P[I][M])):(d(P[I][M+1]),d(P[I+1][M+1]),d(P[I+1][M]))}}function l(b){let _=new R;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let b=new R;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=g(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;o.push(v,1-E)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],v=o[b+2],E=o[b+4],T=Math.max(_,v,E),P=Math.min(_,v,E);T>.9&&P<.1&&(_<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,_){let v=b*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let b=new R,_=new R,v=new R,E=new R,T=new he,P=new he,I=new he;for(let S=0,M=0;S<r.length;S+=9,M+=6){b.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),E.copy(b).add(_).add(v).divideScalar(3);let C=g(E);x(T,M+0,b,C),x(P,M+2,_,C),x(I,M+4,v,C)}}function x(b,_,v,E){E<0&&b.x===1&&(o[_]=b.x-1),v.x===0&&v.z===0&&(o[_]=E/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],a=new R,c=new Ze;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(He(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xo=class extends Ir{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Co=new R,Zl=new Ec,Kl=new Ec,Jl=new Ec,ui=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Co.subVectors(s[0],s[1]).add(s[0]),l=Co);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Co.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Zl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Kl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Jl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Kl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zl.calc(c),Kl.calc(c),Jl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function dp(i,e){let t=1-i;return t*t*e}function fp(i,e){return 2*(1-i)*i*e}function pp(i,e){return i*i*e}function _r(i,e,t,n){return dp(i,e)+fp(i,t)+pp(i,n)}function mp(i,e){let t=1-i;return t*t*t*e}function gp(i,e){let t=1-i;return 3*t*t*i*e}function xp(i,e){return 3*(1-i)*i*i*e}function vp(i,e){return i*i*i*e}function yr(i,e,t,n,s){return mp(i,e)+gp(i,t)+xp(i,n)+vp(i,s)}var qo=class extends Cn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends Cn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(e,s.x,r.x,o.x,a.x),yr(e,s.y,r.y,o.y,a.y),yr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Cn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Cn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Cn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends Cn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_r(e,s.x,r.x,o.x),_r(e,s.y,r.y,o.y),_r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Gh(a,c.x,l.x,h.x,u.x),Gh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},_p=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:ui,CubicBezierCurve:qo,CubicBezierCurve3:Yo,EllipseCurve:Ir,LineCurve:Zo,LineCurve3:Ko,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Dr,SplineCurve:$o});function yp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Tp(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lr(r,o,t,a,c,l,0),o}function Vu(i,e,t,n,s){let r;if(s===Fp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Wh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Wh(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(Nr(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||At(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Pp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?bp(i,n,s,r):Mp(i)){e.push(c.i,i.i,l.i),Nr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Sp(rs(i),e),Lr(i,e,t,n,s,r,2)):o===2&&wp(i,e,t,n,s,r):Lr(rs(i),e,t,n,s,r,1);break}}}function Mp(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&gr(s,a,r,c,o,l,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(At(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),p=sc(f,m,e,t,n),b=sc(x,g,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&gr(a,h,c,u,l,d,_.x,_.y)&&At(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&gr(a,h,c,u,l,d,v.x,v.y)&&At(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&gr(a,h,c,u,l,d,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&gr(a,h,c,u,l,d,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gs(n,s)&&Gu(n,t,t.next,s)&&Ur(n,s)&&Ur(s,n)&&(e.push(n.i,t.i,s.i),Nr(t),Nr(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function wp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lp(o,a)){let c=Wu(o,a);o=rs(o,o.next),c=rs(c,c.next),Lr(o,e,t,n,s,r,0),Lr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Tp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Vu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Dp(l))}s.sort(Ep);for(let r=0;r<s.length;r++)t=Ap(s[r],t);return t}function Ep(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ap(i,e){let t=Cp(i,e);if(!t)return e;let n=Wu(t,i);return rs(n,n.next),rs(t,t.next)}function Cp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Hu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ur(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Rp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Rp(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Pp(i,e,t,n){let s=i;do s.z===0&&(s.z=sc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ip(s)}function Ip(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function sc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Dp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function gr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hu(i,e,t,n,s,r,o,a)}function Lp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Up(i,e)&&(Ur(i,e)&&Ur(e,i)&&Np(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Gs(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function Gu(i,e,t,n){let s=Po(At(i,e,t)),r=Po(At(i,e,n)),o=Po(At(t,n,i)),a=Po(At(t,n,e));return!!(s!==r&&o!==a||s===0&&Ro(i,t,e)||r===0&&Ro(i,n,e)||o===0&&Ro(t,i,n)||a===0&&Ro(t,e,n))}function Ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Po(i){return i>0?1:i<0?-1:0}function Up(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ur(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function Np(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wu(i,e){let t=rc(i.i,i.x,i.y),n=rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wh(i,e,t,n){let s=rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var oc=class{static triangulate(e,t,n=2){return yp(e,t,n)}},Fr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xh(e),qh(n,e);let o=e.length;t.forEach(Xh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,qh(n,t[c]);let a=oc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Xh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Or=class i extends Wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Br=class i extends xt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=He(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new R,d=new he,f=new R,m=new R,x=new R,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let _=n+b*h*s,v=Math.sin(_),E=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*E,o.push(u.x,u.y,u.z),d.x=b/t,d.y=T/(e.length-1),a.push(d.x,d.y);let P=c[3*T+0]*v,I=c[3*T+1],S=c[3*T+0]*E;l.push(P,I,S)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,E=v,T=v+e.length,P=v+e.length+1,I=v+1;r.push(E,T,I),r.push(P,I,T)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Rn=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let _=0;_<l;_++){let v=_*u-r;m.push(v,-b,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let _=b+l*p,v=b+l*(p+1),E=b+1+l*(p+1),T=b+1+l*p;f.push(_,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zr=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,d=new R,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+v,1-_),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],v=h[p][b],E=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&f.push(_,v,T),(p!==n-1||c<Math.PI)&&f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var kr=class i extends xt{constructor(e=new Dr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new he,h=new R,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),b(),p()}function g(_){h=e.getPointAt(_/t,h);let v=o.normals[_],E=o.binormals[_];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,I=Math.sin(P),S=-Math.cos(P);c.x=S*v.x+I*E.x,c.y=S*v.y+I*E.y,c.z=S*v.z+I*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let E=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),P=(s+1)*_+v,I=(s+1)*(_-1)+v;m.push(E,T,I),m.push(T,P,I)}}function b(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _p[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var jo=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ea=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jl,endingEnd:jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:r=e,a=2*t-n;break;case ec:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,c=2*n-t;break;case ec:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[l+E]+_*o[c+E]+v*o[u+E];return r}},ta=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},na=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Op(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Bo;var Di=class extends vn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Mr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="color";var sa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="number";var ra=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)bt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends vn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Mr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};oa.prototype.ValueTypeName="vector";var Uo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},aa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xu=new aa,Ws=class{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=new WeakMap,la=class extends Ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Uo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ps.get(o);u===void 0&&(u=[],Ps.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Os("img");function c(){h(),t&&t(this);let u=Ps.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ps.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Uo.remove(`image:${e}`);let d=Ps.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Uo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var as=class extends Ws{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new la(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Xs=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ca=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ac="\\[\\]\\.:\\/",Bp=new RegExp("["+Ac+"]","g"),Cc="[^"+Ac+"]",zp="[^"+Ac.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Vp=/(WCOD+)?/.source.replace("WCOD",zp),Hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Wp=new RegExp("^"+kp+Vp+Hp+Gp+"$"),Xp=["material","materials","bones","map"],ac=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bp,"")}static parseTrackName(e){let t=Wp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=ac;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);var Yh=new Ze,Ui=class{constructor(e,t,n=0,s=1/0){this.ray=new Ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(Zh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lc(e[s],this,n,t);return n.sort(Zh),n}};function Zh(i,e){return i.distance-e.distance}function lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lc(r[o],e,t,!0)}}var qs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Kh=new he,Hr=class{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jh=new R,Do=new R,Is=new R,Ds=new R,$l=new R,qp=new R,Yp=new R,Gr=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Jh.subVectors(e,this.start),Do.subVectors(this.end,this.start);let n=Do.dot(Do),r=Do.dot(Jh)/n;return t&&(r=He(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=qp,n=Yp){let s=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,h=e.end;Is.subVectors(l,a),Ds.subVectors(h,c),$l.subVectors(a,c);let u=Is.dot(Is),d=Ds.dot(Ds),f=Ds.dot($l);if(u<=s&&d<=s)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(u<=s)r=0,o=f/d,o=He(o,0,1);else{let m=Is.dot($l);if(d<=s)o=0,r=He(-m/u,0,1);else{let x=Is.dot(Ds),g=u*d-x*x;g!==0?r=He((x*f-m*d)/g,0,1):r=0,o=(x*r+f)/d,o<0?(o=0,r=He(-m/u,0,1)):o>1&&(o=1,r=He((x-m)/u,0,1))}}return t.copy(a).add(Is.multiplyScalar(r)),n.copy(c).add(Ds.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Wr=class extends Yn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Rc(i,e,t,n){let s=Zp(n);switch(t){case yc:return i*e;case wa:return i*e/s.components*s.byteLength;case Ta:return i*e/s.components*s.byteLength;case $s:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case Zr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(e,8)/4;case Ca:case Pa:return Math.max(i,8)*Math.max(e,8)/2;case Da:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case Ja:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zp(i){switch(i){case Kn:case gc:return{byteLength:1,components:1};case Ys:case xc:case Zs:return{byteLength:2,components:1};case ba:case Sa:return{byteLength:2,components:4};case Pn:case Ma:case kn:return{byteLength:4,components:1};case vc:case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function md(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,t0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n1=`uniform sampler2D t2D;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`#include <common>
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
}`,l1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,h1=`#define DISTANCE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,M1=`#define NORMAL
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
}`,b1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,w1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,E1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,C1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,U1=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:Sm,color_vertex:wm,common:Tm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Am,displacementmap_pars_vertex:Cm,displacementmap_vertex:Rm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:Lm,envmap_fragment:Um,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Fm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Zm,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:km,fog_fragment:Vm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:Jm,lights_phong_fragment:$m,lights_phong_pars_fragment:jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:v0,normal_fragment_begin:_0,normal_fragment_maps:y0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:S0,normalmap_pars_fragment:w0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:C0,opaque_fragment:R0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:L0,dithering_pars_fragment:U0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:k0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:K0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:j0,uv_vertex:Q0,worldpos_vertex:e1,background_vert:t1,background_frag:n1,backgroundCube_vert:i1,backgroundCube_frag:s1,cube_vert:r1,cube_frag:o1,depth_vert:a1,depth_frag:l1,distanceRGBA_vert:c1,distanceRGBA_frag:h1,equirect_vert:u1,equirect_frag:d1,linedashed_vert:f1,linedashed_frag:p1,meshbasic_vert:m1,meshbasic_frag:g1,meshlambert_vert:x1,meshlambert_frag:v1,meshmatcap_vert:_1,meshmatcap_frag:y1,meshnormal_vert:M1,meshnormal_frag:b1,meshphong_vert:S1,meshphong_frag:w1,meshphysical_vert:T1,meshphysical_frag:E1,meshtoon_vert:A1,meshtoon_frag:C1,points_vert:R1,points_frag:P1,shadow_vert:I1,shadow_frag:D1,sprite_vert:L1,sprite_frag:U1},de={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Jn={basic:{uniforms:jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:jt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:jt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:jt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:jt([de.points,de.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:jt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:jt([de.common,de.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:jt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:jt([de.sprite,de.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:jt([de.common,de.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:jt([de.lights,de.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Jn.physical={uniforms:jt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var nl={r:0,b:0,g:0},us=new Rt,N1=new Ze;function F1(i,e,t,n,s,r,o){let a=new je(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,E=m(_);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let E=m(v);E&&(E.isCubeTexture||E.mapping===qr)?(h===void 0&&(h=new rt(new An(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:hs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(v.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(us)),h.material.toneMapped=et.getTransfer(E.colorSpace)!==ht,(u!==E||d!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new rt(new Rn(2,2),new nt({name:"BackgroundMaterial",uniforms:hs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(E.colorSpace)!==ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(nl,Tc(i)),n.buffers.color.setClear(nl.r,nl.g,nl.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:b}}function O1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,L,U,F){let H=!1,O=u(U,L,C);r!==O&&(r=O,l(r.object)),H=f(M,U,L,F),H&&m(M,U,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(M,C,L,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,L){let U=L.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let H=F[C.id];H===void 0&&(H={},F[C.id]=H);let O=H[U];return O===void 0&&(O=d(c()),H[U]=O),O}function d(M){let C=[],L=[],U=[];for(let F=0;F<t;F++)C[F]=0,L[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,C,L,U){let F=r.attributes,H=C.attributes,O=0,X=L.getAttributes();for(let z in X)if(X[z].location>=0){let Q=F[z],ne=H[z];if(ne===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function m(M,C,L,U){let F={},H=C.attributes,O=0,X=L.getAttributes();for(let z in X)if(X[z].location>=0){let Q=H[z];Q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));let ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),F[z]=ne,O++}r.attributes=F,r.attributesNum=O,r.index=U}function x(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let L=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;L[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),F[M]!==C&&(i.vertexAttribDivisor(M,C),F[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==M[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function _(M,C,L,U,F,H,O){O===!0?i.vertexAttribIPointer(M,C,L,F,H):i.vertexAttribPointer(M,C,L,U,F,H)}function v(M,C,L,U){x();let F=U.attributes,H=L.getAttributes(),O=C.defaultAttributeValues;for(let X in H){let z=H[X];if(z.location>=0){let ie=F[X];if(ie===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let Q=ie.normalized,ne=ie.itemSize,ce=e.get(ie);if(ce===void 0)continue;let Be=ce.buffer,Te=ce.type,Ne=ce.bytesPerElement,Z=Te===i.INT||Te===i.UNSIGNED_INT||ie.gpuType===Ma;if(ie.isInterleavedBufferAttribute){let ee=ie.data,ve=ee.stride,ze=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let Ee=0;Ee<z.locationSize;Ee++)p(z.location+Ee,ee.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<z.locationSize;Ee++)g(z.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ee=0;Ee<z.locationSize;Ee++)_(z.location+Ee,ne/z.locationSize,Te,Q,ve*Ne,(ze+ne/z.locationSize*Ee)*Ne,Z)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<z.locationSize;ee++)p(z.location+ee,ie.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<z.locationSize;ee++)g(z.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let ee=0;ee<z.locationSize;ee++)_(z.location+ee,ne/z.locationSize,Te,Q,ne*Ne,ne/z.locationSize*ee*Ne,Z)}}else if(O!==void 0){let Q=O[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}b()}function E(){I();for(let M in n){let C=n[M];for(let L in C){let U=C[L];for(let F in U)h(U[F].object),delete U[F];delete C[L]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let L in C){let U=C[L];for(let F in U)h(U[F].object),delete U[F];delete C[L]}delete n[M.id]}function P(M){for(let C in n){let L=n[C];if(L[M.id]===void 0)continue;let U=L[M.id];for(let F in U)h(U[F].object),delete U[F];delete L[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function B1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function z1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==In&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let I=P===Zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Kn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==kn&&!I)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function k1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new sn,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,_=b*4,v=p.clippingState||null;c.value=v,v=h(m,d,_,f);for(let E=0;E!==_;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function V1(i){let e=new WeakMap;function t(o,a){return a===va?o.mapping=ls:a===_a&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===_a)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ho(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var er=4,qu=[.125,.215,.35,.446,.526,.582],ps=20,Pc=new Xs,Yu=new je,Ic=null,Dc=0,Lc=0,Uc=!1,fs=(1+Math.sqrt(5))/2,Qs=1/fs,Zu=[new R(-fs,Qs,0),new R(fs,Qs,0),new R(-Qs,0,fs),new R(Qs,0,fs),new R(0,fs,-Qs),new R(0,fs,Qs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],H1=new R,rl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=H1}=r;Ic=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Dc,Lc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,il(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Zs,format:In,colorSpace:es,depthBuffer:!1},s=Ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ku(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=W1(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,n,s,r){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Yu),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ts({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),g=new rt(new An,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Yu),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;il(s,v*E,_>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;il(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Pc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zu[(s-r-1)%Zu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ps-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ps;g>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);let p=[],b=0;for(let P=0;P<ps;++P){let I=P/x,S=Math.exp(-I*I/2);p.push(S),P===0?b+=S:P<g&&(b+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let v=this._sizeLods[s],E=3*v*(s>_-er?s-_+er:0),T=4*(this._cubeSize-v);il(t,E,T,3*v,2*v),c.setRenderTarget(t),c.render(u,Pc)}};function G1(i){let e=[],t=[],n=[],s=i,r=i-er+1+qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-er?c=qu[o-i+er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let T=0;T<f;T++){let P=T%3*2/3-1,I=T>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];b.set(S,x*m*T),_.set(d,g*m*T);let M=[T,T,T,T,T,T];v.set(M,p*m*T)}let E=new xt;E.setAttribute("position",new lt(b,x)),E.setAttribute("uv",new lt(_,g)),E.setAttribute("faceIndex",new lt(v,p)),e.push(E),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ku(i,e,t){let n=new It(i,e,t);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function il(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W1(i,e,t){let n=new Float32Array(ps),s=new R(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ju(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function $u(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function X1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===va||c===_a,h=c===ls||c===cs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new rl(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new rl(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function q1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y1(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,v=b.length;_<v;_+=3){let E=b[_+0],T=b[_+1],P=b[_+2];d.push(E,T,T,P,P,E)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let E=_+0,T=_+1,P=_+2;d.push(E,T,T,P,P,E)}}else return;let g=new(wc(d)?Er:Tr)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Z1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,e,t){let n=new WeakMap,s=new St;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*u),P=new wr(T,v,E,u);P.type=kn,P.needsUpdate=!0;let I=_*4;for(let M=0;M<u;M++){let C=g[M],L=p[M],U=b[M],F=v*E*4*M;for(let H=0;H<C.count;H++){let O=H*I;f===!0&&(s.fromBufferAttribute(C,H),T[F+O+0]=s.x,T[F+O+1]=s.y,T[F+O+2]=s.z,T[F+O+3]=0),m===!0&&(s.fromBufferAttribute(L,H),T[F+O+4]=s.x,T[F+O+5]=s.y,T[F+O+6]=s.z,T[F+O+7]=0),x===!0&&(s.fromBufferAttribute(U,H),T[F+O+8]=s.x,T[F+O+9]=s.y,T[F+O+10]=s.z,T[F+O+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new he(v,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var gd=new rn,ju=new hi(1,1),xd=new wr,vd=new ks,_d=new Cr,Qu=[],ed=[],td=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=ed[e];t===void 0&&(t=new Int32Array(e),ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Bt(t,n)}}function ig(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Bt(t,n)}}function sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),Bt(t,n)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ju.compareFunction=jr,r=ju):r=gd,t.setTexture2D(e||r,s)}function pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vd,s)}function mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_d,s)}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xd,s)}function xg(i){switch(i){case 5126:return j1;case 35664:return Q1;case 35665:return eg;case 35666:return tg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function vg(i,e){i.uniform1fv(this.addr,e)}function _g(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function yg(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mg(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function bg(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sg(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wg(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tg(i,e){i.uniform1iv(this.addr,e)}function Eg(i,e){i.uniform2iv(this.addr,e)}function Ag(i,e){i.uniform3iv(this.addr,e)}function Cg(i,e){i.uniform4iv(this.addr,e)}function Rg(i,e){i.uniform1uiv(this.addr,e)}function Pg(i,e){i.uniform2uiv(this.addr,e)}function Ig(i,e){i.uniform3uiv(this.addr,e)}function Dg(i,e){i.uniform4uiv(this.addr,e)}function Lg(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||gd,r[o])}function Ug(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vd,r[o])}function Ng(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_d,r[o])}function Fg(i,e,t){let n=this.cache,s=e.length,r=al(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||xd,r[o])}function Og(i){switch(i){case 5126:return vg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Ig;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}var Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xg(t.type)}},Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Og(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function sd(i,e){i.seq.push(e),i.map[e.id]=e}function Bg(i,e,t){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),o=Nc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sd(t,l===void 0?new Fc(a,i,e):new Oc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Bc(a),sd(t,u)),t=u}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Bg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function rd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zg=37297,kg=0;function Vg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var od=new Xe;function Hg(i){et._getMatrix(od,et.workingColorSpace,i);let e=`mat3( ${od.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vg(i.getShaderSource(e),a)}else return r}function Gg(i,e){let t=Hg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wg(i,e){let t;switch(e){case vu:t="Linear";break;case _u:t="Reinhard";break;case yu:t="Cineon";break;case Mu:t="ACESFilmic";break;case Su:t="AgX";break;case wu:t="Neutral";break;case bu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new R;function Xg(){et.getLuminanceCoefficients(sl);let i=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Qr(i){return i!==""}function ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(Kg,$g)}var Jg=new Map;function $g(i,e){let t=Ke[e];if(t===void 0){let n=Jg.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}var jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(jg,Qg)}function Qg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function e2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function t2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function n2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function i2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pc:e="ENVMAP_BLENDING_MULTIPLY";break;case gu:e="ENVMAP_BLENDING_MIX";break;case xu:e="ENVMAP_BLENDING_ADD";break}return e}function s2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function r2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=e2(t),l=t2(t),h=n2(t),u=i2(t),d=s2(t),f=qg(t),m=Yg(r),x=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qr).join(`
`),p.length>0&&(p+=`
`)):(g=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),p=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==fi?Wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Gg("linearToOutputTexel",t.outputColorSpace),Xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),o=zc(o),o=ld(o,t),o=cd(o,t),a=zc(a),a=ld(a,t),a=cd(a,t),o=hd(o),a=hd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,v=b+p+a,E=rd(s,s.VERTEX_SHADER,_),T=rd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(T)||"",H=L.trim(),O=U.trim(),X=F.trim(),z=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,T);else{let Q=ad(s,E,"vertex"),ne=ad(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Q+`
`+ne)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||X==="")&&(ie=!1);ie&&(C.diagnostics={runnable:z,programLog:H,vertexShader:{log:O,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(T),I=new tr(s,x),S=Zg(s,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,zg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var o2=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=o2++,this.code=e,this.usedTimes=0}};function a2(i,e,t,n,s,r,o){let a=new Vs,c=new kc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,L,U){let F=L.fog,H=U.geometry,O=S.isMeshStandardMaterial?L.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),z=X&&X.mapping===qr?X.image.height:null,ie=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=Q!==void 0?Q.length:0,ce=0;H.morphAttributes.position!==void 0&&(ce=1),H.morphAttributes.normal!==void 0&&(ce=2),H.morphAttributes.color!==void 0&&(ce=3);let Be,Te,Ne,Z;if(ie){let at=Jn[ie];Be=at.vertexShader,Te=at.fragmentShader}else Be=S.vertexShader,Te=S.fragmentShader,c.update(S),Ne=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let ee=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,Je=!!S.map,Lt=!!S.matcap,D=!!X,ct=!!S.aoMap,Ge=!!S.lightMap,Fe=!!S.bumpMap,$=!!S.normalMap,Le=!!S.displacementMap,me=!!S.emissiveMap,Ie=!!S.metalnessMap,st=!!S.roughnessMap,ot=S.anisotropy>0,A=S.clearcoat>0,y=S.dispersion>0,V=S.iridescence>0,K=S.sheen>0,j=S.transmission>0,q=ot&&!!S.anisotropyMap,ye=A&&!!S.clearcoatMap,re=A&&!!S.clearcoatNormalMap,_e=A&&!!S.clearcoatRoughnessMap,Ae=V&&!!S.iridescenceMap,ae=V&&!!S.iridescenceThicknessMap,ge=K&&!!S.sheenColorMap,ke=K&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,fe=!!S.specularColorMap,Ye=!!S.specularIntensityMap,N=j&&!!S.transmissionMap,le=j&&!!S.thicknessMap,ue=!!S.gradientMap,be=!!S.alphaMap,se=S.alphaTest>0,te=!!S.alphaHash,we=!!S.extensions,We=fi;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(We=i.toneMapping);let gt={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Be,fragmentShader:Te,defines:S.defines,customVertexShaderID:Ne,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:es,alphaToCoverage:!!S.alphaToCoverage,map:Je,matcap:Lt,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:z,aoMap:ct,lightMap:Ge,bumpMap:Fe,normalMap:$,displacementMap:d&&Le,emissiveMap:me,normalMapObjectSpace:$&&S.normalMapType===Ru,normalMapTangentSpace:$&&S.normalMapType===Cu,metalnessMap:Ie,roughnessMap:st,anisotropy:ot,anisotropyMap:q,clearcoat:A,clearcoatMap:ye,clearcoatNormalMap:re,clearcoatRoughnessMap:_e,dispersion:y,iridescence:V,iridescenceMap:Ae,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:ge,sheenRoughnessMap:ke,specularMap:Ce,specularColorMap:fe,specularIntensityMap:Ye,transmission:j,transmissionMap:N,thicknessMap:le,gradientMap:ue,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:be,alphaTest:se,alphaHash:te,combine:S.combine,mapUv:Je&&x(S.map.channel),aoMapUv:ct&&x(S.aoMap.channel),lightMapUv:Ge&&x(S.lightMap.channel),bumpMapUv:Fe&&x(S.bumpMap.channel),normalMapUv:$&&x(S.normalMap.channel),displacementMapUv:Le&&x(S.displacementMap.channel),emissiveMapUv:me&&x(S.emissiveMap.channel),metalnessMapUv:Ie&&x(S.metalnessMap.channel),roughnessMapUv:st&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:ye&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(S.sheenRoughnessMap.channel),specularMapUv:Ce&&x(S.specularMap.channel),specularColorMapUv:fe&&x(S.specularColorMap.channel),specularIntensityMapUv:Ye&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:le&&x(S.thicknessMap.channel),alphaMapUv:be&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&($||ot),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(Je||be),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Je&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===ht,decodeVideoTextureEmissive:me&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===ht,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ft,flipSided:S.side===qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=m[S.type],C;if(M){let L=Jn[M];C=ku.clone(L.uniforms)}else C=S.uniforms;return C}function E(S,M){let C;for(let L=0,U=h.length;L<U;L++){let F=h[L];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new r2(i,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:I}}function l2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function c2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||c2),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function h2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fd,i.set(n,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function u2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new je};break;case"SpotLight":t={position:new R,direction:new R,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function d2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f2=0;function p2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m2(i){let e=new u2,t=d2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new Ze,o=new Ze;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,_=0,v=0,E=0,T=0,P=0;l.sort(p2);for(let S=0,M=l.length;S<M;S++){let C=l[S],L=C.color,U=C.intensity,F=C.distance,H=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],U);P++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,z=t.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=O,f++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(U),O.distance=F,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[x]=O;let X=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,X.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=H,v++}x++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(L).multiplyScalar(U),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=O,g++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let X=C.shadow,z=t.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=O,m++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(U),O.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=P,n.version=f2++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function pd(i){let e=new m2(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function g2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new pd(i),e.set(s,[a])):r>=o.length?(a=new pd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`;function _2(i,e,t){let n=new ss,s=new he,r=new he,o=new St,a=new jo({depthPacking:Au}),c=new Qo,l={},h=t.maxTextureSize,u={[zn]:qt,[qt]:zn,[Ft]:Ft},d=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:x2,fragmentShader:v2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new xt;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let p=this.type;this.render=function(T,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(di),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==Zn&&this.type===Zn,F=p===Zn&&this.type!==Zn;for(let H=0,O=T.length;H<O;H++){let X=T[H],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ie=z.getFrameExtents();if(s.multiply(ie),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,z.mapSize.y=r.y)),z.map===null||U===!0||F===!0){let ne=this.type!==Zn?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new It(s.x,s.y,ne),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Q=z.getViewportCount();for(let ne=0;ne<Q;ne++){let ce=z.getViewport(ne);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),L.viewport(o),z.updateMatrices(X,ne),n=z.getFrustum(),v(P,I,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Zn&&b(z,I),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function b(T,P){let I=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new It(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,I,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,I,f,x,null)}function _(T,P,I,S){let M=null,C=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let L=M.uuid,U=P.uuid,F=l[L];F===void 0&&(F={},l[L]=F);let H=F[U];H===void 0&&(H=M.clone(),F[U]=H,P.addEventListener("dispose",E)),M=H}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Zn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=I}return M}function v(T,P,I,S,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let U=e.update(T),F=T.material;if(Array.isArray(F)){let H=U.groups;for(let O=0,X=H.length;O<X;O++){let z=H[O],ie=F[z.materialIndex];if(ie&&ie.visible){let Q=_(T,ie,S,M);T.onBeforeShadow(i,T,P,I,U,Q,z),i.renderBufferDirect(I,null,U,Q,T,z),T.onAfterShadow(i,T,P,I,U,Q,z)}}}else if(F.visible){let H=_(T,F,S,M);T.onBeforeShadow(i,T,P,I,U,H,null),i.renderBufferDirect(I,null,U,H,T,null),T.onAfterShadow(i,T,P,I,U,H,null)}}let L=T.children;for(let U=0,F=L.length;U<F;U++)v(L[U],P,I,S,M)}function E(T){T.target.removeEventListener("dispose",E);for(let I in l){let S=l[I],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var y2={[ua]:da,[fa]:ga,[pa]:xa,[ji]:ma,[da]:ua,[ga]:fa,[xa]:pa,[ma]:ji};function M2(i,e){function t(){let N=!1,le=new St,ue=null,be=new St(0,0,0,0);return{setMask:function(se){ue!==se&&!N&&(i.colorMask(se,se,se,se),ue=se)},setLocked:function(se){N=se},setClear:function(se,te,we,We,gt){gt===!0&&(se*=We,te*=We,we*=We),le.set(se,te,we,We),be.equals(le)===!1&&(i.clearColor(se,te,we,We),be.copy(le))},reset:function(){N=!1,ue=null,be.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,ue=null,be=null,se=null;return{setReversed:function(te){if(le!==te){let we=e.get("EXT_clip_control");te?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),le=te;let We=se;se=null,this.setClear(We)}},getReversed:function(){return le},setTest:function(te){te?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(te){ue!==te&&!N&&(i.depthMask(te),ue=te)},setFunc:function(te){if(le&&(te=y2[te]),be!==te){switch(te){case ua:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=te}},setLocked:function(te){N=te},setClear:function(te){se!==te&&(le&&(te=1-te),i.clearDepth(te),se=te)},reset:function(){N=!1,ue=null,be=null,se=null,le=!1}}}function s(){let N=!1,le=null,ue=null,be=null,se=null,te=null,we=null,We=null,gt=null;return{setTest:function(at){N||(at?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(at){le!==at&&!N&&(i.stencilMask(at),le=at)},setFunc:function(at,ii,Xn){(ue!==at||be!==ii||se!==Xn)&&(i.stencilFunc(at,ii,Xn),ue=at,be=ii,se=Xn)},setOp:function(at,ii,Xn){(te!==at||we!==ii||We!==Xn)&&(i.stencilOp(at,ii,Xn),te=at,we=ii,We=Xn)},setLocked:function(at){N=at},setClear:function(at){gt!==at&&(i.clearStencil(at),gt=at)},reset:function(){N=!1,le=null,ue=null,be=null,se=null,te=null,we=null,We=null,gt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,E=null,T=null,P=new je(0,0,0),I=0,S=!1,M=null,C=null,L=null,U=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=X>=2);let ie=null,Q={},ne=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Be=new St().fromArray(ne),Te=new St().fromArray(ce);function Ne(N,le,ue,be){let se=new Uint8Array(4),te=i.createTexture();i.bindTexture(N,te),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<ue;we++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(le+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return te}let Z={};Z[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(ji),Fe(!1),$(cc),ee(i.CULL_FACE),ct(di);function ee(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ve(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ze(N,le){return u[N]!==le?(i.bindFramebuffer(N,le),u[N]=le,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Ee(N,le){let ue=f,be=!1;if(N){ue=d.get(le),ue===void 0&&(ue=[],d.set(le,ue));let se=N.textures;if(ue.length!==se.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let te=0,we=se.length;te<we;te++)ue[te]=i.COLOR_ATTACHMENT0+te;ue.length=se.length,be=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,be=!0);be&&i.drawBuffers(ue)}function Je(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Lt={[qn]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};Lt[nu]=i.MIN,Lt[iu]=i.MAX;let D={[su]:i.ZERO,[Xr]:i.ONE,[ru]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[au]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(N,le,ue,be,se,te,we,We,gt,at){if(N===di){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),N!==ha){if(N!==g||at!==S){if((p!==qn||v!==qn)&&(i.blendEquation(i.FUNC_ADD),p=qn,v=qn),at)switch(N){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,_=null,E=null,T=null,P.set(0,0,0),I=0,g=N,S=at}return}se=se||le,te=te||ue,we=we||be,(le!==p||se!==v)&&(i.blendEquationSeparate(Lt[le],Lt[se]),p=le,v=se),(ue!==b||be!==_||te!==E||we!==T)&&(i.blendFuncSeparate(D[ue],D[be],D[te],D[we]),b=ue,_=be,E=te,T=we),(We.equals(P)===!1||gt!==I)&&(i.blendColor(We.r,We.g,We.b,gt),P.copy(We),I=gt),g=N,S=!1}function Ge(N,le){N.side===Ft?ve(i.CULL_FACE):ee(i.CULL_FACE);let ue=N.side===qt;le&&(ue=!ue),Fe(ue),N.blending===$i&&N.transparent===!1?ct(di):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let be=N.stencilWrite;a.setTest(be),be&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function $(N){N!==$h?(ee(i.CULL_FACE),N!==C&&(N===cc?i.cullFace(i.BACK):N===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),C=N}function Le(N){N!==L&&(O&&i.lineWidth(N),L=N)}function me(N,le,ue){N?(ee(i.POLYGON_OFFSET_FILL),(U!==le||F!==ue)&&(i.polygonOffset(le,ue),U=le,F=ue)):ve(i.POLYGON_OFFSET_FILL)}function Ie(N){N?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function st(N){N===void 0&&(N=i.TEXTURE0+H-1),ie!==N&&(i.activeTexture(N),ie=N)}function ot(N,le,ue){ue===void 0&&(ie===null?ue=i.TEXTURE0+H-1:ue=ie);let be=Q[ue];be===void 0&&(be={type:void 0,texture:void 0},Q[ue]=be),(be.type!==N||be.texture!==le)&&(ie!==ue&&(i.activeTexture(ue),ie=ue),i.bindTexture(N,le||Z[N]),be.type=N,be.texture=le)}function A(){let N=Q[ie];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(N){Be.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Be.copy(N))}function ke(N){Te.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Te.copy(N))}function Ce(N,le){let ue=l.get(le);ue===void 0&&(ue=new WeakMap,l.set(le,ue));let be=ue.get(N);be===void 0&&(be=i.getUniformBlockIndex(le,N.name),ue.set(N,be))}function fe(N,le){let be=l.get(le).get(N);c.get(le)!==be&&(i.uniformBlockBinding(le,be,N.__bindingPointIndex),c.set(le,be))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,Q={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,_=null,v=null,E=null,T=null,P=new je(0,0,0),I=0,S=!1,M=null,C=null,L=null,U=null,F=null,Be.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ve,bindFramebuffer:ze,drawBuffers:Ee,useProgram:Je,setBlending:ct,setMaterial:Ge,setFlipSided:Fe,setCullFace:$,setLineWidth:Le,setPolygonOffset:me,setScissorTest:Ie,activeTexture:st,bindTexture:ot,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:Ae,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:fe,texStorage2D:re,texStorage3D:_e,texSubImage2D:K,texSubImage3D:j,compressedTexSubImage2D:q,compressedTexSubImage3D:ye,scissor:ge,viewport:ke,reset:Ye}}function b2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return f?new OffscreenCanvas(A,y):Os("canvas")}function x(A,y,V){let K=1,j=ot(A);if((j.width>V||j.height>V)&&(K=V/Math.max(j.width,j.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(K*j.width),ye=Math.floor(K*j.height);u===void 0&&(u=m(q,ye));let re=y?m(q,ye):u;return re.width=q,re.height=ye,re.getContext("2d").drawImage(A,0,0,q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+ye+")."),re}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,y,V,K,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=y;if(y===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),y===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),y===i.RGBA){let ye=j?br:et.getTransfer(K);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=ye===ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(A,y){let V;return A?y===null||y===Pn||y===Ks?V=i.DEPTH24_STENCIL8:y===kn?V=i.DEPTH32F_STENCIL8:y===Ys&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Pn||y===Ks?V=i.DEPTH_COMPONENT24:y===kn?V=i.DEPTH_COMPONENT32F:y===Ys&&(V=i.DEPTH_COMPONENT16),V}function E(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==Xt?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function T(A){let y=A.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function P(A){let y=A.target;y.removeEventListener("dispose",P),M(y)}function I(A){let y=n.get(A);if(y.__webglInit===void 0)return;let V=A.source,K=d.get(V);if(K){let j=K[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(A),Object.keys(K).length===0&&d.delete(V)}n.remove(A)}function S(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let V=A.source,K=d.get(V);delete K[y.__cacheKey],o.memory.textures--}function M(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let j=0;j<y.__webglFramebuffer[K].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[K][j]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=A.textures;for(let K=0,j=V.length;K<j;K++){let q=n.get(V[K]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(A)}let C=0;function L(){C=0}function U(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function F(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function H(A,y){let V=n.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function O(A,y){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Z(V,A,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function X(A,y){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Z(V,A,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function z(A,y){let V=n.get(A);if(A.version>0&&V.__version!==A.version){ee(V,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}let ie={[Qi]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},Q={[ln]:i.NEAREST,[Tu]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},ne={[Pu]:i.NEVER,[Fu]:i.ALWAYS,[Iu]:i.LESS,[jr]:i.LEQUAL,[Du]:i.EQUAL,[Nu]:i.GEQUAL,[Lu]:i.GREATER,[Uu]:i.NOTEQUAL};function ce(A,y){if(y.type===kn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Xt||y.magFilter===ya||y.magFilter===Yr||y.magFilter===_n||y.minFilter===Xt||y.minFilter===ya||y.minFilter===Yr||y.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Q[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Q[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==Yr&&y.minFilter!==_n||y.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Be(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",T));let K=y.source,j=d.get(K);j===void 0&&(j={},d.set(K,j));let q=F(y);if(q!==A.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[q].usedTimes++;let ye=j[A.__cacheKey];ye!==void 0&&(j[A.__cacheKey].usedTimes--,ye.usedTimes===0&&S(y)),A.__cacheKey=q,A.__webglTexture=j[q].texture}return V}function Te(A,y,V){return Math.floor(Math.floor(A/V)/y)}function Ne(A,y,V,K){let q=A.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,K,y.data);else{q.sort((ae,ge)=>ae.start-ge.start);let ye=0;for(let ae=1;ae<q.length;ae++){let ge=q[ye],ke=q[ae],Ce=ge.start+ge.count,fe=Te(ke.start,y.width,4),Ye=Te(ge.start,y.width,4);ke.start<=Ce+1&&fe===Ye&&Te(ke.start+ke.count-1,y.width,4)===fe?ge.count=Math.max(ge.count,ke.start+ke.count-ge.start):(++ye,q[ye]=ke)}q.length=ye+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),_e=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ae=0,ge=q.length;ae<ge;ae++){let ke=q[ae],Ce=Math.floor(ke.start/4),fe=Math.ceil(ke.count/4),Ye=Ce%y.width,N=Math.floor(Ce/y.width),le=fe,ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ye,N,le,ue,V,K,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Z(A,y,V){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);let j=Be(A,y),q=y.source;t.bindTexture(K,A.__webglTexture,i.TEXTURE0+V);let ye=n.get(q);if(q.version!==ye.__version||j===!0){t.activeTexture(i.TEXTURE0+V);let re=et.getPrimaries(et.workingColorSpace),_e=y.colorSpace===pi?null:et.getPrimaries(y.colorSpace),Ae=y.colorSpace===pi||re===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ae=x(y.image,!1,s.maxTextureSize);ae=st(y,ae);let ge=r.convert(y.format,y.colorSpace),ke=r.convert(y.type),Ce=_(y.internalFormat,ge,ke,y.colorSpace,y.isVideoTexture);ce(K,y);let fe,Ye=y.mipmaps,N=y.isVideoTexture!==!0,le=ye.__version===void 0||j===!0,ue=q.dataReady,be=E(y,ae);if(y.isDepthTexture)Ce=v(y.format===Js,y.type),le&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ge,ke,null));else if(y.isDataTexture)if(Ye.length>0){N&&le&&t.texStorage2D(i.TEXTURE_2D,be,Ce,Ye[0].width,Ye[0].height);for(let se=0,te=Ye.length;se<te;se++)fe=Ye[se],N?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,ge,ke,fe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,fe.width,fe.height,0,ge,ke,fe.data);y.generateMipmaps=!1}else N?(le&&t.texStorage2D(i.TEXTURE_2D,be,Ce,ae.width,ae.height),ue&&Ne(y,ae,ge,ke)):t.texImage2D(i.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ge,ke,ae.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){N&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ce,Ye[0].width,Ye[0].height,ae.depth);for(let se=0,te=Ye.length;se<te;se++)if(fe=Ye[se],y.format!==In)if(ge!==null)if(N){if(ue)if(y.layerUpdates.size>0){let we=Rc(fe.width,fe.height,y.format,y.type);for(let We of y.layerUpdates){let gt=fe.data.subarray(We*we/fe.data.BYTES_PER_ELEMENT,(We+1)*we/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,We,fe.width,fe.height,1,ge,gt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ae.depth,ge,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ce,fe.width,fe.height,ae.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ae.depth,ge,ke,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ce,fe.width,fe.height,ae.depth,0,ge,ke,fe.data)}else{N&&le&&t.texStorage2D(i.TEXTURE_2D,be,Ce,Ye[0].width,Ye[0].height);for(let se=0,te=Ye.length;se<te;se++)fe=Ye[se],y.format!==In?ge!==null?N?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,ge,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ce,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,ge,ke,fe.data):t.texImage2D(i.TEXTURE_2D,se,Ce,fe.width,fe.height,0,ge,ke,fe.data)}else if(y.isDataArrayTexture)if(N){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ce,ae.width,ae.height,ae.depth),ue)if(y.layerUpdates.size>0){let se=Rc(ae.width,ae.height,y.format,y.type);for(let te of y.layerUpdates){let we=ae.data.subarray(te*se/ae.data.BYTES_PER_ELEMENT,(te+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,ge,ke,we)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,ke,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ae.width,ae.height,ae.depth,0,ge,ke,ae.data);else if(y.isData3DTexture)N?(le&&t.texStorage3D(i.TEXTURE_3D,be,Ce,ae.width,ae.height,ae.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,ke,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ae.width,ae.height,ae.depth,0,ge,ke,ae.data);else if(y.isFramebufferTexture){if(le)if(N)t.texStorage2D(i.TEXTURE_2D,be,Ce,ae.width,ae.height);else{let se=ae.width,te=ae.height;for(let we=0;we<be;we++)t.texImage2D(i.TEXTURE_2D,we,Ce,se,te,0,ge,ke,null),se>>=1,te>>=1}}else if(Ye.length>0){if(N&&le){let se=ot(Ye[0]);t.texStorage2D(i.TEXTURE_2D,be,Ce,se.width,se.height)}for(let se=0,te=Ye.length;se<te;se++)fe=Ye[se],N?ue&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge,ke,fe):t.texImage2D(i.TEXTURE_2D,se,Ce,ge,ke,fe);y.generateMipmaps=!1}else if(N){if(le){let se=ot(ae);t.texStorage2D(i.TEXTURE_2D,be,Ce,se.width,se.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,ke,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ge,ke,ae);g(y)&&p(K),ye.__version=q.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ee(A,y,V){if(y.image.length!==6)return;let K=Be(A,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let q=n.get(j);if(j.version!==q.__version||K===!0){t.activeTexture(i.TEXTURE0+V);let ye=et.getPrimaries(et.workingColorSpace),re=y.colorSpace===pi?null:et.getPrimaries(y.colorSpace),_e=y.colorSpace===pi||ye===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,ae=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let te=0;te<6;te++)!Ae&&!ae?ge[te]=x(y.image[te],!0,s.maxCubemapSize):ge[te]=ae?y.image[te].image:y.image[te],ge[te]=st(y,ge[te]);let ke=ge[0],Ce=r.convert(y.format,y.colorSpace),fe=r.convert(y.type),Ye=_(y.internalFormat,Ce,fe,y.colorSpace),N=y.isVideoTexture!==!0,le=q.__version===void 0||K===!0,ue=j.dataReady,be=E(y,ke);ce(i.TEXTURE_CUBE_MAP,y);let se;if(Ae){N&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ye,ke.width,ke.height);for(let te=0;te<6;te++){se=ge[te].mipmaps;for(let we=0;we<se.length;we++){let We=se[we];y.format!==In?Ce!==null?N?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,0,0,We.width,We.height,Ce,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,0,0,We.width,We.height,Ce,fe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,Ye,We.width,We.height,0,Ce,fe,We.data)}}}else{if(se=y.mipmaps,N&&le){se.length>0&&be++;let te=ot(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Ye,te.width,te.height)}for(let te=0;te<6;te++)if(ae){N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ge[te].width,ge[te].height,Ce,fe,ge[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ye,ge[te].width,ge[te].height,0,Ce,fe,ge[te].data);for(let we=0;we<se.length;we++){let gt=se[we].image[te].image;N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,0,0,gt.width,gt.height,Ce,fe,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,Ye,gt.width,gt.height,0,Ce,fe,gt.data)}}else{N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce,fe,ge[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ye,Ce,fe,ge[te]);for(let we=0;we<se.length;we++){let We=se[we];N?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,0,0,Ce,fe,We.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,Ye,Ce,fe,We.image[te])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),q.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ve(A,y,V,K,j,q){let ye=r.convert(V.format,V.colorSpace),re=r.convert(V.type),_e=_(V.internalFormat,ye,re,V.colorSpace),Ae=n.get(y),ae=n.get(V);if(ae.__renderTarget=y,!Ae.__hasExternalTextures){let ge=Math.max(1,y.width>>q),ke=Math.max(1,y.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,q,_e,ge,ke,y.depth,0,ye,re,null):t.texImage2D(j,q,_e,ge,ke,0,ye,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,j,ae.__webglTexture,0,Le(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,j,ae.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(A,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let K=y.depthTexture,j=K&&K.isDepthTexture?K.type:null,q=v(y.stencilBuffer,j),ye=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Le(y);me(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,q,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,A)}else{let K=y.textures;for(let j=0;j<K.length;j++){let q=K[j],ye=r.convert(q.format,q.colorSpace),re=r.convert(q.type),_e=_(q.internalFormat,ye,re,q.colorSpace),Ae=Le(y);V&&me(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,_e,y.width,y.height):me(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,_e,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_e,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);let j=K.__webglTexture,q=Le(y);if(y.depthTexture.format===Ns)me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===Js)me(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Je(A){let y=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let K=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",j)};K.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=K}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=A.texture.mipmaps;K&&K.length>0?Ee(y.__webglFramebuffer[0],A):Ee(y.__webglFramebuffer,A)}else if(V){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),ze(y.__webglDepthbuffer[K],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else{let K=A.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ze(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(A,y,V){let K=n.get(A);y!==void 0&&ve(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Je(A)}function D(A){let y=A.texture,V=n.get(A),K=n.get(y);A.addEventListener("dispose",P);let j=A.textures,q=A.isWebGLCubeRenderTarget===!0,ye=j.length>1;if(ye||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[re]=[];for(let _e=0;_e<y.mipmaps.length;_e++)V.__webglFramebuffer[re][_e]=i.createFramebuffer()}else V.__webglFramebuffer[re]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let re=0;re<y.mipmaps.length;re++)V.__webglFramebuffer[re]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ye)for(let re=0,_e=j.length;re<_e;re++){let Ae=n.get(j[re]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&me(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){let _e=j[re];V.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[re]);let Ae=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),ge=_(_e.internalFormat,Ae,ae,_e.colorSpace,A.isXRRenderTarget===!0),ke=Le(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ge,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,V.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ce(i.TEXTURE_CUBE_MAP,y);for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)ve(V.__webglFramebuffer[re][_e],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,_e);else ve(V.__webglFramebuffer[re],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);g(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let re=0,_e=j.length;re<_e;re++){let Ae=j[re],ae=n.get(Ae),ge=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ae.__webglTexture),ce(ge,Ae),ve(V.__webglFramebuffer,A,Ae,i.COLOR_ATTACHMENT0+re,ge,0),g(Ae)&&p(ge)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),ce(re,y),y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)ve(V.__webglFramebuffer[_e],A,y,i.COLOR_ATTACHMENT0,re,_e);else ve(V.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,re,0);g(y)&&p(re),t.unbindTexture()}A.depthBuffer&&Je(A)}function ct(A){let y=A.textures;for(let V=0,K=y.length;V<K;V++){let j=y[V];if(g(j)){let q=b(A),ye=n.get(j).__webglTexture;t.bindTexture(q,ye),p(q),t.unbindTexture()}}}let Ge=[],Fe=[];function $(A){if(A.samples>0){if(me(A)===!1){let y=A.textures,V=A.width,K=A.height,j=i.COLOR_BUFFER_BIT,q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(A),re=y.length>1;if(re)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let _e=A.texture.mipmaps;_e&&_e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let ae=n.get(y[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,j,i.NEAREST),c===!0&&(Ge.length=0,Fe.length=0,Ge.push(i.COLOR_ATTACHMENT0+Ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ge.push(q),Fe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let ae=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Le(A){return Math.min(s.maxSamples,A.samples)}function me(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ie(A){let y=o.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function st(A,y){let V=A.colorSpace,K=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==es&&V!==pi&&(et.getTransfer(V)===ht?(K!==In||j!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Lt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=me}function S2(i,e){function t(n,s=pi){let r,o=et.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===xc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===In)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Zr||n===Kr||n===Jr||n===$r)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ca||n===Ra||n===Pa||n===Ia)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===La||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Da||n===La)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Na)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Ja||n===$a)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Qa||n===el||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T2=`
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

}`,Hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:w2,fragmentShader:T2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Hc,p={},b=t.getContextAttributes(),_=null,v=null,E=[],T=[],P=new he,I=null,S=new Nt;S.viewport=new St;let M=new Nt;M.viewport=new St;let C=[S,M],L=new ca,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=E[Z];return ee===void 0&&(ee=new Hs,E[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=E[Z];return ee===void 0&&(ee=new Hs,E[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=E[Z];return ee===void 0&&(ee=new Hs,E[Z]=ee),ee.getHandSpace()};function H(Z){let ee=T.indexOf(Z.inputSource);if(ee===-1)return;let ve=E[ee];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,l||o),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<E.length;Z++){let ee=T[Z];ee!==null&&(T[Z]=null,E[Z].disconnect(ee))}U=null,F=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(_),f=null,d=null,u=null,s=null,v=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ze=null,Ee=null;b.depth&&(Ee=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?Js:Ns,ze=b.stencil?Ks:Pn);let Je={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new It(d.textureWidth,d.textureHeight,{format:In,type:Kn,depthTexture:new hi(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new It(f.framebufferWidth,f.framebufferHeight,{format:In,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Z){for(let ee=0;ee<Z.removed.length;ee++){let ve=Z.removed[ee],ze=T.indexOf(ve);ze>=0&&(T[ze]=null,E[ze].disconnect(ve))}for(let ee=0;ee<Z.added.length;ee++){let ve=Z.added[ee],ze=T.indexOf(ve);if(ze===-1){for(let Je=0;Je<E.length;Je++)if(Je>=T.length){T.push(ve),ze=Je;break}else if(T[Je]===null){T[Je]=ve,ze=Je;break}if(ze===-1)break}let Ee=E[ze];Ee&&Ee.connect(ve)}}let z=new R,ie=new R;function Q(Z,ee,ve){z.setFromMatrixPosition(ee.matrixWorld),ie.setFromMatrixPosition(ve.matrixWorld);let ze=z.distanceTo(ie),Ee=ee.projectionMatrix.elements,Je=ve.projectionMatrix.elements,Lt=Ee[14]/(Ee[10]-1),D=Ee[14]/(Ee[10]+1),ct=(Ee[9]+1)/Ee[5],Ge=(Ee[9]-1)/Ee[5],Fe=(Ee[8]-1)/Ee[0],$=(Je[8]+1)/Je[0],Le=Lt*Fe,me=Lt*$,Ie=ze/(-Fe+$),st=Ie*-Fe;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(st),Z.translateZ(Ie),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ee[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let ot=Lt+Ie,A=D+Ie,y=Le-st,V=me+(ze-st),K=ct*D/A*ot,j=Ge*D/A*ot;Z.projectionMatrix.makePerspective(y,V,K,j,ot,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ne(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ee=Z.near,ve=Z.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),L.near=M.near=S.near=ee,L.far=M.far=S.far=ve,(U!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,F=L.far),L.layers.mask=Z.layers.mask|6,S.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let ze=Z.parent,Ee=L.cameras;ne(L,ze);for(let Je=0;Je<Ee.length;Je++)ne(Ee[Je],ze);Ee.length===2?Q(L,S,M):L.projectionMatrix.copy(S.projectionMatrix),ce(Z,L,ze)};function ce(Z,ee,ve){ve===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let Be=null;function Te(Z,ee){if(h=ee.getViewerPose(l||o),m=ee,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ze=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,ze=!0);for(let D=0;D<ve.length;D++){let ct=ve[D],Ge=null;if(f!==null)Ge=f.getViewport(ct);else{let $=u.getViewSubImage(d,ct);Ge=$.viewport,D===0&&(e.setRenderTargetTextures(v,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(v))}let Fe=C[D];Fe===void 0&&(Fe=new Nt,Fe.layers.enable(D),Fe.viewport=new St,C[D]=Fe),Fe.matrix.fromArray(ct.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(ct.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),D===0&&(L.matrix.copy(Fe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ze===!0&&L.cameras.push(Fe)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(ve[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Ee&&Ee.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ve.length;D++){let ct=ve[D].camera;if(ct){let Ge=p[ct];Ge||(Ge=new Pr,p[ct]=Ge);let Fe=u.getCameraImage(ct);Ge.sourceTexture=Fe}}}}for(let ve=0;ve<E.length;ve++){let ze=T[ve],Ee=E[ve];ze!==null&&Ee!==void 0&&Ee.update(ze,ee,l||o)}Be&&Be(Z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let Ne=new md;Ne.setAnimationLoop(Te),this.setAnimationLoop=function(Z){Be=Z},this.dispose=function(){}}},ds=new Rt,E2=new Ze;function A2(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Tc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,ds.copy(v),ds.x*=-1,ds.y*=-1,ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(ds)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function l(b,_){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let E=_.program;n.updateUBOMapping(b,E);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),E=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,P=v.length;T<P;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,M=I.length;S<M;S++){let C=I[S];if(f(C,T,S,E)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],F=0;for(let H=0;H<U.length;H++){let O=U[H],X=x(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+F,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,v,E){let T=b.value,P=_+"_"+v;if(E[P]===void 0)return typeof T=="number"||typeof T=="boolean"?E[P]=T:E[P]=T.clone(),!0;{let I=E[P];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return E[P]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(b){let _=b.uniforms,v=0,E=16;for(let P=0,I=_.length;P<I;P++){let S=Array.isArray(_[P])?_[P]:[_[P]];for(let M=0,C=S.length;M<C;M++){let L=S[M],U=Array.isArray(L.value)?L.value:[L.value];for(let F=0,H=U.length;F<H;F++){let O=U[F],X=x(O),z=v%E,ie=z%X.boundary,Q=z+ie;v+=ie,Q!==0&&E-Q<X.storage&&(v+=E-Q),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=X.storage}}}let T=v%E;return T>0&&(v+=E-T),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ol=class{constructor(e={}){let{canvas:t=Ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=gn;let T=0,P=0,I=null,S=-1,M=null,C=new St,L=new St,U=null,F=new je(0),H=0,O=t.width,X=t.height,z=1,ie=null,Q=null,ne=new St(0,0,O,X),ce=new St(0,0,O,X),Be=!1,Te=new ss,Ne=!1,Z=!1,ee=new Ze,ve=new R,ze=new St,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Lt(){return I===null?z:1}let D=n;function ct(w,B){return t.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",se,!1),D===null){let B="webgl2";if(D=ct(B,w),D===null)throw ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ge,Fe,$,Le,me,Ie,st,ot,A,y,V,K,j,q,ye,re,_e,Ae,ae,ge,ke,Ce,fe,Ye;function N(){Ge=new q1(D),Ge.init(),Ce=new S2(D,Ge),Fe=new z1(D,Ge,e,Ce),$=new M2(D,Ge),Fe.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),Le=new K1(D),me=new l2,Ie=new b2(D,Ge,$,me,Fe,Ce,Le),st=new V1(v),ot=new X1(v),A=new tm(D),fe=new O1(D,A),y=new Y1(D,A,Le,fe),V=new $1(D,y,A,Le),ae=new J1(D,Fe,Ie),re=new k1(me),K=new a2(v,st,ot,Ge,Fe,fe,re),j=new A2(v,me),q=new h2,ye=new g2(Ge),Ae=new F1(v,st,ot,$,V,f,c),_e=new _2(v,V,Fe),Ye=new C2(D,Le,Fe,$),ge=new B1(D,Ge,Le),ke=new Z1(D,Ge,Le),Le.programs=K.programs,v.capabilities=Fe,v.extensions=Ge,v.properties=me,v.renderLists=q,v.shadowMap=_e,v.state=$,v.info=Le}N();let le=new Gc(v,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(O,X,!1))},this.getSize=function(w){return w.set(O,X)},this.setSize=function(w,B,G=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,X=B,t.width=Math.floor(w*z),t.height=Math.floor(B*z),G===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(O*z,X*z).floor()},this.setDrawingBufferSize=function(w,B,G){O=w,X=B,z=G,t.width=Math.floor(w*G),t.height=Math.floor(B*G),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,B,G,W){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,B,G,W),$.viewport(C.copy(ne).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,B,G,W){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,B,G,W),$.scissor(L.copy(ce).multiplyScalar(z).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(w){$.setScissorTest(Be=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){Q=w},this.getClearColor=function(w){return w.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,G=!0){let W=0;if(w){let k=!1;if(I!==null){let oe=I.texture.format;k=oe===Aa||oe===Ea||oe===Ta}if(k){let oe=I.texture.type,pe=oe===Kn||oe===Pn||oe===Ys||oe===Ks||oe===ba||oe===Sa,Se=Ae.getClearColor(),Me=Ae.getClearAlpha(),Oe=Se.r,Ve=Se.g,De=Se.b;pe?(m[0]=Oe,m[1]=Ve,m[2]=De,m[3]=Me,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Oe,x[1]=Ve,x[2]=De,x[3]=Me,D.clearBufferiv(D.COLOR,0,x))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ae.dispose(),q.dispose(),ye.dispose(),me.dispose(),st.dispose(),ot.dispose(),V.dispose(),fe.dispose(),Ye.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",Xn),le.removeEventListener("sessionend",mh),Hi.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Le.autoReset,B=_e.enabled,G=_e.autoUpdate,W=_e.needsUpdate,k=_e.type;N(),Le.autoReset=w,_e.enabled=B,_e.autoUpdate=G,_e.needsUpdate=W,_e.type=k}function se(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function te(w){let B=w.target;B.removeEventListener("dispose",te),we(B)}function we(w){We(w),me.remove(w)}function We(w){let B=me.get(w).programs;B!==void 0&&(B.forEach(function(G){K.releaseProgram(G)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,G,W,k,oe){B===null&&(B=Ee);let pe=k.isMesh&&k.matrixWorld.determinant()<0,Se=bf(w,B,G,W,k);$.setMaterial(W,pe);let Me=G.index,Oe=1;if(W.wireframe===!0){if(Me=y.getWireframeAttribute(G),Me===void 0)return;Oe=2}let Ve=G.drawRange,De=G.attributes.position,$e=Ve.start*Oe,ut=(Ve.start+Ve.count)*Oe;oe!==null&&($e=Math.max($e,oe.start*Oe),ut=Math.min(ut,(oe.start+oe.count)*Oe)),Me!==null?($e=Math.max($e,0),ut=Math.min(ut,Me.count)):De!=null&&($e=Math.max($e,0),ut=Math.min(ut,De.count));let Ct=ut-$e;if(Ct<0||Ct===1/0)return;fe.setup(k,W,Se,G,Me);let _t,pt=ge;if(Me!==null&&(_t=A.get(Me),pt=ke,pt.setIndex(_t)),k.isMesh)W.wireframe===!0?($.setLineWidth(W.wireframeLinewidth*Lt()),pt.setMode(D.LINES)):pt.setMode(D.TRIANGLES);else if(k.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),$.setLineWidth(Ue*Lt()),k.isLineSegments?pt.setMode(D.LINES):k.isLineLoop?pt.setMode(D.LINE_LOOP):pt.setMode(D.LINE_STRIP)}else k.isPoints?pt.setMode(D.POINTS):k.isSprite&&pt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))pt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ue=k._multiDrawStarts,Tt=k._multiDrawCounts,tt=k._multiDrawCount,dn=Me?A.get(Me).bytesPerElement:1,gs=me.get(W).currentProgram.getUniforms();for(let fn=0;fn<tt;fn++)gs.setValue(D,"_gl_DrawID",fn),pt.render(Ue[fn]/dn,Tt[fn])}else if(k.isInstancedMesh)pt.renderInstances($e,Ct,k.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tt=Math.min(G.instanceCount,Ue);pt.renderInstances($e,Ct,Tt)}else pt.render($e,Ct)};function gt(w,B,G){w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=qt,w.needsUpdate=!0,oo(w,B,G),w.side=zn,w.needsUpdate=!0,oo(w,B,G),w.side=Ft):oo(w,B,G)}this.compile=function(w,B,G=null){G===null&&(G=w),p=ye.get(G),p.init(B),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==G&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let oe=k.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){let Se=oe[pe];gt(Se,G,k),W.add(Se)}else gt(oe,G,k),W.add(oe)}),p=_.pop(),W},this.compileAsync=function(w,B,G=null){let W=this.compile(w,B,G);return new Promise(k=>{function oe(){if(W.forEach(function(pe){me.get(pe).currentProgram.isReady()&&W.delete(pe)}),W.size===0){k(w);return}setTimeout(oe,10)}Ge.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let at=null;function ii(w){at&&at(w)}function Xn(){Hi.stop()}function mh(){Hi.start()}let Hi=new md;Hi.setAnimationLoop(ii),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){at=w,le.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},le.addEventListener("sessionstart",Xn),le.addEventListener("sessionend",mh),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,I),p=ye.get(w,_.length),p.init(B),_.push(p),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Te.setFromProjectionMatrix(ee,Bn,B.reversedDepth),Z=this.localClippingEnabled,Ne=re.init(this.clippingPlanes,Z),g=q.get(w,b.length),g.init(),b.push(g),le.enabled===!0&&le.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&Tl(oe,B,-1/0,v.sortObjects)}Tl(w,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ie,Q),Je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Je&&Ae.addToRenderList(g,w),this.info.render.frame++,Ne===!0&&re.beginShadows();let G=p.state.shadowsArray;_e.render(G,w,B),Ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let oe=B.cameras;if(k.length>0)for(let pe=0,Se=oe.length;pe<Se;pe++){let Me=oe[pe];xh(W,k,w,Me)}Je&&Ae.render(w);for(let pe=0,Se=oe.length;pe<Se;pe++){let Me=oe[pe];gh(g,w,Me,Me.viewport)}}else k.length>0&&xh(W,k,w,B),Je&&Ae.render(w),gh(g,w,B);I!==null&&P===0&&(Ie.updateMultisampleRenderTarget(I),Ie.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(v,w,B),fe.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],Ne===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Tl(w,B,G,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Te.intersectsSprite(w)){W&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ee);let pe=V.update(w),Se=w.material;Se.visible&&g.push(w,pe,Se,G,ze.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Te.intersectsObject(w))){let pe=V.update(w),Se=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ze.copy(pe.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(ee)),Array.isArray(Se)){let Me=pe.groups;for(let Oe=0,Ve=Me.length;Oe<Ve;Oe++){let De=Me[Oe],$e=Se[De.materialIndex];$e&&$e.visible&&g.push(w,pe,$e,G,ze.z,De)}}else Se.visible&&g.push(w,pe,Se,G,ze.z,null)}}let oe=w.children;for(let pe=0,Se=oe.length;pe<Se;pe++)Tl(oe[pe],B,G,W)}function gh(w,B,G,W){let k=w.opaque,oe=w.transmissive,pe=w.transparent;p.setupLightsView(G),Ne===!0&&re.setGlobalState(v.clippingPlanes,G),W&&$.viewport(C.copy(W)),k.length>0&&ro(k,B,G),oe.length>0&&ro(oe,B,G),pe.length>0&&ro(pe,B,G),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function xh(w,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new It(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Zs:Kn,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let oe=p.state.transmissionRenderTarget[W.id],pe=W.viewport||C;oe.setSize(pe.z*v.transmissionResolutionScale,pe.w*v.transmissionResolutionScale);let Se=v.getRenderTarget(),Me=v.getActiveCubeFace(),Oe=v.getActiveMipmapLevel();v.setRenderTarget(oe),v.getClearColor(F),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Je&&Ae.render(G);let Ve=v.toneMapping;v.toneMapping=fi;let De=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ne===!0&&re.setGlobalState(v.clippingPlanes,W),ro(w,G,W),Ie.updateMultisampleRenderTarget(oe),Ie.updateRenderTargetMipmap(oe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ut=0,Ct=B.length;ut<Ct;ut++){let _t=B[ut],pt=_t.object,Ue=_t.geometry,Tt=_t.material,tt=_t.group;if(Tt.side===Ft&&pt.layers.test(W.layers)){let dn=Tt.side;Tt.side=qt,Tt.needsUpdate=!0,vh(pt,G,W,Ue,Tt,tt),Tt.side=dn,Tt.needsUpdate=!0,$e=!0}}$e===!0&&(Ie.updateMultisampleRenderTarget(oe),Ie.updateRenderTargetMipmap(oe))}v.setRenderTarget(Se,Me,Oe),v.setClearColor(F,H),De!==void 0&&(W.viewport=De),v.toneMapping=Ve}function ro(w,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let k=0,oe=w.length;k<oe;k++){let pe=w[k],Se=pe.object,Me=pe.geometry,Oe=pe.group,Ve=pe.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),Se.layers.test(G.layers)&&vh(Se,B,G,Me,Ve,Oe)}}function vh(w,B,G,W,k,oe){w.onBeforeRender(v,B,G,W,k,oe),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,B,G,W,w,oe),k.transparent===!0&&k.side===Ft&&k.forceSinglePass===!1?(k.side=qt,k.needsUpdate=!0,v.renderBufferDirect(G,B,W,k,w,oe),k.side=zn,k.needsUpdate=!0,v.renderBufferDirect(G,B,W,k,w,oe),k.side=Ft):v.renderBufferDirect(G,B,W,k,w,oe),w.onAfterRender(v,B,G,W,k,oe)}function oo(w,B,G){B.isScene!==!0&&(B=Ee);let W=me.get(w),k=p.state.lights,oe=p.state.shadowsArray,pe=k.state.version,Se=K.getParameters(w,k.state,oe,B,G),Me=K.getProgramCacheKey(Se),Oe=W.programs;W.environment=w.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(w.isMeshStandardMaterial?ot:st).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",te),Oe=new Map,W.programs=Oe);let Ve=Oe.get(Me);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===pe)return yh(w,Se),Ve}else Se.uniforms=K.getUniforms(w),w.onBeforeCompile(Se,v),Ve=K.acquireProgram(Se,Me),Oe.set(Me,Ve),W.uniforms=Se.uniforms;let De=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=re.uniform),yh(w,Se),W.needsLights=wf(w),W.lightsStateVersion=pe,W.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.directionalShadowMap.value=k.state.directionalShadowMap,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotShadowMap.value=k.state.spotShadowMap,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMap.value=k.state.pointShadowMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ve,W.uniformsList=null,Ve}function _h(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=tr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function yh(w,B){let G=me.get(w);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function bf(w,B,G,W,k){B.isScene!==!0&&(B=Ee),Ie.resetTextureUnits();let oe=B.fog,pe=W.isMeshStandardMaterial?B.environment:null,Se=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:es,Me=(W.isMeshStandardMaterial?ot:st).get(W.envMap||pe),Oe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,Ct=fi;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let _t=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=_t!==void 0?_t.length:0,Ue=me.get(W),Tt=p.state.lights;if(Ne===!0&&(Z===!0||w!==M)){let tn=w===M&&W.id===S;re.setState(W,w,tn)}let tt=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Tt.state.version||Ue.outputColorSpace!==Se||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==Me||W.fog===!0&&Ue.fog!==oe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==Ve||Ue.morphTargets!==De||Ue.morphNormals!==$e||Ue.morphColors!==ut||Ue.toneMapping!==Ct||Ue.morphTargetsCount!==pt)&&(tt=!0):(tt=!0,Ue.__version=W.version);let dn=Ue.currentProgram;tt===!0&&(dn=oo(W,B,k));let gs=!1,fn=!1,cr=!1,Et=dn.getUniforms(),bn=Ue.uniforms;if($.useProgram(dn.program)&&(gs=!0,fn=!0,cr=!0),W.id!==S&&(S=W.id,fn=!0),gs||M!==w){$.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Et.setValue(D,"projectionMatrix",w.projectionMatrix),Et.setValue(D,"viewMatrix",w.matrixWorldInverse);let an=Et.map.cameraPosition;an!==void 0&&an.setValue(D,ve.setFromMatrixPosition(w.matrixWorld)),Fe.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Et.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,fn=!0,cr=!0)}if(k.isSkinnedMesh){Et.setOptional(D,k,"bindMatrix"),Et.setOptional(D,k,"bindMatrixInverse");let tn=k.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Et.setValue(D,"boneTexture",tn.boneTexture,Ie))}k.isBatchedMesh&&(Et.setOptional(D,k,"batchingTexture"),Et.setValue(D,"batchingTexture",k._matricesTexture,Ie),Et.setOptional(D,k,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",k._indirectTexture,Ie),Et.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",k._colorsTexture,Ie));let Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ae.update(k,G,dn),(fn||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,Et.setValue(D,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(bn.envMap.value=Me,bn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),fn&&(Et.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&Sf(bn,cr),oe&&W.fog===!0&&j.refreshFogUniforms(bn,oe),j.refreshMaterialUniforms(bn,W,z,X,p.state.transmissionRenderTarget[w.id]),tr.upload(D,_h(Ue),bn,Ie)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(tr.upload(D,_h(Ue),bn,Ie),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Et.setValue(D,"center",k.center),Et.setValue(D,"modelViewMatrix",k.modelViewMatrix),Et.setValue(D,"normalMatrix",k.normalMatrix),Et.setValue(D,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let tn=W.uniformsGroups;for(let an=0,El=tn.length;an<El;an++){let Gi=tn[an];Ye.update(Gi,dn),Ye.bind(Gi,dn)}}return dn}function Sf(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function wf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,B,G){let W=me.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),me.get(w.texture).__webglTexture=B,me.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let G=me.get(w);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let Tf=D.createFramebuffer();this.setRenderTarget=function(w,B=0,G=0){I=w,T=B,P=G;let W=!0,k=null,oe=!1,pe=!1;if(w){let Me=me.get(w);if(Me.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Me.__webglFramebuffer===void 0)Ie.setupRenderTarget(w);else if(Me.__hasExternalTextures)Ie.rebindTextures(w,me.get(w.texture).__webglTexture,me.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&me.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(w)}}let Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(pe=!0);let Ve=me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[B])?k=Ve[B][G]:k=Ve[B],oe=!0):w.samples>0&&Ie.useMultisampledRTT(w)===!1?k=me.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[G]:k=Ve,C.copy(w.viewport),L.copy(w.scissor),U=w.scissorTest}else C.copy(ne).multiplyScalar(z).floor(),L.copy(ce).multiplyScalar(z).floor(),U=Be;if(G!==0&&(k=Tf),$.bindFramebuffer(D.FRAMEBUFFER,k)&&W&&$.drawBuffers(w,k),$.viewport(C),$.scissor(L),$.setScissorTest(U),oe){let Me=me.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,G)}else if(pe){let Me=B;for(let Oe=0;Oe<w.textures.length;Oe++){let Ve=me.get(w.textures[Oe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,G,Me)}}else if(w!==null&&G!==0){let Me=me.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(w,B,G,W,k,oe,pe,Se=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me){$.bindFramebuffer(D.FRAMEBUFFER,Me);try{let Oe=w.textures[Se],Ve=Oe.format,De=Oe.type;if(!Fe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-W&&G>=0&&G<=w.height-k&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(B,G,W,k,Ce.convert(Ve),Ce.convert(De),oe))}finally{let Oe=I!==null?me.get(I).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,B,G,W,k,oe,pe,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pe!==void 0&&(Me=Me[pe]),Me)if(B>=0&&B<=w.width-W&&G>=0&&G<=w.height-k){$.bindFramebuffer(D.FRAMEBUFFER,Me);let Oe=w.textures[Se],Ve=Oe.format,De=Oe.type;if(!Fe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(B,G,W,k,Ce.convert(Ve),Ce.convert(De),0);let ut=I!==null?me.get(I).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,ut);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Bu(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer($e),D.deleteSync(Ct),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,G=0){let W=Math.pow(2,-G),k=Math.floor(w.image.width*W),oe=Math.floor(w.image.height*W),pe=B!==null?B.x:0,Se=B!==null?B.y:0;Ie.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,pe,Se,k,oe),$.unbindTexture()};let Ef=D.createFramebuffer(),Af=D.createFramebuffer();this.copyTextureToTexture=function(w,B,G=null,W=null,k=0,oe=null){oe===null&&(k!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=k,k=0):oe=0);let pe,Se,Me,Oe,Ve,De,$e,ut,Ct,_t=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(G!==null)pe=G.max.x-G.min.x,Se=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Oe=G.min.x,Ve=G.min.y,De=G.isBox3?G.min.z:0;else{let Sn=Math.pow(2,-k);pe=Math.floor(_t.width*Sn),Se=Math.floor(_t.height*Sn),w.isDataArrayTexture?Me=_t.depth:w.isData3DTexture?Me=Math.floor(_t.depth*Sn):Me=1,Oe=0,Ve=0,De=0}W!==null?($e=W.x,ut=W.y,Ct=W.z):($e=0,ut=0,Ct=0);let pt=Ce.convert(B.format),Ue=Ce.convert(B.type),Tt;B.isData3DTexture?(Ie.setTexture3D(B,0),Tt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ie.setTexture2DArray(B,0),Tt=D.TEXTURE_2D_ARRAY):(Ie.setTexture2D(B,0),Tt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let tt=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gs=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),cr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Oe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,De);let Et=w.isDataArrayTexture||w.isData3DTexture,bn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Sn=me.get(w),tn=me.get(B),an=me.get(Sn.__renderTarget),El=me.get(tn.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let Gi=0;Gi<Me;Gi++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(w).__webglTexture,k,De+Gi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(B).__webglTexture,oe,Ct+Gi)),D.blitFramebuffer(Oe,Ve,pe,Se,$e,ut,pe,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||me.has(w)){let Sn=me.get(w),tn=me.get(B);$.bindFramebuffer(D.READ_FRAMEBUFFER,Ef),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Af);for(let an=0;an<Me;an++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,k,De+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,k),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,oe,Ct+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,oe),k!==0?D.blitFramebuffer(Oe,Ve,pe,Se,$e,ut,pe,Se,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(Tt,oe,$e,ut,Ct+an,Oe,Ve,pe,Se):D.copyTexSubImage2D(Tt,oe,$e,ut,Oe,Ve,pe,Se);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Tt,oe,$e,ut,Ct,pe,Se,Me,pt,Ue,_t.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,oe,$e,ut,Ct,pe,Se,Me,pt,_t.data):D.texSubImage3D(Tt,oe,$e,ut,Ct,pe,Se,Me,pt,Ue,_t):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,$e,ut,pe,Se,pt,Ue,_t.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,$e,ut,_t.width,_t.height,pt,_t.data):D.texSubImage2D(D.TEXTURE_2D,oe,$e,ut,pe,Se,pt,Ue,_t);D.pixelStorei(D.UNPACK_ROW_LENGTH,tt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gs),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,cr),oe===0&&B.generateMipmaps&&D.generateMipmap(Tt),$.unbindTexture()},this.initRenderTarget=function(w){me.get(w).__webglFramebuffer===void 0&&Ie.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ie.setTextureCube(w,0):w.isData3DTexture?Ie.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ie.setTexture2DArray(w,0):Ie.setTexture2D(w,0),$.unbindTexture()},this.resetState=function(){T=0,P=0,I=null,$.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var yd={type:"change"},qc={type:"start"},bd={type:"end"},ll=new Ci,Md=new sn,R2=Math.cos(70*Re.DEG2RAD),zt=new R,hn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xc=1e-6,cl=class extends Wr{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ni.ROTATE,MIDDLE:Ni.DOLLY,RIGHT:Ni.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new bt,this._lastTargetPosition=new R,this._quat=new bt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new R,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new R,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I2.bind(this),this._onPointerDown=P2.bind(this),this._onPointerUp=D2.bind(this),this._onContextMenu=z2.bind(this),this._onMouseWheel=N2.bind(this),this._onKeyDown=F2.bind(this),this._onTouchStart=O2.bind(this),this._onTouchMove=B2.bind(this),this._onMouseDown=L2.bind(this),this._onMouseMove=U2.bind(this),this._interceptControlDown=k2.bind(this),this._interceptControlUp=V2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yd),this.update(),this.state=dt.NONE}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ll.origin.copy(this.object.position),ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ll.direction))<R2?this.object.lookAt(this.target):(Md.setFromNormalAndCoplanarPoint(this.object.up,this.target),ll.intersectPlane(Md,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xc||this._lastTargetPosition.distanceToSquared(this.target)>Xc?(this.dispatchEvent(yd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zt.copy(s).sub(this.target);let r=zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function P2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function I2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bd),this.state=dt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ni.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case Ni.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case Ni.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(qc)}function U2(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function N2(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(qc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bd))}function F2(i){this.enabled!==!1&&this._handleKeyDown(i)}function O2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(qc)}function B2(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function z2(i){this.enabled!==!1&&i.preventDefault()}function k2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function V2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var mi=i=>document.getElementById(i),ir=Re.clamp,eo=Re.lerp,hl=mi("spin"),jn=mi("pickup"),sr=mi("inspect"),rr=mi("turn"),H2=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;point=p.xyz;loc=uv;
    gl_Position=projectionMatrix*p;
  }`,G2=`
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
  }`,W2="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}",X2=`
 varying vec2 st;
 uniform sampler2D photograph;
 uniform float lift;
 void main(){
    vec2 q=st-.5;
    vec3 col=textureLod(photograph,st,4.78*lift).rgb;
    vec3 shade=mix(vec3(.05,.088,.107),vec3(.247,.275,.26),exp(-7.*dot(q,q)));
    vec3 bg=col*.215+shade*.804;
    gl_FragColor=vec4(mix(col,bg,lift),1.);
 }`;async function q2(i){let e=await Wi(i.mesh,!0),t=0,n=(c,l,h,u=!0)=>{let d=new c(l*h),f=new Uint8Array(d.buffer),m=f.length/l;for(let x=0;x<m;x++)for(let g=x;g<f.length;g+=m)f[g]=e[t++];if(u)for(let x=h;x<d.length;x++)d[x]+=d[x-h];return d},s=new xt,r=i.count,o=Float32Array.from(n(Int16Array,r,3),c=>c*.0254/6200);s.setAttribute("position",new lt(o,3)),s.setAttribute("normal",new lt(n(Int8Array,r,3,!1),3,!0)),s.setAttribute("uv",new lt(n(Uint16Array,r,2),2,!0));let a=n(Int32Array,i.indices,1);if(s.setIndex(new lt(new Uint32Array(a.buffer),1)),t!==e.length)throw Error("Figure data length mismatch");return s}async function Sd({scene:i,camera:e,renderer:t,night:n,reduce:s,data:r,canvas:o,repaint:a,freeze:c,stopMoving:l}){let[h,u]=await Promise.all([q2(r),new as().loadAsync(r.map)]);u.anisotropy=4,u.flipY=!1;let d={value:0},f=new rt(h,new nt({vertexShader:H2,fragmentShader:G2,uniforms:{picked:d,grain:{value:u},isNight:n}}));f.name="Welcome | Laughing Buddha";let m=new R().fromArray(r.anchor);f.position.copy(m),f.rotation.y=Math.PI;let x=new rt(new Rn(.283,.212),new nt({vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){vec2 r=abs((st-vec2(.45,.51))*2.);
      float d=pow(pow(r.x,2.45)+pow(r.y,2.45),1./2.45);
      gl_FragColor=vec4(.052,.032,.021,(1.-smoothstep(.38,.96,d))*.67);}`,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.copy(m),x.position.y-=.1261,x.renderOrder=1,i.add(f,x);let g=new ns,p=new Nt(32,1,.005,20),b=new It(4,4,{generateMipmaps:!0,minFilter:_n,depthBuffer:!1}),_=new rt(new Rn(2,2),new nt({uniforms:{lift:d,photograph:{value:b.texture}},vertexShader:W2,fragmentShader:X2,depthTest:!1,depthWrite:!1}));_.frustumCulled=!1,_.renderOrder=-10,g.add(_);let v=new Ui,E=new R,T=new R,P=new bt,I=f.quaternion.clone(),S=!1,M=!1,C=!1,L=null,U=0,F=0,H=0,O=0,X=!1,z=!1,ie=!1,Q=!0;function ne($){Q=$,f.visible=x.visible=$&&!S,jn.hidden=!0}function ce($,Le,me=!1){if(X=!1,jn.hidden=!0,!$||!Q||S)return;let Ie=e.position;if(Ie.z>m.z+.003||Ie.x<-1.449||Ie.y>2.7||Ie.distanceTo(m)>(me?4.1:2.57))return;T.copy(m).project(e);let{x:st,y:ot,z:A}=T;if(A<0||A>1||Math.abs(st)>.998||Math.abs(ot)>.995||(X=!0,Le!=="Front door"&&Le!=="Buddha"&&Ie.distanceTo(m)>1.82))return;let y=(st+1)*innerWidth*.5,V=(1-ot)*innerHeight*.5;E.copy(m),E.y+=.144,E.project(e);let K=(1-E.y)*innerHeight*.5;jn.hidden=!1;let j=jn.offsetWidth/2,q=mi("navigation").querySelector("header").getBoundingClientRect().bottom,ye="above",re=y,_e=K-18;if(_e<q+41&&(ye="side",re=ir(y+Math.abs(V-K)*.84+j+17,j+8,innerWidth-j-10),_e=V,re-j<y+Math.abs(V-K)*.57&&(ye="below",re=y,_e=Math.min(innerHeight-84,V+Math.abs(V-K)+39))),_e<q+15||V<q+4||innerHeight<315){jn.hidden=!0;return}jn.dataset.place=ye,jn.style.left=ir(re,j+8,innerWidth-j-8)+"px",jn.style.top=_e+"px"}function Be($){if(!X||S)return!1;v.setFromCamera({x:$.clientX*2/innerWidth-1,y:1-$.clientY*2/innerHeight},e);let Le=v.ray.distanceToPoint(m);return $.pointerType==="touch"&&Le<.145?!0:Le>.166?!1:!!v.intersectObject(f,!1).length}function Te($){C=$,z=!0,hl.textContent=C?"Pause spin":"Spin",hl.setAttribute("aria-pressed",String(C))}function Ne(){S||!Q||(l(),S=!0,M=!1,F=0,H=0,O=0,ie=z=!0,U=s.matches?1:0,Te(!s.matches),x.visible=!1,jn.hidden=!0,o.style.cursor="",g.add(f),sr.style.setProperty("--held",0),sr.showModal(),hl.focus({preventScroll:!0}),document.body.classList.add("holding"),a())}function Z(){S&&(S=!1,M=!1,L=null,d.value=0,f.position.copy(m),f.quaternion.copy(I),i.add(f),f.visible=x.visible=Q,document.body.classList.remove("holding"),sr.close(),b.setSize(4,4),a())}function ee(){!S||M||(M=!0,L=null,z=!0,s.matches&&Z())}let[ve,ze,Ee,Je,Lt]=r.inspection,D=new Ze,ct=new R;function Ge(){let $=-1/0,Le=1/0,me=1/0,Ie=-1/0;D.makeRotationFromQuaternion(P);for(let q=0;q<h.attributes.position.count;q+=17){ct.fromBufferAttribute(h.attributes.position,q).applyMatrix4(D);let ye=1/(ve-ct.z),re=(ct.x-ze)*Je*ye,_e=(ct.y-Ee)*Lt*ye;$=Math.max($,_e),Le=Math.min(Le,_e),me=Math.min(me,re),Ie=Math.max(Ie,re)}let st=innerHeight,ot=innerWidth,A=mi("caption").getBoundingClientRect().bottom,y=mi("objectActions").getBoundingClientRect().top,V=ir(st*.026,12,38),K=Math.max(.14,(y-A-2*V)/st),j=Math.min(.798,K/Math.max(1,$-Le),.91*ot/(st*Math.max(.9,Ie-me)));return{fit:j,x:-(me+Ie)*j*st/ot,y:1-(A+y)/st-($+Le)*j}}function Fe($){if(!S)return;if(ie){let ye=Math.min(1600,Math.floor(innerWidth*t.getPixelRatio()));b.setSize(ye,Math.max(1,Math.round(ye*innerHeight/innerWidth))),c(b),ie=!1,z=!0}if($<0&&($=0),!z&&!C&&!M&&U===1)return;if(z=!1,U=ir(U+(M?-$/.45:$/.62),0,1),M&&U<=0){Z();return}let Le=Re.smootherstep(U,0,1);d.value=Le,sr.style.setProperty("--held",Le),!M&&U>=1&&C&&!L&&(F+=$,H+=$*.44*Re.smoothstep(F,2.2,3.18));let me=innerHeight,Ie=innerWidth;P.setFromEuler(new Rt(O,H,0,"XYZ"));let st=Ge();p.aspect=Ie/me*eo(1,Lt/Je,Le),p.fov=eo(e.getEffectiveFOV(),Math.atan(.5/(Lt*st.fit))*360/Math.PI,Le),p.updateProjectionMatrix();let ot=Math.tan(p.fov*Math.PI/360),A=m.clone().applyMatrix4(e.matrixWorldInverse),y=m.clone().project(e),V=new bt().copy(e.quaternion).invert().multiply(I),K=Math.exp(eo(Math.log(Math.max(.1,-A.z)),Math.log(ve),Le)),j=eo(y.x,st.x,Le),q=eo(y.y,st.y,Le)+.21*Le*(1-Le);f.position.set(j*K*ot*p.aspect-Le*ze,q*K*ot-Le*Ee,-K),f.quaternion.copy(V).slerp(P,Le),t.render(g,p)}return jn.onclick=Ne,mi("return").onclick=ee,mi("forward").onclick=()=>{L=null,H=0,O=0,Te(!1),a()},hl.onclick=()=>{F=3.2,Te(!C)},sr.oncancel=$=>{$.preventDefault(),ee()},sr.onkeydown=$=>{$.key==="Escape"&&($.preventDefault(),$.stopPropagation(),ee()),["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes($.key)&&($.preventDefault(),Te(!1),H+=($.key==="ArrowRight"?1:$.key==="ArrowLeft"?-1:0)*Math.PI/12,O=ir(O+($.key==="ArrowDown"?1:$.key==="ArrowUp"?-1:0)*.13,-.94,1.2)),$.key===" "&&$.target.tagName!=="BUTTON"&&($.preventDefault(),F=3.2,Te(!C))},rr.onpointerdown=$=>{M||L||$.button!==0||(rr.setPointerCapture($.pointerId),L={id:$.pointerId,x:$.clientX,y:$.clientY,amount:0})},rr.onpointermove=$=>{if(!L||$.pointerId!==L.id)return;let Le=$.clientX-L.x,me=$.clientY-L.y;if(L.amount+=Math.hypot(Le,me),L.amount>3){Te(!1);let Ie=4.85/Math.min(innerHeight,innerWidth);H+=Le*Ie,O=ir(O+me*Ie,-.94,1.2)}L.x=$.clientX,L.y=$.clientY},rr.onpointerup=$=>{!L||$.pointerId!==L.id||(L.amount<4&&(F=3.2,Te(!C)),L=null)},rr.onpointercancel=rr.onlostpointercapture=()=>{L=null},{locate:ce,hit:Be,placement:ne,open:Ne,restore:Z,paint:Fe,resize(){S&&(ie=!0)},get held(){return S}}}var fl=i=>new R(2088.25-4.17,i-.5212,1376.7-4.46),Y2=fl(70),Z2=fl(220),Zc=fl(192),ul=new Gr,Yc=new R,gi=new R,ar=new R,wd=new Uint8Array(4);function Td(i){let e=new Rt().setFromQuaternion(i.quaternion,"YXZ"),t=Math.atan2(i.position.x-Zc.x,i.position.z-Zc.z),n=Math.atan(.72*i.aspect*Math.tan(Re.degToRad(i.getEffectiveFOV()/2)));e.y>t+n&&(e.y=t+n,i.quaternion.setFromEuler(e))}function dl(i,e,t){return t.copy(e).applyMatrix4(i.matrixWorldInverse),t.z>=0?!1:(t.applyMatrix4(i.projectionMatrix),t.set((1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5,0),!0)}function K2(i,e){if(!dl(e,Y2,ul.start)||!dl(e,Z2,ul.end))return!1;gi.set(i.clientX,i.clientY,0),ul.closestPointToPoint(gi,!0,ar);let t=ul.distance()/150,n=i.pointerType==="touch"?21:8;return!(gi.distanceTo(ar)>n+22*t||(dl(e,Zc,Yc),gi.distanceTo(ar)>n+6*t&&Math.hypot((gi.x-Yc.x)/(n+22*t),(gi.y-Yc.y)/(n+10*t))>1))}var Ed=new R(-652.3-4.17,15.5-.5212,288-4.46),or=705,to=16384/(2*Math.PI),Qn=new R,J2=[[10665,11708,19],[10712,10947,57],[11100,11140,91],[11131,11196,109],[11158,11171,130],[11196,11284,75],[11228,11244,97],[11383,11438,53],[11533,11708,56]];function $2(i,e){let t=innerWidth,n=innerHeight;if(Qn.set(2*i.clientX/t-1,1-2*i.clientY/n,.5).unproject(e).sub(e.position).normalize(),Qn.x>=0||Qn.z<=0)return!1;let s=e.position.x+4.17,r=e.position.z+4.46,o=Math.hypot(Qn.x,Qn.z),a=Qn.x/o,c=Qn.z/o,l=s*a+r*c,h=s*c-r*a,u=Math.sqrt(or*or-h*h)-l,d=16384+to*Math.atan2(s+a*u,-r-c*u),f=to*Math.atan2(e.position.y+.5212+u*Qn.y/o,or),m=(i.pointerType==="touch"?21:8)*2*to/(n*e.projectionMatrix.elements[5]);if(d<10665-m||d>11708+m||f<-m||f>132+m)return!1;let x=1/0,g,p;for(let[v,E,T]of J2){let P=Re.clamp(d,v,E),I=Re.clamp(f,1,T),S=(d-P)**2+(f-I)**2;S<x&&(x=S,g=P,p=I)}if(x>m*m)return!1;gi.set(i.clientX,i.clientY,0);let b=(g-16384)/to,_=or*Math.tan(p/to);return Qn.set(or*Math.sin(b)-4.17,_-.5212,-or*Math.cos(b)-4.46),dl(e,Qn,ar)}function Ad(i,e,t,n){let s=K2(i,e)?"Space Needle":$2(i,e)?"Gas Works Park":null;if(!s)return null;function r(o){let a=Math.floor(o.x*n.width/innerWidth),c=Math.floor(o.y*n.height/innerHeight);return a<0||a>=n.width||c<0||c>=n.height?!1:(t.readRenderTargetPixels(n,a,n.height-1-c,1,1,wd),wd[3]<250)}return r(gi)&&(gi.distanceToSquared(ar)<.25||r(ar))?s:null}function Cd(i){let e=new Ze().lookAt(new R().fromArray(i),Ed,new R(0,1,0));return[i,new bt().setFromRotationMatrix(e).toArray(),Re.degToRad(12.8)]}function Rd(i,e){let t=i.quaternion.clone(),n=i.getEffectiveFOV(),s=e==="Gas Works Park",r=s?Math.min(Math.max(4.35,4.55/i.aspect),n*.64):Math.min(6.4,n*.48),o=Re.lerp(192,145,Re.smoothstep(r,2.8,6.4)),a=new Ze().lookAt(i.position,s?Ed:fl(o),i.up),c=new bt().setFromRotationMatrix(a),l=Math.tan(Re.degToRad(r/2))/Math.tan(Re.degToRad(n/2)),h=performance.now();return u=>{let d=Re.smoothstep(u-h,0,510);return i.quaternion.slerpQuaternions(t,c,1-(1-d)**2),i.fov=r,i.zoom=l**(1-d),i.updateProjectionMatrix(),d<1}}var Oi=`uniform sampler2D horizon;
uniform sampler2D needleDetail;
uniform sampler2D parkDetail;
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
float sunlightAt(vec3 p,vec3 normal){
    vec3 q=(sunVP*vec4(p+normal*.009,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    if(edge>.499)return 1.;
    float sum=0.;
    q.z-=.00026;
    vec2 tap=vec2(.00032,.00019);
    for(int k=0;k<4;k++){
        sum+=texture(sunDepth,q+vec3(tap,0.));
        tap=vec2(-tap.y,tap.x);
    }
    return mix(.25*sum,1.,smoothstep(.405,.496,edge));
}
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
// Use the short angular distance across the panorama wrap. An unwrapped
// gradient at the seam would select the coarsest mip in a two-pixel strip.
vec3 skylineSample(vec2 st,vec3 d,float elevation,vec2 horizontal,vec2 offset,float forward,vec2 across){
    vec2 dx=dFdx(st),dy=dFdy(st);
    dx.x-=floor(dx.x+.5);
    dy.x-=floor(dy.x+.5);
    vec3 base=textureGrad(horizon,st,dx,dy).rgb;
    // The plant and its surroundings use one depth-tested render. Unpack
    // the 8x central towers and 2x flanks with their own sampling gradients.
    vec2 park=vec2(fract(st.x)*16384.-11200.,st.y*960.-448.);
    if(abs(park.x)<544.&&park.y>0.&&park.y<224.){
        float middle=clamp(park.x,-160.,160.);
        vec2 uv=vec2(.5+(park.x*2.+middle*6.)/4096.,(park.y/224.+isNight)*.5);
        vec2 gain=vec2(abs(park.x)<160.?32.:8.,960./448.);
        vec3 detail=textureGrad(parkDetail,uv,dx*gain,dy*gain).rgb;
        float fade=smoothstep(0.,36.,544.-abs(park.x))*smoothstep(0.,28.,park.y)
                   *(1.-smoothstep(201.,224.,park.y));
        return mix(base,detail,fade);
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
    float el=atan(elevation*length(d.xz)+run*d.y,range*length(d.xz));
    vec2 xy=vec2(a,-el)*(16384./(2.*PI))+vec2(-5616.,240.);
    if(abs(xy.x)>31.||abs(xy.y-112.)>111.)return base;

    // Three packed tiles from tools/lake/needle.hpp. Filter premultiplied
    // light and coverage together so narrow beams survive at deck distance.
    vec2 scale=1./vec2(192.,224.);
    vec2 uv=xy*scale+vec2(1./6.,0.);
    dx*=pixels*scale;dy*=pixels*scale;
    float footprint=max(length(dx),length(dy));
    if(footprint>.14)return base;
    vec3 steel=textureGrad(needleDetail,uv+vec2(isNight/3.,0.),dx,dy).rgb;
    float coverage=textureGrad(needleDetail,uv+vec2(2./3.,0.),dx,dy).r;
    float block=0.;
    if(shore.y>0.){
        bool wide=abs(shore.x)>90.;
        vec2 ratio=vec2(wide?1./12.:1./3.,1.);
        vec2 occ=shore*scale*ratio+vec2(5./6.,0.);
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
`;var Pd=`uniform sampler2D rooms;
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
`;var Id=[[[-2.84,1.34,-2.06],[-5.81,0,-4.4],[0,3.3,0]],[[-6.65,1.38,-5.94],[-7.98,0,-8.96],[-5.45,2.52,-4.18]],[[-6.58,1.43,-2.64],[-8.35,0,-4.18],[-5.8,2.6,-1.4]],[[-6.58,4.13,-6.19],[-8.36,2.76,-8.53],[-4.82,5.1,-4.38]],[[-4.66,1.46,-7.62],[-5.56,0,-9.02],[-3.47,2.49,-6.83]],[[-3.58,4.18,-7.54],[-4.74,2.76,-9.03],[-2.57,5.1,-6.62]],[[-1.76,4.12,-6.72],[-2.58,2.76,-9.01],[0,5.1,-4.31]],[[-1.85,1.32,-7.73],[-3.42,0,-9.03],[-.33,2.55,-6.42]],[[-.89,1.37,-5.5],[-1.58,0,-6.54],[1.1,2.7,-4.37]],[[-5.12,1.44,-5.54],[-5.48,0,-7.1],[-1.53,2.61,-3.68]],[[1.53,1.48,-6.93],[.05,-.42,-12.3],[3.23,3.65,.32]],[[-8.93,1.58,-2.89],[-16,-.51,-12.25],[-8.07,5.1,5.2]]];var Dd=`varying vec2 st;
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
`;var Ld=`varying vec2 st;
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
`;function Ud(i){i.depthTexture=new hi(i.width,i.height,Pn);let e=new It(1,1,{depthBuffer:!1}),t=new It(1,1,{depthBuffer:!1}),n={colorMap:{value:i.texture},depthMap:{value:i.depthTexture},fieldMap:{value:e.texture},lens:{value:new St},texel:{value:new he}},s=`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,r=new Rn(2,2),o=l=>{let h=new rt(r,new nt({vertexShader:s,fragmentShader:l,uniforms:n,depthTest:!1,depthWrite:!1}));return h.frustumCulled=!1,h},a=o(Dd),c=o(Ld);return{texture:t.texture,render(l,h){let{width:u,height:d}=i;e.setSize(Math.ceil(u/2),Math.ceil(d/2)),t.setSize(u,d);let f=h.projectionMatrix.elements;n.lens.value.set(2/f[0],2/f[5],1/h.near,1/h.far),n.texel.value.set(1/u,1/d),l.setRenderTarget(e),l.render(a,h),l.setRenderTarget(t),l.render(c,h),l.setRenderTarget(null)}}}function Nd(i){let e=[],t=53209,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(o,a,c){if(!/^Eastlake \| (Trees and parking|Hillside block|Back gardens)/.test(o)||![22,44,45,46,57].includes(a))return;let l=c.index.array,h=[];for(let u=0;u<l.length;){let d=l[u+1];if(l[u]!==d+13||l[u+2]!==d+2||l[u+59]!==d+14){h.push(l[u++],l[u++],l[u++]);continue}let f=new cn,m=new R;for(let b=0;b<32;b++)f.expandByPoint(m.fromBufferAttribute(c.attributes.position,d+b));let x=f.getCenter(new R),g=f.getSize(m).multiplyScalar(.54),p=n();for(let b=0;b<6;b++){let _=b*2.4+n()*.8,v=b?.51+n()*.24:0,E=new R(Math.cos(_)*v,b?n()*1.1-.64:.41,Math.sin(_)*v).multiply(g),T=g.clone().multiplyScalar(b?.43+.31*n():.79);T.y*=1.1;let P=new Ze().compose(E.add(x),new bt().setFromEuler(new Rt(n()*.8,_,n()*.45)),T),I=new je().setRGB(.105+p*.16,.208+p*.15,.108+p*.036).multiplyScalar(.82+n()*.37);e.push([P,I])}u+=60}h.length!==l.length&&c.setIndex(h)}function r(){if(!e.length)return null;let o=new nt({uniforms:{isNight:i.isNight,sun:i.sun},vertexShader:`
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
        }`}),a=new is(new Or(1,0),o,e.length);return e.forEach(([c,l],h)=>{a.setMatrixAt(h,c),a.setColorAt(h,l)}),a.userData.group=19,a.name="Eastlake | Canopy",e.length=0,a}return{gather:s,finish:r}}var Fd=[[94,-845,-1601,-805,-1602,-806,-1611,-708,-1614,-707,-1601,-696,-1599,-695,-1559,-709,-1558,-709,-1542,-844,-1542],[93,-4807,-2487,-4793,-2538,-4784,-2535,-4777,-2561,-4787,-2563,-4770,-2625,-4671,-2606,-4673,-2598,-4649,-2592,-4655,-2568,-4638,-2563,-4636,-2570,-4569,-2553,-4571,-2545,-4538,-2536,-4580,-2394,-4592,-2398,-4599,-2375,-4644,-2386,-4640,-2405,-4648,-2407,-4652,-2390,-4703,-2402,-4696,-2427,-4751,-2441,-4747,-2458,-4798,-2465,-4796,-2470,-4804,-2471,-4800,-2485],[84,-5058,-2741,-5056,-2767,-5068,-2766,-5064,-2832,-4851,-2830,-4851,-2821,-4814,-2820,-4816,-2757,-4832,-2757,-4827,-2677,-4840,-2677,-4841,-2650,-4890,-2652,-4889,-2672,-4898,-2673,-4898,-2652,-4944,-2654,-4944,-2673,-4952,-2673,-4952,-2655,-4999,-2656,-4999,-2676,-5009,-2677,-5009,-2658,-5055,-2660,-5055,-2685,-5071,-2686,-5066,-2741],[93,-4782,-2724,-4781,-2751,-4793,-2751,-4789,-2816,-4686,-2819,-4686,-2811,-4663,-2806,-4576,-2809,-4577,-2800,-4541,-2799,-4543,-2731,-4555,-2732,-4557,-2704,-4548,-2704,-4550,-2651,-4565,-2652,-4566,-2627,-4611,-2628,-4611,-2648,-4621,-2648,-4621,-2629,-4666,-2631,-4666,-2652,-4676,-2652,-4676,-2638,-4723,-2640,-4722,-2659,-4733,-2660,-4734,-2641,-4781,-2642,-4780,-2669,-4794,-2669,-4792,-2724],[98,-4966,-2943,-4970,-3053,-4866,-3049,-4865,-3036,-4847,-3036,-4848,-3005,-4865,-3005,-4867,-2952,-4904,-2952,-4904,-2943],[72,-4747,-3064,-4747,-3047,-4720,-3047,-4720,-3012,-4744,-3013,-4745,-2943,-4790,-2944,-4789,-2960,-4823,-2960,-4822,-3048,-4801,-3048,-4801,-3064],[70,-4659,-2974,-4661,-3027,-4570,-3032,-4568,-2993,-4551,-2993,-4550,-2951,-4570,-2950,-4568,-2898,-4657,-2898,-4668,-2974],[97,-4774,-3138,-4567,-3137,-4572,-3072,-4762,-3071,-4762,-3089,-4774,-3089],[121,-4021,-2690,-3938,-2689,-3942,-2466,-3958,-2452,-4024,-2493],[76,-2498,-2494,-2498,-2514,-2513,-2514,-2510,-2685,-2409,-2680,-2409,-2598,-2419,-2598,-2424,-2557,-2425,-2452,-2475,-2452,-2475,-2494],[94,-2256,-2549,-2161,-2546,-2163,-2447,-2256,-2450],[97,-2255,-2590,-2254,-2689,-2161,-2686,-2162,-2588],[97,-1843,-2695,-1843,-2689,-1795,-2695,-1781,-2689,-1783,-2581,-1877,-2580,-1879,-2690],[102,-1781,-2552,-1780,-2448,-1878,-2447,-1878,-2555],[68,-1573,-2691,-1569,-2521,-1608,-2522,-1608,-2510,-1649,-2510,-1654,-2691],[99,-4254,-3111,-4196,-3109,-4197,-3089,-4172,-3088,-4177,-2955,-4190,-2956,-4192,-2910,-4251,-2909,-4252,-2954,-4282,-2955,-4277,-3089,-4255,-3088],[91,-4034,-3059,-4019,-3059,-4016,-3066,-3901,-3064,-3901,-3057,-3888,-3057,-3890,-2947,-3940,-2941,-3940,-2947,-3977,-2943,-3977,-2949,-3985,-2949,-3985,-2941,-4021,-2942,-4021,-2950,-4036,-2950],[100,-4015,-3224,-3895,-3222,-3896,-3213,-3884,-3212,-3885,-3123,-3900,-3123,-3901,-3103,-4015,-3104,-4014,-3126,-4031,-3127,-4028,-3216,-4015,-3216],[99,-3859,-3214,-3847,-3213,-3847,-3221,-3727,-3220,-3727,-3210,-3715,-3210,-3717,-3120,-3732,-3121,-3732,-3100,-3846,-3102,-3846,-3123,-3862,-3124],[96,-3813,-2937,-3849,-2938,-3849,-2948,-3861,-2948,-3861,-3049,-3847,-3049,-3847,-3065,-3729,-3064,-3729,-3054,-3718,-3053,-3720,-2944,-3733,-2944,-3733,-2938,-3777,-2945,-3777,-2938,-3808,-2938,-3812,-2946],[97,-3561,-3057,-3498,-3057,-3497,-2935,-3562,-2934,-3562,-2989,-3570,-2989,-3570,-3003,-3561,-3003],[102,-3383,-3051,-3320,-3052,-3314,-2957,-3322,-2939,-3380,-2937,-3381,-2989,-3392,-2988,-3392,-3006,-3382,-3007],[103,-3472,-3057,-3409,-3055,-3410,-2939,-3471,-2935,-3477,-3001,-3471,-3001],[100,-3291,-3048,-3229,-3049,-3224,-2956,-3229,-2940,-3291,-2935,-3291,-2989,-3302,-2989,-3302,-3002,-3291,-3002],[196,-1554,-4147,-1515,-4147,-1515,-4162,-1249,-4161,-1249,-4145,-1212,-4145,-1211,-3862,-1250,-3863,-1251,-3844,-1341,-3844,-1341,-3819,-1425,-3819,-1425,-3843,-1515,-3844,-1515,-3865,-1554,-3865],[57,-1971,-4090,-1970,-3862,-2045,-3861,-2046,-4017,-2031,-4017,-2031,-4090],[160,-1517,-3608,-1027,-3611,-1023,-3363,-1059,-3326,-1059,-3304,-1519,-3304,-1567,-3346,-1566,-3549,-1517,-3550],[55,-2843,-1339,-2622,-1338,-2623,-1243,-2640,-1243,-2640,-1151,-2861,-1152,-2861,-1246,-2846,-1246],[101,-3308,-1679,-3396,-1681,-3399,-1836,-3304,-1813,-3301,-1728],[91,-1369,-1305,-1343,-1305,-1343,-1320,-1288,-1320,-1288,-1336,-1229,-1336,-1230,-1192,-1363,-1189,-1363,-1201,-1370,-1201],[49,-1112,-1424,-1110,-1552,-1103,-1552,-1103,-1563,-1027,-1561,-1020,-1542,-1021,-1493,-1027,-1493,-1027,-1367,-994,-1367,-992,-1307,-985,-1307,-984,-1282,-994,-1281,-993,-1214,-1074,-1212,-1083,-1268,-1073,-1268,-1074,-1316,-1087,-1316,-1088,-1364,-1104,-1363,-1102,-1424],[71,-975,-2105,-968,-2105,-969,-2150,-854,-2150,-854,-2106,-845,-2106,-844,-2082,-854,-2082,-854,-2010,-957,-2010,-957,-2018,-968,-2018],[74,-2247,-2138,-2174,-2140,-2171,-2032,-2244,-2030],[23,-3031,-1268,-3066,-1267,-3064,-1220,-3167,-1219,-3169,-1342,-3031,-1343],[103,1896,-1669,1776,-1669,1777,-1751,1826,-1751,1826,-1743,1839,-1751,1839,-1743,1849,-1743,1849,-1750,1897,-1750,1902,-1686],[117,1761,-1589,1898,-1588,1898,-1479,1759,-1480],[98,2193,-2198,2248,-2198,2248,-2173,2265,-2173,2265,-2160,2271,-2160,2271,-2017,2168,-2016,2168,-2160,2192,-2160],[184,-473,-3575,-228,-3576,-227,-3327,-478,-3325],[90,1375,-3567,1471,-3568,1471,-3558,1606,-3567,1607,-3519,1594,-3518,1594,-3503,1609,-3503,1610,-3423,1583,-3423,1583,-3410,1592,-3411,1593,-3356,1499,-3358,1499,-3365,1387,-3356,1386,-3410,1396,-3410,1396,-3423,1373,-3423],[89,1365,-3997,1455,-3997,1455,-3985,1468,-3985,1468,-3997,1524,-3998,1526,-3871,1366,-3879],[93,1529,-4043,1366,-4042,1365,-4121,1521,-4121],[96,1725,-3994,1725,-3879,1661,-3879,1661,-3885,1654,-3879,1551,-3880,1551,-3994,1652,-3994,1652,-3982,1660,-3982,1660,-3994],[94,1748,-3997,1821,-3996,1823,-3982,1823,-3996,1897,-3996,1896,-3900,1837,-3894,1837,-3900,1769,-3895,1769,-3901,1748,-3901],[100,1722,-4040,1550,-4040,1550,-4121,1722,-4121,1730,-4088,1722,-4088],[101,1750,-4121,1811,-4120,1809,-4038,1751,-4038],[108,1895,-4032,1829,-4038,1829,-4119,1892,-4119],[111,2298,-2562,2292,-2571,2292,-2675,2321,-2675,2321,-2691,2421,-2691,2421,-2675,2459,-2675,2451,-2478,2420,-2478,2420,-2461,2319,-2461,2319,-2478,2289,-2478,2289,-2562],[75,2290,-3042,2392,-3043,2392,-3030,2395,-3042,2450,-3043,2450,-2933,2300,-2931,2300,-2947,2291,-2947],[94,2470,-3042,2628,-3038,2627,-2928,2468,-2934],[76,2287,-3197,2341,-3197,2341,-3187,2347,-3187,2347,-3197,2439,-3201,2447,-3195,2447,-3088,2288,-3085],[68,2483,-3201,2635,-3196,2635,-3083,2476,-3087,2476,-3188,2483,-3188],[71,2943,-2675,2943,-2590,2862,-2590,2862,-2675],[133,5015,-3516,5015,-3615,4982,-3615,4981,-4088,5582,-3937,5539,-3766,5456,-3766,5452,-3055,4982,-3054,4981,-3516],[89,461,-1588,563,-1589,565,-1404,462,-1403],[76,2525,-2074,2525,-2107,2508,-2107,2508,-2121,2524,-2121,2523,-2174,2506,-2175,2506,-2189,2523,-2189,2522,-2223,2501,-2223,2501,-2263,2626,-2264,2622,-2033,2499,-2034,2499,-2074],[108,2815,-1718,2757,-1719,2756,-1770,2763,-1770,2763,-1854,2771,-1854,2771,-1880,2747,-1880,2748,-1952,2764,-1954,2765,-2131,2849,-2130,2849,-2146,3191,-2144,3116,-2059,3153,-2026,2928,-1758,2916,-1756,2916,-1730,2908,-1731,2909,-1719,2848,-1718,2848,-1733,2816,-1733],[96,2557,-4150,2600,-4150,2600,-4103,2623,-4103,2623,-4037,2603,-4037,2603,-3989,2527,-3991,2528,-4135,2557,-4135],[95,-2393,-2315,-2243,-2312,-2244,-2218,-2395,-2220],[35,-2416,-1388,-2313,-1386,-2319,-1212,-2422,-1216],[93,-2855,-3619,-2851,-3448,-2884,-3447,-2884,-3432,-2965,-3431,-2965,-3453,-3033,-3453,-3035,-3617],[78,-2851,-3305,-2853,-3471,-2670,-3474,-2668,-3307],[75,-1735,-3561,-1602,-3561,-1601,-3447,-1734,-3451],[61,-2153,-2181,-2097,-2181,-2097,-2196,-2058,-2196,-2056,-2039,-2151,-2039],[81,-3475,-2645,-3469,-2681,-3379,-2681,-3379,-2661,-3372,-2661,-3372,-2577,-3413,-2576,-3413,-2545,-3473,-2545],[49,-1328,-1731,-1254,-1731,-1251,-1547,-1240,-1547,-1239,-1514,-1250,-1514,-1250,-1472,-1368,-1471,-1371,-1663,-1327,-1664],[103,-1694,-3079,-1694,-3047,-1682,-3047,-1682,-3032,-1635,-3031,-1635,-3045,-1624,-3045,-1624,-3078,-1585,-3078,-1585,-3063,-1566,-3063,-1566,-3026,-1584,-3026,-1583,-2946,-1734,-2945,-1734,-3026,-1748,-3026,-1748,-3074],[59,-3031,-2210,-3019,-2210,-3020,-2229,-2938,-2230,-2936,-2077,-3021,-2076,-3022,-2136,-3033,-2135],[98,-2393,-4015,-2397,-3846,-3031,-3848,-3031,-4015],[72,-470,-3238,-290,-3232,-290,-3184,-279,-3184,-278,-3146,-284,-3146,-284,-3121,-290,-3121,-290,-3090,-468,-3080],[65,-2414,-2171,-2325,-2173,-2324,-2119,-2301,-2119,-2300,-2076,-2318,-2075,-2318,-2036,-2372,-2034,-2371,-2091,-2415,-2090],[104,2943,-2542,2943,-2694,3129,-2695,3129,-2755,3172,-2755,3172,-2700,3236,-2700,3236,-2543],[96,-992,-3850,-992,-4151,-678,-4150,-678,-3850],[53,-832,-3300,-836,-3619,-653,-3621,-648,-3303],[64,-683,-3200,-678,-3123,-806,-3119,-808,-3202],[89,-785,-3102,-714,-3102,-713,-2962,-728,-2962,-728,-2954,-817,-2953,-818,-3018,-784,-3018],[106,-680,-2682,-676,-2568,-668,-2569,-666,-2396,-815,-2394,-819,-2680],[97,459,-2296,526,-2296,526,-2218,459,-2218],[62,4442,-2578,4529,-2446,4018,-2112,3932,-2244],[90,550,-2297,616,-2296,615,-2218,549,-2219],[106,2778,-2195,2788,-2195,2786,-2366,2777,-2366,2777,-2385,3211,-2390,3211,-2380,3316,-2381,3316,-2372,3335,-2372,3335,-2344,3366,-2344,3366,-2303,3318,-2297,3319,-2240,3287,-2239,3288,-2225,3267,-2224,3267,-2170,3101,-2175,3100,-2272,2986,-2270,2987,-2171,2778,-2168],[45,-3209,-2254,-3180,-2255,-3180,-2276,-3138,-2276,-3136,-2138,-3164,-2138,-3164,-2123,-3190,-2123,-3190,-2137,-3207,-2137],[66,-3343,-2353,-3250,-2354,-3248,-2176,-3340,-2175],[59,-4934,-2210,-4840,-2166,-4886,-2070,-4980,-2114],[50,-2847,-2220,-2810,-2220,-2809,-2198,-2801,-2198,-2800,-2043,-2889,-2041,-2891,-2192,-2847,-2193],[96,-2503,-2255,-2428,-2257,-2427,-2140,-2449,-2139,-2448,-2032,-2535,-2032,-2536,-2147,-2502,-2148],[62,-1542,-2228,-1542,-2309,-1413,-2310,-1412,-2230,-1441,-2229,-1441,-2220,-1461,-2220,-1461,-2229,-1499,-2229,-1498,-2221,-1516,-2220,-1516,-2230],[50,-4307,-2233,-4277,-2295,-4186,-2251,-4221,-2178,-4233,-2184,-4245,-2160,-4300,-2186,-4283,-2222],[82,-2013,-2229,-1930,-2231,-1928,-2092,-2011,-2091],[72,-1590,-2047,-1722,-2046,-1725,-2253,-1744,-2253,-1744,-2318,-1572,-2320,-1571,-2240,-1593,-2239],[53,-811,-2313,-663,-2313,-663,-2215,-701,-2215,-701,-2068,-691,-2068,-691,-2014,-811,-2014],[73,-686,-1725,-685,-1642,-784,-1641,-785,-1723],[88,-827,-1402,-813,-1402,-811,-1485,-643,-1488,-643,-1447,-655,-1447,-658,-1168,-813,-1169,-812,-1302,-837,-1303],[43,-203,-1275,-174,-1275,-174,-1264,-112,-1264,-113,-1190,-168,-1190,-168,-1181,-197,-1181,-197,-1189,-207,-1190],[51,564,-2169,607,-2169,607,-2155,622,-2155,622,-2041,603,-2041,603,-2031,547,-2041,547,-2157,564,-2157],[60,526,-2031,450,-2039,450,-2159,477,-2159,477,-2171,506,-2171,506,-2159,526,-2159],[58,645,-2675,782,-2677,785,-2501,648,-2499],[103,2283,-4015,2282,-4114,2351,-4114,2352,-4099,2378,-4099,2377,-4116,2416,-4117,2423,-3922,2266,-3920,2265,-4014],[83,1948,-3565,1984,-3565,1984,-3546,2009,-3546,2009,-3515,2022,-3516,2022,-3487,2011,-3487,2011,-3439,2022,-3439,2022,-3344,1978,-3344,1979,-3329,1922,-3328,1927,-3549,1948,-3549],[83,1927,-2494,1934,-2494,1933,-2587,1966,-2588,1960,-2665,1964,-2671,2040,-2672,2039,-2588,2071,-2588,2071,-2492,2081,-2493,2081,-2458,2004,-2457,2004,-2442,1933,-2444],[25,884,-4098,929,-4098,929,-4106,941,-4107,946,-4096,946,-4121,971,-4121,972,-4098,991,-4098,992,-4034,975,-4034,975,-4011,940,-4011,940,-4034,886,-4034,885,-4052,866,-4051,865,-4078,884,-4078],[58,-5,-2470,103,-2470,103,-2388,-5,-2388],[103,-93,-3078,-74,-3078,-74,-3112,-19,-3113,-19,-3078,5,-3079,7,-2946,-1,-2945,-1,-2932,-35,-2931,-35,-2943,-90,-2942],[27,2505,-4030,2447,-4030,2446,-4131,2465,-4131,2465,-4145,2513,-4145,2513,-4117,2504,-4117],[69,1394,-3114,1527,-3114,1534,-2963,1387,-2963],[97,1208,-2495,1207,-2691,1308,-2691,1303,-2481,1272,-2481,1272,-2495],[76,1179,-4148,1361,-4148,1361,-4044,1305,-4044,1305,-4033,1263,-4033,1263,-4010,1274,-4010,1274,-4026,1333,-4026,1333,-3862,1178,-3862],[95,822,-2691,982,-2691,983,-2467,840,-2467,840,-2606,822,-2606],[111,344,-4046,460,-4046,460,-4007,483,-4006,483,-4046,603,-4045,602,-3878,344,-3879],[49,1934,-4073,2038,-4072,2037,-3986,2053,-3986,2052,-3943,1918,-3945,1919,-3989,1933,-3989],[78,1742,-3450,1654,-3449,1654,-3558,1664,-3558,1664,-3577,1736,-3577],[86,1559,-3155,1708,-3156,1710,-2945,1561,-2944],[69,612,-2539,611,-2514,550,-2514,550,-2541,534,-2541,536,-2669,623,-2667,622,-2538],[58,-87,-3299,-87,-3617,34,-3618,34,-3596,43,-3596,36,-3530,43,-3530,43,-3505,36,-3505,43,-3383,35,-3383,35,-3344,42,-3344,36,-3295],[58,3291,-3702,3494,-3755,3463,-3710,3288,-3376],[32,2955,-4050,3001,-4061,2968,-4193,3087,-4222,3154,-3960,3036,-3930,3029,-3955,2982,-3944],[54,1763,-2546,1774,-2546,1773,-2687,1801,-2688,1801,-2702,1852,-2702,1852,-2689,1882,-2689,1889,-2466,1774,-2462,1764,-2467],[62,567,-3377,567,-3366,598,-3365,598,-3301,445,-3301,446,-3610,536,-3610,534,-3377],[60,356,-2676,427,-2677,423,-2518,342,-2517,342,-2493,326,-2493,326,-2478,272,-2478,270,-2638,357,-2639],[56,931,-3598,984,-3598,995,-3575,993,-3373,940,-3373,940,-3406,886,-3406,885,-3568,923,-3568],[88,320,-3587,380,-3587,380,-3532,421,-3533,422,-3374,373,-3374,373,-3379,279,-3374,278,-3532,320,-3532],[103,47,-3104,103,-3104,103,-3069,125,-3069,126,-2942,24,-2941,23,-3071,47,-3071],[109,1918,-3140,2082,-3141,2083,-2956,1920,-2955],[30,1360,-3473,1175,-3474,1176,-3610,1361,-3608],[93,2109,-2625,2158,-2620,2162,-2649,2208,-2648,2210,-2621,2260,-2624,2259,-2499,2248,-2499,2247,-2441,2120,-2441,2121,-2529,2108,-2529],[89,1658,-3358,1741,-3358,1741,-3381,1768,-3381,1767,-3526,1744,-3526,1743,-3607,1910,-3608,1910,-3527,1883,-3526,1883,-3382,1906,-3382,1908,-3301,1658,-3296],[72,3113,-3668,3257,-3705,3251,-3679,3253,-3410,3120,-3375,3118,-3478,3135,-3479,3134,-3586,3119,-3586],[34,685,-4010,685,-4047,668,-4047,668,-4094,785,-4094,785,-3906,636,-3906,636,-4010],[83,688,-3146,773,-3146,773,-3124,789,-3125,784,-2964,650,-2964,650,-3125,688,-3125],[84,522,-3188,555,-3188,555,-3175,575,-3175,575,-3118,613,-3118,613,-2989,458,-2989,458,-3129,497,-3129,497,-3171,522,-3171],[59,149,-2665,234,-2666,233,-2506,178,-2505,178,-2518,136,-2518,134,-2653],[31,-218,-3621,-129,-3619,-129,-3515,-218,-3515],[51,2525,-3298,2523,-3608,2641,-3608,2642,-3299],[52,2222,-4092,2282,-4093,2282,-4032,2222,-4065],[99,2222,-4100,2222,-4011,2238,-4011,2238,-3906,2077,-3906,2077,-4100],[59,-115,-2654,-64,-2654,-63,-2636,-41,-2636,-39,-2465,-65,-2465,-65,-2453,-114,-2453],[51,2255,-3045,2217,-3045,2217,-3009,2196,-3009,2196,-2981,2106,-2981,2105,-3102,2238,-3102,2238,-3083,2255,-3083],[75,1208,-3408,1234,-3408,1234,-3422,1303,-3423,1303,-3360,1332,-3360,1332,-3306,1303,-3306,1303,-3299,1209,-3305],[67,120,-3612,244,-3617,247,-3297,121,-3294,114,-3346,121,-3346,114,-3472,120,-3472,120,-3504,113,-3504,113,-3532,121,-3532,121,-3569,113,-3569],[91,-187,-3097,-133,-3098,-132,-3061,-111,-3062,-109,-2934,-211,-2933,-213,-3061,-187,-3062],[162,3297,-2656,3320,-2644,3363,-2726,3293,-2763,3416,-2998,3622,-2890,3544,-2741,3563,-2731,3436,-2489,3282,-2569,3298,-2599,3273,-2612],[90,2775,-3480,2789,-3485,2780,-3521,2879,-3544,2879,-3566,2858,-3565,2858,-3590,2906,-3591,2907,-3615,3009,-3623,3010,-3373,2782,-3321,2782,-3362,2790,-3364,2786,-3384,2793,-3386],[75,3014,-3168,3091,-3263,3064,-3278,3075,-3301,3104,-3286,3114,-3309,3223,-3261,3199,-3216,3112,-3102,2980,-3004,2837,-2953,2767,-2945,2756,-3090,2782,-3092,2784,-3061,2906,-3096],[44,2303,-3608,2419,-3607,2418,-3297,2302,-3297],[89,2042,-3567,2265,-3576,2267,-3392,2133,-3385,2133,-3391,2080,-3390,2079,-3464,2044,-3464],[84,1763,-3110,1802,-3110,1802,-3121,1873,-3113,1873,-3088,1889,-3088,1888,-2948,1789,-2943,1789,-2949,1745,-2949,1747,-3088,1763,-3088],[49,1639,-2637,1675,-2637,1675,-2619,1702,-2619,1702,-2591,1715,-2591,1715,-2555,1705,-2555,1706,-2487,1608,-2485,1606,-2617,1639,-2617],[90,1587,-2495,1490,-2495,1489,-2662,1586,-2663],[75,1369,-2495,1367,-2627,1454,-2629,1456,-2497],[80,1185,-3158,1340,-3158,1339,-2942,1185,-2943],[55,824,-4036,871,-4036,872,-4024,911,-4022,912,-3978,976,-3978,982,-3891,898,-3890,894,-3960,895,-3889,826,-3889],[45,836,-3181,985,-3182,986,-3096,931,-3096,931,-3030,985,-3030,985,-2943,838,-2942],[80,733,-3549,718,-3549,717,-3448,631,-3448,631,-3555,644,-3555,644,-3580,718,-3580,718,-3572,733,-3572],[105,445,-2667,529,-2667,530,-2516,522,-2516,523,-2474,460,-2474,458,-2518,447,-2518],[64,313,-3891,266,-3891,266,-4036,313,-4036],[107,148,-3074,313,-3075,313,-2988,293,-2987,293,-2922,168,-2921,167,-2988,148,-2988],[96,88,-4062,255,-4063,255,-3859,85,-3858],[70,73,-2558,-9,-2558,-9,-2687,73,-2687],[141,57,-3879,-50,-3873,-50,-3881,-87,-3881,-87,-3927,-96,-3927,-98,-4131,64,-4131,65,-3927,57,-3926],[48,-227,-3327,-226,-3457,-176,-3458,-176,-3470,-154,-3470,-141,-3454,-137,-3424,-124,-3424,-124,-3397,-137,-3398,-142,-3301,-220,-3301,-220,-3328],[57,-262,-2590,-245,-2590,-245,-2672,-164,-2673,-164,-2642,-153,-2642,-152,-2594,-162,-2594,-162,-2567,-178,-2567,-178,-2542,-165,-2542,-164,-2493,-176,-2493,-176,-2458,-258,-2457],[63,-278,-3060,-279,-2935,-470,-2935,-470,-3061],[88,-411,-2677,-319,-2671,-319,-2388,-470,-2388,-470,-2671,-411,-2671],[52,291,-1533,222,-1533,220,-1741,245,-1741,245,-1756,272,-1757,273,-1741,295,-1741],[52,2183,-1532,2183,-1611,2119,-1611,2119,-1701,2424,-1703,2425,-1612,2379,-1611,2379,-1521,2424,-1521,2424,-1428,2119,-1426,2118,-1520,2157,-1520,2157,-1531],[53,2359,-1522,2358,-1609,2212,-1607,2212,-1520],[77,2129,-2026,1929,-2029,1931,-2190,2015,-2189,2015,-2176,2083,-2175,2083,-2189,2132,-2188],[62,-81,-2239,51,-2241,53,-2043,-80,-2042],[25,3199,-1502,3258,-1451,3214,-1400,3155,-1452],[102,1761,-1389,1860,-1389,1861,-1202,1762,-1202],[69,817,-1720,982,-1722,983,-1625,819,-1624],[93,699,-1707,786,-1708,786,-1670,799,-1671,801,-1611,788,-1611,789,-1578,701,-1576],[95,780,-1272,780,-1236,793,-1236,793,-1182,780,-1182,780,-1171,670,-1170,669,-1271],[57,933,-1255,933,-1232,950,-1231,951,-1171,840,-1170,838,-1253],[72,650,-2237,786,-2239,788,-2036,652,-2035],[93,627,-1278,630,-1171,574,-1171,574,-1277],[81,371,-1641,388,-1640,386,-1611,408,-1610,408,-1584,429,-1583,422,-1457,379,-1458,380,-1483,330,-1485,346,-1635,371,-1634],[104,-453,-2240,-351,-2239,-352,-2214,-237,-2213,-237,-2239,-130,-2239,-131,-2057,-454,-2059],[58,-286,-1379,-372,-1379,-372,-1411,-475,-1411,-474,-1497,-286,-1497],[69,92,-1342,146,-1342,147,-1196,92,-1196],[99,1891,-2041,1852,-2041,1852,-2029,1797,-2029,1797,-2043,1763,-2042,1762,-2179,1802,-2179,1802,-2233,1850,-2233,1850,-2181,1890,-2181],[100,103,-2214,197,-2214,197,-2179,305,-2178,305,-2214,420,-2214,419,-2045,103,-2045],[69,579,-1739,672,-1740,673,-1602,580,-1601],[64,323,-1278,421,-1276,422,-1156,340,-1155,340,-1228,324,-1228],[52,2497,-1700,2604,-1701,2606,-1437,2592,-1437,2593,-1373,2501,-1372],[51,92,-1425,91,-1509,194,-1510,196,-1421,164,-1421,164,-1409,121,-1408,121,-1422],[38,3032,-1298,3083,-1257,3048,-1215,2998,-1257],[103,490,-1239,483,-1293,541,-1294,544,-1171,464,-1170,462,-1239],[98,167,-1295,251,-1295,253,-1181,168,-1181],[54,3724,-2121,3866,-2001,3476,-1543,3334,-1662],[22,3087,-1254,3143,-1204,3107,-1165,3052,-1215],[44,2383,-2051,2383,-2162,2375,-2162,2375,-2183,2384,-2183,2384,-2207,2451,-2207,2449,-2007,2384,-2007,2384,-2031,2377,-2031,2377,-2051],[47,2079,-1579,1942,-1578,1941,-1758,2080,-1758],[79,854,-1557,963,-1556,962,-1425,873,-1425,873,-1487,854,-1487],[50,4875,-2411,4965,-2389,4942,-2299,4852,-2322],[49,4843,-2637,4932,-2612,4905,-2518,4816,-2543],[49,4887,-2412,4798,-2438,4825,-2530,4913,-2505],[46,4666,-2191,4831,-2241,4841,-2207,4676,-2157],[63,4634,-2378,4713,-2677,4830,-2646,4750,-2346],[118,2599,-2718,2599,-2697,2610,-2697,2610,-2677,2599,-2677,2599,-2653,2612,-2653,2611,-2619,2599,-2619,2599,-2501,2612,-2501,2612,-2479,2600,-2473,2612,-2473,2612,-2439,2600,-2440,2600,-2421,2481,-2421,2482,-2718],[94,342,-3196,432,-3195,432,-3142,342,-3142],[97,342,-3112,432,-3113,432,-3060,342,-3060],[122,340,-3030,433,-3030,433,-2927,339,-2927],[106,-470,-1188,-470,-1297,-423,-1297,-423,-1280,-288,-1280,-284,-1168,-323,-1168,-323,-1184,-331,-1184,-331,-1168,-367,-1168,-367,-1184,-376,-1184,-376,-1168,-413,-1168,-413,-1181,-424,-1181,-424,-1196,-434,-1196,-434,-1183],[27,-1372,-2286,-1360,-2286,-1360,-2307,-1293,-2308,-1292,-2253,-1277,-2237,-1277,-2206,-1369,-2206,-1363,-2264,-1372,-2264],[109,-2150,-1750,-2067,-1750,-2068,-1681,-2150,-1682],[114,-2152,-1650,-2069,-1649,-2070,-1581,-2153,-1580],[120,-2154,-1552,-2072,-1551,-2072,-1479,-2155,-1479],[165,-2291,-3631,-1968,-3631,-1963,-3604,-1937,-3604,-1934,-3584,-1891,-3584,-1891,-3609,-1750,-3599,-1750,-3443,-1934,-3443,-1934,-3305,-2068,-3305,-2068,-3320,-2134,-3320,-2134,-3304,-2298,-3304,-2298,-3613,-2291,-3613],[78,-2278,-1714,-2249,-1714,-2248,-1720,-2186,-1714,-2187,-1634,-2279,-1635],[118,-2283,-1487,-2284,-1581,-2184,-1581,-2184,-1487],[79,-2366,-1720,-2314,-1714,-2314,-1634,-2405,-1635,-2405,-1714],[113,-2411,-1487,-2411,-1582,-2312,-1582,-2312,-1487],[76,-2895,-2563,-2896,-2689,-2785,-2696,-2783,-2564],[107,-2781,-2510,-2778,-2415,-2895,-2412,-2895,-2458,-2888,-2458,-2895,-2507,-2839,-2507,-2838,-2518,-2819,-2518,-2819,-2511],[71,1665,-1468,1549,-1468,1548,-1596,1664,-1597],[88,989,-2080,978,-2080,978,-2042,887,-2041,887,-2028,847,-2028,846,-2204,874,-2204,874,-2263,993,-2260],[96,1556,-1342,1613,-1342,1613,-1353,1669,-1353,1669,-1367,1732,-1367,1732,-1239,1727,-1239,1727,-1227,1672,-1227,1672,-1216,1615,-1216,1615,-1202,1563,-1202,1563,-1214,1556,-1214],[41,-43,-1510,-3,-1510,-1,-1422,-29,-1422,-29,-1411,-75,-1411,-75,-1422,-104,-1422,-106,-1530,-44,-1530],[48,-169,-1411,-259,-1411,-257,-1602,-137,-1601,-137,-1513,-168,-1514],[45,2283,-2207,2351,-2208,2351,-2182,2360,-2183,2360,-2162,2351,-2162,2352,-2051,2359,-2051,2359,-2034,2351,-2034,2351,-2008,2286,-2007],[99,1705,-2034,1565,-2034,1566,-2181,1597,-2181,1593,-2252,1728,-2259,1728,-2179,1705,-2179],[59,1498,-2127,1525,-2127,1525,-2019,1371,-2018,1370,-2123,1398,-2123,1398,-2132,1497,-2133],[104,1358,-1262,1357,-1373,1367,-1374,1366,-1478,1392,-1478,1391,-1574,1369,-1599,1321,-1599,1321,-1585,1204,-1583,1200,-1724,1416,-1727,1416,-1706,1458,-1706,1486,-1685,1501,-1652,1502,-1632,1515,-1631,1516,-1557,1502,-1557,1503,-1537,1515,-1537,1517,-1440,1501,-1440,1502,-1417,1514,-1417,1515,-1332,1502,-1332,1502,-1301,1519,-1301,1520,-1203,1373,-1206,1372,-1262],[61,1183,-2122,1210,-2122,1210,-2132,1313,-2131,1312,-2122,1340,-2122,1339,-2017,1183,-2018],[54,702,-1504,794,-1502,795,-1456,790,-1446,767,-1446,766,-1399,702,-1400],[52,94,-1750,127,-1750,127,-1743,194,-1743,196,-1658,161,-1658,161,-1647,101,-1646],[44,-359,-1760,-273,-1761,-273,-1731,-169,-1732,-168,-1644,-358,-1643],[37,-401,-1775,-373,-1775,-374,-1738,-361,-1737,-362,-1646,-394,-1645,-395,-1596,-468,-1597,-467,-1759,-401,-1759],[64,-1249,-2167,-1156,-2168,-1154,-2034,-1248,-2033],[91,-1772,-1537,-1853,-1537,-1853,-1226,-1983,-1226,-1982,-1638,-1899,-1637,-1899,-1718,-1772,-1718],[90,-2851,-1554,-2748,-1558,-2748,-1467,-2851,-1467],[83,-3295,-1431,-3235,-1431,-3235,-1412,-3194,-1412,-3194,-1237,-3253,-1237,-3253,-1260,-3295,-1260],[84,-4111,-2109,-4111,-1680,-4137,-1625,-4234,-1671,-4254,-1670,-4262,-1680,-4259,-1700,-4252,-1702,-4260,-1789,-4254,-1799,-4260,-1886,-4253,-1897,-4260,-1928,-4254,-1947,-4260,-1985,-4254,-1995,-4260,-2086,-4254,-2100,-4124,-2099,-4124,-2109],[53,-4768,-1986,-4676,-1946,-4707,-1876,-4731,-1887,-4739,-1870,-4807,-1900],[68,-922,-1639,-924,-1723,-828,-1725,-827,-1640],[56,-1899,-2049,-1901,-2221,-1804,-2230,-1804,-2218,-1767,-2219,-1764,-2051],[56,-3155,-1653,-3154,-1733,-3028,-1733,-3028,-1726,-2878,-1731,-2874,-1675,-2879,-1653],[81,-3413,-1486,-3360,-1485,-3360,-1469,-3315,-1468,-3316,-1296,-3375,-1297,-3375,-1311,-3419,-1311],[62,-1164,-1622,-1199,-1622,-1202,-1731,-1193,-1731,-1194,-1741,-1147,-1742,-1146,-1724,-1114,-1724,-1118,-1592,-1164,-1591],[88,-3534,-1536,-3483,-1535,-3483,-1511,-3439,-1510,-3440,-1343,-3500,-1344,-3500,-1367,-3539,-1367],[54,-4833,-1492,-4803,-1479,-4806,-1472,-4789,-1464,-4838,-1353,-4902,-1381,-4856,-1489,-4838,-1481],[94,-1125,-1468,-1125,-1351,-1145,-1351,-1145,-1300,-1126,-1300,-1133,-1221,-1189,-1221,-1189,-1420,-1176,-1420,-1176,-1468],[68,-1379,-2160,-1293,-2162,-1291,-2035,-1312,-2035,-1312,-2024,-1341,-2022,-1341,-2036,-1378,-2036],[68,-1731,-1718,-1622,-1719,-1612,-1539,-1740,-1537,-1742,-1651,-1730,-1651],[50,-2843,-1652,-2843,-1731,-2717,-1731,-2717,-1725,-2696,-1725,-2696,-1733,-2566,-1733,-2562,-1675,-2564,-1652],[93,-3235,-1606,-3235,-1671,-3289,-1671,-3289,-1787,-3200,-1787,-3200,-1671,-3177,-1671,-3177,-1606],[90,-2719,-1555,-2569,-1557,-2568,-1468,-2611,-1466,-2611,-1478,-2625,-1478,-2625,-1467,-2718,-1466],[55,-4959,-1549,-4891,-1520,-4946,-1394,-5014,-1424],[75,-3432,-1673,-3492,-1673,-3492,-1689,-3539,-1690,-3537,-1850,-3525,-1850,-3525,-1876,-3477,-1875,-3477,-1860,-3444,-1859,-3444,-1836,-3434,-1836,-3430,-1792],[32,-4195,-1288,-4173,-1278,-4179,-1265,-3874,-1130,-3877,-1122,-3786,-1082,-3801,-1049,-3892,-1089,-3886,-1103,-3938,-1126,-3984,-1022,-4312,-1167,-4308,-1318,-4202,-1271],[53,-4646,-1199,-4575,-1168,-4629,-1047,-4700,-1078],[56,-4768,-1256,-4703,-1227,-4758,-1105,-4823,-1134],[93,-3163,-1558,-3012,-1557,-3012,-1466,-3104,-1467,-3104,-1477,-3120,-1477,-3120,-1467,-3164,-1468],[44,-3659,-1763,-3652,-1961,-3624,-1960,-3624,-1968,-3569,-1958,-3572,-1861,-3561,-1860,-3562,-1822,-3572,-1822,-3574,-1761],[53,-4908,-2038,-4809,-2001,-4844,-1910,-4942,-1946],[91,-3664,-1576,-3568,-1574,-3569,-1532,-3560,-1532,-3560,-1486,-3574,-1487,-3581,-1421,-3615,-1421,-3615,-1402,-3625,-1393,-3638,-1392,-3650,-1402,-3650,-1421,-3667,-1422],[62,-1023,-2175,-1028,-2081,-1037,-2081,-1036,-2032,-1064,-2031,-1064,-2018,-1124,-2016,-1126,-2183,-1045,-2185,-1045,-2175],[101,-1409,-1456,-1541,-1457,-1540,-1561,-1409,-1560],[65,-2648,-2171,-2564,-2173,-2562,-2036,-2612,-2036,-2612,-2020,-2645,-2020],[87,-2982,-1556,-2880,-1557,-2879,-1467,-2981,-1466],[96,-3994,-1896,-3839,-1891,-3839,-1853,-3850,-1853,-3851,-1818,-3839,-1818,-3839,-1778,-3852,-1778,-3852,-1743,-3841,-1743,-3842,-1691,-3851,-1691,-3852,-1671,-3821,-1671,-3820,-1756,-3710,-1756,-3711,-1591,-3729,-1591,-3730,-1471,-3777,-1471,-3777,-1483,-3827,-1483,-3826,-1504,-3863,-1504,-3863,-1516,-3900,-1516,-3900,-1541,-3934,-1541,-3934,-1553,-3973,-1553,-3973,-1570,-4008,-1570,-4008,-1582,-4041,-1582,-4039,-1714,-3971,-1714,-3970,-1737,-4049,-1738,-4048,-1791,-4036,-1791,-4035,-1870,-3995,-1870],[58,-4989,-1356,-4924,-1326,-4981,-1203,-5046,-1233],[65,-1021,-1735,-1020,-1625,-1104,-1623,-1106,-1724,-1098,-1724,-1099,-1751,-1065,-1751,-1065,-1735],[101,-1523,-1723,-1394,-1720,-1396,-1619,-1526,-1623],[54,-1558,-2146,-1414,-2148,-1413,-2089,-1424,-2088,-1423,-2033,-1449,-2032,-1449,-2019,-1526,-2018,-1527,-2032,-1549,-2032],[105,-1689,-1342,-1418,-1344,-1417,-1212,-1692,-1213],[94,-2289,-1237,-2286,-1384,-2199,-1383,-2200,-1361,-2155,-1361,-2154,-1393,-2075,-1392,-2072,-1247,-2097,-1248,-2097,-1214,-2145,-1215,-2145,-1200,-2252,-1202,-2269,-1223,-2269,-1237],[90,-2545,-1584,-2545,-1725,-2451,-1723,-2453,-1621,-2438,-1620,-2440,-1516,-2512,-1518,-2510,-1584],[55,-2769,-2148,-2671,-2154,-2670,-2118,-2659,-2119,-2659,-2054,-2694,-2054,-2694,-2036,-2752,-2036,-2753,-2085,-2769,-2084],[36,-4603,-1452,-4531,-1421,-4617,-1229,-4690,-1260],[53,-4770,-1379,-4734,-1393,-4721,-1425,-4694,-1435,-4690,-1444,-4649,-1461,-4637,-1454,-4694,-1353,-4683,-1351,-4696,-1320,-4707,-1324,-4716,-1303,-4767,-1324,-4757,-1349],[58,-4721,-2119,-4710,-2089,-4740,-2016,-4840,-2057,-4801,-2151],[56,-4875,-1307,-4812,-1278,-4870,-1156,-4933,-1185],[68,-987,-3129,-930,-3130,-928,-3047,-914,-3047,-913,-2978,-970,-2978,-970,-2959,-1019,-2958,-1021,-3061,-1e3,-3061,-1e3,-3088,-986,-3088],[77,-2129,-2694,-2045,-2693,-2045,-2451,-2129,-2451],[115,-2357,-3155,-2302,-3154,-2307,-3080,-2266,-3079,-2264,-3168,-2236,-3168,-2236,-3152,-2191,-3152,-2194,-2952,-2360,-2953],[98,-2528,-2518,-2628,-2516,-2629,-2565,-2618,-2565,-2620,-2691,-2531,-2693],[78,-4123,-3226,-4122,-3139,-4262,-3137,-4264,-3224],[53,-1025,-2524,-1100,-2522,-1102,-2646,-1091,-2646,-1091,-2665,-1081,-2666,-1081,-2680,-1039,-2681,-1039,-2669,-1027,-2669],[70,-3793,-2566,-3901,-2564,-3903,-2703,-3788,-2704],[62,-4662,-3618,-4550,-3619,-4549,-3290,-4661,-3290],[65,-4681,-3168,-4680,-3236,-4574,-3234,-4574,-3226,-4557,-3226,-4557,-3198,-4568,-3198,-4569,-3161],[55,-3681,-3169,-3621,-3168,-3621,-3147,-3608,-3146,-3618,-2973,-3704,-2974,-3701,-3147,-3682,-3147],[98,-3905,-3617,-3388,-3617,-3388,-3423,-3218,-3423,-3219,-3313,-3231,-3301,-3495,-3302,-3495,-3292,-3522,-3292,-3522,-3347,-3579,-3347,-3579,-3356,-3642,-3356,-3642,-3346,-3905,-3346],[96,-4817,-4121,-4561,-4121,-4557,-4034,-4580,-4035,-4574,-3907,-4803,-3908,-4797,-4035,-4822,-4035],[101,-1334,-2680,-1226,-2681,-1223,-2458,-1269,-2458,-1269,-2448,-1291,-2448,-1291,-2458,-1331,-2457],[100,-866,-2548,-990,-2547,-991,-2686,-866,-2687],[62,-1735,-2686,-1688,-2687,-1688,-2669,-1670,-2669,-1668,-2529,-1692,-2528,-1692,-2519,-1750,-2518,-1752,-2662,-1734,-2662],[59,-2708,-3183,-2669,-3183,-2669,-3168,-2649,-3168,-2652,-2988,-2734,-2993,-2732,-3175,-2709,-3174],[36,-2816,-2975,-2845,-2975,-2845,-2989,-2870,-2989,-2870,-3051,-2856,-3051,-2856,-3069,-2785,-3071,-2783,-2990,-2816,-2989],[77,-2921,-2910,-2921,-2955,-2961,-2954,-2961,-2988,-2981,-2987,-2983,-3108,-2890,-3109,-2888,-2971,-2880,-2971,-2879,-2910],[81,-4292,-2709,-4075,-2712,-4073,-2588,-4290,-2584],[77,-1187,-3896,-1186,-3951,-1201,-3951,-1201,-4001,-1188,-4001,-1187,-4024,-1043,-4023,-1043,-4e3,-1017,-3999,-1019,-3846,-1044,-3847,-1044,-3825,-1186,-3827,-1186,-3848,-1201,-3848,-1200,-3896],[100,-2383,-2539,-2384,-2687,-2294,-2681,-2293,-2553,-2329,-2553,-2329,-2540],[82,-2609,-3173,-2526,-3172,-2527,-2980,-2520,-2980,-2520,-2912,-2612,-2912],[89,-3021,-2989,-3178,-2989,-3178,-3091,-3021,-3091],[54,-3869,-2418,-3820,-2419,-3820,-2432,-3665,-2437,-3660,-2303,-3752,-2299,-3752,-2324,-3808,-2322,-3808,-2340,-3866,-2338],[85,-4882,-4085,-4875,-3911,-4975,-3908,-4979,-4082],[59,-4985,-3216,-4896,-3215,-4898,-3109,-4976,-3111,-4975,-3184,-4985,-3184],[94,-1064,-2964,-1159,-2962,-1160,-3049,-1145,-3050,-1145,-3070,-1190,-3070,-1191,-3185,-1033,-3187,-1032,-3070,-1065,-3070],[82,-1395,-2608,-1394,-2536,-1411,-2536,-1410,-2461,-1542,-2459,-1542,-2474,-1550,-2474,-1551,-2566,-1533,-2566,-1533,-2584,-1550,-2584,-1551,-2675,-1523,-2681,-1519,-2675,-1481,-2675,-1480,-2685,-1435,-2675,-1397,-2689,-1374,-2681,-1372,-2608],[76,-3636,-2412,-3526,-2413,-3523,-2323,-3635,-2320],[83,-4288,-3606,-3992,-3607,-3992,-3499,-4179,-3499,-4178,-3304,-4288,-3304],[89,-2922,-2518,-2942,-2517,-2943,-2534,-2995,-2534,-2997,-2673,-2944,-2673,-2944,-2691,-2915,-2692,-2913,-2546,-2921,-2545],[54,-3227,-2454,-3360,-2452,-3362,-2573,-3353,-2573,-3354,-2637,-3330,-2638,-3331,-2696,-3259,-2697,-3258,-2636,-3238,-2637,-3237,-2569,-3229,-2570],[51,-5003,-2436,-4904,-2395,-4944,-2298,-5043,-2339],[112,-5108,-3418,-5099,-3418,-5106,-3516,-5102,-3528,-5065,-3528,-5065,-3552,-5016,-3553,-5015,-3506,-4847,-3509,-4847,-3530,-4804,-3525,-4805,-3556,-4758,-3557,-4758,-3540,-4741,-3540,-4741,-3530,-4700,-3530,-4697,-3360,-4753,-3359,-4753,-3367,-5101,-3361],[64,-2446,-3611,-2326,-3612,-2324,-3303,-2444,-3303],[100,-1920,-2966,-2051,-2966,-2051,-2993,-2057,-2993,-2056,-3150,-2031,-3150,-2031,-3184,-1940,-3184,-1940,-3148,-1915,-3148,-1914,-2991,-1920,-2991],[67,-4164,-3379,-4019,-3379,-4019,-3304,-4164,-3303],[91,-836,-3619,-833,-3378,-883,-3377,-884,-3441,-971,-3440,-973,-3537,-985,-3537,-986,-3575,-971,-3575,-971,-3617],[62,-1122,-2528,-1197,-2528,-1198,-2680,-1139,-2681,-1139,-2648,-1123,-2648],[82,-1368,-3173,-1222,-3174,-1221,-3080,-1251,-3080,-1250,-2961,-1337,-2960,-1338,-3080,-1368,-3080],[107,-1582,-3111,-1733,-3111,-1733,-3190,-1666,-3198,-1666,-3182,-1645,-3182,-1645,-3195,-1583,-3189],[48,-1785,-3118,-1778,-2954,-1885,-2952,-1887,-3117],[79,-1976,-2687,-1903,-2679,-1901,-2537,-1909,-2537,-1909,-2491,-1971,-2491,-1971,-2531,-2004,-2530,-2004,-2662,-1976,-2663],[71,-2162,-3119,-2079,-3120,-2078,-2982,-2138,-2972,-2138,-2983,-2165,-2983],[119,-2502,-3016,-2487,-3016,-2493,-3162,-2463,-3162,-2463,-3170,-2383,-3169,-2384,-3100,-2403,-3100,-2395,-2995,-2416,-2995,-2424,-2927,-2498,-2927],[40,-2556,-3306,-2556,-3325,-2548,-3325,-2548,-3429,-2556,-3429,-2557,-3474,-2546,-3474,-2547,-3580,-2556,-3580,-2557,-3606,-2485,-3606,-2483,-3303],[39,-2583,-3323,-2582,-3305,-2655,-3303,-2660,-3604,-2583,-3606,-2582,-3579,-2594,-3579,-2592,-3476,-2584,-3476,-2583,-3435,-2591,-3435,-2589,-3330],[77,-2756,-2542,-2758,-2685,-2746,-2685,-2747,-2705,-2689,-2706,-2689,-2687,-2655,-2687,-2647,-2485,-2690,-2484,-2690,-2497,-2715,-2499,-2717,-2543],[75,-3134,-2677,-3131,-2514,-3202,-2514,-3204,-2689,-3163,-2690,-3162,-2677],[74,-3496,-2390,-3404,-2392,-3402,-2269,-3412,-2269,-3411,-2235,-3484,-2233,-3485,-2252,-3494,-2252],[61,-3639,-2696,-3543,-2697,-3542,-2613,-3531,-2613,-3531,-2572,-3542,-2572,-3541,-2537,-3637,-2536],[41,-3774,-2701,-3655,-2702,-3655,-2483,-3773,-2482],[87,-4148,-2960,-4144,-3106,-4049,-3104,-4052,-2959],[50,-4849,-2371,-4762,-2330,-4809,-2236,-4897,-2284,-4863,-2367],[56,-1522,-3078,-1421,-3080,-1421,-3055,-1409,-3055,-1407,-2960,-1436,-2960,-1436,-2952,-1517,-2950,-1517,-2962,-1541,-2961,-1542,-3059,-1521,-3060]];function Od(i){return Math.max(0,-i-110)*.112}function Bd(i,e,t,n){if(["Eastlake | Waterfront and hillside","Eastlake | Back gardens and canopy"].includes(i))for(let s=t*3;s<(t+n)*3;s+=3)e[s+1]-=Od(e[s+2])}function zd(i){let e=[],t=[],n=[];function s(l,h,u,d,f,m){e.push(l.x,h,l.y),t.push(u,d,f,m)}function r(l,h,u,d,f,m){let x=e.length/3,g=Math.max(1,Math.round(l.distanceTo(h)/2.76)),p=(d-u)/2.93;s(l,u,0,p,f,m),s(h,u,g,p,f,m),s(h,d,g,0,f,m),s(l,d,0,0,f,m),n.push(x,x+1,x+2,x,x+2,x+3)}for(let[l,...h]of Fd){let u=[];for(let M=0;M<h.length;M+=2)u.push(new he(h[M]/10,h[M+1]/10));let d=new Hr().setFromPoints(u),{x:f,y:m}=u[0],x=Math.abs(Math.sin(f*177+m*67)*132.8)%1,g=M=>.835+.201*(-M.y-96.012)-Od(M.y),p=g(d.max),b=g(d.min),_=l*.1,v=(p+b)*.5+_,E=d.getSize(new he),T=Math.max(E.x,E.y)<22&&x<.63&&_<12,P=T?Math.min(2.6,_*.23,E.x*.25):0,I=v-P;for(let M=0;M<u.length;M++)r(u[M],u[(M+1)%u.length],p-1.4,I,x,0);let S=d.getCenter(new he);if(T)for(let M=0;M<u.length;M++){let C=u[M],L=u[(M+1)%u.length],U=e.length/3;s(C,I,0,0,x,1),s(L,I,0,0,x,1),s(S,v,0,0,x,1),n.push(U,U+1,U+2)}else{let M=e.length/3;for(let C of u)s(C,I,0,0,x,1);for(let C of Fr.triangulateShape(u,[]))n.push(...C.map(L=>L+M))}}let o=new xt;o.setAttribute("position",new Qe(e,3)),o.setAttribute("detail",new Qe(t,4)),o.setIndex(n);let a=new nt({uniforms:{sun:i.sun,isNight:i.isNight},side:Ft,vertexShader:`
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
      }`}),c=new rt(o,a);return c.name="Eastlake | Mapped hillside",c.userData.group=19,c}var Kc=i=>-.3048*(199.8+(505-i)*.378),pl=i=>-.3048*(-61+(i-150)*.378);function kd(i){let e=i.index.array,t=i.attributes.position,n=[];for(let s=0;s<e.length;s+=3){let r=e[s],o=e[s+1],a=e[s+2],c=Math.min(t.getZ(r),t.getZ(o),t.getZ(a))<pl(764)-.28,l=Math.max(t.getY(r),t.getY(o),t.getY(a))<4.79;(c||l)&&n.push(r,o,a)}i.setIndex(n)}function Vd(i){let e=[],l=Kc(94),h=Kc(466),u=pl(764),d=pl(574),f=h-l,m=d-u,x=(h+l)*.5;function g(U,F,H,O,X,z,ie,Q=1){e.push([U,F,H,O,X,z,ie,Q])}let p=4.785,b=2.87,_=p+4*b;g(x,(_+p)/2,(u+d)/2,f,_-p,m,0),g(x,_+.34,(u+d)/2,f+.15,.68,m+.14,4),g(x,_+.7,(u+d)/2,f-.36,.07,m-.37,5);let v=5.26,E=_+b;for(let U of[l+v/2,h-v/2])g(U,(E+p)/2,d-2.53,v,E-p,6.14,0),g(U,E+.47,d-2.53,v+.16,.94,6.31,4),g(U,E+.95,d-2.53,v-.32,.06,5.82,5);for(let U of[x-8.55,x+7.15])g(U,_+1.37,u+5.7,5.48,1.28,5.46,0),g(U,_+2.07,u+5.7,5.74,.15,5.68,5);for(let U=0;U<6;U++)for(let F=0;F<3;F++){let H=l+3.22+U*7.18,O=u+3+F*6.4;Math.abs(H-x)<14&&F===0||(g(H,_+.93,O,1.34,.44,1.18,0),g(H,_+1.16,O,.88,.06,.75,2))}function T(U,F,H=0,O=1){let X=(Q,ne,ce,Be,Te,Ne,Z,ee=1)=>{H?g(U+ce*H,ne,F-Q,Ne,Te,Be,Z,ee):g(U+Q,ne,F+ce*O,Be,Te,Ne,Z,ee)};function z(Q,ne,ce,Be,Te,Ne,Z=!1,ee=1){X(Q,ne,ce+.018,Be+.113,Te+.115,.052,2),X(Q,ne,ce+.05,Be,Te,.027,1,ee);for(let ve=1;ve<Ne;ve++)X(Q+Be*(ve/Ne-.5),ne,ce+.08,.043,Te,.036,2);Z&&X(Q,ne-Te*.295,ce+.079,Be,.047,.04,2),X(Q,ne-Te/2-.05,ce+.065,Be+.15,.052,.136,3)}function ie(Q,ne,ce,Be){X(Q,ne+.07,.894,ce,.16,1.79,3),X(Q,ne+1.12,1.732,ce,.067,.057,2),X(Q,ne+.39,1.732,ce,.031,.042,2);for(let Te=0;Te<=13;Te++)X(Q+(Te/13-.5)*ce,ne+.632,1.732,.027,.97,.032,2);for(let Te of[-ce/2,ce/2])X(Q+Te,ne+1.12,.87,.04,.064,1.74,2);if(Be%3){let Te=Q+(Be%2?.36:-.31)*ce;X(Te,ne+.32,1.1,.47,.34,.46,Be%4?5:2);for(let Ne=0;Ne<4;Ne++)X(Te+.13*Math.sin(5*Ne),ne+.53+.072*Ne,1.12+.094*Math.cos(Ne),.29,.27,.28,6)}if(Be%4){X(Q-.21,ne+.62,1.12,.69,.12,.7,2),X(Q-.21,ne+.809,.851,.69,.41,.108,3,.62);for(let Te of[-.3,.3])X(Q-.21+Te,ne+.37,1.15,.04,.42,.65,2)}}return{window:z,balcony:ie,put:X}}let P=T(x,d);for(let U of[-1,1]){let F=T(U===1?h:l,d,U),H=U*(f-v)/2;for(let O=0;O<5;O++){let X=p+b*(O+.54);if(P.window(H,X,.54,v-.44,2.11,5,O!==3),F.window(1.07,X,0,2.66,2.04,O>2?2:1,O!==3),F.window(4.36,X,0,1.63,O===4?1.99:.997,2,O===4),O!==4){F.window(6.96,X,0,1.68,.997,2);for(let z=0;z<4;z++)F.window(9.91+z*3.4,X,0,2.21,1.72,2,!0)}}for(let O=0;O<4;O++){let X=p+O*b,z=X+b*.54;for(let ie=0;ie<2;ie++){let Q=U*(5.34+ie*7.18);P.window(Q,z-.1,0,5.59,2.23,4,!1,.66),P.balcony(Q,X,6.2,5+ie*3+O+U)}P.window(U*1.15,z,0,1.33,.94,2),P.window(U*8.93,z,0,1.16,.96,1)}}let I=T(x,u,0,-1);for(let U of[-1,1])for(let F=0;F<3;F++)for(let H=0;H<4;H++)I.window(U*(10.42+F*4.2),p+b*(H+.55),0,3.12,1.7,2,!0);for(let U of[127,353]){let F=T(Kc(U),pl(917));for(let H=0;H<4;H++)for(let O=0;O<2;O++)F.window((O+.5)*4.32,p+b*(H+.55),0,2.67,1.6,2,!0)}let S=new An(1,1,1),M=new Float32Array(e.length*4);S.setAttribute("panel",new Ii(M,4));let C=new nt({uniforms:i,vertexShader:`
      attribute vec4 panel;
      varying vec3 wp,normalW;
      varying vec4 detail;
      varying vec2 st;
      void main(){
        wp=(instanceMatrix*vec4(position,1.)).xyz;
        normalW=normal;
        detail=panel;
        st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:Oi+`
      varying vec3 normalW;
      varying vec4 detail;
      varying vec2 st;
      void main(){
        vec3 n=normalW;
        float mode=detail.x;
        float random=hash(detail.zw);
        vec3 eye=normalize(cameraPosition-wp);
        float facing=abs(dot(eye,n));
        float light=.704+.34*max(dot(n,sun),0.)+.17*n.y;
        float siding=1.-.073*smoothstep(.4,.5,abs(fract(wp.y/.197)-.5));
        vec3 paint=vec3(.943,.918,.854)*siding;
        if(mode==2.)paint=vec3(.106,.139,.16);
        if(mode==3.)paint=vec3(.794,.78,.706);
        if(mode==4.)paint=vec3(.392,.477,.557);
        if(mode==5.)paint=vec3(.628,.634,.642)*(.91+.16*hash(floor(wp.xz*9.)));
        if(mode==6.)paint=vec3(.188,.272,.136);
        vec3 c=paint*light*detail.y;
        float landing=fract((wp.y-4.785)/2.87);
        float under=1.-smoothstep(0.,.28,1.-landing);
        if(wp.z>-30.32&&wp.z<-30.12&&abs(wp.x+86.82)<15.8)c*=1.-.45*under;
        c*=1.-.33*exp(-abs(wp.y-4.77)*3.6);
        c*=mix(vec3(1.),vec3(.146,.176,.234),isNight);
        if(mode==1.){
          vec3 r=reflect(-eye,n);
          vec3 sky=environment(r,wp.y-lakeY);
          float shade=detail.y*(.77+.22*st.y);
          float fres=pow(1.-facing,3.);
          float drape=step(random,.43)*smoothstep(.32,.41,abs(st.x-.5));
          float blind=step(.7,random)*step(1.3-random,st.y);
          vec3 inside=mix(vec3(.058,.075,.084),vec3(.42,.395,.321),drape+blind*.72);
          vec3 day=mix(inside,sky*vec3(.72,.83,.814),.39+.44*fres+.11*random);
          float warm=step(.528,random);
          vec3 night=sky*.41+warm*vec3(.92,.648,.372)*(.61+.21*st.y+.14*drape);
          c=shade*mix(day,night,isNight);
        }
        float d=length(cameraPosition-wp);
        c=mix(c,vec3(.61,.704,.79)*(1.-.9*isNight),.035+.21*smoothstep(54.,300.,d));
        gl_FragColor=vec4(c,1.);
      }`}),L=new is(S,C,e.length);return e.forEach(([U,F,H,O,X,z,ie,Q],ne)=>{L.setMatrixAt(ne,new Ze().makeScale(O,X,z).setPosition(U,F,H)),M.set([ie,Q,U+H,F],4*ne)}),L.name="North shore | Union Harbor west wing",L.userData.group=21,L}function Hd(i,e){return i==="Family | Indoor tree"&&![11,13,71].includes(e)||i==="Dock | Planters"&&![11,38].includes(e)}var ix=`
  attribute vec3 pigment;
  attribute float type;
  varying vec3 wp,normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    wp=position;normalAtPoint=normal;color=pigment;leafUV=uv;kind=type;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,sx=Oi+`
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
  }`;function Gd(i){let e=new nt({vertexShader:ix,fragmentShader:sx,uniforms:i,side:Ft}),t=1718,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=(v,E,T)=>new R(v,E,T),r=(v,E,T)=>s(v*Math.cos(E),T,v*Math.sin(E)),o=Math.PI*2,a=[],c=[],l=[],h=[],u=[];function d(v,E,T,P,I){a.push(v.x,v.y,v.z),c.push(...E),h.push(T,P),l.push(I)}function f(v,E){u.push(v,v+1,E,E,v+1,E+1)}function m(v){let E=new xt;for(let[P,I,S]of[["position",a,3],["pigment",c,3],["uv",h,2],["type",l,1]])E.setAttribute(P,new Qe(I,S)),I.length=0;E.setIndex(u.slice()),u.length=0,E.computeVertexNormals();let T=new rt(E,e);return T.userData.group=v,T.name=v===7?"Family | Potted tree":"Dock | Flowers",T}function x(v,E,T,P,I=!1){let S=E.clone().sub(v).normalize(),M=s(1,0,0).cross(S).normalize(),C=M.clone().cross(S),L=I?[.117,.059,.023]:[.058,.114,.018];for(let U=0;U<=5;U++){let F=M.clone().multiplyScalar(Math.cos(U*o/5)).addScaledVector(C,Math.sin(U*o/5)),H=l.length;d(v.clone().addScaledVector(F,T),L,0,0,0),d(E.clone().addScaledVector(F,P),L,0,1,0),U&&f(H-2,H)}}function g(v,E,T,P,I,S,M,C=!1,L=!1){let U=r(1,E+Math.PI/2,n()*.78-.39).normalize(),F=r(1,E,0),H=(n()-.5)*.95,O=C?4:6;for(let X=0;X<=O;X++){let z=X/O,ie=P*(.021+Math.pow(Math.max(0,Math.sin(Math.PI*z)),C?.37:L?.58:.86)*(C?.38+1.2*z:1)),Q=v.clone().addScaledVector(F,T*z);Q.y+=I*z-S*z*z;for(let ne=-1;ne<=1;ne++){let ce=Q.clone().addScaledVector(U,ne*ie);ce.y+=ie*(H*ne*z+Math.abs(ne)*(C?.38:-.26)),d(ce,M,ne,z,C?2:1),X&&ne<1&&f(l.length-4,l.length-1)}}}function p(v,E,T,P=!1){let I=n(),S=.49+n()*.98,M=[.027+I*.068,.084+I*.125,.013+I*.028].map(C=>C*S);g(v,E,T,T*(P?.47:.213),T*(.11+.92*n()),T*(P?.45:.56+n()*.41),M,!1,P)}let b=s(-.774,.654,-.37);for(let v=0;v<5;v++){let E=2.4*v,T=.64-.061*v+.045*n(),P=b.clone().add(r(.012,E,0));for(let I=1;I<=8;I++){let S=I/8,M=b.clone().add(r(.014+(.058+.023*v)*S,E+.28*n(),T*S));if(x(P,M,.009-.006*S,.008-.006*S,!0),I>=3)for(let C=0;C<2;C++){let L=E+.49*I+(C?-.82:1.83)+n()*.65,U=M.clone().add(r(.045+n()*.058,L,.041+n()*.055));x(M,U,.0027,.0013);for(let F=0;F<5;F++){let H=L+1.24*F,O=U.clone().add(r(.018,H,n()*.026));x(U,O,.0011,7e-4),p(O,H,.066+n()*.064)}}P=M}}let _=m(7);for(let[v,E]of[[2.298,-3.743],[2.323,-5.252],[.826,-7.013]]){let T=s(v,.364,E);for(let P=0;P<16;P++){let I=P*2.4,S=P<10,M=T.clone().add(r(.07*n(),I,0)),C=S?.319+.152*n():.158+.091*n(),L=.083+n()*.14;for(let F=1;F<=5;F++){let H=T.clone().add(r(L*F/5,I+n()*.26,C*F/5));if(x(M,H,.005-5e-4*F,.0045-55e-5*F),F<5)for(let O=0;O<3;O++)p(H,F*1.29+I+O*2.1,.067+n()*.06,!0);M=H}if(!S)continue;let U=n()<.3;for(let F=0;F<9;F++){let H=M.clone().add(r(.036*Math.sqrt(F/9),F*2.4,.034-.0033*F));x(M,H,.0012,.001);let O=.61+.52*n();for(let X=0;X<6;X++){let z=X*1.047+F,ie=(U?[.93,.83,.72]:[.69,.014,.042]).map(Q=>Q*O);g(H,z,.018+n()*.007,.011,.022+n()*.014,.016,ie,!0)}g(H,I+F,.006,.005,.013,0,[1,.52,.12],!0)}}}return[_,m(13)]}var no=new R;function Dn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;no.copy(e),no[n]=0,no.normalize();let l=.5*o/(o+a),h=1-no.angleTo(i)/c;return Math.sign(no[t])===1?h*l:a/(o+a)+l+l*(1-h)}var ml=class i extends An{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new R,l=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new R,g=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[b+0]=Dn(x,l,"z","y",r,n),f[b+1]=1-Dn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-Dn(x,l,"z","y",r,n),f[b+1]=1-Dn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-Dn(x,l,"x","z",r,e),f[b+1]=Dn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-Dn(x,l,"x","z",r,e),f[b+1]=1-Dn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-Dn(x,l,"x","y",r,e),f[b+1]=1-Dn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=Dn(x,l,"x","y",r,e),f[b+1]=1-Dn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Xd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Wd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Wd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Wd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new lt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function qd(i,e,t){let n=new xt,s=[],r=[],o=[],a=12,c=4*(a+1);return t.forEach(([l,h,u,d],f)=>{for(let m=0;m<4;m++)for(let x=0;x<=a;x++){let g=(m+x/a)*Math.PI/2,p=(h-d)*(m===0||m===3?1:-1)+d*Math.cos(g),b=(u-d)*(m<2?1:-1)+d*Math.sin(g),_=s.length/3;if(s.push(i+p,l,e+b),r.push(p,b),f){let v=(_+1)%c===0?_+1-c:_+1;o.push(_-c,v-c,_,_,v-c,v)}}}),n.setIndex(o),n.setAttribute("position",new Qe(s,3)),n.setAttribute("uv",new Qe(r,2)),n.computeVertexNormals(),n}function Yd(i,e,t){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let a=i.attributes.normal.getX(o),c=n.getZ(o)<-5.45,l=t===8?.92-n.getY(o):.884-n.getY(o)+(t===10?2.7676:0),h=t===8?(c?.21:.137)-.067*a:.133;s[3*o]=Math.sqrt(h*(1-.69*Re.smoothstep(l,0,.18))),s[3*o+2]=.29}i.setAttribute("incident",new lt(s,3)),i.setAttribute("lightuv",new lt(new Float32Array(n.count*2),2));let r=new rt(i,e);return r.userData.group=t,r.name=t===8?"Kitchen | Galley fittings":"Vanity | Porcelain",r}function Zd(i){let e=new Map,t=29,n=4,s=3;function r(m,x,g=0,p=0,b=0){e.has(m)||e.set(m,[]);let _=x.index?x.toNonIndexed():x;e.get(m).push(_.translate(g,p,b))}function o(m,x,g,p,b,_,v,E=.003){r(m,new ml(b,_,v,2,E),x,g,p)}function a(m,x,g,p){let b=p.map(([_,v])=>new he(v,_));r(m,new Br(b,32),x,0,g)}function c(m,x,g,p){let b=new ui(g.map(([_,v])=>new R(_,v,x)));r(m,new kr(b,42,p,16,!1))}let l=-6.007,h=-7.654;r(60,qd(-7.3594,-6.0045,[[.916,.234,.39,.06],[.923,.234,.39,.06],[.929,.231,.387,.058],[.931,.224,.38,.057],[.931,.199,.343,.058],[.929,.188,.331,.055],[.923,.181,.325,.051],[.91,.177,.321,.048],[.775,.161,.305,.048],[.752,.155,.299,.047],[.738,.143,.287,.046],[.731,.122,.269,.045],[.721,.035,.035,.0349]])),o(t,h,.932,l,.089,.024,.415,.01),o(s,h,.922,l,.088,.003,.417,.001);for(let m of[-1,1]){let x=l+.142*m;a(t,h,x,[[.94,.035],[.951,.035],[.956,.03],[.97,.027],[.971,.024],[.974,.024],[.977,.029],[.999,.028],[1.003,.023],[1.004,0]]),o(t,h,.994,x+m*.059,.024,.016,.127,.0075),a(m===1?58:52,h,x,[[1.003,.01],[1.005,.009],[1.005,0]])}a(t,h,l,[[.943,.04],[.95,.039],[.956,.033],[.98,.031],[.982,.029],[.986,.029],[.988,.032],[1.009,.028],[1.013,.019],[1.014,0]]),c(t,l,[[h,.99],[h+.006,1.033],[-7.602,1.068],[-7.535,1.087],[-7.456,1.093],[-7.414,1.081],[-7.402,1.058],[-7.402,1.046]],.014),a(t,-7.402,l,[[1.032,.016],[1.034,.017],[1.049,.017],[1.051,.014]]),a(s,-7.402,l,[[1.032,0],[1.032,.014],[1.034,.014]]);let u=l-.299;a(t,h,u,[[.919,.021],[.93,.021],[.935,.018],[.978,.013],[.987,.01],[.987,0]]),o(t,h,.961,u-.024,.011,.012,.053),c(t,u,[[h,.98],[h,1.11],[h+.015,1.141],[h+.068,1.16],[h+.113,1.143],[h+.136,1.101]],.005),o(n,-7.52,1.431,-4.731,.082,.022,.836),o(15,-7.52,1.419,-4.731,.061,.006,.816);let d=-4.902;o(n,-7.627,1.135,d,.011,.121,.076);for(let m of[1.163,1.107]){o(60,-7.62,m,d,.006,.039,.035);for(let x of[-1,1])o(3,-7.616,m+.004,d+.00635*x,.002,.008,.002,5e-4);o(3,-7.616,m-.008,d,.002,.004,.004,8e-4)}let f=[];for(let[m,x]of e)f.push(Yd(Xd(x),i[m],8));for(let m of[9,10]){let x=qd(-3.743,-7.9065,[[.881,.251,.346,.209],[.889,.251,.346,.209],[.895,.247,.342,.209],[.897,.24,.335,.205],[.897,.174,.221,.163],[.893,.159,.203,.154],[.879,.146,.189,.145],[.764,.131,.168,.129],[.718,.112,.151,.111],[.696,.088,.114,.087],[.684,.032,.032,.0319]]);m===10&&x.translate(-.7132,2.7676,-.2591),f.push(Yd(x,i[60],m))}return f}function Kd(i,e,t,n){let r=new It(2048,2048,{depthBuffer:!0}),o=new hi(2048,2048,Pn);o.compareFunction=jr,o.minFilter=o.magFilter=Xt,r.depthTexture=o;let a=new Xs(-10,10,10,-10,.1,50),c=new R(-4.35,1.6,-4.2);a.position.copy(c).addScaledVector(n,24),a.lookAt(c),a.updateMatrixWorld();let l=new ts({colorWrite:!1,side:Ft}),h=t.filter(u=>u.material.transparent||u.userData.group===19);for(let u of h)u.visible=!1;e.overrideMaterial=l,i.setRenderTarget(r),i.render(e,a),i.setRenderTarget(null),e.overrideMaterial=null;for(let u of h)u.visible=!0;return l.dispose(),{depth:o,matrix:new Ze().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}}var Jd=`uniform float timer;
uniform sampler2D image;
uniform sampler2D bathTex;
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
        vec3 pane=env;
        bool inner=interior>.5 && secondary==0. && wp.z> -9.17 && wp.x> -8.52 && wp.x<.24;
        if(inner)pane=grade(roomLight(roomAt(wp+.12*n),wp,reflected,.045));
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
    if(id==37.&&wp.z> -3.8&&isNight<.5){
        float k=sin(wp.x*6.1+wp.z*17.+sin(wp.x*14.+wp.z*4.))+sin(wp.x*24.+wp.z*31.+cos(wp.z*18.));
        lighting+=vec3(.32,.236,.132)*pow(sat((k+.1)*.54),3.)*exp(-abs(wp.z+1.25)*.78);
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
    col+=vec3(1.,.925,.86)*specular*spec*(.56+gloss*1.1)*step(.01,direct)*ndl*(1.-isNight);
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
`;var $d=`// Surface details in metres. Keep thread, grain and seams fixed to the
// furniture at every zoom, and filter out detail smaller than a pixel.
vec3 perturb(vec3 n,vec3 dx,vec3 dy,float height){
    vec3 a=cross(dy,n),b=cross(n,dx);
    float det=dot(dx,a);
    vec3 slope=a*dFdx(height)+b*dFdy(height);
    return normalize(n-slope*sign(det)/(abs(det)+.000000025));
}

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
`;var jd=`uniform sampler2D reflections;
uniform sampler2D buildings;
uniform mat4 mirrorVP;
uniform sampler2D ripples;
uniform float timer;
varying vec2 coords;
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
    mat2 a=mat2(.934,.358,-.358,.934),b=mat2(-.54,.84,-.84,-.54);
    vec2 l=(texture2D(ripples,uv*a*vec2(.043,.058)+t*vec2(.006,-.019),-.2).rg*2.-1.)*transpose(a);
    vec2 m=(texture2D(ripples,uv*b*vec2(.119,.188)+.009*l+t*vec2(.012,.039),-.35).rg*2.-1.)*transpose(b);
    vec2 s=texture2D(ripples,uv*vec2(.30,.46)+.006*m-t*vec2(.031,.076),-.22).rg*2.-1.;
    float gust=skyGrain(uv*.176+t*.033);
    vec2 slope=l*.095+(m*.111+s*.058)*(.51+.86*gust);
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
    vec3 mirrorColor=textureLod(reflections,clamp(coord,vec2(.001),vec2(.999)),.46+1.6*far).rgb;
    float edge=smoothstep(0.,.058,min(min(coord.x,coord.y),1.-max(coord.x,coord.y)));
    vec3 skyReflection=environment(normalize(vec3(r.x,max(.003,r.y),r.z)),0.);
    vec3 refl=mix(skyReflection,mirrorColor,edge*(1.-far*.47));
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
    deep*=.56+.45*occl+.16*gust;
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
        surface+=lights*lights*vec3(.84,.64,.43)*strength*(.77+2.8*crest);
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
`;var J=i=>document.getElementById(i),kt=J("scene"),xi=J("view"),Qd=J("status"),[oh,en,lx]=window.library,Kt=window.compact;Kt.cams["Space Needle"]=[Kt.cams["Deck to downtown"][0],new bt().setFromEuler(new Rt(.046,-2.15,0,"YXZ")).toArray(),Re.degToRad(8.5)];oh["Space Needle"]=window.needleView||"assets/views/space-needle.jpg";Kt.cams["Gas Works Park"]=Cd(Kt.cams.Terrace[0]);oh["Gas Works Park"]=window.parkView||"assets/views/gas-works-park.jpg";var ah=()=>xe==="Space Needle"||xe==="Gas Works Park";en["Kitchen passage"]=en.Kitchen;en["Boat at the window"]=en.Kitchen;en["Deck tree"]=en["Christmas tree"];en.Upstairs=en["Bedroom windows"];en["Picture window"]=en.Kitchen;var Qt=new ns,Y=new Nt(50,1,.025,800),wt=new Nt,lr=["Family room","Piano","Window sofa","Living room","Lake windows","Entry hall","Front door","Buddha","Moorage","Dock connections","Fairview dock","Dock approach","Waterline","Lakefront","Dining room","Kitchen","Kitchen passage","Galley","Picture window","Boat at the window","Marina","Union Harbor","Christmas tree","Deck tree","Downstairs hall","Main bath","Office","Landing bookcase","Stair landing","Upstairs","Primary bedroom","Bedroom windows","Bedroom closet","Office bedroom","Living room overlook","iMac desk","Upper bath","Shower","Terrace","Deck to downtown","Space Needle","Gas Works Park","Tender","Tender bow","North elevation","West elevation","Bird\u2019s-eye","Lake Union at night","Downtown at night"],cf=["Union Harbor","Tender","Tender bow","Moorage","Waterline","Lakefront","West elevation","North elevation","Bird\u2019s-eye","Lake Union at night"],cx=new R(-4.2,2.11,-4.1),hx=-.5212,Ml,io,bl,Mt,ft,Un=!1,Ht="3d",xe="Family room",vt="full",mt=!0,ni=!1,Ln=!1,Bi,so,un,Sl=!0;var ki=!1,hf=0;var lh=null,vi=!1,yn=null,th=!1,nh,Wn=!1,it=null,Yt=null,Hn=null,yi=null,Gn={value:0},_i=()=>xe==="Front door",ch=["Kitchen","Kitchen passage"],uf=["Upstairs","Primary bedroom","Bedroom windows"],df=i=>i==="Office"?"Downstairs bedroom":i==="Main bath"?"Downstairs bathroom":i==="Office bedroom"?"Upstairs office / bedroom":i==="Terrace"?"Upper deck":i,ff=()=>!location.hash||location.hash==="#home-tour"?"Dock approach":["#small-bedroom","#downstairs-bedroom"].includes(location.hash)?"Office":location.hash==="#hall-walk"?"Kitchen passage":location.hash==="#dressing-room"?"Office bedroom":location.hash==="#upper-deck"?"Terrace":lr.find(i=>location.hash==="#"+i.toLowerCase().replaceAll(" ","-").replace("\u2019",""))||"Family room",Vi={},ei=[],Gt=new Set,qe={blueHour:{value:0},needleDetail:{value:null},parkDetail:{value:null},sunDepth:{value:null},sunVP:{value:null},rooms:{value:null},bounds:{value:new Float32Array(Id.flat(2))},hingeAngle:Gn,eyePos:{value:Y.position},bathTex:{value:null},bathPlane:{value:new he},bathVP:{value:new Ze},horizon:{value:null},isNight:{value:0},cut:{value:0},secondary:{value:0},interior:{value:0},sun:{value:new R(.26,.63,.84).normalize()},illumination:{value:null},ripples:{value:null},buildings:{value:null},reflections:{value:null},mirrorVP:{value:new Ze},timer:{value:0}},Jc=async(i,e)=>{["day","night","park"].includes(i)&&e.startsWith("assets/")&&(e+="?v=gasworks"),i==="needle"&&e.startsWith("assets/")&&(e+="?v=needle2");let t=await new as().loadAsync(e);t.flipY=!1,t.wrapS=t.wrapT=Qi,i==="needle"||i==="park"?(t.wrapS=t.wrapT=Tn,t.anisotropy=4,qe[i+"Detail"].value=t):i==="lights"||i==="rooms"?(t.wrapS=t.wrapT=Tn,t.generateMipmaps=!1,t.minFilter=Xt):(["day","night"].includes(i)&&(t.wrapT=Tn),t.anisotropy=4),Vi[i]=t},ux=async()=>{let{mesh:i,verts:e,indices:t}=Kt,n=await Wi(i,!0),s=0;function r(m,x,g,p=!1){let b=new m(x*g),_=new Uint8Array(b.buffer),v=_.length/x;for(let E=0;E<v;E++)for(let T=E;T<_.length;T+=v)_[T]=n[s++];if(p)for(let E=g;E<b.length;E++)b[E]+=b[E-g];return b}let o=r(Int16Array,e,3,!0),a=r(Int8Array,e,3),c=r(Int16Array,e,2,!0),l=r(Uint16Array,e,2),h=r(Uint8Array,e,3),u=r(Uint32Array,t,1,!0);if(s!==n.length)throw Error("Incomplete model");let d=new Float32Array(o.length),f=0;for(let[,,,m,,x,g,p,b]of Kt.lists){let _=f+3*m;for(;f<_;f+=3)d[f]=o[f]/b+x,d[f+1]=o[f+1]/b+g,d[f+2]=o[f+2]/b+p}if(f!==d.length)throw Error("Mesh length mismatch");return{ps:d,normals:a,uv:c,st:l,colors:h,ids:u}},$c=`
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
 }`,dx="varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}";function fx(i){let e=0,t=[];for(let[n,s,r,o]of Kt.lists){let a=Kt.mats[r];if(n===22&&a.name.startsWith("zzz Light ")){if(o%81!==0)throw Error("Fir bulb topology changed");for(let c=e;c<e+o;c+=81){let h=new cn().setFromArray(i.subarray(c*3,(c+81)*3)).getCenter(new R);t.push([h.x,h.y,h.z,...a.emissiveFactor])}}e+=o}return t}function px(i,e){let t=i.attributes.position.array,n=new Float32Array(t.length);for(let s=0;s<t.length;s+=3){let r=t[s],o=t[s+1],a=t[s+2];for(let c=0;c<e.length;c++){let l=e[c],h=l[1]-o;if(Math.abs(h)>.278)continue;let u=l[0]-r,d=l[2]-a,f=u*u+h*h+d*d;if(f>.074)continue;let m=.00261*(1-f/.074)/(46e-5+f);n[s]+=m*l[3],n[s+1]+=m*l[4],n[s+2]+=m*l[5]}}i.setAttribute("festoon",new lt(n,3))}function mx(i){let e=new xt;e.setAttribute("position",new Qe(i.flatMap(s=>s.slice(0,3)),3)),e.setAttribute("spark",new Qe(i.flatMap(s=>s.slice(3)),3));let t=new nt({uniforms:{isNight:qe.isNight,height:{value:800}},depthTest:!0,depthWrite:!1,transparent:!0,blending:ha,blendSrc:Xr,blendDst:Xr,blendEquation:qn,vertexShader:`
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
     }`}),n=new Rr(e,t);n.name="Fir | Glints",n.userData.group=22,n.renderOrder=4,n.onBeforeRender=s=>{t.uniforms.height.value=s.getRenderTarget()?.height||s.domElement.height},Qt.add(n),ei.push(n)}function gx({ps:i,normals:e,uv:t,st:n,colors:s,ids:r},o,a,c){if(c.length!==2016*60*6*4)throw Error("Incomplete daylight map");let d=new Uint8Array(c.length);for(let C=0;C<6;C++)for(let L=0;L<60;L++)for(let U=0;U<36;U++){let F=224*(U+36*(L+60*C)),H=224*(C%2+2*(U+36*(Math.floor(C/2)+3*L)));d.set(c.subarray(F,F+224),H)}let f=new ks(d,112,108,60);f.minFilter=f.magFilter=Xt,f.needsUpdate=!0,qe.daylight={value:f};let m=new Pi(a,1024,2048,$s);m.minFilter=m.magFilter=Xt,m.needsUpdate=!0,qe.transfer={value:m};let x=new Pi(new Uint8Array([255,255,255,255]),1,1);x.needsUpdate=!0,qe.illumination.value=Vi.lights,qe.rooms.value=Vi.rooms||x;let g=Oi+Pd+Jd.replace("// FINISHES",$d),p=Kt.mats.map((C,L)=>{let U=C.pbrMetallicRoughness,F=U.baseColorFactor||[1,1,1,1],H=L===5||F[3]<1,O={...qe,door:{value:0},image:{value:Vi[L]||x},id:{value:L},alpha:{value:F[3]},base:{value:new R(...F)},metal:{value:C.name==="Wool carpet"?0:Math.min(1,U.metallicFactor??1)},rough:{value:U.roughnessFactor??1},glow:{value:C.name==="zzzzzz Pool water"?-3:C.name==="zzzzz Seattle desktop"?-2:C.name==="z Reflecting windows"?-.36:C.name==="z Linen shade"?-.54:C.name==="z Deep window"?-.093:C.emissiveTexture?0:C.emissiveFactor?1:0},artGain:{value:C.extras?.art_gain||0},outdoor:{value:C.name.startsWith("z ")?1:0},cedar:{value:L>=21&&L<=25?1:0},wood:{value:[10,13,16,26,31,32,35,36,37,42].includes(L)||L>=21&&L<=25?1:0},cloth:{value:[17,43,47,48,49,50,57,66,67,68,72,73,74,75,76,84,86,88,95,100].includes(L)||L>=101&&L<=113||C.name==="zz Navy outdoor cushions"?1:0}};return new nt({uniforms:O,transparent:H,side:L===5?zn:Ft,depthWrite:!H,vertexShader:$c,fragmentShader:g})}),b=fx(i);mx(b);let _=Nd(qe),v=0,E=0;for(let[C,L,U,F,H]of Kt.lists){let X=function(ne,ce,Be,Te=!1){O.setAttribute(ne,new lt(ce.subarray(Be*v,Be*(v+F)),Be,Te))};if(L.startsWith("Eastlake | Hillside block")||Hd(L,U)||U===60&&(L==="Kitchen | Sink & taps"||L.startsWith("Vanity | Basin and fittings"))){v+=F,E+=H;continue}if(C===19&&Bd(L,i,v,F),C===20){let ne=L==="Tender | Painter and spring line";for(let ce=3*v;ce<3*(v+F);ce+=3)i[ce+1]-=.056*(ne?Re.smoothstep(-i[ce],8.81,9.13):1)}let O=new xt;if(X("position",i,3),X("normal",e,3,!0),X("uv",t,2),X("lightuv",n,2,!0),X("incident",s,3,!0),O.setIndex(new lt(r.subarray(E,E+H),1)),O.computeBoundingSphere(),L==="Kitchen | Sink & taps"&&U===29){let ne=[];for(let ce=0;ce<H;ce+=3)O.attributes.position.getY(O.index.getX(ce))<.8&&ne.push(O.index.getX(ce),O.index.getX(ce+1),O.index.getX(ce+2));O.setIndex(ne)}C===19&&_.gather(L,U,O),L==="North shore | Waterfront apartments"&&kd(O);let z=p[U],ie=0;if(C===22){px(O,b);let ne=Kt.mats[U],ce=ne.name.startsWith("zzz Light ");z=new nt({defines:{FIR:1},vertexShader:$c,fragmentShader:g,side:Ft,uniforms:{...z.uniforms,bulb:{value:ce?1:0},leaf:{value:ne.name.startsWith("zzz Fir ")?1:0}}})}L.startsWith("Front door |")&&(ie=1),L.startsWith("Vestibule |")&&(ie=2),(L==="Dining \xB7 west | Glazing"||L==="Upper \xB7 west | Glazing")&&U===5&&(ie=3),ie&&(z=new nt({vertexShader:$c,fragmentShader:g,side:z.side,transparent:z.transparent,depthWrite:z.depthWrite,uniforms:{...z.uniforms,door:{value:ie}}}));let Q=new rt(O,z);Q.name=L,Q.userData.group=C,ie===1&&(Q.frustumCulled=!1),Qt.add(Q),ei.push(Q),v+=F,E+=H}let T=_.finish(),P=zd(qe);Qt.add(P),ei.push(P);let I=Vd(qe);Qt.add(I),ei.push(I),T&&(Qt.add(T),ei.push(T));for(let C of Gd(qe))Qt.add(C),ei.push(C);for(let C of Zd(p))Qt.add(C),ei.push(C);let S=(C,L,U,F,H,O,X,z,ie,Q)=>{let ne=new An((L-C)*.3048,(O-H)*.3048,(F-U)*.3048);ne.translate(-(C+L)*.1524,(H+O)*.1524,-(U+F)*.1524);let ce=ne.getAttribute("position"),Be=ne.getAttribute("normal"),Te=new Float32Array(ce.count*3);for(let Z=0;Z<ce.count;Z++){ne.attributes.uv.setXY(Z,(ce.getX(Z)+ce.getZ(Z))*768,ce.getY(Z)*-486);let ee=new R().fromBufferAttribute(Be,Z);Te[3*Z]=Math.sqrt(ie*(.86+.18*ee.y)),Te[3*Z+1]=Math.sqrt(Q*Math.max(ee.dot(qe.sun.value),0)),Te[3*Z+2]=.17}ne.setAttribute("incident",new lt(Te,3)),ne.setAttribute("lightuv",new lt(new Float32Array(ce.count*2),2));let Ne=new rt(ne,p[X]);Ne.userData.group=z,Ne.name="Joinery",ei.push(Ne),Qt.add(Ne)};S(27.09,27.34,4.625,4.87,-.07,10.62,26,4,.31,.76);for(let C=0;C<18;C++){let L=13.76+C*.164;S(25.001,25.043,L,L+.157,3.025,3.175,39,8,.115,0)}for(let C=0;C<3;C++){let L=25.011+C*.17;S(L,L+.162,16.693,16.727,3.025,3.175,39,8,.115,0)}Bi=new rt(new zr(580,48,32),new nt({side:qt,depthWrite:!1,uniforms:qe,vertexShader:dx,fragmentShader:Oi+`
 void main(){
    vec3 dir=normalize(wp-cameraPosition);
    vec3 col=environment(dir,cameraPosition.y-lakeY);
    // Capture incident radiance at half scale in square-root space.
    if(secondary>2.5)col*=mix(.54,.91,interior)*(1.-.41*isNight);
    gl_FragColor=vec4(col*(1.+.043*interior),1.);
 }`})),Bi.renderOrder=-3,Bi.frustumCulled=!1,bl=new It(1080,720,{depthBuffer:!0,generateMipmaps:!0,minFilter:_n}),qe.reflections.value=bl.texture,Ml=new It(1050,710,{depthBuffer:!0}),io=new It(1080,720,{depthBuffer:!0,samples:Math.min(4,Mt.capabilities.maxSamples)}),nh=Ud(io),qe.buildings.value=nh.texture;let M=new Pi(o,512,512,$s);M.wrapS=M.wrapT=Qi,M.magFilter=Xt,M.minFilter=_n,M.generateMipmaps=!0,M.anisotropy=4,M.needsUpdate=!0,qe.ripples.value=M,so=new rt(new Rn(2,2),new nt({uniforms:qe,vertexShader:`
 uniform mat4 rayTransform;
 varying vec2 coords;varying vec3 wp;
 void main(){
   vec2 ndc=position.xy;
   coords=ndc*.5+.5;
   wp=(rayTransform*vec4(ndc,0.,1.)).xyz;
   gl_Position=vec4(ndc,0.,1.);
 }`,fragmentShader:Oi+jd,depthTest:!1,depthWrite:!1})),qe.rayTransform={value:new Ze},so.frustumCulled=!1,Qt.add(Bi)}var xx=[{plane:-11.431*.3048,sign:-1,disc:new En(new R(-11.431,5.35,-25.94).multiplyScalar(.3048),.42)},{plane:-15.469*.3048,sign:1,disc:new En(new R(-15.469,14.37,-26.79).multiplyScalar(.3048),.54)}],ef=new ss,vx=new Ze;function _x(){let{x:i,y:e}=Y.position;qe.bathPlane.value.set(0,0),qe.bathTex.value=null;let{plane:t,sign:n,disc:s}=xx[e>2.8?1:0];if((i-t)*n<.001||s.center.distanceToSquared(Y.position)>91||(ef.setFromProjectionMatrix(vx.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),!ef.intersectsSphere(s)))return;qe.bathPlane.value.set(t,n);let r=Y.getWorldDirection(new R);wt.position.copy(Y.position),wt.position.x=t*2-i,r.x*=-1,wt.up.set(0,1,0).applyQuaternion(Y.quaternion),wt.up.y*=-1,wt.up.z*=-1,wt.lookAt(r.add(wt.position)),wt.projectionMatrix.copy(Y.projectionMatrix),wt.updateMatrixWorld(),qe.bathVP.value.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),Bi.visible=!1,qe.secondary.value=2,Mt.setRenderTarget(Ml),Mt.render(Qt,wt),Mt.setRenderTarget(null),qe.bathTex.value=Ml.texture,qe.secondary.value=0}function yx(){if(!mt||vt!=="full"||["Tender","Tender bow","Union Harbor"].includes(xe))return;let i=Y.position.clone().sub(ft.target),e=Math.hypot(i.x,i.z);if(e<.05)return;let t=Re.smoothstep(-i.z/e,.27,.88),n=Re.smoothstep(i.x/e,.34,.95)*Re.smoothstep(-i.z/e,-.76,-.22),s=Math.max(t*.71,n*.535,xe==="Bird\u2019s-eye"?.69:0);if(s>0&&i.y/e<Math.tan(s)){let r=i.length(),o=r*Math.cos(s)/e;i.x*=o,i.z*=o,i.y=r*Math.sin(s),Y.position.copy(ft.target).add(i),Y.lookAt(ft.target)}}var wl=()=>xe==="Moorage"&&vt==="full"&&Ht==="3d";function Mx(){let i=J("homePin");if(!wl()){i.hidden=!0;return}let e=Pt(15,12.6,18.7).project(Y),t=(e.x+1)*innerWidth*.5,n=(1-e.y)*innerHeight*.5;i.hidden=Math.abs(e.z)>1||t<9||t>innerWidth-9||n<23||n>innerHeight-23,!i.hidden&&(i.classList.toggle("right",t<135),i.style.left=t+"px",i.style.top=n+"px")}function ih(){if(!Un||Ht!=="3d")return;yx();let{x:i,y:e,z:t}=Y.position;qe.blueHour.value=ni?1-Re.smoothstep(Math.hypot(i+8.12,t-.279,e-1.07),3.8,7.6):0;let n=!mt&&i<.03&&i>-8.36&&t<0&&t>-9.05&&!(i<-5.8&&t>-1.49)&&!(e>3.35&&t>-4.41&&i<-5.71);if(qe.interior.value=n?1:0,!mt&&e>3.35&&i<-5.88&&i>-8.25&&t>-5.1&&t<-3.6&&(qe.interior.value=Re.smoothstep(-t,3.94,4.94)),!mt&&i>-1.46&&t<-3.17&&t>-6.04&&e<2.65){let s=Re.smoothstep(t,-4.89,-4.015);qe.interior.value=Re.smoothstep(-i,.065,.672)*s}if(Y.updateMatrixWorld(),Mx(),yn?.locate(!mt&&vt==="full"&&(!Pe||on())&&!it,xe,on()),_x(),vt==="full"){let s=Y.getWorldDirection(new R);wt.position.copy(Y.position),wt.position.y=hx*2-Y.position.y,s.y*=-1,wt.up.set(0,1,0).applyQuaternion(Y.quaternion),wt.up.x*=-1,wt.up.z*=-1,wt.lookAt(s.add(wt.position)),wt.projectionMatrix.copy(Y.projectionMatrix),wt.updateMatrixWorld(),qe.mirrorVP.value.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),Bi.visible=!0,qe.secondary.value=1,Mt.setRenderTarget(bl),Mt.render(Qt,wt),Mt.setRenderTarget(null),Bi.visible=!1,qe.secondary.value=0,qe.rayTransform.value.extractRotation(Y.matrixWorld).multiply(Y.projectionMatrixInverse),Mt.setRenderTarget(io),Mt.setClearColor(0,0),Mt.render(Qt,Y),Mt.setRenderTarget(null),nh.render(Mt,Y),Mt.render(so,Y);return}Mt.render(Qt,Y)}function Dt(){Sl=!0,hf=performance.now()}function hh(){if(!Un)return;yn?.resize();let i=Math.max(innerWidth,1),e=Math.max(innerHeight,1),t=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(345e4/(i*e)));Mt.setPixelRatio(t),Mt.setSize(i,e,!1);let n=Math.min(1600,Math.ceil(i*t*.85));if(io.setSize(Math.floor(i*t),Math.floor(e*t)),Ml.setSize(Math.min(1050,n),Math.max(1,Math.round(Math.min(1050,n)*e/i))),bl.setSize(n,Math.max(1,Math.round(n*e/i))),Y.aspect=i/e,["Christmas tree","Deck tree"].includes(xe))Y.zoom=Math.min(.889,Math.max(.586,Y.aspect*1.07));else if(mt){if(Y.zoom=Math.min(1,Y.aspect/1.38),vt==="full"&&xe==="Bird\u2019s-eye")Y.zoom=Math.min(.78,Y.aspect/1.145);else if(vt==="full"&&xe==="Moorage"){let s=Y.aspect<.89;if(s!==th){let o=Y.position.clone().sub(ft.target);o.applyAxisAngle(new R(0,1,0),(s?1:-1)*.435),Y.position.copy(ft.target).add(o),th=s,ft.update()}let r=1-Math.max(0,(s?122:102)/e-.132);Y.zoom=(s?Math.min(.9,Y.aspect/.46):Math.min(.945,Y.aspect/.98))*Math.max(.68,r)}}else xe==="Dock connections"?Y.zoom=Math.min(1,Y.aspect/1.228):["Fairview dock","Dock approach"].includes(xe)?Y.zoom=Math.min(1,Y.aspect/.99):["Kitchen","Kitchen passage","Galley","Downstairs hall","Main bath","Office","Upstairs","Office bedroom","Living room overlook","iMac desk","Primary bedroom","Bedroom windows","Terrace","Boat at the window","Upper bath","Shower","Bedroom closet","Marina","Stair landing"].includes(xe)?Y.zoom=gf(xe):xe==="Family room"?Y.zoom=Math.min(1,Y.aspect/1.363):on()?Y.zoom=fh():_i()?Y.zoom=Math.min(innerHeight<540?.85:.954,Y.aspect/.84):xe==="Buddha"&&(Y.zoom=Math.min(.91,Y.aspect/1.17));if(["Terrace","Deck to downtown","Lake windows","Marina","Picture window","Boat at the window","Window sofa"].includes(xe)){let s=Re.degToRad(xe==="Boat at the window"?47:42);Y.zoom=Math.max(Y.zoom,Y.aspect*Math.tan(Re.degToRad(Y.fov*.5))/Math.tan(s))}Y.updateProjectionMatrix(),Dt()}function uh(){qe.isNight.value=ni?1:0,qe.horizon.value=ni?Vi.night:Vi.day,J("time").textContent=ni?"Daylight":"Night",J("time").setAttribute("aria-pressed",String(ni)),Dt()}function pf(i){vt=i,yn?.placement(vt==="full");let e=vt==="main"?[3,4,5,6,10]:vt==="upper"?[1,2,4,5,7,8,9]:[];for(let t of ei){let n=t.userData.group;t.visible=n>=13?vt==="full":!e.includes(n)&&!(vt==="upper"&&(n===6&&!t.name.startsWith("Terrace")||n===3&&t.name.startsWith("Stairs")))}qe.cut.value=vt==="full"?0:1,Bi.visible=!1,Qt.background=vt==="full"?null:new je(14411494),document.querySelectorAll("[data-floor]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.floor===vt)))}function tf(i){if(i==="full")return Vt(xe);pf(i);let e=vt==="main"?1.4:3.72;ft.minDistance=6.4,ft.maxDistance=38,ft.maxPolarAngle=Math.PI*.505,ft.target.set(-4.2,e,-4.4),Y.position.set(1,e+(vt==="upper"?15:19),1.4),Y.fov=45,Y.zoom=1,ft.update(),hh(),Zt()}function Vt(i){if(Hn=yi=null,kt.style.cursor="",yn?.restore(),Vn(),it=null,Wn=!1,Gn.value=0,xe=i,xi.value=i,vi=!1,Gt.clear(),un=null,Ln=!1,mt=cf.includes(i),Un){pf("full"),ni=i==="Christmas tree"||i.endsWith("at night")||lh===!0,uh();let[e,t,n]=Kt.cams[i];if(Y.position.fromArray(e),ms=i==="Stair landing"||i==="Landing bookcase"?ph(-e[0]/.3048,-e[2]/.3048):e[1]>3?9.1:0,Y.quaternion.fromArray(t),Y.fov=n*180/Math.PI,Y.zoom=1,Y.near=mt?.365:.025,ft.enabled=mt&&Ht==="3d",mt){if(th=!1,ft.maxDistance=["Moorage","Union Harbor"].includes(i)?215:38,ft.maxPolarAngle=["Moorage","Union Harbor"].includes(i)?Math.PI*.39:Math.PI*.505,ft.minDistance=i==="Union Harbor"?34:i==="Moorage"?23:["Tender","Tender bow"].includes(i)?1.82:i==="Bird\u2019s-eye"?15:6.4,ft.target.copy(cx),["Union Harbor","Tender","Tender bow","Moorage","Bird\u2019s-eye","Waterline","Lakefront","West elevation","North elevation"].includes(i)){let s=new R(0,0,-1).applyQuaternion(Y.quaternion),o=({"Union Harbor":3.4,Tender:.79,"Tender bow":-.58,Moorage:5.84,"Bird\u2019s-eye":4.4,Waterline:6.33,Lakefront:7.1,"West elevation":7.54,"North elevation":7.26}[i]*.3048-Y.position.y)/s.y;ft.target.copy(Y.position).addScaledVector(s,o)}i==="Lake Union at night"&&ft.target.set(-5.02,2.36,-4.02),ft.update()}hh(),["Deck to downtown","Downtown at night"].includes(i)&&Td(Y)}Zt()}function _l(i){J("tools").classList.toggle("expanded",i),J("more").textContent=i?"Less":"More",J("more").setAttribute("aria-expanded",String(i)),Dt()}function Zt(){_l(!1);let i=Ht==="gallery";J("zoomOut").hidden=!Hn||i;let e=wl(),t=on(),n=J("dockActions");document.body.classList.toggle("moorage",e),J("homePin").hidden=!e,J("dockWelcome").hidden=!(t||e),J("pierWalk").hidden=!e,t||e?(n.prepend(J("walk"),J("exterior")),J("dockTitle").textContent=e?"Eastlake \xB7 Fairview Ave E":"Dox #16",J("dockHint").textContent=e?"16 homes on the dock \xB7 Drag to orbit":"Drag to pan \xB7 Tap the door to enter"):n.contains(J("walk"))&&J("time").before(J("walk"),J("exterior")),i&&(J("pickup").hidden=!0),J("tree").hidden=i||xe==="Christmas tree",J("portrait").hidden=xe!=="Christmas tree"&&xe!=="Deck tree",J("portrait").textContent=vi?"Wide view":"Tree portrait",document.body.classList.toggle("verticalPhoto",i&&(vi||Ln&&["Deck tree","Christmas tree"].includes(xe))),J("tour").hidden=ki,J("hall").hidden=ki||i||!["Kitchen passage","Kitchen","Family room","Downstairs hall","Main bath","Office"].includes(xe),J("upstairs").hidden=xe==="Upstairs"||i,J("kitchen").hidden=xe==="Kitchen"||i;let s=i&&Ln&&en[xe]===en.Kitchen;document.body.classList.toggle("wide",s),s||(document.body.classList.remove("enlarged"),J("photoWrap").scrollLeft=0),J("mode").setAttribute("aria-pressed",String(i)),document.body.classList.toggle("photos",i),J("floors").hidden=!mt||i,J("family").hidden=xe==="Family room"||i,J("study").hidden=!en[xe],J("study").textContent=Ln?"Blender render":"Original photo",J("front").hidden=i||_i(),J("door").hidden=i||!_i()||!!it,J("door").disabled=!!it,J("door").textContent=Wn?"Close door":"Open door",J("door").setAttribute("aria-pressed",String(Wn));let r=uf.includes(xe),o=ch.includes(xe);J("walk").hidden=i||!r&&!o&&!mt&&!_i()&&xe!=="Buddha"&&!["Dock approach","Fairview dock"].includes(xe),J("walk").textContent=r?"Walk onto deck":o?"Walk into kitchen":it?"Stop walking":"Walk Inside",J("exterior").hidden=mt||i,J("exterior").textContent="Moorage",J("mode").hidden=ki,J("mode").textContent=i?"Explore in 3D":"Rendered views",J("time").hidden=i,J("reset").hidden=i,J("pad").hidden=i||mt,J("hint").textContent=it?"Drag to look around and take over":_i()&&!i?"Click the door to open or close \xB7 WASD to walk \xB7 Hold Shift to pan":i?Ln?s?"Tap the panorama to enlarge":xe==="Family room"?"Family photograph":"Reference photograph":"Blender render":vt!=="full"?"Double-click a room to enter":mt?"Drag to orbit \xB7 Scroll to zoom":"Drag to look \xB7 WASD or arrows to walk \xB7 Hold Shift to pan",!i&&Hn?J("hint").textContent="Drag to pan \xB7 Click again or press Esc to zoom out":!i&&xe==="Gas Works Park"?J("hint").textContent="Click Gas Works Park to zoom in \xB7 Drag to look":!i&&["Deck to downtown","Downtown at night","Space Needle"].includes(xe)&&(J("hint").textContent="Click the Space Needle to zoom in \xB7 Drag to look"),i&&(J("photo").src=Ln?en[xe]:vi?en["Tree portrait"]:oh[xe],J("photo").alt=(Ln?"Original photograph of ":ah()?"View from the deck of ":"Blender render of ")+xe)}function jc(i){Vt(lr[(lr.indexOf(xe)+i+lr.length)%lr.length])}var gl={w:"up",a:"left",s:"down",d:"right",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right"};function bx(i){if(!Un||Ht!=="3d"||!mt||vt==="full")return;let e=new he(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),t=new Ui;t.setFromCamera(e,Y);let n=vt==="upper",s=new sn(new R(0,1,0),n?-2.774:0),r=t.ray.intersectPlane(s,new R);if(!r)return;let o=-r.x/.3048,a=-r.z/.3048,c=n?["Upper bath","Shower","Bedroom closet","Upstairs","Primary bedroom","Office bedroom","Living room overlook","iMac desk","Bedroom windows","Terrace"]:["Front door","Entry hall","Family room","Piano","Window sofa","Lake windows","Living room","Dining room","Kitchen","Kitchen passage","Galley","Picture window","Boat at the window","Marina","Union Harbor","Christmas tree","Deck tree","Downstairs hall","Main bath","Office","Deck to downtown"],l=null,h=1/0;for(let d of c){let[f]=Kt.cams[d],m=Math.hypot(f[0]-r.x,f[2]-r.z);m<h&&(h=m,l=d)}if(h>3.25)return;let u=_f(o,a,n);Vt(l),u&&(Y.position.x=r.x,Y.position.z=r.z),Dt()}function nf(){it||_i()&&J("door").disabled||(Wn=!Wn,Zt(),Dt())}var Pt=(i,e,t)=>new R(-i*.3048,t*.3048,-e*.3048),mf=()=>[244,232,220,208,196,184,172,160,148,136,124,112,99,88,77,65,54,43,35,29].map(i=>Pt(-5.15,i,5.12));function Sx(){if(Mn.matches)return ti(!1,!0);Vt("Fairview dock");let[,i,e,t,n,s,r]=dh()[0].keys[0],o=new ui([Y.position.clone(),...mf(),Pt(-4.68,27.7,4.99),Pt(-3.89,26.48,4.77),Pt(i,e,t)]),a=new bt().setFromEuler(new Rt(Re.degToRad(s),Re.degToRad(n),0,"YXZ"));it={start:performance.now(),path:o,arrival:{initial:Y.quaternion.clone(),look:a,fov:r,startFov:Y.fov}},Zt(),Dt()}function wx(i){if(i>=44e3||Mn.matches)return ti(!1,!0);let{path:e,arrival:t}=it,n=44e3-i,s=n>2e3?i/43e3:1-n*n/(4e3*43e3),r=Re.smoothstep(i,39600,44e3);Y.position.copy(e.getPointAt(s)),Y.quaternion.slerpQuaternions(t.initial,t.look,r),Y.zoom=Re.lerp(Math.min(1,Y.aspect/.99),fh(),r),Y.fov=Re.lerp(t.startFov,t.fov,r),Y.updateProjectionMatrix(),Dt()}function Tx(){if(it){it=null,Zt();return}let i=Gn.value,e=xe==="Fairview dock",t=e||xe==="Dock approach"||xe==="Moorage"||xe==="Bird\u2019s-eye";Vt(e?"Fairview dock":t?"Dock approach":"Front door"),Gn.value=i;let n=Y.position.clone(),s=t?[Pt(-5.04,22.3,4.96),Pt(-4.94,19.14,4.87),Pt(-4.37,17.43,4.78),Pt(-2.8,16.776,4.69),Pt(-.04,16.785,4.62),Pt(1.85,16.87,4.55)]:[];e&&s.unshift(...mf(),Pt(-5.15,26.25,5.12));let r=new ui([n,...s,Pt(2.965,16.605,4.45),Pt(3.16,14.884,4.66),Pt(3.23,13.3,4.72),Pt(3.655,12.57,4.74),Pt(4.45,12.33,4.75),Pt(5.9,12.32,4.75),Pt(7.33,12.11,4.76),Pt(8.48,11.21,4.76)]);it={start:performance.now(),path:r,fov:Y.fov,initialZoom:Y.zoom,dock:t,fromShore:e,offset:e?(252.89-26.25)*.3048/r.getLength():0},Wn=!t||i>.5,Zt(),Dt()}function Ex(i){let{dock:e,fromShore:t,offset:n}=it,s=Math.max(0,i-it.start-260);if(it.arrival)return wx(s);let r=t?44e3:0,o=Mn.matches?1:Re.clamp((s-r)/(e?11400:5600),0,1),a=t?o+o*o-o*o*o:o*o*(3-2*o),c=Mn.matches?1:t?Re.smoothstep(s,0,r):0;Y.position.copy(it.path.getPointAt(n*(t?Mn.matches?1:Math.min(1,s/r):0)+(1-n)*a));let l=(u,d)=>Re.smoothstep(a,u,d),h=e?2.826+(t?.315*(1-Re.smoothstep(s,r-3900,r+400)):0)-1.258*l(.135,.371)+1.515*l(.47,.659)-1.506*l(.684,.811)+1.354*l(.845,1):3.042-1.471*l(.318,.637)+1.36*l(.683,1);e&&a>.495&&(Wn=!0),Y.rotation.set(-.09+.062*Re.smoothstep(a,.05,.68),h,0,"YXZ"),Y.zoom=Re.lerp(it.initialZoom,1,e?l(.38,.97):l(.05,.96)),Y.fov=e?it.fov+(t?17.8*c:0)+24*l(.08,.55)-14.5*l(.775,1):Re.lerp(it.fov,69,l(.13,.88)),Y.updateProjectionMatrix(),o>=1&&(it=null,Wn=!1,xe="Living room",xi.value=xe,Y.zoom=1,Y.updateProjectionMatrix(),Zt()),Dt()}function dh(i="Primary bedroom"){let e=(r,o)=>{let[a,c,l]=Kt.cams[r],h=new Rt().setFromQuaternion(new bt().fromArray(c),"YXZ");return[o,-a[0]/.3048,-a[2]/.3048,a[1]/.3048,h.y*180/Math.PI,h.x*180/Math.PI,l*180/Math.PI]},t=[];function n(r,o,a,c=[],l=!1){let h=e(r,a),u=[...c,h];for(let d=1;d<u.length;d++){let f=u[d][4]-u[d-1][4];u[d][4]-=360*Math.round(f/360)}t.push({name:r,cut:l,keys:u,duration:a,total:a+o})}let s=[0,-3.36,24.96,4.6,152.35,-9.1,50];return t.push({name:"Front door",dock:!0,keys:[s],duration:0,total:0}),n("Living room",1.85,12.84,[[...s],[1.2,-3.48,24.78,4.66,148,-8,52],[2.95,-4.46,21.18,4.7,142,-9,62],[4.38,-4.13,17.68,4.66,116,-11,70],[5.92,-1.073,16.85,4.57,113,-13,73],[7.28,1.93,16.89,4.45,149,-11,80],[8.1,3.036,16.47,4.48,177,-5,80],[9.5,3.22,13.16,4.72,147,-5,76],[10.46,4.49,12.32,4.8,95,-4,73],[11.5,6.802,12.08,4.8,127,-4,71]]),t.at(-1).entry=!0,n("Family room",3.3,0,[],!0),n("Kitchen",4.45,3.65,[e("Family room",0)]),n("Kitchen passage",1.45,2.74,[e("Kitchen",0),[1.32,18.96,8.38,4.83,-9,-7,66]]),n("Galley",3.95,8.08,[e("Kitchen passage",0),[1.84,16.94,14.56,4.79,1,-9,66],[3.06,16.94,17.72,4.77,19,-9,68],[4.35,17.078,19.73,4.78,68,-7,68],[5.63,18.573,19.98,4.754,92,-7,68],[6.87,19.65,20.392,4.71,123,-9,67]]),n("Boat at the window",4.45,3.25,[[0,25.048,10.945,4.666,82,-4,62],[1.7,25.135,10.339,4.998,90,-9,63]],!0),n("Christmas tree",5.66,3.47,[[0,21.026,6.114,4.27,142.9,-8.9,48],[1.276,21.226,5.197,3.96,139.3,-7.7,49]],!0),n("Downstairs hall",2.7,5.95,[e("Kitchen passage",0),[1.82,16.94,14.66,4.78,0,-7,67],[3.54,16.982,19.11,4.77,-7,-8,68],[4.81,17.4,21.2,4.77,-33,-9,70]],!0),n("Main bath",3.48,3.22,[e("Downstairs hall",0),[1.47,15.76,22.74,4.76,-23,-8,70],[2.36,15.54,23.83,4.83,-19,-9,68]]),n("Office",3.45,8.12,[e("Main bath",0),[1.72,15.125,22.747,4.78,-54,-8,68],[2.79,13.837,22.687,4.747,-88,-8,68],[4.24,10.826,22.647,4.74,-86,-12,65],[5.24,8.96,22.945,4.67,-85,-16,62],[6.09,8.207,24.201,4.64,-98,-21,63],[7.03,8.787,25.928,4.59,-113,-20,62]]),n("Stair landing",1.1,9.15,[[0,16.724,15.864,4.774,-83,15,68],[1.44,15.22,16.302,4.77,-88,14,68],e("Landing bookcase",2.88),e("Landing bookcase",4.44),[5.33,12.405,16.479,8.111,-80,-16,68],[6.2,11.39,16.458,9.21,-51,-14,68],[7.24,10.416,17.323,9.25,0,2,68],[8.21,10.214,18.852,9.21,57,11,66]],!0),n("Upstairs",3.6,6.96,[e("Stair landing",0),[1.04,11.4,19.547,9.27,88,25,68],[2.8,13.777,19.596,12.09,87,17,68],[3.86,15.22,19.627,13.752,83,4,67],[5.41,16.928,20.31,13.793,92,-5,64]]),n("Office bedroom",3.5,3.85,[[0,12.91,22.81,13.836,-90,-7,67],[1.72,9.493,22.78,13.82,-92,-7,67],[2.87,7.464,22.912,13.55,-127,-8,65]],!0),n("Living room overlook",3.52,3.56,[e("Office bedroom",0),[1.88,6.28,20.421,13.779,-177,-13,60]]),n("iMac desk",3.55,2.88,[[0,6.65,19.317,13.87,-26,-9,64],[1.38,5.81,20.365,13.63,-22,-11,62]],!0),n("Upper bath",3.5,3.33,[[0,11.83,22.858,13.856,5,-16,67],[1.92,11.59,24.594,13.841,33,-15,67]],!0),n("Primary bedroom",4,3.29,[[0,11.88,22.75,13.864,84,-9,65],[1.58,13.97,22.72,13.866,93,-6,65]],!0),n("Terrace",4.6,8.76,[e(i,0),[1.67,17.563,20.789,13.798,125,-8,65],[3.22,18.121,17.293,13.712,130,-8,65],[4.91,20.865,16.46,13.79,158,-7,64],[6.22,21.324,14.361,13.8,171,-9,63],[7.36,21.948,12.487,13.875,170,-11,62]]),t}function gf(i){let e=Math.min(1,Math.max(.57,Y.aspect/1.39));return i==="Boat at the window"||i==="Marina"?Math.min(e,Math.max(.36,Y.aspect*.766)):i==="Office"?Math.min(e,Math.max(.4,Y.aspect*1.04)):e}function Ax(i,e){let t=i.keys;if(e>=i.duration)return t[t.length-1];let n=Math.max(0,t.findIndex(l=>l[0]>e)-1),s=t[n],r=t[n+1],o=r[0]-s[0],a=Re.clamp((e-s[0])/o,0,1);function c(l,h){if(l<=0||l>=t.length-1)return 0;let[u,d,f]=[t[l-1],t[l],t[l+1]],m=(d[h]-u[h])/(d[0]-u[0]),x=(f[h]-d[h])/(f[0]-d[0]);return m*x>0?2*m*x/(m+x):0}return s.map((l,h)=>h===0?e:l+(r[h]-l)*a*a*(3-2*a)+o*a*(1-a)*((1-a)*c(n,h)-a*c(n+1,h)))}var Pe=null,on=()=>!!Pe?.chapters[Pe.index]?.dock,fh=()=>Math.min(1,Math.max(.58,Y.aspect/.65),innerHeight<480?.85:1);function xl(){if(!on()||yn?.held)return;let[i,e]=Pe.chapters[1].keys,t=new Rt().setFromQuaternion(Y.quaternion,"YXZ"),n=Re.radToDeg(t.y);i[4]=n-360*Math.round((n-e[4])/360),i[5]=Re.radToDeg(t.x),i[6]=Y.getEffectiveFOV(),Gt.clear(),un=Yt=null,kt.style.cursor="",Pe.walkOnly&&(Pe.shortcut=!0,Pe.chapters[1].total=Pe.chapters[1].duration),zi(1,!1)}function Vn(){Pe&&(Pe=null,kt.style.cursor="",J("veil").style.opacity=0,J("guide").hidden=!0,J("dockWelcome").hidden=!0,document.body.classList.remove("touring","atDock"),Zt(),Dt())}function sf(){Pe&&(Pe.paused=!Pe.paused,Pe.paused&&(J("veil").style.opacity=0),J("pause").textContent=Pe.paused?"Resume":"Pause")}function Cx(){if(!Un)return;let i=ch.includes(xe),e=i?"Galley":"Terrace";if(Mn.matches)return Vt(e);let t=dh(i?"Primary bedroom":xe),n=i?t.filter(s=>s.name==="Galley"||xe==="Kitchen"&&s.name==="Kitchen passage"):[t.at(-1)];Gt.clear(),un=null,it=null,vi=!1,Ln=!1,Pe={index:0,chapters:n.map(s=>({...s,total:s.duration})),time:0,paused:!1,shortcut:!0},zi(0,!1)}function ti(i=!1,e=!1){if(!Un)return;Ht="3d",Vt(i?"Kitchen passage":"Front door");let t=dh();Pe={index:0,chapters:i?t.filter(s=>["Downstairs hall","Main bath","Office"].includes(s.name)):e?t.slice(0,2):t,time:0,paused:!1,walkOnly:e},document.body.classList.add("touring"),J("pause").textContent="Pause",zi(0,!1)}function zi(i,e){if(i>=Pe.chapters.length){Vn();return}Pe.index=Math.max(i,0);let t=Pe.chapters[Pe.index];xe=t.name,xi.value=xe,J("dockWelcome").hidden=!t.dock,J("guide").hidden=!!(t.dock||Pe.shortcut),document.body.classList.toggle("atDock",!!t.dock),t.dock&&(Pe.paused=!1,J("pause").textContent="Pause",Gn.value=0,Wn=!1,Gt.clear(),un=Yt=null),ni=t.name==="Christmas tree"||lh===!0,uh(),Pe.time=e||Mn.matches?t.duration:0,J("stopName").textContent=df(t.name),J("stopCount").textContent=Pe.index+1+" / "+Pe.chapters.length,J("backStop").disabled=Pe.index===0,J("nextStop").textContent=Pe.index===Pe.chapters.length-1?"Finish":"Next",Zt(),xf(0)}function xf(i){let e=Pe.chapters[Pe.index];if(e.dock&&i>0)return;if(Pe.time+=i,!e.dock&&Pe.time>=e.total){if(Pe.shortcut&&Pe.index===Pe.chapters.length-1){Vn(),Vt(e.name);return}return zi(Pe.index+1,!1)}let[,t,n,s,r,o,a]=Ax(e,Pe.time),c=ph(t,n);ms=c!==null&&Math.abs(s-4.7-c)<.8?c:s>11?9.1:0,Y.position.copy(Pt(t,n,s)),Y.rotation.set(o*Math.PI/180,r*Math.PI/180,0,"YXZ");let l=gf(e.name);Y.zoom=e.dock?fh():e.entry?Re.lerp(1,l,Re.smoothstep(Pe.time,0,3)):e.name==="Christmas tree"?Math.min(.95,Math.max(.586,Y.aspect*1.04)):l,Y.fov=a,Y.updateProjectionMatrix();let h=e.cut?1-Re.smoothstep(Pe.time,0,.43):0,u=Pe.chapters[Pe.index+1]?.cut?Re.smoothstep(Pe.time,e.total-.37,e.total):0;J("veil").style.opacity=Mn.matches||Pe.paused?0:Math.max(h,u),J("duration").style.transform="scaleX("+(Pe.index+(e.dock?0:Pe.time/e.total))/Pe.chapters.length+")",Dt()}function vf(){location.hash==="#hall-walk"&&Un?ti(!0):(!location.hash||location.hash==="#home-tour")&&Un?ti(!1,!0):Vt(ff())}function Rx(i){let e=-Y.position.x/.3048,t=-Y.position.z/.3048,n=!mt&&Y.position.y<2.52&&e>1.45&&e<4.89&&t>11.35&&t<17.48;if(_i()){let a=!!it||n;if(J("door").disabled!==a&&(J("door").disabled=a),!it){let c=n?"Door open":Wn?"Close door":"Open door";J("door").textContent!==c&&(J("door").textContent=c)}}let s=Pe?.chapters[Pe.index]?.entry&&Pe.time<10.5,r=Wn||n||s?1.58825:0;if(Math.abs(r-Gn.value)<1e-5)return;let o=i*2.77;Gn.value=Mn.matches?r:Gn.value+Re.clamp(r-Gn.value,-o,o),Dt()}function Qc(i){let e=new Ui;e.setFromCamera(new he(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Y);let t=Pt(1.869,14.441,0);e.ray.origin.sub(t).applyAxisAngle(Y.up,-Gn.value).add(t),e.ray.direction.applyAxisAngle(Y.up,-Gn.value);let n=e.ray.intersectPlane(new sn(new R(0,0,1),4.4313348),new R);return n&&n.x>-1.396&&n.x<-.573&&n.y>.018&&n.y<2.13}function rf(i){return Un&&Ht==="3d"&&vt==="full"&&!on()&&Ad(i,Y,Mt,io)}function vl(i){if(Gt.clear(),kt.style.cursor="",Hn){let{name:e,rotation:t,fov:n,zoom:s}=Hn;xe=e,mt=cf.includes(xe),Y.quaternion.copy(t),Y.fov=n,Y.zoom=s,Y.updateProjectionMatrix(),Hn=yi=null}else Hn={name:xe,rotation:Y.quaternion.clone(),fov:Y.fov,zoom:Y.zoom},xe=i,mt=!1,yi=Rd(Y,i),Mn.matches&&sh();xi.value=xe,ft.enabled=mt,Zt(),Dt()}function sh(){yi&&(yi(1/0),yi=null,Dt())}function Px(){J("zoomOut").onclick=()=>vl(),J("more").onclick=()=>_l(!J("tools").classList.contains("expanded")),kt.addEventListener("pointerdown",()=>{J("tools").classList.contains("expanded")&&_l(!1)}),J("tree").onclick=()=>Vt("Christmas tree"),J("tour").onclick=()=>{ti(),xl()},J("homePin").onclick=()=>ti(!1,!0),J("pierWalk").onclick=Sx,J("hall").onclick=()=>ti(!0),J("upstairs").onclick=()=>Vt("Upstairs"),J("kitchen").onclick=()=>Vt("Kitchen"),J("pause").onclick=sf,J("backStop").onclick=()=>zi(Pe.index-1,!0),J("nextStop").onclick=()=>zi(Pe.index+1,!0),J("exitTour").onclick=Vn,J("photo").onclick=()=>{if(!document.body.classList.contains("wide"))return;let i=document.body.classList.toggle("enlarged");J("photoWrap").scrollLeft=i?J("photo").width*(xe==="Kitchen passage"?.64:xe==="Kitchen"?.515:.191)-innerWidth/2:0,J("hint").textContent=i?"Scroll sideways \xB7 Tap to fit":"Tap the panorama to enlarge"};for(let i of lr)xi.add(new Option(df(i),i));xi.onchange=()=>{Vt(xi.value),xi.blur()},J("next").onclick=()=>jc(1),J("prior").onclick=()=>jc(-1),J("exterior").onclick=()=>Vt("Moorage"),J("front").onclick=()=>ti(!1,!0),J("door").onclick=nf,J("walk").onclick=()=>{if(wl()&&ti(!1,!0),on())return xl();if(uf.includes(xe)||ch.includes(xe))return Cx();if(_i()||xe==="Buddha"||["Fairview dock","Dock approach"].includes(xe)||mt&&vt==="full")return Tx();Vt(vt==="upper"?"Primary bedroom":"Lake windows")},window.addEventListener("hashchange",()=>{Ht==="gallery"&&!ki&&J("mode").click(),vf()}),J("reset").onclick=()=>vt!=="full"?tf(vt):Vt(xe),J("mode").onclick=()=>{Hn&&vl(),Vn(),vi=!1,Ht=Ht==="3d"?"gallery":"3d",Ln=!1,ft&&(ft.enabled=mt&&Ht==="3d"),it=null,Gt.clear(),Zt(),Dt()},J("family").onclick=()=>Vt("Family room"),J("portrait").onclick=()=>{Ht==="3d"&&J("mode").click(),Ln=!1,vi=!vi,Zt()},J("study").onclick=()=>{vi=!1,Ht==="3d"&&J("mode").click(),Ln=!Ln,Zt()},J("time").onclick=()=>{ni=!ni,lh=ni,uh()},document.querySelectorAll("[data-floor]").forEach(i=>i.onclick=()=>tf(i.dataset.floor)),document.querySelectorAll("[data-move]").forEach(i=>{i.onpointerdown=e=>{Vn(),it&&(it=null,Zt()),i.setPointerCapture(e.pointerId),Gt.add(i.dataset.move)},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>Gt.delete(i.dataset.move)}),kt.ondblclick=bx,kt.onpointerdown=i=>{if(!i.isPrimary||i.button!==0){Yt=null;return}sh(),Yt=[i.clientX,i.clientY],!mt&&(on()||Vn(),it&&(it=null,Zt()),un=Yt,kt.setPointerCapture(i.pointerId))},kt.onpointermove=i=>{if(i.isPrimary){if(!un&&!Yt){kt.style.cursor=yn?.hit(i)||on()&&Qc(i)?"pointer":!i.buttons&&rf(i)?Hn?"zoom-out":"zoom-in":"";return}if(Yt){let e=i.pointerType==="touch"?10:5;if(Math.hypot(Yt[0]-i.clientX,Yt[1]-i.clientY)<e)return;Yt=null,kt.style.cursor=""}!un||mt||(yf((un[0]-i.clientX)*.0035,(un[1]-i.clientY)*.0035),un=[i.clientX,i.clientY])}},kt.onpointerup=i=>{if(i.isPrimary){if(Yt&&Math.hypot(Yt[0]-i.clientX,Yt[1]-i.clientY)<(i.pointerType==="touch"?10:5)){let e=rf(i);yn?.hit(i)?yn.open():on()?Qc(i)&&xl():e?vl(e):(_i()||xe==="Dock approach"||xe==="Entry hall"||xe==="Buddha")&&Qc(i)&&nf()}un=Yt=null}},kt.onpointercancel=kt.onlostpointercapture=i=>{i.isPrimary&&(Yt=un=null)},kt.addEventListener("wheel",i=>{on()||Vn(),!mt&&(sh(),Y.zoom=Re.clamp(Y.zoom*Math.exp(-i.deltaY*.001),on()?.52:.72,3),Y.updateProjectionMatrix(),Dt())},{passive:!0}),window.addEventListener("resize",hh),window.addEventListener("blur",()=>{Gt.clear(),yl=!1,un=Yt=null}),window.addEventListener("keydown",i=>{if(yl=i.shiftKey,yn?.held||i.target===xi||i.metaKey||i.ctrlKey||i.altKey)return;if(i.key==="Escape"&&J("tools").classList.contains("expanded")){_l(!1),J("more").focus();return}if(i.key==="Escape"&&Hn)return vl();if(Pe){if(i.key==="Escape"){Vn();return}if(on()){if(i.key==="PageDown"||["Enter"," "].includes(i.key)&&i.target.tagName!=="BUTTON"){i.preventDefault(),i.repeat||xl();return}if(i.key==="PageUp"){i.preventDefault(),zi(0,!1);return}let t=gl[i.key.toLowerCase()];if(t&&(i.shiftKey||i.key.startsWith("Arrow"))){i.preventDefault(),Gt.add(t);return}}if(i.key===" "&&i.target.tagName!=="BUTTON"){i.preventDefault(),sf();return}if(i.key==="PageDown"||i.key==="PageUp"){zi(Pe.index+(i.key==="PageDown"?1:-1),!0);return}gl[i.key.toLowerCase()]&&Vn()}if(i.key==="Escape"){if(wl())return ti(!1,!0);Ht==="gallery"&&!ki?J("mode").click():Vt("Family room")}(i.key==="PageDown"||i.key==="PageUp")&&jc(i.key==="PageDown"?1:-1);let e=gl[i.key.toLowerCase()];!mt&&Ht==="3d"&&e&&(it&&(it=null,Zt()),i.preventDefault(),Gt.add(e))}),window.addEventListener("keyup",i=>{yl=i.shiftKey,Gt.delete(gl[i.key.toLowerCase()])})}var Ix=[[.54,18.52,.66,9.82],[5.86,18.45,9.78,14.11],[2.45,4.72,10.91,14.1],[3.16,6.23,11.08,13.67],[2.41,4.09,13.85,15.49],[18.28,19.45,5.86,12.24],[19.2,26.79,5.58,12.36],[19.18,20.2,12.06,12.65],[20.01,22.31,4.31,5.96],[5.99,7.99,13.78,20.64],[1.87,10.28,20.36,28.86],[15.63,17.92,13.77,17.55],[15.99,17.92,17.36,23.44],[16.01,22.13,18.99,20.94],[19.27,22.13,17.38,23.8],[20.47,22.36,23.15,26.16],[9.45,17.92,21.926,23.44],[14.405,16.002,23.21,24.966],[13.639,15.914,24.54,28.7],[-.66,29.03,-3.21,-.52],[-.66,-.42,-1.1,30.5],[-.53,.56,10.82,15.56],[-.6,4.28,15.22,19.3],[-.6,.61,16.74,30.5],[-.66,29.03,30.25,30.52],[28.04,29.11,-1.91,30.49],[26.49,28.37,13.74,30.37],[19.49,28.8,-.86,4.52],[-.6,.38,11.46,13.4]],Dx=[[15.73,26.87,15.34,26.36],[15.1,16.1,18.53,20.85],[9.24,16.63,21.87,23.68],[7.76,10.02,21.96,23.55],[.57,8.11,15.22,23.68],[.63,5.26,23.34,29.15],[11.2,12.6,23.43,25.11],[6.9,15.15,24.87,28.9],[10.19,11.94,24.57,25.08],[20.32,22.39,13.41,15.97],[19.76,26.78,5.62,13.88]],Lx=[[5.775,13.99,.5,3.923],[13.83,17.78,1.25,8.56],[5.43,10.65,4.19,6.26],[.25,3.47,.41,6.42],[1.325,5.114,6.21,9.54],[17.86,18.62,12.58,14.18],[9.76,13.46,11.4,12.98],[8.87,14.31,12.01,14.39],[13.68,15.47,12.9,14.23],[20.1,21.92,11.62,13.36],[24.23,26.05,11.62,13.36],[23.119,24.813,5.827,7.58],[22.615,24.31,10.013,11.88],[24.81,26.28,7.815,9.534],[1.3,5.18,19.99,27.04],[12.12,13.6,24.47,29.4],[15.886,16.78,24.35,26.84],[26.05,29.43,16.01,28.16],[7.12,12.52,-1.65,-.17]],Ux=[[.225,8.5,14.825,18.03],[.22,5.83,26.86,29.6],[2.146,4.91,24.58,27.31],[15.939,18.813,14.842,16.771],[19.37,27.4,17.69,25.43],[24.93,27.03,16.84,17.92],[24.93,27.03,25.17,26.279],[13.52,16.06,25.03,28.52],[6.21,9.01,24.39,29.43],[9.297,11.05,27.047,29.46]],of=(i,e,t)=>e>=i[0]&&e<=i[1]&&t>=i[2]&&t<=i[3],_f=(i,e,t)=>!t&&i>=-7.43&&i<=-2.98&&e>=-1.51&&e<=282.9?e>253.52?i>=-7.38&&i<=-3.09:!(i>=-3.7&&[4.36,8.9,10.16,18.21,23.01,27.35,29.54,76,111.47,159,203,245].some(n=>Math.abs(e-n)<.86)||i<=-6.72&&[12.28,13.7,17.23,22.1,31.09,54,96.5,139,183,222].some(n=>Math.abs(e-n)<.84)):!t&&i>=-3.72&&i<.45&&e>=15.64&&e<18.04?!0:!(!(t?Dx:Ix).some(n=>of(n,i,e))||(t?Ux:Lx).some(n=>of(n,i,e))||!t&&Math.hypot(i-1.318,e-15.37)<.72||!t&&Math.hypot(i-26.645,e+.916)<1.79||!t&&Math.hypot(i-23.43,e-8.757)<1.99),ph=(i,e)=>i<9.18||i>15.88||e<15.21||e>20.83||i<9.82&&e<18.29||i>11.16&&Math.abs(e-18.04)<.29?null:4.55+(e<18?-4.55:4.55)*Re.clamp((i-11.4)/3.82,0,1),ms=0,yl=!1;function yf(i,e){if(ah()){let n=.174*(Y.fov/8.5)/Y.zoom;i*=n,e*=n}let t=new Rt().setFromQuaternion(Y.quaternion,"YXZ");t.y+=i,t.x=Re.clamp(t.x+e,-1.47,1.47),Y.quaternion.setFromEuler(t),Dt()}function af(i,e=!1){let t=Number(Gt.has("right"))-Number(Gt.has("left")),n=Number(Gt.has("up"))-Number(Gt.has("down"));if(!t&&!n)return;if(yl||e){let h=1.25*i/(Math.hypot(t,n)*(ah()?1:Math.max(1,Y.zoom)));return yf(-t*h,n*h)}let s=Y.getWorldDirection(new R);s.y=0,s.normalize();let r=new R().crossVectors(s,Y.up),o=s.multiplyScalar(n);o.addScaledVector(r,t).normalize().multiplyScalar(i*1.24);let a=Y.position,c=(h,u)=>{let d=-(a.x+h)/.3048,f=-(a.z+u)/.3048,m=ph(d,f),x=ms>4.55?9.1:0;if(m!==null&&Math.abs(ms-m)<.62)x=m;else if(Math.abs(ms-x)>.65||!_f(d,f,x>0))return;ms=x,a.x+=h,a.z+=u};c(o.x,0),c(0,o.z);let l=a.x>.72&&a.x<2.39?Re.clamp((-a.z/.3048-254)*.14,0,2.8):0;a.y=Re.lerp(a.y,(4.78+ms+l)*.3048,Math.min(1,i*13)),Dt()}var Mn=matchMedia("(prefers-reduced-motion: reduce)"),lf=performance.now(),eh=0;function rh(i){if(ki)return;let e=Math.min(Pe?.19:.072,(i-lf)*.001);if(lf=i,yn?.held){document.hidden||yn.paint(e),requestAnimationFrame(rh);return}Ht==="3d"&&(yi?(yi(i)||(yi=null),Dt()):on()?Gt.size&&!document.hidden&&af(Math.min(.072,e),!0):Pe?!Pe.paused&&!document.hidden&&xf(Math.min(.19,Math.max(0,e))):it?Ex(i):Gt.size&&!mt&&af(e,!!Hn),Rx(e)),Sl&&Ht==="3d"&&!document.hidden?(qe.timer.value=Mn.matches?0:i*.001,Sl=!1,ih(),eh=i):Ht==="3d"&&vt==="full"&&!document.hidden&&!Mn.matches&&i-eh>=(i-hf>65e3?185:49)&&(qe.timer.value=i*.001,Mt.render(so,Y),eh=i),requestAnimationFrame(rh)}function Mf(i){ki||(yn?.restore(),J("pickup").hidden=!0,ki=!0,Un=!1,console.error(i),Un||(xe=ff()),Ht="gallery",J("loading").hidden=!0,J("navigation").hidden=!1,J("error").hidden=!1,Vt(xe))}async function Nx(){Px(),Mt=new ol({canvas:kt,antialias:!0,powerPreference:"high-performance",alpha:!1}),Mt.debug.onShaderError=(o,a,c,l)=>{throw new Error("GL shader: "+o.getShaderInfoLog(c)+" "+o.getShaderInfoLog(l))},kt.addEventListener("webglcontextlost",()=>Mf(Error("WebGL context lost"))),Qd.textContent="Loading wood, glass and water\u2026";let i=Object.entries({...lx,lights:Kt.lights,needle:window.needleDetail||"assets/textures/needle.png",park:window.parkDetail||"assets/textures/gas-works.jpg"}).map(([o,a])=>Jc(o,a));typeof CAPTURE>"u"&&i.push(Jc("rooms",window.roomAtlas||"assets/rooms.jpg?v=daylight"));let[e,t,n,s]=await Promise.all([ux(),Wi(window.swell),Wi(window.transferMap||"assets/transfer.bin",!0),Wi(window.daylightMap||"assets/daylight.bin",!0),...i,Jc("panorama",en.Kitchen)]);Kt.mats.forEach((o,a)=>{o.name.startsWith("zz ")&&o.extras?.art_gain&&(Vi[a]=Vi.panorama)}),Qd.textContent="Applying light and reflections\u2026",gx(e,t,n,s);let r=Kd(Mt,Qt,ei,qe.sun.value);qe.sunDepth.value=r.depth,qe.sunVP.value=r.matrix,yn=await Sd({scene:Qt,camera:Y,renderer:Mt,night:qe.isNight,reduce:Mn,data:Kt.carving,canvas:kt,repaint:Dt,stopMoving(){on()||Vn(),it=null,Gt.clear(),un=Yt=null,Zt()},freeze(o){ih(),Mt.setRenderTarget(o),Mt.render(so,Y),Mt.setRenderTarget(null)}}),ft=new cl(Y,kt),ft.enablePan=!1,ft.maxPolarAngle=Math.PI*.505,ft.minDistance=6.4,ft.maxDistance=38,ft.addEventListener("change",Dt),Un=!0,vf(),ih(),Sl=!1,J("navigation").hidden=!1,J("loading").hidden=!0,requestAnimationFrame(rh)}Nx().catch(Mf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
