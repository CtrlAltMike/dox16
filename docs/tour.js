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
(()=>{async function Yi(i,e=!1){let t=await fetch(i);if(!t.ok)throw Error("Could not load "+i+" ("+t.status+")");let n=e?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))):t;return new Uint8Array(await n.arrayBuffer())}var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bu=0,Ac=1,Su=2;var Cc=1,wu=2,Qn=3,Xn=0,jt=1,Vt=2,gi=0,es=1,Rc=2,Pc=3,Ic=4,Ma=5,$n=100,Tu=101,Eu=102,Au=103,Cu=104,Ru=200,Qr=201,Pu=202,Iu=203,qo=204,Yo=205,Du=206,Uu=207,Lu=208,Nu=209,Fu=210,ku=211,Ou=212,Bu=213,zu=214,ba=0,Sa=1,wa=2,ts=3,Ta=4,Ea=5,Aa=6,Ca=7,Dc=0,Vu=1,Hu=2,vi=0,Gu=1,Wu=2,Xu=3,qu=4,Yu=5,Zu=6,Ku=7;var Uc=300,ds=301,fs=302,Ra=303,Pa=304,eo=306,ns=1e3,In=1001,Zo=1002,dn=1003,Ju=1004;var to=1005;var Yt=1006,Ia=1007;var wn=1008;var ei=1009,Lc=1010,Nc=1011,tr=1012,Da=1013,Fn=1014,qn=1015,nr=1016,Ua=1017,La=1018,ir=1020,Fc=35902,kc=35899,Oc=1021,Bc=1022,kn=1023,Gs=1026,sr=1027,Na=1028,Fa=1029,rr=1030,ka=1031;var Oa=1033,no=33776,io=33777,so=33778,ro=33779,Ba=35840,za=35841,Va=35842,Ha=35843,Ga=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Za=37810,Ka=37811,Ja=37812,$a=37813,ja=37814,Qa=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,hl=36284,ul=36285,dl=36286;var Rr=2300,Ko=2301,Wo=2302,gc=2400,vc=2401,xc=2402;var $u=3200,ju=3201;var Qu=0,ed=1,xi="",Mn="srgb",is="srgb-linear",Pr="linear",ht="srgb";var ji=7680;var yc=519,td=512,nd=513,id=514,oo=515,sd=516,rd=517,od=518,ad=519,_c=35044,zc=35048;var Vc="300 es",Wn=2e3,Ir=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,Tr=Math.PI/180,Ws=180/Math.PI;function or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Hc(i,e){return(i%e+e)%e}function _p(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Mp(i,e,t){return i!==e?(t-i)/(e-i):0}function Er(i,e,t){return(1-t)*i+t*e}function bp(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))}function Sp(i,e=1){return e-Math.abs(Hc(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Tp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ep(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ap(i,e){return i+Math.random()*(e-i)}function Cp(i){return i*(.5-Math.random())}function Rp(i){i!==void 0&&(qh=i);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(i){return i*Tr}function Ip(i){return i*Ws}function Dp(i){return(i&i-1)===0&&i!==0}function Up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Np(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var we={DEG2RAD:Tr,RAD2DEG:Ws,generateUUID:or,clamp:He,euclideanModulo:Hc,mapLinear:_p,inverseLerp:Mp,lerp:Er,damp:bp,pingpong:Sp,smoothstep:wp,smootherstep:Tp,randInt:Ep,randFloat:Ap,randFloatSpread:Cp,seededRandom:Rp,degToRad:Pp,radToDeg:Ip,isPowerOfTwo:Dp,ceilPowerOfTwo:Up,floorPowerOfTwo:Lp,setQuaternionFromProperEuler:Np,normalize:an,denormalize:Vs},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==u||l!==f||h!==m){let g=1-a,p=c*u+l*f+h*m+d*v,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,p*b);g=Math.sin(g*w)/E,a=Math.sin(a*w)/E}let x=a*b;if(c=c*g+u*x,l=l*g+f*x,h=h*g+m*x,d=d*g+v*x,g===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-a*f,e[t+2]=l*m+h*f+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new I,Yh=new bt,qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],b=s[1],y=s[4],x=s[7],E=s[2],w=s[5],R=s[8];return r[0]=o*v+a*b+c*E,r[3]=o*g+a*y+c*w,r[6]=o*p+a*x+c*R,r[1]=l*v+h*b+d*E,r[4]=l*g+h*y+d*w,r[7]=l*p+h*x+d*R,r[2]=u*v+f*b+m*E,r[5]=u*g+f*y+m*w,r[8]=u*p+f*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ql.makeScale(e,t)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new qe;function Gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=Xs("canvas");return i.style.display="block",i}var Zh={};function qs(i){i in Zh||(Zh[i]=!0,console.warn(i))}function cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Kh,fromXYZ:Jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var it=Fp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yl(s[o].image)):r.push(Yl(s[o]))}else r=Yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Op=0,Zl=new I,nn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=Yt,o=wn,a=kn,c=ei,l=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=or(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Uc;nn.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,E=(p+1)/2,w=(h+u)/4,R=(d+v)/4,U=(m+g)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=R/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=U/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=U/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new nn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zs=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),_o.subVectors(this.max,xr),Es.subVectors(e.a,xr),As.subVectors(e.b,xr),Cs.subVectors(e.c,xr),Ti.subVectors(As,Es),Ei.subVectors(Cs,As),Zi.subVectors(Es,Cs);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return!Kl(t,Es,As,Cs,_o)||(t=[1,0,0,0,1,0,0,0,1],!Kl(t,Es,As,Cs,_o))?!1:(Mo.crossVectors(Ti,Ei),t=[Mo.x,Mo.y,Mo.z],Kl(t,Es,As,Cs,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new I,new I,new I,new I,new I,new I,new I,new I],Vn=new I,yo=new Zt,Es=new I,As=new I,Cs=new I,Ti=new I,Ei=new I,Zi=new I,xr=new I,_o=new I,Mo=new I,Ki=new I;function Kl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bp=new Zt,yr=new I,Jl=new I,Dn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Jl)),this.expandByPoint(yr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ci=new I,$l=new I,bo=new I,Ai=new I,jl=new I,So=new I,Ql=new I,Di=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$l.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub($l);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bo),a=Ai.dot(this.direction),c=-Ai.dot(bo),l=Ai.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($l).addScaledVector(bo,u),f}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){jl.subVectors(t,e),So.subVectors(n,e),Ql.crossVectors(jl,So);let o=this.direction.dot(Ql),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,e);let c=a*this.direction.dot(So.crossVectors(Ai,So));if(c<0)return null;let l=a*this.direction.dot(jl.cross(Ai));if(l<0||c+l>o)return null;let h=-a*Ai.dot(Ql);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,s,r,o,a,c,l,h,d,u,f,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,u,f,m,v,g)}set(e,t,n,s,r,o,a,c,l,h,d,u,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,m=l*h,v=l*d;t[0]=u+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,m=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zp,e,Vp)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ci.crossVectors(n,yn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ci.crossVectors(n,yn)),Ci.normalize(),wo.crossVectors(yn,Ci),s[0]=Ci.x,s[4]=wo.x,s[8]=yn.x,s[1]=Ci.y,s[5]=wo.y,s[9]=yn.y,s[2]=Ci.z,s[6]=wo.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],b=n[3],y=n[7],x=n[11],E=n[15],w=s[0],R=s[4],U=s[8],M=s[12],_=s[1],S=s[5],C=s[9],P=s[13],L=s[2],k=s[6],N=s[10],z=s[14],O=s[3],ee=s[7],Q=s[11],$=s[15];return r[0]=o*w+a*_+c*L+l*O,r[4]=o*R+a*S+c*k+l*ee,r[8]=o*U+a*C+c*N+l*Q,r[12]=o*M+a*P+c*z+l*$,r[1]=h*w+d*_+u*L+f*O,r[5]=h*R+d*S+u*k+f*ee,r[9]=h*U+d*C+u*N+f*Q,r[13]=h*M+d*P+u*z+f*$,r[2]=m*w+v*_+g*L+p*O,r[6]=m*R+v*S+g*k+p*ee,r[10]=m*U+v*C+g*N+p*Q,r[14]=m*M+v*P+g*z+p*$,r[3]=b*w+y*_+x*L+E*O,r[7]=b*R+y*S+x*k+E*ee,r[11]=b*U+y*C+x*N+E*Q,r[15]=b*M+y*P+x*z+E*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+v*(+t*c*f-t*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+g*(+t*l*d-t*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*d+t*a*u+s*o*d-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],b=d*g*l-v*u*l+v*c*f-a*g*f-d*c*p+a*u*p,y=m*u*l-h*g*l-m*c*f+o*g*f+h*c*p-o*u*p,x=h*v*l-m*d*l+m*a*f-o*v*f-h*a*p+o*d*p,E=m*d*c-h*v*c-m*a*u+o*v*u+h*a*g-o*d*g,w=t*b+n*y+s*x+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=b*R,e[1]=(v*u*r-d*g*r-v*s*f+n*g*f+d*s*p-n*u*p)*R,e[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*R,e[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*R,e[4]=y*R,e[5]=(h*g*r-m*u*r+m*s*f-t*g*f-h*s*p+t*u*p)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*R,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*f+t*c*f)*R,e[8]=x*R,e[9]=(m*d*r-h*v*r-m*n*f+t*v*f+h*n*p-t*d*p)*R,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*f-t*a*f)*R,e[12]=E*R,e[13]=(h*v*s-m*d*s+m*n*u-t*v*u-h*n*g+t*d*g)*R,e[14]=(m*a*s-o*v*s-m*n*c+t*v*c+o*n*g-t*a*g)*R,e[15]=(o*d*s-h*a*s+h*n*c-t*d*c-o*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,v=o*h,g=o*d,p=a*d,b=c*l,y=c*h,x=c*d,E=n.x,w=n.y,R=n.z;return s[0]=(1-(v+p))*E,s[1]=(f+x)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(u+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+y)*R,s[9]=(g-b)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let l=1/r,h=1/o,d=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Wn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Wn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ir)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Wn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ir)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rs=new I,Hn=new Ze,zp=new I(0,0,0),Vp=new I(1,1,1),Ci=new I,wo=new I,yn=new I,$h=new Ze,jh=new bt,Pt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $h.makeRotationFromQuaternion(e),this.setFromRotationMatrix($h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pt.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hp=0,Qh=new I,Ps=new bt,hi=new Ze,To=new I,_r=new I,Gp=new I,Wp=new bt,eu=new I(1,0,0),tu=new I(0,1,0),nu=new I(0,0,1),iu={type:"added"},Xp={type:"removed"},Is={type:"childadded",child:null},ec={type:"childremoved",child:null},bn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Pt,n=new bt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new qe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(_r,To,this.up):hi.lookAt(To,_r,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(hi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),Is.child=e,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xp),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bn.DEFAULT_UP=new I(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new I,ui=new I,tc=new I,di=new I,Ds=new I,Us=new I,su=new I,nc=new I,ic=new I,sc=new I,rc=new St,oc=new St,ac=new St,Ii=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),ui.subVectors(n,t),tc.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(ui),c=Gn.dot(tc),l=ui.dot(ui),h=ui.dot(tc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),ui.subVectors(e,t),Gn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Gn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Us.subVectors(r,n),nc.subVectors(e,n);let c=Ds.dot(nc),l=Us.dot(nc);if(c<=0&&l<=0)return t.copy(n);ic.subVectors(e,s);let h=Ds.dot(ic),d=Us.dot(ic);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ds,o);sc.subVectors(e,r);let f=Ds.dot(sc),m=Us.dot(sc);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Us,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return su.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(su,a);let p=1/(g+v+u);return o=v*p,a=u*p,t.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Hc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lc(o,r,e+1/3),this.g=lc(o,r,e),this.b=lc(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return it.workingToColorSpace(tn.copy(this),e),Math.round(He(tn.r*255,0,255))*65536+Math.round(He(tn.g*255,0,255))*256+Math.round(He(tn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Mn){it.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Eo);let n=Er(Ri.h,Eo.h,t),s=Er(Ri.s,Eo.s,t),r=Er(Ri.l,Eo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Je;Je.NAMES=hd;var qp=0,Ui=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=or(),this.name="",this.type="Material",this.blending=es,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new I,Ao=new de,Yp=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_c&&(e.usage=this.usage),e}};var Ur=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zp=0,Pn=new Ze,cc=new bn,Ls=new I,_n=new Zt,Mr=new Zt,qt=new I,ft=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gc(e)?Lr:Ur)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(_n.min,Mr.min),_n.expandByPoint(qt),qt.addVectors(_n.max,Mr.max),_n.expandByPoint(qt)):(_n.expandByPoint(Mr.min),_n.expandByPoint(Mr.max))}_n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(Ls.fromBufferAttribute(e,l),qt.add(Ls)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new I,c[U]=new I;let l=new I,h=new I,d=new I,u=new de,f=new de,m=new de,v=new I,g=new I;function p(U,M,_){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,U),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let S=1/(f.x*m.y-m.x*f.y);isFinite(S)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(S),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(S),a[U].add(v),a[M].add(v),a[_].add(v),c[U].add(g),c[M].add(g),c[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,M=b.length;U<M;++U){let _=b[U],S=_.start,C=_.count;for(let P=S,L=S+C;P<L;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new I,x=new I,E=new I,w=new I;function R(U){E.fromBufferAttribute(s,U),w.copy(E);let M=a[U];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(w,M);let S=x.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,S)}for(let U=0,M=b.length;U<M;++U){let _=b[U],S=_.start,C=_.count;for(let P=S,L=S+C;P<L;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new st(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ru=new Ze,Ji=new Di,Co=new Dn,ou=new I,Ro=new I,Po=new I,Io=new I,hc=new I,Do=new I,au=new I,Uo=new I,je=class extends bn{constructor(e=new ft,t=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(hc.fromBufferAttribute(d,e),o?Do.addScaledVector(hc,h):Do.addScaledVector(hc.sub(t),h))}t.add(Do)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Co.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Co,ou)===null||Ji.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(ru.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,E=y;x<E;x+=3){let w=a.getX(x),R=a.getX(x+1),U=a.getX(x+2);s=Lo(this,p,e,n,l,h,d,w,R,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let b=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Lo(this,o,e,n,l,h,d,b,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let x=b,E=y;x<E;x+=3){let w=x,R=x+1,U=x+2;s=Lo(this,p,e,n,l,h,d,w,R,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let b=g,y=g+1,x=g+2;s=Lo(this,o,e,n,l,h,d,b,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Kp(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Xn,a),c===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Uo);return l<t.near||l>t.far?null:{distance:l,point:Uo.clone(),object:i}}function Lo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ro),i.getVertexPosition(c,Po),i.getVertexPosition(l,Io);let h=Kp(i,e,t,n,Ro,Po,Io,au);if(h){let d=new I;Ii.getBarycoord(au,Ro,Po,Io,d),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,c,l,d,new de)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,d,new de)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new I,materialIndex:0};Ii.getNormal(Ro,Po,Io,u.normal),h.face=u,h.barycoord=d}return h}var Un=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(d,2));function m(v,g,p,b,y,x,E,w,R,U,M){let _=x/R,S=E/U,C=x/2,P=E/2,L=w/2,k=R+1,N=U+1,z=0,O=0,ee=new I;for(let Q=0;Q<N;Q++){let $=Q*S-P;for(let H=0;H<k;H++){let he=H*_-C;ee[v]=he*b,ee[g]=$*y,ee[p]=L,l.push(ee.x,ee.y,ee.z),ee[v]=0,ee[g]=0,ee[p]=w>0?1:-1,h.push(ee.x,ee.y,ee.z),d.push(H/R),d.push(1-Q/U),z+=1}}for(let Q=0;Q<U;Q++)for(let $=0;$<R;$++){let H=u+$+k*Q,he=u+$+k*(Q+1),ue=u+($+1)+k*(Q+1),Te=u+($+1)+k*Q;c.push(H,he,Te),c.push(he,ue,Te),O+=6}a.addGroup(f,O,M),f+=O,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Jp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ud={clone:ps,merge:sn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new I,lu=new de,cu=new de,Ut=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,lu,cu),t.subVectors(cu,lu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Fs=1,jo=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(Ns,Fs,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Ns,Fs,e,t);r.layers=this.layers,this.add(r);let o=new Ut(Ns,Fs,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Ns,Fs,e,t);a.layers=this.layers,this.add(a);let c=new Ut(Ns,Fs,e,t);c.layers=this.layers,this.add(c);let l=new Ut(Ns,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fr=class extends nn{constructor(e=[],t=ds,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:gi});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=Yt),new jo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qi=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var rs=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Li=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dn,h=dn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new Ze,hu=new Ze,No=[],uu=new Zt,em=new Ze,br=new je,Sr=new Dn,os=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),uu.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(uu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),Sr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),hu.multiplyMatrices(n,ks),br.matrixWorld=hu,br.raycast(e,No);for(let o=0,a=No.length;o<a;o++){let c=No[o];c.instanceId=r,c.object=this,t.push(c)}No.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Li(new Float32Array(s*this.count),s,this.count,Na,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uc=new I,tm=new I,nm=new qe,ln=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uc.subVectors(n,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nm.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Dn,im=new de(.5,.5),Fo=new I,as=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],b=r[12],y=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-m,E-b).normalize(),s[1].setComponents(l+o,f+h,p+m,E+b).normalize(),s[2].setComponents(l+a,f+d,p+v,E+y).normalize(),s[3].setComponents(l-a,f-d,p-v,E-y).normalize(),n)s[4].setComponents(c,u,g,x).normalize(),s[5].setComponents(l-c,f-u,p-g,E-x).normalize();else if(s[4].setComponents(l-c,f-u,p-g,E-x).normalize(),t===Wn)s[5].setComponents(l+c,f+u,p+g,E+x).normalize();else if(t===Ir)s[5].setComponents(c,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=im.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ea=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},du=new Ze,Mc=new Di,ko=new Dn,Oo=new I,kr=class extends bn{constructor(e=new ft,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;du.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,v=f;m<v;m++){let g=l.getX(m);Oo.fromBufferAttribute(d,g),fu(Oo,g,c,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,v=f;m<v;m++)Oo.fromBufferAttribute(d,m),fu(Oo,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fu(i,e,t,n,s,r,o){let a=Mc.distanceSqToPoint(i);if(a<t){let c=new I;Mc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Or=class extends nn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class extends nn{constructor(e,t,n=Fn,s,r,o,a=dn,c=dn,l,h=Gs,d=1){if(h!==Gs&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Br=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ta=class i extends ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new I,x=new I,E=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],x),f(t[w+2],E),c(y,x,E,b)}function c(b,y,x,E){let w=E+1,R=[];for(let U=0;U<=w;U++){R[U]=[];let M=b.clone().lerp(x,U/w),_=y.clone().lerp(x,U/w),S=w-U;for(let C=0;C<=S;C++)C===0&&U===w?R[U][C]=M:R[U][C]=M.clone().lerp(_,C/S)}for(let U=0;U<w;U++)for(let M=0;M<2*(w-U)-1;M++){let _=Math.floor(M/2);M%2===0?(u(R[U][_+1]),u(R[U+1][_]),u(R[U][_])):(u(R[U][_+1]),u(R[U+1][_+1]),u(R[U+1][_]))}}function l(b){let y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let b=new I;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let x=g(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;o.push(x,1-E)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){let y=o[b+0],x=o[b+2],E=o[b+4],w=Math.max(y,x,E),R=Math.min(y,x,E);w>.9&&R<.1&&(y<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,y){let x=b*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let b=new I,y=new I,x=new I,E=new I,w=new de,R=new de,U=new de;for(let M=0,_=0;M<r.length;M+=9,_+=6){b.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),U.set(o[_+4],o[_+5]),E.copy(b).add(y).add(x).divideScalar(3);let S=g(E);v(w,_+0,b,S),v(R,_+2,y,S),v(U,_+4,x,S)}}function v(b,y,x,E){E<0&&b.x===1&&(o[y]=b.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new de:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,c=new Ze;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(He(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(He(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},na=class extends zr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Bo=new I,dc=new Xc,fc=new Xc,pc=new Xc,mi=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),dc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,v,g),fc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,v,g),pc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),fc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),pc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(dc.calc(c),fc.calc(c),pc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function sm(i,e){let t=1-i;return t*t*e}function rm(i,e){return 2*(1-i)*i*e}function om(i,e){return i*i*e}function Ar(i,e,t,n){return sm(i,e)+rm(i,t)+om(i,n)}function am(i,e){let t=1-i;return t*t*t*e}function lm(i,e){let t=1-i;return 3*t*t*i*e}function cm(i,e){return 3*(1-i)*i*i*e}function hm(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return am(i,e)+lm(i,t)+cm(i,n)+hm(i,s)}var ia=class extends Ln{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Ln{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y),Cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends Ln{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Ln{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Ln{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Ln{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y),Ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(pu(a,c.x,l.x,h.x,d.x),pu(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},um=Object.freeze({__proto__:null,ArcCurve:na,CatmullRomCurve3:mi,CubicBezierCurve:ia,CubicBezierCurve3:sa,EllipseCurve:zr,LineCurve:ra,LineCurve3:oa,QuadraticBezierCurve:aa,QuadraticBezierCurve3:Vr,SplineCurve:la});function dm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=vm(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=t;u<s;u+=t){let f=i[u],m=i[u+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Hr(r,o,t,a,c,l,0),o}function dd(i,e,t,n,s){let r;if(s===Cm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mu(o/n|0,i[o],i[o+1],r);return r&&$s(r,r.next)&&(Wr(r),r=r.next),r}function ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($s(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Wr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&bm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?pm(i,n,s,r):fm(i)){e.push(c.i,i.i,l.i),Wr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=mm(ls(i),e),Hr(i,e,t,n,s,r,2)):o===2&&gm(i,e,t,n,s,r):Hr(ls(i),e,t,n,s,r,1);break}}}function fm(i){let e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&wr(s,a,r,c,o,l,m.x,m.y)&&Ct(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ct(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),m=Math.min(h,d,u),v=Math.max(a,c,l),g=Math.max(h,d,u),p=bc(f,m,e,t,n),b=bc(v,g,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=b;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&wr(a,h,c,d,l,u,y.x,y.y)&&Ct(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&wr(a,h,c,d,l,u,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&wr(a,h,c,d,l,u,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&wr(a,h,c,d,l,u,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function mm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$s(n,s)&&pd(n,t,t.next,s)&&Gr(n,s)&&Gr(s,n)&&(e.push(n.i,t.i,s.i),Wr(t),Wr(t.next),t=i=s),t=t.next}while(t!==i);return ls(t)}function gm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let c=md(o,a);o=ls(o,o.next),c=ls(c,c.next),Hr(o,e,t,n,s,r,0),Hr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=dd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(wm(l))}s.sort(xm);for(let r=0;r<s.length;r++)t=ym(s[r],t);return t}function xm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ym(i,e){let t=_m(i,e);if(!t)return e;let n=md(t,i);return ls(n,n.next),ls(t,t.next)}function _m(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if($s(i,t))return t;do{if($s(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&fd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Gr(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Mm(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Mm(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function bm(i,e,t,n){let s=i;do s.z===0&&(s.z=bc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function bc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function wr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&fd(i,e,t,n,s,r,o,a)}function Tm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Em(i,e)&&(Gr(i,e)&&Gr(e,i)&&Am(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||$s(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $s(i,e){return i.x===e.x&&i.y===e.y}function pd(i,e,t,n){let s=Vo(Ct(i,e,t)),r=Vo(Ct(i,e,n)),o=Vo(Ct(t,n,i)),a=Vo(Ct(t,n,e));return!!(s!==r&&o!==a||s===0&&zo(i,t,e)||r===0&&zo(i,n,e)||o===0&&zo(t,i,n)||a===0&&zo(t,e,n))}function zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vo(i){return i>0?1:i<0?-1:0}function Em(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gr(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function Am(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function md(i,e){let t=Sc(i.i,i.x,i.y),n=Sc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mu(i,e,t,n){let s=Sc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wc=class{static triangulate(e,t,n=2){return dm(e,t,n)}},Xr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gu(e),vu(n,e);let o=e.length;t.forEach(gu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,vu(n,t[c]);let a=wc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qr=class i extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cs=class i extends ft{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=He(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,d=new I,u=new de,f=new I,m=new I,v=new I,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let b=0;b<=t;b++){let y=n+b*h*s,x=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*x,d.y=e[w].y,d.z=e[w].x*E,o.push(d.x,d.y,d.z),u.x=b/t,u.y=w/(e.length-1),a.push(u.x,u.y);let R=c[3*w+0]*x,U=c[3*w+1],M=c[3*w+0]*E;l.push(R,U,M)}}for(let b=0;b<t;b++)for(let y=0;y<e.length-1;y++){let x=y+b*e.length,E=x,w=x+e.length,R=x+e.length+1,U=x+1;r.push(E,w,U),r.push(R,U,w)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var cn=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,u=t/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*u-o;for(let y=0;y<l;y++){let x=y*d-r;m.push(x,-b,0),v.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let y=b+l*p,x=b+l*(p+1),E=b+1+l*(p+1),w=b+1+l*p;f.push(y,x,w),f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yr=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new I,u=new I,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let b=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t;d.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(w+x,1-y),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],x=h[p][b],E=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&f.push(y,x,w),(p!==n-1||c<Math.PI)&&f.push(x,E,w)}this.setIndex(f),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zr=class i extends ft{constructor(e=new Vr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new de,h=new I,d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),b(),p()}function g(y){h=e.getPointAt(y/t,h);let x=o.normals[y],E=o.binormals[y];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,U=Math.sin(R),M=-Math.cos(R);c.x=M*x.x+U*E.x,c.y=M*x.y+U*E.y,c.z=M*x.z+U*E.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let E=(s+1)*(y-1)+(x-1),w=(s+1)*y+(x-1),R=(s+1)*y+x,U=(s+1)*(y-1)+x;m.push(E,w,U),m.push(w,R,U)}}function b(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new um[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ca=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ha=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ua=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=e,a=2*t-n;break;case xc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,c=2*n-t;break;case xc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*v+.5*m,x=f*g-f*v;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[l+E]+y*o[c+E]+x*o[d+E];return r}},da=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},fa=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Rm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ko;var Fi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Rr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var ma=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="number";var ga=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)bt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kr=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Sn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Rr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gd=new xa,js=class{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=new WeakMap,ya=class extends js{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Os.get(o);d===void 0&&(d=[],Os.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Xs("img");function c(){h(),t&&t(this);let d=Os.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Xo.remove(`image:${e}`);let u=Os.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xo.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var us=class extends js{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Qs=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var _a=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qc="\\[\\]\\.:\\/",Pm=new RegExp("["+qc+"]","g"),Yc="[^"+qc+"]",Im="[^"+qc.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Yc),Um=/(WCOD+)?/.source.replace("WCOD",Im),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Fm=new RegExp("^"+Dm+Um+Lm+Nm+"$"),km=["material","materials","bones","map"],Tc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pm,"")}static parseTrackName(e){let t=Fm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Tc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var xu=new Ze,Nn=class{constructor(e,t,n=0,s=1/0){this.ray=new Di(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(e,t=!0,n=[]){return Ec(e,this,n,t),n.sort(yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ec(e[s],this,n,t);return n.sort(yu),n}};function yu(i,e){return i.distance-e.distance}function Ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ec(r[o],e,t,!0)}}var er=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var _u=new de,Jr=class{constructor(e=new de(1/0,1/0),t=new de(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_u.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_u).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mu=new I,Go=new I,Bs=new I,zs=new I,mc=new I,Om=new I,Bm=new I,$r=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Mu.subVectors(e,this.start),Go.subVectors(this.end,this.start);let n=Go.dot(Go),r=Go.dot(Mu)/n;return t&&(r=He(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Om,n=Bm){let s=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,h=e.end;Bs.subVectors(l,a),zs.subVectors(h,c),mc.subVectors(a,c);let d=Bs.dot(Bs),u=zs.dot(zs),f=zs.dot(mc);if(d<=s&&u<=s)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(d<=s)r=0,o=f/u,o=He(o,0,1);else{let m=Bs.dot(mc);if(u<=s)o=0,r=He(-m/d,0,1);else{let v=Bs.dot(zs),g=d*u-v*v;g!==0?r=He((v*f-m*u)/g,0,1):r=0,o=(v*r+f)/u,o<0?(o=0,r=He(-m/d,0,1)):o>1&&(o=1,r=He((v-m)/d,0,1))}}return t.copy(a).add(Bs.multiplyScalar(r)),n.copy(c).add(zs.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var jr=class extends jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Zc(i,e,t,n){let s=zm(n);switch(t){case Oc:return i*e;case Na:return i*e/s.components*s.byteLength;case Fa:return i*e/s.components*s.byteLength;case rr:return i*e*2/s.components*s.byteLength;case ka:return i*e*2/s.components*s.byteLength;case Bc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Oa:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:case Ha:return Math.max(i,16)*Math.max(e,8)/4;case Ba:case Va:return Math.max(i,8)*Math.max(e,8)/2;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ol:case al:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case ei:case Lc:return{byteLength:1,components:1};case tr:case Nc:case nr:return{byteLength:2,components:1};case Ua:case La:return{byteLength:2,components:4};case Fn:case Da:case qn:return{byteLength:4,components:1};case Fc:case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ym(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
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
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,l1=`#ifdef USE_BUMPMAP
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,x1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i0=`#if defined( USE_POINTS_UV )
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
#endif`,s0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,h0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define MATCAP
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
}`,dg=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,vg=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,_g=`#define TOON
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
}`,Mg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 color;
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
}`,Tg=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Zm,alphahash_pars_fragment:Km,alphamap_fragment:Jm,alphamap_pars_fragment:$m,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:e1,aomap_pars_fragment:t1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:s1,beginnormal_vertex:r1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:l1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:d1,color_fragment:f1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:v1,cube_uv_reflection_fragment:x1,defaultnormal_vertex:y1,displacementmap_pars_vertex:_1,displacementmap_vertex:M1,emissivemap_fragment:b1,emissivemap_pars_fragment:S1,colorspace_fragment:w1,colorspace_pars_fragment:T1,envmap_fragment:E1,envmap_common_pars_fragment:A1,envmap_pars_fragment:C1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:z1,envmap_vertex:P1,fog_vertex:I1,fog_pars_vertex:D1,fog_fragment:U1,fog_pars_fragment:L1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:F1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:O1,lights_pars_begin:B1,lights_toon_fragment:V1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:q1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:K1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:$1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Q1,map_fragment:e0,map_pars_fragment:t0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:s0,metalnessmap_pars_fragment:r0,morphinstance_vertex:o0,morphcolor_vertex:a0,morphnormal_vertex:l0,morphtarget_pars_vertex:c0,morphtarget_vertex:h0,normal_fragment_begin:u0,normal_fragment_maps:d0,normal_pars_fragment:f0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:g0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:y0,iridescence_pars_fragment:_0,opaque_fragment:M0,packing:b0,premultiplied_alpha_fragment:S0,project_vertex:w0,dithering_fragment:T0,dithering_pars_fragment:E0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:P0,shadowmap_vertex:I0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:L0,skinning_vertex:N0,skinnormal_vertex:F0,specularmap_fragment:k0,specularmap_pars_fragment:O0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:V0,transmission_pars_fragment:H0,uv_pars_fragment:G0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:q0,background_vert:Y0,background_frag:Z0,backgroundCube_vert:K0,backgroundCube_frag:J0,cube_vert:$0,cube_frag:j0,depth_vert:Q0,depth_frag:eg,distanceRGBA_vert:tg,distanceRGBA_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:og,meshbasic_vert:ag,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:hg,meshmatcap_vert:ug,meshmatcap_frag:dg,meshnormal_vert:fg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:vg,meshphysical_frag:xg,meshtoon_vert:yg,meshtoon_frag:_g,points_vert:Mg,points_frag:bg,shadow_vert:Sg,shadow_frag:wg,sprite_vert:Tg,sprite_frag:Eg},ge={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ti={basic:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:sn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:sn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:sn([ge.points,ge.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:sn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:sn([ge.common,ge.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:sn([ge.sprite,ge.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:sn([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:sn([ge.lights,ge.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var fl={r:0,b:0,g:0},ms=new Pt,Ag=new Ze;function Cg(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,E=m(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){let E=m(x);E&&(E.isCubeTexture||E.mapping===eo)?(h===void 0&&(h=new je(new Un(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:ps(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(x.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(ms)),h.material.toneMapped=it.getTransfer(E.colorSpace)!==ht,(d!==E||u!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new je(new cn(2,2),new Qe({name:"BackgroundMaterial",uniforms:ps(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!==ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=E,u=E.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(fl,Wc(i)),n.buffers.color.setClear(fl.r,fl.g,fl.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:g,dispose:b}}function Rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,S,C,P,L){let k=!1,N=d(P,C,S);r!==N&&(r=N,l(r.object)),k=f(_,P,C,L),k&&m(_,P,C,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(_,S,C,P),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,S,C){let P=C.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let k=L[S.id];k===void 0&&(k={},L[S.id]=k);let N=k[P];return N===void 0&&(N=u(c()),k[P]=N),N}function u(_){let S=[],C=[],P=[];for(let L=0;L<t;L++)S[L]=0,C[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:C,attributeDivisors:P,object:_,attributes:{},index:null}}function f(_,S,C,P){let L=r.attributes,k=S.attributes,N=0,z=C.getAttributes();for(let O in z)if(z[O].location>=0){let Q=L[O],$=k[O];if($===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),Q===void 0||Q.attribute!==$||$&&Q.data!==$.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function m(_,S,C,P){let L={},k=S.attributes,N=0,z=C.getAttributes();for(let O in z)if(z[O].location>=0){let Q=k[O];Q===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));let $={};$.attribute=Q,Q&&Q.data&&($.data=Q.data),L[O]=$,N++}r.attributes=L,r.attributesNum=N,r.index=P}function v(){let _=r.newAttributes;for(let S=0,C=_.length;S<C;S++)_[S]=0}function g(_){p(_,0)}function p(_,S){let C=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;C[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),L[_]!==S&&(i.vertexAttribDivisor(_,S),L[_]=S)}function b(){let _=r.newAttributes,S=r.enabledAttributes;for(let C=0,P=S.length;C<P;C++)S[C]!==_[C]&&(i.disableVertexAttribArray(C),S[C]=0)}function y(_,S,C,P,L,k,N){N===!0?i.vertexAttribIPointer(_,S,C,L,k):i.vertexAttribPointer(_,S,C,P,L,k)}function x(_,S,C,P){v();let L=P.attributes,k=C.getAttributes(),N=S.defaultAttributeValues;for(let z in k){let O=k[z];if(O.location>=0){let ee=L[z];if(ee===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let Q=ee.normalized,$=ee.itemSize,H=e.get(ee);if(H===void 0)continue;let he=H.buffer,ue=H.type,Te=H.bytesPerElement,X=ue===i.INT||ue===i.UNSIGNED_INT||ee.gpuType===Da;if(ee.isInterleavedBufferAttribute){let te=ee.data,fe=te.stride,Pe=ee.offset;if(te.isInstancedInterleavedBuffer){for(let Re=0;Re<O.locationSize;Re++)p(O.location+Re,te.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<O.locationSize;Re++)g(O.location+Re);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Re=0;Re<O.locationSize;Re++)y(O.location+Re,$/O.locationSize,ue,Q,fe*Te,(Pe+$/O.locationSize*Re)*Te,X)}else{if(ee.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)p(O.location+te,ee.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let te=0;te<O.locationSize;te++)g(O.location+te);i.bindBuffer(i.ARRAY_BUFFER,he);for(let te=0;te<O.locationSize;te++)y(O.location+te,$/O.locationSize,ue,Q,$*Te,$/O.locationSize*te*Te,X)}}else if(N!==void 0){let Q=N[z];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}b()}function E(){U();for(let _ in n){let S=n[_];for(let C in S){let P=S[C];for(let L in P)h(P[L].object),delete P[L];delete S[C]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let S=n[_.id];for(let C in S){let P=S[C];for(let L in P)h(P[L].object),delete P[L];delete S[C]}delete n[_.id]}function R(_){for(let S in n){let C=n[S];if(C[_.id]===void 0)continue;let P=C[_.id];for(let L in P)h(P[L].object),delete P[L];delete C[_.id]}}function U(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Pg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ig(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==kn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let U=R===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ei&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==qn&&!U)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function Dg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,y=b*4,x=p.clippingState||null;c.value=x,x=h(m,u,y,f);for(let E=0;E!==y;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(d[y]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ug(i){let e=new WeakMap;function t(o,a){return a===Ra?o.mapping=ds:a===Pa&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===Pa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Qo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var lr=4,vd=[.125,.215,.35,.446,.526,.582],xs=20,Kc=new Qs,xd=new Je,Jc=null,$c=0,jc=0,Qc=!1,vs=(1+Math.sqrt(5))/2,ar=1/vs,yd=[new I(-vs,ar,0),new I(vs,ar,0),new I(-ar,0,vs),new I(ar,0,vs),new I(0,vs,-ar),new I(0,vs,ar),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Lg=new I,gl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lg}=r;Jc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jc,$c,jc),this._renderer.xr.enabled=Qc,e.scissorTest=!1,pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:nr,format:kn,colorSpace:is,depthBuffer:!1},s=_d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Fg(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Kc)}_sceneToCubeUV(e,t,n,s,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(xd),d.toneMapping=vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new ss({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new je(new Un,v),p=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,p=!0):(v.color.copy(xd),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let E=this._cubeSize;pl(s,x*E,y>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ds||e.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;pl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Kc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new je(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):xs;g>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let p=[],b=0;for(let R=0;R<xs;++R){let U=R/v,M=Math.exp(-U*U/2);p.push(M),R===0?b+=M:R<g&&(b+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;let x=this._sizeLods[s],E=3*x*(s>y-lr?s-y+lr:0),w=4*(this._cubeSize-x);pl(t,E,w,3*x,2*x),c.setRenderTarget(t),c.render(d,Kc)}};function Ng(i){let e=[],t=[],n=[],s=i,r=i-lr+1+vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-lr?c=vd[o-i+lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,U=w>2?0:-1,M=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];b.set(M,v*m*w),y.set(u,g*m*w);let _=[w,w,w,w,w,w];x.set(_,p*m*w)}let E=new ft;E.setAttribute("position",new st(b,v)),E.setAttribute("uv",new st(y,g)),E.setAttribute("faceIndex",new st(x,p)),e.push(E),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _d(i,e,t){let n=new Lt(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Fg(i,e,t){let n=new Float32Array(xs),s=new I(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Md(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function bd(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function kg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ra||c===Pa,h=c===ds||c===fs;if(l||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new gl(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new gl(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bg(i,e,t,n){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,m=d.attributes.position,v=0;if(f!==null){let b=f.array;v=f.version;for(let y=0,x=b.length;y<x;y+=3){let E=b[y+0],w=b[y+1],R=b[y+2];u.push(E,w,w,R,R,E)}}else if(m!==void 0){let b=m.array;v=m.version;for(let y=0,x=b.length/3-1;y<x;y+=3){let E=y+0,w=y+1,R=y+2;u.push(E,w,w,R,R,E)}}else return;let g=new(Gc(u)?Lr:Ur)(u,1);g.version=v;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function zg(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*o,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*v[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,e,t){let n=new WeakMap,s=new St;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*E*4*d),R=new Dr(w,x,E,d);R.type=qn,R.needsUpdate=!0;let U=y*4;for(let _=0;_<d;_++){let S=g[_],C=p[_],P=b[_],L=x*E*4*_;for(let k=0;k<S.count;k++){let N=k*U;f===!0&&(s.fromBufferAttribute(S,k),w[L+N+0]=s.x,w[L+N+1]=s.y,w[L+N+2]=s.z,w[L+N+3]=0),m===!0&&(s.fromBufferAttribute(C,k),w[L+N+4]=s.x,w[L+N+5]=s.y,w[L+N+6]=s.z,w[L+N+7]=0),v===!0&&(s.fromBufferAttribute(P,k),w[L+N+8]=s.x,w[L+N+9]=s.y,w[L+N+10]=s.z,w[L+N+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new de(x,E)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Vd=new nn,Sd=new pi(1,1),Hd=new Dr,Gd=new Zs,Wd=new Fr,wd=[],Td=[],Ed=new Float32Array(16),Ad=new Float32Array(9),Cd=new Float32Array(4);function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),Gt(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),Gt(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Gt(t,n)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function t2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function s2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function r2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sd.compareFunction=oo,r=Sd):r=Vd,t.setTexture2D(e||r,s)}function o2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gd,s)}function a2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Wd,s)}function l2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function c2(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return $g;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return i2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return r2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return l2}}function h2(i,e){i.uniform1fv(this.addr,e)}function u2(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function d2(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function f2(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function p2(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m2(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g2(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v2(i,e){i.uniform1iv(this.addr,e)}function x2(i,e){i.uniform2iv(this.addr,e)}function y2(i,e){i.uniform3iv(this.addr,e)}function _2(i,e){i.uniform4iv(this.addr,e)}function M2(i,e){i.uniform1uiv(this.addr,e)}function b2(i,e){i.uniform2uiv(this.addr,e)}function S2(i,e){i.uniform3uiv(this.addr,e)}function w2(i,e){i.uniform4uiv(this.addr,e)}function T2(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vd,r[o])}function E2(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gd,r[o])}function A2(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wd,r[o])}function C2(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hd,r[o])}function R2(i){switch(i){case 5126:return h2;case 35664:return u2;case 35665:return d2;case 35666:return f2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return v2;case 35667:case 35671:return x2;case 35668:case 35672:return y2;case 35669:case 35673:return _2;case 5125:return M2;case 36294:return b2;case 36295:return S2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return C2}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c2(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,e){i.seq.push(e),i.map[e.id]=e}function P2(i,e,t){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),o=eh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Rd(t,l===void 0?new th(a,i,e):new nh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new ih(a),Rd(t,d)),t=d}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);P2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I2=37297,D2=0;function U2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Id=new qe;function L2(i){it._getMatrix(Id,it.workingColorSpace,i);let e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+U2(i.getShaderSource(e),a)}else return r}function N2(i,e){let t=L2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F2(i,e){let t;switch(e){case Gu:t="Linear";break;case Wu:t="Reinhard";break;case Xu:t="Cineon";break;case qu:t="ACESFilmic";break;case Zu:t="AgX";break;case Ku:t="Neutral";break;case Yu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new I;function k2(){it.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function B2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ao(i){return i!==""}function Ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V2=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(V2,G2)}var H2=new Map;function G2(i,e){let t=Ke[e];if(t===void 0){let n=H2.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sh(t)}var W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(W2,X2)}function X2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function q2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Y2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:e="ENVMAP_MODE_REFRACTION";break}return e}function K2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Vu:e="ENVMAP_BLENDING_MIX";break;case Hu:e="ENVMAP_BLENDING_ADD";break}return e}function J2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q2(t),l=Y2(t),h=Z2(t),d=K2(t),u=J2(t),f=O2(t),m=B2(r),v=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ao).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(g=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==vi?F2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,N2("linearToOutputTexel",t.outputColorSpace),k2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=sh(o),o=Ud(o,t),o=Ld(o,t),a=sh(a),a=Ud(a,t),a=Ld(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+o,x=b+p+a,E=Pd(s,s.VERTEX_SHADER,y),w=Pd(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(w)||"",k=C.trim(),N=P.trim(),z=L.trim(),O=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,w);else{let Q=Dd(s,E,"vertex"),$=Dd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+Q+`
`+$)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||z==="")&&(ee=!1);ee&&(S.diagnostics={runnable:O,programLog:k,vertexShader:{log:N,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(E),s.deleteShader(w),U=new cr(s,v),M=z2(s,v)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,I2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var j2=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=j2++,this.code=e,this.usedTimes=0}};function Q2(i,e,t,n,s,r,o){let a=new Ks,c=new rh,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,S,C,P){let L=C.fog,k=P.geometry,N=M.isMeshStandardMaterial?C.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),O=z&&z.mapping===eo?z.image.height:null,ee=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=Q!==void 0?Q.length:0,H=0;k.morphAttributes.position!==void 0&&(H=1),k.morphAttributes.normal!==void 0&&(H=2),k.morphAttributes.color!==void 0&&(H=3);let he,ue,Te,X;if(ee){let lt=ti[ee];he=lt.vertexShader,ue=lt.fragmentShader}else he=M.vertexShader,ue=M.fragmentShader,c.update(M),Te=c.getVertexShaderID(M),X=c.getFragmentShaderID(M);let te=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Pe=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,$e=!!M.map,kt=!!M.matcap,F=!!z,ct=!!M.aoMap,Ge=!!M.lightMap,Oe=!!M.bumpMap,ne=!!M.normalMap,Fe=!!M.displacementMap,ye=!!M.emissiveMap,Le=!!M.metalnessMap,ot=!!M.roughnessMap,at=M.anisotropy>0,D=M.clearcoat>0,T=M.dispersion>0,W=M.iridescence>0,J=M.sheen>0,ie=M.transmission>0,K=at&&!!M.anisotropyMap,be=D&&!!M.clearcoatMap,oe=D&&!!M.clearcoatNormalMap,Me=D&&!!M.clearcoatRoughnessMap,Ie=W&&!!M.iridescenceMap,le=W&&!!M.iridescenceThicknessMap,_e=J&&!!M.sheenColorMap,ze=J&&!!M.sheenRoughnessMap,De=!!M.specularMap,ve=!!M.specularColorMap,Ye=!!M.specularIntensityMap,B=ie&&!!M.transmissionMap,ce=ie&&!!M.thicknessMap,pe=!!M.gradientMap,Ee=!!M.alphaMap,re=M.alphaTest>0,se=!!M.alphaHash,Ce=!!M.extensions,We=vi;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(We=i.toneMapping);let vt={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:ue,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&P.instanceColor!==null,instancingMorph:Pe&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:is,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:kt,envMap:F,envMapMode:F&&z.mapping,envMapCubeUVHeight:O,aoMap:ct,lightMap:Ge,bumpMap:Oe,normalMap:ne,displacementMap:u&&Fe,emissiveMap:ye,normalMapObjectSpace:ne&&M.normalMapType===ed,normalMapTangentSpace:ne&&M.normalMapType===Qu,metalnessMap:Le,roughnessMap:ot,anisotropy:at,anisotropyMap:K,clearcoat:D,clearcoatMap:be,clearcoatNormalMap:oe,clearcoatRoughnessMap:Me,dispersion:T,iridescence:W,iridescenceMap:Ie,iridescenceThicknessMap:le,sheen:J,sheenColorMap:_e,sheenRoughnessMap:ze,specularMap:De,specularColorMap:ve,specularIntensityMap:Ye,transmission:ie,transmissionMap:B,thicknessMap:ce,gradientMap:pe,opaque:M.transparent===!1&&M.blending===es&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:se,combine:M.combine,mapUv:$e&&v(M.map.channel),aoMapUv:ct&&v(M.aoMap.channel),lightMapUv:Ge&&v(M.lightMap.channel),bumpMapUv:Oe&&v(M.bumpMap.channel),normalMapUv:ne&&v(M.normalMap.channel),displacementMapUv:Fe&&v(M.displacementMap.channel),emissiveMapUv:ye&&v(M.emissiveMap.channel),metalnessMapUv:Le&&v(M.metalnessMap.channel),roughnessMapUv:ot&&v(M.roughnessMap.channel),anisotropyMapUv:K&&v(M.anisotropyMap.channel),clearcoatMapUv:be&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(M.sheenRoughnessMap.channel),specularMapUv:De&&v(M.specularMap.channel),specularColorMapUv:ve&&v(M.specularColorMap.channel),specularIntensityMapUv:Ye&&v(M.specularIntensityMap.channel),transmissionMapUv:B&&v(M.transmissionMap.channel),thicknessMapUv:ce&&v(M.thicknessMap.channel),alphaMapUv:Ee&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ne||at),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&($e||Ee),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:H,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ht,decodeVideoTextureEmissive:ye&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Vt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ce&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&M.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)_.push(S),_.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(b(_,M),y(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let _=m[M.type],S;if(_){let C=ti[_];S=ud.clone(C.uniforms)}else S=M.uniforms;return S}function E(M,_){let S;for(let C=0,P=h.length;C<P;C++){let L=h[C];if(L.cacheKey===_){S=L,++S.usedTimes;break}}return S===void 0&&(S=new $2(i,_,M,r),h.push(S)),S}function w(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:U}}function e3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,u,f,m,v,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),e++,p}function a(d,u,f,m,v,g){let p=o(d,u,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(d,u,f,m,v,g){let p=o(d,u,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||t3),n.length>1&&n.sort(u||kd),s.length>1&&s.sort(u||kd)}function h(){for(let d=e,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function n3(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function i3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Je};break;case"SpotLight":t={position:new I,direction:new I,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function s3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r3=0;function o3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a3(i){let e=new i3,t=s3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Ze,o=new Ze;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,b=0,y=0,x=0,E=0,w=0,R=0;l.sort(o3);for(let M=0,_=l.length;M<_;M++){let S=l[M],C=S.color,P=S.intensity,L=S.distance,k=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=C.r*P,d+=C.g*P,u+=C.b*P;else if(S.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(S.sh.coefficients[N],P);R++}else if(S.isDirectionalLight){let N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let z=S.shadow,O=t.get(S);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=S.shadow.matrix,b++}n.directional[f]=N,f++}else if(S.isSpotLight){let N=e.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(C).multiplyScalar(P),N.distance=L,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,n.spot[v]=N;let z=S.shadow;if(S.map&&(n.spotLightMap[E]=S.map,E++,z.updateMatrices(S),S.castShadow&&w++),n.spotLightMatrix[v]=z.matrix,S.castShadow){let O=t.get(S);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=k,x++}v++}else if(S.isRectAreaLight){let N=e.get(S);N.color.copy(C).multiplyScalar(P),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=N,g++}else if(S.isPointLight){let N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){let z=S.shadow,O=t.get(S);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=S.shadow.matrix,y++}n.point[m]=N,m++}else if(S.isHemisphereLight){let N=e.get(S);N.skyColor.copy(S.color).multiplyScalar(P),N.groundColor.copy(S.groundColor).multiplyScalar(P),n.hemi[p]=N,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==b||U.numPointShadows!==y||U.numSpotShadows!==x||U.numSpotMaps!==E||U.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,U.directionalLength=f,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=b,U.numPointShadows=y,U.numSpotShadows=x,U.numSpotMaps=E,U.numLightProbes=R,n.version=r3++)}function c(l,h){let d=0,u=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Bd(i){let e=new a3(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l3(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bd(i),e.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var c3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h3=`uniform sampler2D shadow_pass;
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
}`;function u3(i,e,t){let n=new as,s=new de,r=new de,o=new St,a=new ca({depthPacking:ju}),c=new ha,l={},h=t.maxTextureSize,d={[Xn]:jt,[jt]:Xn,[Vt]:Vt},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:c3,fragmentShader:h3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new ft;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(w,R,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),C=i.state;C.setBlending(gi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=p!==Qn&&this.type===Qn,L=p===Qn&&this.type!==Qn;for(let k=0,N=w.length;k<N;k++){let z=w[k],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ee=O.getFrameExtents();if(s.multiply(ee),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,O.mapSize.y=r.y)),O.map===null||P===!0||L===!0){let $=this.type!==Qn?{minFilter:dn,magFilter:dn}:{};O.map!==null&&O.map.dispose(),O.map=new Lt(s.x,s.y,$),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let Q=O.getViewportCount();for(let $=0;$<Q;$++){let H=O.getViewport($);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),C.viewport(o),O.updateMatrices(z,$),n=O.getFrustum(),x(R,U,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Qn&&b(O,U),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,S)};function b(w,R){let U=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Lt(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,U,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,U,f,v,null)}function y(w,R,U,M){let _=null,S=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(S!==void 0)_=S;else if(_=U.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let C=_.uuid,P=R.uuid,L=l[C];L===void 0&&(L={},l[C]=L);let k=L[P];k===void 0&&(k=_.clone(),L[P]=k,R.addEventListener("dispose",E)),_=k}if(_.visible=R.visible,_.wireframe=R.wireframe,M===Qn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:d[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=U}return _}function x(w,R,U,M,_){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let P=e.update(w),L=w.material;if(Array.isArray(L)){let k=P.groups;for(let N=0,z=k.length;N<z;N++){let O=k[N],ee=L[O.materialIndex];if(ee&&ee.visible){let Q=y(w,ee,M,_);w.onBeforeShadow(i,w,R,U,P,Q,O),i.renderBufferDirect(U,null,P,Q,w,O),w.onAfterShadow(i,w,R,U,P,Q,O)}}}else if(L.visible){let k=y(w,L,M,_);w.onBeforeShadow(i,w,R,U,P,k,null),i.renderBufferDirect(U,null,P,k,w,null),w.onAfterShadow(i,w,R,U,P,k,null)}}let C=w.children;for(let P=0,L=C.length;P<L;P++)x(C[P],R,U,M,_)}function E(w){w.target.removeEventListener("dispose",E);for(let U in l){let M=l[U],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var d3={[ba]:Sa,[wa]:Aa,[Ta]:Ca,[ts]:Ea,[Sa]:ba,[Aa]:wa,[Ca]:Ta,[Ea]:ts};function f3(i,e){function t(){let B=!1,ce=new St,pe=null,Ee=new St(0,0,0,0);return{setMask:function(re){pe!==re&&!B&&(i.colorMask(re,re,re,re),pe=re)},setLocked:function(re){B=re},setClear:function(re,se,Ce,We,vt){vt===!0&&(re*=We,se*=We,Ce*=We),ce.set(re,se,Ce,We),Ee.equals(ce)===!1&&(i.clearColor(re,se,Ce,We),Ee.copy(ce))},reset:function(){B=!1,pe=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,ce=!1,pe=null,Ee=null,re=null;return{setReversed:function(se){if(ce!==se){let Ce=e.get("EXT_clip_control");se?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),ce=se;let We=re;re=null,this.setClear(We)}},getReversed:function(){return ce},setTest:function(se){se?te(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(se){pe!==se&&!B&&(i.depthMask(se),pe=se)},setFunc:function(se){if(ce&&(se=d3[se]),Ee!==se){switch(se){case ba:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=se}},setLocked:function(se){B=se},setClear:function(se){re!==se&&(ce&&(se=1-se),i.clearDepth(se),re=se)},reset:function(){B=!1,pe=null,Ee=null,re=null,ce=!1}}}function s(){let B=!1,ce=null,pe=null,Ee=null,re=null,se=null,Ce=null,We=null,vt=null;return{setTest:function(lt){B||(lt?te(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(lt){ce!==lt&&!B&&(i.stencilMask(lt),ce=lt)},setFunc:function(lt,ai,Jn){(pe!==lt||Ee!==ai||re!==Jn)&&(i.stencilFunc(lt,ai,Jn),pe=lt,Ee=ai,re=Jn)},setOp:function(lt,ai,Jn){(se!==lt||Ce!==ai||We!==Jn)&&(i.stencilOp(lt,ai,Jn),se=lt,Ce=ai,We=Jn)},setLocked:function(lt){B=lt},setClear:function(lt){vt!==lt&&(i.clearStencil(lt),vt=lt)},reset:function(){B=!1,ce=null,pe=null,Ee=null,re=null,se=null,Ce=null,We=null,vt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,b=null,y=null,x=null,E=null,w=null,R=new Je(0,0,0),U=0,M=!1,_=null,S=null,C=null,P=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=z>=2);let ee=null,Q={},$=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),he=new St().fromArray($),ue=new St().fromArray(H);function Te(B,ce,pe,Ee){let re=new Uint8Array(4),se=i.createTexture();i.bindTexture(B,se),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<pe;Ce++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(ce+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return se}let X={};X[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(ts),Oe(!1),ne(Ac),te(i.CULL_FACE),ct(gi);function te(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function fe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Pe(B,ce){return d[B]!==ce?(i.bindFramebuffer(B,ce),d[B]=ce,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Re(B,ce){let pe=f,Ee=!1;if(B){pe=u.get(ce),pe===void 0&&(pe=[],u.set(ce,pe));let re=B.textures;if(pe.length!==re.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Ce=re.length;se<Ce;se++)pe[se]=i.COLOR_ATTACHMENT0+se;pe.length=re.length,Ee=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(pe)}function $e(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let kt={[$n]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};kt[Au]=i.MIN,kt[Cu]=i.MAX;let F={[Ru]:i.ZERO,[Qr]:i.ONE,[Pu]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(B,ce,pe,Ee,re,se,Ce,We,vt,lt){if(B===gi){v===!0&&(fe(i.BLEND),v=!1);return}if(v===!1&&(te(i.BLEND),v=!0),B!==Ma){if(B!==g||lt!==M){if((p!==$n||x!==$n)&&(i.blendEquation(i.FUNC_ADD),p=$n,x=$n),lt)switch(B){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,y=null,E=null,w=null,R.set(0,0,0),U=0,g=B,M=lt}return}re=re||ce,se=se||pe,Ce=Ce||Ee,(ce!==p||re!==x)&&(i.blendEquationSeparate(kt[ce],kt[re]),p=ce,x=re),(pe!==b||Ee!==y||se!==E||Ce!==w)&&(i.blendFuncSeparate(F[pe],F[Ee],F[se],F[Ce]),b=pe,y=Ee,E=se,w=Ce),(We.equals(R)===!1||vt!==U)&&(i.blendColor(We.r,We.g,We.b,vt),R.copy(We),U=vt),g=B,M=!1}function Ge(B,ce){B.side===Vt?fe(i.CULL_FACE):te(i.CULL_FACE);let pe=B.side===jt;ce&&(pe=!pe),Oe(pe),B.blending===es&&B.transparent===!1?ct(gi):ct(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ee=B.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ye(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function ne(B){B!==bu?(te(i.CULL_FACE),B!==S&&(B===Ac?i.cullFace(i.BACK):B===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),S=B}function Fe(B){B!==C&&(N&&i.lineWidth(B),C=B)}function ye(B,ce,pe){B?(te(i.POLYGON_OFFSET_FILL),(P!==ce||L!==pe)&&(i.polygonOffset(ce,pe),P=ce,L=pe)):fe(i.POLYGON_OFFSET_FILL)}function Le(B){B?te(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function ot(B){B===void 0&&(B=i.TEXTURE0+k-1),ee!==B&&(i.activeTexture(B),ee=B)}function at(B,ce,pe){pe===void 0&&(ee===null?pe=i.TEXTURE0+k-1:pe=ee);let Ee=Q[pe];Ee===void 0&&(Ee={type:void 0,texture:void 0},Q[pe]=Ee),(Ee.type!==B||Ee.texture!==ce)&&(ee!==pe&&(i.activeTexture(pe),ee=pe),i.bindTexture(B,ce||X[B]),Ee.type=B,Ee.texture=ce)}function D(){let B=Q[ee];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(B){he.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),he.copy(B))}function ze(B){ue.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ue.copy(B))}function De(B,ce){let pe=l.get(ce);pe===void 0&&(pe=new WeakMap,l.set(ce,pe));let Ee=pe.get(B);Ee===void 0&&(Ee=i.getUniformBlockIndex(ce,B.name),pe.set(B,Ee))}function ve(B,ce){let Ee=l.get(ce).get(B);c.get(ce)!==Ee&&(i.uniformBlockBinding(ce,Ee,B.__bindingPointIndex),c.set(ce,Ee))}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,Q={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,b=null,y=null,x=null,E=null,w=null,R=new Je(0,0,0),U=0,M=!1,_=null,S=null,C=null,P=null,L=null,he.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:fe,bindFramebuffer:Pe,drawBuffers:Re,useProgram:$e,setBlending:ct,setMaterial:Ge,setFlipSided:Oe,setCullFace:ne,setLineWidth:Fe,setPolygonOffset:ye,setScissorTest:Le,activeTexture:ot,bindTexture:at,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:W,texImage2D:Ie,texImage3D:le,updateUBOMapping:De,uniformBlockBinding:ve,texStorage2D:oe,texStorage3D:Me,texSubImage2D:J,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:be,scissor:_e,viewport:ze,reset:Ye}}function p3(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return f?new OffscreenCanvas(D,T):Xs("canvas")}function v(D,T,W){let J=1,ie=at(D);if((ie.width>W||ie.height>W)&&(J=W/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let K=Math.floor(J*ie.width),be=Math.floor(J*ie.height);d===void 0&&(d=m(K,be));let oe=T?m(K,be):d;return oe.width=K,oe.height=be,oe.getContext("2d").drawImage(D,0,0,K,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+be+")."),oe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,T,W,J,ie=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let K=T;if(T===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),T===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let be=ie?Pr:it.getTransfer(J);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=be===ht?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(D,T){let W;return D?T===null||T===Fn||T===ir?W=i.DEPTH24_STENCIL8:T===qn?W=i.DEPTH32F_STENCIL8:T===tr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fn||T===ir?W=i.DEPTH_COMPONENT24:T===qn?W=i.DEPTH_COMPONENT32F:T===tr&&(W=i.DEPTH_COMPONENT16),W}function E(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==dn&&D.minFilter!==Yt?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function w(D){let T=D.target;T.removeEventListener("dispose",w),U(T),T.isVideoTexture&&h.delete(T)}function R(D){let T=D.target;T.removeEventListener("dispose",R),_(T)}function U(D){let T=n.get(D);if(T.__webglInit===void 0)return;let W=D.source,J=u.get(W);if(J){let ie=J[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(D),Object.keys(J).length===0&&u.delete(W)}n.remove(D)}function M(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let W=D.source,J=u.get(W);delete J[T.__cacheKey],o.memory.textures--}function _(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ie=0;ie<T.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=D.textures;for(let J=0,ie=W.length;J<ie;J++){let K=n.get(W[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(D)}let S=0;function C(){S=0}function P(){let D=S;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),S+=1,D}function L(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function k(D,T){let W=n.get(D);if(D.isVideoTexture&&Le(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,D,T);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function N(D,T){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){X(W,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function z(D,T){let W=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){X(W,D,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function O(D,T){let W=n.get(D);if(D.version>0&&W.__version!==D.version){te(W,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let ee={[ns]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Q={[dn]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},$={[td]:i.NEVER,[ad]:i.ALWAYS,[nd]:i.LESS,[oo]:i.LEQUAL,[id]:i.EQUAL,[od]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function H(D,T){if(T.type===qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yt||T.magFilter===Ia||T.magFilter===to||T.magFilter===wn||T.minFilter===Yt||T.minFilter===Ia||T.minFilter===to||T.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ee[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Q[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==to&&T.minFilter!==wn||T.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function he(D,T){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",w));let J=T.source,ie=u.get(J);ie===void 0&&(ie={},u.set(J,ie));let K=L(T);if(K!==D.__cacheKey){ie[K]===void 0&&(ie[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[K].usedTimes++;let be=ie[D.__cacheKey];be!==void 0&&(ie[D.__cacheKey].usedTimes--,be.usedTimes===0&&M(T)),D.__cacheKey=K,D.__webglTexture=ie[K].texture}return W}function ue(D,T,W){return Math.floor(Math.floor(D/W)/T)}function Te(D,T,W,J){let K=D.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,J,T.data);else{K.sort((le,_e)=>le.start-_e.start);let be=0;for(let le=1;le<K.length;le++){let _e=K[be],ze=K[le],De=_e.start+_e.count,ve=ue(ze.start,T.width,4),Ye=ue(_e.start,T.width,4);ze.start<=De+1&&ve===Ye&&ue(ze.start+ze.count-1,T.width,4)===ve?_e.count=Math.max(_e.count,ze.start+ze.count-_e.start):(++be,K[be]=ze)}K.length=be+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let le=0,_e=K.length;le<_e;le++){let ze=K[le],De=Math.floor(ze.start/4),ve=Math.ceil(ze.count/4),Ye=De%T.width,B=Math.floor(De/T.width),ce=ve,pe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ye,B,ce,pe,W,J,T.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function X(D,T,W){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let ie=he(D,T),K=T.source;t.bindTexture(J,D.__webglTexture,i.TEXTURE0+W);let be=n.get(K);if(K.version!==be.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);let oe=it.getPrimaries(it.workingColorSpace),Me=T.colorSpace===xi?null:it.getPrimaries(T.colorSpace),Ie=T.colorSpace===xi||oe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let le=v(T.image,!1,s.maxTextureSize);le=ot(T,le);let _e=r.convert(T.format,T.colorSpace),ze=r.convert(T.type),De=y(T.internalFormat,_e,ze,T.colorSpace,T.isVideoTexture);H(J,T);let ve,Ye=T.mipmaps,B=T.isVideoTexture!==!0,ce=be.__version===void 0||ie===!0,pe=K.dataReady,Ee=E(T,le);if(T.isDepthTexture)De=x(T.format===sr,T.type),ce&&(B?t.texStorage2D(i.TEXTURE_2D,1,De,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,De,le.width,le.height,0,_e,ze,null));else if(T.isDataTexture)if(Ye.length>0){B&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,De,Ye[0].width,Ye[0].height);for(let re=0,se=Ye.length;re<se;re++)ve=Ye[re],B?pe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ve.width,ve.height,_e,ze,ve.data):t.texImage2D(i.TEXTURE_2D,re,De,ve.width,ve.height,0,_e,ze,ve.data);T.generateMipmaps=!1}else B?(ce&&t.texStorage2D(i.TEXTURE_2D,Ee,De,le.width,le.height),pe&&Te(T,le,_e,ze)):t.texImage2D(i.TEXTURE_2D,0,De,le.width,le.height,0,_e,ze,le.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,De,Ye[0].width,Ye[0].height,le.depth);for(let re=0,se=Ye.length;re<se;re++)if(ve=Ye[re],T.format!==kn)if(_e!==null)if(B){if(pe)if(T.layerUpdates.size>0){let Ce=Zc(ve.width,ve.height,T.format,T.type);for(let We of T.layerUpdates){let vt=ve.data.subarray(We*Ce/ve.data.BYTES_PER_ELEMENT,(We+1)*Ce/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,We,ve.width,ve.height,1,_e,vt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ve.width,ve.height,le.depth,_e,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,De,ve.width,ve.height,le.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,ve.width,ve.height,le.depth,_e,ze,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,De,ve.width,ve.height,le.depth,0,_e,ze,ve.data)}else{B&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,De,Ye[0].width,Ye[0].height);for(let re=0,se=Ye.length;re<se;re++)ve=Ye[re],T.format!==kn?_e!==null?B?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,ve.width,ve.height,_e,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,re,De,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ve.width,ve.height,_e,ze,ve.data):t.texImage2D(i.TEXTURE_2D,re,De,ve.width,ve.height,0,_e,ze,ve.data)}else if(T.isDataArrayTexture)if(B){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,De,le.width,le.height,le.depth),pe)if(T.layerUpdates.size>0){let re=Zc(le.width,le.height,T.format,T.type);for(let se of T.layerUpdates){let Ce=le.data.subarray(se*re/le.data.BYTES_PER_ELEMENT,(se+1)*re/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,_e,ze,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,_e,ze,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,le.width,le.height,le.depth,0,_e,ze,le.data);else if(T.isData3DTexture)B?(ce&&t.texStorage3D(i.TEXTURE_3D,Ee,De,le.width,le.height,le.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,_e,ze,le.data)):t.texImage3D(i.TEXTURE_3D,0,De,le.width,le.height,le.depth,0,_e,ze,le.data);else if(T.isFramebufferTexture){if(ce)if(B)t.texStorage2D(i.TEXTURE_2D,Ee,De,le.width,le.height);else{let re=le.width,se=le.height;for(let Ce=0;Ce<Ee;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,De,re,se,0,_e,ze,null),re>>=1,se>>=1}}else if(Ye.length>0){if(B&&ce){let re=at(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Ee,De,re.width,re.height)}for(let re=0,se=Ye.length;re<se;re++)ve=Ye[re],B?pe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,_e,ze,ve):t.texImage2D(i.TEXTURE_2D,re,De,_e,ze,ve);T.generateMipmaps=!1}else if(B){if(ce){let re=at(le);t.texStorage2D(i.TEXTURE_2D,Ee,De,re.width,re.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,ze,le)}else t.texImage2D(i.TEXTURE_2D,0,De,_e,ze,le);g(T)&&p(J),be.__version=K.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function te(D,T,W){if(T.image.length!==6)return;let J=he(D,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+W);let K=n.get(ie);if(ie.version!==K.__version||J===!0){t.activeTexture(i.TEXTURE0+W);let be=it.getPrimaries(it.workingColorSpace),oe=T.colorSpace===xi?null:it.getPrimaries(T.colorSpace),Me=T.colorSpace===xi||be===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,le=T.image[0]&&T.image[0].isDataTexture,_e=[];for(let se=0;se<6;se++)!Ie&&!le?_e[se]=v(T.image[se],!0,s.maxCubemapSize):_e[se]=le?T.image[se].image:T.image[se],_e[se]=ot(T,_e[se]);let ze=_e[0],De=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),Ye=y(T.internalFormat,De,ve,T.colorSpace),B=T.isVideoTexture!==!0,ce=K.__version===void 0||J===!0,pe=ie.dataReady,Ee=E(T,ze);H(i.TEXTURE_CUBE_MAP,T);let re;if(Ie){B&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ye,ze.width,ze.height);for(let se=0;se<6;se++){re=_e[se].mipmaps;for(let Ce=0;Ce<re.length;Ce++){let We=re[Ce];T.format!==kn?De!==null?B?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,We.width,We.height,De,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,We.width,We.height,De,ve,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,Ye,We.width,We.height,0,De,ve,We.data)}}}else{if(re=T.mipmaps,B&&ce){re.length>0&&Ee++;let se=at(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ye,se.width,se.height)}for(let se=0;se<6;se++)if(le){B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_e[se].width,_e[se].height,De,ve,_e[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,_e[se].width,_e[se].height,0,De,ve,_e[se].data);for(let Ce=0;Ce<re.length;Ce++){let vt=re[Ce].image[se].image;B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,vt.width,vt.height,De,ve,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Ye,vt.width,vt.height,0,De,ve,vt.data)}}else{B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,De,ve,_e[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,De,ve,_e[se]);for(let Ce=0;Ce<re.length;Ce++){let We=re[Ce];B?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,De,ve,We.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,Ye,De,ve,We.image[se])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),K.__version=ie.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function fe(D,T,W,J,ie,K){let be=r.convert(W.format,W.colorSpace),oe=r.convert(W.type),Me=y(W.internalFormat,be,oe,W.colorSpace),Ie=n.get(T),le=n.get(W);if(le.__renderTarget=T,!Ie.__hasExternalTextures){let _e=Math.max(1,T.width>>K),ze=Math.max(1,T.height>>K);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Me,_e,ze,T.depth,0,be,oe,null):t.texImage2D(ie,K,Me,_e,ze,0,be,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,le.__webglTexture,0,Fe(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,le.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(D,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let J=T.depthTexture,ie=J&&J.isDepthTexture?J.type:null,K=x(T.stencilBuffer,ie),be=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Fe(T);ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,K,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,D)}else{let J=T.textures;for(let ie=0;ie<J.length;ie++){let K=J[ie],be=r.convert(K.format,K.colorSpace),oe=r.convert(K.type),Me=y(K.internalFormat,be,oe,K.colorSpace),Ie=Fe(T);W&&ye(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Me,T.width,T.height):ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);let ie=J.__webglTexture,K=Fe(T);if(T.depthTexture.format===Gs)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(T.depthTexture.format===sr)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function $e(D){let T=n.get(D),W=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=J}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let J=D.texture.mipmaps;J&&J.length>0?Re(T.__webglFramebuffer[0],D):Re(T.__webglFramebuffer,D)}else if(W){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),Pe(T.__webglDepthbuffer[J],D,!1);else{let ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,K)}}else{let J=D.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pe(T.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(D,T,W){let J=n.get(D);T!==void 0&&fe(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&$e(D)}function F(D){let T=D.texture,W=n.get(D),J=n.get(T);D.addEventListener("dispose",R);let ie=D.textures,K=D.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[oe]=[];for(let Me=0;Me<T.mipmaps.length;Me++)W.__webglFramebuffer[oe][Me]=i.createFramebuffer()}else W.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)W.__webglFramebuffer[oe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(be)for(let oe=0,Me=ie.length;oe<Me;oe++){let Ie=n.get(ie[oe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){let Me=ie[oe];W.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[oe]);let Ie=r.convert(Me.format,Me.colorSpace),le=r.convert(Me.type),_e=y(Me.internalFormat,Ie,le,Me.colorSpace,D.isXRRenderTarget===!0),ze=Fe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,_e,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,W.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),H(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)fe(W.__webglFramebuffer[oe][Me],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Me);else fe(W.__webglFramebuffer[oe],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let oe=0,Me=ie.length;oe<Me;oe++){let Ie=ie[oe],le=n.get(Ie),_e=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,le.__webglTexture),H(_e,Ie),fe(W.__webglFramebuffer,D,Ie,i.COLOR_ATTACHMENT0+oe,_e,0),g(Ie)&&p(_e)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),H(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let Me=0;Me<T.mipmaps.length;Me++)fe(W.__webglFramebuffer[Me],D,T,i.COLOR_ATTACHMENT0,oe,Me);else fe(W.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,oe,0);g(T)&&p(oe),t.unbindTexture()}D.depthBuffer&&$e(D)}function ct(D){let T=D.textures;for(let W=0,J=T.length;W<J;W++){let ie=T[W];if(g(ie)){let K=b(D),be=n.get(ie).__webglTexture;t.bindTexture(K,be),p(K),t.unbindTexture()}}}let Ge=[],Oe=[];function ne(D){if(D.samples>0){if(ye(D)===!1){let T=D.textures,W=D.width,J=D.height,ie=i.COLOR_BUFFER_BIT,K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(D),oe=T.length>1;if(oe)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Me=D.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ie]);let le=n.get(T[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,ie,i.NEAREST),c===!0&&(Ge.length=0,Oe.length=0,Ge.push(i.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ge.push(K),Oe.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ie]);let le=n.get(T[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Fe(D){return Math.min(s.maxSamples,D.samples)}function ye(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Le(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function ot(D,T){let W=D.colorSpace,J=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==is&&W!==xi&&(it.getTransfer(W)===ht?(J!==kn||ie!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function at(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=kt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ye}function m3(i,e){function t(n,s=xi){let r,o=it.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===kn)return i.RGBA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===ka)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===Va||n===Ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===al||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var g3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v3=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qe({vertexShader:g3,fragmentShader:v3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new ah,p={},b=t.getContextAttributes(),y=null,x=null,E=[],w=[],R=new de,U=null,M=new Ut;M.viewport=new St;let _=new Ut;_.viewport=new St;let S=[M,_],C=new _a,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=E[X];return te===void 0&&(te=new Js,E[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=E[X];return te===void 0&&(te=new Js,E[X]=te),te.getGripSpace()},this.getHand=function(X){let te=E[X];return te===void 0&&(te=new Js,E[X]=te),te.getHandSpace()};function k(X){let te=w.indexOf(X.inputSource);if(te===-1)return;let fe=E[te];fe!==void 0&&(fe.update(X.inputSource,X.frame,l||o),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let X=0;X<E.length;X++){let te=w[X];te!==null&&(w[X]=null,E[X].disconnect(te))}P=null,L=null,g.reset();for(let X in p)delete p[X];e.setRenderTarget(y),f=null,u=null,d=null,s=null,x=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Pe=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=b.stencil?sr:Gs,Pe=b.stencil?ir:Fn);let $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Lt(u.textureWidth,u.textureHeight,{format:kn,type:ei,depthTexture:new pi(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Lt(f.framebufferWidth,f.framebufferHeight,{format:kn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(X){for(let te=0;te<X.removed.length;te++){let fe=X.removed[te],Pe=w.indexOf(fe);Pe>=0&&(w[Pe]=null,E[Pe].disconnect(fe))}for(let te=0;te<X.added.length;te++){let fe=X.added[te],Pe=w.indexOf(fe);if(Pe===-1){for(let $e=0;$e<E.length;$e++)if($e>=w.length){w.push(fe),Pe=$e;break}else if(w[$e]===null){w[$e]=fe,Pe=$e;break}if(Pe===-1)break}let Re=E[Pe];Re&&Re.connect(fe)}}let O=new I,ee=new I;function Q(X,te,fe){O.setFromMatrixPosition(te.matrixWorld),ee.setFromMatrixPosition(fe.matrixWorld);let Pe=O.distanceTo(ee),Re=te.projectionMatrix.elements,$e=fe.projectionMatrix.elements,kt=Re[14]/(Re[10]-1),F=Re[14]/(Re[10]+1),ct=(Re[9]+1)/Re[5],Ge=(Re[9]-1)/Re[5],Oe=(Re[8]-1)/Re[0],ne=($e[8]+1)/$e[0],Fe=kt*Oe,ye=kt*ne,Le=Pe/(-Oe+ne),ot=Le*-Oe;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ot),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let at=kt+Le,D=F+Le,T=Fe-ot,W=ye+(Pe-ot),J=ct*F/D*at,ie=Ge*F/D*at;X.projectionMatrix.makePerspective(T,W,J,ie,at,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,fe=X.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),C.near=_.near=M.near=te,C.far=_.far=M.far=fe,(P!==C.near||L!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,L=C.far),C.layers.mask=X.layers.mask|6,M.layers.mask=C.layers.mask&3,_.layers.mask=C.layers.mask&5;let Pe=X.parent,Re=C.cameras;$(C,Pe);for(let $e=0;$e<Re.length;$e++)$(Re[$e],Pe);Re.length===2?Q(C,M,_):C.projectionMatrix.copy(M.projectionMatrix),H(X,C,Pe)};function H(X,te,fe){fe===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ws*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(X){return p[X]};let he=null;function ue(X,te){if(h=te.getViewerPose(l||o),m=te,h!==null){let fe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Pe=!1;fe.length!==C.cameras.length&&(C.cameras.length=0,Pe=!0);for(let F=0;F<fe.length;F++){let ct=fe[F],Ge=null;if(f!==null)Ge=f.getViewport(ct);else{let ne=d.getViewSubImage(u,ct);Ge=ne.viewport,F===0&&(e.setRenderTargetTextures(x,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(x))}let Oe=S[F];Oe===void 0&&(Oe=new Ut,Oe.layers.enable(F),Oe.viewport=new St,S[F]=Oe),Oe.matrix.fromArray(ct.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ct.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),F===0&&(C.matrix.copy(Oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pe===!0&&C.cameras.push(Oe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let F=d.getDepthInformation(fe[0]);F&&F.isValid&&F.texture&&g.init(F,s.renderState)}if(Re&&Re.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let F=0;F<fe.length;F++){let ct=fe[F].camera;if(ct){let Ge=p[ct];Ge||(Ge=new Br,p[ct]=Ge);let Oe=d.getCameraImage(ct);Ge.sourceTexture=Oe}}}}for(let fe=0;fe<E.length;fe++){let Pe=w[fe],Re=E[fe];Pe!==null&&Re!==void 0&&Re.update(Pe,te,l||o)}he&&he(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let Te=new zd;Te.setAnimationLoop(ue),this.setAnimationLoop=function(X){he=X},this.dispose=function(){}}},gs=new Pt,x3=new Ze;function y3(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,x=b.envMapRotation;y&&(g.envMap.value=y,gs.copy(x),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),g.envMapRotation.value.setFromMatrix4(x3.makeRotationFromEuler(gs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _3(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let x=y.program;n.uniformBlockBinding(b,x)}function l(b,y){let x=s[b.id];x===void 0&&(m(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(b,E);let w=e.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function h(b){let y=d();b.__bindingPointIndex=y;let x=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=s[b.id],x=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,R=x.length;w<R;w++){let U=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,_=U.length;M<_;M++){let S=U[M];if(f(S,w,M,E)===!0){let C=S.__offset,P=Array.isArray(S.value)?S.value:[S.value],L=0;for(let k=0;k<P.length;k++){let N=P[k],z=v(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,C+L,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,x,E){let w=b.value,R=y+"_"+x;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{let U=E[R];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return E[R]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function m(b){let y=b.uniforms,x=0,E=16;for(let R=0,U=y.length;R<U;R++){let M=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,S=M.length;_<S;_++){let C=M[_],P=Array.isArray(C.value)?C.value:[C.value];for(let L=0,k=P.length;L<k;L++){let N=P[L],z=v(N),O=x%E,ee=O%z.boundary,Q=O+ee;x+=ee,Q!==0&&E-Q<z.storage&&(x+=E-Q),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=z.storage}}}let w=x%E;return w>0&&(x+=E-w),b.__size=x,b.__cache={},this}function v(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vl=class{constructor(e={}){let{canvas:t=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Mn;let w=0,R=0,U=null,M=-1,_=null,S=new St,C=new St,P=null,L=new Je(0),k=0,N=t.width,z=t.height,O=1,ee=null,Q=null,$=new St(0,0,N,z),H=new St(0,0,N,z),he=!1,ue=new as,Te=!1,X=!1,te=new Ze,fe=new I,Pe=new St,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function kt(){return U===null?O:1}let F=n;function ct(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),F===null){let V="webgl2";if(F=ct(V,A),F===null)throw ct(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ge,Oe,ne,Fe,ye,Le,ot,at,D,T,W,J,ie,K,be,oe,Me,Ie,le,_e,ze,De,ve,Ye;function B(){Ge=new Og(F),Ge.init(),De=new m3(F,Ge),Oe=new Ig(F,Ge,e,De),ne=new f3(F,Ge),Oe.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),Fe=new Vg(F),ye=new e3,Le=new p3(F,Ge,ne,ye,Oe,De,Fe),ot=new Ug(x),at=new kg(x),D=new Ym(F),ve=new Rg(F,D),T=new Bg(F,D,Fe,ve),W=new Gg(F,T,D,Fe),le=new Hg(F,Oe,Le),oe=new Dg(ye),J=new Q2(x,ot,at,Ge,Oe,ve,oe),ie=new y3(x,ye),K=new n3,be=new l3(Ge),Ie=new Cg(x,ot,at,ne,W,f,c),Me=new u3(x,W,Oe),Ye=new _3(F,Fe,Oe,ne),_e=new Pg(F,Ge,Fe),ze=new zg(F,Ge,Fe),Fe.programs=J.programs,x.capabilities=Oe,x.extensions=Ge,x.properties=ye,x.renderLists=K,x.shadowMap=Me,x.state=ne,x.info=Fe}B();let ce=new lh(x,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(N,z,!1))},this.getSize=function(A){return A.set(N,z)},this.setSize=function(A,V,q=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,z=V,t.width=Math.floor(A*O),t.height=Math.floor(V*O),q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(N*O,z*O).floor()},this.setDrawingBufferSize=function(A,V,q){N=A,z=V,O=q,t.width=Math.floor(A*q),t.height=Math.floor(V*q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(S)},this.getViewport=function(A){return A.copy($)},this.setViewport=function(A,V,q,Z){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,V,q,Z),ne.viewport(S.copy($).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(H)},this.setScissor=function(A,V,q,Z){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,V,q,Z),ne.scissor(C.copy(H).multiplyScalar(O).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){ne.setScissorTest(he=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,q=!0){let Z=0;if(A){let G=!1;if(U!==null){let ae=U.texture.format;G=ae===Oa||ae===ka||ae===Fa}if(G){let ae=U.texture.type,xe=ae===ei||ae===Fn||ae===tr||ae===ir||ae===Ua||ae===La,Ae=Ie.getClearColor(),Se=Ie.getClearAlpha(),Be=Ae.r,Ve=Ae.g,Ne=Ae.b;xe?(m[0]=Be,m[1]=Ve,m[2]=Ne,m[3]=Se,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=Be,v[1]=Ve,v[2]=Ne,v[3]=Se,F.clearBufferiv(F.COLOR,0,v))}else Z|=F.COLOR_BUFFER_BIT}V&&(Z|=F.DEPTH_BUFFER_BIT),q&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ie.dispose(),K.dispose(),be.dispose(),ye.dispose(),ot.dispose(),at.dispose(),W.dispose(),ve.dispose(),Ye.dispose(),J.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Jn),ce.removeEventListener("sessionend",zh),Xi.stop()};function pe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Fe.autoReset,V=Me.enabled,q=Me.autoUpdate,Z=Me.needsUpdate,G=Me.type;B(),Fe.autoReset=A,Me.enabled=V,Me.autoUpdate=q,Me.needsUpdate=Z,Me.type=G}function re(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function se(A){let V=A.target;V.removeEventListener("dispose",se),Ce(V)}function Ce(A){We(A),ye.remove(A)}function We(A){let V=ye.get(A).programs;V!==void 0&&(V.forEach(function(q){J.releaseProgram(q)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,q,Z,G,ae){V===null&&(V=Re);let xe=G.isMesh&&G.matrixWorld.determinant()<0,Ae=pp(A,V,q,Z,G);ne.setMaterial(Z,xe);let Se=q.index,Be=1;if(Z.wireframe===!0){if(Se=T.getWireframeAttribute(q),Se===void 0)return;Be=2}let Ve=q.drawRange,Ne=q.attributes.position,et=Ve.start*Be,dt=(Ve.start+Ve.count)*Be;ae!==null&&(et=Math.max(et,ae.start*Be),dt=Math.min(dt,(ae.start+ae.count)*Be)),Se!==null?(et=Math.max(et,0),dt=Math.min(dt,Se.count)):Ne!=null&&(et=Math.max(et,0),dt=Math.min(dt,Ne.count));let Rt=dt-et;if(Rt<0||Rt===1/0)return;ve.setup(G,Z,Ae,q,Se);let yt,gt=_e;if(Se!==null&&(yt=D.get(Se),gt=ze,gt.setIndex(yt)),G.isMesh)Z.wireframe===!0?(ne.setLineWidth(Z.wireframeLinewidth*kt()),gt.setMode(F.LINES)):gt.setMode(F.TRIANGLES);else if(G.isLine){let ke=Z.linewidth;ke===void 0&&(ke=1),ne.setLineWidth(ke*kt()),G.isLineSegments?gt.setMode(F.LINES):G.isLineLoop?gt.setMode(F.LINE_LOOP):gt.setMode(F.LINE_STRIP)}else G.isPoints?gt.setMode(F.POINTS):G.isSprite&&gt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,Et=G._multiDrawCounts,rt=G._multiDrawCount,vn=Se?D.get(Se).bytesPerElement:1,ws=ye.get(Z).currentProgram.getUniforms();for(let xn=0;xn<rt;xn++)ws.setValue(F,"_gl_DrawID",xn),gt.render(ke[xn]/vn,Et[xn])}else if(G.isInstancedMesh)gt.renderInstances(et,Rt,G.count);else if(q.isInstancedBufferGeometry){let ke=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,ke);gt.renderInstances(et,Rt,Et)}else gt.render(et,Rt)};function vt(A,V,q){A.transparent===!0&&A.side===Vt&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,xo(A,V,q),A.side=Xn,A.needsUpdate=!0,xo(A,V,q),A.side=Vt):xo(A,V,q)}this.compile=function(A,V,q=null){q===null&&(q=A),p=be.get(q),p.init(V),y.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Z=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ae=G.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let Ae=ae[xe];vt(Ae,q,G),Z.add(Ae)}else vt(ae,q,G),Z.add(ae)}),p=y.pop(),Z},this.compileAsync=function(A,V,q=null){let Z=this.compile(A,V,q);return new Promise(G=>{function ae(){if(Z.forEach(function(xe){ye.get(xe).currentProgram.isReady()&&Z.delete(xe)}),Z.size===0){G(A);return}setTimeout(ae,10)}Ge.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let lt=null;function ai(A){lt&&lt(A)}function Jn(){Xi.stop()}function zh(){Xi.start()}let Xi=new zd;Xi.setAnimationLoop(ai),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(A){lt=A,ce.setAnimationLoop(A),A===null?Xi.stop():Xi.start()},ce.addEventListener("sessionstart",Jn),ce.addEventListener("sessionend",zh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(V),V=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,V,U),p=be.get(A,y.length),p.init(V),y.push(p),te.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ue.setFromProjectionMatrix(te,Wn,V.reversedDepth),X=this.localClippingEnabled,Te=oe.init(this.clippingPlanes,X),g=K.get(A,b.length),g.init(),b.push(g),ce.enabled===!0&&ce.isPresenting===!0){let ae=x.xr.getDepthSensingMesh();ae!==null&&Gl(ae,V,-1/0,x.sortObjects)}Gl(A,V,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ee,Q),$e=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,$e&&Ie.addToRenderList(g,A),this.info.render.frame++,Te===!0&&oe.beginShadows();let q=p.state.shadowsArray;Me.render(q,A,V),Te===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let ae=V.cameras;if(G.length>0)for(let xe=0,Ae=ae.length;xe<Ae;xe++){let Se=ae[xe];Hh(Z,G,A,Se)}$e&&Ie.render(A);for(let xe=0,Ae=ae.length;xe<Ae;xe++){let Se=ae[xe];Vh(g,A,Se,Se.viewport)}}else G.length>0&&Hh(Z,G,A,V),$e&&Ie.render(A),Vh(g,A,V);U!==null&&R===0&&(Le.updateMultisampleRenderTarget(U),Le.updateRenderTargetMipmap(U)),A.isScene===!0&&A.onAfterRender(x,A,V),ve.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],Te===!0&&oe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Gl(A,V,q,Z){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ue.intersectsSprite(A)){Z&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let xe=W.update(A),Ae=A.material;Ae.visible&&g.push(A,xe,Ae,q,Pe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ue.intersectsObject(A))){let xe=W.update(A),Ae=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Pe.copy(xe.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(Ae)){let Se=xe.groups;for(let Be=0,Ve=Se.length;Be<Ve;Be++){let Ne=Se[Be],et=Ae[Ne.materialIndex];et&&et.visible&&g.push(A,xe,et,q,Pe.z,Ne)}}else Ae.visible&&g.push(A,xe,Ae,q,Pe.z,null)}}let ae=A.children;for(let xe=0,Ae=ae.length;xe<Ae;xe++)Gl(ae[xe],V,q,Z)}function Vh(A,V,q,Z){let G=A.opaque,ae=A.transmissive,xe=A.transparent;p.setupLightsView(q),Te===!0&&oe.setGlobalState(x.clippingPlanes,q),Z&&ne.viewport(S.copy(Z)),G.length>0&&vo(G,V,q),ae.length>0&&vo(ae,V,q),xe.length>0&&vo(xe,V,q),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Hh(A,V,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Lt(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?nr:ei,minFilter:wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ae=p.state.transmissionRenderTarget[Z.id],xe=Z.viewport||S;ae.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let Ae=x.getRenderTarget(),Se=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();x.setRenderTarget(ae),x.getClearColor(L),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),$e&&Ie.render(q);let Ve=x.toneMapping;x.toneMapping=vi;let Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Te===!0&&oe.setGlobalState(x.clippingPlanes,Z),vo(A,q,Z),Le.updateMultisampleRenderTarget(ae),Le.updateRenderTargetMipmap(ae),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let dt=0,Rt=V.length;dt<Rt;dt++){let yt=V[dt],gt=yt.object,ke=yt.geometry,Et=yt.material,rt=yt.group;if(Et.side===Vt&&gt.layers.test(Z.layers)){let vn=Et.side;Et.side=jt,Et.needsUpdate=!0,Gh(gt,q,Z,ke,Et,rt),Et.side=vn,Et.needsUpdate=!0,et=!0}}et===!0&&(Le.updateMultisampleRenderTarget(ae),Le.updateRenderTargetMipmap(ae))}x.setRenderTarget(Ae,Se,Be),x.setClearColor(L,k),Ne!==void 0&&(Z.viewport=Ne),x.toneMapping=Ve}function vo(A,V,q){let Z=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ae=A.length;G<ae;G++){let xe=A[G],Ae=xe.object,Se=xe.geometry,Be=xe.group,Ve=xe.material;Ve.allowOverride===!0&&Z!==null&&(Ve=Z),Ae.layers.test(q.layers)&&Gh(Ae,V,q,Se,Ve,Be)}}function Gh(A,V,q,Z,G,ae){A.onBeforeRender(x,V,q,Z,G,ae),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(x,V,q,Z,A,ae),G.transparent===!0&&G.side===Vt&&G.forceSinglePass===!1?(G.side=jt,G.needsUpdate=!0,x.renderBufferDirect(q,V,Z,G,A,ae),G.side=Xn,G.needsUpdate=!0,x.renderBufferDirect(q,V,Z,G,A,ae),G.side=Vt):x.renderBufferDirect(q,V,Z,G,A,ae),A.onAfterRender(x,V,q,Z,G,ae)}function xo(A,V,q){V.isScene!==!0&&(V=Re);let Z=ye.get(A),G=p.state.lights,ae=p.state.shadowsArray,xe=G.state.version,Ae=J.getParameters(A,G.state,ae,V,q),Se=J.getProgramCacheKey(Ae),Be=Z.programs;Z.environment=A.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(A.isMeshStandardMaterial?at:ot).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",se),Be=new Map,Z.programs=Be);let Ve=Be.get(Se);if(Ve!==void 0){if(Z.currentProgram===Ve&&Z.lightsStateVersion===xe)return Xh(A,Ae),Ve}else Ae.uniforms=J.getUniforms(A),A.onBeforeCompile(Ae,x),Ve=J.acquireProgram(Ae,Se),Be.set(Se,Ve),Z.uniforms=Ae.uniforms;let Ne=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=oe.uniform),Xh(A,Ae),Z.needsLights=gp(A),Z.lightsStateVersion=xe,Z.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.lightProbe.value=G.state.probe,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.directionalShadowMap.value=G.state.directionalShadowMap,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotShadowMap.value=G.state.spotShadowMap,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMap.value=G.state.pointShadowMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Ve,Z.uniformsList=null,Ve}function Wh(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=cr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Xh(A,V){let q=ye.get(A);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function pp(A,V,q,Z,G){V.isScene!==!0&&(V=Re),Le.resetTextureUnits();let ae=V.fog,xe=Z.isMeshStandardMaterial?V.environment:null,Ae=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:is,Se=(Z.isMeshStandardMaterial?at:ot).get(Z.envMap||xe),Be=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!q.morphAttributes.position,et=!!q.morphAttributes.normal,dt=!!q.morphAttributes.color,Rt=vi;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=x.toneMapping);let yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=yt!==void 0?yt.length:0,ke=ye.get(Z),Et=p.state.lights;if(Te===!0&&(X===!0||A!==_)){let on=A===_&&Z.id===M;oe.setState(Z,A,on)}let rt=!1;Z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Et.state.version||ke.outputColorSpace!==Ae||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Se||Z.fog===!0&&ke.fog!==ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==oe.numPlanes||ke.numIntersection!==oe.numIntersection)||ke.vertexAlphas!==Be||ke.vertexTangents!==Ve||ke.morphTargets!==Ne||ke.morphNormals!==et||ke.morphColors!==dt||ke.toneMapping!==Rt||ke.morphTargetsCount!==gt)&&(rt=!0):(rt=!0,ke.__version=Z.version);let vn=ke.currentProgram;rt===!0&&(vn=xo(Z,V,G));let ws=!1,xn=!1,vr=!1,At=vn.getUniforms(),Cn=ke.uniforms;if(ne.useProgram(vn.program)&&(ws=!0,xn=!0,vr=!0),Z.id!==M&&(M=Z.id,xn=!0),ws||_!==A){ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(F,"projectionMatrix",A.projectionMatrix),At.setValue(F,"viewMatrix",A.matrixWorldInverse);let un=At.map.cameraPosition;un!==void 0&&un.setValue(F,fe.setFromMatrixPosition(A.matrixWorld)),Oe.logarithmicDepthBuffer&&At.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,xn=!0,vr=!0)}if(G.isSkinnedMesh){At.setOptional(F,G,"bindMatrix"),At.setOptional(F,G,"bindMatrixInverse");let on=G.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),At.setValue(F,"boneTexture",on.boneTexture,Le))}G.isBatchedMesh&&(At.setOptional(F,G,"batchingTexture"),At.setValue(F,"batchingTexture",G._matricesTexture,Le),At.setOptional(F,G,"batchingIdTexture"),At.setValue(F,"batchingIdTexture",G._indirectTexture,Le),At.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&At.setValue(F,"batchingColorTexture",G._colorsTexture,Le));let Rn=q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&le.update(G,q,vn),(xn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,At.setValue(F,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Cn.envMap.value=Se,Cn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Cn.envMapIntensity.value=V.environmentIntensity),xn&&(At.setValue(F,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&mp(Cn,vr),ae&&Z.fog===!0&&ie.refreshFogUniforms(Cn,ae),ie.refreshMaterialUniforms(Cn,Z,O,z,p.state.transmissionRenderTarget[A.id]),cr.upload(F,Wh(ke),Cn,Le)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(cr.upload(F,Wh(ke),Cn,Le),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(F,"center",G.center),At.setValue(F,"modelViewMatrix",G.modelViewMatrix),At.setValue(F,"normalMatrix",G.normalMatrix),At.setValue(F,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let on=Z.uniformsGroups;for(let un=0,Wl=on.length;un<Wl;un++){let qi=on[un];Ye.update(qi,vn),Ye.bind(qi,vn)}}return vn}function mp(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function gp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(A,V,q){let Z=ye.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=V,ye.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let q=ye.get(A);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let vp=F.createFramebuffer();this.setRenderTarget=function(A,V=0,q=0){U=A,w=V,R=q;let Z=!0,G=null,ae=!1,xe=!1;if(A){let Se=ye.get(A);if(Se.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Se.__webglFramebuffer===void 0)Le.setupRenderTarget(A);else if(Se.__hasExternalTextures)Le.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&ye.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);let Ve=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[V])?G=Ve[V][q]:G=Ve[V],ae=!0):A.samples>0&&Le.useMultisampledRTT(A)===!1?G=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?G=Ve[q]:G=Ve,S.copy(A.viewport),C.copy(A.scissor),P=A.scissorTest}else S.copy($).multiplyScalar(O).floor(),C.copy(H).multiplyScalar(O).floor(),P=he;if(q!==0&&(G=vp),ne.bindFramebuffer(F.FRAMEBUFFER,G)&&Z&&ne.drawBuffers(A,G),ne.viewport(S),ne.scissor(C),ne.setScissorTest(P),ae){let Se=ye.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,q)}else if(xe){let Se=V;for(let Be=0;Be<A.textures.length;Be++){let Ve=ye.get(A.textures[Be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,q,Se)}}else if(A!==null&&q!==0){let Se=ye.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(A,V,q,Z,G,ae,xe,Ae=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){ne.bindFramebuffer(F.FRAMEBUFFER,Se);try{let Be=A.textures[Ae],Ve=Be.format,Ne=Be.type;if(!Oe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Z&&q>=0&&q<=A.height-G&&(A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae),F.readPixels(V,q,Z,G,De.convert(Ve),De.convert(Ne),ae))}finally{let Be=U!==null?ye.get(U).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,V,q,Z,G,ae,xe,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(V>=0&&V<=A.width-Z&&q>=0&&q<=A.height-G){ne.bindFramebuffer(F.FRAMEBUFFER,Se);let Be=A.textures[Ae],Ve=Be.format,Ne=Be.type;if(!Oe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,ae.byteLength,F.STREAM_READ),A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae),F.readPixels(V,q,Z,G,De.convert(Ve),De.convert(Ne),0);let dt=U!==null?ye.get(U).__webglFramebuffer:null;ne.bindFramebuffer(F.FRAMEBUFFER,dt);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cd(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ae),F.deleteBuffer(et),F.deleteSync(Rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,q=0){let Z=Math.pow(2,-q),G=Math.floor(A.image.width*Z),ae=Math.floor(A.image.height*Z),xe=V!==null?V.x:0,Ae=V!==null?V.y:0;Le.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,xe,Ae,G,ae),ne.unbindTexture()};let xp=F.createFramebuffer(),yp=F.createFramebuffer();this.copyTextureToTexture=function(A,V,q=null,Z=null,G=0,ae=null){ae===null&&(G!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=G,G=0):ae=0);let xe,Ae,Se,Be,Ve,Ne,et,dt,Rt,yt=A.isCompressedTexture?A.mipmaps[ae]:A.image;if(q!==null)xe=q.max.x-q.min.x,Ae=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,Ve=q.min.y,Ne=q.isBox3?q.min.z:0;else{let Rn=Math.pow(2,-G);xe=Math.floor(yt.width*Rn),Ae=Math.floor(yt.height*Rn),A.isDataArrayTexture?Se=yt.depth:A.isData3DTexture?Se=Math.floor(yt.depth*Rn):Se=1,Be=0,Ve=0,Ne=0}Z!==null?(et=Z.x,dt=Z.y,Rt=Z.z):(et=0,dt=0,Rt=0);let gt=De.convert(V.format),ke=De.convert(V.type),Et;V.isData3DTexture?(Le.setTexture3D(V,0),Et=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Le.setTexture2DArray(V,0),Et=F.TEXTURE_2D_ARRAY):(Le.setTexture2D(V,0),Et=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let rt=F.getParameter(F.UNPACK_ROW_LENGTH),vn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ws=F.getParameter(F.UNPACK_SKIP_PIXELS),xn=F.getParameter(F.UNPACK_SKIP_ROWS),vr=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne);let At=A.isDataArrayTexture||A.isData3DTexture,Cn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Rn=ye.get(A),on=ye.get(V),un=ye.get(Rn.__renderTarget),Wl=ye.get(on.__renderTarget);ne.bindFramebuffer(F.READ_FRAMEBUFFER,un.__webglFramebuffer),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,Wl.__webglFramebuffer);for(let qi=0;qi<Se;qi++)At&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,G,Ne+qi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(V).__webglTexture,ae,Rt+qi)),F.blitFramebuffer(Be,Ve,xe,Ae,et,dt,xe,Ae,F.DEPTH_BUFFER_BIT,F.NEAREST);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||ye.has(A)){let Rn=ye.get(A),on=ye.get(V);ne.bindFramebuffer(F.READ_FRAMEBUFFER,xp),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,yp);for(let un=0;un<Se;un++)At?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,G,Ne+un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,G),Cn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,ae,Rt+un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,ae),G!==0?F.blitFramebuffer(Be,Ve,xe,Ae,et,dt,xe,Ae,F.COLOR_BUFFER_BIT,F.NEAREST):Cn?F.copyTexSubImage3D(Et,ae,et,dt,Rt+un,Be,Ve,xe,Ae):F.copyTexSubImage2D(Et,ae,et,dt,Be,Ve,xe,Ae);ne.bindFramebuffer(F.READ_FRAMEBUFFER,null),ne.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Cn?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Et,ae,et,dt,Rt,xe,Ae,Se,gt,ke,yt.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,ae,et,dt,Rt,xe,Ae,Se,gt,yt.data):F.texSubImage3D(Et,ae,et,dt,Rt,xe,Ae,Se,gt,ke,yt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ae,et,dt,xe,Ae,gt,ke,yt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ae,et,dt,yt.width,yt.height,gt,yt.data):F.texSubImage2D(F.TEXTURE_2D,ae,et,dt,xe,Ae,gt,ke,yt);F.pixelStorei(F.UNPACK_ROW_LENGTH,rt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ws),F.pixelStorei(F.UNPACK_SKIP_ROWS,xn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vr),ae===0&&V.generateMipmaps&&F.generateMipmap(Et),ne.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&Le.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Le.setTextureCube(A,0):A.isData3DTexture?Le.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Le.setTexture2DArray(A,0):Le.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){w=0,R=0,U=null,ne.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Xd={type:"change"},uh={type:"start"},Yd={type:"end"},yl=new Di,qd=new ln,M3=Math.cos(70*we.DEG2RAD),Wt=new I,fn=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hh=1e-6,_l=class extends jr{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new bt,this._lastTargetPosition=new I,this._quat=new bt().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new er,this._sphericalDelta=new er,this._scale=1,this._panOffset=new I,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new I,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=S3.bind(this),this._onPointerDown=b3.bind(this),this._onPointerUp=w3.bind(this),this._onContextMenu=I3.bind(this),this._onMouseWheel=A3.bind(this),this._onKeyDown=C3.bind(this),this._onTouchStart=R3.bind(this),this._onTouchMove=P3.bind(this),this._onMouseDown=T3.bind(this),this._onMouseMove=E3.bind(this),this._interceptControlDown=D3.bind(this),this._interceptControlUp=U3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xd),this.update(),this.state=pt.NONE}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Wt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(yl.origin.copy(this.object.position),yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yl.direction))<M3?this.object.lookAt(this.target):(qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),yl.intersectPlane(qd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hh||this._lastTargetPosition.distanceToSquared(this.target)>hh?(this.dispatchEvent(Xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fn/60*this.autoRotateSpeed*e:fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wt.copy(s).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function b3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function S3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function w3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yd),this.state=pt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function T3(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pt.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(uh)}function E3(i){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function A3(i){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(i.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Yd))}function C3(i){this.enabled!==!1&&this._handleKeyDown(i)}function R3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=pt.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pt.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(uh)}function P3(i){switch(this._trackPointer(i),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pt.NONE}}function I3(i){this.enabled!==!1&&i.preventDefault()}function D3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dh=new Map;function Zd(i,[e,t,,,n]){if(dh.has(i))return dh.get(i);let s=document.createElement("canvas"),r=Math.round(500*n),o=500;s.width=r,s.height=o;let a=s.getContext("2d"),c=i,l=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,h="#192f40",d="#fff5da";function u(S,C,P,L,k){a.fillStyle=k,a.fillRect(S,C,P,L)}function f(S,C,P,L){a.fillStyle=L,a.beginPath(),a.arc(S,C,P,0,2*Math.PI),a.fill()}function m(S,C){a.fillStyle=C,a.fill(new Path2D(S))}function v(...S){let C=a.createLinearGradient(0,0,0,460);S.forEach((P,L)=>C.addColorStop(L/(S.length-1),P)),u(0,0,r,o,C)}function g(S,C,P,L,k,N="Georgia",z="left",O=r-60){a.textAlign=z,a.fillStyle=k,a.font="bold "+L+"px "+N,a.fillText(S,C,P,O)}function p(S,C,P,L=1){let k="M0 500",N=l()*90,z=0;for(let O=0;O<r+6;O+=5)z=.8*z+l()*L*6-L*3,k+=" L"+O+" "+(S+C*(.46*Math.sin(O/82+N)+.28*Math.sin(O/28+N*2)+.14*Math.sin(O/12+N))+z);m(k+" V500Z",P)}function b(S,C,P,L){u(S-P*.016,C-P,P*.032,P,L);for(let k=0;k<8;k++){let N=C-P+P*k*.104,z=P*(.055+k*.02);m("M"+S+" "+(N-.09*P)+"l"+z+" "+.21*P+" -"+z+" -"+.02*P+" -"+z+" "+.02*P+"Z",L)}}function y(){v("#060d21","#1f3154","#5c7088");for(let z=0;z<620;z++)f(r*l(),l()*o,l()**3*1.6,"#fff9");let S=["#d1c6be","#b6a495","#ffc872","#eee1c0","#cc6039","#d29263","#edd18d","#63d6dc","#4a77ed","#cab294"],C=i===500?497:384,P=i===500?372:221,L=i===500?248:i===506?111:154,k=()=>{a.beginPath(),a.ellipse(C,P,244,42,-.32,0,Math.PI*2),a.strokeStyle="#ebd3a9",a.lineWidth=21,a.stroke(),a.lineWidth=4,a.strokeStyle="#9b8560",a.stroke()};if(i===506&&k(),a.save(),f(C,P,L,S[i-500]),a.clip(),[500,501,503,509].includes(i))for(let z=0;z<740;z++){let O=C+(l()-.5)*345,ee=P+(l()-.5)*335,Q=l()**4*17+.8;f(O,ee,Q,"#fff3"),f(O-1,ee+2,Q,"#10051136")}else for(let z=0;z<74;z++){let O=P+(l()-.5)*340;m("M148 "+O+" q92 -24 209 1 t202 -6 v"+l()**3*17+" Q292 "+(O+9)+" 148 "+O,l()>.5?"#94422932":"#ffffff33")}let N=a.createRadialGradient(C-89,P-81,10,C-53,P-42,L+65);if(N.addColorStop(0,"#fff7"),N.addColorStop(.46,"#fff0"),N.addColorStop(.82,"#08051bba"),N.addColorStop(1,"#0a0c1e"),f(C,P,L,N),a.restore(),i===506&&(a.save(),a.clip(new Path2D("M100 319L679 130V425H100Z")),k(),a.restore()),i===500){f(105,124,44,"#7ecff3"),f(119,133,40,"#10233c"),m("M410 94H458V113H410Z M448 96H522V112H448Z M462 96V63H501V96Z","#e4c581"),m("M419 111L400 149H406L426 111Z M510 110L541 138H535L503 110Z",d),g("XX",69,360,96,"#ffda92");return}if(i!==509){a.save(),a.translate(147,i%2?279:145),a.rotate(.28*(i%5-2));for(let z of[-89,17]){u(z,0,74,29,"#cfdfdf");for(let O=0;O<8;O++)u(z+2+9*O,2,7.5,25,"#385fa0")}u(-18,-5,36,38,"#cb8944"),u(-13,0,19,30,"#fece6e"),m("M-42 -32Q0 19 42 -32Z","#d5d8d5"),u(-2,-54,4,32,"#eef0df"),a.restore()}}function x(){let S=i-510,C=[194,190,229,130,202][S],P=[158,190,110,176,196][S];v(["#2585b8","#52638a","#829dc0","#28849c","#736c91"][S],"#ffe4ae","#add4db"),f(88+S*44,134,54,"#fff0bb"),p(282,36,"#636d81"),u(0,288,r,160,"#256680");for(let N=0;N<172;N++)u(l()*r,l()*125+286,l()*46,l()*2,"#f8fcff88");p(331,41,"#67675a"),p(355,40,"#203c49"),a.save(),a.translate(C,P);let L=323-P,k=S===1?55:S===4?72:36;m("M-21 0H21L"+k+" "+L+" H-"+k+"Z","#fff8dc"),m("M4 0H21L"+k+" "+L+" H6Z","#a0aab0");for(let N=30;N<L-10;N+=38)u(-1,N,8,15,h);u(-25,-38,50,38,h),u(-16,-33,30,20,"#ffd179"),u(-33,-6,66,9,h),m("M-33 -37L0 -61L33 -37Z",S===0?"#b6382c":h),u(-2,-71,4,23,h),a.restore(),u(C-77,272,54,50,d),m("M"+(C-87)+" 275l34 -27 36 27Z","#984633");for(let N=0;N<48;N++){let z=l()*r;S>0&&S<4&&Math.abs(z-C)>85&&b(z,370,l()*128+44,N%2?h:"#205058")}p(393,15,h)}function E(){let S=i-515,C=S>=3,P=C?"#542e4a":"#183444";if(v(["#2e7b95","#16355f","#78adc3","#6f4573","#397cc6","#a43455"][S],C?"#ffd383":"#c3e3e5","#fff3cf"),f(111+77*S,130,58,"#fff0b7"),p(224,68,C?"#d48054":"#7199ae"),p(256,51,C?"#a95848":"#42738a"),S===1&&(m("M0 305L127 226 202 205 299 123 326 112 350 79 410 85 448 121 520 199 690 315Z","#416484"),m("M124 231L296 120 320 116 350 79 410 85 463 149 516 199 433 139 460 187 392 147 412 197 364 137 289 221 319 149 216 240 243 183Z","#fffef3")),S===2&&(m("M0 216L78 143 117 184 218 69 281 153 320 130 416 226 518 110 611 165 690 88V334H0Z","#fff5ed"),p(212,46,"#92c7d8"),p(264,34,"#367690")),S===3&&(m("M0 200H170L218 257H291L324 342H0Z M460 318L508 201H556L561 178H690V362Z","#c45433"),m("M0 243H202L218 257H0Z M500 220H690V245H495Z","#ffb560")),S===4&&m("M40 326L115 124 149 105 285 77 406 76 468 155 540 326H419Q257 -46 143 326Z","#b44827"),!C){u(0,285,r,130,"#529ea6");for(let L=0;L<390;L++)u(l()*r,l()*120+289,l()*64,1.3,"#fffcdf77")}if(p(355,55,C?"#963f35":"#225564"),S===2&&(m("M0 284L53 302 94 281 194 305 355 347 376 392H0Z","#c5e9e8"),m("M430 288L501 313 523 260 631 311 690 290V414H523Z","#9ad8e0")),S===0||S===1)for(let L=0;L<80;L++){let k=l()*r;b(k,400,l()*Math.abs(k-332)*.63+21,P)}p(391,39,P)}function w(){let S=i-521;if(v(["#3478a0","#516b8d","#1c7292","#167885","#754263","#00a2a0","#1c618e","#824e75"][S],"#ffcf8b","#ed7051"),f(550-44*S,171,58,"#fff1b0"),p(243,S<4?20:86,"#b45943"),p(270,28,"#804443"),u(0,278,r,153,S<4?"#a19752":"#dc8348"),S===1){m("M152 272 C230 -30 426 -30 508 272 H478 C420 -2 242 -2 183 272Z","#fff0c3");for(let P=0;P<46;P++){let L=20+l()*100;u(P*16,278-L,15,L,h)}}S===6&&m("M0 280L120 207L135 122H194L239 265H415L470 173H552L608 275Z","#944036"),S===7&&u(0,254,370,170,"#327788");let C=S%2;a.save(),C&&(a.translate(r,0),a.scale(-1,1)),m("M0 412Q400 347 374 316T343 277H361Q402 283 450 317T405 415Z","#fff0b3"),m("M0 412Q419 347 378 316T347 277H357Q398 283 440 317T396 415Z","#313a47"),m("M174 407Q441 338 398 313Q470 345 212 407Z","#ffc64c");for(let P=1;P<13;P++){let L=P*P*.93,k=461+L*1.4;u(k,277-L*.95,L*.049,L*1.57,h),u(k-.13*L,277-.77*L,L*.31,L*.046,h)}if(a.restore(),S===2||S===4){let P=S===2?547:120;u(P-20,179,40,152,"#efcc86"),m("M"+(P-65)+" 78h130v108h-130Z","#b63130"),g(S===2?"GAS":"CAF\xC9",P,150,42,d,"Arial","center")}if((S===3||S===5)&&(a.save(),a.translate(S===3?184:148,146),a.rotate(-.14),u(-11,15,22,212,h),u(-109,-47,218,97,"#473044"),a.strokeStyle="#efad5e",a.lineWidth=5,a.strokeRect(-104,-42,208,87),g(S===3?"MOTEL":"DINER",0,21,50,"#ffcab8","Arial","center"),a.restore()),S===7)for(let[P,L]of[[117,94],[220,144]]){u(P,L,12,380-L,h);for(let k=0;k<8;k++)a.save(),a.translate(P+6,L),a.rotate(k*.76),m("M0 0Q37 -46 92 15Q30 -8 0 0Z",h),a.restore()}a.save(),a.translate(C?542:135,S>1?263:166),S>1&&a.scale(.63,.63),u(-8,0,16,204,h),m("M-92 -62L-65 -92Q-36 -78 0 -94Q36 -78 65 -92L92 -62Q74 -34 83 6Q101 68 0 99Q-101 68 -83 6Q-74 -34 -92 -62Z","#fff4ce"),g("R O U T E",0,-40,23,h,"Arial","center"),u(-73,-30,146,4,h),g("66",0,56,98,h,"Arial","center"),a.restore()}u(0,0,r,o,"#fdfbed"),a.save(),a.beginPath(),a.rect(18,18,r-36,o-36),a.clip(),i<510?y():i<515?x():i<521?E():w();let R=i>=521?e.replace(" \xB7 ","   /   "):e.split(" \xB7 ")[0];u(0,406,r,o,h),u(0,406,r,3,"#dda95a"),g(R,31,454,34,d,"Georgia","left",r*.58),g("USA  "+t,r-32,454,25,d,"Arial","right",r*.28),a.restore();let U=a.getImageData(0,0,r,o),M=U.data;for(let S=0;S<M.length;S+=4){let C=(l()-.5)*18+(l()-.5)*11;M[S]+=C,M[S+1]+=C,M[S+2]+=C}a.putImageData(U,0,0),a.globalCompositeOperation="destination-out";for(let S=0;S<r;S+=15)f(S,0,4.8,h),f(S,o,4.8,h);for(let S=0;S<o;S+=15)f(0,S,4.8,h),f(r,S,4.8,h);let _=s.toDataURL("image/webp",.91);return dh.set(i,_),_}var ys=[{title:"U.S. \xB7 1846\u20131898",cloth:"#a71122",dark:!0,pages:[[[2,7,8,9],[10,12,15,24,25],[29,30,31,32],[33,34,35,37],[42,43,44,45,48]],[[50,51,52,53,54],[59,60,65,67],[68,69,73],[75,76,77],[78,79,80]],[[81,82,83],[84,85,86],[87,88,89],[90,92,94],[95,97,98,99,100]],[[101,105,106],[108,119,110],[120,112,122],[114,123,116]]]},{title:"U.S. \xB7 1901\u20131941",cloth:"#00734d",dark:!1,pages:[[[128,129,130],[131,132,133],[143,140,141,142],[147,148],[149,150,151,152]],[[154,155,156],[162,163,164,165],[170,172,171],[188,189],[190,191]],[[179,178,181,183],[185,184],[192,193,194],[195,201,202],[198,199,200]],[[205,206,210],[215,216,217],[218,219,220],[221,222,223,224],[230,231,232],[235,238]]]},{title:"U.S. \xB7 1950\u20132026",cloth:"#164a96",dark:!0,pages:[[[246,253,254],[255,256,251],[248,249,250],[260,271,273],[262,263,265]],[[272,267,268],[270,274,275],[277,278,500],[501,502,503]],[[504,505,506],[507,508,509],[510,511,512,513,514],[515,516,517]],[[518,519,520],[521,522,523],[524,525],[526,527,528]]]},{title:"Around the world",cloth:"#24252b",dark:!0,pages:[[[319,320,321,322],[324,325,327],[328,329,330],[350,351],[352,401,402]],[[403,384,385,386,387],[388,390,391,392],[393,381,382,383],[379,380,405],[406,404,355]],[[357,358,359,360],[361,362],[363,364],[353,354,356],[366,367,368]],[[365,369,370],[371,372,373,374],[375,376,377,378],[344,345,346],[347,348,349]]]},{title:"Former countries",cloth:"#92182a",dark:!1,pages:[[[341,413,414],[333,334,335],[336,337,338],[339,340,342],[415,416,326]],[[300,301,302],[303,304,305],[394,395,396],[397,398,399,400]],[[306,307,308,309],[418,417,311],[310,343],[312,313],[331,332]],[[407,408,409],[410,411,412],[315,316],[318,317]]]}],lo={2:["Providence postmaster\u2019s provisional","5\xA2",1846,"United States",1.3722],7:["Benjamin Franklin","5\xA2",1847,"United States",.7921],8:["Benjamin Franklin","5\xA2",1847,"United States",.7624],9:["George Washington","10\xA2",1847,"United States",.7947],10:["Benjamin Franklin","1\xA2",1851,"United States",.7585],12:["Benjamin Franklin","1\xA2",1851,"United States",.7867],15:["George Washington","3\xA2",1851,"United States",.7969],24:["Andrew Jackson","2\xA2",1863,"United States",.8203],25:["Abraham Lincoln","15\xA2",1866,"United States",.8161],29:["Horse and rider","2\xA2",1869,"United States",.9975],30:["Locomotive","3\xA2",1869,"United States",1],31:["George Washington","6\xA2",1869,"United States",1.0061],32:["Shield and eagle","10\xA2",1869,"United States",1.0313],33:["S.S. Adriatic","12\xA2",1869,"United States",1.01],34:["Landing of Columbus","15\xA2",1869,"United States",1.0154],35:["Declaration of Independence","24\xA2",1869,"United States",1.0092],37:["Abraham Lincoln","90\xA2",1869,"United States",.988],42:["Benjamin Franklin","1\xA2","1870s","United States",.8052],43:["Andrew Jackson","2\xA2","1870s","United States",.8389],44:["Andrew Jackson","2\xA2","1870s","United States",.8503],45:["George Washington","3\xA2","1870s","United States",.8375],48:["Edwin M. Stanton","7\xA2","1870s","United States",.8224],50:["Thomas Jefferson","10\xA2","1870s","United States",.7911],51:["Winfield Scott","24\xA2","1870s","United States",.8197],52:["Alexander Hamilton","30\xA2","1870s","United States",.8224],53:["Alexander Hamilton","30\xA2","1870s","United States",.8503],54:["Oliver Hazard Perry","90\xA2","1870s","United States",.8117],59:["Abraham Lincoln","6\xA2","1870s","United States",.8143],60:["Edwin M. Stanton","7\xA2","1870s","United States",.8091],65:["George Washington","2\xA2",1883,"United States",.8547],67:["George Washington","2\xA2",1887,"United States",.8039],68:["Benjamin Franklin","1\xA2",1890,"United States",.8475],69:["George Washington","2\xA2",1890,"United States",.885],73:["Daniel Webster","10\xA2",1890,"United States",.8897],75:["Columbus in sight of land","1\xA2",1893,"United States",1.4493],76:["Landing of Columbus","2\xA2",1893,"United States",1.4327],77:["Flagship of Columbus","3\xA2",1893,"United States",1.4205],78:["Fleet of Columbus","4\xA2",1893,"United States",1.4205],79:["Columbus seeking aid","5\xA2",1893,"United States",1.4493],80:["Welcome in Barcelona","6\xA2",1893,"United States",1.4286],81:["Restored to favor","8\xA2",1893,"United States",1.4245],82:["At the Spanish court","10\xA2",1893,"United States",1.4881],83:["Announcing the discovery","15\xA2",1893,"United States",1.5106],84:["La R\xE1bida","30\xA2",1893,"United States",1.4749],85:["Recall of Columbus","50\xA2",1893,"United States",1.4409],86:["Isabella pledging her jewels","$1",1893,"United States",1.4409],87:["Columbus in chains","$2",1893,"United States",1.5244],88:["The third voyage","$3",1893,"United States",1.4925],89:["Isabella and Columbus","$4",1893,"United States",1.4837],90:["Christopher Columbus","$5",1893,"United States",1.4925],92:["Flagship of Columbus","3\xA2",1893,"United States",1.4925],94:["At the Spanish court","10\xA2",1893,"United States",1.4827],95:["Benjamin Franklin","1\xA2",1894,"United States",.8881],97:["George Washington","2\xA2",1894,"United States",.8621],98:["Andrew Jackson","3\xA2",1894,"United States",.8895],99:["James Garfield","6\xA2",1894,"United States",.9031],100:["William T. Sherman","8\xA2",1894,"United States",.8811],101:["Daniel Webster","10\xA2",1894,"United States",.8594],105:["Benjamin Franklin","1\xA2",1898,"United States",.8489],106:["Abraham Lincoln","4\xA2",1898,"United States",.8979],108:["Marquette on the Mississippi","1\xA2",1898,"United States",1.4761],119:["Farming in the West","2\xA2",1898,"United States",1.4834],110:["Buffalo hunt","4\xA2",1898,"United States",1.4943],120:["Fr\xE9mont in the Rockies","5\xA2",1898,"United States",1.5152],112:["Guarding the wagon train","8\xA2",1898,"United States",1.4933],122:["Hardships of emigration","10\xA2",1898,"United States",1.5023],114:["Western mining","50\xA2",1898,"United States",1.5067],123:["Western cattle in storm","$1",1898,"United States",1.4837],116:["Mississippi River bridge","$2",1898,"United States",1.5082],128:["Fast lake navigation","1\xA2",1901,"United States",1.3101],129:["Fast express","2\xA2",1901,"United States",1.3115],130:["Automobile","4\xA2",1901,"United States",1.3169],131:["Niagara Falls bridge","5\xA2",1901,"United States",1.3333],132:["Sault Ste. Marie locks","8\xA2",1901,"United States",1.3075],133:["Fast ocean navigation","10\xA2",1901,"United States",1.3101],143:["Benjamin Harrison","13\xA2",1902,"United States",.8633],140:["Ulysses S. Grant","4\xA2",1903,"United States",.8622],141:["Abraham Lincoln","5\xA2",1903,"United States",.8937],142:["Daniel Webster","10\xA2",1903,"United States",.85],147:["George Washington \xB7 Plate strip","2\xA2",1903,"United States",1.8436],148:["Robert Livingston","1\xA2",1904,"United States",1.4164],149:["Thomas Jefferson","2\xA2",1904,"United States",1.4164],150:["James Monroe","3\xA2",1904,"United States",1.3889],151:["William McKinley","5\xA2",1904,"United States",1.3928],152:["Louisiana Purchase","10\xA2",1904,"United States",1.4451],154:["John Smith","1\xA2",1907,"United States",1.2853],155:["Founding of Jamestown","2\xA2",1907,"United States",1.269],156:["Pocahontas","5\xA2",1907,"United States",1.3624],162:["Benjamin Franklin","1\xA2",1908,"United States",.9066],163:["George Washington","2\xA2",1908,"United States",.9016],164:["George Washington","3\xA2",1908,"United States",.8992],165:["George Washington","15\xA2",1908,"United States",.8824],170:["Abraham Lincoln","2\xA2",1909,"United States",.8772],172:["George Washington","1\xA2",1912,"United States",.8897],171:["Parcel post \xB7 Postal clerk","1\xA2",1913,"United States",1.4793],188:["Vasco N\xFA\xF1ez de Balboa","1\xA2",1913,"United States",1.3333],189:["Pedro Miguel Locks","2\xA2",1913,"United States",1.3021],190:["Golden Gate","5\xA2",1913,"United States",1.292],191:["San Francisco Bay","10\xA2",1913,"United States",1.3021],179:["Benjamin Franklin","11\xA2",1915,"United States",.8772],178:["Benjamin Franklin","$1","1910s","United States",.9141],181:["Benjamin Franklin","13\xA2",1919,"United States",.8834],183:["Benjamin Franklin","$2",1920,"United States",1.1236],185:["Curtiss Jenny","24\xA2",1918,"United States",1.1329],184:["Inverted Jenny","24\xA2",1918,"United States",1.0761],192:["Mayflower","1\xA2",1920,"United States",1.2988],193:["Landing of the Pilgrims","2\xA2",1920,"United States",1.2821],194:["Mayflower Compact","5\xA2",1920,"United States",1.3089],195:["Huguenot\u2013Walloon ship","1\xA2",1924,"United States",1.4817],201:["Sloop Restauration","2\xA2",1925,"United States",1.1192],202:["Viking ship","5\xA2",1925,"United States",1.1131],198:["Washington at Cambridge","1\xA2",1925,"United States",1.5625],199:["Birth of Liberty","2\xA2",1925,"United States",1.5773],200:["The Minute Man","5\xA2",1925,"United States",1.5674],205:["Wright Flyer","2\xA2",1928,"United States",1.5652],206:["Aeronautics conference","5\xA2",1928,"United States",1.5616],210:["Graf Zeppelin","65\xA2",1930,"United States",2.139],215:["El Capitan, Yosemite","1\xA2",1934,"United States",.6397],216:["Grand Canyon","2\xA2",1934,"United States",1.6875],217:["Mount Rainier","3\xA2",1934,"United States",1.6],218:["Mesa Verde","4\xA2",1934,"United States",1.5359],219:["Old Faithful, Yellowstone","5\xA2",1934,"United States",.6317],220:["Crater Lake","6\xA2",1934,"United States",1.541],221:["Acadia","7\xA2",1934,"United States",1.5975],222:["Zion","8\xA2",1934,"United States",.6299],223:["Glacier","9\xA2",1934,"United States",1.6102],224:["Great Smoky Mountains","10\xA2",1934,"United States",.6519],230:["John Paul Jones and John Barry","1\xA2",1936,"United States",1.5491],231:["Decatur and Macdonough","2\xA2",1937,"United States",1.5679],232:["Farragut and Porter","3\xA2",1937,"United States",1.5517],235:["Alaska Territory \xB7 Denali","3\xA2",1937,"United States",1.5476],238:["Twin-engine transport","10\xA2",1941,"United States",1.5361],246:["U.S. Supreme Court","3\xA2",1950,"United States",1.5385],253:["Thomas Jefferson \xB7 Coil pair","2\xA2",1954,"United States",1.773],254:["Statue of Liberty","3\xA2",1954,"United States",.8666],255:["Certified mail","15\xA2",1955,"United States",.6452],256:["Children\u2019s friendship","3\xA2",1956,"United States",1.5337],251:["Whooping crane","3\xA2",1957,"United States",.6548],248:["Wild turkey","3\xA2",1956,"United States",1.5528],249:["Pronghorn","3\xA2",1956,"United States",1.548],250:["King salmon","3\xA2",1956,"United States",1.5385],260:["Project Mercury","4\xA2",1962,"United States",1.539],271:["Amelia Earhart","8\xA2",1963,"United States",.6531],273:["Montgomery Blair","15\xA2",1963,"United States",1.5217],262:["Robert H. Goddard","8\xA2",1964,"United States",1.5521],263:["John F. Kennedy","5\xA2",1964,"United States",1.5552],265:["Mary Cassatt \xB7 Mr. ZIP margin","5\xA2",1966,"United States",2.4194],272:["Johnny Appleseed","5\xA2",1966,"United States",.6346],267:["George Washington","5\xA2",1967,"United States",.8651],268:["National Grange","5\xA2",1967,"United States",.6489],270:["First Man on the Moon","10\xA2",1969,"United States",1.494],274:["Edgar Lee Masters","6\xA2",1970,"United States",.6344],275:["Environmental conservation","4 \xD7 6\xA2",1970,"United States",1.5491],277:["Love","8\xA2",1973,"United States",1.5714],278:["Robert Frost","10\xA2",1974,"United States",.6427],500:["Lunar landing \xB7 20 years","$2.40",1989,"United States",1.38],501:["Mercury \xB7 Space exploration","29\xA2",1991,"United States",1.38],502:["Venus \xB7 Space exploration","29\xA2",1991,"United States",1.38],503:["Moon \xB7 Space exploration","29\xA2",1991,"United States",1.38],504:["Mars \xB7 Space exploration","29\xA2",1991,"United States",1.38],505:["Jupiter \xB7 Space exploration","29\xA2",1991,"United States",1.38],506:["Saturn \xB7 Space exploration","29\xA2",1991,"United States",1.38],507:["Uranus \xB7 Space exploration","29\xA2",1991,"United States",1.38],508:["Neptune \xB7 Space exploration","29\xA2",1991,"United States",1.38],509:["Pluto \xB7 Space exploration","29\xA2",1991,"United States",1.38],510:["Diamond Head","41\xA2",2007,"United States",.75],511:["Five Finger","41\xA2",2007,"United States",.75],512:["Grays Harbor","41\xA2",2007,"United States",.75],513:["Umpqua River","41\xA2",2007,"United States",.75],514:["St. George Reef","41\xA2",2007,"United States",.75],515:["Acadia \xB7 National parks","Forever",2016,"United States",1.38],516:["Mount Rainier \xB7 National parks","Forever",2016,"United States",1.38],517:["Glacier Bay \xB7 National parks","Forever",2016,"United States",1.38],518:["Grand Canyon \xB7 National parks","Forever",2016,"United States",1.38],519:["Arches \xB7 National parks","Forever",2016,"United States",1.38],520:["Haleakal\u0101 \xB7 National parks","Forever",2016,"United States",1.38],521:["Route 66 \xB7 Illinois","Forever",2026,"United States",1.38],522:["Route 66 \xB7 Missouri","Forever",2026,"United States",1.38],523:["Route 66 \xB7 Kansas","Forever",2026,"United States",1.38],524:["Route 66 \xB7 Oklahoma","Forever",2026,"United States",1.38],525:["Route 66 \xB7 Texas","Forever",2026,"United States",1.38],526:["Route 66 \xB7 New Mexico","Forever",2026,"United States",1.38],527:["Route 66 \xB7 Arizona","Forever",2026,"United States",1.38],528:["Route 66 \xB7 California","Forever",2026,"United States",1.38],319:["Threepenny beaver","3 pence",1851,"Canada",1.2878],320:["Victoria \xB7 Large Queen","6\xA2",1868,"Canada",.88],321:["Imperial penny postage","2\xA2",1898,"Canada",1.3763],322:["George V","5\xA2",1922,"Canada",.8549],324:["Slanted numeral","60 r\xE9is",1844,"Brazil",1.4414],325:["Pedro II","10 r\xE9is",1866,"Brazil",.8013],327:["Ceres","1 real",1856,"Corrientes",.8822],328:["Christopher Columbus \xB7 Pair","5 and 10 centavos",1853,"Chile",1.6708],329:["Pacific Steam Navigation Company","1 real",1857,"Peru",1.2313],330:["Lima\u2013Callao railway","5 centavos",1871,"Peru",.9844],350:["Confederation arms \xB7 Block","8 \xD7 20 centavos",1859,"Granadine Confederation",1.4682],351:["Confederation arms \xB7 Strip","5 \xD7 2\xBD centavos",1859,"Granadine Confederation",3.2491],352:["Liberty","10 centavos",1877,"United States of Colombia",.8735],401:["Post Office \xB7 Victoria","1 penny",1847,"Mauritius",.9],402:["Post Paid \xB7 Victoria","2 pence",1848,"Mauritius",.87],403:["Penny Red \xB7 Plate 148","1 penny","19th century","Great Britain",.8427],384:["Ceres","40 centimes",1850,"France",.85],385:["Napoleon III","1 centime","1860s","France",.845],386:["Isabella II","6 cuartos",1850,"Spain",.8109],387:["Isabella II \xB7 Color error","2 reales",1851,"Spain",.83],388:["Lion and axe","4 skilling",1855,"Norway",.8339],390:["Victor Emmanuel II","15 centesimi",1863,"Kingdom of Italy",.9576],391:["Victor Emmanuel II","40 centesimi",1863,"Kingdom of Italy",.8426],392:["Giuseppe Garibaldi","15 centesimi",1910,"Kingdom of Italy",.7978],393:["Turin\u2013Rome air mail","25 centesimi",1917,"Kingdom of Italy",1.5566],381:["Sphinx and pyramid","1 piastre",1867,"Egypt",1.2638],382:["Fuad I","50 piastres",1926,"Egypt",.559],383:["Suez Canal Company","20 centimes",1868,"Egypt",1.2987],379:["Lion of Judah","4 guerches",1894,"Ethiopia",.835],380:["Throne of Solomon","\xBC guerche",1909,"Ethiopia",.6801],405:["Elizabeth II","10 shillings",1953,"Nigeria",1.576],406:["Coronation pair \xB7 George VI","2 \xD7 \xBD penny",1937,"South Africa",1.5388],404:["Lion","50 cents",1964,"Kenya",.872],355:["Universal postage","1 penny",1901,"New Zealand",.8267],357:["Dragons","48 mon",1871,"Japan",1.0184],358:["Cherry blossoms","10 sen",1872,"Japan",.9003],359:["New Year \xB7 Mount Fuji","1\xBD sen",1935,"Japan",.8414],360:["Nikk\u014D National Park","2 sen",1938,"Japan",.6164],361:["Letter Writing Week \xB7 Kyoto","24 yen",1958,"Japan",1.3459],362:["Letter Writing Week \xB7 Sailing ships","30 yen",1959,"Japan",1.3563],363:["Letter Writing Week \xB7 Hakone","30 yen",1961,"Japan",1.3382],364:["Letter Writing Week \xB7 Nihonbashi","40 yen",1962,"Japan",1.3487],353:["George V","1 penny",1914,"Australia",.8357],354:["Kangaroo and map","\xA32",1913,"Australia",.7687],356:["Inverted Lake Taup\u014D","4 pence",1904,"New Zealand",.8491],366:["Queen Victoria","4 annas",1854,"India",.9302],367:["Queen Victoria \xB7 Imprimatur","2 annas",1856,"India",.8743],368:["Edward VII","1 rupee",1902,"India",.8403],365:["Lion Capital of Ashoka","1\xBD annas",1947,"India",.6078],369:["Mahatma Gandhi","10 rupees",1948,"India",.6634],370:["Shatrunjaya temples","15 rupees",1949,"India",1.3426],371:["Small Dragon","1 candareen",1885,"Imperial China",.8606],372:["Coiling dragon","\xBD cent",1897,"Imperial China",.8591],373:["Carp","20 cents",1902,"Imperial China",.8641],374:["Coiling dragon","7 cents",1908,"Imperial China",.8744],375:["Coiling dragon","3 cents",1910,"Imperial China",.846],376:["Temple of Heaven","2 cents",1909,"Imperial China",1.3178],377:["Chinese junk","5 cents",1923,"Republic of China",.9042],378:["Reaper","20 cents",1923,"Republic of China",.8829],344:["King Chulalongkorn","1 solot",1883,"Siam",.8594],345:["King Chulalongkorn","1 att",1883,"Siam",.8056],346:["King Chulalongkorn","1 sio",1883,"Siam",.8578],347:["King Chulalongkorn","1 sik",1883,"Siam",.8808],348:["King Chulalongkorn","1 fueang",1883,"Siam",.8473],349:["King Chulalongkorn","1 salung",1883,"Siam",.8621],341:["Black One","1 kreuzer",1849,"Kingdom of Bavaria",.9862],413:["Imperial arms","3 kreuzer",1850,"Austrian Empire",.8389],414:["Tughra \xB7 Block of four","",1863,"Ottoman Empire",.7369],333:["Victor Emmanuel II","5 centesimi",1851,"Kingdom of Sardinia",.8813],334:["Fleur-de-lis","5 centesimi",1852,"Duchy of Parma",.8179],335:["Estense eagle","25 centesimi",1852,"Duchy of Modena",.8778],336:["Lion of Tuscany","1 crazia",1853,"Grand Duchy of Tuscany",.8511],337:["Naples \xB7 Royal arms","\xBD grano",1858,"Kingdom of the Two Sicilies",.9853],338:["Sicily \xB7 Ferdinand II","\xBD grano",1859,"Kingdom of the Two Sicilies",.9007],339:["Provisional government","\xBD bajocco",1859,"Romagna",.8533],340:["Crossed keys","2 centesimi",1867,"Papal States",1.1691],342:["Imperial yacht","5 marks","Early 1900s","German Caroline Islands",1.4578],415:["Germania \xB7 Overprint","2 pfennig",1920,"Free City of Danzig",.8507],416:["City view","1 gulden","1930s","Free City of Danzig",1.3394],326:["Confederation arms","5 centavos",1858,"Argentine Confederation",1.0239],300:["Prague Castle \xB7 Hrad\u010Dany","200 h","1918\u201320","Czechoslovakia",1.2097],301:["Breaking the chains","50 h",1920,"Czechoslovakia",.8689],302:["Newspaper post \xB7 Falcon","2 h",1918,"Czechoslovakia",1.0124],303:["Chain breaker \xB7 Verigar","15 h",1919,"Kingdom of Serbs, Croats and Slovenes",.9767],304:["King Peter I","2 dinars",1921,"Kingdom of Serbs, Croats and Slovenes",.8822],305:["King Alexander","1 dinar",1923,"Kingdom of Serbs, Croats and Slovenes",.8487],394:["Royal portrait","3 dinars",1926,"Kingdom of Serbs, Croats and Slovenes",.8105],395:["Alexander I","30 dinars",1931,"Yugoslavia",.8075],396:["Peter II","1 dinar",1935,"Yugoslavia",.8329],397:["Partisan","6 dinars",1945,"Yugoslavia",1.25],398:["Fruit harvest","10 dinars","1950s","Yugoslavia",.7989],399:["Sisak ironworks","10 dinars","1950s","Yugoslavia",.7678],400:["Railways","50 dinars",1986,"Yugoslavia",1.1254],306:["Imperial arms","10 kopeks",1857,"Russian Empire",.7294],307:["Sword breaking a chain","35 kopeks",1918,"Soviet Russia",.8072],308:["Surcharged 250 rubles","7,500 rubles",1922,"Soviet Russia",.93],309:["Surcharged 50 kopeks","30 rubles","1920s","Soviet Russia",.7462],418:["Republic arms","2 kopeks",1921,"Far Eastern Republic",.8005],417:["Chita issue","20 kopeks",1922,"Far Eastern Republic",.7032],311:["Hammer and compass \xB7 Official mail","12 pfennig",1954,"East Germany",.8667],310:["Postal centenary \xB7 Mounted courier","10 kopeks",1958,"Soviet Union",1.3783],343:["Union of Egypt and Syria","15 milliemes",1958,"United Arab Republic",.51],312:["Orange tree","1 penny",1868,"Orange Free State",.8567],313:["V.R.I. overprint","1 penny",1900,"Orange Free State",.8581],331:["Victoria Falls","1 shilling",1955,"Rhodesia and Nyasaland",1.2179],332:["Kariba hydroelectric station","3 pence",1960,"Rhodesia and Nyasaland",1.5],407:["Hawaiian Missionary","13\xA2",1851,"Kingdom of Hawai\u02BBi",.7301],408:["Kamehameha III","13\xA2",1853,"Kingdom of Hawai\u02BBi",.8],409:["Kamehameha V","5\xA2",1866,"Kingdom of Hawai\u02BBi",.7916],410:["Mataio Kek\u016Ban\u0101o\u02BBa","18\xA2",1871,"Kingdom of Hawai\u02BBi",.8356],411:["Princess Victoria Kam\u0101malu","1\xA2",1878,"Kingdom of Hawai\u02BBi",.7878],412:["Queen Lili\u02BBuokalani","2\xA2",1891,"Kingdom of Hawai\u02BBi",.8174],315:["Heraldic flowers","5 pence",1860,"Newfoundland",.9967],316:["Francis Bacon","6\xA2",1910,"Newfoundland",.7722],318:["Colonial Building","20\xA2",1928,"Newfoundland",1.25],317:["Balbo flight \xB7 Air mail","$4.50",1933,"Newfoundland",1.5202]},Ml=i=>i>=500?Zd(i,lo[i]):window.stampScans?.[i]||"assets/stamps/"+i+".webp";var wt=i=>document.getElementById(i),fh=(i,e,t)=>Math.max(e,Math.min(t,i)),ur=(i,e,t)=>{let n=document.createElement(i);return n.className=e,t&&(n.textContent=t),n};function L3(i){let e=wt("stampLoupe"),t=wt("stampGlass"),n=wt("specimen"),s=new Map,r,o=1,a=0,c=0,l,h,d=!1;function u(){let y=Math.max(0,(n.width*o-t.clientWidth)/2+14),x=Math.max(0,(n.height*o-t.clientHeight)/2+14);a=fh(a,-y,y),c=fh(c,-x,x),n.style.transform="translate("+a+"px,"+c+"px) scale("+o+")",wt("actualSize").textContent=Math.round(o*100)+"%",wt("smallerStamp").disabled=o===1,wt("largerStamp").disabled=o===4,t.style.cursor=o===1?"zoom-in":s.size?"grabbing":"grab"}function f(y,x=0,E=0){let w=fh(y,1,4);a=x-(x-a)*w/o,c=E-(E-c)*w/o,o=w,o===1&&(a=c=0),u()}function m(y,x){let E=t.getBoundingClientRect();return[y-E.left-E.width/2,x-E.top-E.height/2]}function v(y,x){let[E,w,R,U,M]=lo[x];g(y),wt("specimenName").textContent=E,wt("specimenInfo").textContent=[U,R,w,x>=500?"Illustration":null].filter(Boolean).join("  \xB7  "),n.src=Ml(x),n.alt=E;let _=y.querySelector("img").getBoundingClientRect();if(n.style.aspectRatio=M,n.style.setProperty("--ratio",M),e.showModal(),f(1),!i.matches){let S=n.getBoundingClientRect(),C=_.left+_.width/2-S.left-S.width/2,P=_.top+_.height/2-S.top-S.height/2;h=n.animate([{transform:"translate("+C+"px,"+P+"px) scale("+_.width/S.width+")"},{transform:"translate("+C*.56+"px,"+P*.56+"px) scale(.73) rotate(-3deg)",offset:.4},{transform:"none"}],{duration:360,easing:"cubic-bezier(.2,.65,.2,1)"})}}function g(y){r=y,r.classList.add("empty")}function p(){if(!e.open)return;h?.cancel();let y=r.querySelector("img").getBoundingClientRect(),x=n.getBoundingClientRect();if(r.classList.remove("empty"),e.close(),s.clear(),l=null,r.focus({preventScroll:!0}),!i.matches&&y.width){let E=x.left+x.width/2-y.left-y.width/2,w=x.top+x.height/2-y.top-y.height/2;r.querySelector("img").animate([{transform:"translate("+E+"px,"+w+"px) scale("+x.width/y.width+")"},{transform:"none"}],{duration:280,easing:"ease-out"})}}wt("putBack").onclick=p,wt("smallerStamp").onclick=()=>f(o/1.5),wt("largerStamp").onclick=()=>f(o*1.5),wt("actualSize").onclick=()=>f(1),e.oncancel=y=>{y.preventDefault(),p()},window.addEventListener("keydown",y=>{if(!(!e.open||y.ctrlKey||y.metaKey||y.altKey)){if(y.key==="Escape")p();else if(["+","="].includes(y.key))f(o*1.5);else if(y.key==="-")f(o/1.5);else if(y.key==="0")f(1);else if(y.key.startsWith("Arrow"))a+=y.key==="ArrowRight"?-48:y.key==="ArrowLeft"?48:0,c+=y.key==="ArrowDown"?-48:y.key==="ArrowUp"?48:0,u();else return;y.preventDefault()}}),t.onwheel=y=>{y.preventDefault(),f(o*Math.exp(-y.deltaY*.0035),...m(y.clientX,y.clientY))};function b(){let[y,x]=s.values();return x?{u:(y.x+x.x)/2,v:(y.y+x.y)/2,d:Math.hypot(y.x-x.x,y.y-x.y)||1}:{u:y.x,v:y.y,d:1}}return t.onpointerdown=y=>{y.button===0&&(d=!1,h?.finish(),t.setPointerCapture(y.pointerId),s.set(y.pointerId,{x:y.clientX,y:y.clientY}),l={...b(),tap:s.size===1,over:y.target===n},u())},t.onpointermove=y=>{if(!s.has(y.pointerId)||!l)return;s.set(y.pointerId,{x:y.clientX,y:y.clientY});let x=b(),E=x.u-l.u,w=x.v-l.v;l.tap&&Math.hypot(E,w)<5||(a+=E,c+=w,f(o*x.d/l.d,...m(x.u,x.v)),l=x)},t.onpointerup=t.onpointercancel=t.onlostpointercapture=y=>{s.delete(y.pointerId)&&(y.type==="pointerup"&&l?.tap&&(l.over?f(o>1?1:2.2,...m(y.clientX,y.clientY)):d=!0),l=s.size?b():null,u())},t.onclick=()=>{d&&p()},window.addEventListener("resize",()=>{e.open&&f(1)}),{lift:v,putBack:p,mount:g,get active(){return e.open}}}function Kd({reduce:i,stop:e}){let t=wt("albumReader"),n=wt("stampBook"),s=wt("albumPages"),r=wt("volume"),o=matchMedia("(max-aspect-ratio:1/1)"),a=L3(i),c=ys.map(()=>0),l=0,h=null,d,u=!1,f=()=>o.matches?1:2,m=()=>ys[l],v=()=>Math.floor(c[l]/f())*f(),g=()=>m().pages.length;for(let w of ys)r.add(new Option(w.title));function p(w,R){let U=m().pages[w],M=ur("section","albumLeaf "+R);M.setAttribute("aria-label",m().title+", page "+(w+1));let _=ur("div","leafContents");for(let S of U){let C=ur("div","stockStrip"),P=S.reduce((k,N)=>k+lo[N][4],0),L=Math.min(110/U.length,(96-S.length*2.2)/P);for(let k of S){let[N,z,O,ee,Q]=lo[k],$=ur("button","mounted"),H=ur("img","stampImage");H.draggable=!1,H.alt=N,k<500&&!window.stampScans&&H.addEventListener("error",()=>setTimeout(()=>{H.isConnected&&(H.src=Ml(k))},300),{once:!0}),H.src=Ml(k),$.dataset.stamp=k,$.style.width=L*Q+"%",$.style.aspectRatio=Q,$.style.setProperty("--tilt",(k*17%23-11)*.115+"deg"),$.style.setProperty("--offset",(k*3%7-3)*.45+"%"),$.setAttribute("aria-label",["Examine "+N,ee,z,O].filter(Boolean).join(", ")),$.setAttribute("aria-haspopup","dialog"),$.append(H),$.onclick=he=>{h||u&&he.detail||!H.naturalWidth||(c[l]=w,a.lift($,k))},C.append($)}_.append(C)}return M.append(_),M}function b(){h&&(h.cancel(),h=null);let w=v(),R=f();n.classList.toggle("onePage",R===1),t.style.setProperty("--cover",m().cloth),n.classList.toggle("blackStock",m().dark),s.replaceChildren(p(w,R===1?"right":"left")),R===2&&s.append(p(w+1,"right")),wt("pageBack").disabled=w===0,wt("pageAhead").disabled=w+R>=g(),wt("leafCount").textContent=(R===1?w+1:w+1+" \u2013 "+(w+2))+" / "+g(),s.inert=!1}function y(w){let R=v()+f()*w;if(h||R<0||R>=g())return;if(c[l]=R,i.matches){b();return}let U=w>0,M=f()===1,_=s.querySelector(M||U?".right":".left"),S=M?"right":U?"left":"right",C=p(R+(!M&&!U?1:0),S),P=M?C:p(R+(U?1:0),U?"right":"left");_.before(P),_.style.zIndex=2;let L=ur("div","glassine "+(M||U?"right":"left"));_.after(L),L.animate([{opacity:0,transform:"rotateY(0deg)"},{opacity:.82,transform:"rotateY(0deg)",offset:.24},{opacity:.67,transform:"rotateY("+-w*75+"deg)",offset:.58},{opacity:.14,transform:"rotateY("+-w*179+"deg)"}],{duration:M?215:450,easing:"ease-in-out"}),s.inert=!0;let k=w*-90,N={transform:"rotateY("+k+"deg)",filter:"brightness(.68)"},z={transform:"rotateY(0)",filter:"brightness(1)"};h=_.animate([z,N],{duration:215,easing:"ease-in",fill:"forwards"}),h.onfinish=()=>{if(_.remove(),M){b();return}s.append(C),C.style.zIndex=2,h=C.animate([{...N,transform:"rotateY("+-k+"deg)"},z],{duration:245,easing:"ease-out"}),h.onfinish=b}}function x(w=0){t.open||(e(),l=w,document.body.classList.add("browsing"),r.selectedIndex=l,b(),t.showModal(),wt("closeAlbum").focus())}function E(){t.open&&(a.putBack(),h?.cancel(),h=null,d=null,document.body.classList.remove("browsing"),t.close(),s.replaceChildren())}return r.onchange=()=>{l=r.selectedIndex,b(),wt("closeAlbum").focus()},wt("closeAlbum").onclick=E,wt("pageAhead").onclick=()=>y(1),wt("pageBack").onclick=()=>y(-1),t.oncancel=w=>{w.preventDefault(),E()},window.addEventListener("keydown",w=>{if(!(!t.open||a.active||w.defaultPrevented||w.target===r||w.metaKey||w.ctrlKey||w.altKey)){if(w.key==="Escape")E();else if(w.key==="ArrowLeft"||w.key==="PageUp")y(-1);else if(w.key==="ArrowRight"||w.key==="PageDown")y(1);else return;w.preventDefault()}}),n.onpointerdown=w=>{w.isPrimary&&w.button===0&&!h&&(u=!1,d=[w.clientX,w.clientY])},n.onpointermove=w=>{!d||!w.isPrimary||Math.abs(w.clientX-d[0])>12&&(u=!0,n.setPointerCapture(w.pointerId))},n.onpointerup=w=>{if(!d||!w.isPrimary)return;let R=w.clientX-d[0],U=w.clientY-d[1];d=null,Math.abs(R)>36&&Math.abs(R)>Math.abs(U)&&(u=!0,y(R<0?1:-1))},n.onpointercancel=()=>{d=null},n.onclick=w=>{if(u){u=!1;return}if(w.target.closest("button"))return;let R=n.getBoundingClientRect(),U=(w.clientX-R.left)/R.width;(U<.22||U>.78)&&y(U>.5?1:-1)},o.addEventListener("change",()=>{if(!t.open)return;let w=a.active&&s.querySelector(".empty").dataset.stamp;b(),w&&a.mount(s.querySelector('[data-stamp="'+w+'"]'))}),{open:x,close:E,get active(){return t.open}}}var bl=[[-1.96485,-1.60778,.59894,.079,76],[-1.9853,-1.6207,.5659,-.022,70],[-1.97819,-1.61568,.53249,.068,12],[-1.98318,-1.61722,.49927,-.01,86],[-1.99426,-1.6193,.46604,.101,96]],Sl=.0285,N3=.42854,jd=i=>N3+(5-i)*Sl,ph=new Zt(new I(-2.18,.427,-1.79),new I(-1.78,.62,-1.44));function F3(i,e){for(let t of[...e]){if(t.name!=="Family | Books and stationery")continue;let n=t.material.uniforms.id.value,s=bl.findIndex(u=>u[4]===n);if(s<0&&n!==91)continue;let r=t.geometry,o=r.attributes.position,a=new I,c=new Int8Array(o.count).fill(-1);for(let u=0;u<o.count;u++){if(a.fromBufferAttribute(o,u),!ph.containsPoint(a))continue;let f=s>=0?s:[.5625,.5293,.4962,.4631,0].findIndex(y=>a.y>y);c[u]=f,f===2&&(a.x-=.009,a.z-=.022);let[m,v,g,p]=bl[f],b=(a.z-v)*Math.cos(p)-(a.x-m)*Math.sin(p);o.setXYZ(u,a.x+.087*b*Math.sin(p),jd(f)+(a.y-g)*Sl/.0375,a.z-.087*b*Math.cos(p))}r.computeBoundingSphere();let l=Array.from(bl,()=>[]),h=[],d=r.index.array;for(let u=0;u<d.length;u+=3)(l[c[d[u]]]||h).push(d[u],d[u+1],d[u+2]);r.setIndex(h);for(let[u,f]of l.entries()){if(!f.length)continue;let m=n===91,v=new Je(m?ys[u].dark?"#383842":"#f7f5ef":ys[u].cloth);!m&&u===0&&v.multiplyScalar(.72);let g=new ft;for(let[x,E]of Object.entries(r.attributes))g.setAttribute(x,E);g.setIndex(f);let p=t.material,b=new Qe({vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,side:p.side,uniforms:{...p.uniforms,base:{value:new I(...v)},id:{value:m?91:94},rough:{value:m?.78:.59},cloth:{value:0}}}),y=new je(g,b);y.name=m?"Album | Leaves":"Album | Binding",y.userData={group:t.userData.group,volume:u},i.add(y),e.push(y)}}}function Qd(){let i=new I(-2.465,.922,-2.18),e=new Ut;return e.position.copy(i),e.lookAt(-1.995,.506,-1.615),[i.toArray(),e.quaternion.toArray(),we.degToRad(41)]}function Jd(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.lineWidth=3.2,i.strokeRect(-50,-50,100,100),i.beginPath();for(let s=0;s<24;s++){let r=Math.PI*s/12,o=s%2?34:s%6?39:52;i.lineTo(o*Math.cos(r),o*Math.sin(r))}i.closePath(),i.stroke(),i.fill(new Path2D("M0 -30L6 -6 30 0 6 6 0 30 -6 6 -30 0 -6 -6Z")),i.restore()}function $d(i,e){let t=document.createElement("canvas");t.width=i?900:1200,t.height=i?1200:96;let n=t.getContext("2d");if(n.strokeStyle=n.fillStyle="#ffcf62",i){for(let o of[303,313])n.fillRect(o,0,5,1200);Jd(n,154,1027,78);let r=n.createLinearGradient(22,0,53,0);for(let[o,a]of[[0,"#0000"],[.4,"#2c0c0080"],[.59,"#ffffff24"],[1,"#fff0"]])r.addColorStop(o,a);n.fillStyle=r,n.fillRect(22,0,31,1200)}else{for(let r of[13,302,596,890,1160])n.fillRect(r,0,5,96),n.fillRect(r+24,0,5,96);Jd(n,1030,48,67)}let s=new Or(t);return s.anisotropy=8,new Qe({transparent:!0,depthWrite:!1,uniforms:{image:{value:s},night:e},vertexShader:`varying vec2 st; varying vec3 view;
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
     }`})}function ef({scene:i,meshes:e,night:t,camera:n}){F3(i,e);let s=$d(!0,t),r=$d(!1,t);bl.forEach(([c,l,,h],d)=>{let u=jd(d),f=new je(new cn(.242,.332),s);f.position.set(c,u+3e-4,l),f.rotation.set(-Math.PI/2,-Math.PI/2-h,0,"YXZ");let m=new je(new cn(.33,Sl*.935),r);m.position.set(c+.12545*Math.sin(h),u-Sl*.5,l-.12545*Math.cos(h)),m.rotation.y=Math.PI-h;for(let v of[f,m])v.name="Album | Gold tooling",v.userData.group=7,i.add(v),e.push(v)});let o=new Nn,a=e.filter(c=>c.isMesh&&c.userData.group<=10&&!c.material.transparent);return c=>n.position.y>3.4||ph.distanceToPoint(n.position)>5.5||(o.setFromCamera({x:c.clientX*2/innerWidth-1,y:1-c.clientY*2/innerHeight},n),!o.ray.intersectsBox(ph))?-1:o.intersectObjects(a,!1)[0]?.object.userData.volume??-1}var co=new I;function On(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;co.copy(e),co[n]=0,co.normalize();let l=.5*o/(o+a),h=1-co.angleTo(i)/c;return Math.sign(co[t])===1?h*l:a/(o+a)+l+l*(1-h)}var _s=class i extends Un{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new I,l=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,v=new I,g=.5/o;for(let p=0,b=0;p<d.length;p+=3,b+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/m)){case 0:v.set(1,0,0),f[b+0]=On(v,l,"z","y",r,n),f[b+1]=1-On(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[b+0]=1-On(v,l,"z","y",r,n),f[b+1]=1-On(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[b+0]=1-On(v,l,"x","z",r,e),f[b+1]=On(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[b+0]=1-On(v,l,"x","z",r,e),f[b+1]=1-On(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[b+0]=1-On(v,l,"x","y",r,e),f[b+1]=1-On(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[b+0]=On(v,l,"x","y",r,e),f[b+1]=1-On(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function wl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ft,l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=tf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let m=tf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function tf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new st(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);a.setComponent(u+d,m,v)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var nf=.427792,mh=3,Tl=67,ho=89,gh=97;function sf(i,e){if(e===gh){let t=i.attributes.position;i.setIndex(Array.from(i.index.array).filter(n=>t.getX(n)<-2.6))}return e!==mh&&e!==Tl&&e!==ho}function rf(i){let e=new Map;function t(r,o){e.has(r)||e.set(r,[]),e.get(r).push(o.index?o.toNonIndexed():o)}function n(r,o,a,c,l){let h=new _s(a,o,c,2,l);t(gh,h.rotateY(-.15).translate(-2.354,nf+r+o/2,-1.629))}n(0,.015,.1,.114,65e-5),n(.015,.0017,.0999,.1139,24e-5),n(.0167,6e-4,.1,.114,16e-5);function s(r,o,a,c){let l=nf+.0056;function h(u,f){let m=f.map(([g,p])=>new de(p*.001,g*.001)),v=new cs(m,32);t(u,v.rotateX(Math.PI/2).rotateY(c).translate(o,l,a))}h(r,[[-58,5.3],[-57.6,5.5],[54,5.5],[65,5.3],[67,5.1],[67,0]]),h(ho,[[-74,0],[-73.6,.5],[-71,.72],[-70.7,1.34],[-60,5.22],[-59.2,5.6],[-58.2,5.6],[-58,5.3]]),h(ho,[[34,5.45],[34.2,5.6],[35.7,5.6],[35.9,5.45]]),h(ho,[[64,5.24],[64.3,5.6],[66,5.6],[66.5,5.2],[67,3.85],[70,3.85],[70.4,3.5],[70.4,0]]);let d=new _s(.0026,.0011,.027,2,5e-4);t(ho,d.rotateX(.055).translate(0,.00655,.0515).rotateY(c).translate(o,l,a))}return s(mh,-2.22,-1.654,.206),s(Tl,-2.248,-1.667,.246),Array.from(e,([r,o])=>{let a=wl(o),c=a.attributes.normal,l=new st(new Float32Array(c.count*3),3);for(let u=0;u<c.count;u++){let f=Math.max(0,c.getY(u)),m=Math.max(0,.6*c.getY(u)+.8*c.getZ(u)),v=we.smoothstep(-a.attributes.position.getX(u),2.31,2.403);l.setXYZ(u,.22+.17*f,(.22+.74*v)*m,.13+.11*f)}a.setAttribute("incident",l),a.setAttribute("lightuv",new st(new Float32Array(c.count*2),2));let h=i[r];if(r===Tl){let{vertexShader:u,fragmentShader:f,side:m,uniforms:v}=i[mh];h=new Qe({vertexShader:u,fragmentShader:f,side:m,uniforms:{...v,base:i[Tl].uniforms.base}})}let d=new je(a,h);return d.name=r===gh?"Family | Notepad":"Family | Pens",d.userData.group=7,d})}var of=(i,e,t)=>Math.max(e,Math.min(t,i));function uo(i){let e=Math.sin(i*12.9898+56.39)*43758.5453;return 2*(e-Math.floor(e))-1}function k3(i){let e=(i-66)/44,t=-3.5+5.7*uo(i)+7*e**3;return 440*2**((i-69+t/100)/12)}function af(){let i,e,t,n=new Set;function s(){if(!i){i=new AudioContext({latencyHint:"interactive"});let c=i.createDynamicsCompressor();c.threshold.value=-12,c.knee.value=9,c.ratio.value=5,c.attack.value=.003,c.release.value=.21,c.connect(i.destination),e=i.createGain(),e.gain.value=.224,e.connect(c);let l=i.createConvolver(),h=i.sampleRate,d=i.createBuffer(2,Math.floor(h*.82),h);for(let m=0;m<2;m++){let v=d.getChannelData(m),g=0;for(let p=Math.floor(h*.011);p<v.length;p++)g=.78*g+.22*(2*Math.random()-1),v[p]=g*Math.exp(-8*p/v.length)}l.buffer=d;let u=i.createGain();u.gain.value=.95,e.connect(l).connect(u).connect(c),t=i.createBuffer(1,Math.floor(h*.09),h);let f=t.getChannelData(0);for(let m=0;m<f.length;m++)f[m]=(2*Math.random()-1)*Math.exp(-6*m/f.length)}if(i.state!=="running")return i.resume()}function r(c,l,h,d){let u=i.createBufferSource(),f=i.createBiquadFilter(),m=i.createGain();u.buffer=t,f.type="lowpass",f.frequency.value=h,m.gain.value=d,u.connect(f).connect(m).connect(c),u.start(l)}function o(c,l){if(!e)return;let h=i.currentTime;for(let M of n)M.note===c&&M.stop(.023);n.size>=16&&n.values().next().value.stop(.018);let d=i.createStereoPanner(),u=i.createGain();d.pan.value=(c-64)*.009,u.connect(d).connect(e);let f=k3(c),m=of((c-29)/74,0,1),v=2.2*2**(-(c-42)/29),g=h+.002,p=g+Math.min(13,v*7),b=[],y={note:c,stop(M){if(!n.delete(y))return;let _=Math.max(i.currentTime,g+.04);u.gain.setTargetAtTime(0,_,M);for(let S of b)S.stop(_+M*7)}};n.add(y),r(d,g,1060+m*1250,1.7*l);for(let M of[118,272,520,974]){let _=i.createOscillator(),S=i.createGain();_.frequency.value=M+12*uo(c+M),S.gain.setValueAtTime(1e-4,g),S.gain.exponentialRampToValueAtTime(.196*l,g+.003),S.gain.exponentialRampToValueAtTime(1e-4,g+.128),_.connect(S).connect(u),_.start(g),_.stop(g+.14)}let x=(2.55+1.05*uo(c+37))*(1.55-m),E=c<32?[0]:c<45?[0,x]:[0,-x,x*.84],w=28e-5+65e-5*(1-m)**6+.0031*m**6,R=.8+l*.81,U=l*(.8+.22*m);for(let M=1;M<=22;M++){let _=f*M*Math.sqrt((1+w*M*M)/(1+w));if(_>=Math.min(12800,i.sampleRate*.45))break;let S=Math.abs(Math.sin(M*Math.PI/8.16)),C=M===1?.51+.55*m:2*S*(1+.24*uo(c*61+M))*Math.exp(-_/(3850*R))/M**(.76+.42*m);if(C<.002)continue;let P=v/(1+.115*(M-1)**1.34),L=M<=7?E.length:1;for(let k=0;k<L;k++){let N=i.createOscillator(),z=i.createGain();N.frequency.value=_*2**(E[k]/1200);let O=U*C*(k===0?1:.35)/(1+.35*(L-1)),ee=g+k*62e-6+5e-4*(1+uo(M*143+c)),Q=ee+.001+(.0031-.002*m)/M,$=Q+Math.min(.135,.9*P,.54/M),H=Math.min(p,$+P*6);z.gain.setValueAtTime(0,ee),z.gain.linearRampToValueAtTime(O,Q),z.gain.exponentialRampToValueAtTime(O*(M===1?.64:M===2?.5:.59/M**.4),$),z.gain.exponentialRampToValueAtTime(O*45e-5,H),N.connect(z).connect(u),b.length===0&&(N.onended=()=>n.delete(y)),b.push(N),N.start(ee),N.stop(H)}}}function a(c){for(let l of n)l.note===c&&c<89&&l.stop(.041+.057*of((63-c)/42,0,1))}return{prepare:s,strike:o,damp:a,quiet(){for(let c of n)c.stop(.022)}}}var Yn=i=>document.getElementById(i),El=-3.532632,Al=.025865,xh=-3.926,lf="AWSEDFTGYHUJK",cf=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],vh=i=>cf[i%12]+(Math.floor(i/12)-1),hf=i=>El+(i-26)*Al;function O3(i){let e=[],t=[],n=[];for(let s=21;s<=108;s++){let r=cf[s%12].includes("\u266F"),o=t.length+(r?0:.5),a={n:s,sharp:r,u:o,x:hf(o),vertices:[],down:!1};e[s]=a,r?n[o]=a:t.push(a)}for(let s of i){if(s.name!=="Family | Keyboard")continue;let r=s.material.uniforms.id.value;if(r!==39&&r!==81)continue;let o=s.geometry,{position:a,normal:c}=o.attributes;a.setUsage(zc);for(let l=0;l<o.index.count;l+=3){let h=o.index.getX(l);o.index.setX(l,o.index.getX(l+1)),o.index.setX(l+1,h)}for(let l=0;l<a.count;l++){let h=2*El-a.getX(l),d=a.getY(l);if(a.setX(l,h),c.setX(l,-c.getX(l)),r===39&&d<.73)continue;let u=26+(h-El)/Al,f=r===39?n[Math.round(u)]:t[Math.floor(u)];f.p=a,f.vertices.push(l,d,Math.max(0,a.getZ(l)-xh)*(f.sharp?.087:.065))}o.computeBoundingSphere()}return{keys:e,white:t,black:n}}function uf({camera:i,meshes:e,queue:t,sit:n,resize:s}){let{keys:r,white:o,black:a}=O3(e),c=Yn("instrument"),l=Yn("keybed"),h=Yn("sustain"),d=af(),u=new Map,f=new Set,m=new Nn,v=new I,g=new Zt(new I(-4.3,.02,-4.36),new I(-2.76,1.13,-3.54)),p=e.filter(H=>H.isMesh&&H.userData.group<=10&&!H.material.transparent),b=/^Family \| (Upright case|Keyboard|Lattice music desk|Piano bench)$/,y,x=4,E=!1,w=!1,R=()=>12*(x+1);function U(H){m.setFromCamera({x:H.clientX*2/innerWidth-1,y:1-H.clientY*2/innerHeight},i)}function M(H){let{x:he,y:ue,z:Te}=i.position;if(ue>2.65||Te<-3.78||Te>0||he<-5.8||he>0||(U(H),!m.ray.intersectsBox(g)))return!1;let X=m.intersectObjects(p,!1)[0];return!!X&&b.test(X.object.name)&&X.point.y<1.13}function _(H){U(H);let{origin:he,direction:ue}=m.ray;function Te(Pe){return m.ray.at((Pe-he.y)/ue.y,v),(v.x-El)/Al+26}let X=Te(.76066),te=a[Math.round(X)];if(te&&Math.abs(X-te.u)<.282&&v.z>=xh&&v.z<=-3.823)return te;let fe=Te(.743);if(v.z>=xh-.004&&v.z<=-3.761)return o[Math.floor(fe)]}function S(H){if(!H.tag)return;let{sharp:he,down:ue,x:Te,tag:X}=H;v.set(Te,(he?.76066:.743)-(ue?.008:0),he?-3.854:-3.793).project(i),X.style.left=(1+v.x)*50+"%",X.style.top=(1-v.y)*50+"%",X.classList.toggle("pressed",ue)}function C(){let H=Math.max(x===1?11.4:9.4,Math.min(25,innerWidth/57),i.aspect*11),he=H*.5,ue=Math.min(26,he*.92-.18),Te=x===1?ue:we.clamp(r[R()].u+3.5,ue,52-ue),X=hf(Te);i.position.set(X,1.26,-3.57),i.lookAt(X,.743,-3.845),i.zoom=1;let te=i.position.distanceTo(v.set(X,.743,-3.845));i.fov=we.radToDeg(2*Math.atan(Al*he/(te*i.aspect))),i.updateProjectionMatrix(),i.updateMatrixWorld(),Yn("octave").textContent=vh(R())+" \u2013 "+vh(R()+12),Yn("lower").disabled=x===1,Yn("higher").disabled=x===7,l.replaceChildren(),l.style.setProperty("--key-size",Math.min(15,innerWidth/H*.37)+"px");for(let fe of r){if(!fe||(fe.tag=null,Math.abs(fe.u-Te)>he+1))continue;let Pe=document.createElement("span");Pe.className=fe.sharp?"ebony":"natural",Pe.textContent=lf[fe.n-R()]||"",Pe.dataset.note=vh(fe.n),Pe.setAttribute("aria-hidden","true"),l.append(Pe),fe.tag=Pe,S(fe)}t()}function P(H,he){H.down=he;let{vertices:ue,p:Te}=H;for(let X=0;X<ue.length;X+=3)Te.setY(ue[X],ue[X+1]-(he?ue[X+2]:0));Te.needsUpdate=!0,S(H),t()}function L(){let H=()=>{Yn("playHint").textContent="Sound unavailable. Check your browser\u2019s audio settings."};try{d.prepare()?.catch(H)}catch{H()}}function k(H){let he=u.get(H);if(he){u.delete(H);for(let ue of u.values())if(ue===he)return;P(he,!1),w||E?f.add(he.n):d.damp(he.n)}}function N(H,he,ue=.78){u.get(H)!==he&&(k(H),he&&(u.set(H,he),!he.down&&(f.delete(he.n),L(),d.strike(he.n,ue),P(he,!0))))}function z(){if(h.setAttribute("aria-pressed",String(w||E)),!(w||E)){for(let H of f)d.damp(H);f.clear()}}function O(){for(let H of u.keys())k(H);E=w=!1,z(),d.quiet()}function ee(H){let he=we.clamp(x+H,1,7);if(he!==x){for(let ue of u.keys())k(ue);x=he,C()}}function Q(){c.open||(n(),y={position:i.position.clone(),rotation:i.quaternion.clone(),fov:i.fov,zoom:i.zoom,aspect:i.aspect},document.body.classList.add("playing"),c.showModal(),l.focus(),L(),C())}function $(){c.open&&(O(),i.position.copy(y.position),i.quaternion.copy(y.rotation),i.fov=y.fov,i.zoom=y.zoom,i.updateProjectionMatrix(),document.body.classList.remove("playing"),c.close(),i.aspect!==y.aspect&&s(),t())}return Yn("playPiano").onclick=Q,Yn("leavePiano").onclick=$,c.oncancel=H=>{H.preventDefault(),$()},Yn("lower").onclick=()=>{ee(-1),l.focus()},Yn("higher").onclick=()=>{ee(1),l.focus()},h.onclick=()=>{E=!E,z(),l.focus()},l.onpointerdown=H=>{H.button===0&&(H.preventDefault(),l.focus(),l.setPointerCapture(H.pointerId),N(H.pointerId,_(H),H.pointerType==="pen"?.47+.52*H.pressure:.79))},l.onpointermove=H=>{l.hasPointerCapture(H.pointerId)?N(H.pointerId,_(H),.65):H.pointerType==="mouse"&&(l.style.cursor=_(H)?"pointer":"default")},l.onpointerup=l.onpointercancel=l.onlostpointercapture=H=>k(H.pointerId),l.oncontextmenu=H=>H.preventDefault(),c.onkeydown=H=>{if(H.ctrlKey||H.altKey||H.metaKey)return;let he=lf.indexOf(H.key.toUpperCase());if(H.key==="Escape"){H.preventDefault(),$();return}if(H.code==="Space"&&H.target.tagName==="BUTTON")return;let ue=["z","ArrowLeft"].includes(H.key)?-1:["x","ArrowRight"].includes(H.key)?1:0;he<0&&!ue&&H.code!=="Space"||(H.preventDefault(),!H.repeat&&(ue?ee(ue):he>=0?N(H.code,r[R()+he],H.shiftKey?.98:.77):(w=!0,z())))},c.onkeyup=H=>{H.code==="Space"&&(w=!1,z()),k(H.code)},window.addEventListener("blur",O),document.addEventListener("visibilitychange",()=>{document.hidden&&O()}),{hit:M,open:Q,close:$,resize(){c.open&&C()},get active(){return c.open}}}var yi=i=>document.getElementById(i),dr=we.clamp,fo=we.lerp,Cl=yi("spin"),ni=yi("pickup"),fr=yi("inspect"),pr=yi("turn"),B3=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;point=p.xyz;loc=uv;
    gl_Position=projectionMatrix*p;
  }`,z3=`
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
  }`,V3="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}",H3=`
 varying vec2 st;
 uniform sampler2D photograph;
 uniform float lift;
 void main(){
    vec2 q=st-.5;
    vec3 col=textureLod(photograph,st,4.78*lift).rgb;
    vec3 shade=mix(vec3(.05,.088,.107),vec3(.247,.275,.26),exp(-7.*dot(q,q)));
    vec3 bg=col*.215+shade*.804;
    gl_FragColor=vec4(mix(col,bg,lift),1.);
 }`;async function G3(i){let e=await Yi(i.mesh,!0),t=0,n=(c,l,h,d=!0)=>{let u=new c(l*h),f=new Uint8Array(u.buffer),m=f.length/l;for(let v=0;v<m;v++)for(let g=v;g<f.length;g+=m)f[g]=e[t++];if(d)for(let v=h;v<u.length;v++)u[v]+=u[v-h];return u},s=new ft,r=i.count,o=Float32Array.from(n(Int16Array,r,3),c=>c*.0254/6200);s.setAttribute("position",new st(o,3)),s.setAttribute("normal",new st(n(Int8Array,r,3,!1),3,!0)),s.setAttribute("uv",new st(n(Uint16Array,r,2),2,!0));let a=n(Int32Array,i.indices,1);if(s.setIndex(new st(new Uint32Array(a.buffer),1)),t!==e.length)throw Error("Figure data length mismatch");return s}async function df({scene:i,camera:e,renderer:t,night:n,reduce:s,data:r,canvas:o,repaint:a,freeze:c,stopMoving:l}){let[h,d]=await Promise.all([G3(r),new us().loadAsync(r.map)]);d.anisotropy=4,d.flipY=!1;let u={value:0},f=new je(h,new Qe({vertexShader:B3,fragmentShader:z3,uniforms:{picked:u,grain:{value:d},isNight:n}}));f.name="Welcome | Laughing Buddha";let m=new I().fromArray(r.anchor);f.position.copy(m),f.rotation.y=Math.PI;let v=new je(new cn(.283,.212),new Qe({vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){vec2 r=abs((st-vec2(.45,.51))*2.);
      float d=pow(pow(r.x,2.45)+pow(r.y,2.45),1./2.45);
      gl_FragColor=vec4(.052,.032,.021,(1.-smoothstep(.38,.96,d))*.67);}`,transparent:!0,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.copy(m),v.position.y-=.1261,v.renderOrder=1,i.add(f,v);let g=new rs,p=new Ut(32,1,.005,20),b=new Lt(4,4,{generateMipmaps:!0,minFilter:wn,depthBuffer:!1}),y=new je(new cn(2,2),new Qe({uniforms:{lift:u,photograph:{value:b.texture}},vertexShader:V3,fragmentShader:H3,depthTest:!1,depthWrite:!1}));y.frustumCulled=!1,y.renderOrder=-10,g.add(y);let x=new Nn,E=new I,w=new I,R=new bt,U=f.quaternion.clone(),M=!1,_=!1,S=!1,C=null,P=0,L=0,k=0,N=0,z=!1,O=!1,ee=!1,Q=!0;function $(ne){Q=ne,f.visible=v.visible=ne&&!M,ni.hidden=!0}function H(ne,Fe,ye=!1){if(z=!1,ni.hidden=!0,!ne||!Q||M)return;let Le=e.position;if(Le.z>m.z+.003||Le.x<-1.449||Le.y>2.7||Le.distanceTo(m)>(ye?4.1:2.57))return;w.copy(m).project(e);let{x:ot,y:at,z:D}=w;if(D<0||D>1||Math.abs(ot)>.998||Math.abs(at)>.995||(z=!0,Fe!=="Front door"&&Fe!=="Buddha"&&Le.distanceTo(m)>1.82))return;let T=(ot+1)*innerWidth*.5,W=(1-at)*innerHeight*.5;E.copy(m),E.y+=.144,E.project(e);let J=(1-E.y)*innerHeight*.5;ni.hidden=!1;let ie=ni.offsetWidth/2,K=yi("navigation").querySelector("header").getBoundingClientRect().bottom,be="above",oe=T,Me=J-18;if(Me<K+41&&(be="side",oe=dr(T+Math.abs(W-J)*.84+ie+17,ie+8,innerWidth-ie-10),Me=W,oe-ie<T+Math.abs(W-J)*.57&&(be="below",oe=T,Me=Math.min(innerHeight-84,W+Math.abs(W-J)+39))),Me<K+15||W<K+4||innerHeight<315){ni.hidden=!0;return}ni.dataset.place=be,ni.style.left=dr(oe,ie+8,innerWidth-ie-8)+"px",ni.style.top=Me+"px"}function he(ne){if(!z||M)return!1;x.setFromCamera({x:ne.clientX*2/innerWidth-1,y:1-ne.clientY*2/innerHeight},e);let Fe=x.ray.distanceToPoint(m);return ne.pointerType==="touch"&&Fe<.145?!0:Fe>.166?!1:!!x.intersectObject(f,!1).length}function ue(ne){S=ne,O=!0,Cl.textContent=S?"Pause spin":"Spin",Cl.setAttribute("aria-pressed",String(S))}function Te(){M||!Q||(l(),M=!0,_=!1,L=0,k=0,N=0,ee=O=!0,P=s.matches?1:0,ue(!s.matches),v.visible=!1,ni.hidden=!0,o.style.cursor="",g.add(f),fr.style.setProperty("--held",0),fr.showModal(),Cl.focus({preventScroll:!0}),document.body.classList.add("holding"),a())}function X(){M&&(M=!1,_=!1,C=null,u.value=0,f.position.copy(m),f.quaternion.copy(U),i.add(f),f.visible=v.visible=Q,document.body.classList.remove("holding"),fr.close(),b.setSize(4,4),a())}function te(){!M||_||(_=!0,C=null,O=!0,s.matches&&X())}let[fe,Pe,Re,$e,kt]=r.inspection,F=new Ze,ct=new I;function Ge(){let ne=-1/0,Fe=1/0,ye=1/0,Le=-1/0;F.makeRotationFromQuaternion(R);for(let K=0;K<h.attributes.position.count;K+=17){ct.fromBufferAttribute(h.attributes.position,K).applyMatrix4(F);let be=1/(fe-ct.z),oe=(ct.x-Pe)*$e*be,Me=(ct.y-Re)*kt*be;ne=Math.max(ne,Me),Fe=Math.min(Fe,Me),ye=Math.min(ye,oe),Le=Math.max(Le,oe)}let ot=innerHeight,at=innerWidth,D=yi("caption").getBoundingClientRect().bottom,T=yi("objectActions").getBoundingClientRect().top,W=dr(ot*.026,12,38),J=Math.max(.14,(T-D-2*W)/ot),ie=Math.min(.798,J/Math.max(1,ne-Fe),.91*at/(ot*Math.max(.9,Le-ye)));return{fit:ie,x:-(ye+Le)*ie*ot/at,y:1-(D+T)/ot-(ne+Fe)*ie}}function Oe(ne){if(!M)return;if(ee){let be=Math.min(1600,Math.floor(innerWidth*t.getPixelRatio()));b.setSize(be,Math.max(1,Math.round(be*innerHeight/innerWidth))),c(b),ee=!1,O=!0}if(ne<0&&(ne=0),!O&&!S&&!_&&P===1)return;if(O=!1,P=dr(P+(_?-ne/.45:ne/.62),0,1),_&&P<=0){X();return}let Fe=we.smootherstep(P,0,1);u.value=Fe,fr.style.setProperty("--held",Fe),!_&&P>=1&&S&&!C&&(L+=ne,k+=ne*.44*we.smoothstep(L,2.2,3.18));let ye=innerHeight,Le=innerWidth;R.setFromEuler(new Pt(N,k,0,"XYZ"));let ot=Ge();p.aspect=Le/ye*fo(1,kt/$e,Fe),p.fov=fo(e.getEffectiveFOV(),Math.atan(.5/(kt*ot.fit))*360/Math.PI,Fe),p.updateProjectionMatrix();let at=Math.tan(p.fov*Math.PI/360),D=m.clone().applyMatrix4(e.matrixWorldInverse),T=m.clone().project(e),W=new bt().copy(e.quaternion).invert().multiply(U),J=Math.exp(fo(Math.log(Math.max(.1,-D.z)),Math.log(fe),Fe)),ie=fo(T.x,ot.x,Fe),K=fo(T.y,ot.y,Fe)+.21*Fe*(1-Fe);f.position.set(ie*J*at*p.aspect-Fe*Pe,K*J*at-Fe*Re,-J),f.quaternion.copy(W).slerp(R,Fe),t.render(g,p)}return ni.onclick=Te,yi("return").onclick=te,yi("forward").onclick=()=>{C=null,k=0,N=0,ue(!1),a()},Cl.onclick=()=>{L=3.2,ue(!S)},fr.oncancel=ne=>{ne.preventDefault(),te()},fr.onkeydown=ne=>{ne.key==="Escape"&&(ne.preventDefault(),ne.stopPropagation(),te()),["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(ne.key)&&(ne.preventDefault(),ue(!1),k+=(ne.key==="ArrowRight"?1:ne.key==="ArrowLeft"?-1:0)*Math.PI/12,N=dr(N+(ne.key==="ArrowDown"?1:ne.key==="ArrowUp"?-1:0)*.13,-.94,1.2)),ne.key===" "&&ne.target.tagName!=="BUTTON"&&(ne.preventDefault(),L=3.2,ue(!S))},pr.onpointerdown=ne=>{_||C||ne.button!==0||(pr.setPointerCapture(ne.pointerId),C={id:ne.pointerId,x:ne.clientX,y:ne.clientY,amount:0})},pr.onpointermove=ne=>{if(!C||ne.pointerId!==C.id)return;let Fe=ne.clientX-C.x,ye=ne.clientY-C.y;if(C.amount+=Math.hypot(Fe,ye),C.amount>3){ue(!1);let Le=4.85/Math.min(innerHeight,innerWidth);k+=Fe*Le,N=dr(N+ye*Le,-.94,1.2)}C.x=ne.clientX,C.y=ne.clientY},pr.onpointerup=ne=>{!C||ne.pointerId!==C.id||(C.amount<4&&(L=3.2,ue(!S)),C=null)},pr.onpointercancel=pr.onlostpointercapture=()=>{C=null},{locate:H,hit:he,placement:$,open:Te,restore:X,paint:Oe,resize(){M&&(ee=!0)},get held(){return M}}}var Il=i=>new I(2088.25-4.17,i-.5212,1376.7-4.46),W3=Il(70),X3=Il(220),_h=Il(192),Rl=new $r,yh=new I,_i=new I,mr=new I,ff=new Uint8Array(4);function pf(i){let e=new Pt().setFromQuaternion(i.quaternion,"YXZ"),t=Math.atan2(i.position.x-_h.x,i.position.z-_h.z),n=Math.atan(.72*i.aspect*Math.tan(we.degToRad(i.getEffectiveFOV()/2)));e.y>t+n&&(e.y=t+n,i.quaternion.setFromEuler(e))}function Pl(i,e,t){return t.copy(e).applyMatrix4(i.matrixWorldInverse),t.z>=0?!1:(t.applyMatrix4(i.projectionMatrix),t.set((1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5,0),!0)}function q3(i,e){if(!Pl(e,W3,Rl.start)||!Pl(e,X3,Rl.end))return!1;_i.set(i.clientX,i.clientY,0),Rl.closestPointToPoint(_i,!0,mr);let t=Rl.distance()/150,n=i.pointerType==="touch"?21:8;return!(_i.distanceTo(mr)>n+22*t||(Pl(e,_h,yh),_i.distanceTo(mr)>n+6*t&&Math.hypot((_i.x-yh.x)/(n+22*t),(_i.y-yh.y)/(n+10*t))>1))}var mf=new I(-652.3-4.17,15.5-.5212,288-4.46),Ms=16384/(2*Math.PI),ii=new I,Y3=[[10665,11708,19],[10712,10947,57],[11100,11140,91],[11131,11196,109],[11158,11171,130],[11196,11284,75],[11228,11244,97],[11383,11438,53],[11533,11708,56]],gf=new I(-803.3-4.17,29-.5212,1228.7-4.46),Mh=[];for(let i=-45;i<=65;i++){let e=i*7.62,t=Math.abs(i),n=Math.hypot(803.3+e,1228.7),s=8192+Ms*Math.atan2(803.3+e,1228.7),r=52.1-.025*e,o=i<0?12:14,a=t<=16?(t-3)/13:1-(t-16)/o,c=i>39?2:i<-36?6:(t<=16?7:9)+(t<=16?27.5:25.5)*Math.max(0,a)**2,l=h=>Ms*Math.atan2(h,n);Mh.push([s-12,s+12,l(r+3.2),l(r-c-1.2)]),[-36,-28,-16,16,30,39].includes(i)&&Mh.push([s-11,s+11,l(r-c+3),l(t===16?1:10)])}function Z3(i,e){let t=innerWidth,n=innerHeight;if(ii.set(2*i.clientX/t-1,1-2*i.clientY/n,.5).unproject(e).sub(e.position).normalize(),ii.x>=0||ii.z<=0)return!1;let s=e.position.x+4.17,r=e.position.z+4.46,o=Math.hypot(ii.x,ii.z),a=ii.x/o,c=ii.z/o,l=c>-a*.92,h=l?1468:705,d=s*a+r*c,u=s*c-r*a,f=Math.sqrt(h*h-u*u)-d,m=16384+Ms*Math.atan2(s+a*f,-r-c*f),v=Ms*Math.atan2(e.position.y+.5212+f*ii.y/o,h),g=(i.pointerType==="touch"?21:8)*2*Ms/(n*e.projectionMatrix.elements[5]),p=l?Mh:Y3;if(m<p[0][0]-g||m>p.at(-1)[1]+g||v<-g||v>132+g)return!1;let b=1/0,y,x;for(let[R,U,M,_=1]of p){let S=we.clamp(m,R,U),C=we.clamp(v,_,M),P=(m-S)**2+(v-C)**2;P<b&&(b=P,y=S,x=C)}if(b>g*g)return!1;_i.set(i.clientX,i.clientY,0);let E=(y-16384)/Ms,w=h*Math.tan(x/Ms);return ii.set(h*Math.sin(E)-4.17,w-.5212,-h*Math.cos(E)-4.46),Pl(e,ii,mr)?l?"Aurora Bridge":"Gas Works Park":!1}function vf(i,e,t,n){let s=q3(i,e)?"Space Needle":Z3(i,e);if(!s)return null;function r(o){let a=Math.floor(o.x*n.width/innerWidth),c=Math.floor(o.y*n.height/innerHeight);return a<0||a>=n.width||c<0||c>=n.height?!1:(t.readRenderTargetPixels(n,a,n.height-1-c,1,1,ff),ff[3]<250)}return r(_i)&&(_i.distanceToSquared(mr)<.25||r(mr))?s:null}function xf(i,e,t){let n=new Ze().lookAt(new I().fromArray(i),e,new I(0,1,0));return[i,new bt().setFromRotationMatrix(n).toArray(),we.degToRad(t)]}var yf=i=>xf(i,mf,12.8),_f=i=>xf(i,gf,12.4);function Mf(i,e){let t=i.quaternion.clone(),n=i.getEffectiveFOV(),s=e==="Gas Works Park",r=e==="Aurora Bridge",o=r?Math.min(Math.max(4.55,9.85/i.aspect),n*.51):s?Math.min(Math.max(4.35,4.55/i.aspect),n*.64):Math.min(6.4,n*.48),a=we.lerp(192,145,we.smoothstep(o,2.8,6.4)),c=new Ze().lookAt(i.position,r?gf:s?mf:Il(a),i.up),l=new bt().setFromRotationMatrix(c),h=Math.tan(we.degToRad(o/2))/Math.tan(we.degToRad(n/2)),d=performance.now();return u=>{let f=we.smoothstep(u-d,0,510);return i.quaternion.slerpQuaternions(t,l,1-(1-f)**2),i.fov=o,i.zoom=h**(1-f),i.updateProjectionMatrix(),f<1}}var zi=`uniform sampler2D horizon;
uniform sampler2D needleDetail;
uniform sampler2D parkDetail;
uniform sampler2D auroraDetail;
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
vec3 bankDetail(sampler2D atlas,vec3 base,vec2 pos,vec2 dx,vec2 dy,float halfCore,float extent,float height){
    float middle=clamp(pos.x,-halfCore,halfCore);
    vec2 uv=vec2(.5+(pos.x*2.+middle*6.)/4096.,(pos.y/height+isNight)*.5);
    vec2 gain=vec2(abs(pos.x)<halfCore?32.:8.,480./height);
    vec3 detail=textureGrad(atlas,uv,dx*gain,dy*gain).rgb;
    float fade=smoothstep(0.,36.,extent-abs(pos.x))*smoothstep(0.,28.,pos.y)
               *smoothstep(0.,23.,height-pos.y);
    return mix(base,detail,fade);
}
// Use the short angular distance across the panorama wrap. An unwrapped
// gradient at the seam would select the coarsest mip in a two-pixel strip.
vec3 skylineSample(vec2 st,vec3 d,float elevation,vec2 horizontal,vec2 offset,float forward,vec2 across){
    vec2 dx=dFdx(st),dy=dFdy(st);
    dx.x-=floor(dx.x+.5);
    dy.x-=floor(dy.x+.5);
    vec3 base=textureGrad(horizon,st,dx,dy).rgb;
    // Keep the central machinery and trusses at 8x resolution, with the
    // surrounding neighborhood at 2x horizontally. Both day/night pairs
    // include the shore seen through the structures and the first ripples.
    float column=fract(st.x)*16384.;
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
`;var bf=`uniform sampler2D rooms;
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
`;var Sf=[[[-2.84,1.34,-2.06],[-5.81,0,-4.4],[0,3.3,0]],[[-6.65,1.38,-5.94],[-7.98,0,-8.96],[-5.45,2.52,-4.18]],[[-6.58,1.43,-2.64],[-8.35,0,-4.18],[-5.8,2.6,-1.4]],[[-6.58,4.13,-6.19],[-8.36,2.76,-8.53],[-4.82,5.1,-4.38]],[[-4.66,1.46,-7.62],[-5.56,0,-9.02],[-3.47,2.49,-6.83]],[[-3.58,4.18,-7.54],[-4.74,2.76,-9.03],[-2.57,5.1,-6.62]],[[-1.76,4.12,-6.72],[-2.58,2.76,-9.01],[0,5.1,-4.31]],[[-1.85,1.32,-7.73],[-3.42,0,-9.03],[-.33,2.55,-6.42]],[[-.89,1.37,-5.5],[-1.58,0,-6.54],[1.1,2.7,-4.37]],[[-5.12,1.44,-5.54],[-5.48,0,-7.1],[-1.53,2.61,-3.68]],[[1.53,1.48,-6.93],[.05,-.42,-12.3],[3.23,3.65,.32]],[[-8.93,1.58,-2.89],[-16,-.51,-12.25],[-8.07,5.1,5.2]]];var wf=`varying vec2 st;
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
`;var Tf=`varying vec2 st;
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
`;function Ef(i){i.depthTexture=new pi(i.width,i.height,Fn);let e=new Lt(1,1,{depthBuffer:!1}),t=new Lt(1,1,{depthBuffer:!1}),n={colorMap:{value:i.texture},depthMap:{value:i.depthTexture},fieldMap:{value:e.texture},lens:{value:new St},texel:{value:new de}},s=`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,r=new cn(2,2),o=l=>{let h=new je(r,new Qe({vertexShader:s,fragmentShader:l,uniforms:n,depthTest:!1,depthWrite:!1}));return h.frustumCulled=!1,h},a=o(wf),c=o(Tf);return{texture:t.texture,render(l,h){let{width:d,height:u}=i;e.setSize(Math.ceil(d/2),Math.ceil(u/2)),t.setSize(d,u);let f=h.projectionMatrix.elements;n.lens.value.set(2/f[0],2/f[5],1/h.near,1/h.far),n.texel.value.set(1/d,1/u),l.setRenderTarget(e),l.render(a,h),l.setRenderTarget(t),l.render(c,h),l.setRenderTarget(null)}}}function Af(i){let e=[],t=53209,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(o,a,c){if(!/^Eastlake \| (Trees and parking|Hillside block|Back gardens)/.test(o)||![22,44,45,46,57].includes(a))return;let l=c.index.array,h=[];for(let d=0;d<l.length;){let u=l[d+1];if(l[d]!==u+13||l[d+2]!==u+2||l[d+59]!==u+14){h.push(l[d++],l[d++],l[d++]);continue}let f=new Zt,m=new I;for(let b=0;b<32;b++)f.expandByPoint(m.fromBufferAttribute(c.attributes.position,u+b));let v=f.getCenter(new I),g=f.getSize(m).multiplyScalar(.54),p=n();for(let b=0;b<6;b++){let y=b*2.4+n()*.8,x=b?.51+n()*.24:0,E=new I(Math.cos(y)*x,b?n()*1.1-.64:.41,Math.sin(y)*x).multiply(g),w=g.clone().multiplyScalar(b?.43+.31*n():.79);w.y*=1.1;let R=new Ze().compose(E.add(v),new bt().setFromEuler(new Pt(n()*.8,y,n()*.45)),w),U=new Je().setRGB(.105+p*.16,.208+p*.15,.108+p*.036).multiplyScalar(.82+n()*.37);e.push([R,U])}d+=60}h.length!==l.length&&c.setIndex(h)}function r(){if(!e.length)return null;let o=new Qe({uniforms:{isNight:i.isNight,sun:i.sun},vertexShader:`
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
        }`}),a=new os(new qr(1,0),o,e.length);return e.forEach(([c,l],h)=>{a.setMatrixAt(h,c),a.setColorAt(h,l)}),a.userData.group=19,a.name="Eastlake | Canopy",e.length=0,a}return{gather:s,finish:r}}var Cf=[[94,-845,-1601,-805,-1602,-806,-1611,-708,-1614,-707,-1601,-696,-1599,-695,-1559,-709,-1558,-709,-1542,-844,-1542],[93,-4807,-2487,-4793,-2538,-4784,-2535,-4777,-2561,-4787,-2563,-4770,-2625,-4671,-2606,-4673,-2598,-4649,-2592,-4655,-2568,-4638,-2563,-4636,-2570,-4569,-2553,-4571,-2545,-4538,-2536,-4580,-2394,-4592,-2398,-4599,-2375,-4644,-2386,-4640,-2405,-4648,-2407,-4652,-2390,-4703,-2402,-4696,-2427,-4751,-2441,-4747,-2458,-4798,-2465,-4796,-2470,-4804,-2471,-4800,-2485],[84,-5058,-2741,-5056,-2767,-5068,-2766,-5064,-2832,-4851,-2830,-4851,-2821,-4814,-2820,-4816,-2757,-4832,-2757,-4827,-2677,-4840,-2677,-4841,-2650,-4890,-2652,-4889,-2672,-4898,-2673,-4898,-2652,-4944,-2654,-4944,-2673,-4952,-2673,-4952,-2655,-4999,-2656,-4999,-2676,-5009,-2677,-5009,-2658,-5055,-2660,-5055,-2685,-5071,-2686,-5066,-2741],[93,-4782,-2724,-4781,-2751,-4793,-2751,-4789,-2816,-4686,-2819,-4686,-2811,-4663,-2806,-4576,-2809,-4577,-2800,-4541,-2799,-4543,-2731,-4555,-2732,-4557,-2704,-4548,-2704,-4550,-2651,-4565,-2652,-4566,-2627,-4611,-2628,-4611,-2648,-4621,-2648,-4621,-2629,-4666,-2631,-4666,-2652,-4676,-2652,-4676,-2638,-4723,-2640,-4722,-2659,-4733,-2660,-4734,-2641,-4781,-2642,-4780,-2669,-4794,-2669,-4792,-2724],[98,-4966,-2943,-4970,-3053,-4866,-3049,-4865,-3036,-4847,-3036,-4848,-3005,-4865,-3005,-4867,-2952,-4904,-2952,-4904,-2943],[72,-4747,-3064,-4747,-3047,-4720,-3047,-4720,-3012,-4744,-3013,-4745,-2943,-4790,-2944,-4789,-2960,-4823,-2960,-4822,-3048,-4801,-3048,-4801,-3064],[70,-4659,-2974,-4661,-3027,-4570,-3032,-4568,-2993,-4551,-2993,-4550,-2951,-4570,-2950,-4568,-2898,-4657,-2898,-4668,-2974],[97,-4774,-3138,-4567,-3137,-4572,-3072,-4762,-3071,-4762,-3089,-4774,-3089],[121,-4021,-2690,-3938,-2689,-3942,-2466,-3958,-2452,-4024,-2493],[76,-2498,-2494,-2498,-2514,-2513,-2514,-2510,-2685,-2409,-2680,-2409,-2598,-2419,-2598,-2424,-2557,-2425,-2452,-2475,-2452,-2475,-2494],[94,-2256,-2549,-2161,-2546,-2163,-2447,-2256,-2450],[97,-2255,-2590,-2254,-2689,-2161,-2686,-2162,-2588],[97,-1843,-2695,-1843,-2689,-1795,-2695,-1781,-2689,-1783,-2581,-1877,-2580,-1879,-2690],[102,-1781,-2552,-1780,-2448,-1878,-2447,-1878,-2555],[68,-1573,-2691,-1569,-2521,-1608,-2522,-1608,-2510,-1649,-2510,-1654,-2691],[99,-4254,-3111,-4196,-3109,-4197,-3089,-4172,-3088,-4177,-2955,-4190,-2956,-4192,-2910,-4251,-2909,-4252,-2954,-4282,-2955,-4277,-3089,-4255,-3088],[91,-4034,-3059,-4019,-3059,-4016,-3066,-3901,-3064,-3901,-3057,-3888,-3057,-3890,-2947,-3940,-2941,-3940,-2947,-3977,-2943,-3977,-2949,-3985,-2949,-3985,-2941,-4021,-2942,-4021,-2950,-4036,-2950],[100,-4015,-3224,-3895,-3222,-3896,-3213,-3884,-3212,-3885,-3123,-3900,-3123,-3901,-3103,-4015,-3104,-4014,-3126,-4031,-3127,-4028,-3216,-4015,-3216],[99,-3859,-3214,-3847,-3213,-3847,-3221,-3727,-3220,-3727,-3210,-3715,-3210,-3717,-3120,-3732,-3121,-3732,-3100,-3846,-3102,-3846,-3123,-3862,-3124],[96,-3813,-2937,-3849,-2938,-3849,-2948,-3861,-2948,-3861,-3049,-3847,-3049,-3847,-3065,-3729,-3064,-3729,-3054,-3718,-3053,-3720,-2944,-3733,-2944,-3733,-2938,-3777,-2945,-3777,-2938,-3808,-2938,-3812,-2946],[97,-3561,-3057,-3498,-3057,-3497,-2935,-3562,-2934,-3562,-2989,-3570,-2989,-3570,-3003,-3561,-3003],[102,-3383,-3051,-3320,-3052,-3314,-2957,-3322,-2939,-3380,-2937,-3381,-2989,-3392,-2988,-3392,-3006,-3382,-3007],[103,-3472,-3057,-3409,-3055,-3410,-2939,-3471,-2935,-3477,-3001,-3471,-3001],[100,-3291,-3048,-3229,-3049,-3224,-2956,-3229,-2940,-3291,-2935,-3291,-2989,-3302,-2989,-3302,-3002,-3291,-3002],[196,-1554,-4147,-1515,-4147,-1515,-4162,-1249,-4161,-1249,-4145,-1212,-4145,-1211,-3862,-1250,-3863,-1251,-3844,-1341,-3844,-1341,-3819,-1425,-3819,-1425,-3843,-1515,-3844,-1515,-3865,-1554,-3865],[57,-1971,-4090,-1970,-3862,-2045,-3861,-2046,-4017,-2031,-4017,-2031,-4090],[160,-1517,-3608,-1027,-3611,-1023,-3363,-1059,-3326,-1059,-3304,-1519,-3304,-1567,-3346,-1566,-3549,-1517,-3550],[55,-2843,-1339,-2622,-1338,-2623,-1243,-2640,-1243,-2640,-1151,-2861,-1152,-2861,-1246,-2846,-1246],[101,-3308,-1679,-3396,-1681,-3399,-1836,-3304,-1813,-3301,-1728],[91,-1369,-1305,-1343,-1305,-1343,-1320,-1288,-1320,-1288,-1336,-1229,-1336,-1230,-1192,-1363,-1189,-1363,-1201,-1370,-1201],[49,-1112,-1424,-1110,-1552,-1103,-1552,-1103,-1563,-1027,-1561,-1020,-1542,-1021,-1493,-1027,-1493,-1027,-1367,-994,-1367,-992,-1307,-985,-1307,-984,-1282,-994,-1281,-993,-1214,-1074,-1212,-1083,-1268,-1073,-1268,-1074,-1316,-1087,-1316,-1088,-1364,-1104,-1363,-1102,-1424],[71,-975,-2105,-968,-2105,-969,-2150,-854,-2150,-854,-2106,-845,-2106,-844,-2082,-854,-2082,-854,-2010,-957,-2010,-957,-2018,-968,-2018],[74,-2247,-2138,-2174,-2140,-2171,-2032,-2244,-2030],[23,-3031,-1268,-3066,-1267,-3064,-1220,-3167,-1219,-3169,-1342,-3031,-1343],[103,1896,-1669,1776,-1669,1777,-1751,1826,-1751,1826,-1743,1839,-1751,1839,-1743,1849,-1743,1849,-1750,1897,-1750,1902,-1686],[117,1761,-1589,1898,-1588,1898,-1479,1759,-1480],[98,2193,-2198,2248,-2198,2248,-2173,2265,-2173,2265,-2160,2271,-2160,2271,-2017,2168,-2016,2168,-2160,2192,-2160],[184,-473,-3575,-228,-3576,-227,-3327,-478,-3325],[90,1375,-3567,1471,-3568,1471,-3558,1606,-3567,1607,-3519,1594,-3518,1594,-3503,1609,-3503,1610,-3423,1583,-3423,1583,-3410,1592,-3411,1593,-3356,1499,-3358,1499,-3365,1387,-3356,1386,-3410,1396,-3410,1396,-3423,1373,-3423],[89,1365,-3997,1455,-3997,1455,-3985,1468,-3985,1468,-3997,1524,-3998,1526,-3871,1366,-3879],[93,1529,-4043,1366,-4042,1365,-4121,1521,-4121],[96,1725,-3994,1725,-3879,1661,-3879,1661,-3885,1654,-3879,1551,-3880,1551,-3994,1652,-3994,1652,-3982,1660,-3982,1660,-3994],[94,1748,-3997,1821,-3996,1823,-3982,1823,-3996,1897,-3996,1896,-3900,1837,-3894,1837,-3900,1769,-3895,1769,-3901,1748,-3901],[100,1722,-4040,1550,-4040,1550,-4121,1722,-4121,1730,-4088,1722,-4088],[101,1750,-4121,1811,-4120,1809,-4038,1751,-4038],[108,1895,-4032,1829,-4038,1829,-4119,1892,-4119],[111,2298,-2562,2292,-2571,2292,-2675,2321,-2675,2321,-2691,2421,-2691,2421,-2675,2459,-2675,2451,-2478,2420,-2478,2420,-2461,2319,-2461,2319,-2478,2289,-2478,2289,-2562],[75,2290,-3042,2392,-3043,2392,-3030,2395,-3042,2450,-3043,2450,-2933,2300,-2931,2300,-2947,2291,-2947],[94,2470,-3042,2628,-3038,2627,-2928,2468,-2934],[76,2287,-3197,2341,-3197,2341,-3187,2347,-3187,2347,-3197,2439,-3201,2447,-3195,2447,-3088,2288,-3085],[68,2483,-3201,2635,-3196,2635,-3083,2476,-3087,2476,-3188,2483,-3188],[71,2943,-2675,2943,-2590,2862,-2590,2862,-2675],[133,5015,-3516,5015,-3615,4982,-3615,4981,-4088,5582,-3937,5539,-3766,5456,-3766,5452,-3055,4982,-3054,4981,-3516],[89,461,-1588,563,-1589,565,-1404,462,-1403],[76,2525,-2074,2525,-2107,2508,-2107,2508,-2121,2524,-2121,2523,-2174,2506,-2175,2506,-2189,2523,-2189,2522,-2223,2501,-2223,2501,-2263,2626,-2264,2622,-2033,2499,-2034,2499,-2074],[108,2815,-1718,2757,-1719,2756,-1770,2763,-1770,2763,-1854,2771,-1854,2771,-1880,2747,-1880,2748,-1952,2764,-1954,2765,-2131,2849,-2130,2849,-2146,3191,-2144,3116,-2059,3153,-2026,2928,-1758,2916,-1756,2916,-1730,2908,-1731,2909,-1719,2848,-1718,2848,-1733,2816,-1733],[96,2557,-4150,2600,-4150,2600,-4103,2623,-4103,2623,-4037,2603,-4037,2603,-3989,2527,-3991,2528,-4135,2557,-4135],[95,-2393,-2315,-2243,-2312,-2244,-2218,-2395,-2220],[35,-2416,-1388,-2313,-1386,-2319,-1212,-2422,-1216],[93,-2855,-3619,-2851,-3448,-2884,-3447,-2884,-3432,-2965,-3431,-2965,-3453,-3033,-3453,-3035,-3617],[78,-2851,-3305,-2853,-3471,-2670,-3474,-2668,-3307],[75,-1735,-3561,-1602,-3561,-1601,-3447,-1734,-3451],[61,-2153,-2181,-2097,-2181,-2097,-2196,-2058,-2196,-2056,-2039,-2151,-2039],[81,-3475,-2645,-3469,-2681,-3379,-2681,-3379,-2661,-3372,-2661,-3372,-2577,-3413,-2576,-3413,-2545,-3473,-2545],[49,-1328,-1731,-1254,-1731,-1251,-1547,-1240,-1547,-1239,-1514,-1250,-1514,-1250,-1472,-1368,-1471,-1371,-1663,-1327,-1664],[103,-1694,-3079,-1694,-3047,-1682,-3047,-1682,-3032,-1635,-3031,-1635,-3045,-1624,-3045,-1624,-3078,-1585,-3078,-1585,-3063,-1566,-3063,-1566,-3026,-1584,-3026,-1583,-2946,-1734,-2945,-1734,-3026,-1748,-3026,-1748,-3074],[59,-3031,-2210,-3019,-2210,-3020,-2229,-2938,-2230,-2936,-2077,-3021,-2076,-3022,-2136,-3033,-2135],[98,-2393,-4015,-2397,-3846,-3031,-3848,-3031,-4015],[72,-470,-3238,-290,-3232,-290,-3184,-279,-3184,-278,-3146,-284,-3146,-284,-3121,-290,-3121,-290,-3090,-468,-3080],[65,-2414,-2171,-2325,-2173,-2324,-2119,-2301,-2119,-2300,-2076,-2318,-2075,-2318,-2036,-2372,-2034,-2371,-2091,-2415,-2090],[104,2943,-2542,2943,-2694,3129,-2695,3129,-2755,3172,-2755,3172,-2700,3236,-2700,3236,-2543],[96,-992,-3850,-992,-4151,-678,-4150,-678,-3850],[53,-832,-3300,-836,-3619,-653,-3621,-648,-3303],[64,-683,-3200,-678,-3123,-806,-3119,-808,-3202],[89,-785,-3102,-714,-3102,-713,-2962,-728,-2962,-728,-2954,-817,-2953,-818,-3018,-784,-3018],[106,-680,-2682,-676,-2568,-668,-2569,-666,-2396,-815,-2394,-819,-2680],[97,459,-2296,526,-2296,526,-2218,459,-2218],[62,4442,-2578,4529,-2446,4018,-2112,3932,-2244],[90,550,-2297,616,-2296,615,-2218,549,-2219],[106,2778,-2195,2788,-2195,2786,-2366,2777,-2366,2777,-2385,3211,-2390,3211,-2380,3316,-2381,3316,-2372,3335,-2372,3335,-2344,3366,-2344,3366,-2303,3318,-2297,3319,-2240,3287,-2239,3288,-2225,3267,-2224,3267,-2170,3101,-2175,3100,-2272,2986,-2270,2987,-2171,2778,-2168],[45,-3209,-2254,-3180,-2255,-3180,-2276,-3138,-2276,-3136,-2138,-3164,-2138,-3164,-2123,-3190,-2123,-3190,-2137,-3207,-2137],[66,-3343,-2353,-3250,-2354,-3248,-2176,-3340,-2175],[59,-4934,-2210,-4840,-2166,-4886,-2070,-4980,-2114],[50,-2847,-2220,-2810,-2220,-2809,-2198,-2801,-2198,-2800,-2043,-2889,-2041,-2891,-2192,-2847,-2193],[96,-2503,-2255,-2428,-2257,-2427,-2140,-2449,-2139,-2448,-2032,-2535,-2032,-2536,-2147,-2502,-2148],[62,-1542,-2228,-1542,-2309,-1413,-2310,-1412,-2230,-1441,-2229,-1441,-2220,-1461,-2220,-1461,-2229,-1499,-2229,-1498,-2221,-1516,-2220,-1516,-2230],[50,-4307,-2233,-4277,-2295,-4186,-2251,-4221,-2178,-4233,-2184,-4245,-2160,-4300,-2186,-4283,-2222],[82,-2013,-2229,-1930,-2231,-1928,-2092,-2011,-2091],[72,-1590,-2047,-1722,-2046,-1725,-2253,-1744,-2253,-1744,-2318,-1572,-2320,-1571,-2240,-1593,-2239],[53,-811,-2313,-663,-2313,-663,-2215,-701,-2215,-701,-2068,-691,-2068,-691,-2014,-811,-2014],[73,-686,-1725,-685,-1642,-784,-1641,-785,-1723],[88,-827,-1402,-813,-1402,-811,-1485,-643,-1488,-643,-1447,-655,-1447,-658,-1168,-813,-1169,-812,-1302,-837,-1303],[43,-203,-1275,-174,-1275,-174,-1264,-112,-1264,-113,-1190,-168,-1190,-168,-1181,-197,-1181,-197,-1189,-207,-1190],[51,564,-2169,607,-2169,607,-2155,622,-2155,622,-2041,603,-2041,603,-2031,547,-2041,547,-2157,564,-2157],[60,526,-2031,450,-2039,450,-2159,477,-2159,477,-2171,506,-2171,506,-2159,526,-2159],[58,645,-2675,782,-2677,785,-2501,648,-2499],[103,2283,-4015,2282,-4114,2351,-4114,2352,-4099,2378,-4099,2377,-4116,2416,-4117,2423,-3922,2266,-3920,2265,-4014],[83,1948,-3565,1984,-3565,1984,-3546,2009,-3546,2009,-3515,2022,-3516,2022,-3487,2011,-3487,2011,-3439,2022,-3439,2022,-3344,1978,-3344,1979,-3329,1922,-3328,1927,-3549,1948,-3549],[83,1927,-2494,1934,-2494,1933,-2587,1966,-2588,1960,-2665,1964,-2671,2040,-2672,2039,-2588,2071,-2588,2071,-2492,2081,-2493,2081,-2458,2004,-2457,2004,-2442,1933,-2444],[25,884,-4098,929,-4098,929,-4106,941,-4107,946,-4096,946,-4121,971,-4121,972,-4098,991,-4098,992,-4034,975,-4034,975,-4011,940,-4011,940,-4034,886,-4034,885,-4052,866,-4051,865,-4078,884,-4078],[58,-5,-2470,103,-2470,103,-2388,-5,-2388],[103,-93,-3078,-74,-3078,-74,-3112,-19,-3113,-19,-3078,5,-3079,7,-2946,-1,-2945,-1,-2932,-35,-2931,-35,-2943,-90,-2942],[27,2505,-4030,2447,-4030,2446,-4131,2465,-4131,2465,-4145,2513,-4145,2513,-4117,2504,-4117],[69,1394,-3114,1527,-3114,1534,-2963,1387,-2963],[97,1208,-2495,1207,-2691,1308,-2691,1303,-2481,1272,-2481,1272,-2495],[76,1179,-4148,1361,-4148,1361,-4044,1305,-4044,1305,-4033,1263,-4033,1263,-4010,1274,-4010,1274,-4026,1333,-4026,1333,-3862,1178,-3862],[95,822,-2691,982,-2691,983,-2467,840,-2467,840,-2606,822,-2606],[111,344,-4046,460,-4046,460,-4007,483,-4006,483,-4046,603,-4045,602,-3878,344,-3879],[49,1934,-4073,2038,-4072,2037,-3986,2053,-3986,2052,-3943,1918,-3945,1919,-3989,1933,-3989],[78,1742,-3450,1654,-3449,1654,-3558,1664,-3558,1664,-3577,1736,-3577],[86,1559,-3155,1708,-3156,1710,-2945,1561,-2944],[69,612,-2539,611,-2514,550,-2514,550,-2541,534,-2541,536,-2669,623,-2667,622,-2538],[58,-87,-3299,-87,-3617,34,-3618,34,-3596,43,-3596,36,-3530,43,-3530,43,-3505,36,-3505,43,-3383,35,-3383,35,-3344,42,-3344,36,-3295],[58,3291,-3702,3494,-3755,3463,-3710,3288,-3376],[32,2955,-4050,3001,-4061,2968,-4193,3087,-4222,3154,-3960,3036,-3930,3029,-3955,2982,-3944],[54,1763,-2546,1774,-2546,1773,-2687,1801,-2688,1801,-2702,1852,-2702,1852,-2689,1882,-2689,1889,-2466,1774,-2462,1764,-2467],[62,567,-3377,567,-3366,598,-3365,598,-3301,445,-3301,446,-3610,536,-3610,534,-3377],[60,356,-2676,427,-2677,423,-2518,342,-2517,342,-2493,326,-2493,326,-2478,272,-2478,270,-2638,357,-2639],[56,931,-3598,984,-3598,995,-3575,993,-3373,940,-3373,940,-3406,886,-3406,885,-3568,923,-3568],[88,320,-3587,380,-3587,380,-3532,421,-3533,422,-3374,373,-3374,373,-3379,279,-3374,278,-3532,320,-3532],[103,47,-3104,103,-3104,103,-3069,125,-3069,126,-2942,24,-2941,23,-3071,47,-3071],[109,1918,-3140,2082,-3141,2083,-2956,1920,-2955],[30,1360,-3473,1175,-3474,1176,-3610,1361,-3608],[93,2109,-2625,2158,-2620,2162,-2649,2208,-2648,2210,-2621,2260,-2624,2259,-2499,2248,-2499,2247,-2441,2120,-2441,2121,-2529,2108,-2529],[89,1658,-3358,1741,-3358,1741,-3381,1768,-3381,1767,-3526,1744,-3526,1743,-3607,1910,-3608,1910,-3527,1883,-3526,1883,-3382,1906,-3382,1908,-3301,1658,-3296],[72,3113,-3668,3257,-3705,3251,-3679,3253,-3410,3120,-3375,3118,-3478,3135,-3479,3134,-3586,3119,-3586],[34,685,-4010,685,-4047,668,-4047,668,-4094,785,-4094,785,-3906,636,-3906,636,-4010],[83,688,-3146,773,-3146,773,-3124,789,-3125,784,-2964,650,-2964,650,-3125,688,-3125],[84,522,-3188,555,-3188,555,-3175,575,-3175,575,-3118,613,-3118,613,-2989,458,-2989,458,-3129,497,-3129,497,-3171,522,-3171],[59,149,-2665,234,-2666,233,-2506,178,-2505,178,-2518,136,-2518,134,-2653],[31,-218,-3621,-129,-3619,-129,-3515,-218,-3515],[51,2525,-3298,2523,-3608,2641,-3608,2642,-3299],[52,2222,-4092,2282,-4093,2282,-4032,2222,-4065],[99,2222,-4100,2222,-4011,2238,-4011,2238,-3906,2077,-3906,2077,-4100],[59,-115,-2654,-64,-2654,-63,-2636,-41,-2636,-39,-2465,-65,-2465,-65,-2453,-114,-2453],[51,2255,-3045,2217,-3045,2217,-3009,2196,-3009,2196,-2981,2106,-2981,2105,-3102,2238,-3102,2238,-3083,2255,-3083],[75,1208,-3408,1234,-3408,1234,-3422,1303,-3423,1303,-3360,1332,-3360,1332,-3306,1303,-3306,1303,-3299,1209,-3305],[67,120,-3612,244,-3617,247,-3297,121,-3294,114,-3346,121,-3346,114,-3472,120,-3472,120,-3504,113,-3504,113,-3532,121,-3532,121,-3569,113,-3569],[91,-187,-3097,-133,-3098,-132,-3061,-111,-3062,-109,-2934,-211,-2933,-213,-3061,-187,-3062],[162,3297,-2656,3320,-2644,3363,-2726,3293,-2763,3416,-2998,3622,-2890,3544,-2741,3563,-2731,3436,-2489,3282,-2569,3298,-2599,3273,-2612],[90,2775,-3480,2789,-3485,2780,-3521,2879,-3544,2879,-3566,2858,-3565,2858,-3590,2906,-3591,2907,-3615,3009,-3623,3010,-3373,2782,-3321,2782,-3362,2790,-3364,2786,-3384,2793,-3386],[75,3014,-3168,3091,-3263,3064,-3278,3075,-3301,3104,-3286,3114,-3309,3223,-3261,3199,-3216,3112,-3102,2980,-3004,2837,-2953,2767,-2945,2756,-3090,2782,-3092,2784,-3061,2906,-3096],[44,2303,-3608,2419,-3607,2418,-3297,2302,-3297],[89,2042,-3567,2265,-3576,2267,-3392,2133,-3385,2133,-3391,2080,-3390,2079,-3464,2044,-3464],[84,1763,-3110,1802,-3110,1802,-3121,1873,-3113,1873,-3088,1889,-3088,1888,-2948,1789,-2943,1789,-2949,1745,-2949,1747,-3088,1763,-3088],[49,1639,-2637,1675,-2637,1675,-2619,1702,-2619,1702,-2591,1715,-2591,1715,-2555,1705,-2555,1706,-2487,1608,-2485,1606,-2617,1639,-2617],[90,1587,-2495,1490,-2495,1489,-2662,1586,-2663],[75,1369,-2495,1367,-2627,1454,-2629,1456,-2497],[80,1185,-3158,1340,-3158,1339,-2942,1185,-2943],[55,824,-4036,871,-4036,872,-4024,911,-4022,912,-3978,976,-3978,982,-3891,898,-3890,894,-3960,895,-3889,826,-3889],[45,836,-3181,985,-3182,986,-3096,931,-3096,931,-3030,985,-3030,985,-2943,838,-2942],[80,733,-3549,718,-3549,717,-3448,631,-3448,631,-3555,644,-3555,644,-3580,718,-3580,718,-3572,733,-3572],[105,445,-2667,529,-2667,530,-2516,522,-2516,523,-2474,460,-2474,458,-2518,447,-2518],[64,313,-3891,266,-3891,266,-4036,313,-4036],[107,148,-3074,313,-3075,313,-2988,293,-2987,293,-2922,168,-2921,167,-2988,148,-2988],[96,88,-4062,255,-4063,255,-3859,85,-3858],[70,73,-2558,-9,-2558,-9,-2687,73,-2687],[141,57,-3879,-50,-3873,-50,-3881,-87,-3881,-87,-3927,-96,-3927,-98,-4131,64,-4131,65,-3927,57,-3926],[48,-227,-3327,-226,-3457,-176,-3458,-176,-3470,-154,-3470,-141,-3454,-137,-3424,-124,-3424,-124,-3397,-137,-3398,-142,-3301,-220,-3301,-220,-3328],[57,-262,-2590,-245,-2590,-245,-2672,-164,-2673,-164,-2642,-153,-2642,-152,-2594,-162,-2594,-162,-2567,-178,-2567,-178,-2542,-165,-2542,-164,-2493,-176,-2493,-176,-2458,-258,-2457],[63,-278,-3060,-279,-2935,-470,-2935,-470,-3061],[88,-411,-2677,-319,-2671,-319,-2388,-470,-2388,-470,-2671,-411,-2671],[52,291,-1533,222,-1533,220,-1741,245,-1741,245,-1756,272,-1757,273,-1741,295,-1741],[52,2183,-1532,2183,-1611,2119,-1611,2119,-1701,2424,-1703,2425,-1612,2379,-1611,2379,-1521,2424,-1521,2424,-1428,2119,-1426,2118,-1520,2157,-1520,2157,-1531],[53,2359,-1522,2358,-1609,2212,-1607,2212,-1520],[77,2129,-2026,1929,-2029,1931,-2190,2015,-2189,2015,-2176,2083,-2175,2083,-2189,2132,-2188],[62,-81,-2239,51,-2241,53,-2043,-80,-2042],[25,3199,-1502,3258,-1451,3214,-1400,3155,-1452],[102,1761,-1389,1860,-1389,1861,-1202,1762,-1202],[69,817,-1720,982,-1722,983,-1625,819,-1624],[93,699,-1707,786,-1708,786,-1670,799,-1671,801,-1611,788,-1611,789,-1578,701,-1576],[95,780,-1272,780,-1236,793,-1236,793,-1182,780,-1182,780,-1171,670,-1170,669,-1271],[57,933,-1255,933,-1232,950,-1231,951,-1171,840,-1170,838,-1253],[72,650,-2237,786,-2239,788,-2036,652,-2035],[93,627,-1278,630,-1171,574,-1171,574,-1277],[81,371,-1641,388,-1640,386,-1611,408,-1610,408,-1584,429,-1583,422,-1457,379,-1458,380,-1483,330,-1485,346,-1635,371,-1634],[104,-453,-2240,-351,-2239,-352,-2214,-237,-2213,-237,-2239,-130,-2239,-131,-2057,-454,-2059],[58,-286,-1379,-372,-1379,-372,-1411,-475,-1411,-474,-1497,-286,-1497],[69,92,-1342,146,-1342,147,-1196,92,-1196],[99,1891,-2041,1852,-2041,1852,-2029,1797,-2029,1797,-2043,1763,-2042,1762,-2179,1802,-2179,1802,-2233,1850,-2233,1850,-2181,1890,-2181],[100,103,-2214,197,-2214,197,-2179,305,-2178,305,-2214,420,-2214,419,-2045,103,-2045],[69,579,-1739,672,-1740,673,-1602,580,-1601],[64,323,-1278,421,-1276,422,-1156,340,-1155,340,-1228,324,-1228],[52,2497,-1700,2604,-1701,2606,-1437,2592,-1437,2593,-1373,2501,-1372],[51,92,-1425,91,-1509,194,-1510,196,-1421,164,-1421,164,-1409,121,-1408,121,-1422],[38,3032,-1298,3083,-1257,3048,-1215,2998,-1257],[103,490,-1239,483,-1293,541,-1294,544,-1171,464,-1170,462,-1239],[98,167,-1295,251,-1295,253,-1181,168,-1181],[54,3724,-2121,3866,-2001,3476,-1543,3334,-1662],[22,3087,-1254,3143,-1204,3107,-1165,3052,-1215],[44,2383,-2051,2383,-2162,2375,-2162,2375,-2183,2384,-2183,2384,-2207,2451,-2207,2449,-2007,2384,-2007,2384,-2031,2377,-2031,2377,-2051],[47,2079,-1579,1942,-1578,1941,-1758,2080,-1758],[79,854,-1557,963,-1556,962,-1425,873,-1425,873,-1487,854,-1487],[50,4875,-2411,4965,-2389,4942,-2299,4852,-2322],[49,4843,-2637,4932,-2612,4905,-2518,4816,-2543],[49,4887,-2412,4798,-2438,4825,-2530,4913,-2505],[46,4666,-2191,4831,-2241,4841,-2207,4676,-2157],[63,4634,-2378,4713,-2677,4830,-2646,4750,-2346],[118,2599,-2718,2599,-2697,2610,-2697,2610,-2677,2599,-2677,2599,-2653,2612,-2653,2611,-2619,2599,-2619,2599,-2501,2612,-2501,2612,-2479,2600,-2473,2612,-2473,2612,-2439,2600,-2440,2600,-2421,2481,-2421,2482,-2718],[94,342,-3196,432,-3195,432,-3142,342,-3142],[97,342,-3112,432,-3113,432,-3060,342,-3060],[122,340,-3030,433,-3030,433,-2927,339,-2927],[106,-470,-1188,-470,-1297,-423,-1297,-423,-1280,-288,-1280,-284,-1168,-323,-1168,-323,-1184,-331,-1184,-331,-1168,-367,-1168,-367,-1184,-376,-1184,-376,-1168,-413,-1168,-413,-1181,-424,-1181,-424,-1196,-434,-1196,-434,-1183],[27,-1372,-2286,-1360,-2286,-1360,-2307,-1293,-2308,-1292,-2253,-1277,-2237,-1277,-2206,-1369,-2206,-1363,-2264,-1372,-2264],[109,-2150,-1750,-2067,-1750,-2068,-1681,-2150,-1682],[114,-2152,-1650,-2069,-1649,-2070,-1581,-2153,-1580],[120,-2154,-1552,-2072,-1551,-2072,-1479,-2155,-1479],[165,-2291,-3631,-1968,-3631,-1963,-3604,-1937,-3604,-1934,-3584,-1891,-3584,-1891,-3609,-1750,-3599,-1750,-3443,-1934,-3443,-1934,-3305,-2068,-3305,-2068,-3320,-2134,-3320,-2134,-3304,-2298,-3304,-2298,-3613,-2291,-3613],[78,-2278,-1714,-2249,-1714,-2248,-1720,-2186,-1714,-2187,-1634,-2279,-1635],[118,-2283,-1487,-2284,-1581,-2184,-1581,-2184,-1487],[79,-2366,-1720,-2314,-1714,-2314,-1634,-2405,-1635,-2405,-1714],[113,-2411,-1487,-2411,-1582,-2312,-1582,-2312,-1487],[76,-2895,-2563,-2896,-2689,-2785,-2696,-2783,-2564],[107,-2781,-2510,-2778,-2415,-2895,-2412,-2895,-2458,-2888,-2458,-2895,-2507,-2839,-2507,-2838,-2518,-2819,-2518,-2819,-2511],[71,1665,-1468,1549,-1468,1548,-1596,1664,-1597],[88,989,-2080,978,-2080,978,-2042,887,-2041,887,-2028,847,-2028,846,-2204,874,-2204,874,-2263,993,-2260],[96,1556,-1342,1613,-1342,1613,-1353,1669,-1353,1669,-1367,1732,-1367,1732,-1239,1727,-1239,1727,-1227,1672,-1227,1672,-1216,1615,-1216,1615,-1202,1563,-1202,1563,-1214,1556,-1214],[41,-43,-1510,-3,-1510,-1,-1422,-29,-1422,-29,-1411,-75,-1411,-75,-1422,-104,-1422,-106,-1530,-44,-1530],[48,-169,-1411,-259,-1411,-257,-1602,-137,-1601,-137,-1513,-168,-1514],[45,2283,-2207,2351,-2208,2351,-2182,2360,-2183,2360,-2162,2351,-2162,2352,-2051,2359,-2051,2359,-2034,2351,-2034,2351,-2008,2286,-2007],[99,1705,-2034,1565,-2034,1566,-2181,1597,-2181,1593,-2252,1728,-2259,1728,-2179,1705,-2179],[59,1498,-2127,1525,-2127,1525,-2019,1371,-2018,1370,-2123,1398,-2123,1398,-2132,1497,-2133],[104,1358,-1262,1357,-1373,1367,-1374,1366,-1478,1392,-1478,1391,-1574,1369,-1599,1321,-1599,1321,-1585,1204,-1583,1200,-1724,1416,-1727,1416,-1706,1458,-1706,1486,-1685,1501,-1652,1502,-1632,1515,-1631,1516,-1557,1502,-1557,1503,-1537,1515,-1537,1517,-1440,1501,-1440,1502,-1417,1514,-1417,1515,-1332,1502,-1332,1502,-1301,1519,-1301,1520,-1203,1373,-1206,1372,-1262],[61,1183,-2122,1210,-2122,1210,-2132,1313,-2131,1312,-2122,1340,-2122,1339,-2017,1183,-2018],[54,702,-1504,794,-1502,795,-1456,790,-1446,767,-1446,766,-1399,702,-1400],[52,94,-1750,127,-1750,127,-1743,194,-1743,196,-1658,161,-1658,161,-1647,101,-1646],[44,-359,-1760,-273,-1761,-273,-1731,-169,-1732,-168,-1644,-358,-1643],[37,-401,-1775,-373,-1775,-374,-1738,-361,-1737,-362,-1646,-394,-1645,-395,-1596,-468,-1597,-467,-1759,-401,-1759],[64,-1249,-2167,-1156,-2168,-1154,-2034,-1248,-2033],[91,-1772,-1537,-1853,-1537,-1853,-1226,-1983,-1226,-1982,-1638,-1899,-1637,-1899,-1718,-1772,-1718],[90,-2851,-1554,-2748,-1558,-2748,-1467,-2851,-1467],[83,-3295,-1431,-3235,-1431,-3235,-1412,-3194,-1412,-3194,-1237,-3253,-1237,-3253,-1260,-3295,-1260],[84,-4111,-2109,-4111,-1680,-4137,-1625,-4234,-1671,-4254,-1670,-4262,-1680,-4259,-1700,-4252,-1702,-4260,-1789,-4254,-1799,-4260,-1886,-4253,-1897,-4260,-1928,-4254,-1947,-4260,-1985,-4254,-1995,-4260,-2086,-4254,-2100,-4124,-2099,-4124,-2109],[53,-4768,-1986,-4676,-1946,-4707,-1876,-4731,-1887,-4739,-1870,-4807,-1900],[68,-922,-1639,-924,-1723,-828,-1725,-827,-1640],[56,-1899,-2049,-1901,-2221,-1804,-2230,-1804,-2218,-1767,-2219,-1764,-2051],[56,-3155,-1653,-3154,-1733,-3028,-1733,-3028,-1726,-2878,-1731,-2874,-1675,-2879,-1653],[81,-3413,-1486,-3360,-1485,-3360,-1469,-3315,-1468,-3316,-1296,-3375,-1297,-3375,-1311,-3419,-1311],[62,-1164,-1622,-1199,-1622,-1202,-1731,-1193,-1731,-1194,-1741,-1147,-1742,-1146,-1724,-1114,-1724,-1118,-1592,-1164,-1591],[88,-3534,-1536,-3483,-1535,-3483,-1511,-3439,-1510,-3440,-1343,-3500,-1344,-3500,-1367,-3539,-1367],[54,-4833,-1492,-4803,-1479,-4806,-1472,-4789,-1464,-4838,-1353,-4902,-1381,-4856,-1489,-4838,-1481],[94,-1125,-1468,-1125,-1351,-1145,-1351,-1145,-1300,-1126,-1300,-1133,-1221,-1189,-1221,-1189,-1420,-1176,-1420,-1176,-1468],[68,-1379,-2160,-1293,-2162,-1291,-2035,-1312,-2035,-1312,-2024,-1341,-2022,-1341,-2036,-1378,-2036],[68,-1731,-1718,-1622,-1719,-1612,-1539,-1740,-1537,-1742,-1651,-1730,-1651],[50,-2843,-1652,-2843,-1731,-2717,-1731,-2717,-1725,-2696,-1725,-2696,-1733,-2566,-1733,-2562,-1675,-2564,-1652],[93,-3235,-1606,-3235,-1671,-3289,-1671,-3289,-1787,-3200,-1787,-3200,-1671,-3177,-1671,-3177,-1606],[90,-2719,-1555,-2569,-1557,-2568,-1468,-2611,-1466,-2611,-1478,-2625,-1478,-2625,-1467,-2718,-1466],[55,-4959,-1549,-4891,-1520,-4946,-1394,-5014,-1424],[75,-3432,-1673,-3492,-1673,-3492,-1689,-3539,-1690,-3537,-1850,-3525,-1850,-3525,-1876,-3477,-1875,-3477,-1860,-3444,-1859,-3444,-1836,-3434,-1836,-3430,-1792],[32,-4195,-1288,-4173,-1278,-4179,-1265,-3874,-1130,-3877,-1122,-3786,-1082,-3801,-1049,-3892,-1089,-3886,-1103,-3938,-1126,-3984,-1022,-4312,-1167,-4308,-1318,-4202,-1271],[53,-4646,-1199,-4575,-1168,-4629,-1047,-4700,-1078],[56,-4768,-1256,-4703,-1227,-4758,-1105,-4823,-1134],[93,-3163,-1558,-3012,-1557,-3012,-1466,-3104,-1467,-3104,-1477,-3120,-1477,-3120,-1467,-3164,-1468],[44,-3659,-1763,-3652,-1961,-3624,-1960,-3624,-1968,-3569,-1958,-3572,-1861,-3561,-1860,-3562,-1822,-3572,-1822,-3574,-1761],[53,-4908,-2038,-4809,-2001,-4844,-1910,-4942,-1946],[91,-3664,-1576,-3568,-1574,-3569,-1532,-3560,-1532,-3560,-1486,-3574,-1487,-3581,-1421,-3615,-1421,-3615,-1402,-3625,-1393,-3638,-1392,-3650,-1402,-3650,-1421,-3667,-1422],[62,-1023,-2175,-1028,-2081,-1037,-2081,-1036,-2032,-1064,-2031,-1064,-2018,-1124,-2016,-1126,-2183,-1045,-2185,-1045,-2175],[101,-1409,-1456,-1541,-1457,-1540,-1561,-1409,-1560],[65,-2648,-2171,-2564,-2173,-2562,-2036,-2612,-2036,-2612,-2020,-2645,-2020],[87,-2982,-1556,-2880,-1557,-2879,-1467,-2981,-1466],[96,-3994,-1896,-3839,-1891,-3839,-1853,-3850,-1853,-3851,-1818,-3839,-1818,-3839,-1778,-3852,-1778,-3852,-1743,-3841,-1743,-3842,-1691,-3851,-1691,-3852,-1671,-3821,-1671,-3820,-1756,-3710,-1756,-3711,-1591,-3729,-1591,-3730,-1471,-3777,-1471,-3777,-1483,-3827,-1483,-3826,-1504,-3863,-1504,-3863,-1516,-3900,-1516,-3900,-1541,-3934,-1541,-3934,-1553,-3973,-1553,-3973,-1570,-4008,-1570,-4008,-1582,-4041,-1582,-4039,-1714,-3971,-1714,-3970,-1737,-4049,-1738,-4048,-1791,-4036,-1791,-4035,-1870,-3995,-1870],[58,-4989,-1356,-4924,-1326,-4981,-1203,-5046,-1233],[65,-1021,-1735,-1020,-1625,-1104,-1623,-1106,-1724,-1098,-1724,-1099,-1751,-1065,-1751,-1065,-1735],[101,-1523,-1723,-1394,-1720,-1396,-1619,-1526,-1623],[54,-1558,-2146,-1414,-2148,-1413,-2089,-1424,-2088,-1423,-2033,-1449,-2032,-1449,-2019,-1526,-2018,-1527,-2032,-1549,-2032],[105,-1689,-1342,-1418,-1344,-1417,-1212,-1692,-1213],[94,-2289,-1237,-2286,-1384,-2199,-1383,-2200,-1361,-2155,-1361,-2154,-1393,-2075,-1392,-2072,-1247,-2097,-1248,-2097,-1214,-2145,-1215,-2145,-1200,-2252,-1202,-2269,-1223,-2269,-1237],[90,-2545,-1584,-2545,-1725,-2451,-1723,-2453,-1621,-2438,-1620,-2440,-1516,-2512,-1518,-2510,-1584],[55,-2769,-2148,-2671,-2154,-2670,-2118,-2659,-2119,-2659,-2054,-2694,-2054,-2694,-2036,-2752,-2036,-2753,-2085,-2769,-2084],[36,-4603,-1452,-4531,-1421,-4617,-1229,-4690,-1260],[53,-4770,-1379,-4734,-1393,-4721,-1425,-4694,-1435,-4690,-1444,-4649,-1461,-4637,-1454,-4694,-1353,-4683,-1351,-4696,-1320,-4707,-1324,-4716,-1303,-4767,-1324,-4757,-1349],[58,-4721,-2119,-4710,-2089,-4740,-2016,-4840,-2057,-4801,-2151],[56,-4875,-1307,-4812,-1278,-4870,-1156,-4933,-1185],[68,-987,-3129,-930,-3130,-928,-3047,-914,-3047,-913,-2978,-970,-2978,-970,-2959,-1019,-2958,-1021,-3061,-1e3,-3061,-1e3,-3088,-986,-3088],[77,-2129,-2694,-2045,-2693,-2045,-2451,-2129,-2451],[115,-2357,-3155,-2302,-3154,-2307,-3080,-2266,-3079,-2264,-3168,-2236,-3168,-2236,-3152,-2191,-3152,-2194,-2952,-2360,-2953],[98,-2528,-2518,-2628,-2516,-2629,-2565,-2618,-2565,-2620,-2691,-2531,-2693],[78,-4123,-3226,-4122,-3139,-4262,-3137,-4264,-3224],[53,-1025,-2524,-1100,-2522,-1102,-2646,-1091,-2646,-1091,-2665,-1081,-2666,-1081,-2680,-1039,-2681,-1039,-2669,-1027,-2669],[70,-3793,-2566,-3901,-2564,-3903,-2703,-3788,-2704],[62,-4662,-3618,-4550,-3619,-4549,-3290,-4661,-3290],[65,-4681,-3168,-4680,-3236,-4574,-3234,-4574,-3226,-4557,-3226,-4557,-3198,-4568,-3198,-4569,-3161],[55,-3681,-3169,-3621,-3168,-3621,-3147,-3608,-3146,-3618,-2973,-3704,-2974,-3701,-3147,-3682,-3147],[98,-3905,-3617,-3388,-3617,-3388,-3423,-3218,-3423,-3219,-3313,-3231,-3301,-3495,-3302,-3495,-3292,-3522,-3292,-3522,-3347,-3579,-3347,-3579,-3356,-3642,-3356,-3642,-3346,-3905,-3346],[96,-4817,-4121,-4561,-4121,-4557,-4034,-4580,-4035,-4574,-3907,-4803,-3908,-4797,-4035,-4822,-4035],[101,-1334,-2680,-1226,-2681,-1223,-2458,-1269,-2458,-1269,-2448,-1291,-2448,-1291,-2458,-1331,-2457],[100,-866,-2548,-990,-2547,-991,-2686,-866,-2687],[62,-1735,-2686,-1688,-2687,-1688,-2669,-1670,-2669,-1668,-2529,-1692,-2528,-1692,-2519,-1750,-2518,-1752,-2662,-1734,-2662],[59,-2708,-3183,-2669,-3183,-2669,-3168,-2649,-3168,-2652,-2988,-2734,-2993,-2732,-3175,-2709,-3174],[36,-2816,-2975,-2845,-2975,-2845,-2989,-2870,-2989,-2870,-3051,-2856,-3051,-2856,-3069,-2785,-3071,-2783,-2990,-2816,-2989],[77,-2921,-2910,-2921,-2955,-2961,-2954,-2961,-2988,-2981,-2987,-2983,-3108,-2890,-3109,-2888,-2971,-2880,-2971,-2879,-2910],[81,-4292,-2709,-4075,-2712,-4073,-2588,-4290,-2584],[77,-1187,-3896,-1186,-3951,-1201,-3951,-1201,-4001,-1188,-4001,-1187,-4024,-1043,-4023,-1043,-4e3,-1017,-3999,-1019,-3846,-1044,-3847,-1044,-3825,-1186,-3827,-1186,-3848,-1201,-3848,-1200,-3896],[100,-2383,-2539,-2384,-2687,-2294,-2681,-2293,-2553,-2329,-2553,-2329,-2540],[82,-2609,-3173,-2526,-3172,-2527,-2980,-2520,-2980,-2520,-2912,-2612,-2912],[89,-3021,-2989,-3178,-2989,-3178,-3091,-3021,-3091],[54,-3869,-2418,-3820,-2419,-3820,-2432,-3665,-2437,-3660,-2303,-3752,-2299,-3752,-2324,-3808,-2322,-3808,-2340,-3866,-2338],[85,-4882,-4085,-4875,-3911,-4975,-3908,-4979,-4082],[59,-4985,-3216,-4896,-3215,-4898,-3109,-4976,-3111,-4975,-3184,-4985,-3184],[94,-1064,-2964,-1159,-2962,-1160,-3049,-1145,-3050,-1145,-3070,-1190,-3070,-1191,-3185,-1033,-3187,-1032,-3070,-1065,-3070],[82,-1395,-2608,-1394,-2536,-1411,-2536,-1410,-2461,-1542,-2459,-1542,-2474,-1550,-2474,-1551,-2566,-1533,-2566,-1533,-2584,-1550,-2584,-1551,-2675,-1523,-2681,-1519,-2675,-1481,-2675,-1480,-2685,-1435,-2675,-1397,-2689,-1374,-2681,-1372,-2608],[76,-3636,-2412,-3526,-2413,-3523,-2323,-3635,-2320],[83,-4288,-3606,-3992,-3607,-3992,-3499,-4179,-3499,-4178,-3304,-4288,-3304],[89,-2922,-2518,-2942,-2517,-2943,-2534,-2995,-2534,-2997,-2673,-2944,-2673,-2944,-2691,-2915,-2692,-2913,-2546,-2921,-2545],[54,-3227,-2454,-3360,-2452,-3362,-2573,-3353,-2573,-3354,-2637,-3330,-2638,-3331,-2696,-3259,-2697,-3258,-2636,-3238,-2637,-3237,-2569,-3229,-2570],[51,-5003,-2436,-4904,-2395,-4944,-2298,-5043,-2339],[112,-5108,-3418,-5099,-3418,-5106,-3516,-5102,-3528,-5065,-3528,-5065,-3552,-5016,-3553,-5015,-3506,-4847,-3509,-4847,-3530,-4804,-3525,-4805,-3556,-4758,-3557,-4758,-3540,-4741,-3540,-4741,-3530,-4700,-3530,-4697,-3360,-4753,-3359,-4753,-3367,-5101,-3361],[64,-2446,-3611,-2326,-3612,-2324,-3303,-2444,-3303],[100,-1920,-2966,-2051,-2966,-2051,-2993,-2057,-2993,-2056,-3150,-2031,-3150,-2031,-3184,-1940,-3184,-1940,-3148,-1915,-3148,-1914,-2991,-1920,-2991],[67,-4164,-3379,-4019,-3379,-4019,-3304,-4164,-3303],[91,-836,-3619,-833,-3378,-883,-3377,-884,-3441,-971,-3440,-973,-3537,-985,-3537,-986,-3575,-971,-3575,-971,-3617],[62,-1122,-2528,-1197,-2528,-1198,-2680,-1139,-2681,-1139,-2648,-1123,-2648],[82,-1368,-3173,-1222,-3174,-1221,-3080,-1251,-3080,-1250,-2961,-1337,-2960,-1338,-3080,-1368,-3080],[107,-1582,-3111,-1733,-3111,-1733,-3190,-1666,-3198,-1666,-3182,-1645,-3182,-1645,-3195,-1583,-3189],[48,-1785,-3118,-1778,-2954,-1885,-2952,-1887,-3117],[79,-1976,-2687,-1903,-2679,-1901,-2537,-1909,-2537,-1909,-2491,-1971,-2491,-1971,-2531,-2004,-2530,-2004,-2662,-1976,-2663],[71,-2162,-3119,-2079,-3120,-2078,-2982,-2138,-2972,-2138,-2983,-2165,-2983],[119,-2502,-3016,-2487,-3016,-2493,-3162,-2463,-3162,-2463,-3170,-2383,-3169,-2384,-3100,-2403,-3100,-2395,-2995,-2416,-2995,-2424,-2927,-2498,-2927],[40,-2556,-3306,-2556,-3325,-2548,-3325,-2548,-3429,-2556,-3429,-2557,-3474,-2546,-3474,-2547,-3580,-2556,-3580,-2557,-3606,-2485,-3606,-2483,-3303],[39,-2583,-3323,-2582,-3305,-2655,-3303,-2660,-3604,-2583,-3606,-2582,-3579,-2594,-3579,-2592,-3476,-2584,-3476,-2583,-3435,-2591,-3435,-2589,-3330],[77,-2756,-2542,-2758,-2685,-2746,-2685,-2747,-2705,-2689,-2706,-2689,-2687,-2655,-2687,-2647,-2485,-2690,-2484,-2690,-2497,-2715,-2499,-2717,-2543],[75,-3134,-2677,-3131,-2514,-3202,-2514,-3204,-2689,-3163,-2690,-3162,-2677],[74,-3496,-2390,-3404,-2392,-3402,-2269,-3412,-2269,-3411,-2235,-3484,-2233,-3485,-2252,-3494,-2252],[61,-3639,-2696,-3543,-2697,-3542,-2613,-3531,-2613,-3531,-2572,-3542,-2572,-3541,-2537,-3637,-2536],[41,-3774,-2701,-3655,-2702,-3655,-2483,-3773,-2482],[87,-4148,-2960,-4144,-3106,-4049,-3104,-4052,-2959],[50,-4849,-2371,-4762,-2330,-4809,-2236,-4897,-2284,-4863,-2367],[56,-1522,-3078,-1421,-3080,-1421,-3055,-1409,-3055,-1407,-2960,-1436,-2960,-1436,-2952,-1517,-2950,-1517,-2962,-1541,-2961,-1542,-3059,-1521,-3060]];function Rf(i){return Math.max(0,-i-110)*.112}function Pf(i,e,t,n){if(["Eastlake | Waterfront and hillside","Eastlake | Back gardens and canopy"].includes(i))for(let s=t*3;s<(t+n)*3;s+=3)e[s+1]-=Rf(e[s+2])}function If(i){let e=[],t=[],n=[];function s(l,h,d,u,f,m){e.push(l.x,h,l.y),t.push(d,u,f,m)}function r(l,h,d,u,f,m){let v=e.length/3,g=Math.max(1,Math.round(l.distanceTo(h)/2.76)),p=(u-d)/2.93;s(l,d,0,p,f,m),s(h,d,g,p,f,m),s(h,u,g,0,f,m),s(l,u,0,0,f,m),n.push(v,v+1,v+2,v,v+2,v+3)}for(let[l,...h]of Cf){let d=[];for(let _=0;_<h.length;_+=2)d.push(new de(h[_]/10,h[_+1]/10));let u=new Jr().setFromPoints(d),{x:f,y:m}=d[0],v=Math.abs(Math.sin(f*177+m*67)*132.8)%1,g=_=>.835+.201*(-_.y-96.012)-Rf(_.y),p=g(u.max),b=g(u.min),y=l*.1,x=(p+b)*.5+y,E=u.getSize(new de),w=Math.max(E.x,E.y)<22&&v<.63&&y<12,R=w?Math.min(2.6,y*.23,E.x*.25):0,U=x-R;for(let _=0;_<d.length;_++)r(d[_],d[(_+1)%d.length],p-1.4,U,v,0);let M=u.getCenter(new de);if(w)for(let _=0;_<d.length;_++){let S=d[_],C=d[(_+1)%d.length],P=e.length/3;s(S,U,0,0,v,1),s(C,U,0,0,v,1),s(M,x,0,0,v,1),n.push(P,P+1,P+2)}else{let _=e.length/3;for(let S of d)s(S,U,0,0,v,1);for(let S of Xr.triangulateShape(d,[]))n.push(...S.map(C=>C+_))}}let o=new ft;o.setAttribute("position",new nt(e,3)),o.setAttribute("detail",new nt(t,4)),o.setIndex(n);let a=new Qe({uniforms:{sun:i.sun,isNight:i.isNight},side:Vt,vertexShader:`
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
      }`}),c=new je(o,a);return c.name="Eastlake | Mapped hillside",c.userData.group=19,c}var bh=i=>-.3048*(199.8+(505-i)*.378),Dl=i=>-.3048*(-61+(i-150)*.378);function Df(i){let e=i.index.array,t=i.attributes.position,n=[];for(let s=0;s<e.length;s+=3){let r=e[s],o=e[s+1],a=e[s+2],c=Math.min(t.getZ(r),t.getZ(o),t.getZ(a))<Dl(764)-.28,l=Math.max(t.getY(r),t.getY(o),t.getY(a))<4.79;(c||l)&&n.push(r,o,a)}i.setIndex(n)}function Uf(i){let e=[],l=bh(94),h=bh(466),d=Dl(764),u=Dl(574),f=h-l,m=u-d,v=(h+l)*.5;function g(P,L,k,N,z,O,ee,Q=1){e.push([P,L,k,N,z,O,ee,Q])}let p=4.785,b=2.87,y=p+4*b;g(v,(y+p)/2,(d+u)/2,f,y-p,m,0),g(v,y+.34,(d+u)/2,f+.15,.68,m+.14,4),g(v,y+.7,(d+u)/2,f-.36,.07,m-.37,5);let x=5.26,E=y+b;for(let P of[l+x/2,h-x/2])g(P,(E+p)/2,u-2.53,x,E-p,6.14,0),g(P,E+.47,u-2.53,x+.16,.94,6.31,4),g(P,E+.95,u-2.53,x-.32,.06,5.82,5);for(let P of[v-8.55,v+7.15])g(P,y+1.37,d+5.7,5.48,1.28,5.46,0),g(P,y+2.07,d+5.7,5.74,.15,5.68,5);for(let P=0;P<6;P++)for(let L=0;L<3;L++){let k=l+3.22+P*7.18,N=d+3+L*6.4;Math.abs(k-v)<14&&L===0||(g(k,y+.93,N,1.34,.44,1.18,0),g(k,y+1.16,N,.88,.06,.75,2))}function w(P,L,k=0,N=1){let z=(Q,$,H,he,ue,Te,X,te=1)=>{k?g(P+H*k,$,L-Q,Te,ue,he,X,te):g(P+Q,$,L+H*N,he,ue,Te,X,te)};function O(Q,$,H,he,ue,Te,X=!1,te=1){z(Q,$,H+.018,he+.113,ue+.115,.052,2),z(Q,$,H+.05,he,ue,.027,1,te);for(let fe=1;fe<Te;fe++)z(Q+he*(fe/Te-.5),$,H+.08,.043,ue,.036,2);X&&z(Q,$-ue*.295,H+.079,he,.047,.04,2),z(Q,$-ue/2-.05,H+.065,he+.15,.052,.136,3)}function ee(Q,$,H,he){z(Q,$+.07,.894,H,.16,1.79,3),z(Q,$+1.12,1.732,H,.067,.057,2),z(Q,$+.39,1.732,H,.031,.042,2);for(let ue=0;ue<=13;ue++)z(Q+(ue/13-.5)*H,$+.632,1.732,.027,.97,.032,2);for(let ue of[-H/2,H/2])z(Q+ue,$+1.12,.87,.04,.064,1.74,2);if(he%3){let ue=Q+(he%2?.36:-.31)*H;z(ue,$+.32,1.1,.47,.34,.46,he%4?5:2);for(let Te=0;Te<4;Te++)z(ue+.13*Math.sin(5*Te),$+.53+.072*Te,1.12+.094*Math.cos(Te),.29,.27,.28,6)}if(he%4){z(Q-.21,$+.62,1.12,.69,.12,.7,2),z(Q-.21,$+.809,.851,.69,.41,.108,3,.62);for(let ue of[-.3,.3])z(Q-.21+ue,$+.37,1.15,.04,.42,.65,2)}}return{window:O,balcony:ee,put:z}}let R=w(v,u);for(let P of[-1,1]){let L=w(P===1?h:l,u,P),k=P*(f-x)/2;for(let N=0;N<5;N++){let z=p+b*(N+.54);if(R.window(k,z,.54,x-.44,2.11,5,N!==3),L.window(1.07,z,0,2.66,2.04,N>2?2:1,N!==3),L.window(4.36,z,0,1.63,N===4?1.99:.997,2,N===4),N!==4){L.window(6.96,z,0,1.68,.997,2);for(let O=0;O<4;O++)L.window(9.91+O*3.4,z,0,2.21,1.72,2,!0)}}for(let N=0;N<4;N++){let z=p+N*b,O=z+b*.54;for(let ee=0;ee<2;ee++){let Q=P*(5.34+ee*7.18);R.window(Q,O-.1,0,5.59,2.23,4,!1,.66),R.balcony(Q,z,6.2,5+ee*3+N+P)}R.window(P*1.15,O,0,1.33,.94,2),R.window(P*8.93,O,0,1.16,.96,1)}}let U=w(v,d,0,-1);for(let P of[-1,1])for(let L=0;L<3;L++)for(let k=0;k<4;k++)U.window(P*(10.42+L*4.2),p+b*(k+.55),0,3.12,1.7,2,!0);for(let P of[127,353]){let L=w(bh(P),Dl(917));for(let k=0;k<4;k++)for(let N=0;N<2;N++)L.window((N+.5)*4.32,p+b*(k+.55),0,2.67,1.6,2,!0)}let M=new Un(1,1,1),_=new Float32Array(e.length*4);M.setAttribute("panel",new Ni(_,4));let S=new Qe({uniforms:i,vertexShader:`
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
      }`,fragmentShader:zi+`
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
      }`}),C=new os(M,S,e.length);return e.forEach(([P,L,k,N,z,O,ee,Q],$)=>{C.setMatrixAt($,new Ze().makeScale(N,z,O).setPosition(P,L,k)),_.set([ee,Q,P+k,L],4*$)}),C.name="North shore | Union Harbor west wing",C.userData.group=21,C}function Lf(i,e){return i==="Family | Indoor tree"&&![11,13,71].includes(e)||i==="Dock | Planters"&&![11,38].includes(e)}var ev=`
  attribute vec3 pigment;
  attribute float type;
  varying vec3 wp,normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    wp=position;normalAtPoint=normal;color=pigment;leafUV=uv;kind=type;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,tv=zi+`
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
  }`;function Nf(i){let e=new Qe({vertexShader:ev,fragmentShader:tv,uniforms:i,side:Vt}),t=1718,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=(x,E,w)=>new I(x,E,w),r=(x,E,w)=>s(x*Math.cos(E),w,x*Math.sin(E)),o=Math.PI*2,a=[],c=[],l=[],h=[],d=[];function u(x,E,w,R,U){a.push(x.x,x.y,x.z),c.push(...E),h.push(w,R),l.push(U)}function f(x,E){d.push(x,x+1,E,E,x+1,E+1)}function m(x){let E=new ft;for(let[R,U,M]of[["position",a,3],["pigment",c,3],["uv",h,2],["type",l,1]])E.setAttribute(R,new nt(U,M)),U.length=0;E.setIndex(d.slice()),d.length=0,E.computeVertexNormals();let w=new je(E,e);return w.userData.group=x,w.name=x===7?"Family | Potted tree":"Dock | Flowers",w}function v(x,E,w,R,U=!1){let M=E.clone().sub(x).normalize(),_=s(1,0,0).cross(M).normalize(),S=_.clone().cross(M),C=U?[.117,.059,.023]:[.058,.114,.018];for(let P=0;P<=5;P++){let L=_.clone().multiplyScalar(Math.cos(P*o/5)).addScaledVector(S,Math.sin(P*o/5)),k=l.length;u(x.clone().addScaledVector(L,w),C,0,0,0),u(E.clone().addScaledVector(L,R),C,0,1,0),P&&f(k-2,k)}}function g(x,E,w,R,U,M,_,S=!1,C=!1){let P=r(1,E+Math.PI/2,n()*.78-.39).normalize(),L=r(1,E,0),k=(n()-.5)*.95,N=S?4:6;for(let z=0;z<=N;z++){let O=z/N,ee=R*(.021+Math.pow(Math.max(0,Math.sin(Math.PI*O)),S?.37:C?.58:.86)*(S?.38+1.2*O:1)),Q=x.clone().addScaledVector(L,w*O);Q.y+=U*O-M*O*O;for(let $=-1;$<=1;$++){let H=Q.clone().addScaledVector(P,$*ee);H.y+=ee*(k*$*O+Math.abs($)*(S?.38:-.26)),u(H,_,$,O,S?2:1),z&&$<1&&f(l.length-4,l.length-1)}}}function p(x,E,w,R=!1){let U=n(),M=.49+n()*.98,_=[.027+U*.068,.084+U*.125,.013+U*.028].map(S=>S*M);g(x,E,w,w*(R?.47:.213),w*(.11+.92*n()),w*(R?.45:.56+n()*.41),_,!1,R)}let b=s(-.774,.654,-.37);for(let x=0;x<5;x++){let E=2.4*x,w=.64-.061*x+.045*n(),R=b.clone().add(r(.012,E,0));for(let U=1;U<=8;U++){let M=U/8,_=b.clone().add(r(.014+(.058+.023*x)*M,E+.28*n(),w*M));if(v(R,_,.009-.006*M,.008-.006*M,!0),U>=3)for(let S=0;S<2;S++){let C=E+.49*U+(S?-.82:1.83)+n()*.65,P=_.clone().add(r(.045+n()*.058,C,.041+n()*.055));v(_,P,.0027,.0013);for(let L=0;L<5;L++){let k=C+1.24*L,N=P.clone().add(r(.018,k,n()*.026));v(P,N,.0011,7e-4),p(N,k,.066+n()*.064)}}R=_}}let y=m(7);for(let[x,E]of[[2.298,-3.743],[2.323,-5.252],[.826,-7.013]]){let w=s(x,.364,E);for(let R=0;R<16;R++){let U=R*2.4,M=R<10,_=w.clone().add(r(.07*n(),U,0)),S=M?.319+.152*n():.158+.091*n(),C=.083+n()*.14;for(let L=1;L<=5;L++){let k=w.clone().add(r(C*L/5,U+n()*.26,S*L/5));if(v(_,k,.005-5e-4*L,.0045-55e-5*L),L<5)for(let N=0;N<3;N++)p(k,L*1.29+U+N*2.1,.067+n()*.06,!0);_=k}if(!M)continue;let P=n()<.3;for(let L=0;L<9;L++){let k=_.clone().add(r(.036*Math.sqrt(L/9),L*2.4,.034-.0033*L));v(_,k,.0012,.001);let N=.61+.52*n();for(let z=0;z<6;z++){let O=z*1.047+L,ee=(P?[.93,.83,.72]:[.69,.014,.042]).map(Q=>Q*N);g(k,O,.018+n()*.007,.011,.022+n()*.014,.016,ee,!0)}g(k,U+L,.006,.005,.013,0,[1,.52,.12],!0)}}}return[y,m(13)]}function Ff(i,e,t){let n=new ft,s=[],r=[],o=[],a=12,c=4*(a+1);return t.forEach(([l,h,d,u],f)=>{for(let m=0;m<4;m++)for(let v=0;v<=a;v++){let g=(m+v/a)*Math.PI/2,p=(h-u)*(m===0||m===3?1:-1)+u*Math.cos(g),b=(d-u)*(m<2?1:-1)+u*Math.sin(g),y=s.length/3;if(s.push(i+p,l,e+b),r.push(p,b),f){let x=(y+1)%c===0?y+1-c:y+1;o.push(y-c,x-c,y,y,x-c,x)}}}),n.setIndex(o),n.setAttribute("position",new nt(s,3)),n.setAttribute("uv",new nt(r,2)),n.computeVertexNormals(),n}function kf(i,e,t){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let o=0;o<n.count;o++){let a=i.attributes.normal.getX(o),c=n.getZ(o)<-5.45,l=t===8?.92-n.getY(o):.884-n.getY(o)+(t===10?2.7676:0),h=t===8?(c?.21:.137)-.067*a:.133;s[3*o]=Math.sqrt(h*(1-.69*we.smoothstep(l,0,.18))),s[3*o+2]=.29}i.setAttribute("incident",new st(s,3)),i.setAttribute("lightuv",new st(new Float32Array(n.count*2),2));let r=new je(i,e);return r.userData.group=t,r.name=t===8?"Kitchen | Galley fittings":"Vanity | Porcelain",r}function Of(i){let e=new Map,t=29,n=4,s=3;function r(m,v,g=0,p=0,b=0){e.has(m)||e.set(m,[]);let y=v.index?v.toNonIndexed():v;e.get(m).push(y.translate(g,p,b))}function o(m,v,g,p,b,y,x,E=.003){r(m,new _s(b,y,x,2,E),v,g,p)}function a(m,v,g,p){let b=p.map(([y,x])=>new de(x,y));r(m,new cs(b,32),v,0,g)}function c(m,v,g,p){let b=new mi(g.map(([y,x])=>new I(y,x,v)));r(m,new Zr(b,42,p,16,!1))}let l=-6.007,h=-7.654;r(60,Ff(-7.3594,-6.0045,[[.916,.234,.39,.06],[.923,.234,.39,.06],[.929,.231,.387,.058],[.931,.224,.38,.057],[.931,.199,.343,.058],[.929,.188,.331,.055],[.923,.181,.325,.051],[.91,.177,.321,.048],[.775,.161,.305,.048],[.752,.155,.299,.047],[.738,.143,.287,.046],[.731,.122,.269,.045],[.721,.035,.035,.0349]])),o(t,h,.932,l,.089,.024,.415,.01),o(s,h,.922,l,.088,.003,.417,.001);for(let m of[-1,1]){let v=l+.142*m;a(t,h,v,[[.94,.035],[.951,.035],[.956,.03],[.97,.027],[.971,.024],[.974,.024],[.977,.029],[.999,.028],[1.003,.023],[1.004,0]]),o(t,h,.994,v+m*.059,.024,.016,.127,.0075),a(m===1?58:52,h,v,[[1.003,.01],[1.005,.009],[1.005,0]])}a(t,h,l,[[.943,.04],[.95,.039],[.956,.033],[.98,.031],[.982,.029],[.986,.029],[.988,.032],[1.009,.028],[1.013,.019],[1.014,0]]),c(t,l,[[h,.99],[h+.006,1.033],[-7.602,1.068],[-7.535,1.087],[-7.456,1.093],[-7.414,1.081],[-7.402,1.058],[-7.402,1.046]],.014),a(t,-7.402,l,[[1.032,.016],[1.034,.017],[1.049,.017],[1.051,.014]]),a(s,-7.402,l,[[1.032,0],[1.032,.014],[1.034,.014]]);let d=l-.299;a(t,h,d,[[.919,.021],[.93,.021],[.935,.018],[.978,.013],[.987,.01],[.987,0]]),o(t,h,.961,d-.024,.011,.012,.053),c(t,d,[[h,.98],[h,1.11],[h+.015,1.141],[h+.068,1.16],[h+.113,1.143],[h+.136,1.101]],.005),o(n,-7.52,1.431,-4.731,.082,.022,.836),o(15,-7.52,1.419,-4.731,.061,.006,.816);let u=-4.902;o(n,-7.627,1.135,u,.011,.121,.076);for(let m of[1.163,1.107]){o(60,-7.62,m,u,.006,.039,.035);for(let v of[-1,1])o(3,-7.616,m+.004,u+.00635*v,.002,.008,.002,5e-4);o(3,-7.616,m-.008,u,.002,.004,.004,8e-4)}let f=[];for(let[m,v]of e)f.push(kf(wl(v),i[m],8));for(let m of[9,10]){let v=Ff(-3.743,-7.9065,[[.881,.251,.346,.209],[.889,.251,.346,.209],[.895,.247,.342,.209],[.897,.24,.335,.205],[.897,.174,.221,.163],[.893,.159,.203,.154],[.879,.146,.189,.145],[.764,.131,.168,.129],[.718,.112,.151,.111],[.696,.088,.114,.087],[.684,.032,.032,.0319]]);m===10&&v.translate(-.7132,2.7676,-.2591),f.push(kf(v,i[60],m))}return f}function Bf(i,e,t,n){let r=new Lt(2048,2048,{depthBuffer:!0}),o=new pi(2048,2048,Fn);o.compareFunction=oo,o.minFilter=o.magFilter=Yt,r.depthTexture=o;let a=new Qs(-10,10,10,-10,.1,50),c=new I(-4.35,1.6,-4.2);a.position.copy(c).addScaledVector(n,24),a.lookAt(c),a.updateMatrixWorld();let l=new ss({colorWrite:!1,side:Vt}),h=t.filter(d=>d.material.transparent||d.userData.group===19);for(let d of h)d.visible=!1;e.overrideMaterial=l,i.setRenderTarget(r),i.render(e,a),i.setRenderTarget(null),e.overrideMaterial=null;for(let d of h)d.visible=!0;return l.dispose(),{depth:o,matrix:new Ze().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}}var zf=`uniform float timer;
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
`;var Vf=`// Surface details in metres. Keep thread, grain and seams fixed to the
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
`;var Hf=`uniform sampler2D reflections;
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
`;var j=i=>document.getElementById(i),Nt=j("scene"),Mi=j("view"),Gf=j("status"),[go,rn,rv]=window.library,zt=window.compact;zt.cams["Stamp albums"]=Qd();go["Stamp albums"]=window.albumView||"assets/views/stamp-albums.jpg";zt.cams["Space Needle"]=[zt.cams["Deck to downtown"][0],new bt().setFromEuler(new Pt(.046,-2.15,0,"YXZ")).toArray(),we.degToRad(8.5)];go["Space Needle"]=window.needleView||"assets/views/space-needle.jpg";zt.cams["Gas Works Park"]=yf(zt.cams.Terrace[0]);go["Gas Works Park"]=window.parkView||"assets/views/gas-works-park.jpg";zt.cams["Aurora Bridge"]=_f(zt.cams.Terrace[0]);go["Aurora Bridge"]=window.auroraView||"assets/views/aurora-bridge.jpg";var Uh=()=>me==="Space Needle"||me==="Gas Works Park"||me==="Aurora Bridge";rn["Kitchen passage"]=rn.Kitchen;rn["Boat at the window"]=rn.Kitchen;rn["Deck tree"]=rn["Christmas tree"];rn.Upstairs=rn["Bedroom windows"];rn["Picture window"]=rn.Kitchen;var Jt=new rs,Y=new Ut(50,1,.025,800),Tt=new Ut,gr=["Family room","Piano","Window sofa","Living room","Stamp albums","Lake windows","Entry hall","Front door","Buddha","Moorage","Dock connections","Fairview dock","Dock approach","Waterline","Lakefront","Dining room","Kitchen","Kitchen passage","Galley","Picture window","Boat at the window","Marina","Union Harbor","Christmas tree","Deck tree","Downstairs hall","Main bath","Office","Landing bookcase","Stair landing","Upstairs","Primary bedroom","Bedroom windows","Bedroom closet","Office bedroom","Living room overlook","iMac desk","Upper bath","Shower","Terrace","Deck to downtown","Space Needle","Gas Works Park","Aurora Bridge","Tender","Tender bow","North elevation","West elevation","Bird\u2019s-eye","Lake Union at night","Downtown at night"],ep=["Union Harbor","Tender","Tender bow","Moorage","Waterline","Lakefront","West elevation","North elevation","Bird\u2019s-eye","Lake Union at night"],ov=new I(-4.2,2.11,-4.1),av=-.5212,Ol,po,Bl,Mt,mt,gn=!1,Ft="3d",me="Family room",xt="full",ut=!0,ri=!1,zn=!1,Vi,mo,hn,zl=!0;var Gi=!1,tp=0;var Lh=null,Ss,np,oi,bi=!1,An=null,Ch=!1,Rh,Kn=!1,tt=null,Kt=null,pn=null,wi=null,Zn={value:0},Si=()=>me==="Front door",Nh=["Kitchen","Kitchen passage"],ip=["Upstairs","Primary bedroom","Bedroom windows"],sp=i=>i==="Office"?"Downstairs bedroom":i==="Main bath"?"Downstairs bathroom":i==="Office bedroom"?"Upstairs office / bedroom":i==="Terrace"?"Upper deck":i,rp=()=>!location.hash||location.hash==="#home-tour"?"Dock approach":["#small-bedroom","#downstairs-bedroom"].includes(location.hash)?"Office":location.hash==="#hall-walk"?"Kitchen passage":location.hash==="#dressing-room"?"Office bedroom":location.hash==="#upper-deck"?"Terrace":gr.find(i=>location.hash==="#"+i.toLowerCase().replaceAll(" ","-").replace("\u2019",""))||"Family room",Wi={},En=[],Bt=new Set,Xe={blueHour:{value:0},needleDetail:{value:null},parkDetail:{value:null},auroraDetail:{value:null},sunDepth:{value:null},sunVP:{value:null},rooms:{value:null},bounds:{value:new Float32Array(Sf.flat(2))},hingeAngle:Zn,eyePos:{value:Y.position},bathTex:{value:null},bathPlane:{value:new de},bathVP:{value:new Ze},horizon:{value:null},isNight:{value:0},cut:{value:0},secondary:{value:0},interior:{value:0},sun:{value:new I(.26,.63,.84).normalize()},illumination:{value:null},ripples:{value:null},buildings:{value:null},reflections:{value:null},mirrorVP:{value:new Ze},timer:{value:0}},Sh=async(i,e)=>{["day","night","aurora"].includes(i)&&e.startsWith("assets/")&&(e+="?v=aurora1"),i==="needle"&&e.startsWith("assets/")&&(e+="?v=needle2");let t=await new us().loadAsync(e);t.flipY=!1,t.wrapS=t.wrapT=ns,["needle","park","aurora"].includes(i)?(t.wrapS=t.wrapT=In,t.anisotropy=4,Xe[i+"Detail"].value=t):i==="lights"||i==="rooms"?(t.wrapS=t.wrapT=In,t.generateMipmaps=!1,t.minFilter=Yt):(["day","night"].includes(i)&&(t.wrapT=In),t.anisotropy=4),Wi[i]=t},lv=async()=>{let{mesh:i,verts:e,indices:t}=zt,n=await Yi(i,!0),s=0;function r(m,v,g,p=!1){let b=new m(v*g),y=new Uint8Array(b.buffer),x=y.length/v;for(let E=0;E<x;E++)for(let w=E;w<y.length;w+=x)y[w]=n[s++];if(p)for(let E=g;E<b.length;E++)b[E]+=b[E-g];return b}let o=r(Int16Array,e,3,!0),a=r(Int8Array,e,3),c=r(Int16Array,e,2,!0),l=r(Uint16Array,e,2),h=r(Uint8Array,e,3),d=r(Uint32Array,t,1,!0);if(s!==n.length)throw Error("Incomplete model");let u=new Float32Array(o.length),f=0;for(let[,,,m,,v,g,p,b]of zt.lists){let y=f+3*m;for(;f<y;f+=3)u[f]=o[f]/b+v,u[f+1]=o[f+1]/b+g,u[f+2]=o[f+2]/b+p}if(f!==u.length)throw Error("Mesh length mismatch");return{ps:u,normals:a,uv:c,st:l,colors:h,ids:d}},wh=`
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
 }`,cv="varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}";function hv(i){let e=0,t=[];for(let[n,s,r,o]of zt.lists){let a=zt.mats[r];if(n===22&&a.name.startsWith("zzz Light ")){if(o%81!==0)throw Error("Fir bulb topology changed");for(let c=e;c<e+o;c+=81){let h=new Zt().setFromArray(i.subarray(c*3,(c+81)*3)).getCenter(new I);t.push([h.x,h.y,h.z,...a.emissiveFactor])}}e+=o}return t}function uv(i,e){let t=i.attributes.position.array,n=new Float32Array(t.length);for(let s=0;s<t.length;s+=3){let r=t[s],o=t[s+1],a=t[s+2];for(let c=0;c<e.length;c++){let l=e[c],h=l[1]-o;if(Math.abs(h)>.278)continue;let d=l[0]-r,u=l[2]-a,f=d*d+h*h+u*u;if(f>.074)continue;let m=.00261*(1-f/.074)/(46e-5+f);n[s]+=m*l[3],n[s+1]+=m*l[4],n[s+2]+=m*l[5]}}i.setAttribute("festoon",new st(n,3))}function dv(i){let e=new ft;e.setAttribute("position",new nt(i.flatMap(s=>s.slice(0,3)),3)),e.setAttribute("spark",new nt(i.flatMap(s=>s.slice(3)),3));let t=new Qe({uniforms:{isNight:Xe.isNight,height:{value:800}},depthTest:!0,depthWrite:!1,transparent:!0,blending:Ma,blendSrc:Qr,blendDst:Qr,blendEquation:$n,vertexShader:`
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
     }`}),n=new kr(e,t);n.name="Fir | Glints",n.userData.group=22,n.renderOrder=4,n.onBeforeRender=s=>{t.uniforms.height.value=s.getRenderTarget()?.height||s.domElement.height},Jt.add(n),En.push(n)}function fv({ps:i,normals:e,uv:t,st:n,colors:s,ids:r},o,a,c){if(c.length!==2016*60*6*4)throw Error("Incomplete daylight map");let u=new Uint8Array(c.length);for(let S=0;S<6;S++)for(let C=0;C<60;C++)for(let P=0;P<36;P++){let L=224*(P+36*(C+60*S)),k=224*(S%2+2*(P+36*(Math.floor(S/2)+3*C)));u.set(c.subarray(L,L+224),k)}let f=new Zs(u,112,108,60);f.minFilter=f.magFilter=Yt,f.needsUpdate=!0,Xe.daylight={value:f};let m=new Li(a,1024,2048,rr);m.minFilter=m.magFilter=Yt,m.needsUpdate=!0,Xe.transfer={value:m};let v=new Li(new Uint8Array([255,255,255,255]),1,1);v.needsUpdate=!0,Xe.illumination.value=Wi.lights,Xe.rooms.value=Wi.rooms||v;let g=zi+bf+zf.replace("// FINISHES",Vf),p=zt.mats.map((S,C)=>{let P=S.pbrMetallicRoughness,L=P.baseColorFactor||[1,1,1,1],k=C===5||L[3]<1,N={...Xe,door:{value:0},image:{value:Wi[C]||v},id:{value:C},alpha:{value:L[3]},base:{value:new I(...L)},metal:{value:S.name==="Wool carpet"?0:Math.min(1,P.metallicFactor??1)},rough:{value:P.roughnessFactor??1},glow:{value:S.name==="zzzzzz Pool water"?-3:S.name==="zzzzz Seattle desktop"?-2:S.name==="z Reflecting windows"?-.36:S.name==="z Linen shade"?-.54:S.name==="z Deep window"?-.093:S.emissiveTexture?0:S.emissiveFactor?1:0},artGain:{value:S.extras?.art_gain||0},outdoor:{value:S.name.startsWith("z ")?1:0},cedar:{value:C>=21&&C<=25?1:0},wood:{value:[10,13,16,26,31,32,35,36,37,42].includes(C)||C>=21&&C<=25?1:0},cloth:{value:[17,43,47,48,49,50,57,66,67,68,72,73,74,75,76,84,86,88,95,100].includes(C)||C>=101&&C<=113||S.name==="zz Navy outdoor cushions"?1:0}};return new Qe({uniforms:N,transparent:k,side:C===5?Xn:Vt,depthWrite:!k,vertexShader:wh,fragmentShader:g})}),b=hv(i);dv(b);let y=Af(Xe),x=0,E=0;for(let[S,C,P,L,k]of zt.lists){let z=function($,H,he,ue=!1){N.setAttribute($,new st(H.subarray(he*x,he*(x+L)),he,ue))};if(C.startsWith("Eastlake | Hillside block")||Lf(C,P)||P===60&&(C==="Kitchen | Sink & taps"||C.startsWith("Vanity | Basin and fittings"))){x+=L,E+=k;continue}if(S===19&&Pf(C,i,x,L),S===20){let $=C==="Tender | Painter and spring line";for(let H=3*x;H<3*(x+L);H+=3)i[H+1]-=.056*($?we.smoothstep(-i[H],8.81,9.13):1)}let N=new ft;if(z("position",i,3),z("normal",e,3,!0),z("uv",t,2),z("lightuv",n,2,!0),z("incident",s,3,!0),N.setIndex(new st(r.subarray(E,E+k),1)),N.computeBoundingSphere(),C==="Family | Books and stationery"&&!sf(N,P)){x+=L,E+=k;continue}if(C==="Kitchen | Sink & taps"&&P===29){let $=[];for(let H=0;H<k;H+=3)N.attributes.position.getY(N.index.getX(H))<.8&&$.push(N.index.getX(H),N.index.getX(H+1),N.index.getX(H+2));N.setIndex($)}S===19&&y.gather(C,P,N),C==="North shore | Waterfront apartments"&&Df(N);let O=p[P],ee=0;if(S===22){uv(N,b);let $=zt.mats[P],H=$.name.startsWith("zzz Light ");O=new Qe({defines:{FIR:1},vertexShader:wh,fragmentShader:g,side:Vt,uniforms:{...O.uniforms,bulb:{value:H?1:0},leaf:{value:$.name.startsWith("zzz Fir ")?1:0}}})}C.startsWith("Front door |")&&(ee=1),C.startsWith("Vestibule |")&&(ee=2),(C==="Dining \xB7 west | Glazing"||C==="Upper \xB7 west | Glazing")&&P===5&&(ee=3),ee&&(O=new Qe({vertexShader:wh,fragmentShader:g,side:O.side,transparent:O.transparent,depthWrite:O.depthWrite,uniforms:{...O.uniforms,door:{value:ee}}}));let Q=new je(N,O);Q.name=C,Q.userData.group=S,ee===1&&(Q.frustumCulled=!1),Jt.add(Q),En.push(Q),x+=L,E+=k}let w=y.finish(),R=If(Xe);Jt.add(R),En.push(R);let U=Uf(Xe);Jt.add(U),En.push(U),w&&(Jt.add(w),En.push(w));for(let S of Nf(Xe))Jt.add(S),En.push(S);for(let S of Of(p))Jt.add(S),En.push(S);for(let S of rf(p))Jt.add(S),En.push(S);let M=(S,C,P,L,k,N,z,O,ee,Q)=>{let $=new Un((C-S)*.3048,(N-k)*.3048,(L-P)*.3048);$.translate(-(S+C)*.1524,(k+N)*.1524,-(P+L)*.1524);let H=$.getAttribute("position"),he=$.getAttribute("normal"),ue=new Float32Array(H.count*3);for(let X=0;X<H.count;X++){$.attributes.uv.setXY(X,(H.getX(X)+H.getZ(X))*768,H.getY(X)*-486);let te=new I().fromBufferAttribute(he,X);ue[3*X]=Math.sqrt(ee*(.86+.18*te.y)),ue[3*X+1]=Math.sqrt(Q*Math.max(te.dot(Xe.sun.value),0)),ue[3*X+2]=.17}$.setAttribute("incident",new st(ue,3)),$.setAttribute("lightuv",new st(new Float32Array(H.count*2),2));let Te=new je($,p[z]);Te.userData.group=O,Te.name="Joinery",En.push(Te),Jt.add(Te)};M(27.09,27.34,4.625,4.87,-.07,10.62,26,4,.31,.76);for(let S=0;S<18;S++){let C=13.76+S*.164;M(25.001,25.043,C,C+.157,3.025,3.175,39,8,.115,0)}for(let S=0;S<3;S++){let C=25.011+S*.17;M(C,C+.162,16.693,16.727,3.025,3.175,39,8,.115,0)}Vi=new je(new Yr(580,48,32),new Qe({side:jt,depthWrite:!1,uniforms:Xe,vertexShader:cv,fragmentShader:zi+`
 void main(){
    vec3 dir=normalize(wp-cameraPosition);
    vec3 col=environment(dir,cameraPosition.y-lakeY);
    // Capture incident radiance at half scale in square-root space.
    if(secondary>2.5)col*=mix(.54,.91,interior)*(1.-.41*isNight);
    gl_FragColor=vec4(col*(1.+.043*interior),1.);
 }`})),Vi.renderOrder=-3,Vi.frustumCulled=!1,Bl=new Lt(1080,720,{depthBuffer:!0,generateMipmaps:!0,minFilter:wn}),Xe.reflections.value=Bl.texture,Ol=new Lt(1050,710,{depthBuffer:!0}),po=new Lt(1080,720,{depthBuffer:!0,samples:Math.min(4,Mt.capabilities.maxSamples)}),Rh=Ef(po),Xe.buildings.value=Rh.texture;let _=new Li(o,512,512,rr);_.wrapS=_.wrapT=ns,_.magFilter=Yt,_.minFilter=wn,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,Xe.ripples.value=_,mo=new je(new cn(2,2),new Qe({uniforms:Xe,vertexShader:`
 uniform mat4 rayTransform;
 varying vec2 coords;varying vec3 wp;
 void main(){
   vec2 ndc=position.xy;
   coords=ndc*.5+.5;
   wp=(rayTransform*vec4(ndc,0.,1.)).xyz;
   gl_Position=vec4(ndc,0.,1.);
 }`,fragmentShader:zi+Hf,depthTest:!1,depthWrite:!1})),Xe.rayTransform={value:new Ze},mo.frustumCulled=!1,Jt.add(Vi)}var pv=[{plane:-11.431*.3048,sign:-1,disc:new Dn(new I(-11.431,5.35,-25.94).multiplyScalar(.3048),.42)},{plane:-15.469*.3048,sign:1,disc:new Dn(new I(-15.469,14.37,-26.79).multiplyScalar(.3048),.54)}],Wf=new as,mv=new Ze;function gv(){let{x:i,y:e}=Y.position;Xe.bathPlane.value.set(0,0),Xe.bathTex.value=null;let{plane:t,sign:n,disc:s}=pv[e>2.8?1:0];if((i-t)*n<.001||s.center.distanceToSquared(Y.position)>91||(Wf.setFromProjectionMatrix(mv.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),!Wf.intersectsSphere(s)))return;Xe.bathPlane.value.set(t,n);let r=Y.getWorldDirection(new I);Tt.position.copy(Y.position),Tt.position.x=t*2-i,r.x*=-1,Tt.up.set(0,1,0).applyQuaternion(Y.quaternion),Tt.up.y*=-1,Tt.up.z*=-1,Tt.lookAt(r.add(Tt.position)),Tt.projectionMatrix.copy(Y.projectionMatrix),Tt.updateMatrixWorld(),Xe.bathVP.value.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),Vi.visible=!1,Xe.secondary.value=2,Mt.setRenderTarget(Ol),Mt.render(Jt,Tt),Mt.setRenderTarget(null),Xe.bathTex.value=Ol.texture,Xe.secondary.value=0}function vv(){if(!ut||xt!=="full"||["Tender","Tender bow","Union Harbor"].includes(me))return;let i=Y.position.clone().sub(mt.target),e=Math.hypot(i.x,i.z);if(e<.05)return;let t=we.smoothstep(-i.z/e,.27,.88),n=we.smoothstep(i.x/e,.34,.95)*we.smoothstep(-i.z/e,-.76,-.22),s=Math.max(t*.71,n*.535,me==="Bird\u2019s-eye"?.69:0);if(s>0&&i.y/e<Math.tan(s)){let r=i.length(),o=r*Math.cos(s)/e;i.x*=o,i.z*=o,i.y=r*Math.sin(s),Y.position.copy(mt.target).add(i),Y.lookAt(mt.target)}}var Vl=()=>me==="Moorage"&&xt==="full"&&Ft==="3d";function xv(){let i=j("homePin");if(!Vl()){i.hidden=!0;return}let e=It(15,12.6,18.7).project(Y),t=(e.x+1)*innerWidth*.5,n=(1-e.y)*innerHeight*.5;i.hidden=Math.abs(e.z)>1||t<9||t>innerWidth-9||n<23||n>innerHeight-23,!i.hidden&&(i.classList.toggle("right",t<135),i.style.left=t+"px",i.style.top=n+"px")}function Ph(){if(!gn||Ft!=="3d")return;vv();let{x:i,y:e,z:t}=Y.position;Xe.blueHour.value=ri?1-we.smoothstep(Math.hypot(i+8.12,t-.279,e-1.07),3.8,7.6):0;let n=!ut&&i<.03&&i>-8.36&&t<0&&t>-9.05&&!(i<-5.8&&t>-1.49)&&!(e>3.35&&t>-4.41&&i<-5.71);if(Xe.interior.value=n?1:0,!ut&&e>3.35&&i<-5.88&&i>-8.25&&t>-5.1&&t<-3.6&&(Xe.interior.value=we.smoothstep(-t,3.94,4.94)),!ut&&i>-1.46&&t<-3.17&&t>-6.04&&e<2.65){let s=we.smoothstep(t,-4.89,-4.015);Xe.interior.value=we.smoothstep(-i,.065,.672)*s}if(Y.updateMatrixWorld(),xv(),An?.locate(!ut&&xt==="full"&&(!Ue||Qt())&&!tt,me,Qt()),gv(),xt==="full"){if(!oi?.active){let s=Y.getWorldDirection(new I);Tt.position.copy(Y.position),Tt.position.y=av*2-Y.position.y,s.y*=-1,Tt.up.set(0,1,0).applyQuaternion(Y.quaternion),Tt.up.x*=-1,Tt.up.z*=-1,Tt.lookAt(s.add(Tt.position)),Tt.projectionMatrix.copy(Y.projectionMatrix),Tt.updateMatrixWorld(),Xe.mirrorVP.value.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),Vi.visible=!0,Xe.secondary.value=1,Mt.setRenderTarget(Bl),Mt.render(Jt,Tt),Mt.setRenderTarget(null),Vi.visible=!1,Xe.secondary.value=0}Xe.rayTransform.value.extractRotation(Y.matrixWorld).multiply(Y.projectionMatrixInverse),Mt.setRenderTarget(po),Mt.setClearColor(0,0),Mt.render(Jt,Y),Mt.setRenderTarget(null),Rh.render(Mt,Y),Mt.render(mo,Y);return}Mt.render(Jt,Y)}function Dt(){zl=!0,tp=performance.now()}function Hl(){if(!gn)return;An?.resize();let i=Math.max(innerWidth,1),e=Math.max(innerHeight,1),t=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(345e4/(i*e)));Mt.setPixelRatio(t),Mt.setSize(i,e,!1);let n=Math.min(1600,Math.ceil(i*t*.85));if(po.setSize(Math.floor(i*t),Math.floor(e*t)),Ol.setSize(Math.min(1050,n),Math.max(1,Math.round(Math.min(1050,n)*e/i))),Bl.setSize(n,Math.max(1,Math.round(n*e/i))),Y.aspect=i/e,oi?.active)return oi.resize();if(["Christmas tree","Deck tree"].includes(me))Y.zoom=Math.min(.889,Math.max(.586,Y.aspect*1.07));else if(ut){if(Y.zoom=Math.min(1,Y.aspect/1.38),xt==="full"&&me==="Bird\u2019s-eye")Y.zoom=Math.min(.78,Y.aspect/1.145);else if(xt==="full"&&me==="Moorage"){let s=Y.aspect<.89;if(s!==Ch){let o=Y.position.clone().sub(mt.target);o.applyAxisAngle(new I(0,1,0),(s?1:-1)*.435),Y.position.copy(mt.target).add(o),Ch=s,mt.update()}let r=1-Math.max(0,(s?122:102)/e-.132);Y.zoom=(s?Math.min(.9,Y.aspect/.46):Math.min(.945,Y.aspect/.98))*Math.max(.68,r)}}else me==="Aurora Bridge"&&!pn?Y.zoom=Math.min(1,Y.aspect/.8):me==="Dock connections"?Y.zoom=Math.min(1,Y.aspect/1.228):["Fairview dock","Dock approach"].includes(me)?Y.zoom=Math.min(1,Y.aspect/.99):["Kitchen","Kitchen passage","Galley","Downstairs hall","Main bath","Office","Upstairs","Office bedroom","Living room overlook","iMac desk","Primary bedroom","Bedroom windows","Terrace","Boat at the window","Upper bath","Shower","Bedroom closet","Marina","Stair landing"].includes(me)?Y.zoom=lp(me):me==="Stamp albums"?Y.zoom=Math.min(1,Y.aspect/.98):me==="Piano"?Y.zoom=Math.min(1,Y.aspect/.88):me==="Family room"?Y.zoom=Math.min(1,Y.aspect/1.363):Qt()?Y.zoom=Oh():Si()?Y.zoom=Math.min(innerHeight<540?.85:.954,Y.aspect/.84):me==="Buddha"&&(Y.zoom=Math.min(.91,Y.aspect/1.17));if(["Terrace","Deck to downtown","Lake windows","Marina","Picture window","Boat at the window","Window sofa"].includes(me)){let s=we.degToRad(me==="Boat at the window"?47:42);Y.zoom=Math.max(Y.zoom,Y.aspect*Math.tan(we.degToRad(Y.fov*.5))/Math.tan(s))}Y.updateProjectionMatrix(),Dt()}function Fh(){Xe.isNight.value=ri?1:0,Xe.horizon.value=ri?Wi.night:Wi.day,j("time").textContent=ri?"Daylight":"Night",j("time").setAttribute("aria-pressed",String(ri)),Dt()}function op(i){xt=i,An?.placement(xt==="full");let e=xt==="main"?[3,4,5,6,10]:xt==="upper"?[1,2,4,5,7,8,9]:[];for(let t of En){let n=t.userData.group;t.visible=n>=13?xt==="full":!e.includes(n)&&!(xt==="upper"&&(n===6&&!t.name.startsWith("Terrace")||n===3&&t.name.startsWith("Stairs")))}Xe.cut.value=xt==="full"?0:1,Vi.visible=!1,Jt.background=xt==="full"?null:new Je(14411494),document.querySelectorAll("[data-floor]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.floor===xt)))}function Xf(i){if(i==="full")return Xt(me);op(i);let e=xt==="main"?1.4:3.72;mt.minDistance=6.4,mt.maxDistance=38,mt.maxPolarAngle=Math.PI*.505,mt.target.set(-4.2,e,-4.4),Y.position.set(1,e+(xt==="upper"?15:19),1.4),Y.fov=45,Y.zoom=1,mt.update(),Hl(),$t()}function Xt(i){if(Ss?.close(),oi?.close(),pn=wi=null,Nt.style.cursor="",An?.restore(),Bn(),tt=null,Kn=!1,Zn.value=0,me=i,Mi.value=i,bi=!1,Bt.clear(),hn=null,zn=!1,ut=ep.includes(i),gn){op("full"),ri=i==="Christmas tree"||i.endsWith("at night")||Lh===!0,Fh();let[e,t,n]=zt.cams[i];if(Y.position.fromArray(e),bs=i==="Stair landing"||i==="Landing bookcase"?Bh(-e[0]/.3048,-e[2]/.3048):e[1]>3?9.1:0,Y.quaternion.fromArray(t),Y.fov=n*180/Math.PI,Y.zoom=1,Y.near=ut?.365:.025,mt.enabled=ut&&Ft==="3d",ut){if(Ch=!1,mt.maxDistance=["Moorage","Union Harbor"].includes(i)?215:38,mt.maxPolarAngle=["Moorage","Union Harbor"].includes(i)?Math.PI*.39:Math.PI*.505,mt.minDistance=i==="Union Harbor"?34:i==="Moorage"?23:["Tender","Tender bow"].includes(i)?1.82:i==="Bird\u2019s-eye"?15:6.4,mt.target.copy(ov),["Union Harbor","Tender","Tender bow","Moorage","Bird\u2019s-eye","Waterline","Lakefront","West elevation","North elevation"].includes(i)){let s=new I(0,0,-1).applyQuaternion(Y.quaternion),o=({"Union Harbor":3.4,Tender:.79,"Tender bow":-.58,Moorage:5.84,"Bird\u2019s-eye":4.4,Waterline:6.33,Lakefront:7.1,"West elevation":7.54,"North elevation":7.26}[i]*.3048-Y.position.y)/s.y;mt.target.copy(Y.position).addScaledVector(s,o)}i==="Lake Union at night"&&mt.target.set(-5.02,2.36,-4.02),mt.update()}Hl(),["Deck to downtown","Downtown at night"].includes(i)&&pf(Y)}$t()}function Fl(i){j("tools").classList.toggle("expanded",i),j("more").textContent=i?"Less":"More",j("more").setAttribute("aria-expanded",String(i)),Dt()}function $t(){Fl(!1);let i=Ft==="gallery";j("zoomOut").hidden=!pn||i,j("browseStamps").hidden=!["Stamp albums","Living room","Window sofa","Family room"].includes(me),j("playPiano").hidden=i||!["Piano","Family room"].includes(me);let e=Vl(),t=Qt(),n=j("dockActions");document.body.classList.toggle("moorage",e),j("homePin").hidden=!e,j("dockWelcome").hidden=!(t||e),j("pierWalk").hidden=!e,t||e?(n.prepend(j("walk"),j("exterior")),j("dockTitle").textContent=e?"Eastlake \xB7 Fairview Ave E":"Dox #16",j("dockHint").textContent=e?"16 homes on the dock \xB7 Drag to orbit":"Drag to pan \xB7 Tap the door to enter"):n.contains(j("walk"))&&j("time").before(j("walk"),j("exterior")),i&&(j("pickup").hidden=!0),j("tree").hidden=i||me==="Christmas tree",j("portrait").hidden=me!=="Christmas tree"&&me!=="Deck tree",j("portrait").textContent=bi?"Wide view":"Tree portrait",document.body.classList.toggle("verticalPhoto",i&&(bi||zn&&["Deck tree","Christmas tree"].includes(me))),j("tour").hidden=Gi,j("hall").hidden=Gi||i||!["Kitchen passage","Kitchen","Family room","Downstairs hall","Main bath","Office"].includes(me),j("upstairs").hidden=me==="Upstairs"||i,j("kitchen").hidden=me==="Kitchen"||i;let s=i&&zn&&rn[me]===rn.Kitchen;document.body.classList.toggle("wide",s),s||(document.body.classList.remove("enlarged"),j("photoWrap").scrollLeft=0),j("mode").setAttribute("aria-pressed",String(i)),document.body.classList.toggle("photos",i),j("floors").hidden=!ut||i,j("family").hidden=me==="Family room"||i,j("study").hidden=!rn[me],j("study").textContent=zn?"Blender render":"Original photo",j("front").hidden=i||Si(),j("door").hidden=i||!Si()||!!tt,j("door").disabled=!!tt,j("door").textContent=Kn?"Close door":"Open door",j("door").setAttribute("aria-pressed",String(Kn));let r=ip.includes(me),o=Nh.includes(me);j("walk").hidden=i||!r&&!o&&!ut&&!Si()&&me!=="Buddha"&&!["Dock approach","Fairview dock"].includes(me),j("walk").textContent=r?"Walk onto deck":o?"Walk into kitchen":tt?"Stop walking":"Walk Inside",j("exterior").hidden=ut||i,j("exterior").textContent="Moorage",j("mode").hidden=Gi,j("mode").textContent=i?"Explore in 3D":"Rendered views",j("time").hidden=i,j("reset").hidden=i,j("pad").hidden=i||ut,j("hint").textContent=tt?"Drag to look around and take over":Si()&&!i?"Click the door to open or close \xB7 WASD to walk \xB7 Hold Shift to pan":i?zn?s?"Tap the panorama to enlarge":me==="Family room"?"Family photograph":"Reference photograph":"Blender render":xt!=="full"?"Double-click a room to enter":ut?"Drag to orbit \xB7 Scroll to zoom":"Drag to look \xB7 WASD or arrows to walk \xB7 Hold Shift to pan",!i&&pn?j("hint").textContent="Drag to pan \xB7 Click again or press Esc to zoom out":me==="Stamp albums"?j("hint").textContent=i?"Select Stamp albums to browse the collection":"Tap a book to open it \xB7 Drag to look around":!i&&me==="Piano"?j("hint").textContent="Select the piano to play \xB7 Drag to look around":!i&&me==="Aurora Bridge"?j("hint").textContent="Click the Aurora Bridge to zoom in \xB7 Drag to look":!i&&me==="Gas Works Park"?j("hint").textContent="Click Gas Works Park to zoom in \xB7 Drag to look":!i&&["Deck to downtown","Downtown at night","Space Needle"].includes(me)&&(j("hint").textContent="Click the Space Needle to zoom in \xB7 Drag to look"),i&&(j("photo").src=zn?rn[me]:bi?rn["Tree portrait"]:go[me],j("photo").alt=(zn?"Original photograph of ":Uh()?"View from the deck of ":"Blender render of ")+me)}function Th(i){Xt(gr[(gr.indexOf(me)+i+gr.length)%gr.length])}var Ul={w:"up",a:"left",s:"down",d:"right",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right"};function yv(i){if(!gn||Ft!=="3d"||!ut||xt==="full")return;let e=new de(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),t=new Nn;t.setFromCamera(e,Y);let n=xt==="upper",s=new ln(new I(0,1,0),n?-2.774:0),r=t.ray.intersectPlane(s,new I);if(!r)return;let o=-r.x/.3048,a=-r.z/.3048,c=n?["Upper bath","Shower","Bedroom closet","Upstairs","Primary bedroom","Office bedroom","Living room overlook","iMac desk","Bedroom windows","Terrace"]:["Front door","Entry hall","Family room","Piano","Window sofa","Lake windows","Living room","Dining room","Kitchen","Kitchen passage","Galley","Picture window","Boat at the window","Marina","Union Harbor","Christmas tree","Deck tree","Downstairs hall","Main bath","Office","Deck to downtown"],l=null,h=1/0;for(let u of c){let[f]=zt.cams[u],m=Math.hypot(f[0]-r.x,f[2]-r.z);m<h&&(h=m,l=u)}if(h>3.25)return;let d=up(o,a,n);Xt(l),d&&(Y.position.x=r.x,Y.position.z=r.z),Dt()}function qf(){tt||Si()&&j("door").disabled||(Kn=!Kn,$t(),Dt())}var It=(i,e,t)=>new I(-i*.3048,t*.3048,-e*.3048),ap=()=>[244,232,220,208,196,184,172,160,148,136,124,112,99,88,77,65,54,43,35,29].map(i=>It(-5.15,i,5.12));function _v(){if(mn.matches)return si(!1,!0);Xt("Fairview dock");let[,i,e,t,n,s,r]=kh()[0].keys[0],o=new mi([Y.position.clone(),...ap(),It(-4.68,27.7,4.99),It(-3.89,26.48,4.77),It(i,e,t)]),a=new bt().setFromEuler(new Pt(we.degToRad(s),we.degToRad(n),0,"YXZ"));tt={start:performance.now(),path:o,arrival:{initial:Y.quaternion.clone(),look:a,fov:r,startFov:Y.fov}},$t(),Dt()}function Mv(i){if(i>=44e3||mn.matches)return si(!1,!0);let{path:e,arrival:t}=tt,n=44e3-i,s=n>2e3?i/43e3:1-n*n/(4e3*43e3),r=we.smoothstep(i,39600,44e3);Y.position.copy(e.getPointAt(s)),Y.quaternion.slerpQuaternions(t.initial,t.look,r),Y.zoom=we.lerp(Math.min(1,Y.aspect/.99),Oh(),r),Y.fov=we.lerp(t.startFov,t.fov,r),Y.updateProjectionMatrix(),Dt()}function bv(){if(tt){tt=null,$t();return}let i=Zn.value,e=me==="Fairview dock",t=e||me==="Dock approach"||me==="Moorage"||me==="Bird\u2019s-eye";Xt(e?"Fairview dock":t?"Dock approach":"Front door"),Zn.value=i;let n=Y.position.clone(),s=t?[It(-5.04,22.3,4.96),It(-4.94,19.14,4.87),It(-4.37,17.43,4.78),It(-2.8,16.776,4.69),It(-.04,16.785,4.62),It(1.85,16.87,4.55)]:[];e&&s.unshift(...ap(),It(-5.15,26.25,5.12));let r=new mi([n,...s,It(2.965,16.605,4.45),It(3.16,14.884,4.66),It(3.23,13.3,4.72),It(3.655,12.57,4.74),It(4.45,12.33,4.75),It(5.9,12.32,4.75),It(7.33,12.11,4.76),It(8.48,11.21,4.76)]);tt={start:performance.now(),path:r,fov:Y.fov,initialZoom:Y.zoom,dock:t,fromShore:e,offset:e?(252.89-26.25)*.3048/r.getLength():0},Kn=!t||i>.5,$t(),Dt()}function Sv(i){let{dock:e,fromShore:t,offset:n}=tt,s=Math.max(0,i-tt.start-260);if(tt.arrival)return Mv(s);let r=t?44e3:0,o=mn.matches?1:we.clamp((s-r)/(e?11400:5600),0,1),a=t?o+o*o-o*o*o:o*o*(3-2*o),c=mn.matches?1:t?we.smoothstep(s,0,r):0;Y.position.copy(tt.path.getPointAt(n*(t?mn.matches?1:Math.min(1,s/r):0)+(1-n)*a));let l=(d,u)=>we.smoothstep(a,d,u),h=e?2.826+(t?.315*(1-we.smoothstep(s,r-3900,r+400)):0)-1.258*l(.135,.371)+1.515*l(.47,.659)-1.506*l(.684,.811)+1.354*l(.845,1):3.042-1.471*l(.318,.637)+1.36*l(.683,1);e&&a>.495&&(Kn=!0),Y.rotation.set(-.09+.062*we.smoothstep(a,.05,.68),h,0,"YXZ"),Y.zoom=we.lerp(tt.initialZoom,1,e?l(.38,.97):l(.05,.96)),Y.fov=e?tt.fov+(t?17.8*c:0)+24*l(.08,.55)-14.5*l(.775,1):we.lerp(tt.fov,69,l(.13,.88)),Y.updateProjectionMatrix(),o>=1&&(tt=null,Kn=!1,me="Living room",Mi.value=me,Y.zoom=1,Y.updateProjectionMatrix(),$t()),Dt()}function kh(i="Primary bedroom"){let e=(r,o)=>{let[a,c,l]=zt.cams[r],h=new Pt().setFromQuaternion(new bt().fromArray(c),"YXZ");return[o,-a[0]/.3048,-a[2]/.3048,a[1]/.3048,h.y*180/Math.PI,h.x*180/Math.PI,l*180/Math.PI]},t=[];function n(r,o,a,c=[],l=!1){let h=e(r,a),d=[...c,h];for(let u=1;u<d.length;u++){let f=d[u][4]-d[u-1][4];d[u][4]-=360*Math.round(f/360)}t.push({name:r,cut:l,keys:d,duration:a,total:a+o})}let s=[0,-3.36,24.96,4.6,152.35,-9.1,50];return t.push({name:"Front door",dock:!0,keys:[s],duration:0,total:0}),n("Living room",1.85,12.84,[[...s],[1.2,-3.48,24.78,4.66,148,-8,52],[2.95,-4.46,21.18,4.7,142,-9,62],[4.38,-4.13,17.68,4.66,116,-11,70],[5.92,-1.073,16.85,4.57,113,-13,73],[7.28,1.93,16.89,4.45,149,-11,80],[8.1,3.036,16.47,4.48,177,-5,80],[9.5,3.22,13.16,4.72,147,-5,76],[10.46,4.49,12.32,4.8,95,-4,73],[11.5,6.802,12.08,4.8,127,-4,71]]),t.at(-1).entry=!0,n("Family room",3.3,0,[],!0),n("Kitchen",4.45,3.65,[e("Family room",0)]),n("Kitchen passage",1.45,2.74,[e("Kitchen",0),[1.32,18.96,8.38,4.83,-9,-7,66]]),n("Galley",3.95,8.08,[e("Kitchen passage",0),[1.84,16.94,14.56,4.79,1,-9,66],[3.06,16.94,17.72,4.77,19,-9,68],[4.35,17.078,19.73,4.78,68,-7,68],[5.63,18.573,19.98,4.754,92,-7,68],[6.87,19.65,20.392,4.71,123,-9,67]]),n("Boat at the window",4.45,3.25,[[0,25.048,10.945,4.666,82,-4,62],[1.7,25.135,10.339,4.998,90,-9,63]],!0),n("Christmas tree",5.66,3.47,[[0,21.026,6.114,4.27,142.9,-8.9,48],[1.276,21.226,5.197,3.96,139.3,-7.7,49]],!0),n("Downstairs hall",2.7,5.95,[e("Kitchen passage",0),[1.82,16.94,14.66,4.78,0,-7,67],[3.54,16.982,19.11,4.77,-7,-8,68],[4.81,17.4,21.2,4.77,-33,-9,70]],!0),n("Main bath",3.48,3.22,[e("Downstairs hall",0),[1.47,15.76,22.74,4.76,-23,-8,70],[2.36,15.54,23.83,4.83,-19,-9,68]]),n("Office",3.45,8.12,[e("Main bath",0),[1.72,15.125,22.747,4.78,-54,-8,68],[2.79,13.837,22.687,4.747,-88,-8,68],[4.24,10.826,22.647,4.74,-86,-12,65],[5.24,8.96,22.945,4.67,-85,-16,62],[6.09,8.207,24.201,4.64,-98,-21,63],[7.03,8.787,25.928,4.59,-113,-20,62]]),n("Stair landing",1.1,9.15,[[0,16.724,15.864,4.774,-83,15,68],[1.44,15.22,16.302,4.77,-88,14,68],e("Landing bookcase",2.88),e("Landing bookcase",4.44),[5.33,12.405,16.479,8.111,-80,-16,68],[6.2,11.39,16.458,9.21,-51,-14,68],[7.24,10.416,17.323,9.25,0,2,68],[8.21,10.214,18.852,9.21,57,11,66]],!0),n("Upstairs",3.6,6.96,[e("Stair landing",0),[1.04,11.4,19.547,9.27,88,25,68],[2.8,13.777,19.596,12.09,87,17,68],[3.86,15.22,19.627,13.752,83,4,67],[5.41,16.928,20.31,13.793,92,-5,64]]),n("Office bedroom",3.5,3.85,[[0,12.91,22.81,13.836,-90,-7,67],[1.72,9.493,22.78,13.82,-92,-7,67],[2.87,7.464,22.912,13.55,-127,-8,65]],!0),n("Living room overlook",3.52,3.56,[e("Office bedroom",0),[1.88,6.28,20.421,13.779,-177,-13,60]]),n("iMac desk",3.55,2.88,[[0,6.65,19.317,13.87,-26,-9,64],[1.38,5.81,20.365,13.63,-22,-11,62]],!0),n("Upper bath",3.5,3.33,[[0,11.83,22.858,13.856,5,-16,67],[1.92,11.59,24.594,13.841,33,-15,67]],!0),n("Primary bedroom",4,3.29,[[0,11.88,22.75,13.864,84,-9,65],[1.58,13.97,22.72,13.866,93,-6,65]],!0),n("Terrace",4.6,8.76,[e(i,0),[1.67,17.563,20.789,13.798,125,-8,65],[3.22,18.121,17.293,13.712,130,-8,65],[4.91,20.865,16.46,13.79,158,-7,64],[6.22,21.324,14.361,13.8,171,-9,63],[7.36,21.948,12.487,13.875,170,-11,62]]),t}function lp(i){let e=Math.min(1,Math.max(.57,Y.aspect/1.39));return i==="Boat at the window"||i==="Marina"?Math.min(e,Math.max(.36,Y.aspect*.766)):i==="Office"?Math.min(e,Math.max(.4,Y.aspect*1.04)):e}function wv(i,e){let t=i.keys;if(e>=i.duration)return t[t.length-1];let n=Math.max(0,t.findIndex(l=>l[0]>e)-1),s=t[n],r=t[n+1],o=r[0]-s[0],a=we.clamp((e-s[0])/o,0,1);function c(l,h){if(l<=0||l>=t.length-1)return 0;let[d,u,f]=[t[l-1],t[l],t[l+1]],m=(u[h]-d[h])/(u[0]-d[0]),v=(f[h]-u[h])/(f[0]-u[0]);return m*v>0?2*m*v/(m+v):0}return s.map((l,h)=>h===0?e:l+(r[h]-l)*a*a*(3-2*a)+o*a*(1-a)*((1-a)*c(n,h)-a*c(n+1,h)))}var Ue=null,Qt=()=>!!Ue?.chapters[Ue.index]?.dock,Oh=()=>Math.min(1,Math.max(.58,Y.aspect/.65),innerHeight<480?.85:1);function Ll(){if(!Qt()||An?.held)return;let[i,e]=Ue.chapters[1].keys,t=new Pt().setFromQuaternion(Y.quaternion,"YXZ"),n=we.radToDeg(t.y);i[4]=n-360*Math.round((n-e[4])/360),i[5]=we.radToDeg(t.x),i[6]=Y.getEffectiveFOV(),Bt.clear(),hn=Kt=null,Nt.style.cursor="",Ue.walkOnly&&(Ue.shortcut=!0,Ue.chapters[1].total=Ue.chapters[1].duration),Hi(1,!1)}function Bn(){Ue&&(Ue=null,Nt.style.cursor="",j("veil").style.opacity=0,j("guide").hidden=!0,j("dockWelcome").hidden=!0,document.body.classList.remove("touring","atDock"),$t(),Dt())}function Yf(){Ue&&(Ue.paused=!Ue.paused,Ue.paused&&(j("veil").style.opacity=0),j("pause").textContent=Ue.paused?"Resume":"Pause")}function Tv(){if(!gn)return;let i=Nh.includes(me),e=i?"Galley":"Terrace";if(mn.matches)return Xt(e);let t=kh(i?"Primary bedroom":me),n=i?t.filter(s=>s.name==="Galley"||me==="Kitchen"&&s.name==="Kitchen passage"):[t.at(-1)];Bt.clear(),hn=null,tt=null,bi=!1,zn=!1,Ue={index:0,chapters:n.map(s=>({...s,total:s.duration})),time:0,paused:!1,shortcut:!0},Hi(0,!1)}function si(i=!1,e=!1){if(!gn)return;Ft="3d",Xt(i?"Kitchen passage":"Front door");let t=kh();Ue={index:0,chapters:i?t.filter(s=>["Downstairs hall","Main bath","Office"].includes(s.name)):e?t.slice(0,2):t,time:0,paused:!1,walkOnly:e},document.body.classList.add("touring"),j("pause").textContent="Pause",Hi(0,!1)}function Hi(i,e){if(i>=Ue.chapters.length){Bn();return}Ue.index=Math.max(i,0);let t=Ue.chapters[Ue.index];me=t.name,Mi.value=me,j("dockWelcome").hidden=!t.dock,j("guide").hidden=!!(t.dock||Ue.shortcut),document.body.classList.toggle("atDock",!!t.dock),t.dock&&(Ue.paused=!1,j("pause").textContent="Pause",Zn.value=0,Kn=!1,Bt.clear(),hn=Kt=null),ri=t.name==="Christmas tree"||Lh===!0,Fh(),Ue.time=e||mn.matches?t.duration:0,j("stopName").textContent=sp(t.name),j("stopCount").textContent=Ue.index+1+" / "+Ue.chapters.length,j("backStop").disabled=Ue.index===0,j("nextStop").textContent=Ue.index===Ue.chapters.length-1?"Finish":"Next",$t(),cp(0)}function cp(i){let e=Ue.chapters[Ue.index];if(e.dock&&i>0)return;if(Ue.time+=i,!e.dock&&Ue.time>=e.total){if(Ue.shortcut&&Ue.index===Ue.chapters.length-1){Bn(),Xt(e.name);return}return Hi(Ue.index+1,!1)}let[,t,n,s,r,o,a]=wv(e,Ue.time),c=Bh(t,n);bs=c!==null&&Math.abs(s-4.7-c)<.8?c:s>11?9.1:0,Y.position.copy(It(t,n,s)),Y.rotation.set(o*Math.PI/180,r*Math.PI/180,0,"YXZ");let l=lp(e.name);Y.zoom=e.dock?Oh():e.entry?we.lerp(1,l,we.smoothstep(Ue.time,0,3)):e.name==="Christmas tree"?Math.min(.95,Math.max(.586,Y.aspect*1.04)):l,Y.fov=a,Y.updateProjectionMatrix();let h=e.cut?1-we.smoothstep(Ue.time,0,.43):0,d=Ue.chapters[Ue.index+1]?.cut?we.smoothstep(Ue.time,e.total-.37,e.total):0;j("veil").style.opacity=mn.matches||Ue.paused?0:Math.max(h,d),j("duration").style.transform="scaleX("+(Ue.index+(e.dock?0:Ue.time/e.total))/Ue.chapters.length+")",Dt()}function hp(){location.hash==="#hall-walk"&&gn?si(!0):(!location.hash||location.hash==="#home-tour")&&gn?si(!1,!0):Xt(rp())}function Ev(i){let e=-Y.position.x/.3048,t=-Y.position.z/.3048,n=!ut&&Y.position.y<2.52&&e>1.45&&e<4.89&&t>11.35&&t<17.48;if(Si()){let a=!!tt||n;if(j("door").disabled!==a&&(j("door").disabled=a),!tt){let c=n?"Door open":Kn?"Close door":"Open door";j("door").textContent!==c&&(j("door").textContent=c)}}let s=Ue?.chapters[Ue.index]?.entry&&Ue.time<10.5,r=Kn||n||s?1.58825:0;if(Math.abs(r-Zn.value)<1e-5)return;let o=i*2.77;Zn.value=mn.matches?r:Zn.value+we.clamp(r-Zn.value,-o,o),Dt()}function Eh(i){let e=new Nn;e.setFromCamera(new de(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Y);let t=It(1.869,14.441,0);e.ray.origin.sub(t).applyAxisAngle(Y.up,-Zn.value).add(t),e.ray.direction.applyAxisAngle(Y.up,-Zn.value);let n=e.ray.intersectPlane(new ln(new I(0,0,1),4.4313348),new I);return n&&n.x>-1.396&&n.x<-.573&&n.y>.018&&n.y<2.13}function Zf(i){return gn&&!ut&&Ft==="3d"&&!tt&&!Qt()&&!pn?np(i):-1}function Kf(i){return gn&&!ut&&Ft==="3d"&&!tt&&!Qt()&&!pn&&oi.hit(i)}function Jf(i){return gn&&Ft==="3d"&&xt==="full"&&!Qt()&&vf(i,Y,Mt,po)}function Nl(i){if(Bt.clear(),Nt.style.cursor="",pn){let{name:e,rotation:t,fov:n,zoom:s}=pn;me=e,ut=ep.includes(me),Y.quaternion.copy(t),Y.fov=n,Y.zoom=s,Y.updateProjectionMatrix(),pn=wi=null}else pn={name:me,rotation:Y.quaternion.clone(),fov:Y.fov,zoom:Y.zoom},me=i,ut=!1,wi=Mf(Y,i),mn.matches&&Ih();Mi.value=me,mt.enabled=ut,$t(),Dt()}function Ih(){wi&&(wi(1/0),wi=null,Dt())}function Av(){j("zoomOut").onclick=()=>Nl(),j("more").onclick=()=>Fl(!j("tools").classList.contains("expanded")),Nt.addEventListener("pointerdown",()=>{j("tools").classList.contains("expanded")&&Fl(!1)}),j("tree").onclick=()=>Xt("Christmas tree"),j("tour").onclick=()=>{si(),Ll()},j("homePin").onclick=()=>si(!1,!0),j("pierWalk").onclick=_v,j("hall").onclick=()=>si(!0),j("upstairs").onclick=()=>Xt("Upstairs"),j("kitchen").onclick=()=>Xt("Kitchen"),j("pause").onclick=Yf,j("backStop").onclick=()=>Hi(Ue.index-1,!0),j("nextStop").onclick=()=>Hi(Ue.index+1,!0),j("exitTour").onclick=Bn,j("photo").onclick=()=>{if(!document.body.classList.contains("wide"))return;let e=document.body.classList.toggle("enlarged");j("photoWrap").scrollLeft=e?j("photo").width*(me==="Kitchen passage"?.64:me==="Kitchen"?.515:.191)-innerWidth/2:0,j("hint").textContent=e?"Scroll sideways \xB7 Tap to fit":"Tap the panorama to enlarge"};for(let e of gr)Mi.add(new Option(sp(e),e));Mi.onchange=()=>{Xt(Mi.value),Mi.blur()},j("next").onclick=()=>Th(1),j("prior").onclick=()=>Th(-1),j("exterior").onclick=()=>Xt("Moorage"),j("front").onclick=()=>si(!1,!0),j("door").onclick=qf,j("walk").onclick=()=>{if(Vl()&&si(!1,!0),Qt())return Ll();if(ip.includes(me)||Nh.includes(me))return Tv();if(Si()||me==="Buddha"||["Fairview dock","Dock approach"].includes(me)||ut&&xt==="full")return bv();Xt(xt==="upper"?"Primary bedroom":"Lake windows")},window.addEventListener("hashchange",()=>{Ft==="gallery"&&!Gi&&j("mode").click(),hp()}),j("reset").onclick=()=>xt!=="full"?Xf(xt):Xt(me),j("mode").onclick=()=>{pn&&Nl(),Bn(),bi=!1,Ft=Ft==="3d"?"gallery":"3d",zn=!1,mt&&(mt.enabled=ut&&Ft==="3d"),tt=null,Bt.clear(),$t(),Dt()},j("family").onclick=()=>Xt("Family room"),j("portrait").onclick=()=>{Ft==="3d"&&j("mode").click(),zn=!1,bi=!bi,$t()},j("study").onclick=()=>{bi=!1,Ft==="3d"&&j("mode").click(),zn=!zn,$t()},j("time").onclick=()=>{ri=!ri,Lh=ri,Fh()},document.querySelectorAll("[data-floor]").forEach(e=>e.onclick=()=>Xf(e.dataset.floor)),document.querySelectorAll("[data-move]").forEach(e=>{e.onpointerdown=t=>{Bn(),tt&&(tt=null,$t()),e.setPointerCapture(t.pointerId),Bt.add(e.dataset.move)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>Bt.delete(e.dataset.move)}),Nt.ondblclick=yv;let i=-1;Nt.onclick=()=>{i>=0&&Ss.open(i),i=-1},Nt.onpointerdown=e=>{if(i=-1,!e.isPrimary||e.button!==0){Kt=null;return}Ih(),Kt=[e.clientX,e.clientY],!ut&&(Qt()||Bn(),tt&&(tt=null,$t()),hn=Kt,Nt.setPointerCapture(e.pointerId))},Nt.onpointermove=e=>{if(e.isPrimary){if(!hn&&!Kt){Nt.style.cursor=Zf(e)>=0||Kf(e)||An?.hit(e)||Qt()&&Eh(e)?"pointer":!e.buttons&&Jf(e)?pn?"zoom-out":"zoom-in":"";return}if(Kt){let t=e.pointerType==="touch"?10:5;if(Math.hypot(Kt[0]-e.clientX,Kt[1]-e.clientY)<t)return;Kt=null,Nt.style.cursor=""}!hn||ut||(dp((hn[0]-e.clientX)*.0035,(hn[1]-e.clientY)*.0035),hn=[e.clientX,e.clientY])}},Nt.onpointerup=e=>{if(e.isPrimary){if(Kt&&Math.hypot(Kt[0]-e.clientX,Kt[1]-e.clientY)<(e.pointerType==="touch"?10:5)){let t=Jf(e),n=Zf(e);n>=0?i=n:Kf(e)?oi.open():An?.hit(e)?An.open():Qt()?Eh(e)&&Ll():t?Nl(t):(Si()||me==="Dock approach"||me==="Entry hall"||me==="Buddha")&&Eh(e)&&qf()}hn=Kt=null}},Nt.onpointercancel=Nt.onlostpointercapture=e=>{e.isPrimary&&(Kt=hn=null)},Nt.addEventListener("wheel",e=>{Qt()||Bn(),!ut&&(Ih(),Y.zoom=we.clamp(Y.zoom*Math.exp(-e.deltaY*.001),Qt()?.52:.72,3),Y.updateProjectionMatrix(),Dt())},{passive:!0}),window.addEventListener("resize",Hl),window.addEventListener("blur",()=>{Bt.clear(),kl=!1,hn=Kt=null}),window.addEventListener("keydown",e=>{if(kl=e.shiftKey,Ss?.active||oi?.active||e.defaultPrevented||An?.held||e.target===Mi||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==="Escape"&&j("tools").classList.contains("expanded")){Fl(!1),j("more").focus();return}if(e.key==="Escape"&&pn)return Nl();if(Ue){if(e.key==="Escape"){Bn();return}if(Qt()){if(e.key==="PageDown"||["Enter"," "].includes(e.key)&&e.target.tagName!=="BUTTON"){e.preventDefault(),e.repeat||Ll();return}if(e.key==="PageUp"){e.preventDefault(),Hi(0,!1);return}let n=Ul[e.key.toLowerCase()];if(n&&(e.shiftKey||e.key.startsWith("Arrow"))){e.preventDefault(),Bt.add(n);return}}if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault(),Yf();return}if(e.key==="PageDown"||e.key==="PageUp"){Hi(Ue.index+(e.key==="PageDown"?1:-1),!0);return}Ul[e.key.toLowerCase()]&&Bn()}if(e.key==="Escape"){if(Vl())return si(!1,!0);Ft==="gallery"&&!Gi?j("mode").click():Xt("Family room")}(e.key==="PageDown"||e.key==="PageUp")&&Th(e.key==="PageDown"?1:-1);let t=Ul[e.key.toLowerCase()];!ut&&Ft==="3d"&&t&&(tt&&(tt=null,$t()),e.preventDefault(),Bt.add(t))}),window.addEventListener("keyup",e=>{kl=e.shiftKey,Bt.delete(Ul[e.key.toLowerCase()])})}var Cv=[[.54,18.52,.66,9.82],[5.86,18.45,9.78,14.11],[2.45,4.72,10.91,14.1],[3.16,6.23,11.08,13.67],[2.41,4.09,13.85,15.49],[18.28,19.45,5.86,12.24],[19.2,26.79,5.58,12.36],[19.18,20.2,12.06,12.65],[20.01,22.31,4.31,5.96],[5.99,7.99,13.78,20.64],[1.87,10.28,20.36,28.86],[15.63,17.92,13.77,17.55],[15.99,17.92,17.36,23.44],[16.01,22.13,18.99,20.94],[19.27,22.13,17.38,23.8],[20.47,22.36,23.15,26.16],[9.45,17.92,21.926,23.44],[14.405,16.002,23.21,24.966],[13.639,15.914,24.54,28.7],[-.66,29.03,-3.21,-.52],[-.66,-.42,-1.1,30.5],[-.53,.56,10.82,15.56],[-.6,4.28,15.22,19.3],[-.6,.61,16.74,30.5],[-.66,29.03,30.25,30.52],[28.04,29.11,-1.91,30.49],[26.49,28.37,13.74,30.37],[19.49,28.8,-.86,4.52],[-.6,.38,11.46,13.4]],Rv=[[15.73,26.87,15.34,26.36],[15.1,16.1,18.53,20.85],[9.24,16.63,21.87,23.68],[7.76,10.02,21.96,23.55],[.57,8.11,15.22,23.68],[.63,5.26,23.34,29.15],[11.2,12.6,23.43,25.11],[6.9,15.15,24.87,28.9],[10.19,11.94,24.57,25.08],[20.32,22.39,13.41,15.97],[19.76,26.78,5.62,13.88]],Pv=[[5.775,13.99,.5,3.923],[13.83,17.78,1.25,8.56],[5.43,10.65,4.19,6.26],[.25,3.47,.41,6.42],[1.325,5.114,6.21,9.54],[17.86,18.62,12.58,14.18],[9.76,13.46,11.4,12.98],[8.87,14.31,12.01,14.39],[13.68,15.47,12.9,14.23],[20.1,21.92,11.62,13.36],[24.23,26.05,11.62,13.36],[23.119,24.813,5.827,7.58],[22.615,24.31,10.013,11.88],[24.81,26.28,7.815,9.534],[1.3,5.18,19.99,27.04],[12.12,13.6,24.47,29.4],[15.886,16.78,24.35,26.84],[26.05,29.43,16.01,28.16],[7.12,12.52,-1.65,-.17]],Iv=[[.225,8.5,14.825,18.03],[.22,5.83,26.86,29.6],[2.146,4.91,24.58,27.31],[15.939,18.813,14.842,16.771],[19.37,27.4,17.69,25.43],[24.93,27.03,16.84,17.92],[24.93,27.03,25.17,26.279],[13.52,16.06,25.03,28.52],[6.21,9.01,24.39,29.43],[9.297,11.05,27.047,29.46]],$f=(i,e,t)=>e>=i[0]&&e<=i[1]&&t>=i[2]&&t<=i[3],up=(i,e,t)=>!t&&i>=-7.43&&i<=-2.98&&e>=-1.51&&e<=282.9?e>253.52?i>=-7.38&&i<=-3.09:!(i>=-3.7&&[4.36,8.9,10.16,18.21,23.01,27.35,29.54,76,111.47,159,203,245].some(n=>Math.abs(e-n)<.86)||i<=-6.72&&[12.28,13.7,17.23,22.1,31.09,54,96.5,139,183,222].some(n=>Math.abs(e-n)<.84)):!t&&i>=-3.72&&i<.45&&e>=15.64&&e<18.04?!0:!(!(t?Rv:Cv).some(n=>$f(n,i,e))||(t?Iv:Pv).some(n=>$f(n,i,e))||!t&&Math.hypot(i-1.318,e-15.37)<.72||!t&&Math.hypot(i-26.645,e+.916)<1.79||!t&&Math.hypot(i-23.43,e-8.757)<1.99),Bh=(i,e)=>i<9.18||i>15.88||e<15.21||e>20.83||i<9.82&&e<18.29||i>11.16&&Math.abs(e-18.04)<.29?null:4.55+(e<18?-4.55:4.55)*we.clamp((i-11.4)/3.82,0,1),bs=0,kl=!1;function dp(i,e){if(Uh()){let n=.174*(Y.fov/8.5)/Y.zoom;i*=n,e*=n}let t=new Pt().setFromQuaternion(Y.quaternion,"YXZ");t.y+=i,t.x=we.clamp(t.x+e,-1.47,1.47),Y.quaternion.setFromEuler(t),Dt()}function jf(i,e=!1){let t=Number(Bt.has("right"))-Number(Bt.has("left")),n=Number(Bt.has("up"))-Number(Bt.has("down"));if(!t&&!n)return;if(kl||e){let h=1.25*i/(Math.hypot(t,n)*(Uh()?1:Math.max(1,Y.zoom)));return dp(-t*h,n*h)}let s=Y.getWorldDirection(new I);s.y=0,s.normalize();let r=new I().crossVectors(s,Y.up),o=s.multiplyScalar(n);o.addScaledVector(r,t).normalize().multiplyScalar(i*1.24);let a=Y.position,c=(h,d)=>{let u=-(a.x+h)/.3048,f=-(a.z+d)/.3048,m=Bh(u,f),v=bs>4.55?9.1:0;if(m!==null&&Math.abs(bs-m)<.62)v=m;else if(Math.abs(bs-v)>.65||!up(u,f,v>0))return;bs=v,a.x+=h,a.z+=d};c(o.x,0),c(0,o.z);let l=a.x>.72&&a.x<2.39?we.clamp((-a.z/.3048-254)*.14,0,2.8):0;a.y=we.lerp(a.y,(4.78+bs+l)*.3048,Math.min(1,i*13)),Dt()}var mn=matchMedia("(prefers-reduced-motion: reduce)"),Qf=performance.now(),Ah=0;function Dh(i){if(Gi)return;let e=Math.min(Ue?.19:.072,(i-Qf)*.001);if(Qf=i,An?.held){document.hidden||An.paint(e),requestAnimationFrame(Dh);return}Ft==="3d"&&(wi?(wi(i)||(wi=null),Dt()):Qt()?Bt.size&&!document.hidden&&jf(Math.min(.072,e),!0):Ue?!Ue.paused&&!document.hidden&&cp(Math.min(.19,Math.max(0,e))):tt?Sv(i):Bt.size&&!ut&&jf(e,!!pn),Ev(e)),zl&&Ft==="3d"&&!document.hidden?(Xe.timer.value=mn.matches?0:i*.001,zl=!1,Ph(),Ah=i):!Ss?.active&&!oi?.active&&Ft==="3d"&&xt==="full"&&!document.hidden&&!mn.matches&&i-Ah>=(i-tp>65e3?185:49)&&(Xe.timer.value=i*.001,Mt.render(mo,Y),Ah=i),requestAnimationFrame(Dh)}function fp(i){Gi||(Ss?.close(),oi?.close(),An?.restore(),j("pickup").hidden=!0,Gi=!0,gn=!1,console.error(i),gn||(me=rp()),Ft="gallery",j("loading").hidden=!0,j("navigation").hidden=!1,j("error").hidden=!1,Xt(me))}async function Dv(){Av();let i=()=>{Bn(),tt=hn=Kt=null,Bt.clear(),Nt.style.cursor="",$t()};Ss=Kd({reduce:mn,stop:i}),j("browseStamps").onclick=()=>Ss.open(),Mt=new vl({canvas:Nt,antialias:!0,powerPreference:"high-performance",alpha:!1}),Mt.debug.onShaderError=(a,c,l,h)=>{throw new Error("GL shader: "+a.getShaderInfoLog(l)+" "+a.getShaderInfoLog(h))},Nt.addEventListener("webglcontextlost",()=>fp(Error("WebGL context lost"))),Gf.textContent="Loading wood, glass and water\u2026";let e=Object.entries({...rv,lights:zt.lights,needle:window.needleDetail||"assets/textures/needle.png",park:window.parkDetail||"assets/textures/gas-works.jpg",aurora:window.auroraDetail||"assets/textures/aurora.jpg"}).map(([a,c])=>Sh(a,c));typeof CAPTURE>"u"&&e.push(Sh("rooms",window.roomAtlas||"assets/rooms.jpg?v=daylight"));let[t,n,s,r]=await Promise.all([lv(),Yi(window.swell),Yi(window.transferMap||"assets/transfer.bin",!0),Yi(window.daylightMap||"assets/daylight.bin",!0),...e,Sh("panorama",rn.Kitchen)]);zt.mats.forEach((a,c)=>{a.name.startsWith("zz ")&&a.extras?.art_gain&&(Wi[c]=Wi.panorama)}),Gf.textContent="Applying light and reflections\u2026",fv(t,n,s,r),np=ef({scene:Jt,meshes:En,camera:Y,night:Xe.isNight}),oi=uf({camera:Y,meshes:En,queue:Dt,resize:Hl,sit:i});let o=Bf(Mt,Jt,En,Xe.sun.value);Xe.sunDepth.value=o.depth,Xe.sunVP.value=o.matrix,An=await df({scene:Jt,camera:Y,renderer:Mt,night:Xe.isNight,reduce:mn,data:zt.carving,canvas:Nt,repaint:Dt,stopMoving(){Qt()||Bn(),tt=null,Bt.clear(),hn=Kt=null,$t()},freeze(a){Ph(),Mt.setRenderTarget(a),Mt.render(mo,Y),Mt.setRenderTarget(null)}}),mt=new _l(Y,Nt),mt.enablePan=!1,mt.maxPolarAngle=Math.PI*.505,mt.minDistance=6.4,mt.maxDistance=38,mt.addEventListener("change",Dt),gn=!0,hp(),Ph(),zl=!1,j("navigation").hidden=!1,j("loading").hidden=!0,requestAnimationFrame(Dh)}Dv().catch(fp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
