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
(()=>{async function $r(n,e=!1){let t=await fetch(n);if(!t.ok)throw Error("Could not load "+n+" ("+t.status+")");let i=e?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))):t;return new Uint8Array(await i.arrayBuffer())}var Ir={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},d1=0,Yf=1,p1=2;var Zf=1,m1=2,_s=3,vi=0,Nn=1,Ut=2,js=0,so=1,Cl=2,jf=3,Kf=4,Rl=5,gs=100,g1=101,x1=102,v1=103,y1=104,_1=200,Sa=201,M1=202,w1=203,Oc=204,Vc=205,b1=206,S1=207,dh=208,T1=209,A1=210,E1=211,C1=212,R1=213,P1=214,ph=0,mh=1,gh=2,ro=3,xh=4,vh=5,yh=6,_h=7,Jf=0,I1=1,D1=2,Ks=0,L1=1,k1=2,U1=3,N1=4,F1=5,z1=6,B1=7;var $f=300,xo=301,vo=302,Mh=303,wh=304,Pl=306,oo=1e3,Ui=1001,Gc=1002,li=1003,O1=1004;var Il=1005;var dn=1006,bh=1007;var Mn=1008;var Ms=1009,Qf=1010,ed=1011,Ta=1012,Sh=1013,zi=1014,is=1015,Aa=1016,Th=1017,Ah=1018,Ea=1020,td=35902,nd=35899,id=1021,sd=1022,Bi=1023,ha=1026,Ca=1027,Eh=1028,Ch=1029,Ra=1030,Rh=1031;var Ph=1033,Dl=33776,Ll=33777,kl=33778,Ul=33779,Ih=35840,Dh=35841,Lh=35842,kh=35843,Uh=36196,Nh=37492,Fh=37496,zh=37808,Bh=37809,Oh=37810,Vh=37811,Gh=37812,Hh=37813,Wh=37814,Xh=37815,qh=37816,Yh=37817,Zh=37818,jh=37819,Kh=37820,Jh=37821,$h=36492,Qh=36494,eu=36495,tu=36283,nu=36284,iu=36285,su=36286;var sl=2300,Hc=2301,zc=2302,Ff=2400,zf=2401,Bf=2402;var V1=3200,G1=3201;var H1=0,W1=1,Js="",xi="srgb",Xs="srgb-linear",rl="linear",Ct="srgb";var io=7680;var Of=519,X1=512,q1=513,Y1=514,Nl=515,Z1=516,j1=517,K1=518,J1=519,Wc=35044,Lr=35048;var rd="300 es",Qi=2e3,ol=2001;var xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fp=1234567,el=Math.PI/180,ua=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function od(n,e){return(n%e+e)%e}function G3(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function H3(n,e,t){return n!==e?(t-n)/(e-n):0}function tl(n,e,t){return(1-t)*n+t*e}function W3(n,e,t,i){return tl(n,e,1-Math.exp(-t*i))}function X3(n,e=1){return e-Math.abs(od(n,e*2)-e)}function q3(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Y3(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Z3(n,e){return n+Math.floor(Math.random()*(e-n+1))}function j3(n,e){return n+Math.random()*(e-n)}function K3(n){return n*(.5-Math.random())}function J3(n){n!==void 0&&(Fp=n);let e=Fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $3(n){return n*el}function Q3(n){return n*ua}function eg(n){return(n&n-1)===0&&n!==0}function tg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ng(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ig(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),p=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Et(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xe={DEG2RAD:el,RAD2DEG:ua,generateUUID:ms,clamp:it,euclideanModulo:od,mapLinear:G3,inverseLerp:H3,lerp:tl,damp:W3,pingpong:X3,smoothstep:q3,smootherstep:Y3,randInt:Z3,randFloat:j3,randFloatSpread:K3,seededRandom:J3,degToRad:$3,radToDeg:Q3,isPowerOfTwo:eg,ceilPowerOfTwo:tg,floorPowerOfTwo:ng,setQuaternionFromProperEuler:ig,normalize:Et,denormalize:$i},fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==p||c!==d||h!==m){let g=1-a,f=l*p+c*d+h*m+u*y,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let M=Math.sqrt(x),S=Math.atan2(M,f*_);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let v=a*_;if(l=l*g+p*v,c=c*g+d*v,h=h*g+m*v,u=u*g+y*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*p,e[t+1]=l*m+h*p+c*u-a*d,e[t+2]=c*m+h*d+a*p-l*u,e[t+3]=h*m-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=i+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ff.copy(this).projectOnVector(e),this.sub(ff)}reflect(e){return this.sub(ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ff=new I,zp=new $e,lt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],m=i[8],y=s[0],g=s[3],f=s[6],_=s[1],x=s[4],v=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*y+a*_+l*M,r[3]=o*g+a*x+l*S,r[6]=o*f+a*v+l*E,r[1]=c*y+h*_+u*M,r[4]=c*g+h*x+u*S,r[7]=c*f+h*v+u*E,r[2]=p*y+d*_+m*M,r[5]=p*g+d*x+m*S,r[8]=p*f+d*v+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,m=t*u+i*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=p*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},df=new lt;function ad(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $1(){let n=fa("canvas");return n.style.display="block",n}var Bp={};function da(n){n in Bp||(Bp[n]=!0,console.warn(n))}function Q1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Op=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Js?rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return da("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return da("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:e,whitePoint:i,transfer:rl,toXYZ:Op,fromXYZ:Vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:Op,fromXYZ:Vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),n}var xt=sg();function Ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yo,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yo===void 0&&(Yo=fa("canvas")),Yo.width=e.width,Yo.height=e.height;let s=Yo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ws(t[i]/255)*255):t[i]=Ws(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rg=0,pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pf(s[o].image)):r.push(pf(s[o]))}else r=pf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var og=0,mf=new I,Hn=class n extends xs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=dn,o=Mn,a=Bi,l=Ms,c=n.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ms(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=$f;Hn.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(d+1)/2,M=(f+1)/2,S=(h+p)/4,E=(u+y)/4,T=(m+g)/4;return x>v&&x>M?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=E/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=T/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wt=class extends qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},al=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dc.copy(i.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),pc.subVectors(this.max,Ya),Zo.subVectors(e.a,Ya),jo.subVectors(e.b,Ya),Ko.subVectors(e.c,Ya),vr.subVectors(jo,Zo),yr.subVectors(Ko,jo),Qr.subVectors(Zo,Ko);let t=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-Qr.z,Qr.y,vr.z,0,-vr.x,yr.z,0,-yr.x,Qr.z,0,-Qr.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-Qr.y,Qr.x,0];return!gf(t,Zo,jo,Ko,pc)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,Zo,jo,Ko,pc))?!1:(mc.crossVectors(vr,yr),t=[mc.x,mc.y,mc.z],gf(t,Zo,jo,Ko,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bs=[new I,new I,new I,new I,new I,new I,new I,new I],ji=new I,dc=new pn,Zo=new I,jo=new I,Ko=new I,vr=new I,yr=new I,Qr=new I,Ya=new I,pc=new I,mc=new I,eo=new I;function gf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){eo.fromArray(n,r);let a=s.x*Math.abs(eo.x)+s.y*Math.abs(eo.y)+s.z*Math.abs(eo.z),l=e.dot(eo),c=t.dot(eo),h=i.dot(eo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ag=new pn,Za=new I,xf=new I,Fi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ag.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(xf)),this.expandByPoint(Za.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Os=new I,vf=new I,gc=new I,_r=new I,yf=new I,xc=new I,_f=new I,Sr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Os.copy(this.origin).addScaledVector(this.direction,t),Os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vf.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(vf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gc),a=_r.dot(this.direction),l=-_r.dot(gc),c=_r.lengthSq(),h=Math.abs(1-o*o),u,p,d,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let y=1/h;u*=y,p*=y,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vf).addScaledVector(gc,p),d}intersectSphere(e,t){Os.subVectors(e.center,this.origin);let i=Os.dot(this.direction),s=Os.dot(Os)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Os)!==null}intersectTriangle(e,t,i,s,r){yf.subVectors(t,e),xc.subVectors(i,e),_f.crossVectors(yf,xc);let o=this.direction.dot(_f),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);let l=a*this.direction.dot(xc.crossVectors(_r,xc));if(l<0)return null;let c=a*this.direction.dot(yf.cross(_r));if(c<0||l+c>o)return null;let h=-a*_r.dot(_f);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,p,d,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,p,d,m,y,g)}set(e,t,i,s,r,o,a,l,c,h,u,p,d,m,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Jo.setFromMatrixColumn(e,0).length(),r=1/Jo.setFromMatrixColumn(e,1).length(),o=1/Jo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,d=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,m=c*h,y=c*u;t[0]=p+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,m=c*h,y=c*u;t[0]=p-y*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,m=a*h,y=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=p*c+y,t[1]=l*u,t[5]=y*c+p,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=y-p*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=p-y*u}else if(e.order==="XZY"){let p=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+y,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=y*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lg,e,cg)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Mr.crossVectors(i,mi),Mr.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Mr.crossVectors(i,mi)),Mr.normalize(),vc.crossVectors(mi,Mr),s[0]=Mr.x,s[4]=vc.x,s[8]=mi.x,s[1]=Mr.y,s[5]=vc.y,s[9]=mi.y,s[2]=Mr.z,s[6]=vc.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],m=i[2],y=i[6],g=i[10],f=i[14],_=i[3],x=i[7],v=i[11],M=i[15],S=s[0],E=s[4],T=s[8],b=s[12],w=s[1],A=s[5],C=s[9],P=s[13],k=s[2],F=s[6],L=s[10],N=s[14],z=s[3],H=s[7],W=s[11],V=s[15];return r[0]=o*S+a*w+l*k+c*z,r[4]=o*E+a*A+l*F+c*H,r[8]=o*T+a*C+l*L+c*W,r[12]=o*b+a*P+l*N+c*V,r[1]=h*S+u*w+p*k+d*z,r[5]=h*E+u*A+p*F+d*H,r[9]=h*T+u*C+p*L+d*W,r[13]=h*b+u*P+p*N+d*V,r[2]=m*S+y*w+g*k+f*z,r[6]=m*E+y*A+g*F+f*H,r[10]=m*T+y*C+g*L+f*W,r[14]=m*b+y*P+g*N+f*V,r[3]=_*S+x*w+v*k+M*z,r[7]=_*E+x*A+v*F+M*H,r[11]=_*T+x*C+v*L+M*W,r[15]=_*b+x*P+v*N+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],m=e[3],y=e[7],g=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*d-i*l*d)+y*(+t*l*d-t*c*p+r*o*p-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+f*(-s*a*h-t*l*u+t*a*p+s*o*u-i*o*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],m=e[12],y=e[13],g=e[14],f=e[15],_=u*g*c-y*p*c+y*l*d-a*g*d-u*l*f+a*p*f,x=m*p*c-h*g*c-m*l*d+o*g*d+h*l*f-o*p*f,v=h*y*c-m*u*c+m*a*d-o*y*d-h*a*f+o*u*f,M=m*u*l-h*y*l-m*a*p+o*y*p+h*a*g-o*u*g,S=t*_+i*x+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(y*p*r-u*g*r-y*s*d+i*g*d+u*s*f-i*p*f)*E,e[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*f+i*l*f)*E,e[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*d-i*l*d)*E,e[4]=x*E,e[5]=(h*g*r-m*p*r+m*s*d-t*g*d-h*s*f+t*p*f)*E,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*f-t*l*f)*E,e[7]=(o*p*r-h*l*r+h*s*c-t*p*c-o*s*d+t*l*d)*E,e[8]=v*E,e[9]=(m*u*r-h*y*r-m*i*d+t*y*d+h*i*f-t*u*f)*E,e[10]=(o*y*r-m*a*r+m*i*c-t*y*c-o*i*f+t*a*f)*E,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*E,e[12]=M*E,e[13]=(h*y*s-m*u*s+m*i*p-t*y*p-h*i*g+t*u*g)*E,e[14]=(m*a*s-o*y*s-m*i*l+t*y*l+o*i*g-t*a*g)*E,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*p+t*a*p)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,m=r*u,y=o*h,g=o*u,f=a*u,_=l*c,x=l*h,v=l*u,M=i.x,S=i.y,E=i.z;return s[0]=(1-(y+f))*M,s[1]=(d+v)*M,s[2]=(m-x)*M,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(p+f))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+x)*E,s[9]=(g-_)*E,s[10]=(1-(p+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Jo.set(s[0],s[1],s[2]).length(),o=Jo.set(s[4],s[5],s[6]).length(),a=Jo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ki.copy(this);let c=1/r,h=1/o,u=1/a;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,t.setFromRotationMatrix(Ki),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Qi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),p=(t+e)/(t-e),d=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Qi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ol)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),p=-(t+e)/(t-e),d=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Qi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ol)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Jo=new I,Ki=new Ge,lg=new I(0,0,0),cg=new I(1,1,1),Mr=new I,vc=new I,mi=new I,Gp=new Ge,Hp=new $e,kt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hp.setFromEuler(this),this.setFromQuaternion(Hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kt.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,Wp=new I,$o=new $e,Vs=new Ge,yc=new I,ja=new I,ug=new I,fg=new $e,Xp=new I(1,0,0),qp=new I(0,1,0),Yp=new I(0,0,1),Zp={type:"added"},dg={type:"removed"},Qo={type:"childadded",child:null},Mf={type:"childremoved",child:null},yi=class n extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new kt,i=new $e,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new lt}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.multiply($o),this}rotateOnWorldAxis(e,t){return $o.setFromAxisAngle(e,t),this.quaternion.premultiply($o),this}rotateX(e){return this.rotateOnAxis(Xp,e)}rotateY(e){return this.rotateOnAxis(qp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,t){return Wp.copy(e).applyQuaternion(this.quaternion),this.position.add(Wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xp,e)}translateY(e){return this.translateOnAxis(qp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yc.copy(e):yc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(ja,yc,this.up):Vs.lookAt(yc,ja,this.up),this.quaternion.setFromRotationMatrix(Vs),s&&(Vs.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(Vs),this.quaternion.premultiply($o.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zp),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zp),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};yi.DEFAULT_UP=new I(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ji=new I,Gs=new I,wf=new I,Hs=new I,ea=new I,ta=new I,jp=new I,bf=new I,Sf=new I,Tf=new I,Af=new Tt,Ef=new Tt,Cf=new Tt,ps=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ji.subVectors(s,t),Gs.subVectors(i,t),wf.subVectors(e,t);let o=Ji.dot(Ji),a=Ji.dot(Gs),l=Ji.dot(wf),c=Gs.dot(Gs),h=Gs.dot(wf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(o,Hs.y),l.addScaledVector(a,Hs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Af.setScalar(0),Ef.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Af,r.x),o.addScaledVector(Ef,r.y),o.addScaledVector(Cf,r.z),o}static isFrontFacing(e,t,i,s){return Ji.subVectors(i,t),Gs.subVectors(e,t),Ji.cross(Gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),Ji.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ea.subVectors(s,i),ta.subVectors(r,i),bf.subVectors(e,i);let l=ea.dot(bf),c=ta.dot(bf);if(l<=0&&c<=0)return t.copy(i);Sf.subVectors(e,s);let h=ea.dot(Sf),u=ta.dot(Sf);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ea,o);Tf.subVectors(e,r);let d=ea.dot(Tf),m=ta.dot(Tf);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ta,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return jp.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(jp,a);let f=1/(g+y+p);return o=y*f,a=p*f,t.copy(i).addScaledVector(ea,o).addScaledVector(ta,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},_c={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=od(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Rf(o,r,e+1/3),this.g=Rf(o,r,e),this.b=Rf(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=xi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let i=e0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return xt.workingToColorSpace(Gn.copy(this),e),Math.round(it(Gn.r*255,0,255))*65536+Math.round(it(Gn.g*255,0,255))*256+Math.round(it(Gn.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Gn.copy(this),t);let i=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=xi){xt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,i=Gn.g,s=Gn.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(_c);let i=tl(wr.h,_c.h,t),s=tl(wr.s,_c.s,t),r=tl(wr.l,_c.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ot;ot.NAMES=e0;var pg=0,Tr=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=so,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Vc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(i.blending=this.blending),this.side!==vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Oc&&(i.blendSrc=this.blendSrc),this.blendDst!==Vc&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(i.stencilFail=this.stencilFail),this.stencilZFail!==io&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},es=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=Jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new I,Mc=new fe,mg=0,rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=is,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wc&&(e.usage=this.usage),e}};var ll=class extends rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gg=0,ki=new Ge,Pf=new yi,na=new I,gi=new pn,Ka=new pn,In=new I,at=class n extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?cl:ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,i){return ki.makeTranslation(e,t,i),this.applyMatrix4(ki),this}scale(e,t,i){return ki.makeScale(e,t,i),this.applyMatrix4(ki),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(gi.min,Ka.min),gi.expandByPoint(In),In.addVectors(gi.max,Ka.max),gi.expandByPoint(In)):(gi.expandByPoint(Ka.min),gi.expandByPoint(Ka.max))}gi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)In.fromBufferAttribute(a,c),l&&(na.fromBufferAttribute(e,c),In.add(na)),s=Math.max(s,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,p=new fe,d=new fe,m=new fe,y=new I,g=new I;function f(T,b,w){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,w),p.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(y),a[b].add(y),a[w].add(y),l[T].add(g),l[b].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,b=_.length;T<b;++T){let w=_[T],A=w.start,C=w.count;for(let P=A,k=A+C;P<k;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new I,v=new I,M=new I,S=new I;function E(T){M.fromBufferAttribute(s,T),S.copy(M);let b=a[T];x.copy(b),x.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let A=v.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,A)}for(let T=0,b=_.length;T<b;++T){let w=_[T],A=w.start,C=w.count;for(let P=A,k=A+C;P<k;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let f=0;f<h;f++)p[m++]=c[d++]}return new rt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kp=new Ge,to=new Sr,wc=new Fi,Jp=new I,bc=new I,Sc=new I,Tc=new I,If=new I,Ac=new I,$p=new I,Ec=new I,Oe=class extends yi{constructor(e=new at,t=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(If.fromBufferAttribute(u,e),o?Ac.addScaledVector(If,h):Ac.addScaledVector(If.sub(t),h))}t.add(Ac)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(r),to.copy(e.ray).recast(e.near),!(wc.containsPoint(to.origin)===!1&&(to.intersectSphere(wc,Jp)===null||to.origin.distanceToSquared(Jp)>(e.far-e.near)**2))&&(Kp.copy(r).invert(),to.copy(e.ray).applyMatrix4(Kp),!(i.boundingBox!==null&&to.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,to)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],f=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=x;v<M;v+=3){let S=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=Cc(this,f,e,i,c,h,u,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,f=y;g<f;g+=3){let _=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=Cc(this,o,e,i,c,h,u,_,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],f=o[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=x;v<M;v+=3){let S=v,E=v+1,T=v+2;s=Cc(this,f,e,i,c,h,u,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,f=y;g<f;g+=3){let _=g,x=g+1,v=g+2;s=Cc(this,o,e,i,c,h,u,_,x,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function xg(n,e,t,i,s,r,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===vi,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ec);return c<t.near||c>t.far?null:{distance:c,point:Ec.clone(),object:n}}function Cc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,bc),n.getVertexPosition(l,Sc),n.getVertexPosition(c,Tc);let h=xg(n,e,t,i,bc,Sc,Tc,$p);if(h){let u=new I;ps.getBarycoord($p,bc,Sc,Tc,u),s&&(h.uv=ps.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=ps.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=ps.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new I,materialIndex:0};ps.getNormal(bc,Sc,Tc,p.normal),h.face=p,h.barycoord=u}return h}var ii=class n extends at{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(y,g,f,_,x,v,M,S,E,T,b){let w=v/E,A=M/T,C=v/2,P=M/2,k=S/2,F=E+1,L=T+1,N=0,z=0,H=new I;for(let W=0;W<L;W++){let V=W*A-P;for(let B=0;B<F;B++){let X=B*w-C;H[y]=X*_,H[g]=V*x,H[f]=k,c.push(H.x,H.y,H.z),H[y]=0,H[g]=0,H[f]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(B/E),u.push(1-W/T),N+=1}}for(let W=0;W<T;W++)for(let V=0;V<E;V++){let B=p+V+F*W,X=p+V+F*(W+1),oe=p+(V+1)+F*(W+1),de=p+(V+1)+F*W;l.push(B,X,de),l.push(X,oe,de),z+=6}a.addGroup(d,z,b),d+=z,p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=yo(n[t]);for(let s in i)e[s]=i[s]}return e}function vg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ld(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var t0={clone:yo,merge:Wn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hl=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},br=new I,Qp=new fe,e1=new fe,Ot=class extends hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,e1),t.subVectors(e1,Qp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ia=-90,sa=1,Yc=class extends yi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ia,sa,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ia,sa,e,t);r.layers=this.layers,this.add(r);let o=new Ot(ia,sa,e,t);o.layers=this.layers,this.add(o);let a=new Ot(ia,sa,e,t);a.layers=this.layers,this.add(a);let l=new Ot(ia,sa,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ia,sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ul=class extends Hn{constructor(e=[],t=xo,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zc=class extends wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ul(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:js});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===Mn&&(t.minFilter=dn),new Yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},_n=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ts=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kt,this.environmentIntensity=1,this.environmentRotation=new kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new I,Ar=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),i=Et(i,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Er=class extends Hn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=li,h=li,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new Ge,t1=new Ge,Rc=[],n1=new pn,wg=new Ge,Ja=new Oe,$a=new Fi,ao=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),n1.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(n1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),$a.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union($a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),e.ray.intersectsSphere($a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),t1.multiplyMatrices(i,ra),Ja.matrixWorld=t1,Ja.raycast(e,Rc);for(let o=0,a=Rc.length;o<a;o++){let l=Rc[o];l.instanceId=r,l.object=this,t.push(l)}Rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,Eh,is));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Df=new I,bg=new I,Sg=new lt,ni=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Df.subVectors(i,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Df),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(Df).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},no=new Fi,Tg=new fe(.5,.5),Pc=new I,qs=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],m=r[8],y=r[9],g=r[10],f=r[11],_=r[12],x=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,f-m,M-_).normalize(),s[1].setComponents(c+o,d+h,f+m,M+_).normalize(),s[2].setComponents(c+a,d+u,f+y,M+x).normalize(),s[3].setComponents(c-a,d-u,f-y,M-x).normalize(),i)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,d-p,f-g,M-v).normalize();else if(s[4].setComponents(c-l,d-p,f-g,M-v).normalize(),t===Qi)s[5].setComponents(c+l,d+p,f+g,M+v).normalize();else if(t===ol)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),no.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),no.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(no)}intersectsSprite(e){no.center.set(0,0,0);let t=Tg.distanceTo(e.center);return no.radius=.7071067811865476+t,no.applyMatrix4(e.matrixWorld),this.intersectsSphere(no)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jc=class extends Tr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},i1=new Ge,Vf=new Sr,Ic=new Fi,Dc=new I,Ys=class extends yi{constructor(e=new at,t=new jc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;i1.copy(s).invert(),Vf.copy(e.ray).applyMatrix4(i1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=p,y=d;m<y;m++){let g=c.getX(m);Dc.fromBufferAttribute(u,g),s1(Dc,g,l,s,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=p,y=d;m<y;m++)Dc.fromBufferAttribute(u,m),s1(Dc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function s1(n,e,t,i,s,r,o){let a=Vf.distanceSqToPoint(n);if(a<t){let l=new I;Vf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jt=class extends Hn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class extends Hn{constructor(e,t,i=zi,s,r,o,a=li,l=li,c,h=ha,u=1){if(h!==ha&&h!==Ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fl=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var dl=class n extends at{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lo=class n extends at{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],m=0,y=[],g=i/2,f=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(d,2));function _(){let v=new I,M=new I,S=0,E=(t-e)/i;for(let T=0;T<=r;T++){let b=[],w=T/r,A=w*(t-e)+e;for(let C=0;C<=s;C++){let P=C/s,k=P*l+a,F=Math.sin(k),L=Math.cos(k);M.x=A*F,M.y=-w*i+g,M.z=A*L,u.push(M.x,M.y,M.z),v.set(F,E,L).normalize(),p.push(v.x,v.y,v.z),d.push(P,1-w),b.push(m++)}y.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let w=y[b][T],A=y[b+1][T],C=y[b+1][T+1],P=y[b][T+1];(e>0||b!==0)&&(h.push(w,A,P),S+=3),(t>0||b!==r-1)&&(h.push(A,C,P),S+=3)}c.addGroup(f,S,0),f+=S}function x(v){let M=m,S=new fe,E=new I,T=0,b=v===!0?e:t,w=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*w,0),p.push(0,w,0),d.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let k=C/s*l+a,F=Math.cos(k),L=Math.sin(k);E.x=b*L,E.y=g*w,E.z=b*F,u.push(E.x,E.y,E.z),p.push(0,w,0),S.x=F*.5+.5,S.y=L*.5*w+.5,d.push(S.x,S.y),m++}for(let C=0;C<s;C++){let P=M+C,k=A+C;v===!0?h.push(k,k+1,P):h.push(k+1,k,P),T+=3}c.addGroup(f,T,v===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Kc=class n extends at{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new I,v=new I,M=new I;for(let S=0;S<t.length;S+=3)d(t[S+0],x),d(t[S+1],v),d(t[S+2],M),l(x,v,M,_)}function l(_,x,v,M){let S=M+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let b=_.clone().lerp(v,T/S),w=x.clone().lerp(v,T/S),A=S-T;for(let C=0;C<=A;C++)C===0&&T===S?E[T][C]=b:E[T][C]=b.clone().lerp(w,C/A)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){let w=Math.floor(b/2);b%2===0?(p(E[T][w+1]),p(E[T+1][w]),p(E[T][w])):(p(E[T][w+1]),p(E[T+1][w+1]),p(E[T+1][w]))}}function c(_){let x=new I;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(_),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let _=new I;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let v=g(_)/2/Math.PI+.5,M=f(_)/Math.PI+.5;o.push(v,1-M)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],v=o[_+2],M=o[_+4],S=Math.max(x,v,M),E=Math.min(x,v,M);S>.9&&E<.1&&(x<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,x){let v=_*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function m(){let _=new I,x=new I,v=new I,M=new I,S=new fe,E=new fe,T=new fe;for(let b=0,w=0;b<r.length;b+=9,w+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),M.copy(_).add(x).add(v).divideScalar(3);let A=g(M);y(S,w+0,_,A),y(E,w+2,x,A),y(T,w+4,v,A)}}function y(_,x,v,M){M<0&&_.x===1&&(o[x]=_.x-1),v.x===0&&v.z===0&&(o[x]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],o=[],a=new I,l=new Ge;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ya=class extends _i{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends ya{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Lc=new I,Lf=new cd,kf=new cd,Uf=new cd,Mi=class extends _i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lc.subVectors(s[0],s[1]).add(s[0]),c=Lc);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Lf.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,y,g),kf.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,y,g),Uf.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),kf.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Uf.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Lf.calc(l),kf.calc(l),Uf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function r1(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Ag(n,e){let t=1-n;return t*t*e}function Eg(n,e){return 2*(1-n)*n*e}function Cg(n,e){return n*n*e}function nl(n,e,t,i){return Ag(n,e)+Eg(n,t)+Cg(n,i)}function Rg(n,e){let t=1-n;return t*t*t*e}function Pg(n,e){let t=1-n;return 3*t*t*n*e}function Ig(n,e){return 3*(1-n)*n*n*e}function Dg(n,e){return n*n*n*e}function il(n,e,t,i,s){return Rg(n,e)+Pg(n,t)+Ig(n,i)+Dg(n,s)}var pl=class extends _i{constructor(e=new fe,t=new fe,i=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(il(e,s.x,r.x,o.x,a.x),il(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends _i{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(il(e,s.x,r.x,o.x,a.x),il(e,s.y,r.y,o.y,a.y),il(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends _i{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends _i{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends _i{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(nl(e,s.x,r.x,o.x),nl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends _i{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(nl(e,s.x,r.x,o.x),nl(e,s.y,r.y,o.y),nl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(r1(a,l.x,c.x,h.x,u.x),r1(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},eh=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Mi,CubicBezierCurve:pl,CubicBezierCurve3:$c,EllipseCurve:ya,LineCurve:ml,LineCurve3:Qc,QuadraticBezierCurve:gl,QuadraticBezierCurve3:xl,SplineCurve:vl}),th=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new eh[s.type]().fromJSON(s))}return this}},yl=class extends th{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ml(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new gl(this.currentPoint.clone(),new fe(e,t),new fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new pl(this.currentPoint.clone(),new fe(e,t),new fe(i,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new vl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new ya(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vs=class extends yl{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yl().fromJSON(s))}return this}};function Lg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=n0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=zg(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=t;p<s;p+=t){let d=n[p],m=n[p+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _l(r,o,t,a,l,c,0),o}function n0(n,e,t,i,s){let r;if(s===jg(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=o1(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=o1(o/i|0,n[o],n[o+1],r);return r&&_a(r,r.next)&&(wl(r),r=r.next),r}function co(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_a(t,t.next)||Kt(t.prev,t,t.next)===0)){if(wl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _l(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Hg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ug(n,i,s,r):kg(n)){e.push(l.i,n.i,c.i),wl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ng(co(n),e),_l(n,e,t,i,s,r,2)):o===2&&Fg(n,e,t,i,s,r):_l(co(n),e,t,i,s,r,1);break}}}function kg(n){let e=n.prev,t=n,i=n.next;if(Kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=d&&Qa(s,a,r,l,o,c,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ug(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,d=Math.min(a,l,c),m=Math.min(h,u,p),y=Math.max(a,l,c),g=Math.max(h,u,p),f=Gf(d,m,e,t,i),_=Gf(y,g,e,t,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=f&&v&&v.z<=_;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Qa(a,h,l,u,c,p,x.x,x.y)&&Kt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qa(a,h,l,u,c,p,v.x,v.y)&&Kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Qa(a,h,l,u,c,p,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&Qa(a,h,l,u,c,p,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ng(n,e){let t=n;do{let i=t.prev,s=t.next.next;!_a(i,s)&&s0(i,t,t.next,s)&&Ml(i,s)&&Ml(s,i)&&(e.push(i.i,t.i,s.i),wl(t),wl(t.next),t=n=s),t=t.next}while(t!==n);return co(t)}function Fg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qg(o,a)){let l=r0(o,a);o=co(o,o.next),l=co(l,l.next),_l(o,e,t,i,s,r,0),_l(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function zg(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=n0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Xg(c))}s.sort(Bg);for(let r=0;r<s.length;r++)t=Og(s[r],t);return t}function Bg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Og(n,e){let t=Vg(n,e);if(!t)return e;let i=r0(t,n);return co(i,i.next),co(t,t.next)}function Vg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(_a(n,t))return t;do{if(_a(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&i0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ml(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Gg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Gg(n,e){return Kt(n.prev,n,e.prev)<0&&Kt(e.next,n,n.next)<0}function Hg(n,e,t,i){let s=n;do s.z===0&&(s.z=Gf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Gf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function i0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Qa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&i0(n,e,t,i,s,r,o,a)}function qg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yg(n,e)&&(Ml(n,e)&&Ml(e,n)&&Zg(n,e)&&(Kt(n.prev,n,e.prev)||Kt(n,e.prev,e))||_a(n,e)&&Kt(n.prev,n,n.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _a(n,e){return n.x===e.x&&n.y===e.y}function s0(n,e,t,i){let s=Uc(Kt(n,e,t)),r=Uc(Kt(n,e,i)),o=Uc(Kt(t,i,n)),a=Uc(Kt(t,i,e));return!!(s!==r&&o!==a||s===0&&kc(n,t,e)||r===0&&kc(n,i,e)||o===0&&kc(t,n,i)||a===0&&kc(t,e,i))}function kc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Uc(n){return n>0?1:n<0?-1:0}function Yg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&s0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ml(n,e){return Kt(n.prev,n,n.next)<0?Kt(n,e,n.next)>=0&&Kt(n,n.prev,e)>=0:Kt(n,e,n.prev)<0||Kt(n,n.next,e)<0}function Zg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function r0(n,e){let t=Hf(n.i,n.x,n.y),i=Hf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function o1(n,e,t,i){let s=Hf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Wf=class{static triangulate(e,t,i=2){return Lg(e,t,i)}},Ni=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];a1(e),l1(i,e);let o=e.length;t.forEach(a1);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,l1(i,t[l]);let a=Wf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function a1(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function l1(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends at{constructor(e=new vs([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Kg,x,v=!1,M,S,E,T;f&&(x=f.getSpacedPoints(h),v=!0,p=!1,M=f.computeFrenetFrames(h,!1),S=new I,E=new I,T=new I),p||(g=0,d=0,m=0,y=0);let b=a.extractPoints(c),w=b.shape,A=b.holes;if(!Ni.isClockWise(w)){w=w.reverse();for(let $=0,ee=A.length;$<ee;$++){let ie=A[$];Ni.isClockWise(ie)&&(A[$]=ie.reverse())}}function P($){let ie=10000000000000001e-36,ne=$[0];for(let me=1;me<=$.length;me++){let pe=me%$.length,_e=$[pe],Ye=_e.x-ne.x,je=_e.y-ne.y,U=Ye*Ye+je*je,R=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ne.x),Math.abs(ne.y)),Z=ie*R*R;if(U<=Z){$.splice(pe,1),me--;continue}ne=_e}}P(w),A.forEach(P);let k=A.length,F=w;for(let $=0;$<k;$++){let ee=A[$];w=w.concat(ee)}function L($,ee,ie){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(ee,ie)}let N=w.length;function z($,ee,ie){let ne,me,pe,_e=$.x-ee.x,Ye=$.y-ee.y,je=ie.x-$.x,U=ie.y-$.y,R=_e*_e+Ye*Ye,Z=_e*U-Ye*je;if(Math.abs(Z)>Number.EPSILON){let ae=Math.sqrt(R),ve=Math.sqrt(je*je+U*U),ue=ee.x-Ye/ae,He=ee.y+_e/ae,Ae=ie.x-U/ve,Ve=ie.y+je/ve,We=((Ae-ue)*U-(Ve-He)*je)/(_e*U-Ye*je);ne=ue+_e*We-$.x,me=He+Ye*We-$.y;let Se=ne*ne+me*me;if(Se<=2)return new fe(ne,me);pe=Math.sqrt(Se/2)}else{let ae=!1;_e>Number.EPSILON?je>Number.EPSILON&&(ae=!0):_e<-Number.EPSILON?je<-Number.EPSILON&&(ae=!0):Math.sign(Ye)===Math.sign(U)&&(ae=!0),ae?(ne=-Ye,me=_e,pe=Math.sqrt(R)):(ne=_e,me=Ye,pe=Math.sqrt(R/2))}return new fe(ne/pe,me/pe)}let H=[];for(let $=0,ee=F.length,ie=ee-1,ne=$+1;$<ee;$++,ie++,ne++)ie===ee&&(ie=0),ne===ee&&(ne=0),H[$]=z(F[$],F[ie],F[ne]);let W=[],V,B=H.concat();for(let $=0,ee=k;$<ee;$++){let ie=A[$];V=[];for(let ne=0,me=ie.length,pe=me-1,_e=ne+1;ne<me;ne++,pe++,_e++)pe===me&&(pe=0),_e===me&&(_e=0),V[ne]=z(ie[ne],ie[pe],ie[_e]);W.push(V),B=B.concat(V)}let X;if(g===0)X=Ni.triangulateShape(F,A);else{let $=[],ee=[];for(let ie=0;ie<g;ie++){let ne=ie/g,me=d*Math.cos(ne*Math.PI/2),pe=m*Math.sin(ne*Math.PI/2)+y;for(let _e=0,Ye=F.length;_e<Ye;_e++){let je=L(F[_e],H[_e],pe);Me(je.x,je.y,-me),ne===0&&$.push(je)}for(let _e=0,Ye=k;_e<Ye;_e++){let je=A[_e];V=W[_e];let U=[];for(let R=0,Z=je.length;R<Z;R++){let ae=L(je[R],V[R],pe);Me(ae.x,ae.y,-me),ne===0&&U.push(ae)}ne===0&&ee.push(U)}}X=Ni.triangulateShape($,ee)}let oe=X.length,de=m+y;for(let $=0;$<N;$++){let ee=p?L(w[$],B[$],de):w[$];v?(E.copy(M.normals[0]).multiplyScalar(ee.x),S.copy(M.binormals[0]).multiplyScalar(ee.y),T.copy(x[0]).add(E).add(S),Me(T.x,T.y,T.z)):Me(ee.x,ee.y,0)}for(let $=1;$<=h;$++)for(let ee=0;ee<N;ee++){let ie=p?L(w[ee],B[ee],de):w[ee];v?(E.copy(M.normals[$]).multiplyScalar(ie.x),S.copy(M.binormals[$]).multiplyScalar(ie.y),T.copy(x[$]).add(E).add(S),Me(T.x,T.y,T.z)):Me(ie.x,ie.y,u/h*$)}for(let $=g-1;$>=0;$--){let ee=$/g,ie=d*Math.cos(ee*Math.PI/2),ne=m*Math.sin(ee*Math.PI/2)+y;for(let me=0,pe=F.length;me<pe;me++){let _e=L(F[me],H[me],ne);Me(_e.x,_e.y,u+ie)}for(let me=0,pe=A.length;me<pe;me++){let _e=A[me];V=W[me];for(let Ye=0,je=_e.length;Ye<je;Ye++){let U=L(_e[Ye],V[Ye],ne);v?Me(U.x,U.y+x[h-1].y,x[h-1].x+ie):Me(U.x,U.y,u+ie)}}}j(),te();function j(){let $=s.length/3;if(p){let ee=0,ie=N*ee;for(let ne=0;ne<oe;ne++){let me=X[ne];we(me[2]+ie,me[1]+ie,me[0]+ie)}ee=h+g*2,ie=N*ee;for(let ne=0;ne<oe;ne++){let me=X[ne];we(me[0]+ie,me[1]+ie,me[2]+ie)}}else{for(let ee=0;ee<oe;ee++){let ie=X[ee];we(ie[2],ie[1],ie[0])}for(let ee=0;ee<oe;ee++){let ie=X[ee];we(ie[0]+N*h,ie[1]+N*h,ie[2]+N*h)}}i.addGroup($,s.length/3-$,0)}function te(){let $=s.length/3,ee=0;Q(F,ee),ee+=F.length;for(let ie=0,ne=A.length;ie<ne;ie++){let me=A[ie];Q(me,ee),ee+=me.length}i.addGroup($,s.length/3-$,1)}function Q($,ee){let ie=$.length;for(;--ie>=0;){let ne=ie,me=ie-1;me<0&&(me=$.length-1);for(let pe=0,_e=h+g*2;pe<_e;pe++){let Ye=N*pe,je=N*(pe+1),U=ee+ne+Ye,R=ee+me+Ye,Z=ee+me+je,ae=ee+ne+je;ze(U,R,Z,ae)}}}function Me($,ee,ie){l.push($),l.push(ee),l.push(ie)}function we($,ee,ie){Ue($),Ue(ee),Ue(ie);let ne=s.length/3,me=_.generateTopUV(i,s,ne-3,ne-2,ne-1);O(me[0]),O(me[1]),O(me[2])}function ze($,ee,ie,ne){Ue($),Ue(ee),Ue(ne),Ue(ee),Ue(ie),Ue(ne);let me=s.length/3,pe=_.generateSideWallUV(i,s,me-6,me-3,me-2,me-1);O(pe[0]),O(pe[1]),O(pe[3]),O(pe[1]),O(pe[2]),O(pe[3])}function Ue($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function O($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Jg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eh[s.type]().fromJSON(s)),new n(i,e.options)}},Kg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],p=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(p,1-m),new fe(y,1-f)]:[new fe(a,1-l),new fe(h,1-u),new fe(d,1-m),new fe(g,1-f)]}};function Jg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var uo=class n extends Kc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fo=class n extends at{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=it(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,p=new fe,d=new I,m=new I,y=new I,g=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-g,d.z=f*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-g,d.z=f*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let _=0;_<=t;_++){let x=i+_*h*s,v=Math.sin(x),M=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*M,o.push(u.x,u.y,u.z),p.x=_/t,p.y=S/(e.length-1),a.push(p.x,p.y);let E=l[3*S+0]*v,T=l[3*S+1],b=l[3*S+0]*M;c.push(E,T,b)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let v=x+_*e.length,M=v,S=v+e.length,E=v+e.length+1,T=v+1;r.push(M,S,T),r.push(E,T,S)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Rt=class n extends at{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,d=[],m=[],y=[],g=[];for(let f=0;f<h;f++){let _=f*p-o;for(let x=0;x<c;x++){let v=x*u-r;m.push(v,-_,0),y.push(0,0,1),g.push(x/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let x=_+c*f,v=_+c*(f+1),M=_+1+c*(f+1),S=_+1+c*f;d.push(x,v,S),d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var bl=class n extends at{constructor(e=new vs([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function c(h){let u=s.length/3,p=h.extractPoints(t),d=p.shape,m=p.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,f=m.length;g<f;g++){let _=m[g];Ni.isClockWise(_)===!0&&(m[g]=_.reverse())}let y=Ni.triangulateShape(d,m);for(let g=0,f=m.length;g<f;g++){let _=m[g];d=d.concat(_)}for(let g=0,f=d.length;g<f;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,f=y.length;g<f;g++){let _=y[g],x=_[0]+u,v=_[1]+u,M=_[2]+u;i.push(x,v,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $g(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function $g(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Zs=class n extends at{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,p=new I,d=[],m=[],y=[],g=[];for(let f=0;f<=i;f++){let _=[],x=f/i,v=0;f===0&&o===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),g.push(S+v,1-x),_.push(c++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let x=h[f][_+1],v=h[f][_],M=h[f+1][_],S=h[f+1][_+1];(f!==0||o>0)&&d.push(x,v,S),(f!==i-1||l<Math.PI)&&d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var po=class n extends at{constructor(e=new xl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new fe,h=new I,u=[],p=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(d,2));function y(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),_(),f()}function g(x){h=e.getPointAt(x/t,h);let v=o.normals[x],M=o.binormals[x];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,T=Math.sin(E),b=-Math.cos(E);l.x=b*v.x+T*M.x,l.y=b*v.y+T*M.y,l.z=b*v.z+T*M.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=t;x++)for(let v=1;v<=s;v++){let M=(s+1)*(x-1)+(v-1),S=(s+1)*x+(v-1),E=(s+1)*x+v,T=(s+1)*(x-1)+v;m.push(M,S,T),m.push(S,E,T)}}function _(){for(let x=0;x<=t;x++)for(let v=0;v<=s;v++)c.x=x/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new eh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ma=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nh=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ih=class extends mo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zf:r=e,a=2*t-i;break;case Bf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zf:o=e,l=2*i-t;break;case Bf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,f=-p*g+2*p*y-p*m,_=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*m+1,x=(-1-d)*g+(1.5+d)*y+.5*m,v=d*g-d*y;for(let M=0;M!==a;++M)r[M]=f*o[h+M]+_*o[c+M]+x*o[l+M]+v*o[u+M];return r}},sh=class extends mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},rh=class extends mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nc(t,this.TimeBufferType),this.values=Nc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nc(e.times,Array),values:Nc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sl:t=this.InterpolantFactoryMethodDiscrete;break;case Hc:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sl;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,p=u-i,d=u+i;for(let m=0;m!==i;++m){let y=t[u+m];if(y!==t[p+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Hc;var Rr=class extends wi{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=sl;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};oh.prototype.ValueTypeName="color";var ah=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};ah.prototype.ValueTypeName="number";var lh=class extends mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sl=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends wi{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=sl;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends wi{constructor(e,t,i,s){super(e,t,i,s)}};ch.prototype.ValueTypeName="vector";var Bc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},hh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},o0=new hh,wa=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=new WeakMap,uh=class extends wa{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=oa.get(o);u===void 0&&(u=[],oa.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=fa("img");function l(){h(),t&&t(this);let u=oa.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}oa.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Bc.remove(`image:${e}`);let p=oa.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onError&&m.onError(u)}oa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var go=class extends wa{constructor(e){super(e)}load(e,t,i,s){let r=new Hn,o=new uh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var ys=class extends hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var fh=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hd="\\[\\]\\.:\\/",ex=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",tx="[^"+hd.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",ud),ix=/(WCOD+)?/.source.replace("WCOD",tx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),ox=new RegExp("^"+nx+ix+sx+rx+"$"),ax=["material","materials","bones","map"],Xf=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(e){let t=ox.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Xf;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k8=new Float32Array(1);var c1=new Ge,Dn=class{constructor(e,t,i=0,s=1/0){this.ray=new Sr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return c1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c1),this}intersectObject(e,t=!0,i=[]){return qf(e,this,i,t),i.sort(h1),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)qf(e[s],this,i,t);return i.sort(h1),i}};function h1(n,e){return n.distance-e.distance}function qf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)qf(r[o],e,t,!0)}}var ba=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var u1=new fe,Tl=class{constructor(e=new fe(1/0,1/0),t=new fe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=u1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,u1).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},f1=new I,Fc=new I,aa=new I,la=new I,Nf=new I,lx=new I,cx=new I,Al=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){f1.subVectors(e,this.start),Fc.subVectors(this.end,this.start);let i=Fc.dot(Fc),r=Fc.dot(f1)/i;return t&&(r=it(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=lx,i=cx){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;aa.subVectors(c,a),la.subVectors(h,l),Nf.subVectors(a,l);let u=aa.dot(aa),p=la.dot(la),d=la.dot(Nf);if(u<=s&&p<=s)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(u<=s)r=0,o=d/p,o=it(o,0,1);else{let m=aa.dot(Nf);if(p<=s)o=0,r=it(-m/u,0,1);else{let y=aa.dot(la),g=u*p-y*y;g!==0?r=it((y*d-m*p)/g,0,1):r=0,o=(y*r+d)/p,o<0?(o=0,r=it(-m/u,0,1)):o>1&&(o=1,r=it((y-m)/u,0,1))}}return t.copy(a).add(aa.multiplyScalar(r)),i.copy(l).add(la.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var El=class extends xs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function fd(n,e,t,i){let s=hx(i);switch(t){case id:return n*e;case Eh:return n*e/s.components*s.byteLength;case Ch:return n*e/s.components*s.byteLength;case Ra:return n*e*2/s.components*s.byteLength;case Rh:return n*e*2/s.components*s.byteLength;case sd:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case Ph:return n*e*4/s.components*s.byteLength;case Dl:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:case kh:return Math.max(n,16)*Math.max(e,8)/4;case Ih:case Lh:return Math.max(n,8)*Math.max(e,8)/2;case Uh:case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $h:case Qh:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case iu:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(n){switch(n){case Ms:case Qf:return{byteLength:1,components:1};case Ta:case ed:case Aa:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case zi:case Sh:case is:return{byteLength:4,components:1};case td:case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function P0(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function mx(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<u.length;d++){let m=u[p],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++p,u[p]=y)}u.length=p+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ex=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,Ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,av=`uniform bool receiveShadow;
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
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dv=`PhysicalMaterial material;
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
#endif`,pv=`struct PhysicalMaterial {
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
}`,mv=`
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e4=`float getShadowMask() {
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
}`,t4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n4=`#ifdef USE_SKINNING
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
#endif`,i4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s4=`#ifdef USE_SKINNING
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
#endif`,r4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c4=`#ifdef USE_TRANSMISSION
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
#endif`,h4=`#ifdef USE_TRANSMISSION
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
#endif`,u4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g4=`uniform sampler2D t2D;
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
}`,x4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M4=`#include <common>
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
}`,w4=`#if DEPTH_PACKING == 3200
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
}`,b4=`#define DISTANCE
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
}`,S4=`#define DISTANCE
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
}`,T4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E4=`uniform float scale;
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
}`,C4=`uniform vec3 diffuse;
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
}`,R4=`#include <common>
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
}`,P4=`uniform vec3 diffuse;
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
}`,I4=`#define LAMBERT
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
}`,D4=`#define LAMBERT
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
}`,L4=`#define MATCAP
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
}`,k4=`#define MATCAP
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
}`,U4=`#define NORMAL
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
}`,N4=`#define NORMAL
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
}`,F4=`#define PHONG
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
}`,z4=`#define PHONG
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
}`,B4=`#define STANDARD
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
}`,O4=`#define STANDARD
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
}`,V4=`#define TOON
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
}`,G4=`#define TOON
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
}`,H4=`uniform float size;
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
}`,W4=`uniform vec3 diffuse;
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
}`,X4=`#include <common>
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
}`,q4=`uniform vec3 color;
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
}`,Y4=`uniform float rotation;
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
}`,Z4=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:gx,alphahash_pars_fragment:xx,alphamap_fragment:vx,alphamap_pars_fragment:yx,alphatest_fragment:_x,alphatest_pars_fragment:Mx,aomap_fragment:wx,aomap_pars_fragment:bx,batching_pars_vertex:Sx,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Ex,bsdfs:Cx,iridescence_fragment:Rx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:kx,color_fragment:Ux,color_pars_fragment:Nx,color_pars_vertex:Fx,color_vertex:zx,common:Bx,cube_uv_reflection_fragment:Ox,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Hx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Kx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:lv,envmap_vertex:$x,fog_vertex:Qx,fog_pars_vertex:ev,fog_fragment:tv,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:ov,lights_pars_begin:av,lights_toon_fragment:cv,lights_toon_pars_fragment:hv,lights_phong_fragment:uv,lights_phong_pars_fragment:fv,lights_physical_fragment:dv,lights_physical_pars_fragment:pv,lights_fragment_begin:mv,lights_fragment_maps:gv,lights_fragment_end:xv,logdepthbuf_fragment:vv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:_v,logdepthbuf_vertex:Mv,map_fragment:wv,map_pars_fragment:bv,map_particle_fragment:Sv,map_particle_pars_fragment:Tv,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Ev,morphinstance_vertex:Cv,morphcolor_vertex:Rv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Iv,morphtarget_vertex:Dv,normal_fragment_begin:Lv,normal_fragment_maps:kv,normal_pars_fragment:Uv,normal_pars_vertex:Nv,normal_vertex:Fv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Bv,clearcoat_normal_fragment_maps:Ov,clearcoat_pars_fragment:Vv,iridescence_pars_fragment:Gv,opaque_fragment:Hv,packing:Wv,premultiplied_alpha_fragment:Xv,project_vertex:qv,dithering_fragment:Yv,dithering_pars_fragment:Zv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:$v,shadowmap_vertex:Qv,shadowmask_pars_fragment:e4,skinbase_vertex:t4,skinning_pars_vertex:n4,skinning_vertex:i4,skinnormal_vertex:s4,specularmap_fragment:r4,specularmap_pars_fragment:o4,tonemapping_fragment:a4,tonemapping_pars_fragment:l4,transmission_fragment:c4,transmission_pars_fragment:h4,uv_pars_fragment:u4,uv_pars_vertex:f4,uv_vertex:d4,worldpos_vertex:p4,background_vert:m4,background_frag:g4,backgroundCube_vert:x4,backgroundCube_frag:v4,cube_vert:y4,cube_frag:_4,depth_vert:M4,depth_frag:w4,distanceRGBA_vert:b4,distanceRGBA_frag:S4,equirect_vert:T4,equirect_frag:A4,linedashed_vert:E4,linedashed_frag:C4,meshbasic_vert:R4,meshbasic_frag:P4,meshlambert_vert:I4,meshlambert_frag:D4,meshmatcap_vert:L4,meshmatcap_frag:k4,meshnormal_vert:U4,meshnormal_frag:N4,meshphong_vert:F4,meshphong_frag:z4,meshphysical_vert:B4,meshphysical_frag:O4,meshtoon_vert:V4,meshtoon_frag:G4,points_vert:H4,points_frag:W4,shadow_vert:X4,shadow_frag:q4,sprite_vert:Y4,sprite_frag:Z4},De={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},ws={basic:{uniforms:Wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ot(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Wn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Wn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Wn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ot(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Wn([De.points,De.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Wn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Wn([De.common,De.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Wn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Wn([De.sprite,De.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Wn([De.common,De.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Wn([De.lights,De.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};ws.physical={uniforms:Wn([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var ru={r:0,b:0,g:0},_o=new kt,j4=new Ge;function K4(n,e,t,i,s,r,o){let a=new ot(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,M=m(x);M===null?f(a,l):M&&M.isColor&&(f(M,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===Pl)?(h===void 0&&(h=new Oe(new ii(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:yo(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_o.copy(v.backgroundRotation),_o.x*=-1,_o.y*=-1,_o.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j4.makeRotationFromEuler(_o)),h.material.toneMapped=xt.getTransfer(M.colorSpace)!==Ct,(u!==M||p!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Oe(new Rt(2,2),new Ne({name:"BackgroundMaterial",uniforms:yo(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xt.getTransfer(M.colorSpace)!==Ct,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,v){x.getRGB(ru,ld(n)),i.buffers.color.setClear(ru.r,ru.g,ru.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:y,addToRenderList:g,dispose:_}}function J4(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(w,A,C,P,k){let F=!1,L=u(P,C,A);r!==L&&(r=L,c(r.object)),F=d(w,P,C,k),F&&m(w,P,C,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(w,A,C,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,A,C){let P=C.wireframe===!0,k=i[w.id];k===void 0&&(k={},i[w.id]=k);let F=k[A.id];F===void 0&&(F={},k[A.id]=F);let L=F[P];return L===void 0&&(L=p(l()),F[P]=L),L}function p(w){let A=[],C=[],P=[];for(let k=0;k<t;k++)A[k]=0,C[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:P,object:w,attributes:{},index:null}}function d(w,A,C,P){let k=r.attributes,F=A.attributes,L=0,N=C.getAttributes();for(let z in N)if(N[z].location>=0){let W=k[z],V=F[z];if(V===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),W===void 0||W.attribute!==V||V&&W.data!==V.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function m(w,A,C,P){let k={},F=A.attributes,L=0,N=C.getAttributes();for(let z in N)if(N[z].location>=0){let W=F[z];W===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(W=w.instanceColor));let V={};V.attribute=W,W&&W.data&&(V.data=W.data),k[z]=V,L++}r.attributes=k,r.attributesNum=L,r.index=P}function y(){let w=r.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function g(w){f(w,0)}function f(w,A){let C=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;C[w]=1,P[w]===0&&(n.enableVertexAttribArray(w),P[w]=1),k[w]!==A&&(n.vertexAttribDivisor(w,A),k[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let C=0,P=A.length;C<P;C++)A[C]!==w[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function x(w,A,C,P,k,F,L){L===!0?n.vertexAttribIPointer(w,A,C,k,F):n.vertexAttribPointer(w,A,C,P,k,F)}function v(w,A,C,P){y();let k=P.attributes,F=C.getAttributes(),L=A.defaultAttributeValues;for(let N in F){let z=F[N];if(z.location>=0){let H=k[N];if(H===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){let W=H.normalized,V=H.itemSize,B=e.get(H);if(B===void 0)continue;let X=B.buffer,oe=B.type,de=B.bytesPerElement,j=oe===n.INT||oe===n.UNSIGNED_INT||H.gpuType===Sh;if(H.isInterleavedBufferAttribute){let te=H.data,Q=te.stride,Me=H.offset;if(te.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)f(z.location+we,te.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let we=0;we<z.locationSize;we++)g(z.location+we);n.bindBuffer(n.ARRAY_BUFFER,X);for(let we=0;we<z.locationSize;we++)x(z.location+we,V/z.locationSize,oe,W,Q*de,(Me+V/z.locationSize*we)*de,j)}else{if(H.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)f(z.location+te,H.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let te=0;te<z.locationSize;te++)g(z.location+te);n.bindBuffer(n.ARRAY_BUFFER,X);for(let te=0;te<z.locationSize;te++)x(z.location+te,V/z.locationSize,oe,W,V*de,V/z.locationSize*te*de,j)}}else if(L!==void 0){let W=L[N];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(z.location,W);break;case 3:n.vertexAttrib3fv(z.location,W);break;case 4:n.vertexAttrib4fv(z.location,W);break;default:n.vertexAttrib1fv(z.location,W)}}}}_()}function M(){T();for(let w in i){let A=i[w];for(let C in A){let P=A[C];for(let k in P)h(P[k].object),delete P[k];delete A[C]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let C in A){let P=A[C];for(let k in P)h(P[k].object),delete P[k];delete A[C]}delete i[w.id]}function E(w){for(let A in i){let C=i[A];if(C[w.id]===void 0)continue;let P=C[w.id];for(let k in P)h(P[k].object),delete P[k];delete C[w.id]}}function T(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function $4(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*p[y];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q4(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Bi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===Aa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ms&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==is&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function ey(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,x=_*4,v=f.clippingState||null;l.value=v,v=h(m,p,x,d);for(let M=0;M!==x;++M)v[M]=t[M];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let f=d+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,v=d;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function ty(n){let e=new WeakMap;function t(o,a){return a===Mh?o.mapping=xo:a===wh&&(o.mapping=vo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mh||a===wh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ia=4,a0=[.125,.215,.35,.446,.526,.582],bo=20,dd=new ys,l0=new ot,pd=null,md=0,gd=0,xd=!1,wo=(1+Math.sqrt(5))/2,Pa=1/wo,c0=[new I(-wo,Pa,0),new I(wo,Pa,0),new I(-Pa,0,wo),new I(Pa,0,wo),new I(0,wo,-Pa),new I(0,wo,Pa),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ny=new I,lu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ny}=r;pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pd,md,gd),this._renderer.xr.enabled=xd,e.scissorTest=!1,ou(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pd=this._renderer.getRenderTarget(),md=this._renderer.getActiveCubeFace(),gd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Aa,format:Bi,colorSpace:Xs,depthBuffer:!1},s=h0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iy(r)),this._blurMaterial=sy(r,e,t)}return s}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,dd)}_sceneToCubeUV(e,t,i,s,r){let l=new Ot(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(l0),u.toneMapping=Ks,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new es({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),g=new Oe(new ii,y),f=!1,_=e.background;_?_.isColor&&(y.color.copy(_),e.background=null,f=!0):(y.color.copy(l0),f=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let M=this._cubeSize;ou(s,v*M,x>2?M:0,M,M),u.setRenderTarget(s),f&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===xo||e.mapping===vo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ou(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,dd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=c0[(s-r-1)%c0.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Oe(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bo-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):bo;g>bo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bo}`);let f=[],_=0;for(let E=0;E<bo;++E){let T=E/y,b=Math.exp(-T*T/2);f.push(b),E===0?_+=b:E<g&&(_+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/_;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=m,p.mipInt.value=x-i;let v=this._sizeLods[s],M=3*v*(s>x-Ia?s-x+Ia:0),S=4*(this._cubeSize-v);ou(t,M,S,3*v,2*v),l.setRenderTarget(t),l.render(u,dd)}};function iy(n){let e=[],t=[],i=[],s=n,r=n-Ia+1+a0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ia?l=a0[o-n+Ia-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,y=3,g=2,f=1,_=new Float32Array(y*m*d),x=new Float32Array(g*m*d),v=new Float32Array(f*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,T=S>2?0:-1,b=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];_.set(b,y*m*S),x.set(p,g*m*S);let w=[S,S,S,S,S,S];v.set(w,f*m*S)}let M=new at;M.setAttribute("position",new rt(_,y)),M.setAttribute("uv",new rt(x,g)),M.setAttribute("faceIndex",new rt(v,f)),e.push(M),s>Ia&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function h0(n,e,t){let i=new wt(n,e,t);return i.texture.mapping=Pl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ou(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sy(n,e,t){let i=new Float32Array(bo),s=new I(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:bo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:js,depthTest:!1,depthWrite:!1})}function u0(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ed(),fragmentShader:`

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
		`,blending:js,depthTest:!1,depthWrite:!1})}function f0(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:js,depthTest:!1,depthWrite:!1})}function Ed(){return`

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
	`}function ry(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Mh||l===wh,h=l===xo||l===vo;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new lu(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new lu(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function oy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&da("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ay(n,e,t,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)e.update(p[d],n.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,m=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let x=0,v=_.length;x<v;x+=3){let M=_[x+0],S=_[x+1],E=_[x+2];p.push(M,S,S,E,E,M)}}else if(m!==void 0){let _=m.array;y=m.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let M=x+0,S=x+1,E=x+2;p.push(M,S,S,E,E,M)}}else return;let g=new(ad(p)?cl:ll)(p,1);g.version=y;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ly(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),t.update(d,i,1)}function c(p,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,p*o,m),t.update(d,i,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,m);let g=0;for(let f=0;f<m;f++)g+=d[f];t.update(g,i,1)}function u(p,d,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,y,0,m);let f=0;for(let _=0;_<m;_++)f+=d[_]*y[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function hy(n,e,t){let i=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let v=a.attributes.position.count*x,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*M*4*u),E=new al(S,v,M,u);E.type=is,E.needsUpdate=!0;let T=x*4;for(let w=0;w<u;w++){let A=g[w],C=f[w],P=_[w],k=v*M*4*w;for(let F=0;F<A.count;F++){let L=F*T;d===!0&&(s.fromBufferAttribute(A,F),S[k+L+0]=s.x,S[k+L+1]=s.y,S[k+L+2]=s.z,S[k+L+3]=0),m===!0&&(s.fromBufferAttribute(C,F),S[k+L+4]=s.x,S[k+L+5]=s.y,S[k+L+6]=s.z,S[k+L+7]=0),y===!0&&(s.fromBufferAttribute(P,F),S[k+L+8]=s.x,S[k+L+9]=s.y,S[k+L+10]=s.z,S[k+L+11]=P.itemSize===4?s.w:1)}}p={count:u,texture:E,size:new fe(v,M)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function uy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var I0=new Hn,d0=new ns(1,1),D0=new al,L0=new ma,k0=new ul,p0=[],m0=[],g0=new Float32Array(16),x0=new Float32Array(9),v0=new Float32Array(4);function La(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=p0[s];if(r===void 0&&(r=new Float32Array(s),p0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hu(n,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function gy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(wn(t,i))return;v0.set(i),n.uniformMatrix2fv(this.addr,!1,v0),bn(t,i)}}function xy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(wn(t,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),bn(t,i)}}function vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(wn(t,i))return;g0.set(i),n.uniformMatrix4fv(this.addr,!1,g0),bn(t,i)}}function yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function by(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=Nl,r=d0):r=I0,t.setTexture2D(e||r,s)}function Cy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||L0,s)}function Ry(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||k0,s)}function Py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||D0,s)}function Iy(n){switch(n){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return vy;case 5124:case 35670:return yy;case 35667:case 35671:return _y;case 35668:case 35672:return My;case 35669:case 35673:return wy;case 5125:return by;case 36294:return Sy;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}function Dy(n,e){n.uniform1fv(this.addr,e)}function Ly(n,e){let t=La(e,this.size,2);n.uniform2fv(this.addr,t)}function ky(n,e){let t=La(e,this.size,3);n.uniform3fv(this.addr,t)}function Uy(n,e){let t=La(e,this.size,4);n.uniform4fv(this.addr,t)}function Ny(n,e){let t=La(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fy(n,e){let t=La(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zy(n,e){let t=La(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function By(n,e){n.uniform1iv(this.addr,e)}function Oy(n,e){n.uniform2iv(this.addr,e)}function Vy(n,e){n.uniform3iv(this.addr,e)}function Gy(n,e){n.uniform4iv(this.addr,e)}function Hy(n,e){n.uniform1uiv(this.addr,e)}function Wy(n,e){n.uniform2uiv(this.addr,e)}function Xy(n,e){n.uniform3uiv(this.addr,e)}function qy(n,e){n.uniform4uiv(this.addr,e)}function Yy(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||I0,r[o])}function Zy(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||L0,r[o])}function jy(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||k0,r[o])}function Ky(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);wn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||D0,r[o])}function Jy(n){switch(n){case 5126:return Dy;case 35664:return Ly;case 35665:return ky;case 35666:return Uy;case 35674:return Ny;case 35675:return Fy;case 35676:return zy;case 5124:case 35670:return By;case 35667:case 35671:return Oy;case 35668:case 35672:return Vy;case 35669:case 35673:return Gy;case 5125:return Hy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return jy;case 36289:case 36303:case 36311:case 36292:return Ky}}var yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Iy(t.type)}},_d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jy(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},vd=/(\w+)(\])?(\[|\.)?/g;function y0(n,e){n.seq.push(e),n.map[e.id]=e}function $y(n,e,t){let i=n.name,s=i.length;for(vd.lastIndex=0;;){let r=vd.exec(i),o=vd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){y0(t,c===void 0?new yd(a,n,e):new _d(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Md(a),y0(t,u)),t=u}}}var Da=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$y(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function _0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qy=37297,e5=0;function t5(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var M0=new lt;function n5(n){xt._getMatrix(M0,xt.workingColorSpace,n);let e=`mat3( ${M0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case rl:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function w0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+t5(n.getShaderSource(e),a)}else return r}function i5(n,e){let t=n5(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s5(n,e){let t;switch(e){case L1:t="Linear";break;case k1:t="Reinhard";break;case U1:t="Cineon";break;case N1:t="ACESFilmic";break;case z1:t="AgX";break;case B1:t="Neutral";break;case F1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var au=new I;function r5(){xt.getLuminanceCoefficients(au);let n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function a5(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function l5(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fl(n){return n!==""}function b0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function S0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c5=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(n){return n.replace(c5,u5)}var h5=new Map;function u5(n,e){let t=ft[e];if(t===void 0){let i=h5.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wd(t)}var f5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(f5,d5)}function d5(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function A0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p5(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===m1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_s&&(e="SHADOWMAP_TYPE_VSM"),e}function m5(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xo:case vo:e="ENVMAP_TYPE_CUBE";break;case Pl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g5(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case vo:e="ENVMAP_MODE_REFRACTION";break}return e}function x5(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jf:e="ENVMAP_BLENDING_MULTIPLY";break;case I1:e="ENVMAP_BLENDING_MIX";break;case D1:e="ENVMAP_BLENDING_ADD";break}return e}function v5(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function y5(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=p5(t),c=m5(t),h=g5(t),u=x5(t),p=v5(t),d=o5(t),m=a5(r),y=s.createProgram(),g,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fl).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fl).join(`
`),f.length>0&&(f+=`
`)):(g=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),f=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ks?"#define TONE_MAPPING":"",t.toneMapping!==Ks?ft.tonemapping_pars_fragment:"",t.toneMapping!==Ks?s5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,i5("linearToOutputTexel",t.outputColorSpace),r5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fl).join(`
`)),o=wd(o),o=b0(o,t),o=S0(o,t),a=wd(a),a=b0(a,t),a=S0(a,t),o=T0(o),a=T0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+g+o,v=_+f+a,M=_0(s,s.VERTEX_SHADER,x),S=_0(s,s.FRAGMENT_SHADER,v);s.attachShader(y,M),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(S)||"",F=C.trim(),L=P.trim(),N=k.trim(),z=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,M,S);else{let W=w0(s,M,"vertex"),V=w0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+V)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||N==="")&&(H=!1);H&&(A.diagnostics={runnable:z,programLog:F,vertexShader:{log:L,prefix:g},fragmentShader:{log:N,prefix:f}})}s.deleteShader(M),s.deleteShader(S),T=new Da(s,y),b=l5(s,y)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,Qy)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e5++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=S,this}var _5=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sd(e),t.set(e,i)),i}},Sd=class{constructor(e){this.id=_5++,this.code=e,this.usedTimes=0}};function M5(n,e,t,i,s,r,o){let a=new ga,l=new bd,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,A,C,P){let k=C.fog,F=P.geometry,L=b.isMeshStandardMaterial?C.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),z=N&&N.mapping===Pl?N.image.height:null,H=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=W!==void 0?W.length:0,B=0;F.morphAttributes.position!==void 0&&(B=1),F.morphAttributes.normal!==void 0&&(B=2),F.morphAttributes.color!==void 0&&(B=3);let X,oe,de,j;if(H){let ut=ws[H];X=ut.vertexShader,oe=ut.fragmentShader}else X=b.vertexShader,oe=b.fragmentShader,l.update(b),de=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);let te=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),Me=P.isInstancedMesh===!0,we=P.isBatchedMesh===!0,ze=!!b.map,Ue=!!b.matcap,O=!!N,$=!!b.aoMap,ee=!!b.lightMap,ie=!!b.bumpMap,ne=!!b.normalMap,me=!!b.displacementMap,pe=!!b.emissiveMap,_e=!!b.metalnessMap,Ye=!!b.roughnessMap,je=b.anisotropy>0,U=b.clearcoat>0,R=b.dispersion>0,Z=b.iridescence>0,ae=b.sheen>0,ve=b.transmission>0,ue=je&&!!b.anisotropyMap,He=U&&!!b.clearcoatMap,Ae=U&&!!b.clearcoatNormalMap,Ve=U&&!!b.clearcoatRoughnessMap,We=Z&&!!b.iridescenceMap,Se=Z&&!!b.iridescenceThicknessMap,Le=ae&&!!b.sheenColorMap,se=ae&&!!b.sheenRoughnessMap,Re=!!b.specularMap,be=!!b.specularColorMap,Ce=!!b.specularIntensityMap,G=ve&&!!b.transmissionMap,ge=ve&&!!b.thicknessMap,Te=!!b.gradientMap,Pe=!!b.alphaMap,ye=b.alphaTest>0,ce=!!b.alphaHash,Ie=!!b.extensions,qe=Ks;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qe=n.toneMapping);let st={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:oe,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:we,batchingColor:we&&P._colorsTexture!==null,instancing:Me,instancingColor:Me&&P.instanceColor!==null,instancingMorph:Me&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xs,alphaToCoverage:!!b.alphaToCoverage,map:ze,matcap:Ue,envMap:O,envMapMode:O&&N.mapping,envMapCubeUVHeight:z,aoMap:$,lightMap:ee,bumpMap:ie,normalMap:ne,displacementMap:p&&me,emissiveMap:pe,normalMapObjectSpace:ne&&b.normalMapType===W1,normalMapTangentSpace:ne&&b.normalMapType===H1,metalnessMap:_e,roughnessMap:Ye,anisotropy:je,anisotropyMap:ue,clearcoat:U,clearcoatMap:He,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Ve,dispersion:R,iridescence:Z,iridescenceMap:We,iridescenceThicknessMap:Se,sheen:ae,sheenColorMap:Le,sheenRoughnessMap:se,specularMap:Re,specularColorMap:be,specularIntensityMap:Ce,transmission:ve,transmissionMap:G,thicknessMap:ge,gradientMap:Te,opaque:b.transparent===!1&&b.blending===so&&b.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ye,alphaHash:ce,combine:b.combine,mapUv:ze&&y(b.map.channel),aoMapUv:$&&y(b.aoMap.channel),lightMapUv:ee&&y(b.lightMap.channel),bumpMapUv:ie&&y(b.bumpMap.channel),normalMapUv:ne&&y(b.normalMap.channel),displacementMapUv:me&&y(b.displacementMap.channel),emissiveMapUv:pe&&y(b.emissiveMap.channel),metalnessMapUv:_e&&y(b.metalnessMap.channel),roughnessMapUv:Ye&&y(b.roughnessMap.channel),anisotropyMapUv:ue&&y(b.anisotropyMap.channel),clearcoatMapUv:He&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&y(b.sheenRoughnessMap.channel),specularMapUv:Re&&y(b.specularMap.channel),specularColorMapUv:be&&y(b.specularColorMap.channel),specularIntensityMapUv:Ce&&y(b.specularIntensityMap.channel),transmissionMapUv:G&&y(b.transmissionMap.channel),thicknessMapUv:ge&&y(b.thicknessMap.channel),alphaMapUv:Pe&&y(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ne||je),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(ze||Pe),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:B,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:ze&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===Ct,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ut,flipSided:b.side===Nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function f(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)w.push(A),w.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(w,b),x(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=m[b.type],A;if(w){let C=ws[w];A=t0.clone(C.uniforms)}else A=b.uniforms;return A}function M(b,w){let A;for(let C=0,P=h.length;C<P;C++){let k=h[C];if(k.cacheKey===w){A=k,++A.usedTimes;break}}return A===void 0&&(A=new y5(n,w,b,r),h.push(A)),A}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function w5(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function b5(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function E0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function C0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,p,d,m,y,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=y,f.group=g),e++,f}function a(u,p,d,m,y,g){let f=o(u,p,d,m,y,g);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(u,p,d,m,y,g){let f=o(u,p,d,m,y,g);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||b5),i.length>1&&i.sort(p||E0),s.length>1&&s.sort(p||E0)}function h(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function S5(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new C0,n.set(i,[o])):s>=r.length?(o=new C0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function T5(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ot};break;case"SpotLight":t={position:new I,direction:new I,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function A5(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var E5=0;function C5(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function R5(n){let e=new T5,t=A5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Ge,o=new Ge;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,y=0,g=0,f=0,_=0,x=0,v=0,M=0,S=0,E=0;c.sort(C5);for(let b=0,w=c.length;b<w;b++){let A=c[b],C=A.color,P=A.intensity,k=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*P,u+=C.g*P,p+=C.b*P;else if(A.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(A.sh.coefficients[L],P);E++}else if(A.isDirectionalLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,z=t.get(A);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=A.shadow.matrix,_++}i.directional[d]=L,d++}else if(A.isSpotLight){let L=e.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(C).multiplyScalar(P),L.distance=k,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,i.spot[y]=L;let N=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,N.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[y]=N.matrix,A.castShadow){let z=t.get(A);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=F,v++}y++}else if(A.isRectAreaLight){let L=e.get(A);L.color.copy(C).multiplyScalar(P),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=L,g++}else if(A.isPointLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let N=A.shadow,z=t.get(A);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=A.shadow.matrix,x++}i.point[m]=L,m++}else if(A.isHemisphereLight){let L=e.get(A);L.skyColor.copy(A.color).multiplyScalar(P),L.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[f]=L,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let T=i.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==_||T.numPointShadows!==x||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.directionalLength=d,T.pointLength=m,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=_,T.numPointShadows=x,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=E,i.version=E5++)}function l(c,h){let u=0,p=0,d=0,m=0,y=0,g=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let x=c[f];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function R0(n){let e=new R5(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P5(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new R0(n),e.set(s,[a])):r>=o.length?(a=new R0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var I5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D5=`uniform sampler2D shadow_pass;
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
}`;function L5(n,e,t){let i=new qs,s=new fe,r=new fe,o=new Tt,a=new Ma({depthPacking:G1}),l=new nh,c={},h=t.maxTextureSize,u={[vi]:Nn,[Nn]:vi,[Ut]:Ut},p=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:I5,fragmentShader:D5}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Oe(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let f=this.type;this.render=function(S,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(js),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=f!==_s&&this.type===_s,k=f===_s&&this.type!==_s;for(let F=0,L=S.length;F<L;F++){let N=S[F],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let H=z.getFrameExtents();if(s.multiply(H),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,z.mapSize.y=r.y)),z.map===null||P===!0||k===!0){let V=this.type!==_s?{minFilter:li,magFilter:li}:{};z.map!==null&&z.map.dispose(),z.map=new wt(s.x,s.y,V),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let W=z.getViewportCount();for(let V=0;V<W;V++){let B=z.getViewport(V);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),C.viewport(o),z.updateMatrices(N,V),i=z.getFrustum(),v(E,T,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===_s&&_(z,T),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(b,w,A)};function _(S,E){let T=e.update(y);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new wt(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,T,p,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,T,d,y,null)}function x(S,E,T,b){let w=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=T.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=w.uuid,P=E.uuid,k=c[C];k===void 0&&(k={},c[C]=k);let F=k[P];F===void 0&&(F=w.clone(),k[P]=F,E.addEventListener("dispose",M)),w=F}if(w.visible=E.visible,w.wireframe=E.wireframe,b===_s?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=T}return w}function v(S,E,T,b,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===_s)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let P=e.update(S),k=S.material;if(Array.isArray(k)){let F=P.groups;for(let L=0,N=F.length;L<N;L++){let z=F[L],H=k[z.materialIndex];if(H&&H.visible){let W=x(S,H,b,w);S.onBeforeShadow(n,S,E,T,P,W,z),n.renderBufferDirect(T,null,P,W,S,z),S.onAfterShadow(n,S,E,T,P,W,z)}}}else if(k.visible){let F=x(S,k,b,w);S.onBeforeShadow(n,S,E,T,P,F,null),n.renderBufferDirect(T,null,P,F,S,null),S.onAfterShadow(n,S,E,T,P,F,null)}}let C=S.children;for(let P=0,k=C.length;P<k;P++)v(C[P],E,T,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let T in c){let b=c[T],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var k5={[ph]:mh,[gh]:yh,[xh]:_h,[ro]:vh,[mh]:ph,[yh]:gh,[_h]:xh,[vh]:ro};function U5(n,e){function t(){let G=!1,ge=new Tt,Te=null,Pe=new Tt(0,0,0,0);return{setMask:function(ye){Te!==ye&&!G&&(n.colorMask(ye,ye,ye,ye),Te=ye)},setLocked:function(ye){G=ye},setClear:function(ye,ce,Ie,qe,st){st===!0&&(ye*=qe,ce*=qe,Ie*=qe),ge.set(ye,ce,Ie,qe),Pe.equals(ge)===!1&&(n.clearColor(ye,ce,Ie,qe),Pe.copy(ge))},reset:function(){G=!1,Te=null,Pe.set(-1,0,0,0)}}}function i(){let G=!1,ge=!1,Te=null,Pe=null,ye=null;return{setReversed:function(ce){if(ge!==ce){let Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ge=ce;let qe=ye;ye=null,this.setClear(qe)}},getReversed:function(){return ge},setTest:function(ce){ce?te(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(ce){Te!==ce&&!G&&(n.depthMask(ce),Te=ce)},setFunc:function(ce){if(ge&&(ce=k5[ce]),Pe!==ce){switch(ce){case ph:n.depthFunc(n.NEVER);break;case mh:n.depthFunc(n.ALWAYS);break;case gh:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case xh:n.depthFunc(n.EQUAL);break;case vh:n.depthFunc(n.GEQUAL);break;case yh:n.depthFunc(n.GREATER);break;case _h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=ce}},setLocked:function(ce){G=ce},setClear:function(ce){ye!==ce&&(ge&&(ce=1-ce),n.clearDepth(ce),ye=ce)},reset:function(){G=!1,Te=null,Pe=null,ye=null,ge=!1}}}function s(){let G=!1,ge=null,Te=null,Pe=null,ye=null,ce=null,Ie=null,qe=null,st=null;return{setTest:function(ut){G||(ut?te(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(ut){ge!==ut&&!G&&(n.stencilMask(ut),ge=ut)},setFunc:function(ut,Yt,tn){(Te!==ut||Pe!==Yt||ye!==tn)&&(n.stencilFunc(ut,Yt,tn),Te=ut,Pe=Yt,ye=tn)},setOp:function(ut,Yt,tn){(ce!==ut||Ie!==Yt||qe!==tn)&&(n.stencilOp(ut,Yt,tn),ce=ut,Ie=Yt,qe=tn)},setLocked:function(ut){G=ut},setClear:function(ut){st!==ut&&(n.clearStencil(ut),st=ut)},reset:function(){G=!1,ge=null,Te=null,Pe=null,ye=null,ce=null,Ie=null,qe=null,st=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,y=!1,g=null,f=null,_=null,x=null,v=null,M=null,S=null,E=new ot(0,0,0),T=0,b=!1,w=null,A=null,C=null,P=null,k=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=N>=2);let H=null,W={},V=n.getParameter(n.SCISSOR_BOX),B=n.getParameter(n.VIEWPORT),X=new Tt().fromArray(V),oe=new Tt().fromArray(B);function de(G,ge,Te,Pe){let ye=new Uint8Array(4),ce=n.createTexture();n.bindTexture(G,ce),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<Te;Ie++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ge+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return ce}let j={};j[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(ro),ie(!1),ne(Yf),te(n.CULL_FACE),$(js);function te(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function Q(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function Me(G,ge){return u[G]!==ge?(n.bindFramebuffer(G,ge),u[G]=ge,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function we(G,ge){let Te=d,Pe=!1;if(G){Te=p.get(ge),Te===void 0&&(Te=[],p.set(ge,Te));let ye=G.textures;if(Te.length!==ye.length||Te[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ie=ye.length;ce<Ie;ce++)Te[ce]=n.COLOR_ATTACHMENT0+ce;Te.length=ye.length,Pe=!0}}else Te[0]!==n.BACK&&(Te[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(Te)}function ze(G){return m!==G?(n.useProgram(G),m=G,!0):!1}let Ue={[gs]:n.FUNC_ADD,[g1]:n.FUNC_SUBTRACT,[x1]:n.FUNC_REVERSE_SUBTRACT};Ue[v1]=n.MIN,Ue[y1]=n.MAX;let O={[_1]:n.ZERO,[Sa]:n.ONE,[M1]:n.SRC_COLOR,[Oc]:n.SRC_ALPHA,[A1]:n.SRC_ALPHA_SATURATE,[dh]:n.DST_COLOR,[b1]:n.DST_ALPHA,[w1]:n.ONE_MINUS_SRC_COLOR,[Vc]:n.ONE_MINUS_SRC_ALPHA,[T1]:n.ONE_MINUS_DST_COLOR,[S1]:n.ONE_MINUS_DST_ALPHA,[E1]:n.CONSTANT_COLOR,[C1]:n.ONE_MINUS_CONSTANT_COLOR,[R1]:n.CONSTANT_ALPHA,[P1]:n.ONE_MINUS_CONSTANT_ALPHA};function $(G,ge,Te,Pe,ye,ce,Ie,qe,st,ut){if(G===js){y===!0&&(Q(n.BLEND),y=!1);return}if(y===!1&&(te(n.BLEND),y=!0),G!==Rl){if(G!==g||ut!==b){if((f!==gs||v!==gs)&&(n.blendEquation(n.FUNC_ADD),f=gs,v=gs),ut)switch(G){case so:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case so:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,x=null,M=null,S=null,E.set(0,0,0),T=0,g=G,b=ut}return}ye=ye||ge,ce=ce||Te,Ie=Ie||Pe,(ge!==f||ye!==v)&&(n.blendEquationSeparate(Ue[ge],Ue[ye]),f=ge,v=ye),(Te!==_||Pe!==x||ce!==M||Ie!==S)&&(n.blendFuncSeparate(O[Te],O[Pe],O[ce],O[Ie]),_=Te,x=Pe,M=ce,S=Ie),(qe.equals(E)===!1||st!==T)&&(n.blendColor(qe.r,qe.g,qe.b,st),E.copy(qe),T=st),g=G,b=!1}function ee(G,ge){G.side===Ut?Q(n.CULL_FACE):te(n.CULL_FACE);let Te=G.side===Nn;ge&&(Te=!Te),ie(Te),G.blending===so&&G.transparent===!1?$(js):$(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Pe=G.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(G){w!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),w=G)}function ne(G){G!==d1?(te(n.CULL_FACE),G!==A&&(G===Yf?n.cullFace(n.BACK):G===p1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),A=G}function me(G){G!==C&&(L&&n.lineWidth(G),C=G)}function pe(G,ge,Te){G?(te(n.POLYGON_OFFSET_FILL),(P!==ge||k!==Te)&&(n.polygonOffset(ge,Te),P=ge,k=Te)):Q(n.POLYGON_OFFSET_FILL)}function _e(G){G?te(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Ye(G){G===void 0&&(G=n.TEXTURE0+F-1),H!==G&&(n.activeTexture(G),H=G)}function je(G,ge,Te){Te===void 0&&(H===null?Te=n.TEXTURE0+F-1:Te=H);let Pe=W[Te];Pe===void 0&&(Pe={type:void 0,texture:void 0},W[Te]=Pe),(Pe.type!==G||Pe.texture!==ge)&&(H!==Te&&(n.activeTexture(Te),H=Te),n.bindTexture(G,ge||j[G]),Pe.type=G,Pe.texture=ge)}function U(){let G=W[H];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(G){X.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),X.copy(G))}function se(G){oe.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),oe.copy(G))}function Re(G,ge){let Te=c.get(ge);Te===void 0&&(Te=new WeakMap,c.set(ge,Te));let Pe=Te.get(G);Pe===void 0&&(Pe=n.getUniformBlockIndex(ge,G.name),Te.set(G,Pe))}function be(G,ge){let Pe=c.get(ge).get(G);l.get(ge)!==Pe&&(n.uniformBlockBinding(ge,Pe,G.__bindingPointIndex),l.set(ge,Pe))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,W={},u={},p=new WeakMap,d=[],m=null,y=!1,g=null,f=null,_=null,x=null,v=null,M=null,S=null,E=new ot(0,0,0),T=0,b=!1,w=null,A=null,C=null,P=null,k=null,X.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:Q,bindFramebuffer:Me,drawBuffers:we,useProgram:ze,setBlending:$,setMaterial:ee,setFlipSided:ie,setCullFace:ne,setLineWidth:me,setPolygonOffset:pe,setScissorTest:_e,activeTexture:Ye,bindTexture:je,unbindTexture:U,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:We,texImage3D:Se,updateUBOMapping:Re,uniformBlockBinding:be,texStorage2D:Ae,texStorage3D:Ve,texSubImage2D:ae,texSubImage3D:ve,compressedTexSubImage2D:ue,compressedTexSubImage3D:He,scissor:Le,viewport:se,reset:Ce}}function N5(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return d?new OffscreenCanvas(U,R):fa("canvas")}function y(U,R,Z){let ae=1,ve=je(U);if((ve.width>Z||ve.height>Z)&&(ae=Z/Math.max(ve.width,ve.height)),ae<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ue=Math.floor(ae*ve.width),He=Math.floor(ae*ve.height);u===void 0&&(u=m(ue,He));let Ae=R?m(ue,He):u;return Ae.width=ue,Ae.height=He,Ae.getContext("2d").drawImage(U,0,0,ue,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ue+"x"+He+")."),Ae}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),U;return U}function g(U){return U.generateMipmaps}function f(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(U,R,Z,ae,ve=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ue=R;if(R===n.RED&&(Z===n.FLOAT&&(ue=n.R32F),Z===n.HALF_FLOAT&&(ue=n.R16F),Z===n.UNSIGNED_BYTE&&(ue=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.R8UI),Z===n.UNSIGNED_SHORT&&(ue=n.R16UI),Z===n.UNSIGNED_INT&&(ue=n.R32UI),Z===n.BYTE&&(ue=n.R8I),Z===n.SHORT&&(ue=n.R16I),Z===n.INT&&(ue=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(ue=n.RG32F),Z===n.HALF_FLOAT&&(ue=n.RG16F),Z===n.UNSIGNED_BYTE&&(ue=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RG16UI),Z===n.UNSIGNED_INT&&(ue=n.RG32UI),Z===n.BYTE&&(ue=n.RG8I),Z===n.SHORT&&(ue=n.RG16I),Z===n.INT&&(ue=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),Z===n.UNSIGNED_INT&&(ue=n.RGB32UI),Z===n.BYTE&&(ue=n.RGB8I),Z===n.SHORT&&(ue=n.RGB16I),Z===n.INT&&(ue=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ue=n.RGBA32UI),Z===n.BYTE&&(ue=n.RGBA8I),Z===n.SHORT&&(ue=n.RGBA16I),Z===n.INT&&(ue=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),R===n.RGBA){let He=ve?rl:xt.getTransfer(ae);Z===n.FLOAT&&(ue=n.RGBA32F),Z===n.HALF_FLOAT&&(ue=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ue=He===Ct?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(U,R){let Z;return U?R===null||R===zi||R===Ea?Z=n.DEPTH24_STENCIL8:R===is?Z=n.DEPTH32F_STENCIL8:R===Ta&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===zi||R===Ea?Z=n.DEPTH_COMPONENT24:R===is?Z=n.DEPTH_COMPONENT32F:R===Ta&&(Z=n.DEPTH_COMPONENT16),Z}function M(U,R){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==li&&U.minFilter!==dn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function S(U){let R=U.target;R.removeEventListener("dispose",S),T(R),R.isVideoTexture&&h.delete(R)}function E(U){let R=U.target;R.removeEventListener("dispose",E),w(R)}function T(U){let R=i.get(U);if(R.__webglInit===void 0)return;let Z=U.source,ae=p.get(Z);if(ae){let ve=ae[R.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&b(U),Object.keys(ae).length===0&&p.delete(Z)}i.remove(U)}function b(U){let R=i.get(U);n.deleteTexture(R.__webglTexture);let Z=U.source,ae=p.get(Z);delete ae[R.__cacheKey],o.memory.textures--}function w(U){let R=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let ve=0;ve<R.__webglFramebuffer[ae].length;ve++)n.deleteFramebuffer(R.__webglFramebuffer[ae][ve]);else n.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)n.deleteFramebuffer(R.__webglFramebuffer[ae]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=U.textures;for(let ae=0,ve=Z.length;ae<ve;ae++){let ue=i.get(Z[ae]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(Z[ae])}i.remove(U)}let A=0;function C(){A=0}function P(){let U=A;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),A+=1,U}function k(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function F(U,R){let Z=i.get(U);if(U.isVideoTexture&&_e(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let ae=U.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(Z,U,R);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function L(U,R){let Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){j(Z,U,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function N(U,R){let Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){j(Z,U,R);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function z(U,R){let Z=i.get(U);if(U.version>0&&Z.__version!==U.version){te(Z,U,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let H={[oo]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},W={[li]:n.NEAREST,[O1]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[bh]:n.LINEAR_MIPMAP_NEAREST,[Mn]:n.LINEAR_MIPMAP_LINEAR},V={[X1]:n.NEVER,[J1]:n.ALWAYS,[q1]:n.LESS,[Nl]:n.LEQUAL,[Y1]:n.EQUAL,[K1]:n.GEQUAL,[Z1]:n.GREATER,[j1]:n.NOTEQUAL};function B(U,R){if(R.type===is&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===dn||R.magFilter===bh||R.magFilter===Il||R.magFilter===Mn||R.minFilter===dn||R.minFilter===bh||R.minFilter===Il||R.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,H[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,H[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,H[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,W[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,V[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===li||R.minFilter!==Il&&R.minFilter!==Mn||R.type===is&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function X(U,R){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",S));let ae=R.source,ve=p.get(ae);ve===void 0&&(ve={},p.set(ae,ve));let ue=k(R);if(ue!==U.__cacheKey){ve[ue]===void 0&&(ve[ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ve[ue].usedTimes++;let He=ve[U.__cacheKey];He!==void 0&&(ve[U.__cacheKey].usedTimes--,He.usedTimes===0&&b(R)),U.__cacheKey=ue,U.__webglTexture=ve[ue].texture}return Z}function oe(U,R,Z){return Math.floor(Math.floor(U/Z)/R)}function de(U,R,Z,ae){let ue=U.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,ae,R.data);else{ue.sort((Se,Le)=>Se.start-Le.start);let He=0;for(let Se=1;Se<ue.length;Se++){let Le=ue[He],se=ue[Se],Re=Le.start+Le.count,be=oe(se.start,R.width,4),Ce=oe(Le.start,R.width,4);se.start<=Re+1&&be===Ce&&oe(se.start+se.count-1,R.width,4)===be?Le.count=Math.max(Le.count,se.start+se.count-Le.start):(++He,ue[He]=se)}ue.length=He+1;let Ae=n.getParameter(n.UNPACK_ROW_LENGTH),Ve=n.getParameter(n.UNPACK_SKIP_PIXELS),We=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Se=0,Le=ue.length;Se<Le;Se++){let se=ue[Se],Re=Math.floor(se.start/4),be=Math.ceil(se.count/4),Ce=Re%R.width,G=Math.floor(Re/R.width),ge=be,Te=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Ce,G,ge,Te,Z,ae,R.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,We)}}function j(U,R,Z){let ae=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ae=n.TEXTURE_3D);let ve=X(U,R),ue=R.source;t.bindTexture(ae,U.__webglTexture,n.TEXTURE0+Z);let He=i.get(ue);if(ue.version!==He.__version||ve===!0){t.activeTexture(n.TEXTURE0+Z);let Ae=xt.getPrimaries(xt.workingColorSpace),Ve=R.colorSpace===Js?null:xt.getPrimaries(R.colorSpace),We=R.colorSpace===Js||Ae===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Se=y(R.image,!1,s.maxTextureSize);Se=Ye(R,Se);let Le=r.convert(R.format,R.colorSpace),se=r.convert(R.type),Re=x(R.internalFormat,Le,se,R.colorSpace,R.isVideoTexture);B(ae,R);let be,Ce=R.mipmaps,G=R.isVideoTexture!==!0,ge=He.__version===void 0||ve===!0,Te=ue.dataReady,Pe=M(R,Se);if(R.isDepthTexture)Re=v(R.format===Ca,R.type),ge&&(G?t.texStorage2D(n.TEXTURE_2D,1,Re,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Re,Se.width,Se.height,0,Le,se,null));else if(R.isDataTexture)if(Ce.length>0){G&&ge&&t.texStorage2D(n.TEXTURE_2D,Pe,Re,Ce[0].width,Ce[0].height);for(let ye=0,ce=Ce.length;ye<ce;ye++)be=Ce[ye],G?Te&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,be.width,be.height,Le,se,be.data):t.texImage2D(n.TEXTURE_2D,ye,Re,be.width,be.height,0,Le,se,be.data);R.generateMipmaps=!1}else G?(ge&&t.texStorage2D(n.TEXTURE_2D,Pe,Re,Se.width,Se.height),Te&&de(R,Se,Le,se)):t.texImage2D(n.TEXTURE_2D,0,Re,Se.width,Se.height,0,Le,se,Se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){G&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Re,Ce[0].width,Ce[0].height,Se.depth);for(let ye=0,ce=Ce.length;ye<ce;ye++)if(be=Ce[ye],R.format!==Bi)if(Le!==null)if(G){if(Te)if(R.layerUpdates.size>0){let Ie=fd(be.width,be.height,R.format,R.type);for(let qe of R.layerUpdates){let st=be.data.subarray(qe*Ie/be.data.BYTES_PER_ELEMENT,(qe+1)*Ie/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,qe,be.width,be.height,1,Le,st)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,be.width,be.height,Se.depth,Le,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,Re,be.width,be.height,Se.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,be.width,be.height,Se.depth,Le,se,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,Re,be.width,be.height,Se.depth,0,Le,se,be.data)}else{G&&ge&&t.texStorage2D(n.TEXTURE_2D,Pe,Re,Ce[0].width,Ce[0].height);for(let ye=0,ce=Ce.length;ye<ce;ye++)be=Ce[ye],R.format!==Bi?Le!==null?G?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,be.width,be.height,Le,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,Re,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Te&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,be.width,be.height,Le,se,be.data):t.texImage2D(n.TEXTURE_2D,ye,Re,be.width,be.height,0,Le,se,be.data)}else if(R.isDataArrayTexture)if(G){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,Re,Se.width,Se.height,Se.depth),Te)if(R.layerUpdates.size>0){let ye=fd(Se.width,Se.height,R.format,R.type);for(let ce of R.layerUpdates){let Ie=Se.data.subarray(ce*ye/Se.data.BYTES_PER_ELEMENT,(ce+1)*ye/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,Se.width,Se.height,1,Le,se,Ie)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Le,se,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,Se.width,Se.height,Se.depth,0,Le,se,Se.data);else if(R.isData3DTexture)G?(ge&&t.texStorage3D(n.TEXTURE_3D,Pe,Re,Se.width,Se.height,Se.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Le,se,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Re,Se.width,Se.height,Se.depth,0,Le,se,Se.data);else if(R.isFramebufferTexture){if(ge)if(G)t.texStorage2D(n.TEXTURE_2D,Pe,Re,Se.width,Se.height);else{let ye=Se.width,ce=Se.height;for(let Ie=0;Ie<Pe;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Re,ye,ce,0,Le,se,null),ye>>=1,ce>>=1}}else if(Ce.length>0){if(G&&ge){let ye=je(Ce[0]);t.texStorage2D(n.TEXTURE_2D,Pe,Re,ye.width,ye.height)}for(let ye=0,ce=Ce.length;ye<ce;ye++)be=Ce[ye],G?Te&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,Le,se,be):t.texImage2D(n.TEXTURE_2D,ye,Re,Le,se,be);R.generateMipmaps=!1}else if(G){if(ge){let ye=je(Se);t.texStorage2D(n.TEXTURE_2D,Pe,Re,ye.width,ye.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,se,Se)}else t.texImage2D(n.TEXTURE_2D,0,Re,Le,se,Se);g(R)&&f(ae),He.__version=ue.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function te(U,R,Z){if(R.image.length!==6)return;let ae=X(U,R),ve=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);let ue=i.get(ve);if(ve.version!==ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+Z);let He=xt.getPrimaries(xt.workingColorSpace),Ae=R.colorSpace===Js?null:xt.getPrimaries(R.colorSpace),Ve=R.colorSpace===Js||He===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let We=R.isCompressedTexture||R.image[0].isCompressedTexture,Se=R.image[0]&&R.image[0].isDataTexture,Le=[];for(let ce=0;ce<6;ce++)!We&&!Se?Le[ce]=y(R.image[ce],!0,s.maxCubemapSize):Le[ce]=Se?R.image[ce].image:R.image[ce],Le[ce]=Ye(R,Le[ce]);let se=Le[0],Re=r.convert(R.format,R.colorSpace),be=r.convert(R.type),Ce=x(R.internalFormat,Re,be,R.colorSpace),G=R.isVideoTexture!==!0,ge=ue.__version===void 0||ae===!0,Te=ve.dataReady,Pe=M(R,se);B(n.TEXTURE_CUBE_MAP,R);let ye;if(We){G&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Ce,se.width,se.height);for(let ce=0;ce<6;ce++){ye=Le[ce].mipmaps;for(let Ie=0;Ie<ye.length;Ie++){let qe=ye[Ie];R.format!==Bi?Re!==null?G?Te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,0,0,qe.width,qe.height,Re,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,Ce,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,0,0,qe.width,qe.height,Re,be,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie,Ce,qe.width,qe.height,0,Re,be,qe.data)}}}else{if(ye=R.mipmaps,G&&ge){ye.length>0&&Pe++;let ce=je(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,Ce,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(Se){G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Le[ce].width,Le[ce].height,Re,be,Le[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ce,Le[ce].width,Le[ce].height,0,Re,be,Le[ce].data);for(let Ie=0;Ie<ye.length;Ie++){let st=ye[Ie].image[ce].image;G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,0,0,st.width,st.height,Re,be,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,Ce,st.width,st.height,0,Re,be,st.data)}}else{G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Re,be,Le[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ce,Re,be,Le[ce]);for(let Ie=0;Ie<ye.length;Ie++){let qe=ye[Ie];G?Te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,0,0,Re,be,qe.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ie+1,Ce,Re,be,qe.image[ce])}}}g(R)&&f(n.TEXTURE_CUBE_MAP),ue.__version=ve.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Q(U,R,Z,ae,ve,ue){let He=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),Ve=x(Z.internalFormat,He,Ae,Z.colorSpace),We=i.get(R),Se=i.get(Z);if(Se.__renderTarget=R,!We.__hasExternalTextures){let Le=Math.max(1,R.width>>ue),se=Math.max(1,R.height>>ue);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,ue,Ve,Le,se,R.depth,0,He,Ae,null):t.texImage2D(ve,ue,Ve,Le,se,0,He,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),pe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,ve,Se.__webglTexture,0,me(R)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,ve,Se.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(U,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){let ae=R.depthTexture,ve=ae&&ae.isDepthTexture?ae.type:null,ue=v(R.stencilBuffer,ve),He=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=me(R);pe(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ue,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ue,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ue,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,U)}else{let ae=R.textures;for(let ve=0;ve<ae.length;ve++){let ue=ae[ve],He=r.convert(ue.format,ue.colorSpace),Ae=r.convert(ue.type),Ve=x(ue.internalFormat,He,Ae,ue.colorSpace),We=me(R);Z&&pe(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ve,R.width,R.height):pe(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ve,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ve,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(R.depthTexture);ae.__renderTarget=R,(!ae.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let ve=ae.__webglTexture,ue=me(R);if(R.depthTexture.format===ha)pe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(R.depthTexture.format===Ca)pe(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function ze(U){let R=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ae=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ae){let ve=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ae.removeEventListener("dispose",ve)};ae.addEventListener("dispose",ve),R.__depthDisposeCallback=ve}R.__boundDepthTexture=ae}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ae=U.texture.mipmaps;ae&&ae.length>0?we(R.__webglFramebuffer[0],U):we(R.__webglFramebuffer,U)}else if(Z){R.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ae]),R.__webglDepthbuffer[ae]===void 0)R.__webglDepthbuffer[ae]=n.createRenderbuffer(),Me(R.__webglDepthbuffer[ae],U,!1);else{let ve=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ue)}}else{let ae=U.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Me(R.__webglDepthbuffer,U,!1);else{let ve=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ue)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(U,R,Z){let ae=i.get(U);R!==void 0&&Q(ae.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ze(U)}function O(U){let R=U.texture,Z=i.get(U),ae=i.get(R);U.addEventListener("dispose",E);let ve=U.textures,ue=U.isWebGLCubeRenderTarget===!0,He=ve.length>1;if(He||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=R.version,o.memory.textures++),ue){Z.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[Ae]=[];for(let Ve=0;Ve<R.mipmaps.length;Ve++)Z.__webglFramebuffer[Ae][Ve]=n.createFramebuffer()}else Z.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)Z.__webglFramebuffer[Ae]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(He)for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){let We=i.get(ve[Ae]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&pe(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ve.length;Ae++){let Ve=ve[Ae];Z.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae]);let We=r.convert(Ve.format,Ve.colorSpace),Se=r.convert(Ve.type),Le=x(Ve.internalFormat,We,Se,Ve.colorSpace,U.isXRRenderTarget===!0),se=me(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,Le,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),B(n.TEXTURE_CUBE_MAP,R);for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ve=0;Ve<R.mipmaps.length;Ve++)Q(Z.__webglFramebuffer[Ae][Ve],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve);else Q(Z.__webglFramebuffer[Ae],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(R)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ae=0,Ve=ve.length;Ae<Ve;Ae++){let We=ve[Ae],Se=i.get(We),Le=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Le=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,Se.__webglTexture),B(Le,We),Q(Z.__webglFramebuffer,U,We,n.COLOR_ATTACHMENT0+Ae,Le,0),g(We)&&f(Le)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ae=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ae.__webglTexture),B(Ae,R),R.mipmaps&&R.mipmaps.length>0)for(let Ve=0;Ve<R.mipmaps.length;Ve++)Q(Z.__webglFramebuffer[Ve],U,R,n.COLOR_ATTACHMENT0,Ae,Ve);else Q(Z.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,Ae,0);g(R)&&f(Ae),t.unbindTexture()}U.depthBuffer&&ze(U)}function $(U){let R=U.textures;for(let Z=0,ae=R.length;Z<ae;Z++){let ve=R[Z];if(g(ve)){let ue=_(U),He=i.get(ve).__webglTexture;t.bindTexture(ue,He),f(ue),t.unbindTexture()}}}let ee=[],ie=[];function ne(U){if(U.samples>0){if(pe(U)===!1){let R=U.textures,Z=U.width,ae=U.height,ve=n.COLOR_BUFFER_BIT,ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(U),Ae=R.length>1;if(Ae)for(let We=0;We<R.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let Ve=U.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let We=0;We<R.length;We++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[We]);let Se=i.get(R[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,ve,n.NEAREST),l===!0&&(ee.length=0,ie.length=0,ee.push(n.COLOR_ATTACHMENT0+We),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ee.push(ue),ie.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let We=0;We<R.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,He.__webglColorRenderbuffer[We]);let Se=i.get(R[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function me(U){return Math.min(s.maxSamples,U.samples)}function pe(U){let R=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function _e(U){let R=o.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function Ye(U,R){let Z=U.colorSpace,ae=U.format,ve=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Xs&&Z!==Js&&(xt.getTransfer(Z)===Ct?(ae!==Bi||ve!==Ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=N,this.setTextureCube=z,this.rebindTextures=Ue,this.setupRenderTarget=O,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=pe}function F5(n,e){function t(i,s=Js){let r,o=xt.getTransfer(s);if(i===Ms)return n.UNSIGNED_BYTE;if(i===Th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===td)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qf)return n.BYTE;if(i===ed)return n.SHORT;if(i===Ta)return n.UNSIGNED_SHORT;if(i===Sh)return n.INT;if(i===zi)return n.UNSIGNED_INT;if(i===is)return n.FLOAT;if(i===Aa)return n.HALF_FLOAT;if(i===id)return n.ALPHA;if(i===sd)return n.RGB;if(i===Bi)return n.RGBA;if(i===ha)return n.DEPTH_COMPONENT;if(i===Ca)return n.DEPTH_STENCIL;if(i===Eh)return n.RED;if(i===Ch)return n.RED_INTEGER;if(i===Ra)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ph)return n.RGBA_INTEGER;if(i===Dl||i===Ll||i===kl||i===Ul)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Dh||i===Lh||i===kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Nh||i===Fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uh||i===Nh)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zh||i===Bh||i===Oh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===jh||i===Kh||i===Jh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===Qh||i===eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$h)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===nu||i===iu||i===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var z5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B5=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ne({vertexShader:z5,fragmentShader:B5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new Rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends xs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new Td,f={},_=t.getContextAttributes(),x=null,v=null,M=[],S=[],E=new fe,T=null,b=new Ot;b.viewport=new Tt;let w=new Ot;w.viewport=new Tt;let A=[b,w],C=new fh,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=M[j];return te===void 0&&(te=new xa,M[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=M[j];return te===void 0&&(te=new xa,M[j]=te),te.getGripSpace()},this.getHand=function(j){let te=M[j];return te===void 0&&(te=new xa,M[j]=te),te.getHandSpace()};function F(j){let te=S.indexOf(j.inputSource);if(te===-1)return;let Q=M[te];Q!==void 0&&(Q.update(j.inputSource,j.frame,c||o),Q.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let j=0;j<M.length;j++){let te=S[j];te!==null&&(S[j]=null,M[j].disconnect(te))}P=null,k=null,g.reset();for(let j in f)delete f[j];e.setRenderTarget(x),d=null,p=null,u=null,s=null,v=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Me=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?Ca:ha,Me=_.stencil?Ea:zi);let ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(ze),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new wt(p.textureWidth,p.textureHeight,{format:Bi,type:Ms,depthTexture:new ns(p.textureWidth,p.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new wt(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:Ms,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(j){for(let te=0;te<j.removed.length;te++){let Q=j.removed[te],Me=S.indexOf(Q);Me>=0&&(S[Me]=null,M[Me].disconnect(Q))}for(let te=0;te<j.added.length;te++){let Q=j.added[te],Me=S.indexOf(Q);if(Me===-1){for(let ze=0;ze<M.length;ze++)if(ze>=S.length){S.push(Q),Me=ze;break}else if(S[ze]===null){S[ze]=Q,Me=ze;break}if(Me===-1)break}let we=M[Me];we&&we.connect(Q)}}let z=new I,H=new I;function W(j,te,Q){z.setFromMatrixPosition(te.matrixWorld),H.setFromMatrixPosition(Q.matrixWorld);let Me=z.distanceTo(H),we=te.projectionMatrix.elements,ze=Q.projectionMatrix.elements,Ue=we[14]/(we[10]-1),O=we[14]/(we[10]+1),$=(we[9]+1)/we[5],ee=(we[9]-1)/we[5],ie=(we[8]-1)/we[0],ne=(ze[8]+1)/ze[0],me=Ue*ie,pe=Ue*ne,_e=Me/(-ie+ne),Ye=_e*-ie;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ye),j.translateZ(_e),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),we[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let je=Ue+_e,U=O+_e,R=me-Ye,Z=pe+(Me-Ye),ae=$*O/U*je,ve=ee*O/U*je;j.projectionMatrix.makePerspective(R,Z,ae,ve,je,U),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function V(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,Q=j.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),C.near=w.near=b.near=te,C.far=w.far=b.far=Q,(P!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,k=C.far),C.layers.mask=j.layers.mask|6,b.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let Me=j.parent,we=C.cameras;V(C,Me);for(let ze=0;ze<we.length;ze++)V(we[ze],Me);we.length===2?W(C,b,w):C.projectionMatrix.copy(b.projectionMatrix),B(j,C,Me)};function B(j,te,Q){Q===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(Q.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ua*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(j){return f[j]};let X=null;function oe(j,te){if(h=te.getViewerPose(c||o),m=te,h!==null){let Q=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Me=!1;Q.length!==C.cameras.length&&(C.cameras.length=0,Me=!0);for(let O=0;O<Q.length;O++){let $=Q[O],ee=null;if(d!==null)ee=d.getViewport($);else{let ne=u.getViewSubImage(p,$);ee=ne.viewport,O===0&&(e.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(v))}let ie=A[O];ie===void 0&&(ie=new Ot,ie.layers.enable(O),ie.viewport=new Tt,A[O]=ie),ie.matrix.fromArray($.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray($.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ee.x,ee.y,ee.width,ee.height),O===0&&(C.matrix.copy(ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Me===!0&&C.cameras.push(ie)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let O=u.getDepthInformation(Q[0]);O&&O.isValid&&O.texture&&g.init(O,s.renderState)}if(we&&we.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let O=0;O<Q.length;O++){let $=Q[O].camera;if($){let ee=f[$];ee||(ee=new fl,f[$]=ee);let ie=u.getCameraImage($);ee.sourceTexture=ie}}}}for(let Q=0;Q<M.length;Q++){let Me=S[Q],we=M[Q];Me!==null&&we!==void 0&&we.update(Me,te,c||o)}X&&X(j,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let de=new P0;de.setAnimationLoop(oe),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}},Mo=new kt,O5=new Ge;function V5(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,ld(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,_,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,_,x):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Nn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Nn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=e.get(f),x=_.envMap,v=_.envMapRotation;x&&(g.envMap.value=x,Mo.copy(v),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),g.envMapRotation.value.setFromMatrix4(O5.makeRotationFromEuler(Mo)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=x*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,_){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let _=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G5(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let v=x.program;i.uniformBlockBinding(_,v)}function c(_,x){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let M=x.program;i.updateUBOMapping(_,M);let S=e.render.frame;r[_.id]!==S&&(p(_),r[_.id]=S)}function h(_){let x=u();_.__bindingPointIndex=x;let v=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=s[_.id],v=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,E=v.length;S<E;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,w=T.length;b<w;b++){let A=T[b];if(d(A,S,b,M)===!0){let C=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],k=0;for(let F=0;F<P.length;F++){let L=P[F],N=y(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,C+k,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,k),k+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,v,M){let S=_.value,E=x+"_"+v;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let T=M[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return M[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(_){let x=_.uniforms,v=0,M=16;for(let E=0,T=x.length;E<T;E++){let b=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,A=b.length;w<A;w++){let C=b[w],P=Array.isArray(C.value)?C.value:[C.value];for(let k=0,F=P.length;k<F;k++){let L=P[k],N=y(L),z=v%M,H=z%N.boundary,W=z+H;v+=H,W!==0&&M-W<N.storage&&(v+=M-W),C.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=N.storage}}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function y(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var cu=class{constructor(e={}){let{canvas:t=$1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=xi;let S=0,E=0,T=null,b=-1,w=null,A=new Tt,C=new Tt,P=null,k=new ot(0),F=0,L=t.width,N=t.height,z=1,H=null,W=null,V=new Tt(0,0,L,N),B=new Tt(0,0,L,N),X=!1,oe=new qs,de=!1,j=!1,te=new Ge,Q=new I,Me=new Tt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Ue(){return T===null?z:1}let O=i;function $(D,K){return t.getContext(D,K)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let K="webgl2";if(O=$(K,D),O===null)throw $(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ee,ie,ne,me,pe,_e,Ye,je,U,R,Z,ae,ve,ue,He,Ae,Ve,We,Se,Le,se,Re,be,Ce;function G(){ee=new oy(O),ee.init(),Re=new F5(O,ee),ie=new Q4(O,ee,e,Re),ne=new U5(O,ee),ie.reversedDepthBuffer&&p&&ne.buffers.depth.setReversed(!0),me=new cy(O),pe=new w5,_e=new N5(O,ee,ne,pe,ie,Re,me),Ye=new ty(v),je=new ry(v),U=new mx(O),be=new J4(O,U),R=new ay(O,U,me,be),Z=new uy(O,R,U,me),Se=new hy(O,ie,_e),Ae=new ey(pe),ae=new M5(v,Ye,je,ee,ie,be,Ae),ve=new V5(v,pe),ue=new S5,He=new P5(ee),We=new K4(v,Ye,je,ne,Z,d,l),Ve=new L5(v,Z,ie),Ce=new G5(O,me,ie,ne),Le=new $4(O,ee,me),se=new ly(O,ee,me),me.programs=ae.programs,v.capabilities=ie,v.extensions=ee,v.properties=pe,v.renderLists=ue,v.shadowMap=Ve,v.state=ne,v.info=me}G();let ge=new Ad(v,O);this.xr=ge,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=ee.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ee.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(D){D!==void 0&&(z=D,this.setSize(L,N,!1))},this.getSize=function(D){return D.set(L,N)},this.setSize=function(D,K,re=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,N=K,t.width=Math.floor(D*z),t.height=Math.floor(K*z),re===!0&&(t.style.width=D+"px",t.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(L*z,N*z).floor()},this.setDrawingBufferSize=function(D,K,re){L=D,N=K,z=re,t.width=Math.floor(D*re),t.height=Math.floor(K*re),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(A)},this.getViewport=function(D){return D.copy(V)},this.setViewport=function(D,K,re,le){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,K,re,le),ne.viewport(A.copy(V).multiplyScalar(z).round())},this.getScissor=function(D){return D.copy(B)},this.setScissor=function(D,K,re,le){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,K,re,le),ne.scissor(C.copy(B).multiplyScalar(z).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(D){ne.setScissorTest(X=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,re=!0){let le=0;if(D){let J=!1;if(T!==null){let Ee=T.texture.format;J=Ee===Ph||Ee===Rh||Ee===Ch}if(J){let Ee=T.texture.type,ke=Ee===Ms||Ee===zi||Ee===Ta||Ee===Ea||Ee===Th||Ee===Ah,Xe=We.getClearColor(),Be=We.getClearAlpha(),tt=Xe.r,nt=Xe.g,Je=Xe.b;ke?(m[0]=tt,m[1]=nt,m[2]=Je,m[3]=Be,O.clearBufferuiv(O.COLOR,0,m)):(y[0]=tt,y[1]=nt,y[2]=Je,y[3]=Be,O.clearBufferiv(O.COLOR,0,y))}else le|=O.COLOR_BUFFER_BIT}K&&(le|=O.DEPTH_BUFFER_BIT),re&&(le|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),We.dispose(),ue.dispose(),He.dispose(),pe.dispose(),Ye.dispose(),je.dispose(),Z.dispose(),be.dispose(),Ce.dispose(),ae.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",tn),ge.removeEventListener("sessionend",Pi),On.stop()};function Te(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let D=me.autoReset,K=Ve.enabled,re=Ve.autoUpdate,le=Ve.needsUpdate,J=Ve.type;G(),me.autoReset=D,Ve.enabled=K,Ve.autoUpdate=re,Ve.needsUpdate=le,Ve.type=J}function ye(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ce(D){let K=D.target;K.removeEventListener("dispose",ce),Ie(K)}function Ie(D){qe(D),pe.remove(D)}function qe(D){let K=pe.get(D).programs;K!==void 0&&(K.forEach(function(re){ae.releaseProgram(re)}),D.isShaderMaterial&&ae.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,re,le,J,Ee){K===null&&(K=we);let ke=J.isMesh&&J.matrixWorld.determinant()<0,Xe=N3(D,K,re,le,J);ne.setMaterial(le,ke);let Be=re.index,tt=1;if(le.wireframe===!0){if(Be=R.getWireframeAttribute(re),Be===void 0)return;tt=2}let nt=re.drawRange,Je=re.attributes.position,mt=nt.start*tt,Lt=(nt.start+nt.count)*tt;Ee!==null&&(mt=Math.max(mt,Ee.start*tt),Lt=Math.min(Lt,(Ee.start+Ee.count)*tt)),Be!==null?(mt=Math.max(mt,0),Lt=Math.min(Lt,Be.count)):Je!=null&&(mt=Math.max(mt,0),Lt=Math.min(Lt,Je.count));let nn=Lt-mt;if(nn<0||nn===1/0)return;be.setup(J,le,Xe,re,Be);let Ht,Bt=Le;if(Be!==null&&(Ht=U.get(Be),Bt=se,Bt.setIndex(Ht)),J.isMesh)le.wireframe===!0?(ne.setLineWidth(le.wireframeLinewidth*Ue()),Bt.setMode(O.LINES)):Bt.setMode(O.TRIANGLES);else if(J.isLine){let et=le.linewidth;et===void 0&&(et=1),ne.setLineWidth(et*Ue()),J.isLineSegments?Bt.setMode(O.LINES):J.isLineLoop?Bt.setMode(O.LINE_LOOP):Bt.setMode(O.LINE_STRIP)}else J.isPoints?Bt.setMode(O.POINTS):J.isSprite&&Bt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)da("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Bt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let et=J._multiDrawStarts,Zt=J._multiDrawCounts,Mt=J._multiDrawCount,di=Be?U.get(Be).bytesPerElement:1,qo=pe.get(le).currentProgram.getUniforms();for(let pi=0;pi<Mt;pi++)qo.setValue(O,"_gl_DrawID",pi),Bt.render(et[pi]/di,Zt[pi])}else if(J.isInstancedMesh)Bt.renderInstances(mt,nn,J.count);else if(re.isInstancedBufferGeometry){let et=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Zt=Math.min(re.instanceCount,et);Bt.renderInstances(mt,nn,Zt)}else Bt.render(mt,nn)};function st(D,K,re){D.transparent===!0&&D.side===Ut&&D.forceSinglePass===!1?(D.side=Nn,D.needsUpdate=!0,zs(D,K,re),D.side=vi,D.needsUpdate=!0,zs(D,K,re),D.side=Ut):zs(D,K,re)}this.compile=function(D,K,re=null){re===null&&(re=D),f=He.get(re),f.init(K),x.push(f),re.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),D!==re&&D.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let le=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ee=J.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){let Xe=Ee[ke];st(Xe,re,J),le.add(Xe)}else st(Ee,re,J),le.add(Ee)}),f=x.pop(),le},this.compileAsync=function(D,K,re=null){let le=this.compile(D,K,re);return new Promise(J=>{function Ee(){if(le.forEach(function(ke){pe.get(ke).currentProgram.isReady()&&le.delete(ke)}),le.size===0){J(D);return}setTimeout(Ee,10)}ee.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ut=null;function Yt(D){ut&&ut(D)}function tn(){On.stop()}function Pi(){On.start()}let On=new P0;On.setAnimationLoop(Yt),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(D){ut=D,ge.setAnimationLoop(D),D===null?On.stop():On.start()},ge.addEventListener("sessionstart",tn),ge.addEventListener("sessionend",Pi),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(K),K=ge.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,K,T),f=He.get(D,x.length),f.init(K),x.push(f),te.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),oe.setFromProjectionMatrix(te,Qi,K.reversedDepth),j=this.localClippingEnabled,de=Ae.init(this.clippingPlanes,j),g=ue.get(D,_.length),g.init(),_.push(g),ge.enabled===!0&&ge.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&Kr(Ee,K,-1/0,v.sortObjects)}Kr(D,K,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(H,W),ze=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ze&&We.addToRenderList(g,D),this.info.render.frame++,de===!0&&Ae.beginShadows();let re=f.state.shadowsArray;Ve.render(re,D,K),de===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=g.opaque,J=g.transmissive;if(f.setupLights(),K.isArrayCamera){let Ee=K.cameras;if(J.length>0)for(let ke=0,Xe=Ee.length;ke<Xe;ke++){let Be=Ee[ke];xr(le,J,D,Be)}ze&&We.render(D);for(let ke=0,Xe=Ee.length;ke<Xe;ke++){let Be=Ee[ke];Ii(g,D,Be,Be.viewport)}}else J.length>0&&xr(le,J,D,K),ze&&We.render(D),Ii(g,D,K);T!==null&&E===0&&(_e.updateMultisampleRenderTarget(T),_e.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(v,D,K),be.resetDefaultState(),b=-1,w=null,x.pop(),x.length>0?(f=x[x.length-1],de===!0&&Ae.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Kr(D,K,re,le){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)re=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||oe.intersectsSprite(D)){le&&Me.setFromMatrixPosition(D.matrixWorld).applyMatrix4(te);let ke=Z.update(D),Xe=D.material;Xe.visible&&g.push(D,ke,Xe,re,Me.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||oe.intersectsObject(D))){let ke=Z.update(D),Xe=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Me.copy(D.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Me.copy(ke.boundingSphere.center)),Me.applyMatrix4(D.matrixWorld).applyMatrix4(te)),Array.isArray(Xe)){let Be=ke.groups;for(let tt=0,nt=Be.length;tt<nt;tt++){let Je=Be[tt],mt=Xe[Je.materialIndex];mt&&mt.visible&&g.push(D,ke,mt,re,Me.z,Je)}}else Xe.visible&&g.push(D,ke,Xe,re,Me.z,null)}}let Ee=D.children;for(let ke=0,Xe=Ee.length;ke<Xe;ke++)Kr(Ee[ke],K,re,le)}function Ii(D,K,re,le){let J=D.opaque,Ee=D.transmissive,ke=D.transparent;f.setupLightsView(re),de===!0&&Ae.setGlobalState(v.clippingPlanes,re),le&&ne.viewport(A.copy(le)),J.length>0&&Fs(J,K,re),Ee.length>0&&Fs(Ee,K,re),ke.length>0&&Fs(ke,K,re),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function xr(D,K,re,le){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[le.id]===void 0&&(f.state.transmissionRenderTarget[le.id]=new wt(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Aa:Ms,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Ee=f.state.transmissionRenderTarget[le.id],ke=le.viewport||A;Ee.setSize(ke.z*v.transmissionResolutionScale,ke.w*v.transmissionResolutionScale);let Xe=v.getRenderTarget(),Be=v.getActiveCubeFace(),tt=v.getActiveMipmapLevel();v.setRenderTarget(Ee),v.getClearColor(k),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),ze&&We.render(re);let nt=v.toneMapping;v.toneMapping=Ks;let Je=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),f.setupLightsView(le),de===!0&&Ae.setGlobalState(v.clippingPlanes,le),Fs(D,re,le),_e.updateMultisampleRenderTarget(Ee),_e.updateRenderTargetMipmap(Ee),ee.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Lt=0,nn=K.length;Lt<nn;Lt++){let Ht=K[Lt],Bt=Ht.object,et=Ht.geometry,Zt=Ht.material,Mt=Ht.group;if(Zt.side===Ut&&Bt.layers.test(le.layers)){let di=Zt.side;Zt.side=Nn,Zt.needsUpdate=!0,Pn(Bt,re,le,et,Zt,Mt),Zt.side=di,Zt.needsUpdate=!0,mt=!0}}mt===!0&&(_e.updateMultisampleRenderTarget(Ee),_e.updateRenderTargetMipmap(Ee))}v.setRenderTarget(Xe,Be,tt),v.setClearColor(k,F),Je!==void 0&&(le.viewport=Je),v.toneMapping=nt}function Fs(D,K,re){let le=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Ee=D.length;J<Ee;J++){let ke=D[J],Xe=ke.object,Be=ke.geometry,tt=ke.group,nt=ke.material;nt.allowOverride===!0&&le!==null&&(nt=le),Xe.layers.test(re.layers)&&Pn(Xe,K,re,Be,nt,tt)}}function Pn(D,K,re,le,J,Ee){D.onBeforeRender(v,K,re,le,J,Ee),D.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(v,K,re,le,D,Ee),J.transparent===!0&&J.side===Ut&&J.forceSinglePass===!1?(J.side=Nn,J.needsUpdate=!0,v.renderBufferDirect(re,K,le,J,D,Ee),J.side=vi,J.needsUpdate=!0,v.renderBufferDirect(re,K,le,J,D,Ee),J.side=Ut):v.renderBufferDirect(re,K,le,J,D,Ee),D.onAfterRender(v,K,re,le,J,Ee)}function zs(D,K,re){K.isScene!==!0&&(K=we);let le=pe.get(D),J=f.state.lights,Ee=f.state.shadowsArray,ke=J.state.version,Xe=ae.getParameters(D,J.state,Ee,K,re),Be=ae.getProgramCacheKey(Xe),tt=le.programs;le.environment=D.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(D.isMeshStandardMaterial?je:Ye).get(D.envMap||le.environment),le.envMapRotation=le.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,tt===void 0&&(D.addEventListener("dispose",ce),tt=new Map,le.programs=tt);let nt=tt.get(Be);if(nt!==void 0){if(le.currentProgram===nt&&le.lightsStateVersion===ke)return Np(D,Xe),nt}else Xe.uniforms=ae.getUniforms(D),D.onBeforeCompile(Xe,v),nt=ae.acquireProgram(Xe,Be),tt.set(Be,nt),le.uniforms=Xe.uniforms;let Je=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Je.clippingPlanes=Ae.uniform),Np(D,Xe),le.needsLights=z3(D),le.lightsStateVersion=ke,le.needsLights&&(Je.ambientLightColor.value=J.state.ambient,Je.lightProbe.value=J.state.probe,Je.directionalLights.value=J.state.directional,Je.directionalLightShadows.value=J.state.directionalShadow,Je.spotLights.value=J.state.spot,Je.spotLightShadows.value=J.state.spotShadow,Je.rectAreaLights.value=J.state.rectArea,Je.ltc_1.value=J.state.rectAreaLTC1,Je.ltc_2.value=J.state.rectAreaLTC2,Je.pointLights.value=J.state.point,Je.pointLightShadows.value=J.state.pointShadow,Je.hemisphereLights.value=J.state.hemi,Je.directionalShadowMap.value=J.state.directionalShadowMap,Je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Je.spotShadowMap.value=J.state.spotShadowMap,Je.spotLightMatrix.value=J.state.spotLightMatrix,Je.spotLightMap.value=J.state.spotLightMap,Je.pointShadowMap.value=J.state.pointShadowMap,Je.pointShadowMatrix.value=J.state.pointShadowMatrix),le.currentProgram=nt,le.uniformsList=null,nt}function Xo(D){if(D.uniformsList===null){let K=D.currentProgram.getUniforms();D.uniformsList=Da.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function Np(D,K){let re=pe.get(D);re.outputColorSpace=K.outputColorSpace,re.batching=K.batching,re.batchingColor=K.batchingColor,re.instancing=K.instancing,re.instancingColor=K.instancingColor,re.instancingMorph=K.instancingMorph,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}function N3(D,K,re,le,J){K.isScene!==!0&&(K=we),_e.resetTextureUnits();let Ee=K.fog,ke=le.isMeshStandardMaterial?K.environment:null,Xe=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Xs,Be=(le.isMeshStandardMaterial?je:Ye).get(le.envMap||ke),tt=le.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,nt=!!re.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Je=!!re.morphAttributes.position,mt=!!re.morphAttributes.normal,Lt=!!re.morphAttributes.color,nn=Ks;le.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(nn=v.toneMapping);let Ht=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Bt=Ht!==void 0?Ht.length:0,et=pe.get(le),Zt=f.state.lights;if(de===!0&&(j===!0||D!==w)){let ei=D===w&&le.id===b;Ae.setState(le,D,ei)}let Mt=!1;le.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Zt.state.version||et.outputColorSpace!==Xe||J.isBatchedMesh&&et.batching===!1||!J.isBatchedMesh&&et.batching===!0||J.isBatchedMesh&&et.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&et.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&et.instancing===!1||!J.isInstancedMesh&&et.instancing===!0||J.isSkinnedMesh&&et.skinning===!1||!J.isSkinnedMesh&&et.skinning===!0||J.isInstancedMesh&&et.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&et.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&et.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&et.instancingMorph===!1&&J.morphTexture!==null||et.envMap!==Be||le.fog===!0&&et.fog!==Ee||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ae.numPlanes||et.numIntersection!==Ae.numIntersection)||et.vertexAlphas!==tt||et.vertexTangents!==nt||et.morphTargets!==Je||et.morphNormals!==mt||et.morphColors!==Lt||et.toneMapping!==nn||et.morphTargetsCount!==Bt)&&(Mt=!0):(Mt=!0,et.__version=le.version);let di=et.currentProgram;Mt===!0&&(di=zs(le,K,J));let qo=!1,pi=!1,qa=!1,jt=di.getUniforms(),Di=et.uniforms;if(ne.useProgram(di.program)&&(qo=!0,pi=!0,qa=!0),le.id!==b&&(b=le.id,pi=!0),qo||w!==D){ne.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),jt.setValue(O,"projectionMatrix",D.projectionMatrix),jt.setValue(O,"viewMatrix",D.matrixWorldInverse);let ai=jt.map.cameraPosition;ai!==void 0&&ai.setValue(O,Q.setFromMatrixPosition(D.matrixWorld)),ie.logarithmicDepthBuffer&&jt.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&jt.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,pi=!0,qa=!0)}if(J.isSkinnedMesh){jt.setOptional(O,J,"bindMatrix"),jt.setOptional(O,J,"bindMatrixInverse");let ei=J.skeleton;ei&&(ei.boneTexture===null&&ei.computeBoneTexture(),jt.setValue(O,"boneTexture",ei.boneTexture,_e))}J.isBatchedMesh&&(jt.setOptional(O,J,"batchingTexture"),jt.setValue(O,"batchingTexture",J._matricesTexture,_e),jt.setOptional(O,J,"batchingIdTexture"),jt.setValue(O,"batchingIdTexture",J._indirectTexture,_e),jt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&jt.setValue(O,"batchingColorTexture",J._colorsTexture,_e));let Li=re.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&Se.update(J,re,di),(pi||et.receiveShadow!==J.receiveShadow)&&(et.receiveShadow=J.receiveShadow,jt.setValue(O,"receiveShadow",J.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Di.envMap.value=Be,Di.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&K.environment!==null&&(Di.envMapIntensity.value=K.environmentIntensity),pi&&(jt.setValue(O,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&F3(Di,qa),Ee&&le.fog===!0&&ve.refreshFogUniforms(Di,Ee),ve.refreshMaterialUniforms(Di,le,z,N,f.state.transmissionRenderTarget[D.id]),Da.upload(O,Xo(et),Di,_e)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Da.upload(O,Xo(et),Di,_e),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&jt.setValue(O,"center",J.center),jt.setValue(O,"modelViewMatrix",J.modelViewMatrix),jt.setValue(O,"normalMatrix",J.normalMatrix),jt.setValue(O,"modelMatrix",J.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let ei=le.uniformsGroups;for(let ai=0,uf=ei.length;ai<uf;ai++){let Jr=ei[ai];Ce.update(Jr,di),Ce.bind(Jr,di)}}return di}function F3(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function z3(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,K,re){let le=pe.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),pe.get(D.texture).__webglTexture=K,pe.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:re,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){let re=pe.get(D);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0};let B3=O.createFramebuffer();this.setRenderTarget=function(D,K=0,re=0){T=D,S=K,E=re;let le=!0,J=null,Ee=!1,ke=!1;if(D){let Be=pe.get(D);if(Be.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(O.FRAMEBUFFER,null),le=!1;else if(Be.__webglFramebuffer===void 0)_e.setupRenderTarget(D);else if(Be.__hasExternalTextures)_e.rebindTextures(D,pe.get(D.texture).__webglTexture,pe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Je=D.depthTexture;if(Be.__boundDepthTexture!==Je){if(Je!==null&&pe.has(Je)&&(D.width!==Je.image.width||D.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(D)}}let tt=D.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(ke=!0);let nt=pe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(nt[K])?J=nt[K][re]:J=nt[K],Ee=!0):D.samples>0&&_e.useMultisampledRTT(D)===!1?J=pe.get(D).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[re]:J=nt,A.copy(D.viewport),C.copy(D.scissor),P=D.scissorTest}else A.copy(V).multiplyScalar(z).floor(),C.copy(B).multiplyScalar(z).floor(),P=X;if(re!==0&&(J=B3),ne.bindFramebuffer(O.FRAMEBUFFER,J)&&le&&ne.drawBuffers(D,J),ne.viewport(A),ne.scissor(C),ne.setScissorTest(P),Ee){let Be=pe.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Be.__webglTexture,re)}else if(ke){let Be=K;for(let tt=0;tt<D.textures.length;tt++){let nt=pe.get(D.textures[tt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+tt,nt.__webglTexture,re,Be)}}else if(D!==null&&re!==0){let Be=pe.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,re)}b=-1},this.readRenderTargetPixels=function(D,K,re,le,J,Ee,ke,Xe=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke]),Be){ne.bindFramebuffer(O.FRAMEBUFFER,Be);try{let tt=D.textures[Xe],nt=tt.format,Je=tt.type;if(!ie.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-le&&re>=0&&re<=D.height-J&&(D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Xe),O.readPixels(K,re,le,J,Re.convert(nt),Re.convert(Je),Ee))}finally{let tt=T!==null?pe.get(T).__webglFramebuffer:null;ne.bindFramebuffer(O.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(D,K,re,le,J,Ee,ke,Xe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke]),Be)if(K>=0&&K<=D.width-le&&re>=0&&re<=D.height-J){ne.bindFramebuffer(O.FRAMEBUFFER,Be);let tt=D.textures[Xe],nt=tt.format,Je=tt.type;if(!ie.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.bufferData(O.PIXEL_PACK_BUFFER,Ee.byteLength,O.STREAM_READ),D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Xe),O.readPixels(K,re,le,J,Re.convert(nt),Re.convert(Je),0);let Lt=T!==null?pe.get(T).__webglFramebuffer:null;ne.bindFramebuffer(O.FRAMEBUFFER,Lt);let nn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Q1(O,nn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,mt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ee),O.deleteBuffer(mt),O.deleteSync(nn),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,re=0){let le=Math.pow(2,-re),J=Math.floor(D.image.width*le),Ee=Math.floor(D.image.height*le),ke=K!==null?K.x:0,Xe=K!==null?K.y:0;_e.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,re,0,0,ke,Xe,J,Ee),ne.unbindTexture()};let O3=O.createFramebuffer(),V3=O.createFramebuffer();this.copyTextureToTexture=function(D,K,re=null,le=null,J=0,Ee=null){Ee===null&&(J!==0?(da("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=J,J=0):Ee=0);let ke,Xe,Be,tt,nt,Je,mt,Lt,nn,Ht=D.isCompressedTexture?D.mipmaps[Ee]:D.image;if(re!==null)ke=re.max.x-re.min.x,Xe=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,tt=re.min.x,nt=re.min.y,Je=re.isBox3?re.min.z:0;else{let Li=Math.pow(2,-J);ke=Math.floor(Ht.width*Li),Xe=Math.floor(Ht.height*Li),D.isDataArrayTexture?Be=Ht.depth:D.isData3DTexture?Be=Math.floor(Ht.depth*Li):Be=1,tt=0,nt=0,Je=0}le!==null?(mt=le.x,Lt=le.y,nn=le.z):(mt=0,Lt=0,nn=0);let Bt=Re.convert(K.format),et=Re.convert(K.type),Zt;K.isData3DTexture?(_e.setTexture3D(K,0),Zt=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(_e.setTexture2DArray(K,0),Zt=O.TEXTURE_2D_ARRAY):(_e.setTexture2D(K,0),Zt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);let Mt=O.getParameter(O.UNPACK_ROW_LENGTH),di=O.getParameter(O.UNPACK_IMAGE_HEIGHT),qo=O.getParameter(O.UNPACK_SKIP_PIXELS),pi=O.getParameter(O.UNPACK_SKIP_ROWS),qa=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ht.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ht.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,tt),O.pixelStorei(O.UNPACK_SKIP_ROWS,nt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let jt=D.isDataArrayTexture||D.isData3DTexture,Di=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){let Li=pe.get(D),ei=pe.get(K),ai=pe.get(Li.__renderTarget),uf=pe.get(ei.__renderTarget);ne.bindFramebuffer(O.READ_FRAMEBUFFER,ai.__webglFramebuffer),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,uf.__webglFramebuffer);for(let Jr=0;Jr<Be;Jr++)jt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(D).__webglTexture,J,Je+Jr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(K).__webglTexture,Ee,nn+Jr)),O.blitFramebuffer(tt,nt,ke,Xe,mt,Lt,ke,Xe,O.DEPTH_BUFFER_BIT,O.NEAREST);ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||pe.has(D)){let Li=pe.get(D),ei=pe.get(K);ne.bindFramebuffer(O.READ_FRAMEBUFFER,O3),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,V3);for(let ai=0;ai<Be;ai++)jt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Li.__webglTexture,J,Je+ai):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Li.__webglTexture,J),Di?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ei.__webglTexture,Ee,nn+ai):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ei.__webglTexture,Ee),J!==0?O.blitFramebuffer(tt,nt,ke,Xe,mt,Lt,ke,Xe,O.COLOR_BUFFER_BIT,O.NEAREST):Di?O.copyTexSubImage3D(Zt,Ee,mt,Lt,nn+ai,tt,nt,ke,Xe):O.copyTexSubImage2D(Zt,Ee,mt,Lt,tt,nt,ke,Xe);ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Di?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Zt,Ee,mt,Lt,nn,ke,Xe,Be,Bt,et,Ht.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(Zt,Ee,mt,Lt,nn,ke,Xe,Be,Bt,Ht.data):O.texSubImage3D(Zt,Ee,mt,Lt,nn,ke,Xe,Be,Bt,et,Ht):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ee,mt,Lt,ke,Xe,Bt,et,Ht.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ee,mt,Lt,Ht.width,Ht.height,Bt,Ht.data):O.texSubImage2D(O.TEXTURE_2D,Ee,mt,Lt,ke,Xe,Bt,et,Ht);O.pixelStorei(O.UNPACK_ROW_LENGTH,Mt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,di),O.pixelStorei(O.UNPACK_SKIP_PIXELS,qo),O.pixelStorei(O.UNPACK_SKIP_ROWS,pi),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qa),Ee===0&&K.generateMipmaps&&O.generateMipmap(Zt),ne.unbindTexture()},this.initRenderTarget=function(D){pe.get(D).__webglFramebuffer===void 0&&_e.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?_e.setTextureCube(D,0):D.isData3DTexture?_e.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?_e.setTexture2DArray(D,0):_e.setTexture2D(D,0),ne.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,ne.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var U0={type:"change"},Rd={type:"start"},F0={type:"end"},uu=new Sr,N0=new ni,H5=Math.cos(70*xe.DEG2RAD),Sn=new I,ci=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Cd=1e-6,fu=class extends El{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ir.ROTATE,MIDDLE:Ir.DOLLY,RIGHT:Ir.PAN},this.touches={ONE:Dr.ROTATE,TWO:Dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new $e,this._lastTargetPosition=new I,this._quat=new $e().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ba,this._sphericalDelta=new ba,this._scale=1,this._panOffset=new I,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new I,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X5.bind(this),this._onPointerDown=W5.bind(this),this._onPointerUp=q5.bind(this),this._onContextMenu=Q5.bind(this),this._onMouseWheel=j5.bind(this),this._onKeyDown=K5.bind(this),this._onTouchStart=J5.bind(this),this._onTouchMove=$5.bind(this),this._onMouseDown=Y5.bind(this),this._onMouseMove=Z5.bind(this),this._interceptControlDown=e_.bind(this),this._interceptControlUp=t_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(U0),this.update(),this.state=Nt.NONE}update(e=null){let t=this.object.position;Sn.copy(t).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ci:i>Math.PI&&(i-=ci),s<-Math.PI?s+=ci:s>Math.PI&&(s-=ci),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(uu.origin.copy(this.object.position),uu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uu.direction))<H5?this.object.lookAt(this.target):(N0.setFromNormalAndCoplanarPoint(this.object.up,this.target),uu.intersectPlane(N0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Cd||this._lastTargetPosition.distanceToSquared(this.target)>Cd?(this.dispatchEvent(U0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ci/60*this.autoRotateSpeed*e:ci/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Sn.setFromMatrixColumn(t,0),Sn.multiplyScalar(-e),this._panOffset.add(Sn)}_panUp(e,t){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(t,1):(Sn.setFromMatrixColumn(t,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(e),this._panOffset.add(Sn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new fe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function W5(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function X5(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function q5(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(F0),this.state=Nt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Y5(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ir.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Nt.DOLLY;break;case Ir.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}break;case Ir.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Rd)}function Z5(n){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function j5(n){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(n.preventDefault(),this.dispatchEvent(Rd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(F0))}function K5(n){this.enabled!==!1&&this._handleKeyDown(n)}function J5(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Dr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Nt.TOUCH_ROTATE;break;case Dr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case Dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Nt.TOUCH_DOLLY_PAN;break;case Dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Rd)}function $5(n){switch(this._trackPointer(n),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Nt.NONE}}function Q5(n){this.enabled!==!1&&n.preventDefault()}function e_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zl=new I;function Oi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zl.copy(e),zl[i]=0,zl.normalize();let c=.5*o/(o+a),h=1-zl.angleTo(n)/l;return Math.sign(zl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var So=class n extends ii{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,y=new I,g=.5/o;for(let f=0,_=0;f<u.length;f+=3,_+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/m)){case 0:y.set(1,0,0),d[_+0]=Oi(y,c,"z","y",r,i),d[_+1]=1-Oi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[_+0]=1-Oi(y,c,"z","y",r,i),d[_+1]=1-Oi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[_+0]=1-Oi(y,c,"x","z",r,e),d[_+1]=Oi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[_+0]=1-Oi(y,c,"x","z",r,e),d[_+1]=1-Oi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[_+0]=1-Oi(y,c,"x","y",r,e),d[_+1]=1-Oi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[_+0]=Oi(y,c,"x","y",r,e),d[_+1]=1-Oi(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function ka(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=z0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][p]);let m=z0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function z0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new rt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,d=h.count;p<d;p++)for(let m=0;m<t;m++){let y=h.getComponent(p,m);a.setComponent(p+u,m,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Bl=.427792,Id=3,du=67,Ua=89,Pd=97,To=new I(-2.354,Bl+.0173,-1.629),B0=new $e().setFromEuler(new kt(-Math.PI/2,Math.PI-.15,0,"YXZ")),Dd=new I(-2.274,Bl+38e-5,-1.461),Ld=new $e().setFromEuler(new kt(-Math.PI/2,Math.PI+.66,0,"YXZ")),kr={black:{id:Id,x:-2.22,z:-1.654,angle:.206,ink:"#1e2230"},burgundy:{id:du,x:-2.248,z:-1.667,angle:.246,ink:"#652038"}};function Ol(n){return new I(n.x-.074*Math.sin(n.angle),Bl+.0056,n.z-.074*Math.cos(n.angle))}function O0(n,e){if(e===Pd){let t=n.attributes.position;n.setIndex(Array.from(n.index.array).filter(i=>t.getX(i)<-2.6))}return e!==Id&&e!==du&&e!==Ua}function V0(n){let e=new Map;function t(s,r,o="pad"){let a=o+s;e.has(a)||e.set(a,{id:s,object:o,pieces:[]}),e.get(a).pieces.push(r.index?r.toNonIndexed():r)}function i(s,r,o,a,l){let c=new So(o,r,a,2,l);t(Pd,c.rotateY(-.15).translate(To.x,Bl+s+r/2,To.z))}i(0,.015,.1,.114,65e-5),i(.015,.0017,.0999,.1139,24e-5),i(.0167,6e-4,.1,.114,16e-5);for(let[s,{id:r,x:o,z:a,angle:l}]of Object.entries(kr)){let h=function(p,d){let m=d.map(([g,f])=>new fe(f*.001,g*.001)),y=new fo(m,32);t(p,y.rotateX(Math.PI/2).rotateY(l).translate(o,c,a),s)},c=Bl+.0056;h(r,[[-58,5.3],[-57.6,5.5],[54,5.5],[65,5.3],[67,5.1],[67,0]]),h(Ua,[[-74,0],[-73.6,.5],[-71,.72],[-70.7,1.34],[-60,5.22],[-59.2,5.6],[-58.2,5.6],[-58,5.3]]),h(Ua,[[34,5.45],[34.2,5.6],[35.7,5.6],[35.9,5.45]]),h(Ua,[[64,5.24],[64.3,5.6],[66,5.6],[66.5,5.2],[67,3.85],[70,3.85],[70.4,3.5],[70.4,0]]);let u=new So(.0026,.0011,.027,2,5e-4);t(Ua,u.rotateX(.055).translate(0,.00655,.0515).rotateY(l).translate(o,c,a),s)}return Array.from(e.values(),({id:s,object:r,pieces:o})=>{let a=ka(o),l=a.attributes.normal,c=new rt(new Float32Array(l.count*3),3);for(let p=0;p<l.count;p++){let d=Math.max(0,l.getY(p)),m=Math.max(0,.6*l.getY(p)+.8*l.getZ(p)),y=xe.smoothstep(-a.attributes.position.getX(p),2.31,2.403);c.setXYZ(p,.22+.17*d,(.22+.74*y)*m,.13+.11*d)}a.setAttribute("incident",c),a.setAttribute("lightuv",new rt(new Float32Array(l.count*2),2));let h=n[s];if(s===du){let{vertexShader:p,fragmentShader:d,side:m,uniforms:y}=n[Id];h=new Ne({vertexShader:p,fragmentShader:d,side:m,uniforms:{...y,base:n[du].uniforms.base}})}let u=new Oe(a,h);return u.name=s===Pd?"Family | Notepad":"Family | Pens",u.userData.group=7,u.userData.stationery=r,u.userData.brass=s===Ua,u})}var kd="Merry Christmas! :-) Love, Dad",Ud=["M566 888 Q595 819 628 741","M567 781 C585 731 723 700 713 772 C700 863 560 925 546 881 Q543 869 569 862","M762 816 C747 794 703 829 695 860 C686 900 739 850 767 804 Q715 930 809 832","M851 811 C828 790 779 853 796 869 C824 893 925 687 894 704 C876 717 813 894 862 861 Q887 842 902 819"],n_=["M211 224 C183 241 211 264 245 228 C282 189 306 120 311 133 C319 147 262 311 251 304 C244 299 350 144 381 147 C402 149 335 295 347 289 Q421 163 459 139 C476 128 464 159 452 185 C418 258 401 346 464 275","M454 287 C478 275 519 230 493 231 C462 229 421 346 509 277 L548 229 Q552 231 525 297 C557 237 583 215 582 240 Q579 264 610 237 L621 222 Q629 220 599 294 C613 262 660 200 654 234 Q650 260 689 224","M690 222 C678 254 660 297 685 283 Q709 267 735 219 C714 275 679 394 649 364 C627 341 715 303 771 257","M251 398 C287 353 260 322 201 351 C115 392 60 522 143 528 Q197 534 255 458","M230 495 C277 436 338 334 315 341 C292 344 245 467 232 518 C258 473 307 411 284 477 C266 530 301 507 326 477 L354 436 Q358 435 329 508 C350 471 392 402 386 443 Q384 470 427 436","M427 435 Q386 523 429 494 C460 472 490 410 493 432 C493 447 466 434 479 465 C502 509 454 515 451 492 Q474 503 513 467 Q548 428 582 367 C570 383 504 536 556 494 Q580 478 609 431 Q617 419 585 503 C615 450 654 397 631 463 L618 496 C650 435 694 397 668 459 Q642 529 705 460","M760 440 C760 405 711 434 698 475 C685 517 731 486 762 425 Q713 550 798 449 C822 422 829 413 833 422 C834 436 805 430 819 458 C846 509 786 500 792 481 Q807 490 841 468","M441 399 l4 -7","M508 427 Q558 416 616 416","M911 339 Q896 390 874 451","M864 483 q6 -8 4 0 q-3 6 -6 1","M453 606 c9 -10 10 6 2 7 q-8 0 -2 -7","M447 651 c9 -11 11 6 3 7 q-9 1 -3 -7","M483 629 l47 -3","M552 570 C599 594 586 659 540 684","M178 848 C212 855 319 735 265 741 C223 746 234 859 169 900 Q136 920 156 893 C195 847 259 928 315 885","M332 835 C302 804 256 919 311 883 C338 862 340 824 321 827 Q316 846 361 826 Q348 883 355 893 C363 903 420 813 405 818 Q393 846 428 846 C475 827 460 796 432 833 C400 876 418 922 482 856","M487 878 Q490 898 466 920",...Ud];function Nd(){let n=document.createElement("canvas");n.width=1e3,n.height=1140;let e=n.getContext("2d"),t=document.createElementNS("http://www.w3.org/2000/svg","path"),i=[],s=0,r;for(let h of n_){t.setAttribute("d",h);let u=t.getTotalLength(),p=Math.ceil(u/2),d=[];for(let f=0;f<=p;f++)d.push(t.getPointAtLength(u*f/p));let m=d[0],y=r?Math.hypot(r.x-m.x,r.y-m.y):0,g=s+Math.min(370,60+y*.45);s=g+Math.max(62,u*.91),i.push({start:g,end:s,points:d}),r=d[p]}let o=0,a=0;function l(h){e.clearRect(0,0,1e3,1140),e.lineCap="round",e.strokeStyle=h,o=a=0}function c(h){for(;o<i.length;){let{start:u,end:p,points:d}=i[o],m=d.length-1;if(h<u){let g=i[o-1],f=g?g.points.at(-1):d[0],_=d[0],x=Math.max(0,(h-(g?.end||0))/(u-(g?.end||0))),v=x*x*(3-2*x),M=Math.sin(Math.PI*x);return{x:f.x+(_.x-f.x)*v,y:f.y+(_.y-f.y)*v-13*M,lift:M}}let y=Math.min(m,Math.floor(m*(h-u)/(p-u)));for(;a<y;){let g=d[a++],f=d[a];e.lineWidth=6.2+1.1*(f.y-g.y)+.38*Math.sin(a*.21),e.beginPath(),e.moveTo(g.x,g.y),e.lineTo(f.x,f.y),e.stroke()}if(y<m)return{x:d[a].x,y:d[a].y,lift:0};o++,a=0}return{x:r.x,y:r.y,lift:0}}return{sheet:n,trace:c,reset:l,duration:s}}var Fd=`varying vec3 p;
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
`;var $s=n=>document.getElementById(n),zd=xe.smootherstep,G0=`
 varying vec3 p;
 varying vec3 n;
 void main(){
   p=position;n=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;function H0({camera:n,renderer:e,meshes:t,stop:i,freeze:s,queue:r,reduce:o,night:a}){let l=$s("note"),c=$s("noteActions"),h=$s("writeAgain"),u=t.filter($=>$.userData.stationery),p=new ts,d=new ys,m=new wt(4,4,{generateMipmaps:!0,minFilter:Mn,depthBuffer:!1}),y={value:0},g=new Oe(new Rt(2,2),new Ne({uniforms:{photo:{value:m.texture},lift:y},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D photo;uniform float lift;varying vec2 st;
     void main(){
       vec3 room=textureLod(photo,st,4.4*lift).rgb;
       float edge=dot(st-.5,st-.5);
       gl_FragColor=vec4(room*mix(1.,.52-.55*edge,lift),1.);
     }`}));g.frustumCulled=!1,g.renderOrder=-10,p.add(g);let f=new I,_=new I,x=new I(0,1,0),v=new Jt(document.createElement("canvas"));v.generateMipmaps=!1,v.minFilter=dn;let M={};for(let $ of u){let ee=$.userData.stationery,ie=kr[ee],ne=ie?Ol(ie):To,me=ie?new $e().setFromEuler(new kt(Math.PI/2,ie.angle,0,"YXZ")):B0;if(!M[ee]){let Ye=new _n;M[ee]={group:Ye,anchor:ne,rotation:me},p.add(Ye)}let pe=$.geometry.clone().translate(-ne.x,-ne.y,-ne.z).applyQuaternion(me.clone().invert()).scale(1e3,1e3,1e3),_e=new Ne({vertexShader:G0,fragmentShader:Fd,defines:ie?{}:{PAPER:1},uniforms:{ink:{value:v},nib:{value:f},axis:{value:_},night:a,gold:{value:$.userData.brass?1:0},finish:{value:ee==="burgundy"?new I(.54,.12,.235):new I(.094,.105,.128)}}});M[ee].group.add(new Oe(pe,_e))}let S=new Jt(document.createElement("canvas"));S.anisotropy=4;let E=new Rt(100,114,16,16),T=E.attributes.position;for(let $=0;$<T.count;$++){let ee=Math.max(0,(T.getX($)-T.getY($)-72)/35);T.setZ($,2.8*ee*ee)}E.computeVertexNormals();let b=new Ne({vertexShader:G0,fragmentShader:Fd,defines:{PAPER:1,LOOSE:1},uniforms:{ink:{value:S},night:a,lift:y}}),w=new Oe(E,b);w.position.copy(Dd),w.quaternion.copy(Ld),w.scale.setScalar(.001),w.name="Family | Christmas note",w.visible=!1,u.find($=>$.userData.stationery==="pad").add(w);let C=new Oe(E,b);M.sheet={group:C,anchor:Dd,rotation:Ld},p.add(C);let P=M.pad.group.children[0].material.uniforms.ink,k="dox16.christmasNote.pen",F,L,N,z,H,W,V,B,X,oe,de,j=!1;function te(){let $=S.image;$.width=F.sheet.width,$.height=F.sheet.height,$.getContext("2d").drawImage(F.sheet,0,0),S.needsUpdate=!0,j=!0}try{let $=localStorage.getItem(k);Object.hasOwn(kr,$)&&(F=Nd(),F.reset(kr[$].ink),F.trace(1/0),te(),w.visible=!0)}catch{}function Q($=!1){F??=Nd(),v.image=F.sheet,F.reset(kr[L].ink),v.needsUpdate=!0,B=!1,X=!1,H=!0,de=0,N=$?F.duration+950:0,h.disabled=!1,h.textContent="Finish now",$s("noteText").textContent=""}function Me($="black"){if(!l.open){i(),oe=$==="sheet",L=$==="pad"?"black":$;for(let[ee,{group:ie}]of Object.entries(M))ie.visible=ee===L||!oe&&ee==="pad";for(let ee of u)ee.visible=!M[ee.userData.stationery].group.visible;w.visible=!1,V=o.matches?1:0,W=!1,z=!0,h.hidden=oe,oe?(X=!0,H=!0,$s("noteText").textContent=kd):(P.value=v,Q(o.matches)),document.body.classList.add("writing"),l.showModal(),$s("putNoteBack").focus({preventScroll:!0})}}function we(){if(l.open){for(let $ of u)$.visible=!0;w.visible=j,y.value=0,document.body.classList.remove("writing"),l.close(),m.setSize(4,4),r()}}function ze(){if(!W){if(o.matches){we();return}B&&!oe&&(P.value=null,C.visible=!0),W=!0,h.disabled=!0}}$s("pickPen").onclick=()=>Me(),$s("putNoteBack").onclick=ze,h.onclick=()=>{X?Q():N=F.duration+950},l.oncancel=$=>{$.preventDefault(),ze()};function Ue($,ee,ie,ne){let{anchor:me,group:pe}=$,_e=me.clone().project(n),Ye=-me.clone().applyMatrix4(n.matrixWorldInverse).z,je=innerHeight*n.projectionMatrix.elements[5]/(2e3*Math.max(.03,Ye)),U=y.value;pe.position.set(_e.x*innerWidth/2,_e.y*innerHeight/2,0).lerp(ee,U),pe.position.y+=innerHeight*.06*Math.sin(Math.PI*U),pe.quaternion.copy(n.quaternion).invert().multiply($.rotation).slerp(ie,U),pe.scale.setScalar(xe.lerp(je,ne,U))}function O($){if(z){let R=Math.min(1600,Math.ceil(innerWidth*e.getPixelRatio()));m.setSize(R,Math.max(1,Math.round(R*innerHeight/innerWidth))),s(m);let Z=innerWidth/2,ae=innerHeight/2;Object.assign(d,{left:-Z,right:Z,bottom:-ae,top:ae,near:1,far:1e4}),d.position.z=5e3,d.updateProjectionMatrix(),z=!1,H=!0}if(X&&!oe&&!W&&(de+=$,de>=2.5&&(ze(),!l.open))||!H&&X&&!W&&V===1)return;if(H=!1,V=xe.clamp(V+$*(W?-1.55:1.8),0,1),W&&V===0){we();return}y.value=zd(V,0,1);let ee=c.getBoundingClientRect().top,ie=new $e().setFromEuler(new kt(-.145,.028,.034));if(oe){let R=Math.min(innerWidth/112,Math.max(1,ee-30)/128,7.8);Ue(M.sheet,new I(0,(innerHeight-ee)*.5,0),ie,R),e.render(p,d);return}V===1&&!X&&!W&&(N+=$*1e3);let ne=N-170,me=F.trace(Math.max(ne,0));if(!B&&ne>=F.duration){B=!0,te();try{localStorage.setItem(k,L)}catch{}}X||(v.needsUpdate=!0);let pe=zd(ne-F.duration,100,760),_e=Math.min(innerWidth/(114+24*pe),Math.max(1,ee-30)/128,7.8),Ye=new I(-13*_e*pe,(innerHeight-ee)*.5,0);if(Ue(M.pad,Ye,ie,_e),C.visible){Ue(M.sheet,Ye,ie,_e);let R=Math.sin(Math.PI*y.value);C.position.y+=10*_e*R,C.position.z+=_e*(.3+28*R)}f.set(me.x/10-50,57-me.y/10,me.lift*4+8*(1-zd(ne,-170,0))),f.lerp(new I(60,-54,6),pe),f.z+=Math.sin(pe*Math.PI)*18,_.set(.65-.0019*f.x,-.29+.0015*f.y+.04*Math.sin(ne*.002),.74).lerp(new I(.09,.595,.798),pe).normalize();let je=new $e().setFromUnitVectors(x,_);je.multiply(new $e().setFromAxisAngle(x,Math.PI-.4));let U=f.clone().multiplyScalar(_e).applyQuaternion(ie).add(Ye);Ue(M[L],U,ie.clone().multiply(je),_e),e.render(p,d),!X&&pe===1&&V===1&&(X=!0,h.textContent="Write again",$s("noteText").textContent=kd)}return{sheet:w,open:Me,close:we,paint:O,resize(){z=!0},get active(){return l.open}}}function X0(){let n=new I(-5.419,1.49,-3.376),e=new I(-5.675,1.492,-3.985),t=new Ge().lookAt(n,e,new I(0,1,0));return[n.toArray(),new $e().setFromRotationMatrix(t).toArray(),.394]}function s_(n){let e=n.sampleRate,t=n.createBuffer(1,Math.ceil(3.5*e),e),i=t.getChannelData(0),s=[[491,.057,.44],[968,.125,.54],[970.1,.057,.46],[1166,.042,.35],[1453,.026,.27],[1987,.091,.32],[1991,.046,.29],[2634,.042,.17],[3075,.056,.12],[3907,.035,.087],[4876,.021,.057],[6251,.016,.027]];for(let[r,o,a]of s){let l=2*Math.PI*r/e,c=Math.exp(-1/(e*a)),h=Math.min(i.length,Math.ceil(e*a*8)),u=o;for(let p=0;p<h;p++,u*=c)i[p]+=u*Math.sin(p*l)}for(let r=0;r<e*.04;r++){let o=r/e;i[r]+=(.073*Math.sin(2*Math.PI*338*o)+.1*(Math.random()-.5))*Math.exp(-o/.005),i[r]*=Math.min(1,o/.0012)}for(let[r,o]of[[.011,.14],[.019,-.091],[.032,.073],[.057,.045]]){let a=Math.round(r*e);for(let l=i.length-1;l>=a;l--)i[l]+=o*i[l-a]}for(let r=1;r<e*.04;r++)i[i.length-r]*=r/(e*.04);return t}var bs,W0,Vl=new Set;async function q0(){(!bs||bs.state==="closed")&&(bs=new AudioContext({latencyHint:"interactive"}),W0=s_(bs)),bs.state!=="running"&&await bs.resume();let n=bs.createBufferSource(),e=bs.createGain();e.gain.value=.74;let t=bs.currentTime;if(Vl.size>=3){let s=Vl.values().next().value;s.level.gain.setTargetAtTime(0,t,.009),s.source.stop(t+.06),Vl.delete(s)}let i={source:n,level:e};Vl.add(i),n.buffer=W0,n.connect(e).connect(bs.destination),n.onended=()=>Vl.delete(i),n.start(t)}function Y0(n,e){let t=e.filter(f=>f.name==="Kitchen | Ships bell"),i=e.filter(f=>f.isMesh&&f.userData.group<=10&&!f.material.transparent&&!t.includes(f)),s=new Dn,r=new I(-5.686044,1.478,-3.98525),o=new I,a=t.map(({geometry:f,material:_})=>{let{position:x,normal:v}=f.attributes,M=_.uniforms.id.value===89,S=[];for(let E=0;E<x.count;E++){let T=x.getX(E),b=x.getY(E);if(x.getZ(E)<-4.04||!M&&b>1.534)continue;let A=M?b<1.46:b<1.44;S.push({i:E,x:T,y:b,nx:v.getX(E),ny:v.getY(E),tongue:A})}return f.boundingSphere.radius+=.04,x.setUsage(Lr),v.setUsage(Lr),{p:x,n:v,vertices:S}});function l(f){if(n.position.y>2.75||n.position.z<-4.11)return!1;function _(E,T){s.setFromCamera({x:E*2/innerWidth-1,y:1-T*2/innerHeight},n);let b=s.intersectObjects(t,!1)[0];if(!b)return!1;s.far=b.distance-5e-4;let w=s.intersectObjects(i,!1).length>0;return s.far=1/0,!w}if(_(f.clientX,f.clientY))return!0;let x=innerHeight*n.projectionMatrix.elements[5]/(2*r.distanceTo(n.position));if(f.pointerType!=="touch"||x*.1>60)return!1;o.copy(r).project(n);let v=(1+o.x)*innerWidth/2-f.clientX,M=(1-o.y)*innerHeight/2-f.clientY,S=Math.min(1,10/Math.max(1,Math.hypot(v,M)));return _(f.clientX+v*S,f.clientY+M*S)}let c=null,h=1,u=0,p=0,d,m;function y(){d=u,m=p,h=-h,c=performance.now()}function g(f){if(c===null)return!1;let _=Math.max(0,(f-c)/1e3);_>=1.9?(c=null,u=p=0):(u=Math.exp(-3.6*_)*(d*Math.cos(12*_)+h*.2*Math.sin(12*_)),p=Math.exp(-4.2*_)*(m*Math.cos(18*_)+h*.42*Math.sin(18*_)));let x=Math.cos(u),v=Math.sin(u),M=Math.cos(p),S=Math.sin(p);for(let{p:E,n:T,vertices:b}of a){for(let{i:w,x:A,y:C,nx:P,ny:k,tongue:F}of b){let L=F?M:x,N=F?S:v,z=A-r.x,H=C-1.5444;E.setX(w,A+(L-1)*z-N*H),E.setY(w,C+N*z+(L-1)*H),T.setX(w,L*P-N*k),T.setY(w,N*P+L*k)}E.needsUpdate=T.needsUpdate=!0}return!0}return{hit:l,swing:y,update:g}}function Z0(n,e,[t,i,s]){let r=e.getBoundingClientRect(),o=Math.min(r.height,r.width/1.5),a=n.clientX-r.left-r.width/2,l=n.clientY-r.top-r.height/2;if(Math.abs(a)>.75*o||Math.abs(l)>.5*o)return!1;let c=new $e().fromArray(i).invert(),h=new I(-5.686044,1.48,-3.98525).sub(new I().fromArray(t)).applyQuaternion(c),u=-.5*o/(Math.tan(s/2)*h.z),p=a-h.x*u,d=l+h.y*u,m=(y,g,f)=>Math.hypot(p/Math.max(11,u*g),(d-y*u)/Math.max(14,u*f))<=1;return m(-.027,.029,.053)||m(.022,.052,.025)||m(.05,.013,.018)}function j0(){let n=new I(-6.43,.936,-7.39),e=new I(-6.598,.804,-8.15),t=new Ge().lookAt(n,e,new I(0,1,0));return[n.toArray(),new $e().setFromRotationMatrix(t).toArray(),.528]}function Bd(n,e,t,i,s,r,o){let a=new vs,l=n/2,c=e/2;return a.moveTo(-l+t,-c),a.lineTo(l-t,-c).quadraticCurveTo(l,-c,l,-c+t),a.lineTo(l,c-t).quadraticCurveTo(l,c,l-t,c),a.lineTo(-l+t,c).quadraticCurveTo(-l,c,-l,c-t),a.lineTo(-l,-c+t).quadraticCurveTo(-l,-c,-l+t,-c),{shape:a,project(h,u){let p=xe.clamp(.5+h/n,0,1),d=xe.clamp(.5-u/e,0,1);return[0,1].map(m=>(1-d)*((1-p)*i[m]+p*s[m])+d*((1-p)*o[m]+p*r[m]))}}}function K0(n,e,t){let i=new vs,s=.098;for(let r of t){let o=r.map((a,l)=>s*(l%2?e-a:a-n));o.length===2&&i.moveTo(...o),o.length===4&&i.quadraticCurveTo(...o),o.length===6&&i.bezierCurveTo(...o)}return i.closePath(),{shape:i,project:(r,o)=>[992+n+r/s,688+e-o/s]}}function r_(){return K0(210,1164,[[68,998],[40,906,91,945,124,951],[141,954,159,935,216,939],[281,942,300,976,325,983],[354,990,392,973,396,1004],[397,1016,376,1034,376,1049],[407,1152,324,1366,252,1390],[233,1399,177,1375,105,1373],[56,1369,22,1291,22,1170],[22,1095,33,1053,68,998]])}function o_(){return K0(376,447,[[307,171],[301,122,284,77],[399,29,396,84,434,136],[450,143,465,144],[554,31,563,20,673,26],[683,151,572,137,558,186],[582,194,604,207],[749,138,760,391,684,516],[635,469,673,401,680,317],[668,335,646,390],[631,475,582,557,532,619],[531,672,490,715,512,789],[521,826,528,851,515,871],[422,800,385,771,420,692],[366,703,303,693],[282,727,319,762],[247,744,265,674],[229,649,201,607],[175,715,29,680,20,639],[23,613,83,610,111,584],[129,553,147,519,178,500],[156,351,243,227,307,171]])}function a_(){let n=new Rt(2,2,40,40),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t),s=e.getY(t),r=i*Math.sqrt(1-s*s/2),o=s*Math.sqrt(1-i*i/2);e.setXYZ(t,18.8*r,26.4*o,9.2*Math.sqrt(Math.max(0,1-r*r-o*o))-.15)}return n.rotateZ(-.47).translate(3.1,2.1,0),n.computeVertexNormals(),n}function l_(n,e,t){let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d");s.translate(128,128),s.scale(2,-2),s.rotate(e),s.beginPath();for(let a of n.getPoints(10))s.lineTo(a.x,a.y);s.closePath(),s.shadowColor="rgba(25,15,10,.46)",s.shadowOffsetX=t*.56,s.shadowOffsetY=t,s.shadowBlur=t*1.8,s.fill();let r=new es({map:new Jt(i),transparent:!0,depthWrite:!1}),o=new Oe(new Rt(128,128),r);return o.rotation.z=-e,o}function c_(n,e){return new Ne({uniforms:{faces:{value:e},isNight:n.isNight,secondary:n.secondary,bathPlane:n.bathPlane},vertexShader:`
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
      }`})}function J0(n,e){let t=c_(n,e);function i(s,{shape:r,project:o},a,l,c,h,u){let d=new ho(r,{depth:h-.86,curveSegments:9,bevelThickness:.43,bevelSize:.43,bevelSegments:3});d.translate(0,0,.43);function m(g){let{position:f,uv:_}=g.attributes;for(let x=0;x<f.count;x++){let[v,M]=o(f.getX(x),f.getY(x));_.setXY(x,v/e.image.width,M/e.image.height)}return new Oe(g,t)}let y=m(d);return y.name="Kitchen | "+s,y.userData.group=8,y.position.set(a,l,-8.15225),y.rotation.z=xe.degToRad(c),y.scale.setScalar(.001),y.add(l_(r,y.rotation.z,h)),u&&y.add(m(u.translate(0,0,h))),y}return[i("YAY! SCIENCE!",Bd(86,49,2.5,[425,30],[960,712],[571,1007],[34,319]),-6.818,.901,-23,2.5),i("Sea turtle photograph",Bd(85,59,1,[1025,60],[1880,25],[1928,619],[1060,663]),-6.52,.854,5,3.3),i("YAY! GEEKS!",Bd(88,49,2.6,[26,1164],[928,1076],[970,1588],[62,1679]),-6.735,.708,11,2.5),i("Pink owl",r_(),-6.667,.768,19,3.1),i("Spotted turtle",o_(),-6.414,.747,-12,5.5,a_())]}var $0="Do your homework! - Dad";function Q0(){let n=new I(-5.394,1.363,-3.375),e=new I(-5.787,1.343,-4.046),t=new Ge().lookAt(n,e,new I(0,1,0));return[n.toArray(),new $e().setFromRotationMatrix(t).toArray(),.354]}function h_(){let n=document.createElement("canvas");n.width=1360,n.height=1560;let e=n.getContext("2d");e.scale(2,2),e.fillStyle="#fff",e.fillRect(0,0,680,780),e.translate(41,35),e.scale(.88,.88),e.strokeStyle="#172479",e.lineCap="round",e.lineJoin="round";function t(r,o=6.8){e.lineWidth=o,e.stroke(new Path2D(r))}function i(r,o,a){e.save(),e.translate(r,o),e.scale(.456,.456),e.translate(-545,-882);for(let l of Ud.slice(0,a))t(l,15.2);e.restore()}i(125,236,2),t("M246 192 C229 174 195 237 224 232 C244 228 262 178 239 194 Q240 208 263 198"),t("M315 187 C302 207 288 253 332 203 L344 184 C331 217 304 290 285 272 C269 255 339 222 359 199"),t("M385 185 C365 170 336 235 368 224 C389 217 395 173 377 186 Q380 201 403 190"),t("M409 183 C383 234 403 239 435 189 L440 181 Q418 242 458 199"),t("M464 181 Q457 204 449 221 C459 201 483 166 486 182 Q485 196 504 182"),t("M95 376 C109 343 151 275 133 292 C123 300 102 351 94 378 C115 343 148 319 131 356 Q119 390 156 354"),t("M181 334 C165 319 130 390 166 374 C184 366 195 323 176 334 Q172 348 202 338"),t("M205 332 L191 373 C217 330 241 312 219 370 C248 319 267 318 252 355 Q243 383 281 348"),t("M278 353 C311 352 317 318 294 331 C271 345 269 398 328 341"),t("M334 328 Q315 401 352 343 L361 327 C344 383 373 366 390 326 Q392 343 411 331"),t("M433 325 C415 306 382 374 415 362 C433 354 445 313 425 324 Q429 337 455 325"),t("M460 322 Q453 343 445 361 C463 329 480 305 483 321 Q484 334 497 322"),t("M493 358 C508 324 543 260 529 274 C519 281 501 336 492 357 M499 344 Q514 326 536 315 M509 336 Q522 373 548 344"),t("M585 273 C581 290 573 315 566 330 M559 351 q-3 6 1 3 l2 -4",7.4),t("M328 517 Q343 516 361 514",6.4),i(384,535,4);let s=new Jt(n);return s.anisotropy=4,s}function em(n,e){let{position:t,normal:i,uv:s}=n.attributes;for(let r=0;r<t.count;r++)t.getY(r)>1.28&&t.getZ(r)>-4.046&&i.getZ(r)>.99?s.setXY(r,1024*(t.getX(r)+5.793249)/.067361,1024*(t.getY(r)-1.28122)/.077083):s.setXY(r,0,0);e.uniforms.image.value=h_()}var Vd=Math.PI/180,tm=6378137*Math.cos(47.63913*Vd),nm=n=>Math.asinh(Math.tan(n*Vd));function sm(n,e){return{x:10.53-tm*(nm(n)-nm(47.63913)),z:-21.76+tm*Vd*(e-122.3307)}}var rs=sm(47+37/60+44.353/3600,122+20/60+19.456/3600),Ur={x:rs.x-3.38,z:rs.z-19},ss=[[38,17.546,5.286],[38,10.149,5.708],[38,2.753,6.13],[37,55.356,6.551],[37,47.959,6.973]].map(([n,e,t])=>sm(47+n/60+e/3600,122+20/60+t/3600)),Gl=(ss[4].z-ss[0].z)/(ss[4].x-ss[0].x),mu=n=>ss[0].z+(n-ss[0].x)*Gl,St=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},u_=[-1.17,-.88,-.56,-.27,0];function f_(n){let e=u_.filter(s=>n>=s).length,t=e===5&&n<60,i=t?1:4;return{clicks:e,yellow:t,flash:1-St(.12,.32,(n%i+i)%i)}}var Nr=22,Hl=298,pu=-236,d_=[[147,690.84,mu(690.84)+32,3.6,3.6*Gl],[210,918,411,3.35,1.95],[258,1067,516,3.12,2.27],[275,1117,563,2.05,1.47],[284,1132,571,1.12,-.18],[290,Ur.x,Ur.z+6,0,-1.18],[Hl,Ur.x,Ur.z,0,0]],p_=[[pu,Ur.x,Ur.z,0,0],[-223,Ur.x-1.25,Ur.z-16,-3*1.25/13,-2.39],[-207,1119,502,-2.32,-2.67],[-155,955,395,-3.45,-1.32],[-80,700,mu(700)+32,-3.65,-3.65*Gl],[2,372,mu(372)+32,-4,-4*Gl]];function im(n,e){let t=1;for(;t<e.length-1&&e[t][0]<n;)t++;let i=e[t-1],s=e[t],r=s[0]-i[0],o=Math.max(0,Math.min(1,(n-i[0])/r));function a(m){let y=i[m],g=s[m],f=i[m+2],_=s[m+2],x=(g-y)/r,v=3*x-2*f-_,M=f+_-2*x;return[y+r*o*(f+o*(v+o*M)),f+o*(2*v+3*o*M)]}let[l,c]=a(1),[h,u]=a(2),p=Math.hypot(c,u),d=p<1e-4?Math.PI/2:Math.atan2(-u,c);return{x:l,z:h,yaw:d,speed:p,height:0,angle:.003*p,bank:0,foam:0,visibility:1}}function m_(n,e){if(e&&n<=2)return im(n,p_);if(!e&&n>=147)return im(n,d_);let t=n-Nr,i,s,r,o,a,l,c;if(e){let d=Math.min(20,t+20),m=Math.max(0,t);i=372-4*d-.625*d*d-29*m-5*(m-5*(1-Math.exp(-m/5))),a=4+1.25*d+5*(1-Math.exp(-m/5)),s=3.55*(m-1.6*(1-Math.exp(-m/1.6))),o=.012+.066*St(1,6,d)-.046*St(8,14,d)+.088*St(-3,2,t),l=St(4,12,a)*(1-St(0,.36,m)),r=-.15*St(9,24,t),c=1-St(42,60,t)}else{let d=Math.max(0,t),m=Math.max(0,-t);i=31-28*m-.075*m*m+3.6*d+24.4*8.6*(1-Math.exp(-d/8.6)),a=3.6+24.4*Math.exp(-d/8.6)+.15*m,s=1.73*(m-1.8*(1-Math.exp(-m/1.8)))+.011*m*m,o=-.034+.105*St(-5,0,t)-.06*St(0,5,t),l=St(-.27,.08,t)*St(4,19,a),r=.1*St(9,27,m),c=St(-32,-14,n)}let h=Math.max(0,-i-300),u=mu(i)+32+18e-5*h*h,p=(e?Math.PI:0)-Math.atan(Gl-36e-5*h);return{x:i,z:u,speed:a,yaw:p,angle:o,bank:r,height:s,foam:l,visibility:c}}var Xn=3,g_=[{z:66,period:550,power:1},{offset:36,z:111,v:-2.28,period:876,power:.6},{offset:-358,z:180,v:2.68,period:748,power:.47},{offset:-113,z:51,v:2.32,period:785,power:.68}],Od=[{unit:2,v:3.32,jetStern:5.74},{unit:9,v:-3.39,jetStern:6.83},{unit:0,v:3.38,jetStern:0}];function x_(n,e,t){let i=e?.unit===9?1:0,s=Od[i].v,r=s>0?-494:1030,o=e?-4.17-s*15:-46,a=n-(e?.at??0)+(o-r)/s,l=Math.floor(a/t),c=Od[(i+l)%Od.length];return{...c,x:(c.v>0?-494:1030)+c.v*(a%t)}}function v_(n,e=null,t=!1,i=null){return g_.map(({offset:s,z:r,v:o,period:a,power:l},c)=>{if(c===0){let p=x_(n,i,a);return{...p,z:r,power:l,visibility:St(-487,-395,p.x)*(1-St(893,1e3,p.x))}}c===Xn&&e!=null&&(s=t?38.65:-47,o=t?-o:o);let h=n+(s-(o>0?-494:1030))/o;c===Xn&&(h-=e??0,Math.floor(h/a)%2===1&&(o=-o));let u=(o>0?-494:1030)+o*(h%a);return{x:u,z:r,v:o,power:l,visibility:St(-487,-395,u)*(1-St(893,1e3,u))}})}function rm(n=0){let e=null,t=0,i=5,s=i,r=!1,o=-1/0,a=null,l=!1;function c(h,u){t>=s+Nr&&(o=s+Nr),s=i=t+u,r=h}return{cue(h){c(h,h?1-pu:1.2)},sail(h=!1){a=t+n,l=h},patrol(h=2){e={at:t+n,unit:h}},advance(h,u=!1){t+=h,t-i>(r?118:Hl+34)&&c(!r,r?34:-pu);let p=t-i,d=!1;return u&&r&&p>=pu+11&&p<-100&&(s=i=t+1.2,d=!0),u&&!r&&p>=Nr+18&&p<200&&(i=t-(Hl-16),d=!0),p=t-i,{seconds:t,time:p,departure:r,cut:d,plane:m_(p,r),lights:f_(t-s),boats:v_(t+n,a,l,e),swellAge:t-s-Nr,lastContact:t-o}}}}var os=n=>new I(2088.25-4.17,n-.5212,1376.7-4.46);var Fa=new I(-5.55,1.45,.28),y_=os(70),__=os(220),Hd=os(192),gu=new Al,Gd=new I,Qs=new I,Na=new I,om=new Uint8Array(4);function qd(n){let r=n%90,o=r<45?Math.min(41,r):Math.max(0,41-(r-45)),a=520*.3048/36;return o<5?a*o*o/10:o>36?a*(36-(41-o)**2/10):a*(o-5/2)}function am(n){let e=new kt().setFromQuaternion(n.quaternion,"YXZ"),t=Math.atan2(n.position.x-Hd.x,n.position.z-Hd.z),i=Math.atan(.72*n.aspect*Math.tan(xe.degToRad(n.getEffectiveFOV()/2)));e.y>t+i&&(e.y=t+i,n.quaternion.setFromEuler(e))}function xu(n,e,t){return t.copy(e).applyMatrix4(n.matrixWorldInverse),t.z>=0?!1:(t.applyMatrix4(n.projectionMatrix),t.set((1+t.x)*innerWidth*.5,(1-t.y)*innerHeight*.5,0),!0)}function M_(n,e){if(!xu(e,y_,gu.start)||!xu(e,__,gu.end))return!1;Qs.set(n.clientX,n.clientY,0),gu.closestPointToPoint(Qs,!0,Na);let t=gu.distance()/150,i=n.pointerType==="touch"?21:8;return!(Qs.distanceTo(Na)>i+22*t||(xu(e,Hd,Gd),Qs.distanceTo(Na)>i+6*t&&Math.hypot((Qs.x-Gd.x)/(i+22*t),(Qs.y-Gd.y)/(i+10*t))>1))}var lm=new I(-652.3-4.17,15.5-.5212,288-4.46),er=16384/(2*Math.PI),Wd=(n,e,t)=>{let i=(n-16384)/er;return new I(t*Math.sin(i)-4.17,t*Math.tan(e/er)-.5212,-t*Math.cos(i)-4.46)},cm=Wd(8901,12,754),Vi="Sleepless in Seattle",vu={"Queen Anne Hill":n=>Ao(n,Wd(7270,157,660),14.8),"Westlake marinas":n=>Ao(n,Wd(8650,99,704),10.6),[Vi]:n=>Ao(n,cm,1.03)},w_=[[8873,8919,13],[8887,8911,19],[8898,8909,24]],Ss=new I,b_=[[10665,11708,19],[10712,10947,57],[11100,11140,91],[11131,11196,109],[11158,11171,130],[11196,11284,75],[11228,11244,97],[11383,11438,53],[11533,11708,56]],hm=new I(-803.3-4.17,29-.5212,1228.7-4.46),Xd=[];for(let n=-45;n<=65;n++){let e=n*7.62,t=Math.abs(n),i=Math.hypot(803.3+e,1228.7),s=8192+er*Math.atan2(803.3+e,1228.7),r=52.1-.025*e,o=n<0?12:14,a=t<=16?(t-3)/13:1-(t-16)/o,l=n>39?2:n<-36?6:(t<=16?7:9)+(t<=16?27.5:25.5)*Math.max(0,a)**2,c=h=>er*Math.atan2(h,i);Xd.push([s-12,s+12,c(r+3.2),c(r-l-1.2)]),[-36,-28,-16,16,30,39].includes(n)&&Xd.push([s-11,s+11,c(r-l+3),c(t===16?1:10)])}function S_(n,e){let t=innerWidth,i=innerHeight;if(Ss.set(2*n.clientX/t-1,1-2*n.clientY/i,.5).unproject(e).sub(e.position).normalize(),Ss.x>=0||Ss.z<=0)return!1;let s=e.position.x+4.17,r=e.position.z+4.46,o=Math.hypot(Ss.x,Ss.z),a=Ss.x/o,l=Ss.z/o,c=l>-a*2.85,h=l>-a*.92,u=c?754:h?1468:705,p=s*a+r*l,d=s*l-r*a,m=Math.sqrt(u*u-d*d)-p,y=16384+er*Math.atan2(s+a*m,-r-l*m),g=er*Math.atan2(e.position.y+.5212+m*Ss.y/o,u),f=(n.pointerType==="touch"?21:8)*2*er/(i*e.projectionMatrix.elements[5]),_=c?w_:h?Xd:b_;if(y<_[0][0]-f||y>(c?8919:_.at(-1)[1])+f||g<-f||g>132+f)return!1;let x=1/0,v,M;for(let[T,b,w,A=1]of _){let C=xe.clamp(y,T,b),P=xe.clamp(g,A,w),k=(y-C)**2+(g-P)**2;k<x&&(x=k,v=C,M=P)}if(x>f*f)return!1;Qs.set(n.clientX,n.clientY,0);let S=(v-16384)/er,E=u*Math.tan(M/er);return Ss.set(u*Math.sin(S)-4.17,E-.5212,-u*Math.cos(S)-4.46),xu(e,Ss,Na)?c?Vi:h?"Aurora Bridge":"Gas Works Park":!1}function um(n,e,t,i){let s=M_(n,e)?"Space Needle":S_(n,e);if(!s)return null;function r(o){let a=Math.floor(o.x*i.width/innerWidth),l=Math.floor(o.y*i.height/innerHeight);return a<0||a>=i.width||l<0||l>=i.height?!1:(t.readRenderTargetPixels(i,a,i.height-1-l,1,1,om),om[3]<250)}return r(Qs)&&(Qs.distanceToSquared(Na)<.25||r(Na))?s:null}function Ao(n,e,t){let i=new Ge().lookAt(new I().fromArray(n),e,new I(0,1,0));return[n,new $e().setFromRotationMatrix(i).toArray(),xe.degToRad(t)]}var fm=n=>Ao(n,new I(rs.x,3,rs.z+11),2.8),yu=n=>Ao(n,new I(27,2,300),23),dm=n=>Ao(n,lm,12.8),pm=n=>Ao(n,hm,12.4);function mm(n,e){let t=n.quaternion.clone(),i=n.getEffectiveFOV(),s=e==="Gas Works Park",r=e==="Aurora Bridge",o=e===Vi,a=o?Math.min(1,n.aspect/1.25):1,l=o?1.03:r?Math.min(Math.max(4.55,9.85/n.aspect),i*.51):s?Math.min(Math.max(4.35,4.55/n.aspect),i*.64):Math.min(6.4,i*.48),c=Math.min(69+2501.22*Math.tan(xe.degToRad(l/2)),xe.lerp(192,145,xe.smoothstep(l,2.8,6.4))),h=new Ge().lookAt(n.position,o?cm:r?hm:s?lm:os(c),n.up),u=new $e().setFromRotationMatrix(h),p=Math.tan(xe.degToRad(l/2))/Math.tan(xe.degToRad(i/2)),d=performance.now();return m=>{let y=xe.smoothstep(m-d,0,510);return n.quaternion.slerpQuaternions(t,u,1-(1-y)**2),n.fov=l,n.zoom=p**(1-y)*a**y,n.updateProjectionMatrix(),y<1}}var Si=[.83,.91,1],Ts=[.28,.64,1],Fr=[.14,1,.7],hi=[1,.54,.15],bi=[1,.86,.59],zr=[1,.11,.27],Wl=[.64,.29,1],tr=35.4+551*.3048,nr=35.4+520*.3048,_u=35.4+112*.3048,T_=9.81,gm=4.6,A_=n=>Math.max(0,Math.min(n,1));function Mu(n,e,t){let i=-Math.expm1(-e.drag*t)/e.drag;return n.x=e.x+e.vx*i+gm*(t-i),n.y=e.y+e.vy*i+T_*(i-t)/e.drag,n.z=e.z+e.vz*i,n}function E_(){let n=161231,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,t=(g,f)=>g+(f-g)*e(),i=[],s=[],r=[],o=(g,f,_,x,v,M,S,E,T,b)=>{let{x:w,y:A,z:C}=f,P={start:g,x:w,y:A,z:C,vx:_,vy:x,vz:v,drag:M,life:S,color:E,size:T,tail:b,seed:e()*100};return i.push(P),P};function a(g,f,_,x,v,M){s.push({start:g,x:f.x,y:f.y,z:f.z,color:_,width:x,life:v,light:M,seed:e()*20})}function l(g,f,_,x){o(g,f,0,0,0,1,.22,_,x,0),a(g,f,_,x*2.1,1.6,.31)}function c(g,f,_,x,v){r.push({time:g,...f,kind:"burst",size:x}),l(g,f,_,x*.64),a(g,f,_,x*1.85,7.4,.16);let M=Math.round(x*(v?2.8:3.8));for(let S=0;S<M;S++){let E=t(0,Math.PI*2),T=t(-1,1),b=x*t(.82,1.65),w=b*Math.sqrt(1-T*T),A=e()<.16?bi:_;o(g+e()*.055,f,w*Math.cos(E),b*T,w*Math.sin(E),t(.74,1.12),v?t(2.2,3.85):t(.84,1.85),A,t(.82,1.76),v?t(.36,.86):t(.06,.24))}}function h(g,f,_,x,v,M,S,E=0,T=!1){r.push({time:g,...f,kind:"launch",size:Math.hypot(_,x,v)});let b=o(g,f,_,x,v,.32,M,S,2.9,.64),w={};for(let A=0;A<52;A++){let C=M*A/52;Mu(w,b,C);let P=t(.025,.125);o(g+C,w,_*P+t(-2.6,2.6),x*P+t(-2,2),v*P,1.5,t(.28,1.26),e()<.56?S:bi,t(.49,1.26),.05),A%6===0&&a(g+C,w,S,t(9,19),t(4.5,7),.185)}E&&c(g+M,Mu(w,b,M),S,E,T)}function u(g,f,_,x,v,M,S,E=0){let T=f===tr?4:f===nr?17:10;for(let b=-_;b<=_;b++){if(!b&&f!==tr)continue;let w=b/_,A=x*w+t(-.028,.028),C=v*t(.91,1.08),P=g+Math.abs(b)*E,k={x:f===tr?T*w:Math.sign(w)*T,y:f,z:t(-4,5)};Math.abs(b)===1&&l(g,k,S,13),h(P,k,Math.sin(A)*C,Math.cos(A)*C,t(-28,28),M*t(.89,1.12),S)}}function p(g,f,_,x,v=!1){let M=f.length;l(g,{x:0,y:tr,z:0},f[0],17);for(let S=0;S<M;S++){let E=M===1?0:2*S/(M-1)-1;h(g+Math.abs(E)*.23,{x:4*E,y:tr,z:0},E*_,t(73,88)-24*E*E,t(-22,22),t(1.21,1.55),f[S],x*t(.86,1.12),v)}}function d(g,f){for(let _ of[-1,1])for(let x=0;x<4;x++){let v=_u+x*23,M={x:_*(10-x*1.55),y:v,z:3},S=g+x*.14;l(S,M,f,10),h(S,M,_*t(34,48),57-x*6,t(-9,12),1.17,f),h(S+.06,M,_*t(20,32),70-x*6,10,1.36,Si)}}function m(g){r.push({time:g,x:0,y:nr,z:0,kind:"curtain"});for(let f=0;f<136;f++){let _=t(0,Math.PI*2),x=Math.sin(_),v=Math.cos(_),M=t(9,39);o(g+t(0,.76),{x:16*x,y:nr,z:16*v},M*x,t(2,17),M*v,.59,t(2.1,4.3),e()<.32?bi:hi,t(.75,1.42),.6)}}u(0,tr,5,1.03,89,1.44,Si),u(0,nr,3,1.32,70,1.23,hi),d(0,Ts),p(.46,[Fr,Si,Fr],48,28),u(1.85,nr,3,1.32,59,1.28,Ts,.1),u(3.35,_u,3,.68,85,1.6,Si,.11),p(3.76,[Ts,Si,Wl,Si,Ts],66,26),u(6.47,nr,4,1.38,86,1.48,zr,.12),p(7.14,[zr,bi,zr],62,33,!0),m(8.51),d(10.7,hi),u(11.1,tr,6,1.32,81,1.69,hi,.09),p(12.56,[hi,bi,hi],69,31,!0),u(13.98,tr,4,1.19,54,1.36,bi,.083);for(let g=0;g<5;g++){let f=g%2===0?-1:1;h(16.36+.48*g,{x:f*14,y:nr,z:0},f*(74-12*g),69+g*6,0,1.33,[Ts,Fr,Wl,zr,Si][g],24)}u(18.9,_u,4,.89,76,1.6,Fr,.09),p(20.22,[Fr,Ts,Si,Ts,Fr],73,28),d(22.86,Wl),p(23.26,[Wl,zr,Wl],59,34),u(25.67,nr,4,1.35,80,1.55,hi,.07),p(26.4,[bi,hi,bi,hi,bi],75,29,!0),m(27.85),u(30.35,_u,4,1.04,93,1.76,Ts,.085),d(30.95,zr),p(31.32,[zr,Si,zr],64,31),p(32.73,[Ts,Fr,Si,Fr,Ts],80,26),d(34.2,hi),u(34.65,nr,5,1.45,89,1.65,bi,.054),u(35.14,tr,6,1.25,100,1.56,Si),p(35.54,[hi,bi,hi,Si,hi,bi,hi],84,37,!0),d(36.33,bi),m(36.95);let y=(g,f)=>g.start-f.start;return{sparks:i.sort(y),clouds:s.sort(y),reports:r}}function xm(){let{sparks:n,clouds:e,reports:t}=E_(),i=32768,s=new va(new Float32Array(8*i),8).setUsage(Lr),r=new at;r.setAttribute("position",new Ar(s,3,0)),r.setAttribute("light",new Ar(s,3,3)),r.setAttribute("shape",new Ar(s,2,6));let o=new Ne({transparent:!0,blending:Cl,depthTest:!1,depthWrite:!1,uniforms:{pixels:{value:1}},vertexShader:`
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
         }`}),a=new Ys(r,o);a.frustumCulled=!1;let l=0;function c(d,m,y,g,f=0){if(g<.003||l>=s.array.length)return;let _=s.array;_[l++]=d.x,_[l++]=d.y,_[l++]=d.z,_[l++]=y[0]*g,_[l++]=y[1]*g,_[l++]=y[2]*g,_[l++]=m,_[l++]=f}let h={};function u(d,m,y){l=0,o.uniforms.pixels.value=m;for(let g of n){let f=d-g.start;if(f<0)break;if(f>=g.life)continue;let _=A_((1-f/g.life)*2.8);if(!g.tail){c(g,g.size*(.7+f*2),g.color,(y?.29:1.5)*_);continue}let x=g.size>2,v=x||y?1:.76+.24*Math.sin(f*39+g.seed),M=_*v*(y?.72:1);c(Mu(h,g,f),g.size*1.65,g.color,M*1.22),x&&c(h,2.35,Si,M*1.5);let S=Math.min(g.tail,f),E=Math.ceil(S*(x?150:32));for(let T=1;T<=E;T++){let b=S*T/E,w=1-b/g.tail;c(Mu(h,g,f-b),g.size*(.55+.44*w),g.color,M*w*(x?.83:.51))}}for(let g of e){let f=d-g.start;if(f<0)break;if(f>=g.life)continue;let _=f/g.life;h.x=g.x+f*gm+Math.sin(g.seed+f)*f*.39,h.y=g.y+f*2.2,h.z=g.z,c(h,g.width*(.48+_*1.72),g.color,g.light*(1-_)**2,g.seed+.1)}s.clearUpdateRanges(),s.addUpdateRange(0,l),s.needsUpdate=l>0,r.setDrawRange(0,l/8)}let p=[n,e].reduce((d,m)=>m.reduce((y,g)=>Math.max(y,g.start+g.life),d),0);return{points:a,sample:u,reports:t,end:p}}var ym=Math.sqrt(1.4*287.05*(273.15+5)),wu=os(0),bu=Fa.clone().sub(wu),_m=Math.hypot(bu.x,bu.z);function vm({time:n,x:e,y:t,z:i}){return n+Math.hypot(e,t-bu.y,_m-i)/ym}function C_(n,e,t){let i=Math.ceil((Math.max(...n.map(vm))+5)*t),s=[new Float32Array(i),new Float32Array(i)];for(let[r,o]of n.entries()){let{kind:a,size:l,x:c}=o,h=Math.sin((r+1)*123.45),u=a==="burst",p=a==="curtain",d=p?9:u?h<0?3:6:h<0?0:1.5,m=p?2.5:u?3:1.5,y=p?.86:u?.78-.009*(l-28)+.065*h:.58+.14*h,g=p?.038:u?.32*(l/30):.052*(l/75),f=.14+c/_m,_=Math.round(vm(o)*t);for(let x=0;x<2;x++){let v=g*(1+(x?f:-f)),M=e[x],S=s[x],E=Math.round((d+m)*t)-1;for(let T=_,b=d*t;b<E;T++,b+=y){let w=Math.floor(b);S[T]+=v*(M[w]+(b-w)*(M[w+1]-M[w]))}}}for(let r of s)for(let o=0;o<i;o++)r[o]=.84*Math.tanh(1.65*r[o]);return s}async function R_(n){let e=await fetch(window.fireworkSamples||"assets/fireworks.wav");if(!e.ok)throw Error("Missing firework samples");let t=22050,i=new OfflineAudioContext(2,1,t),s=await i.decodeAudioData(await e.arrayBuffer()),r=C_(n,[s.getChannelData(0),s.getChannelData(1)],t),o=i.createBuffer(2,r[0].length,t);return r.forEach((a,l)=>o.copyToChannel(a,l)),o}function Mm(n){let e,t,i,s,r,o,a=!1,l,c,h,u,p=wu.clone(),d=wu.clone(),m=.4;function y(){let v=!a&&e.state==="running";n.querySelector("span").textContent=v?"Mute":"Enable sound",n.title=v?"Mute fireworks":"Hear the fireworks about 7\xBD seconds after each flash",n.setAttribute("aria-label",v?"Mute fireworks":"Enable firework sound"),n.classList.toggle("audible",v)}function g(){e&&!a&&e.state!=="running"&&e.resume().catch(y)}function f(v){try{e||(e=new AudioContext,t=e.createGain(),c=e.createStereoPanner(),h=e.createBiquadFilter(),h.type="lowpass",h.Q.value=-3,u=e.createGain(),c.connect(h).connect(u).connect(t),t.connect(e.destination),e.onstatechange=y),g(),y(),n.hidden=!1,s||(s=R_(v).then(M=>{i=M}).catch(M=>{console.warn("Firework audio unavailable",M),s=null,n.hidden=!0}))}catch{n.hidden=!0}}function _(){r&&(r.stop(),r.disconnect(),l.disconnect(),r=null)}function x(v,M,S){if(!i||e.state!=="running"||v>=i.duration)return;let E=e.currentTime;p.subVectors(wu,M.position);let T=m+(p.length()-bu.length())/ym;if(d.set(1,0,0).applyQuaternion(M.quaternion),c.pan.setTargetAtTime(.62*d.dot(p.normalize())-.14,E,.065),h.frequency.setTargetAtTime(16e3*.105**S,E,.13),u.gain.setTargetAtTime(1-.32*S,E,.13),v+=m,r&&Math.abs(E-o-v)<.15){l.delayTime.setTargetAtTime(T,E,.085);return}_(),!(v>=i.duration)&&(o=E-v,r=e.createBufferSource(),r.buffer=i,l=e.createDelay(1),l.delayTime.value=T,r.connect(l).connect(c),r.start(Math.max(E,o),Math.max(0,v)))}return n.onclick=()=>{a=!a&&e.state==="running",t.gain.setTargetAtTime(a?0:1,e.currentTime,.012),g(),y()},{open:f,sync:x,stop:_,unlock:g,close(){_(),e?.state==="running"&&e.suspend().catch(()=>{})}}}var as=n=>document.getElementById(n),Yd=n=>String(n).padStart(2,"0"),Xl=os(0),Zd=os(152),ql=441,bm=Math.atan2(Fa.x-Xl.x,Fa.z-Xl.z);function jd(n,e){let t=Math.hypot(n.position.x-Xl.x,n.position.z-Xl.z),i=e?Math.max(ql,304/n.aspect)*.5/t:xe.clamp(n.aspect*.358,.45,.72)/n.aspect;n.fov=xe.radToDeg(2*Math.atan(i))}function Sm(n,e){n.position.copy(Fa),e?n.lookAt(Zd):n.rotation.set(.012,bm+.207,0,"YXZ"),n.zoom=1,jd(n,e),n.updateProjectionMatrix()}function wm(n){let e=Math.floor(n),t=e<0;as("showDate").textContent=t?"December 31":"January 1";let i=Math.floor(e/3600)%12||12;as("showTime").textContent=t?"11:59:"+Yd(60+e):i+":"+Yd(Math.floor(e/60)%60)+":"+Yd(e%60),as("meridiem").textContent=t?"PM":e%86400<43200?"AM":"PM",as("greeting").textContent=e>=0&&e<6?"Happy New Year!":""}function P_(n,e){let{points:t,sample:i,reports:s,end:r}=xm();t.position.copy(Xl),t.rotation.y=bm;let o=new Ot(10,1,1,4e3),a=new wt(1,1,{generateMipmaps:!0,minFilter:Mn,depthBuffer:!1}),l=new ot;function c(h,u,p){if(e.calm.value=Number(p),e.seconds.value=u,e.sparks.value=null,u<0||u>=r)return;let d=Math.min(1536,Math.max(768,n.domElement.height));a.setSize(d,d),o.position.copy(h.position),o.lookAt(Zd),o.fov=xe.radToDeg(2*Math.atan(.5*ql/o.position.distanceTo(Zd))),o.updateProjectionMatrix(),o.updateMatrixWorld(),e.sparkVP.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let m=d*o.projectionMatrix.elements[5];e.focusLod.value=Math.log2(m/(n.domElement.height*h.projectionMatrix.elements[5])),e.lod.value=Math.log2(d/ql*.5),i(u,m*.5,p),n.getClearColor(l);let y=n.getClearAlpha();n.setRenderTarget(a),n.setClearColor(0,0),n.render(t,o),n.setRenderTarget(null),n.setClearColor(l,y),e.sparks.value=a.texture}return{render:c,reports:s,dispose(){e.sparks.value=null,a.dispose(),t.geometry.dispose(),t.material.dispose()}}}function Tm({renderer:n,env:e,reduce:t,changed:i}){Object.assign(e,{nye:{value:!1},sparks:{value:null},seconds:{value:-15},calm:{value:0},extent:{value:new fe(ql,ql)},lod:{value:0},sparkVP:{value:new Ge},focusLod:{value:0}});let s=Mm(as("yearSound")),r,o,a,l,c;function h(){s.stop(),o=null,a=null,l=c=-15,wm(c)}function u(){r||(r=P_(n,e),s.open(r.reports),h(),e.nye.value=!0,document.body.classList.add("celebrating"),as("midnight").hidden=!1,i())}function p(){r&&(s.close(),r.dispose(),r=null,e.nye.value=!1,as("midnight").hidden=!0,as("greeting").textContent="",document.body.classList.remove("celebrating"),i())}function d(m,y){o===null&&(o=m),c=Math.round((m-o-15e3)*1e3)/1e6,s.sync(c,y,e.interior.value),Math.floor(c)!==l&&(wm(c),l=Math.floor(c)),c>=0&&c<6&&(as("greeting").style.opacity=Math.min(1,c*2,6-c))}return document.addEventListener("visibilitychange",()=>{r&&(document.hidden?(a=performance.now(),s.stop()):o!==null&&a!=null&&(o+=performance.now()-a,a=null))}),as("replayYear").onclick=()=>{s.unlock(),h()},as("endYear").onclick=p,{open:u,close:p,advance:d,render(m){r.render(m,c,t.matches)},get active(){return!!r}}}var Am=`// Keep the original angular scale while walking and zooming. Sample the same emission
// map for sky, scattered light and rippled lake reflections.
uniform sampler2D sparks;
uniform float calm;
uniform vec2 extent;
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
uniform mat4 sparkVP;
uniform float focusLod;
vec2 sparkCoord(vec3 dir){
    vec4 q=sparkVP*vec4(dir,0.);
    if(q.w<=0.)return vec2(-1.);
    return .5+.5*q.xy/q.w;
}
vec3 newYearSky(vec3 dir,vec3 skyline){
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
vec3 newYearReflection(vec3 ray,float breeze){
    vec2 uv=sparkCoord(ray);
    vec2 edge=min(uv,1.-uv);
    if(seconds<0.||min(edge.x,edge.y)<=0.)return vec3(0.);
    // Collect both sharp glints and the broader wash on rougher facets.
    vec3 sheen=lightAt(uv,3.25+breeze)*2.4+lightAt(uv,5.1)*3.6;
    return (1.-exp(-sheen))*smoothstep(0.,.09,min(edge.x,edge.y));
}
`;var Kd=new Map;function Em(n,[e,t,,,i]){if(Kd.has(n))return Kd.get(n);let s=document.createElement("canvas"),r=Math.round(500*i),o=500;s.width=r,s.height=o;let a=s.getContext("2d"),l=n,c=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296,h="#192f40",u="#fff5da";function p(A,C,P,k,F){a.fillStyle=F,a.fillRect(A,C,P,k)}function d(A,C,P,k){a.fillStyle=k,a.beginPath(),a.arc(A,C,P,0,2*Math.PI),a.fill()}function m(A,C){a.fillStyle=C,a.fill(new Path2D(A))}function y(...A){let C=a.createLinearGradient(0,0,0,460);A.forEach((P,k)=>C.addColorStop(k/(A.length-1),P)),p(0,0,r,o,C)}function g(A,C,P,k,F,L="Georgia",N="left",z=r-60){a.textAlign=N,a.fillStyle=F,a.font="bold "+k+"px "+L,a.fillText(A,C,P,z)}function f(A,C,P,k=1){let F="M0 500",L=c()*90,N=0;for(let z=0;z<r+6;z+=5)N=.8*N+c()*k*6-k*3,F+=" L"+z+" "+(A+C*(.46*Math.sin(z/82+L)+.28*Math.sin(z/28+L*2)+.14*Math.sin(z/12+L))+N);m(F+" V500Z",P)}function _(A,C,P,k){p(A-P*.016,C-P,P*.032,P,k);for(let F=0;F<8;F++){let L=C-P+P*F*.104,N=P*(.055+F*.02);m("M"+A+" "+(L-.09*P)+"l"+N+" "+.21*P+" -"+N+" -"+.02*P+" -"+N+" "+.02*P+"Z",k)}}function x(){y("#060d21","#1f3154","#5c7088");for(let N=0;N<620;N++)d(r*c(),c()*o,c()**3*1.6,"#fff9");let A=["#d1c6be","#b6a495","#ffc872","#eee1c0","#cc6039","#d29263","#edd18d","#63d6dc","#4a77ed","#cab294"],C=n===500?497:384,P=n===500?372:221,k=n===500?248:n===506?111:154,F=()=>{a.beginPath(),a.ellipse(C,P,244,42,-.32,0,Math.PI*2),a.strokeStyle="#ebd3a9",a.lineWidth=21,a.stroke(),a.lineWidth=4,a.strokeStyle="#9b8560",a.stroke()};if(n===506&&F(),a.save(),d(C,P,k,A[n-500]),a.clip(),[500,501,503,509].includes(n))for(let N=0;N<740;N++){let z=C+(c()-.5)*345,H=P+(c()-.5)*335,W=c()**4*17+.8;d(z,H,W,"#fff3"),d(z-1,H+2,W,"#10051136")}else for(let N=0;N<74;N++){let z=P+(c()-.5)*340;m("M148 "+z+" q92 -24 209 1 t202 -6 v"+c()**3*17+" Q292 "+(z+9)+" 148 "+z,c()>.5?"#94422932":"#ffffff33")}let L=a.createRadialGradient(C-89,P-81,10,C-53,P-42,k+65);if(L.addColorStop(0,"#fff7"),L.addColorStop(.46,"#fff0"),L.addColorStop(.82,"#08051bba"),L.addColorStop(1,"#0a0c1e"),d(C,P,k,L),a.restore(),n===506&&(a.save(),a.clip(new Path2D("M100 319L679 130V425H100Z")),F(),a.restore()),n===500){d(105,124,44,"#7ecff3"),d(119,133,40,"#10233c"),m("M410 94H458V113H410Z M448 96H522V112H448Z M462 96V63H501V96Z","#e4c581"),m("M419 111L400 149H406L426 111Z M510 110L541 138H535L503 110Z",u),g("XX",69,360,96,"#ffda92");return}if(n!==509){a.save(),a.translate(147,n%2?279:145),a.rotate(.28*(n%5-2));for(let N of[-89,17]){p(N,0,74,29,"#cfdfdf");for(let z=0;z<8;z++)p(N+2+9*z,2,7.5,25,"#385fa0")}p(-18,-5,36,38,"#cb8944"),p(-13,0,19,30,"#fece6e"),m("M-42 -32Q0 19 42 -32Z","#d5d8d5"),p(-2,-54,4,32,"#eef0df"),a.restore()}}function v(){let A=n-510,C=[194,190,229,130,202][A],P=[158,190,110,176,196][A];y(["#2585b8","#52638a","#829dc0","#28849c","#736c91"][A],"#ffe4ae","#add4db"),d(88+A*44,134,54,"#fff0bb"),f(282,36,"#636d81"),p(0,288,r,160,"#256680");for(let L=0;L<172;L++)p(c()*r,c()*125+286,c()*46,c()*2,"#f8fcff88");f(331,41,"#67675a"),f(355,40,"#203c49"),a.save(),a.translate(C,P);let k=323-P,F=A===1?55:A===4?72:36;m("M-21 0H21L"+F+" "+k+" H-"+F+"Z","#fff8dc"),m("M4 0H21L"+F+" "+k+" H6Z","#a0aab0");for(let L=30;L<k-10;L+=38)p(-1,L,8,15,h);p(-25,-38,50,38,h),p(-16,-33,30,20,"#ffd179"),p(-33,-6,66,9,h),m("M-33 -37L0 -61L33 -37Z",A===0?"#b6382c":h),p(-2,-71,4,23,h),a.restore(),p(C-77,272,54,50,u),m("M"+(C-87)+" 275l34 -27 36 27Z","#984633");for(let L=0;L<48;L++){let N=c()*r;A>0&&A<4&&Math.abs(N-C)>85&&_(N,370,c()*128+44,L%2?h:"#205058")}f(393,15,h)}function M(){let A=n-515,C=A>=3,P=C?"#542e4a":"#183444";if(y(["#2e7b95","#16355f","#78adc3","#6f4573","#397cc6","#a43455"][A],C?"#ffd383":"#c3e3e5","#fff3cf"),d(111+77*A,130,58,"#fff0b7"),f(224,68,C?"#d48054":"#7199ae"),f(256,51,C?"#a95848":"#42738a"),A===1&&(m("M0 305L127 226 202 205 299 123 326 112 350 79 410 85 448 121 520 199 690 315Z","#416484"),m("M124 231L296 120 320 116 350 79 410 85 463 149 516 199 433 139 460 187 392 147 412 197 364 137 289 221 319 149 216 240 243 183Z","#fffef3")),A===2&&(m("M0 216L78 143 117 184 218 69 281 153 320 130 416 226 518 110 611 165 690 88V334H0Z","#fff5ed"),f(212,46,"#92c7d8"),f(264,34,"#367690")),A===3&&(m("M0 200H170L218 257H291L324 342H0Z M460 318L508 201H556L561 178H690V362Z","#c45433"),m("M0 243H202L218 257H0Z M500 220H690V245H495Z","#ffb560")),A===4&&m("M40 326L115 124 149 105 285 77 406 76 468 155 540 326H419Q257 -46 143 326Z","#b44827"),!C){p(0,285,r,130,"#529ea6");for(let k=0;k<390;k++)p(c()*r,c()*120+289,c()*64,1.3,"#fffcdf77")}if(f(355,55,C?"#963f35":"#225564"),A===2&&(m("M0 284L53 302 94 281 194 305 355 347 376 392H0Z","#c5e9e8"),m("M430 288L501 313 523 260 631 311 690 290V414H523Z","#9ad8e0")),A===0||A===1)for(let k=0;k<80;k++){let F=c()*r;_(F,400,c()*Math.abs(F-332)*.63+21,P)}f(391,39,P)}function S(){let A=n-521;if(y(["#3478a0","#516b8d","#1c7292","#167885","#754263","#00a2a0","#1c618e","#824e75"][A],"#ffcf8b","#ed7051"),d(550-44*A,171,58,"#fff1b0"),f(243,A<4?20:86,"#b45943"),f(270,28,"#804443"),p(0,278,r,153,A<4?"#a19752":"#dc8348"),A===1){m("M152 272 C230 -30 426 -30 508 272 H478 C420 -2 242 -2 183 272Z","#fff0c3");for(let P=0;P<46;P++){let k=20+c()*100;p(P*16,278-k,15,k,h)}}A===6&&m("M0 280L120 207L135 122H194L239 265H415L470 173H552L608 275Z","#944036"),A===7&&p(0,254,370,170,"#327788");let C=A%2;a.save(),C&&(a.translate(r,0),a.scale(-1,1)),m("M0 412Q400 347 374 316T343 277H361Q402 283 450 317T405 415Z","#fff0b3"),m("M0 412Q419 347 378 316T347 277H357Q398 283 440 317T396 415Z","#313a47"),m("M174 407Q441 338 398 313Q470 345 212 407Z","#ffc64c");for(let P=1;P<13;P++){let k=P*P*.93,F=461+k*1.4;p(F,277-k*.95,k*.049,k*1.57,h),p(F-.13*k,277-.77*k,k*.31,k*.046,h)}if(a.restore(),A===2||A===4){let P=A===2?547:120;p(P-20,179,40,152,"#efcc86"),m("M"+(P-65)+" 78h130v108h-130Z","#b63130"),g(A===2?"GAS":"CAF\xC9",P,150,42,u,"Arial","center")}if((A===3||A===5)&&(a.save(),a.translate(A===3?184:148,146),a.rotate(-.14),p(-11,15,22,212,h),p(-109,-47,218,97,"#473044"),a.strokeStyle="#efad5e",a.lineWidth=5,a.strokeRect(-104,-42,208,87),g(A===3?"MOTEL":"DINER",0,21,50,"#ffcab8","Arial","center"),a.restore()),A===7)for(let[P,k]of[[117,94],[220,144]]){p(P,k,12,380-k,h);for(let F=0;F<8;F++)a.save(),a.translate(P+6,k),a.rotate(F*.76),m("M0 0Q37 -46 92 15Q30 -8 0 0Z",h),a.restore()}a.save(),a.translate(C?542:135,A>1?263:166),A>1&&a.scale(.63,.63),p(-8,0,16,204,h),m("M-92 -62L-65 -92Q-36 -78 0 -94Q36 -78 65 -92L92 -62Q74 -34 83 6Q101 68 0 99Q-101 68 -83 6Q-74 -34 -92 -62Z","#fff4ce"),g("R O U T E",0,-40,23,h,"Arial","center"),p(-73,-30,146,4,h),g("66",0,56,98,h,"Arial","center"),a.restore()}p(0,0,r,o,"#fdfbed"),a.save(),a.beginPath(),a.rect(18,18,r-36,o-36),a.clip(),n<510?x():n<515?v():n<521?M():S();let E=n>=521?e.replace(" \xB7 ","   /   "):e.split(" \xB7 ")[0];p(0,406,r,o,h),p(0,406,r,3,"#dda95a"),g(E,31,454,34,u,"Georgia","left",r*.58),g("USA  "+t,r-32,454,25,u,"Arial","right",r*.28),a.restore();let T=a.getImageData(0,0,r,o),b=T.data;for(let A=0;A<b.length;A+=4){let C=(c()-.5)*18+(c()-.5)*11;b[A]+=C,b[A+1]+=C,b[A+2]+=C}a.putImageData(T,0,0),a.globalCompositeOperation="destination-out";for(let A=0;A<r;A+=15)d(A,0,4.8,h),d(A,o,4.8,h);for(let A=0;A<o;A+=15)d(0,A,4.8,h),d(r,A,4.8,h);let w=s.toDataURL("image/webp",.91);return Kd.set(n,w),w}var Eo=[{title:"U.S. \xB7 1846\u20131898",cloth:"#a71122",dark:!0,pages:[[[2,7,8,9],[10,12,15,24,25],[29,30,31,32],[33,34,35,37],[42,43,44,45,48]],[[50,51,52,53,54],[59,60,65,67],[68,69,73],[75,76,77],[78,79,80]],[[81,82,83],[84,85,86],[87,88,89],[90,92,94],[95,97,98,99,100]],[[101,105,106],[108,119,110],[120,112,122],[114,123,116]]]},{title:"U.S. \xB7 1901\u20131941",cloth:"#00734d",dark:!1,pages:[[[128,129,130],[131,132,133],[143,140,141,142],[147,148],[149,150,151,152]],[[154,155,156],[162,163,164,165],[170,172,171],[188,189],[190,191]],[[179,178,181,183],[185,184],[192,193,194],[195,201,202],[198,199,200]],[[205,206,210],[215,216,217],[218,219,220],[221,222,223,224],[230,231,232],[235,238]]]},{title:"U.S. \xB7 1950\u20132026",cloth:"#164a96",dark:!0,pages:[[[246,253,254],[255,256,251],[248,249,250],[260,271,273],[262,263,265]],[[272,267,268],[270,274,275],[277,278,500],[501,502,503]],[[504,505,506],[507,508,509],[510,511,512,513,514],[515,516,517]],[[518,519,520],[521,522,523],[524,525],[526,527,528]]]},{title:"Around the world",cloth:"#24252b",dark:!0,pages:[[[319,320,321,322],[324,325,327],[328,329,330],[350,351],[352,401,402]],[[403,384,385,386,387],[388,390,391,392],[393,381,382,383],[379,380,405],[406,404,355]],[[357,358,359,360],[361,362],[363,364],[353,354,356],[366,367,368]],[[365,369,370],[371,372,373,374],[375,376,377,378],[344,345,346],[347,348,349]]]},{title:"Former countries",cloth:"#92182a",dark:!1,pages:[[[341,413,414],[333,334,335],[336,337,338],[339,340,342],[415,416,326]],[[300,301,302],[303,304,305],[394,395,396],[397,398,399,400]],[[306,307,308,309],[418,417,311],[310,343],[312,313],[331,332]],[[407,408,409],[410,411,412],[315,316],[318,317]]]}],Yl={2:["Providence postmaster\u2019s provisional","5\xA2",1846,"United States",1.3722],7:["Benjamin Franklin","5\xA2",1847,"United States",.7921],8:["Benjamin Franklin","5\xA2",1847,"United States",.7624],9:["George Washington","10\xA2",1847,"United States",.7947],10:["Benjamin Franklin","1\xA2",1851,"United States",.7585],12:["Benjamin Franklin","1\xA2",1851,"United States",.7867],15:["George Washington","3\xA2",1851,"United States",.7969],24:["Andrew Jackson","2\xA2",1863,"United States",.8203],25:["Abraham Lincoln","15\xA2",1866,"United States",.8161],29:["Horse and rider","2\xA2",1869,"United States",.9975],30:["Locomotive","3\xA2",1869,"United States",1],31:["George Washington","6\xA2",1869,"United States",1.0061],32:["Shield and eagle","10\xA2",1869,"United States",1.0313],33:["S.S. Adriatic","12\xA2",1869,"United States",1.01],34:["Landing of Columbus","15\xA2",1869,"United States",1.0154],35:["Declaration of Independence","24\xA2",1869,"United States",1.0092],37:["Abraham Lincoln","90\xA2",1869,"United States",.988],42:["Benjamin Franklin","1\xA2","1870s","United States",.8052],43:["Andrew Jackson","2\xA2","1870s","United States",.8389],44:["Andrew Jackson","2\xA2","1870s","United States",.8503],45:["George Washington","3\xA2","1870s","United States",.8375],48:["Edwin M. Stanton","7\xA2","1870s","United States",.8224],50:["Thomas Jefferson","10\xA2","1870s","United States",.7911],51:["Winfield Scott","24\xA2","1870s","United States",.8197],52:["Alexander Hamilton","30\xA2","1870s","United States",.8224],53:["Alexander Hamilton","30\xA2","1870s","United States",.8503],54:["Oliver Hazard Perry","90\xA2","1870s","United States",.8117],59:["Abraham Lincoln","6\xA2","1870s","United States",.8143],60:["Edwin M. Stanton","7\xA2","1870s","United States",.8091],65:["George Washington","2\xA2",1883,"United States",.8547],67:["George Washington","2\xA2",1887,"United States",.8039],68:["Benjamin Franklin","1\xA2",1890,"United States",.8475],69:["George Washington","2\xA2",1890,"United States",.885],73:["Daniel Webster","10\xA2",1890,"United States",.8897],75:["Columbus in sight of land","1\xA2",1893,"United States",1.4493],76:["Landing of Columbus","2\xA2",1893,"United States",1.4327],77:["Flagship of Columbus","3\xA2",1893,"United States",1.4205],78:["Fleet of Columbus","4\xA2",1893,"United States",1.4205],79:["Columbus seeking aid","5\xA2",1893,"United States",1.4493],80:["Welcome in Barcelona","6\xA2",1893,"United States",1.4286],81:["Restored to favor","8\xA2",1893,"United States",1.4245],82:["At the Spanish court","10\xA2",1893,"United States",1.4881],83:["Announcing the discovery","15\xA2",1893,"United States",1.5106],84:["La R\xE1bida","30\xA2",1893,"United States",1.4749],85:["Recall of Columbus","50\xA2",1893,"United States",1.4409],86:["Isabella pledging her jewels","$1",1893,"United States",1.4409],87:["Columbus in chains","$2",1893,"United States",1.5244],88:["The third voyage","$3",1893,"United States",1.4925],89:["Isabella and Columbus","$4",1893,"United States",1.4837],90:["Christopher Columbus","$5",1893,"United States",1.4925],92:["Flagship of Columbus","3\xA2",1893,"United States",1.4925],94:["At the Spanish court","10\xA2",1893,"United States",1.4827],95:["Benjamin Franklin","1\xA2",1894,"United States",.8881],97:["George Washington","2\xA2",1894,"United States",.8621],98:["Andrew Jackson","3\xA2",1894,"United States",.8895],99:["James Garfield","6\xA2",1894,"United States",.9031],100:["William T. Sherman","8\xA2",1894,"United States",.8811],101:["Daniel Webster","10\xA2",1894,"United States",.8594],105:["Benjamin Franklin","1\xA2",1898,"United States",.8489],106:["Abraham Lincoln","4\xA2",1898,"United States",.8979],108:["Marquette on the Mississippi","1\xA2",1898,"United States",1.4761],119:["Farming in the West","2\xA2",1898,"United States",1.4834],110:["Buffalo hunt","4\xA2",1898,"United States",1.4943],120:["Fr\xE9mont in the Rockies","5\xA2",1898,"United States",1.5152],112:["Guarding the wagon train","8\xA2",1898,"United States",1.4933],122:["Hardships of emigration","10\xA2",1898,"United States",1.5023],114:["Western mining","50\xA2",1898,"United States",1.5067],123:["Western cattle in storm","$1",1898,"United States",1.4837],116:["Mississippi River bridge","$2",1898,"United States",1.5082],128:["Fast lake navigation","1\xA2",1901,"United States",1.3101],129:["Fast express","2\xA2",1901,"United States",1.3115],130:["Automobile","4\xA2",1901,"United States",1.3169],131:["Niagara Falls bridge","5\xA2",1901,"United States",1.3333],132:["Sault Ste. Marie locks","8\xA2",1901,"United States",1.3075],133:["Fast ocean navigation","10\xA2",1901,"United States",1.3101],143:["Benjamin Harrison","13\xA2",1902,"United States",.8633],140:["Ulysses S. Grant","4\xA2",1903,"United States",.8622],141:["Abraham Lincoln","5\xA2",1903,"United States",.8937],142:["Daniel Webster","10\xA2",1903,"United States",.85],147:["George Washington \xB7 Plate strip","2\xA2",1903,"United States",1.8436],148:["Robert Livingston","1\xA2",1904,"United States",1.4164],149:["Thomas Jefferson","2\xA2",1904,"United States",1.4164],150:["James Monroe","3\xA2",1904,"United States",1.3889],151:["William McKinley","5\xA2",1904,"United States",1.3928],152:["Louisiana Purchase","10\xA2",1904,"United States",1.4451],154:["John Smith","1\xA2",1907,"United States",1.2853],155:["Founding of Jamestown","2\xA2",1907,"United States",1.269],156:["Pocahontas","5\xA2",1907,"United States",1.3624],162:["Benjamin Franklin","1\xA2",1908,"United States",.9066],163:["George Washington","2\xA2",1908,"United States",.9016],164:["George Washington","3\xA2",1908,"United States",.8992],165:["George Washington","15\xA2",1908,"United States",.8824],170:["Abraham Lincoln","2\xA2",1909,"United States",.8772],172:["George Washington","1\xA2",1912,"United States",.8897],171:["Parcel post \xB7 Postal clerk","1\xA2",1913,"United States",1.4793],188:["Vasco N\xFA\xF1ez de Balboa","1\xA2",1913,"United States",1.3333],189:["Pedro Miguel Locks","2\xA2",1913,"United States",1.3021],190:["Golden Gate","5\xA2",1913,"United States",1.292],191:["San Francisco Bay","10\xA2",1913,"United States",1.3021],179:["Benjamin Franklin","11\xA2",1915,"United States",.8772],178:["Benjamin Franklin","$1","1910s","United States",.9141],181:["Benjamin Franklin","13\xA2",1919,"United States",.8834],183:["Benjamin Franklin","$2",1920,"United States",1.1236],185:["Curtiss Jenny","24\xA2",1918,"United States",1.1329],184:["Inverted Jenny","24\xA2",1918,"United States",1.0761],192:["Mayflower","1\xA2",1920,"United States",1.2988],193:["Landing of the Pilgrims","2\xA2",1920,"United States",1.2821],194:["Mayflower Compact","5\xA2",1920,"United States",1.3089],195:["Huguenot\u2013Walloon ship","1\xA2",1924,"United States",1.4817],201:["Sloop Restauration","2\xA2",1925,"United States",1.1192],202:["Viking ship","5\xA2",1925,"United States",1.1131],198:["Washington at Cambridge","1\xA2",1925,"United States",1.5625],199:["Birth of Liberty","2\xA2",1925,"United States",1.5773],200:["The Minute Man","5\xA2",1925,"United States",1.5674],205:["Wright Flyer","2\xA2",1928,"United States",1.5652],206:["Aeronautics conference","5\xA2",1928,"United States",1.5616],210:["Graf Zeppelin","65\xA2",1930,"United States",2.139],215:["El Capitan, Yosemite","1\xA2",1934,"United States",.6397],216:["Grand Canyon","2\xA2",1934,"United States",1.6875],217:["Mount Rainier","3\xA2",1934,"United States",1.6],218:["Mesa Verde","4\xA2",1934,"United States",1.5359],219:["Old Faithful, Yellowstone","5\xA2",1934,"United States",.6317],220:["Crater Lake","6\xA2",1934,"United States",1.541],221:["Acadia","7\xA2",1934,"United States",1.5975],222:["Zion","8\xA2",1934,"United States",.6299],223:["Glacier","9\xA2",1934,"United States",1.6102],224:["Great Smoky Mountains","10\xA2",1934,"United States",.6519],230:["John Paul Jones and John Barry","1\xA2",1936,"United States",1.5491],231:["Decatur and Macdonough","2\xA2",1937,"United States",1.5679],232:["Farragut and Porter","3\xA2",1937,"United States",1.5517],235:["Alaska Territory \xB7 Denali","3\xA2",1937,"United States",1.5476],238:["Twin-engine transport","10\xA2",1941,"United States",1.5361],246:["U.S. Supreme Court","3\xA2",1950,"United States",1.5385],253:["Thomas Jefferson \xB7 Coil pair","2\xA2",1954,"United States",1.773],254:["Statue of Liberty","3\xA2",1954,"United States",.8666],255:["Certified mail","15\xA2",1955,"United States",.6452],256:["Children\u2019s friendship","3\xA2",1956,"United States",1.5337],251:["Whooping crane","3\xA2",1957,"United States",.6548],248:["Wild turkey","3\xA2",1956,"United States",1.5528],249:["Pronghorn","3\xA2",1956,"United States",1.548],250:["King salmon","3\xA2",1956,"United States",1.5385],260:["Project Mercury","4\xA2",1962,"United States",1.539],271:["Amelia Earhart","8\xA2",1963,"United States",.6531],273:["Montgomery Blair","15\xA2",1963,"United States",1.5217],262:["Robert H. Goddard","8\xA2",1964,"United States",1.5521],263:["John F. Kennedy","5\xA2",1964,"United States",1.5552],265:["Mary Cassatt \xB7 Mr. ZIP margin","5\xA2",1966,"United States",2.4194],272:["Johnny Appleseed","5\xA2",1966,"United States",.6346],267:["George Washington","5\xA2",1967,"United States",.8651],268:["National Grange","5\xA2",1967,"United States",.6489],270:["First Man on the Moon","10\xA2",1969,"United States",1.494],274:["Edgar Lee Masters","6\xA2",1970,"United States",.6344],275:["Environmental conservation","4 \xD7 6\xA2",1970,"United States",1.5491],277:["Love","8\xA2",1973,"United States",1.5714],278:["Robert Frost","10\xA2",1974,"United States",.6427],500:["Lunar landing \xB7 20 years","$2.40",1989,"United States",1.38],501:["Mercury \xB7 Space exploration","29\xA2",1991,"United States",1.38],502:["Venus \xB7 Space exploration","29\xA2",1991,"United States",1.38],503:["Moon \xB7 Space exploration","29\xA2",1991,"United States",1.38],504:["Mars \xB7 Space exploration","29\xA2",1991,"United States",1.38],505:["Jupiter \xB7 Space exploration","29\xA2",1991,"United States",1.38],506:["Saturn \xB7 Space exploration","29\xA2",1991,"United States",1.38],507:["Uranus \xB7 Space exploration","29\xA2",1991,"United States",1.38],508:["Neptune \xB7 Space exploration","29\xA2",1991,"United States",1.38],509:["Pluto \xB7 Space exploration","29\xA2",1991,"United States",1.38],510:["Diamond Head","41\xA2",2007,"United States",.75],511:["Five Finger","41\xA2",2007,"United States",.75],512:["Grays Harbor","41\xA2",2007,"United States",.75],513:["Umpqua River","41\xA2",2007,"United States",.75],514:["St. George Reef","41\xA2",2007,"United States",.75],515:["Acadia \xB7 National parks","Forever",2016,"United States",1.38],516:["Mount Rainier \xB7 National parks","Forever",2016,"United States",1.38],517:["Glacier Bay \xB7 National parks","Forever",2016,"United States",1.38],518:["Grand Canyon \xB7 National parks","Forever",2016,"United States",1.38],519:["Arches \xB7 National parks","Forever",2016,"United States",1.38],520:["Haleakal\u0101 \xB7 National parks","Forever",2016,"United States",1.38],521:["Route 66 \xB7 Illinois","Forever",2026,"United States",1.38],522:["Route 66 \xB7 Missouri","Forever",2026,"United States",1.38],523:["Route 66 \xB7 Kansas","Forever",2026,"United States",1.38],524:["Route 66 \xB7 Oklahoma","Forever",2026,"United States",1.38],525:["Route 66 \xB7 Texas","Forever",2026,"United States",1.38],526:["Route 66 \xB7 New Mexico","Forever",2026,"United States",1.38],527:["Route 66 \xB7 Arizona","Forever",2026,"United States",1.38],528:["Route 66 \xB7 California","Forever",2026,"United States",1.38],319:["Threepenny beaver","3 pence",1851,"Canada",1.2878],320:["Victoria \xB7 Large Queen","6\xA2",1868,"Canada",.88],321:["Imperial penny postage","2\xA2",1898,"Canada",1.3763],322:["George V","5\xA2",1922,"Canada",.8549],324:["Slanted numeral","60 r\xE9is",1844,"Brazil",1.4414],325:["Pedro II","10 r\xE9is",1866,"Brazil",.8013],327:["Ceres","1 real",1856,"Corrientes",.8822],328:["Christopher Columbus \xB7 Pair","5 and 10 centavos",1853,"Chile",1.6708],329:["Pacific Steam Navigation Company","1 real",1857,"Peru",1.2313],330:["Lima\u2013Callao railway","5 centavos",1871,"Peru",.9844],350:["Confederation arms \xB7 Block","8 \xD7 20 centavos",1859,"Granadine Confederation",1.4682],351:["Confederation arms \xB7 Strip","5 \xD7 2\xBD centavos",1859,"Granadine Confederation",3.2491],352:["Liberty","10 centavos",1877,"United States of Colombia",.8735],401:["Post Office \xB7 Victoria","1 penny",1847,"Mauritius",.9],402:["Post Paid \xB7 Victoria","2 pence",1848,"Mauritius",.87],403:["Penny Red \xB7 Plate 148","1 penny","19th century","Great Britain",.8427],384:["Ceres","40 centimes",1850,"France",.85],385:["Napoleon III","1 centime","1860s","France",.845],386:["Isabella II","6 cuartos",1850,"Spain",.8109],387:["Isabella II \xB7 Color error","2 reales",1851,"Spain",.83],388:["Lion and axe","4 skilling",1855,"Norway",.8339],390:["Victor Emmanuel II","15 centesimi",1863,"Kingdom of Italy",.9576],391:["Victor Emmanuel II","40 centesimi",1863,"Kingdom of Italy",.8426],392:["Giuseppe Garibaldi","15 centesimi",1910,"Kingdom of Italy",.7978],393:["Turin\u2013Rome air mail","25 centesimi",1917,"Kingdom of Italy",1.5566],381:["Sphinx and pyramid","1 piastre",1867,"Egypt",1.2638],382:["Fuad I","50 piastres",1926,"Egypt",.559],383:["Suez Canal Company","20 centimes",1868,"Egypt",1.2987],379:["Lion of Judah","4 guerches",1894,"Ethiopia",.835],380:["Throne of Solomon","\xBC guerche",1909,"Ethiopia",.6801],405:["Elizabeth II","10 shillings",1953,"Nigeria",1.576],406:["Coronation pair \xB7 George VI","2 \xD7 \xBD penny",1937,"South Africa",1.5388],404:["Lion","50 cents",1964,"Kenya",.872],355:["Universal postage","1 penny",1901,"New Zealand",.8267],357:["Dragons","48 mon",1871,"Japan",1.0184],358:["Cherry blossoms","10 sen",1872,"Japan",.9003],359:["New Year \xB7 Mount Fuji","1\xBD sen",1935,"Japan",.8414],360:["Nikk\u014D National Park","2 sen",1938,"Japan",.6164],361:["Letter Writing Week \xB7 Kyoto","24 yen",1958,"Japan",1.3459],362:["Letter Writing Week \xB7 Sailing ships","30 yen",1959,"Japan",1.3563],363:["Letter Writing Week \xB7 Hakone","30 yen",1961,"Japan",1.3382],364:["Letter Writing Week \xB7 Nihonbashi","40 yen",1962,"Japan",1.3487],353:["George V","1 penny",1914,"Australia",.8357],354:["Kangaroo and map","\xA32",1913,"Australia",.7687],356:["Inverted Lake Taup\u014D","4 pence",1904,"New Zealand",.8491],366:["Queen Victoria","4 annas",1854,"India",.9302],367:["Queen Victoria \xB7 Imprimatur","2 annas",1856,"India",.8743],368:["Edward VII","1 rupee",1902,"India",.8403],365:["Lion Capital of Ashoka","1\xBD annas",1947,"India",.6078],369:["Mahatma Gandhi","10 rupees",1948,"India",.6634],370:["Shatrunjaya temples","15 rupees",1949,"India",1.3426],371:["Small Dragon","1 candareen",1885,"Imperial China",.8606],372:["Coiling dragon","\xBD cent",1897,"Imperial China",.8591],373:["Carp","20 cents",1902,"Imperial China",.8641],374:["Coiling dragon","7 cents",1908,"Imperial China",.8744],375:["Coiling dragon","3 cents",1910,"Imperial China",.846],376:["Temple of Heaven","2 cents",1909,"Imperial China",1.3178],377:["Chinese junk","5 cents",1923,"Republic of China",.9042],378:["Reaper","20 cents",1923,"Republic of China",.8829],344:["King Chulalongkorn","1 solot",1883,"Siam",.8594],345:["King Chulalongkorn","1 att",1883,"Siam",.8056],346:["King Chulalongkorn","1 sio",1883,"Siam",.8578],347:["King Chulalongkorn","1 sik",1883,"Siam",.8808],348:["King Chulalongkorn","1 fueang",1883,"Siam",.8473],349:["King Chulalongkorn","1 salung",1883,"Siam",.8621],341:["Black One","1 kreuzer",1849,"Kingdom of Bavaria",.9862],413:["Imperial arms","3 kreuzer",1850,"Austrian Empire",.8389],414:["Tughra \xB7 Block of four","",1863,"Ottoman Empire",.7369],333:["Victor Emmanuel II","5 centesimi",1851,"Kingdom of Sardinia",.8813],334:["Fleur-de-lis","5 centesimi",1852,"Duchy of Parma",.8179],335:["Estense eagle","25 centesimi",1852,"Duchy of Modena",.8778],336:["Lion of Tuscany","1 crazia",1853,"Grand Duchy of Tuscany",.8511],337:["Naples \xB7 Royal arms","\xBD grano",1858,"Kingdom of the Two Sicilies",.9853],338:["Sicily \xB7 Ferdinand II","\xBD grano",1859,"Kingdom of the Two Sicilies",.9007],339:["Provisional government","\xBD bajocco",1859,"Romagna",.8533],340:["Crossed keys","2 centesimi",1867,"Papal States",1.1691],342:["Imperial yacht","5 marks","Early 1900s","German Caroline Islands",1.4578],415:["Germania \xB7 Overprint","2 pfennig",1920,"Free City of Danzig",.8507],416:["City view","1 gulden","1930s","Free City of Danzig",1.3394],326:["Confederation arms","5 centavos",1858,"Argentine Confederation",1.0239],300:["Prague Castle \xB7 Hrad\u010Dany","200 h","1918\u201320","Czechoslovakia",1.2097],301:["Breaking the chains","50 h",1920,"Czechoslovakia",.8689],302:["Newspaper post \xB7 Falcon","2 h",1918,"Czechoslovakia",1.0124],303:["Chain breaker \xB7 Verigar","15 h",1919,"Kingdom of Serbs, Croats and Slovenes",.9767],304:["King Peter I","2 dinars",1921,"Kingdom of Serbs, Croats and Slovenes",.8822],305:["King Alexander","1 dinar",1923,"Kingdom of Serbs, Croats and Slovenes",.8487],394:["Royal portrait","3 dinars",1926,"Kingdom of Serbs, Croats and Slovenes",.8105],395:["Alexander I","30 dinars",1931,"Yugoslavia",.8075],396:["Peter II","1 dinar",1935,"Yugoslavia",.8329],397:["Partisan","6 dinars",1945,"Yugoslavia",1.25],398:["Fruit harvest","10 dinars","1950s","Yugoslavia",.7989],399:["Sisak ironworks","10 dinars","1950s","Yugoslavia",.7678],400:["Railways","50 dinars",1986,"Yugoslavia",1.1254],306:["Imperial arms","10 kopeks",1857,"Russian Empire",.7294],307:["Sword breaking a chain","35 kopeks",1918,"Soviet Russia",.8072],308:["Surcharged 250 rubles","7,500 rubles",1922,"Soviet Russia",.93],309:["Surcharged 50 kopeks","30 rubles","1920s","Soviet Russia",.7462],418:["Republic arms","2 kopeks",1921,"Far Eastern Republic",.8005],417:["Chita issue","20 kopeks",1922,"Far Eastern Republic",.7032],311:["Hammer and compass \xB7 Official mail","12 pfennig",1954,"East Germany",.8667],310:["Postal centenary \xB7 Mounted courier","10 kopeks",1958,"Soviet Union",1.3783],343:["Union of Egypt and Syria","15 milliemes",1958,"United Arab Republic",.51],312:["Orange tree","1 penny",1868,"Orange Free State",.8567],313:["V.R.I. overprint","1 penny",1900,"Orange Free State",.8581],331:["Victoria Falls","1 shilling",1955,"Rhodesia and Nyasaland",1.2179],332:["Kariba hydroelectric station","3 pence",1960,"Rhodesia and Nyasaland",1.5],407:["Hawaiian Missionary","13\xA2",1851,"Kingdom of Hawai\u02BBi",.7301],408:["Kamehameha III","13\xA2",1853,"Kingdom of Hawai\u02BBi",.8],409:["Kamehameha V","5\xA2",1866,"Kingdom of Hawai\u02BBi",.7916],410:["Mataio Kek\u016Ban\u0101o\u02BBa","18\xA2",1871,"Kingdom of Hawai\u02BBi",.8356],411:["Princess Victoria Kam\u0101malu","1\xA2",1878,"Kingdom of Hawai\u02BBi",.7878],412:["Queen Lili\u02BBuokalani","2\xA2",1891,"Kingdom of Hawai\u02BBi",.8174],315:["Heraldic flowers","5 pence",1860,"Newfoundland",.9967],316:["Francis Bacon","6\xA2",1910,"Newfoundland",.7722],318:["Colonial Building","20\xA2",1928,"Newfoundland",1.25],317:["Balbo flight \xB7 Air mail","$4.50",1933,"Newfoundland",1.5202]},Su=n=>n>=500?Em(n,Yl[n]):window.stampScans?.[n]||"assets/stamps/"+n+".webp";var Xt=n=>document.getElementById(n),Jd=(n,e,t)=>Math.max(e,Math.min(t,n)),za=(n,e,t)=>{let i=document.createElement(n);return i.className=e,t&&(i.textContent=t),i};function D_(n){let e=Xt("stampLoupe"),t=Xt("stampGlass"),i=Xt("specimen"),s=new Map,r,o=1,a=0,l=0,c,h,u=!1;function p(){let x=Math.max(0,(i.width*o-t.clientWidth)/2+14),v=Math.max(0,(i.height*o-t.clientHeight)/2+14);a=Jd(a,-x,x),l=Jd(l,-v,v),i.style.transform="translate("+a+"px,"+l+"px) scale("+o+")",Xt("actualSize").textContent=Math.round(o*100)+"%",Xt("smallerStamp").disabled=o===1,Xt("largerStamp").disabled=o===4,t.style.cursor=o===1?"zoom-in":s.size?"grabbing":"grab"}function d(x,v=0,M=0){let S=Jd(x,1,4);a=v-(v-a)*S/o,l=M-(M-l)*S/o,o=S,o===1&&(a=l=0),p()}function m(x,v){let M=t.getBoundingClientRect();return[x-M.left-M.width/2,v-M.top-M.height/2]}function y(x,v){let[M,S,E,T,b]=Yl[v];g(x),Xt("specimenName").textContent=M,Xt("specimenInfo").textContent=[T,E,S,v>=500?"Illustration":null].filter(Boolean).join("  \xB7  "),i.src=Su(v),i.alt=M;let w=x.querySelector("img").getBoundingClientRect();if(i.style.aspectRatio=b,i.style.setProperty("--ratio",b),e.showModal(),d(1),!n.matches){let A=i.getBoundingClientRect(),C=w.left+w.width/2-A.left-A.width/2,P=w.top+w.height/2-A.top-A.height/2;h=i.animate([{transform:"translate("+C+"px,"+P+"px) scale("+w.width/A.width+")"},{transform:"translate("+C*.56+"px,"+P*.56+"px) scale(.73) rotate(-3deg)",offset:.4},{transform:"none"}],{duration:360,easing:"cubic-bezier(.2,.65,.2,1)"})}}function g(x){r=x,r.classList.add("empty")}function f(){if(!e.open)return;h?.cancel();let x=r.querySelector("img").getBoundingClientRect(),v=i.getBoundingClientRect();if(r.classList.remove("empty"),e.close(),s.clear(),c=null,r.focus({preventScroll:!0}),!n.matches&&x.width){let M=v.left+v.width/2-x.left-x.width/2,S=v.top+v.height/2-x.top-x.height/2;r.querySelector("img").animate([{transform:"translate("+M+"px,"+S+"px) scale("+v.width/x.width+")"},{transform:"none"}],{duration:280,easing:"ease-out"})}}Xt("putBack").onclick=f,Xt("smallerStamp").onclick=()=>d(o/1.5),Xt("largerStamp").onclick=()=>d(o*1.5),Xt("actualSize").onclick=()=>d(1),e.oncancel=x=>{x.preventDefault(),f()},window.addEventListener("keydown",x=>{if(!(!e.open||x.ctrlKey||x.metaKey||x.altKey)){if(x.key==="Escape")f();else if(["+","="].includes(x.key))d(o*1.5);else if(x.key==="-")d(o/1.5);else if(x.key==="0")d(1);else if(x.key.startsWith("Arrow"))a+=x.key==="ArrowRight"?-48:x.key==="ArrowLeft"?48:0,l+=x.key==="ArrowDown"?-48:x.key==="ArrowUp"?48:0,p();else return;x.preventDefault()}}),t.onwheel=x=>{x.preventDefault(),d(o*Math.exp(-x.deltaY*.0035),...m(x.clientX,x.clientY))};function _(){let[x,v]=s.values();return v?{u:(x.x+v.x)/2,v:(x.y+v.y)/2,d:Math.hypot(x.x-v.x,x.y-v.y)||1}:{u:x.x,v:x.y,d:1}}return t.onpointerdown=x=>{x.button===0&&(u=!1,h?.finish(),t.setPointerCapture(x.pointerId),s.set(x.pointerId,{x:x.clientX,y:x.clientY}),c={..._(),tap:s.size===1,over:x.target===i},p())},t.onpointermove=x=>{if(!s.has(x.pointerId)||!c)return;s.set(x.pointerId,{x:x.clientX,y:x.clientY});let v=_(),M=v.u-c.u,S=v.v-c.v;c.tap&&Math.hypot(M,S)<5||(a+=M,l+=S,d(o*v.d/c.d,...m(v.u,v.v)),c=v)},t.onpointerup=t.onpointercancel=t.onlostpointercapture=x=>{s.delete(x.pointerId)&&(x.type==="pointerup"&&c?.tap&&(c.over?d(o>1?1:2.2,...m(x.clientX,x.clientY)):u=!0),c=s.size?_():null,p())},t.onclick=()=>{u&&f()},window.addEventListener("resize",()=>{e.open&&d(1)}),{lift:y,putBack:f,mount:g,get active(){return e.open}}}function Cm({reduce:n,stop:e}){let t=Xt("albumReader"),i=Xt("stampBook"),s=Xt("albumPages"),r=Xt("volume"),o=matchMedia("(max-aspect-ratio:1/1)"),a=D_(n),l=Eo.map(()=>0),c=0,h=null,u,p=!1,d=()=>o.matches?1:2,m=()=>Eo[c],y=()=>Math.floor(l[c]/d())*d(),g=()=>m().pages.length;for(let S of Eo)r.add(new Option(S.title));function f(S,E){let T=m().pages[S],b=za("section","albumLeaf "+E);b.setAttribute("aria-label",m().title+", page "+(S+1));let w=za("div","leafContents");for(let A of T){let C=za("div","stockStrip"),P=A.reduce((F,L)=>F+Yl[L][4],0),k=Math.min(110/T.length,(96-A.length*2.2)/P);for(let F of A){let[L,N,z,H,W]=Yl[F],V=za("button","mounted"),B=za("img","stampImage");B.draggable=!1,B.alt=L,F<500&&!window.stampScans&&B.addEventListener("error",()=>setTimeout(()=>{B.isConnected&&(B.src=Su(F))},300),{once:!0}),B.src=Su(F),V.dataset.stamp=F,V.style.width=k*W+"%",V.style.aspectRatio=W,V.style.setProperty("--tilt",(F*17%23-11)*.115+"deg"),V.style.setProperty("--offset",(F*3%7-3)*.45+"%"),V.setAttribute("aria-label",["Examine "+L,H,N,z].filter(Boolean).join(", ")),V.setAttribute("aria-haspopup","dialog"),V.append(B),V.onclick=X=>{h||p&&X.detail||!B.naturalWidth||(l[c]=S,a.lift(V,F))},C.append(V)}w.append(C)}return b.append(w),b}function _(){h&&(h.cancel(),h=null);let S=y(),E=d();i.classList.toggle("onePage",E===1),t.style.setProperty("--cover",m().cloth),i.classList.toggle("blackStock",m().dark),s.replaceChildren(f(S,E===1?"right":"left")),E===2&&s.append(f(S+1,"right")),Xt("pageBack").disabled=S===0,Xt("pageAhead").disabled=S+E>=g(),Xt("leafCount").textContent=(E===1?S+1:S+1+" \u2013 "+(S+2))+" / "+g(),s.inert=!1}function x(S){let E=y()+d()*S;if(h||E<0||E>=g())return;if(l[c]=E,n.matches){_();return}let T=S>0,b=d()===1,w=s.querySelector(b||T?".right":".left"),A=b?"right":T?"left":"right",C=f(E+(!b&&!T?1:0),A),P=b?C:f(E+(T?1:0),T?"right":"left");w.before(P),w.style.zIndex=2;let k=za("div","glassine "+(b||T?"right":"left"));w.after(k),k.animate([{opacity:0,transform:"rotateY(0deg)"},{opacity:.82,transform:"rotateY(0deg)",offset:.24},{opacity:.67,transform:"rotateY("+-S*75+"deg)",offset:.58},{opacity:.14,transform:"rotateY("+-S*179+"deg)"}],{duration:b?215:450,easing:"ease-in-out"}),s.inert=!0;let F=S*-90,L={transform:"rotateY("+F+"deg)",filter:"brightness(.68)"},N={transform:"rotateY(0)",filter:"brightness(1)"};h=w.animate([N,L],{duration:215,easing:"ease-in",fill:"forwards"}),h.onfinish=()=>{if(w.remove(),b){_();return}s.append(C),C.style.zIndex=2,h=C.animate([{...L,transform:"rotateY("+-F+"deg)"},N],{duration:245,easing:"ease-out"}),h.onfinish=_}}function v(S=0){t.open||(e(),c=S,document.body.classList.add("browsing"),r.selectedIndex=c,_(),t.showModal(),Xt("closeAlbum").focus())}function M(){t.open&&(a.putBack(),h?.cancel(),h=null,u=null,document.body.classList.remove("browsing"),t.close(),s.replaceChildren())}return r.onchange=()=>{c=r.selectedIndex,_(),Xt("closeAlbum").focus()},Xt("closeAlbum").onclick=M,Xt("pageAhead").onclick=()=>x(1),Xt("pageBack").onclick=()=>x(-1),t.oncancel=S=>{S.preventDefault(),M()},window.addEventListener("keydown",S=>{if(!(!t.open||a.active||S.defaultPrevented||S.target===r||S.metaKey||S.ctrlKey||S.altKey)){if(S.key==="Escape")M();else if(S.key==="ArrowLeft"||S.key==="PageUp")x(-1);else if(S.key==="ArrowRight"||S.key==="PageDown")x(1);else return;S.preventDefault()}}),i.onpointerdown=S=>{S.isPrimary&&S.button===0&&!h&&(p=!1,u=[S.clientX,S.clientY])},i.onpointermove=S=>{!u||!S.isPrimary||Math.abs(S.clientX-u[0])>12&&(p=!0,i.setPointerCapture(S.pointerId))},i.onpointerup=S=>{if(!u||!S.isPrimary)return;let E=S.clientX-u[0],T=S.clientY-u[1];u=null,Math.abs(E)>36&&Math.abs(E)>Math.abs(T)&&(p=!0,x(E<0?1:-1))},i.onpointercancel=()=>{u=null},i.onclick=S=>{if(p){p=!1;return}if(S.target.closest("button"))return;let E=i.getBoundingClientRect(),T=(S.clientX-E.left)/E.width;(T<.22||T>.78)&&x(T>.5?1:-1)},o.addEventListener("change",()=>{if(!t.open)return;let S=a.active&&s.querySelector(".empty").dataset.stamp;_(),S&&a.mount(s.querySelector('[data-stamp="'+S+'"]'))}),{open:v,close:M,get active(){return t.open}}}var Tu=[[-1.96485,-1.60778,.59894,.079,76],[-1.9853,-1.6207,.5659,-.022,70],[-1.97819,-1.61568,.53249,.068,12],[-1.98318,-1.61722,.49927,-.01,86],[-1.99426,-1.6193,.46604,.101,96]],Au=.0285,L_=.42854,Im=n=>L_+(5-n)*Au,Dm=new pn(new I(-2.18,.427,-1.79),new I(-1.78,.62,-1.44));function k_(n,e){for(let t of[...e]){if(t.name!=="Family | Books and stationery")continue;let i=t.material.uniforms.id.value,s=Tu.findIndex(p=>p[4]===i);if(s<0&&i!==91)continue;let r=t.geometry,o=r.attributes.position,a=new I,l=new Int8Array(o.count).fill(-1);for(let p=0;p<o.count;p++){if(a.fromBufferAttribute(o,p),!Dm.containsPoint(a))continue;let d=s>=0?s:[.5625,.5293,.4962,.4631,0].findIndex(x=>a.y>x);l[p]=d,d===2&&(a.x-=.009,a.z-=.022);let[m,y,g,f]=Tu[d],_=(a.z-y)*Math.cos(f)-(a.x-m)*Math.sin(f);o.setXYZ(p,a.x+.087*_*Math.sin(f),Im(d)+(a.y-g)*Au/.0375,a.z-.087*_*Math.cos(f))}r.computeBoundingSphere();let c=Array.from(Tu,()=>[]),h=[],u=r.index.array;for(let p=0;p<u.length;p+=3)(c[l[u[p]]]||h).push(u[p],u[p+1],u[p+2]);r.setIndex(h);for(let[p,d]of c.entries()){if(!d.length)continue;let m=i===91,y=new ot(m?Eo[p].dark?"#383842":"#f7f5ef":Eo[p].cloth);!m&&p===0&&y.multiplyScalar(.72);let g=new at;for(let[v,M]of Object.entries(r.attributes))g.setAttribute(v,M);g.setIndex(d);let f=t.material,_=new Ne({vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,side:f.side,uniforms:{...f.uniforms,base:{value:new I(...y)},id:{value:m?91:94},rough:{value:m?.78:.59},cloth:{value:0}}}),x=new Oe(g,_);x.name=m?"Album | Leaves":"Album | Binding",x.userData={group:t.userData.group,volume:p},n.add(x),e.push(x)}}}function Lm(){let n=new I(-2.465,.922,-2.18),e=new Ot;return e.position.copy(n),e.lookAt(-2.058,.469,-1.628),[n.toArray(),e.quaternion.toArray(),xe.degToRad(43)]}function Rm(n,e,t,i){n.save(),n.translate(e,t),n.scale(i/100,i/100),n.lineWidth=3.2,n.strokeRect(-50,-50,100,100),n.beginPath();for(let s=0;s<24;s++){let r=Math.PI*s/12,o=s%2?34:s%6?39:52;n.lineTo(o*Math.cos(r),o*Math.sin(r))}n.closePath(),n.stroke(),n.fill(new Path2D("M0 -30L6 -6 30 0 6 6 0 30 -6 6 -30 0 -6 -6Z")),n.restore()}function Pm(n,e){let t=document.createElement("canvas");t.width=n?900:1200,t.height=n?1200:96;let i=t.getContext("2d");if(i.strokeStyle=i.fillStyle="#ffcf62",n){for(let o of[303,313])i.fillRect(o,0,5,1200);Rm(i,154,1027,78);let r=i.createLinearGradient(22,0,53,0);for(let[o,a]of[[0,"#0000"],[.4,"#2c0c0080"],[.59,"#ffffff24"],[1,"#fff0"]])r.addColorStop(o,a);i.fillStyle=r,i.fillRect(22,0,31,1200)}else{for(let r of[13,302,596,890,1160])i.fillRect(r,0,5,96),i.fillRect(r+24,0,5,96);Rm(i,1030,48,67)}let s=new Jt(t);return s.anisotropy=8,new Ne({transparent:!0,depthWrite:!1,uniforms:{image:{value:s},night:e},vertexShader:`varying vec2 st; varying vec3 view;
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
     }`})}function km({scene:n,meshes:e,night:t,camera:i}){k_(n,e);let s=Pm(!0,t),r=Pm(!1,t);Tu.forEach(([d,m,,y],g)=>{let f=Im(g),_=new Oe(new Rt(.242,.332),s);_.position.set(d,f+3e-4,m),_.rotation.set(-Math.PI/2,-Math.PI/2-y,0,"YXZ");let x=new Oe(new Rt(.33,Au*.935),r);x.position.set(d+.12545*Math.sin(y),f-Au*.5,m-.12545*Math.cos(y)),x.rotation.y=Math.PI-y;for(let v of[_,x])v.name="Album | Gold tooling",v.userData.group=7,n.add(v),e.push(v)});let o=new Dn,a=Dm.clone().expandByPoint(new I(-2.46,.42,-1.84)),l=new fe,c=new I,h=Object.entries(kr).map(([d,m])=>({name:d,a:Ol(m),b:Ol(m).add(new I(Math.sin(m.angle),0,Math.cos(m.angle)).multiplyScalar(.144))}));h.push({name:"pad",a:To,b:To});function u(d){return c.copy(d).project(i),new fe((c.x+1)*innerWidth/2,(1-c.y)*innerHeight/2)}let p=e.filter(d=>d.isMesh&&d.userData.group<=10&&!d.material.transparent);return(d,m)=>{if(i.position.y>3.4||a.distanceToPoint(i.position)>5.5||(o.setFromCamera({x:d.clientX*2/innerWidth-1,y:1-d.clientY*2/innerHeight},i),!o.ray.intersectsBox(a)))return null;let y=o.intersectObjects(p,!1)[0],g=y?.object;if(!g)return null;if(g.userData.stationery)return g.userData.stationery;if(g.userData.volume!=null)return g.userData.volume;if(g.name!=="Family | Coffee table")return null;if(m.visible&&o.intersectObject(m,!1)[0]?.distance<y.distance)return"sheet";let f=l.set(d.clientX,d.clientY),_=d.pointerType==="touch"?19:7,x=null;for(let{a:v,b:M,name:S}of h){let E=u(v),T=u(M).sub(E),b=xe.clamp(f.clone().sub(E).dot(T)/(T.lengthSq()||1),0,1),w=f.distanceTo(E.addScaledVector(T,b));w<_&&(_=w,x=S)}return x}}var Um=`uniform float isNight;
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
`;var{sin:sn,cos:sr,PI:Br,sqrt:N_,pow:Qd}=Math,ir=I,Eu=n=>Math.exp(-n*n),Or=.8;function ep(n,e,t){n*=Or,e=.0485+(e-.0485)*Or,t*=Or;let i=xe.clamp(e/.075,0,1.293),s=Math.max(e-.075*i,0),r=.957+(.048+t)*sr(i)-s*.962+Math.min(e+.11,0)*.09,o=-.473-(.048+t)*sn(i)-s*.274-Math.min(e,0);return new ir(-2.95-n,r,o)}function $d(n,e,t){let i=[],s=[],r=[];for(let a=0;a<=n;a++)for(let l=0;l<e;l++){let[c,h,u]=t(a/n,l*2*Br/e);if(i.push(c.x,c.y,c.z),s.push(h,u),a===n)continue;let p=a*e+l,d=a*e+(l+1)%e;r.push(p,p+e,d,d,p+e,d+e)}let o=new at;return o.setAttribute("position",new Ke(i,3)),o.setAttribute("uv",new Ke(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function F_(n,e){let t=sn(e),i=sr(e),s=1-n,r=.156*Qd(s,.81)+.009,o=.72-.15*sn(Br*n)+.25*n*n,a=r*t,l=-.116+.284*n+.027*sn(Br*n)+sn(o)*a,c=.035+.207*n-.017*sn(Br*n)+.008*sn(8*n+1)-sr(o)*a,h=t-.16*sn(6*n+.7),u=.011*sn(8*h+1.1)+.006*sn(16*t+5*n)-.025*Eu((h+.26)*5.4)+.017*Eu((h-.48)*4)+.009*sn(23*n+4*t)*Eu((n-.77)*5),d=.003+(.021+.034*s+u)*(1+i)*.5*xe.smoothstep(n,-.015,.21)+.007*Eu((n-.87)*8);return[ep(l,c,d),a+.004*sn(5*t+3*n)*s,.367*n+.009*sn(4*t+6*n)*s]}function z_(n,e){let t=2*n-1,i=Qd(Math.max(0,1-Qd(t,10)),.45),s=.172*t,r=-.043*sn(e)*i+.005*sr(t*8)-.009*t*t,o=-.118+.659*s+.752*r,a=.039-.752*s+.659*r,l=.034+.028*i*sr(e)+.003*sn(17*t+e);return[ep(o,a,l),s,e]}function B_(n,e){let t=.041*(1+.038*sn(5*e)*sn(7*Br*n)),i=new ir(-sr(Br*n),sn(Br*n)*sn(e),sn(Br*n)*sr(e));return[ep(.181,.265,.048).addScaledVector(i,t*Or),n,e]}function O_(n){let t=new rt(new Float32Array(201600),3),i=new rt(new Float32Array(22400*9),3),s=new rt(new Float32Array(22400*6),2),r=1612;function o(){return r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296}let a=new ir,l=new ir,c=new ir,h=new ir,u=new ir,p=new ir,d=new ir,m=0;for(let g of n){let{position:f,normal:_}=g.attributes,x=g.index.array,v=[],M=0;for(let T=0;T<x.length;T+=3)a.fromBufferAttribute(f,x[T]),l.fromBufferAttribute(f,x[T+1]).sub(a),c.fromBufferAttribute(f,x[T+2]).sub(a),M+=l.cross(c).length(),v.push(M);let S=m===0?16400:22400,E=0;for(let T=m;T<S;T++){let b=M*(T-m+o())/(S-m);for(;v[E]<b;)E++;let w=3*E,A=N_(o()),C=A*o();h.setScalar(0),u.setScalar(0);for(let L=0;L<3;L++){let N=L===0?1-A:L===1?A-C:C;h.addScaledVector(a.fromBufferAttribute(f,x[w+L]),N),u.addScaledVector(a.fromBufferAttribute(_,x[w+L]),N)}u.normalize();let P=sn(95*h.x+57*h.z+2*sn(103*h.y)),k=sr(134*h.y-81*h.x+P);a.set(.39*P+.16,.43*k-.36,.46*sr(97*h.x-123*h.z)),l.set(o()-.5,o()-.5,o()-.5),d.copy(u).add(a).addScaledVector(l,.47).normalize(),p.crossVectors(d,l).setLength((19e-5+64e-5*o())*Or),d.multiplyScalar((.009+.012*o()+.003*k)*Or).add(h);let F=.76+.18*P+.12*k+.47*o();for(let L=0;L<3;L++){let N=3*T+L,z=L===2?d:a.copy(h).addScaledVector(p,L?1:-1);t.setXYZ(N,z.x,z.y,z.z),i.setXYZ(N,u.x,u.y,u.z),s.setXY(N,F,L===2?1:0)}}m=S}let y=new at;return y.setAttribute("position",t),y.setAttribute("normal",i),y.setAttribute("uv",s),y}function Nm(n){let e=$d(72,28,z_),t=$d(26,40,B_);function i(s,r,o){let a=new Ne({uniforms:{isNight:n.isNight,secondary:n.secondary,bathPlane:n.bathPlane},defines:{[o]:1},side:Ut,fragmentShader:Um,vertexShader:`
        varying vec3 wp,axis;
        varying vec2 weave;
        void main(){
          wp=position;axis=normal;weave=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`}),l=new Oe(r,a);return l.name="Family | Christmas hat \xB7 "+s,l.userData.group=7,l}return[i("Buffalo plaid",$d(88,96,F_),"PLAID"),i("Cuff",e,"FUR"),i("Pom-pom",t,"FUR"),i("Guard hairs",O_([e,t]),"HAIR")]}var Fm=(n,e,t)=>Math.max(e,Math.min(t,n));function Zl(n){let e=Math.sin(n*12.9898+56.39)*43758.5453;return 2*(e-Math.floor(e))-1}function V_(n){let e=(n-66)/44,t=-3.5+5.7*Zl(n)+7*e**3;return 440*2**((n-69+t/100)/12)}function zm(){let n,e,t,i=new Set;function s(){if(!n){n=new AudioContext({latencyHint:"interactive"});let l=n.createDynamicsCompressor();l.threshold.value=-12,l.knee.value=9,l.ratio.value=5,l.attack.value=.003,l.release.value=.21,l.connect(n.destination),e=n.createGain(),e.gain.value=.224,e.connect(l);let c=n.createConvolver(),h=n.sampleRate,u=n.createBuffer(2,Math.floor(h*.82),h);for(let m=0;m<2;m++){let y=u.getChannelData(m),g=0;for(let f=Math.floor(h*.011);f<y.length;f++)g=.78*g+.22*(2*Math.random()-1),y[f]=g*Math.exp(-8*f/y.length)}c.buffer=u;let p=n.createGain();p.gain.value=.95,e.connect(c).connect(p).connect(l),t=n.createBuffer(1,Math.floor(h*.09),h);let d=t.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=(2*Math.random()-1)*Math.exp(-6*m/d.length)}if(n.state!=="running")return n.resume()}function r(l,c,h,u){let p=n.createBufferSource(),d=n.createBiquadFilter(),m=n.createGain();p.buffer=t,d.type="lowpass",d.frequency.value=h,m.gain.value=u,p.connect(d).connect(m).connect(l),p.start(c)}function o(l,c){if(!e)return;let h=n.currentTime;for(let b of i)b.note===l&&b.stop(.023);i.size>=16&&i.values().next().value.stop(.018);let u=n.createStereoPanner(),p=n.createGain();u.pan.value=(l-64)*.009,p.connect(u).connect(e);let d=V_(l),m=Fm((l-29)/74,0,1),y=2.2*2**(-(l-42)/29),g=h+.002,f=g+Math.min(13,y*7),_=[],x={note:l,stop(b){if(!i.delete(x))return;let w=Math.max(n.currentTime,g+.04);p.gain.setTargetAtTime(0,w,b);for(let A of _)A.stop(w+b*7)}};i.add(x),r(u,g,1060+m*1250,1.7*c);for(let b of[118,272,520,974]){let w=n.createOscillator(),A=n.createGain();w.frequency.value=b+12*Zl(l+b),A.gain.setValueAtTime(1e-4,g),A.gain.exponentialRampToValueAtTime(.196*c,g+.003),A.gain.exponentialRampToValueAtTime(1e-4,g+.128),w.connect(A).connect(p),w.start(g),w.stop(g+.14)}let v=(2.55+1.05*Zl(l+37))*(1.55-m),M=l<32?[0]:l<45?[0,v]:[0,-v,v*.84],S=28e-5+65e-5*(1-m)**6+.0031*m**6,E=.8+c*.81,T=c*(.8+.22*m);for(let b=1;b<=22;b++){let w=d*b*Math.sqrt((1+S*b*b)/(1+S));if(w>=Math.min(12800,n.sampleRate*.45))break;let A=Math.abs(Math.sin(b*Math.PI/8.16)),C=b===1?.51+.55*m:2*A*(1+.24*Zl(l*61+b))*Math.exp(-w/(3850*E))/b**(.76+.42*m);if(C<.002)continue;let P=y/(1+.115*(b-1)**1.34),k=b<=7?M.length:1;for(let F=0;F<k;F++){let L=n.createOscillator(),N=n.createGain();L.frequency.value=w*2**(M[F]/1200);let z=T*C*(F===0?1:.35)/(1+.35*(k-1)),H=g+F*62e-6+5e-4*(1+Zl(b*143+l)),W=H+.001+(.0031-.002*m)/b,V=W+Math.min(.135,.9*P,.54/b),B=Math.min(f,V+P*6);N.gain.setValueAtTime(0,H),N.gain.linearRampToValueAtTime(z,W),N.gain.exponentialRampToValueAtTime(z*(b===1?.64:b===2?.5:.59/b**.4),V),N.gain.exponentialRampToValueAtTime(z*45e-5,B),L.connect(N).connect(p),_.length===0&&(L.onended=()=>i.delete(x)),_.push(L),L.start(H),L.stop(B)}}}function a(l){for(let c of i)c.note===l&&l<89&&c.stop(.041+.057*Fm((63-l)/42,0,1))}return{prepare:s,strike:o,damp:a,quiet(){for(let l of i)l.stop(.022)}}}var ls=n=>document.getElementById(n),Cu=-3.532632,Ru=.025865,np=-3.926,Bm="AWSEDFTGYHUJK",Om=["C","C\u266F","D","D\u266F","E","F","F\u266F","G","G\u266F","A","A\u266F","B"],tp=n=>Om[n%12]+(Math.floor(n/12)-1),Vm=n=>Cu+(n-26)*Ru;function G_(n){let e=[],t=[],i=[];for(let s=21;s<=108;s++){let r=Om[s%12].includes("\u266F"),o=t.length+(r?0:.5),a={n:s,sharp:r,u:o,x:Vm(o),vertices:[],down:!1};e[s]=a,r?i[o]=a:t.push(a)}for(let s of n){if(s.name!=="Family | Keyboard")continue;let r=s.material.uniforms.id.value;if(r!==39&&r!==81)continue;let o=s.geometry,{position:a,normal:l}=o.attributes;a.setUsage(Lr);for(let c=0;c<o.index.count;c+=3){let h=o.index.getX(c);o.index.setX(c,o.index.getX(c+1)),o.index.setX(c+1,h)}for(let c=0;c<a.count;c++){let h=2*Cu-a.getX(c),u=a.getY(c);if(a.setX(c,h),l.setX(c,-l.getX(c)),r===39&&u<.73)continue;let p=26+(h-Cu)/Ru,d=r===39?i[Math.round(p)]:t[Math.floor(p)];d.p=a,d.vertices.push(c,u,Math.max(0,a.getZ(c)-np)*(d.sharp?.087:.065))}o.computeBoundingSphere()}return{keys:e,white:t,black:i}}function Gm({camera:n,meshes:e,queue:t,sit:i,resize:s}){let{keys:r,white:o,black:a}=G_(e),l=ls("instrument"),c=ls("keybed"),h=ls("sustain"),u=zm(),p=new Map,d=new Set,m=new Dn,y=new I,g=new pn(new I(-4.3,.02,-4.36),new I(-2.76,1.13,-3.54)),f=e.filter(B=>B.isMesh&&B.userData.group<=10&&!B.material.transparent),_=/^Family \| (Upright case|Keyboard|Lattice music desk|Piano bench)$/,x,v=4,M=!1,S=!1,E=()=>12*(v+1);function T(B){m.setFromCamera({x:B.clientX*2/innerWidth-1,y:1-B.clientY*2/innerHeight},n)}function b(B){let{x:X,y:oe,z:de}=n.position;if(oe>2.65||de<-3.78||de>0||X<-5.8||X>0||(T(B),!m.ray.intersectsBox(g)))return!1;let j=m.intersectObjects(f,!1)[0];return!!j&&_.test(j.object.name)&&j.point.y<1.13}function w(B){T(B);let{origin:X,direction:oe}=m.ray;function de(Me){return m.ray.at((Me-X.y)/oe.y,y),(y.x-Cu)/Ru+26}let j=de(.76066),te=a[Math.round(j)];if(te&&Math.abs(j-te.u)<.282&&y.z>=np&&y.z<=-3.823)return te;let Q=de(.743);if(y.z>=np-.004&&y.z<=-3.761)return o[Math.floor(Q)]}function A(B){if(!B.tag)return;let{sharp:X,down:oe,x:de,tag:j}=B;y.set(de,(X?.76066:.743)-(oe?.008:0),X?-3.854:-3.793).project(n),j.style.left=(1+y.x)*50+"%",j.style.top=(1-y.y)*50+"%",j.classList.toggle("pressed",oe)}function C(){let B=Math.max(v===1?11.4:9.4,Math.min(25,innerWidth/57),n.aspect*11),X=B*.5,oe=Math.min(26,X*.92-.18),de=v===1?oe:xe.clamp(r[E()].u+3.5,oe,52-oe),j=Vm(de);n.position.set(j,1.26,-3.57),n.lookAt(j,.743,-3.845),n.zoom=1;let te=n.position.distanceTo(y.set(j,.743,-3.845));n.fov=xe.radToDeg(2*Math.atan(Ru*X/(te*n.aspect))),n.updateProjectionMatrix(),n.updateMatrixWorld(),ls("octave").textContent=tp(E())+" \u2013 "+tp(E()+12),ls("lower").disabled=v===1,ls("higher").disabled=v===7,c.replaceChildren(),c.style.setProperty("--key-size",Math.min(15,innerWidth/B*.37)+"px");for(let Q of r){if(!Q||(Q.tag=null,Math.abs(Q.u-de)>X+1))continue;let Me=document.createElement("span");Me.className=Q.sharp?"ebony":"natural",Me.textContent=Bm[Q.n-E()]||"",Me.dataset.note=tp(Q.n),Me.setAttribute("aria-hidden","true"),c.append(Me),Q.tag=Me,A(Q)}t()}function P(B,X){B.down=X;let{vertices:oe,p:de}=B;for(let j=0;j<oe.length;j+=3)de.setY(oe[j],oe[j+1]-(X?oe[j+2]:0));de.needsUpdate=!0,A(B),t()}function k(){let B=()=>{ls("playHint").textContent="Sound unavailable. Check your browser\u2019s audio settings."};try{u.prepare()?.catch(B)}catch{B()}}function F(B){let X=p.get(B);if(X){p.delete(B);for(let oe of p.values())if(oe===X)return;P(X,!1),S||M?d.add(X.n):u.damp(X.n)}}function L(B,X,oe=.78){p.get(B)!==X&&(F(B),X&&(p.set(B,X),!X.down&&(d.delete(X.n),k(),u.strike(X.n,oe),P(X,!0))))}function N(){if(h.setAttribute("aria-pressed",String(S||M)),!(S||M)){for(let B of d)u.damp(B);d.clear()}}function z(){for(let B of p.keys())F(B);M=S=!1,N(),u.quiet()}function H(B){let X=xe.clamp(v+B,1,7);if(X!==v){for(let oe of p.keys())F(oe);v=X,C()}}function W(){l.open||(i(),x={position:n.position.clone(),rotation:n.quaternion.clone(),fov:n.fov,zoom:n.zoom,aspect:n.aspect},document.body.classList.add("playing"),l.showModal(),c.focus(),k(),C())}function V(){l.open&&(z(),n.position.copy(x.position),n.quaternion.copy(x.rotation),n.fov=x.fov,n.zoom=x.zoom,n.updateProjectionMatrix(),document.body.classList.remove("playing"),l.close(),n.aspect!==x.aspect&&s(),t())}return ls("playPiano").onclick=W,ls("leavePiano").onclick=V,l.oncancel=B=>{B.preventDefault(),V()},ls("lower").onclick=()=>{H(-1),c.focus()},ls("higher").onclick=()=>{H(1),c.focus()},h.onclick=()=>{M=!M,N(),c.focus()},c.onpointerdown=B=>{B.button===0&&(B.preventDefault(),c.focus(),c.setPointerCapture(B.pointerId),L(B.pointerId,w(B),B.pointerType==="pen"?.47+.52*B.pressure:.79))},c.onpointermove=B=>{c.hasPointerCapture(B.pointerId)?L(B.pointerId,w(B),.65):B.pointerType==="mouse"&&(c.style.cursor=w(B)?"pointer":"default")},c.onpointerup=c.onpointercancel=c.onlostpointercapture=B=>F(B.pointerId),c.oncontextmenu=B=>B.preventDefault(),l.onkeydown=B=>{if(B.ctrlKey||B.altKey||B.metaKey)return;let X=Bm.indexOf(B.key.toUpperCase());if(B.key==="Escape"){B.preventDefault(),V();return}if(B.code==="Space"&&B.target.tagName==="BUTTON")return;let oe=["z","ArrowLeft"].includes(B.key)?-1:["x","ArrowRight"].includes(B.key)?1:0;X<0&&!oe&&B.code!=="Space"||(B.preventDefault(),!B.repeat&&(oe?H(oe):X>=0?L(B.code,r[E()+X],B.shiftKey?.98:.77):(S=!0,N())))},l.onkeyup=B=>{B.code==="Space"&&(S=!1,N()),F(B.code)},window.addEventListener("blur",z),document.addEventListener("visibilitychange",()=>{document.hidden&&z()}),{hit:b,open:W,close:V,resize(){l.open&&C()},get active(){return l.open}}}var $t=new ps,Pu=new I,Hm=new fe,Wm=new fe,Xm=new fe,Iu=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,i=this.weightAttribute,s=e?e.count/3:t.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,u=3*l+1,p=3*l+2;e&&(h=e.getX(h),u=e.getX(u),p=e.getX(p)),i&&(c=i.getX(h)+i.getX(u)+i.getX(p)),$t.a.fromBufferAttribute(t,h),$t.b.fromBufferAttribute(t,u),$t.c.fromBufferAttribute(t,p),c*=$t.getArea(),r[l]=c}let o=new Float32Array(s),a=0;for(let l=0;l<s;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,i,s){let r=this._sampleFaceIndex();return this._sampleFace(r,e,t,i,s)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,i=0,s=t.length-1,r=-1;for(;i<=s;){let o=Math.ceil((i+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?s=o-1:i=o+1}return r}_sampleFace(e,t,i,s,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),$t.a.fromBufferAttribute(this.positionAttribute,c),$t.b.fromBufferAttribute(this.positionAttribute,h),$t.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector($t.a,o).addScaledVector($t.b,a).addScaledVector($t.c,1-(o+a)),i!==void 0&&(this.normalAttribute!==void 0?($t.a.fromBufferAttribute(this.normalAttribute,c),$t.b.fromBufferAttribute(this.normalAttribute,h),$t.c.fromBufferAttribute(this.normalAttribute,u),i.set(0,0,0).addScaledVector($t.a,o).addScaledVector($t.b,a).addScaledVector($t.c,1-(o+a)).normalize()):$t.getNormal(i)),s!==void 0&&this.colorAttribute!==void 0&&($t.a.fromBufferAttribute(this.colorAttribute,c),$t.b.fromBufferAttribute(this.colorAttribute,h),$t.c.fromBufferAttribute(this.colorAttribute,u),Pu.set(0,0,0).addScaledVector($t.a,o).addScaledVector($t.b,a).addScaledVector($t.c,1-(o+a)),s.r=Pu.x,s.g=Pu.y,s.b=Pu.z),r!==void 0&&this.uvAttribute!==void 0&&(Hm.fromBufferAttribute(this.uvAttribute,c),Wm.fromBufferAttribute(this.uvAttribute,h),Xm.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(Hm,o).addScaledVector(Wm,a).addScaledVector(Xm,1-(o+a))),this}};var qm=`// The room and inspection pass both composite in display space.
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
`;var{cos:or,sin:qn,PI:Gi,exp:W_,abs:Du,sqrt:X_}=Math,{lerp:ui,smoothstep:Vr}=xe,Ln=I,Ym=.0254,si=n=>W_(-n*n),ip=new Ln(-4.65,.493,-1.575),Lu=Gi/2+.31;function Zm(){let n=new Ln(-3.86,.91,-1.89),e=ip.clone().add(new Ln(.036,.15,-.01)),t=new Ge().lookAt(n,e,new Ln(0,1,0));return[n.toArray(),new $e().setFromRotationMatrix(t).toArray(),.659]}var q_=`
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
  }`;function Co(n,e,t=36){let i=new Mi(n.map(([c,h,u])=>new Ln(h,c,u))),s=new Mi(n.map(([c,,,h=0,u=0])=>new Ln(h,c,u)),!1,"catmullrom"),r=[],o=[],a=4*(n.length-1);for(let c=0;c<=a;c++){let h=i.getPoint(c/a),u=s.getPoint(c/a);for(let p=0;p<t;p++){let d=p*2*Gi/t,m=new Ln(u.x+h.x*qn(d),h.y,u.z+h.z*or(d));if(e&&e(m,d),r.push(...m),c===a)continue;let y=c*t+p,g=c*t+(p+1)%t;o.push(y,g,y+t,g,g+t,y+t)}}let l=new at;return l.setAttribute("position",new Ke(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function rr(n,e=0,t=0,i=0){let s=new _n;return s.position.set(e,t,i),n.add(s),s}function cs(n,e,t,i=0,s=0,r=0){let o=new Oe(e,t);return o.position.set(i,s,r),n.add(o),o}function ku(n,e,t,i){let s=cs(n,new Zs(1,36,24),e,...t);return s.scale.set(...i),s}function Gr(n,e,t,i,s=!1){let r=new Mi(t.map(o=>new Ln(...o)),s);return cs(n,new po(r,t.length*5,i,8,s),e)}function Y_(n){let e=125;function t(){return e=1664525*e+1013904223>>>0,e/4294967296}let i=new Ln,s=new Ln,r=new Ln,o=new Ln,a=new Ln;function l(u,p,d,m){let y=d*2+1,g=new rt(new Float32Array(p*y*3),3),f=new rt(new Int8Array(g.array.length),3,!0),_=new rt(new Float32Array(p*y*2),2),x=d>1?[]:null,v=new Ln,M=new Ln;for(let T=0;T<p;T++){let b=m(),w=t()-.5;for(let A=0;A<=d;A++){let C=A/d,P=T*y+2*A;v.lerpVectors(i,r,C),d>1&&(v.x+=qn(Gi*C)*(.22*w+.036*qn(10*C+T)),v.z+=qn(Gi*C)*.16*qn(5*C+2*T));for(let k=0;k<(A<d?2:1);k++){let F=P+k;M.copy(v).addScaledVector(o,(k?1:-1)*(1-C)),g.setXYZ(F,M.x,M.y,M.z),f.setXYZ(F,s.x,s.y,s.z),_.setXY(F,b,C)}x&&A>0&&x.push(P-2,P-1,P),x&&A>0&&A<d&&x.push(P,P-1,P+1)}}let S=new at;S.setAttribute("position",g),S.setAttribute("normal",f),S.setAttribute("uv",_),x&&S.setIndex(x);let E=cs(u,S,n);E.raycast=()=>{},E.userData.pile=!0}function c(u,p,d,m,y=()=>1){let g=u.geometry,f=g.attributes.position,_=Float32Array.from({length:f.count},(v,M)=>y(i.fromBufferAttribute(f,M)));g.setAttribute("shade",new rt(_,1));let x=new Iu(u).setRandomGenerator(t).build();l(u,p,1,()=>{x.sample(i,s);let v=qn(9*i.x+8*i.z+2*qn(5*i.y)),M=or(15*i.x-7*i.y+13*i.z),S=d*(.66+.52*t()+.15*v)*(m?m(i):1);return a.set(t()-.5,t()-.5,t()-.5),r.set(.35*v,-1.45+.23*M,.36*M).add(s).addScaledVector(a,.31).setLength(S),o.crossVectors(a,r).setLength(.016+.017*t()),r.add(i),(.91+.21*t()+.082*M+.055*v)*y(i)})}function h(u,p,d,m,y){l(u,y,5,()=>{let g=t()*2*Gi,f=m*X_(t());return i.set(...p),i.x+=or(g)*f,i.z+=qn(g)*f,i.y+=m*(t()-.5),r.set(...d).multiplyScalar(.25+t()*.94).add(i),r.x+=m*1.5*(t()-.5),r.z+=m*1.5*(t()-.5),s.set(.6*or(g),.39,.7*qn(g)+.52).normalize(),o.set(t()-.5,t()-.5,t()-.5).setLength(.007+.01*t()),.74+.43*t()})}return{coat:c,tuft:h}}function Z_(n,{metal:e,ink:t,make:i}){let s=[[-.49,.66],[.49,.66],[.49,.44],[.62,.36],[.62,-.36],[.49,-.44],[.49,-.66],[-.49,-.66],[-.49,-.44],[-.62,-.36],[-.62,.36],[-.49,.44]],r=new vs(s.map(u=>new fe(...u))),o=new ho(r,{depth:.26,bevelThickness:.05,bevelSize:.043,bevelSegments:4});cs(n,o,e,0,0,-.16);let a=document.createElement("canvas");a.width=448,a.height=480;let l=a.getContext("2d");l.fillStyle="#393e47",l.fillRect(0,0,448,480),l.fillStyle="#fff",l.font="bold 86px Georgia",l.fillText("REI",22,237),l.beginPath(),l.moveTo(139,309),l.lineTo(214,367),l.lineTo(139,425),l.lineTo(64,367),l.closePath(),l.fillStyle="#ed3417",l.fill(),l.strokeStyle="#ffdab5",l.lineWidth=7,l.stroke(),l.fillStyle="#ffd26d",l.fillRect(113,345,52,44),l.fillStyle="white",l.fillRect(326,94,8,278);for(let u of[122,234,346]){l.fillStyle="#15151c",l.fillRect(253,u-39,152,78);let p=l.createLinearGradient(256,0,402,0);["#5c5955","#e8e5df","#ede6d8","#65615e"].forEach((d,m)=>p.addColorStop(m/3,d)),l.fillStyle=p,l.fillRect(259,u-30,139,60),l.fillStyle="#262425",l.font="bold 56px monospace",l.fillText("9 0 1",246,u+18)}let c=new bl(r),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.5+h.getX(u)/1.24,.5+h.getY(u)/1.32);cs(n,c,i(16777215,5,new Jt(a)),0,0,.152),Gr(n,e,[[-.33,-.61,0],[-.33,-.96,0]],.062);for(let u of[-1,1])Gr(n,e,[[u*.32,.64,0],[u*.36,.86,-.023]],.059);Gr(n,t,[[-.36,.83,-.02],[-.89,1.22,-.4],[-1.22,1.39,-1.6],[-.73,1.4,-2.68],[.47,1.37,-2.75],[1.21,1.3,-1.72],[.95,1.14,-.57],[.36,.83,-.02]],.045)}function j_(n,{fur:e,felt:t,ink:i,eye:s},{coat:r,tuft:o}){let a=Co([[0,0,0],[.22,.92,.9],[.53,1.45,1.33],[1.16,1.98,1.76],[1.85,2.14,1.87],[2.43,2.04,1.75],[3.06,1.73,1.53],[3.76,1.18,1.12],[4.27,.63,.58],[4.47,.22,.27],[4.51,0,0]],(p,d)=>{let m=Du(p.x),y=p.y,g=Math.max(0,or(d)),f=si(15*(Du(d-Gi)-2.29+.079*(y-2)));p.z+=g*(.26*si(1.45*(y-1.78))-.115*si(3.2*(y-2.68))*si(2*(m-.83))+.158*si(4*(y-3.06-.18*si(3*(m-.97))))-.17*f+.11*si(3.6*(y-1.94))*si(2*(m-.95))),p.x*=1-.058*f},80),l=cs(n,a,e);r(l,21600,.155,p=>p.z>1.24?.35:.89,p=>.76+.24*Vr(p.y,0,1.13)-.235*si(3.6*(p.y-2.72))*si(1.6*(Du(p.x)-.78))*Vr(p.z,.6,1.05)),o(n,[-.04,4.29,0],[-.21,1.085,.09],.268,565),o(n,[.04,4.13,-.01],[.53,.894,-.2],.28,159);let c=new Dn;function h(p,d,m){return c.set(new Ln(p,d,3),new Ln(0,0,-1)),[p,d,c.intersectObject(l,!1)[0].point.z+m]}let u=[];for(let p=-16;p<=16;p++){let d=p/16;u.push(h(1.28*d,1.3+.23*d*d+.045*d,.043))}u.unshift(h(-1.3,1.59,.042),h(-1.325,1.54,.041)),u.push(h(1.345,1.645,.042),h(1.31,1.72,.039)),Gr(n,i,u,.036),ku(n,t,h(0,2.285,.034),[.318,.213,.24]).rotation.z=-.07;for(let p of[-1,1]){o(n,[p*1.87,1.85,-.15],[p*.42,-1.09,-.44],.245,125);let d=rr(n,...h(p*.735,2.71,.054));d.rotation.order="YXZ",d.rotation.set(-.191,p*.405,-p*.093),d.scale.x=-p,ku(d,i,[0,0,0],[.572,.381,.156]),ku(d,s,[0,-.006,.032],[.546,.34,.185]);for(let y of[1,-1])Gr(d,i,[[-.45,.015,.03],[-.56,.025*y,.032],[-.66,y*.105,.027]],.035);let m=[];for(let y=0;y<=12;y++){let g=y/12;m.push(h(p*(.18+1.06*g),3+.243*qn(g*Gi)+.08*g,.009))}Gr(n,e,m,.101)}}function K_(n,e,t){let s=[Co([[-1.61,0,0],[-1.47,.59,.18],[-1.18,.79,.24],[-.67,.765,.284],[-.12,.605,.29],[.2,.51,.253],[.32,0,0]])];for(let[r,o,a,l,c]of[[-.56,.07,-.79,1.25,.231],[-.51,0,-.236,1.54,.214],[-.148,0,-.043,1.69,.218],[.22,0,.118,1.53,.21],[.555,-.033,.315,1.24,.189]]){let h=Co([[-l,0,0],[-l+.106,c*.69,.105],[-l*.7,c*.9,.154],[-l*.34,c*1.03,.177],[0,c,.165],[.29,0,0]],u=>u.z+=.104*u.y*u.y,16);s.push(h.rotateZ(a*t).translate(r*t,a<-.6?-.75:-1.17,o))}cs(n,ka(s),e)}function J_(n,e,t,i,s){let{fur:r,felt:o,twine:a}=i,{coat:l,tuft:c}=s,h=t,u=rr(e,h*1.618,5.14,0);l(cs(u,Co([[-5.13,0,0,h*.15],[-5,.52,.52,h*.15],[-4.64,.625,.644,h*.16],[-3.51,.67,.67,h*.23],[-2.51,.655,.627,h*.256,-.09],[-2.24,.641,.65,h*.254,-.09],[-1.37,.694,.699,h*.12],[-.38,.756,.733],[.22,.59,.626],[.56,0,0]]),r),8100,.178,null,y=>.85+.15*Vr(y.x*h,-.48,.39));let p=rr(u,h*.15,-4.94,0);K_(p,o,h);let d=rr(n,h*1.175,.978,.45);l(cs(d,Co([[-5.15,0,0],[-5.036,.592,.56],[-4.62,.771,.744],[-3.45,.789,.81],[-2.15,.799,.82,0,.067],[-.97,.87,.866],[-.16,.927,.94],[.41,.817,.806],[.82,0,0]]),r),10100,.192,null,y=>.63+.37*Vr(-y.y,.036,1.84)-.14*si(3*(y.y+5)));let m=rr(d,0,-4.93,0);if(l(cs(m,Co([[-3.27,0,0],[-3.08,.29,.26],[-2.45,.546,.44],[-1.44,.727,.592],[-.802,.803,.61],[-.28,.73,.565],[.108,.501,.545],[.35,0,0]]),r),4800,.164,null,y=>.72+.28*Vr(-y.y,.031,.8)),c(m,[0,-3.02,.025],[h*.09,-1.04,.095],.228,315),h<0){let y=Array.from({length:24},(g,f)=>[.668*qn(f*Gi/12),-.095,.622*or(f*Gi/12)]);Gr(m,a,y,.026,!0),Gr(m,a,[[-.644,-.095,0],[-.842,-.015,.094],[-.9,-.166,.114],[-1.06,-.272,.092]],.024)}return y=>{let g=Vr(y,.11+h*.045,.93)+.047*qn(Gi*y*2.7)*qn(Gi*y);d.rotation.set(ui(-1.482,-.04,g),h*ui(.25,.07,y),h*ui(.013,.045,y),"YXZ"),m.rotation.set(ui(-.86+.085*h,-.204,y),0,h*ui(.31,.26,y)),u.rotation.set(ui(h===1?-.39:-.32,-.117,y),0,h*ui(.365,.541+h*.042,y),"ZXY"),p.rotation.set(ui(h===1?.32:-.111,-.08,y),h*ui(.23,.39,y),h*.12)}}function $_(){let n=new Rt(.41,.48),e=new Ne({vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;
      void main(){
        vec2 q=vec2(abs(p.x),p.y);
        float hips=exp(-16.*dot(q-vec2(0.,.215),q-vec2(0.,.215)));
        vec2 leg=(q-vec2(.163-.32*q.y,-.073))*vec2(12.,5.);
        gl_FragColor=vec4(.02,.009,.016,.65*max(hips,exp(-dot(leg,leg))));
      }`,transparent:!0,depthWrite:!1}),t=new Oe(n,e);return t.rotation.set(-Gi/2,Lu,0,"YXZ"),t.position.copy(ip).addScaledVector(new Ln(qn(Lu),0,or(Lu)),.109),t.position.y+=.002,t}function jm(n,e){function t(d,m,y=null){let g=new ot(d).convertLinearToSRGB();return new Ne({vertexShader:q_,fragmentShader:qm,side:m===1?Ut:vi,uniforms:{isNight:n,lift:e,tint:{value:g},finish:{value:m},printMap:{value:y}}})}let i={make:t,fur:t(12374847,0),felt:t(13289815,2),eye:t(16765952,3),ink:t(1775894,2),metal:t(15064785,4),twine:t(14269579,2)},s=Y_(t(13231175,1)),r=new _n;r.name="Family | Grinch doll",r.position.copy(ip),r.position.y+=2.54*Ym,r.rotation.y=Lu,r.scale.setScalar(Ym);let o=rr(r,0,-2.54,0),a=rr(o,0,.98,0),l=Co([[-.995,0,0],[-.935,1.336,1.12],[-.59,2.042,1.634],[.129,2.55,2.028],[1.36,2.805,2.31,0,.114],[2.67,2.688,2.29,0,.135],[3.76,2.33,1.95],[4.97,1.841,1.527],[5.514,1.58,1.304],[5.973,1.197,1.056],[6.605,1.023,1.085],[6.91,0,0]],(d,m)=>{let y=.089*si(18*qn(m))+.145*si(6*(d.y+.28-.24*or(m*2)));d.z-=or(m)*y,d.x-=qn(m)*y},64);s.coat(cs(a,l,i.fur),32100,.208,d=>d.y>5.54?1.95:1,d=>.99-.29*Vr(d.y,4.47,6.59)-.26*si(1.33*(d.y+.69))-.13*si(d.y-4.53)*Vr(Du(d.x),.9,1.91));let c=rr(a,0,6.369,.09);j_(c,i,s);let h=rr(a,.035,5.507,1.567);h.rotation.set(-.413,.019,-.158),Z_(h,i),ku(a,t(13443108,2),[.545,4.831,1.47],[.275,.53,.117]).rotation.set(-.3,0,.52);let u=[-1,1].map(d=>J_(o,a,d,i,s));function p(d){a.rotation.set(ui(-.232,0,d),0,ui(.049,0,d)),c.rotation.set(ui(-.048,.058,d),ui(.101,.018,d),ui(-.133,-.058,d));for(let m of u)m(d)}return p(0),{figure:r,contact:$_(),pose:p}}var Km=.78117889,jl=new I(-7.14146376,Km+1.97*.0254,-2.66913354),sp=2.14;function Jm(){let n=jl.clone(),e=new I(0,.39,.405).applyAxisAngle(new I(0,1,0),sp-.22).add(jl),t=new Ge().lookAt(e,n,new I(0,1,0));return[e.toArray(),new $e().setFromRotationMatrix(t).toArray(),.645]}var Q_=`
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
  }`;function $m(n,e,t,i,s){e.flipY=!1,e.anisotropy=8;let r=new Oe(n,new Ne({vertexShader:t,fragmentShader:Q_,uniforms:{grain:{value:e},picked:i,isNight:s}}));r.name="Family | Hawaii candy dish",r.position.copy(jl),r.rotation.y=sp;let o=new Oe(new Rt(.451,.396),new Ne({vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*vec2(.451,.396)-vec2(.002,-.004);
        float r=length(p/vec2(.073,.064));
        float shade=.59*(1.-smoothstep(.79,1.13,r))+.34*exp(-.88*r*r);
        vec2 q=p+vec2(-.019,.012);
        shade+=.16*exp(-2.*dot(q/vec2(.138,.107),q/vec2(.138,.107)));
        gl_FragColor=vec4(.082,.038,.015,min(.94,shade));
      }`,transparent:!0,depthWrite:!1}));return o.rotation.set(-Math.PI/2,sp,0,"YXZ"),o.position.set(jl.x,Km+45e-5,jl.z),o.renderOrder=1,{figure:r,contact:o,title:"Hawaii candy dish",label:"candy dish",pickup:"Pick up dish",size:"12 \xD7 8 in",frontTilt:.63,inspection:[.64,0,0,2.84,2.84],points:n.attributes.position,stride:4}}var Qm=1.12045133,Uu=new I(-2.966,Qm+4*.0254,-4.135);function e2(){let n=new I(-2.798,1.277,-3.633),e=Uu.clone().add(new I(-.009,.002,.005)),t=new Ge().lookAt(n,e,new I(0,1,0));return[n.toArray(),new $e().setFromRotationMatrix(t).toArray(),.626]}var e6=`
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
  }`;function t2(n,e,t,i,s){e.flipY=!1,e.anisotropy=8;let r=new Oe(n,new Ne({vertexShader:t,fragmentShader:e6,uniforms:{grain:{value:e},picked:i,isNight:s}}));r.name="Family | Belize keepsake",r.position.copy(Uu),r.rotation.y=-.69;let o=new Oe(new Rt(.158,.158),new Ne({vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*.158;
        float r=length(p/vec2(.029,.037));
        float shade=.62*(1.-smoothstep(.8,1.23,r))+.26*exp(-r*r*.81);
        gl_FragColor=vec4(.046,.019,.007,shade);
      }`,transparent:!0,depthWrite:!1}));return o.rotation.set(-Math.PI/2,r.rotation.y,0,"YXZ"),o.position.set(Uu.x,Qm+45e-5,Uu.z),o.renderOrder=1,{figure:r,contact:o,title:"Belize keepsake",label:"carved bird",pickup:"Pick up bird",size:"8 in tall",initialTurn:-1.03,inspection:[.39,0,0,1.97,1.97],points:n.attributes.position,stride:5}}var t6=.0254,n2=3.52852,Nu=new I(-1.331,n2+4*t6,-8.642);function i2(){let n=new I(-1.411,3.756,-8.141),e=Nu.clone().add(new I(-.014,.004,-.008)),t=new Ge().lookAt(n,e,new I(0,1,0));return[n.toArray(),new $e().setFromRotationMatrix(t).toArray(),.644]}var n6=`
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
  }`;function s2(n,e,t,i,s){e.flipY=!1,e.anisotropy=8;let r=new Oe(n,new Ne({vertexShader:t,fragmentShader:n6,uniforms:{grain:{value:e},picked:i,isNight:s}}));r.name="Office bedroom | School project",r.position.copy(Nu),r.rotation.y=-.135;let o=new Oe(new Rt(.175,.175),new Ne({vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*.175;
        vec2 d=abs(p)-.045;
        float base=length(max(d,0.));
        float shade=.56*exp(-base*base*19000.)+.19*exp(-dot(p,p)*332.);
        gl_FragColor=vec4(.085,.052,.036,shade);
      }`,transparent:!0,depthWrite:!1}));return o.rotation.set(-Math.PI/2,r.rotation.y,0,"YXZ"),o.position.set(Nu.x,n2+35e-5,Nu.z),o.renderOrder=1,{figure:r,contact:o,title:"School project",label:"sculpture",pickup:"Pick up sculpture",size:"8 in tall",frontTilt:.323,inspection:[.22429,-.01358,-.00313,1.12,1.12],points:n.attributes.position,stride:5}}var r2=[["Dock & entrance",["Moorage","Fairview dock","Dock connections","Dock approach","Buddha","Front door","Entry hall"]],["Living spaces",["Living room","Family room","Piano","Belize keepsake","Window sofa","Grinch","Stamp albums","Lake windows","Christmas tree","Deck tree"]],["Kitchen & dining",["Dining room","Candy dish","Kitchen","Homework note","Ship\u2019s bell","Kitchen passage","Galley","Refrigerator magnets","Picture window","Boat at the window"]],["Downstairs",["Downstairs hall","Main bath","Office","Landing bookcase","Stair landing"]],["Upstairs",["Upstairs","Primary bedroom","Bedroom windows","Bedroom closet","Office bedroom","Living room overlook","iMac desk","School project","Upper bath","Shower","Terrace"]],["Lake Union",["Lake traffic","Tinuviel","Harbor Patrol","Kenmore Air","Deck to downtown","Space Needle","Queen Anne Hill","Westlake marinas","Sleepless in Seattle","Gas Works Park","Aurora Bridge","Marina","Union Harbor close-up","Union Harbor","Tender","Tender bow","Lake Union at night","Downtown at night"]],["Outside the house",["Waterline","Lakefront","North elevation","West elevation","Bird\u2019s-eye"]]],Ro=r2.flatMap(([,n])=>n),Qe=n=>document.getElementById(n);function o2(n,e,t){let i=Qe("tools"),s=Qe("more"),r=()=>i.close();s.onclick=()=>{t(),i.showModal(),Fu(),i.scrollTop=0,s.setAttribute("aria-expanded","true")},i.onclose=()=>{s.setAttribute("aria-expanded","false"),Fu()},i.onclick=o=>{if(o.target!==i)return;let a=i.getBoundingClientRect();(o.clientX<a.left||o.clientX>a.right||o.clientY<a.top||o.clientY>a.bottom)&&r()},i.addEventListener("click",o=>{o.target.closest("button")&&r()},!0);for(let o of[Qe("view"),Qe("jump")]){for(let[a,l]of r2){let c=document.createElement("optgroup");c.label=a;for(let h of l)c.append(new Option(n(h),h));o.append(c)}o.onchange=()=>{let a=o.value;o===Qe("jump")&&(o.value=""),r(),o.blur(),e(a)}}}function Fu(){let n=Qe("quick"),e=Qe("localActions"),t=Qe("dockActions"),i=document.body.classList,s=i.contains("atDock")||i.contains("moorage");if(s?t.replaceChildren(Qe("walk"),Qe("dockTour"),Qe("pierWalk"),Qe("exterior"),Qe("newYear")):(Qe("front").after(Qe("exterior")),e.append(Qe("walk")),Qe("tourActions").append(Qe("newYear"))),e.prepend(Qe("sailTinuviel"),Qe("hullDetail"),Qe("returnPass"),Qe("watchPatrol"),Qe("switchPatrol"),Qe("zoomOut"),Qe("wideLake"),Qe("lakeTraffic"),Qe("landing"),Qe("takeoff"),Qe("findHome"),Qe("door"),Qe("ringBell"),Qe("playPiano"),Qe("browseStamps"),Qe("pickPen")),Qe("viewActions").append(Qe("mode")),!s&&!Qe("tools").open){let r=i.contains("touring")&&!i.contains("paused"),a=(i.contains("photos")?["mode"]:r?["zoomOut"]:["zoomOut","wideLake","lakeTraffic","landing","takeoff","findHome","door","walk","ringBell","playPiano","browseStamps","newYear"]).find(l=>!Qe(l).hidden&&(l!=="newYear"||Qe(l).classList.contains("featured")));a&&n.append(Qe(a)),(Qe("resumeTour").hidden||innerWidth>620)&&(a==="landing"&&n.append(Qe("takeoff")),a==="landing"&&!Qe("watchPatrol").hidden&&innerWidth>805&&n.prepend(Qe("watchPatrol")),a==="wideLake"&&!Qe("switchPatrol").hidden&&n.prepend(Qe("switchPatrol")),a==="landing"&&!Qe("sailTinuviel").hidden&&innerWidth>620&&n.prepend(Qe("sailTinuviel")),a==="wideLake"&&!Qe("hullDetail").hidden&&(innerWidth>500&&n.prepend(Qe("returnPass")),n.prepend(Qe("hullDetail"))),a==="lakeTraffic"&&innerWidth>540&&!Qe("newYear").hidden&&n.append(Qe("newYear")))}n.hidden=!n.childElementCount}var Yn=n=>document.getElementById(n),Ba=xe.clamp,As=xe.lerp,zu=Yn("spin"),Hi=Yn("pickup"),Hr=Yn("inspect"),Po=Yn("turn"),Bu=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;point=p.xyz;loc=uv;
    gl_Position=projectionMatrix*p;
  }`,i6=`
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
  }`,s6="varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}",r6=`
 varying vec2 st;
 uniform sampler2D photograph;
 uniform float lift;
 void main(){
    vec2 q=st-.5;
    vec3 col=textureLod(photograph,st,4.78*lift).rgb;
    vec3 shade=mix(vec3(.05,.088,.107),vec3(.247,.275,.26),exp(-7.*dot(q,q)));
    vec3 bg=col*.215+shade*.804;
    gl_FragColor=vec4(mix(col,bg,lift),1.);
 }`;async function Ou(n){let e=await $r(n.mesh,!0),t=0,i=n.count?[n.count,n.indices]:new Uint32Array(e.buffer,e.byteOffset,2);n.count||(t=8);let s=(c,h,u,p=!0)=>{let d=new c(h*u),m=new Uint8Array(d.buffer),y=m.length/h;for(let g=0;g<y;g++)for(let f=g;f<m.length;f+=y)m[f]=e[t++];if(p)for(let g=u;g<d.length;g++)d[g]+=d[g-u];return d},r=new at,o=i[0],a=Float32Array.from(s(Int16Array,o,3),c=>c*.0254/(n.units??6200));r.setAttribute("position",new rt(a,3)),r.setAttribute("normal",new rt(s(Int8Array,o,3,!1),3,!0)),r.setAttribute("uv",new rt(s(Uint16Array,o,2),2,!0));let l=s(Int32Array,i[1],1);if(r.setIndex(new rt(new Uint32Array(l.buffer),1)),t!==e.length)throw Error("Figure data length mismatch");return r}function o6(n){let e=[],t=new I;n.pose(1),n.figure.updateMatrixWorld(!0);let i=new Ge().makeRotationFromQuaternion(n.figure.quaternion.clone().invert());return n.figure.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.attributes.position;for(let o=0;o<r.count;o+=s.userData.pile?137:17)t.fromBufferAttribute(r,o).applyMatrix4(s.matrixWorld).sub(n.figure.position).applyMatrix4(i),e.push(...t)}),n.pose(0),new Ke(e,3)}async function a2({scene:n,camera:e,renderer:t,night:i,reduce:s,data:r,canvas:o,repaint:a,freeze:l,stopMoving:c,meshes:h}){let u=new go,[p,d,m,y,g,f,_,x]=await Promise.all([Ou(r),u.loadAsync(r.map),Ou({mesh:window.schoolMesh||"assets/school-project.bin"}),u.loadAsync(window.schoolPaint||"assets/school-project.jpg"),Ou({mesh:window.belizeMesh||"assets/belize.bin"}),u.loadAsync(window.belizeWood||"assets/belize.jpg"),Ou({mesh:window.dishMesh||"assets/hawaii.bin",units:5e3}),u.loadAsync(window.dishWood||"assets/hawaii.jpg")]);d.anisotropy=4,d.flipY=!1;let v={value:0},M=new Oe(p,new Ne({vertexShader:Bu,fragmentShader:i6,uniforms:{picked:v,grain:{value:d},isNight:i}}));M.name="Welcome | Laughing Buddha",M.position.fromArray(r.anchor),M.rotation.y=Math.PI;let S=new Oe(new Rt(.283,.212),new Ne({vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){vec2 r=abs((st-vec2(.45,.51))*2.);
      float d=pow(pow(r.x,2.45)+pow(r.y,2.45),1./2.45);
      gl_FragColor=vec4(.052,.032,.021,(1.-smoothstep(.38,.96,d))*.67);}`,transparent:!0,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.copy(M.position),S.position.y-=.1261,S.renderOrder=1;let E={figure:M,contact:S,title:"Laughing Buddha",label:"Buddha",pickup:"Pick up Buddha",size:"10 in tall\xA0 \xD7\xA0 7 in wide",inspection:r.inspection,points:p.attributes.position,stride:17},T={...jm(i,v),title:"The Grinch",label:"Grinch",pickup:"Pick up the Grinch",size:"21 in tall",inspection:[1.3,0,0,2.5,2.5],stride:1};T.points=o6(T);let b=s2(m,y,Bu,v,i),w=t2(g,f,Bu,v,i),A=$m(_,x,Bu,v,i),C=Yn("inscription"),P=!1,k=!1,F=!1,L=0,N=null;for(let se of[E,T,b,w,A])se.anchor=se.figure.position.clone(),se.homeRotation=se.figure.quaternion.clone(),n.add(se.figure,se.contact);let z=h.filter(se=>se.name.startsWith("Office bedroom |")&&!se.material.transparent),H=h.filter(se=>se.name.startsWith("Family |")&&!se.material.transparent),W=new ts,V=new Ot(32,1,.005,20),B=new wt(4,4,{generateMipmaps:!0,minFilter:Mn,depthBuffer:!1}),X=new Oe(new Rt(2,2),new Ne({uniforms:{lift:v,photograph:{value:B.texture}},vertexShader:s6,fragmentShader:r6,depthTest:!1,depthWrite:!1}));X.frustumCulled=!1,X.renderOrder=-10,W.add(X);let oe=new Dn,de=new I,j=new I,te=new $e,Q,Me=!1,we=!1,ze=!1,Ue=null,O=0,$=0,ee=0,ie=0,ne=!1,me=!1,pe=!1,_e=!0;function Ye(se){_e=se==="full",E.figure.visible=E.contact.visible=_e&&!(Me&&Q===E),b.figure.visible=b.contact.visible=se!=="main"&&!(Me&&Q===b),w.figure.visible=w.contact.visible=se!=="upper"&&!(Me&&Q===w),A.figure.visible=A.contact.visible=se!=="upper"&&!(Me&&Q===A),T.figure.visible=T.contact.visible=se!=="upper"&&!(Me&&Q===T),Hi.hidden=!0}function je(se,Re,be=!1){if(ne=P=k=!1,Hi.hidden=!0,!se||!_e||Me)return;let Ce=e.position;if(P=!be&&Ce.y<2.7&&Ce.z>-4.08&&Ce.z<0&&Ce.x<0&&Ce.distanceTo(w.anchor)<5.4,k=!be&&Ce.y<2.7&&Ce.z<-1.48&&Ce.z>-4.02&&Ce.x>-8.3&&Ce.distanceTo(A.anchor)<4.55,Ce.y>2.7){if(Ce.x<-2.67||Ce.x>0||Ce.z<-8.72||Ce.z>-4.45||Ce.distanceTo(b.anchor)>4.4)return;Q=b}else if(Ce.z<=E.anchor.z+.003&&Ce.x>=-1.449&&Ce.distanceTo(E.anchor)<=(be?4.1:2.57))Q=E;else if(k&&(Re==="Candy dish"||Re==="Dining room"||Ce.distanceTo(A.anchor)<1.12))Q=A;else if(P&&(Re==="Piano"||Re===w.title||Ce.distanceTo(w.anchor)<1.28))Q=w;else if(!be&&Ce.x>T.anchor.x&&Ce.z>-3.98&&Ce.distanceTo(T.anchor)<4.6)Q=T;else return;let{anchor:G}=Q;ne=Q===T||Q===b||Q===w,j.copy(G).project(e);let{x:ge,y:Te,z:Pe}=j;if(Pe<0||Pe>1||Math.abs(ge)>.998||Math.abs(Te)>.995||(ne=!0,!(Q===w||Q===A?!0:Q===b?Re==="iMac desk"||Re==="School project"||Ce.distanceTo(G)<1.56:Q===T?Re==="Grinch":be||Re==="Front door"||Re==="Buddha"||Ce.distanceTo(G)<=1.82)))return;Hi.textContent!==Q.pickup&&(Hi.textContent=Q.pickup);let ce=(ge+1)*innerWidth*.5,Ie=(1-Te)*innerHeight*.5;de.copy(G),de.y+=Q===T?.254:Q===E?.144:.106,de.project(e);let qe=(1-de.y)*innerHeight*.5;if(Q===A){let On=.153*innerHeight*.5/(Ce.distanceTo(G)*Math.tan(e.getEffectiveFOV()*Math.PI/360));qe=Ie-On*.68}Hi.hidden=!1;let st=Hi.offsetWidth/2,ut=Yn("navigation").querySelector("header").getBoundingClientRect().bottom,Yt="above",tn=ce,Pi=qe-18;if(Pi<ut+41){Yt="side";let On=Q===A?1.65:Q===T?.59:.84;tn=Ba(ce+Math.abs(Ie-qe)*On+st+17,st+8,innerWidth-st-10),Pi=Q===T?As(Ie,qe,.3):Ie,tn-st<ce+Math.abs(Ie-qe)*(Q===A?1.48:.57)&&(Yt="below",tn=ce,Pi=Math.min(innerHeight-84,Ie+Math.abs(Ie-qe)+39))}if(Pi<ut+15||Ie<ut+4||innerHeight<315){Hi.hidden=!0;return}Hi.dataset.place=Yt,Hi.style.left=Ba(tn,st+8,innerWidth-st-8)+"px",Hi.style.top=Pi+"px"}function U(se,Re=!1){if(Me||!ne&&!P&&!k)return!1;oe.setFromCamera({x:se.clientX*2/innerWidth-1,y:1-se.clientY*2/innerHeight},e);for(let ge of[A,w]){if(ge===A?!k:!P)continue;let Te=oe.ray.distanceToPoint(ge.anchor);if(Te<(ge===A?.196:.139)){let Pe=oe.intersectObject(ge.figure,!1)[0],ye=e.position.distanceTo(ge.anchor);if(Pe||se.pointerType==="touch"&&Te<.056&&ye>1){let ce=oe.intersectObjects(H,!1)[0];if(!ce||ce.distance>=(Pe?.distance??ye))return Re&&(Q=ge,ne=!0),!0}}}if(!ne||Q===w||Q===A)return!1;let{figure:be,anchor:Ce}=Q,G=oe.ray.distanceToPoint(Ce);if(Q===b){if(G>.135)return!1;let ge=oe.intersectObject(be,!1)[0],Te=se.pointerType==="touch"&&G<.066&&e.position.distanceTo(Ce)>1;if(!ge&&!Te)return!1;let Pe=oe.intersectObjects(z,!1)[0];return!Pe||Pe.distance>=(ge?.distance??e.position.distanceTo(Ce))}if(Q===T){if(G>.33)return!1;let ge=oe.intersectObject(be,!0)[0],Te=ge?.distance;if(!ge&&se.pointerType==="touch"&&(de.copy(Ce),de.y+=.099,oe.ray.distanceToPoint(de)<.144&&(Te=e.position.distanceTo(de))),!Te)return!1;let Pe=oe.intersectObjects(H,!1)[0];return!Pe||Pe.distance>=Te}return se.pointerType==="touch"&&G<.145?!0:G>.166?!1:!!oe.intersectObject(be,!1).length}function R(se){F=se,C.textContent=se?"Whole bird":"Inscription",C.setAttribute("aria-pressed",String(se)),Hr.classList.toggle("reading",se),me=!0}function Z(se){N=null,F&&(ee=0,ie=.105,R(!1)),ze=se,me=!0,zu.textContent=ze?"Pause spin":"Spin",zu.setAttribute("aria-pressed",String(ze))}function ae(){if(Me||!_e||!ne)return;let{figure:se,contact:Re,title:be,label:Ce,size:G}=Q;Yn("statueName").textContent=be,Yn("objectHint").textContent="Drag to turn\xA0 \xB7\xA0 "+G,Po.setAttribute("aria-label","Rotate the "+Ce),c(),Hr.classList.toggle("wide",Q===w||Q===A),Yn("overhead").hidden=Yn("underside").hidden=Q!==A,C.hidden=Q!==w,L=0,R(!1),Me=!0,we=!1,$=0,ee=Q.initialTurn??0,ie=Q.frontTilt??0,pe=me=!0,O=s.matches?1:0,Z(!s.matches),Re.visible=!1,Hi.hidden=!0,o.style.cursor="",W.add(se),Hr.style.setProperty("--held",0),Hr.showModal(),zu.focus({preventScroll:!0}),document.body.classList.add("holding"),a()}function ve(){if(!Me)return;let{figure:se,contact:Re,anchor:be,homeRotation:Ce}=Q;Q.pose?.(0),Me=!1,we=!1,Ue=null,v.value=0,se.position.copy(be),se.quaternion.copy(Ce),n.add(se),se.visible=Re.visible=_e,document.body.classList.remove("holding"),Hr.close(),B.setSize(4,4),a()}function ue(){!Me||we||(we=!0,Ue=null,me=!0,s.matches&&ve())}let He=new Ge,Ae=new I;function Ve(se=!1){let{points:Re,stride:be,inspection:[Ce,G,ge,Te,Pe]}=Q,ye=-1/0,ce=1/0,Ie=1/0,qe=-1/0;He.makeRotationFromQuaternion(te);for(let xr=0;xr<Re.count;xr+=be){if(Ae.fromBufferAttribute(Re,xr),se&&Ae.y>-.039)continue;Ae.applyMatrix4(He);let Fs=1/(Ce-Ae.z),Pn=(Ae.x-G)*Te*Fs,zs=(Ae.y-ge)*Pe*Fs;ye=Math.max(ye,zs),ce=Math.min(ce,zs),Ie=Math.min(Ie,Pn),qe=Math.max(qe,Pn)}let st=innerHeight,ut=innerWidth,Yt=Yn("caption").getBoundingClientRect().bottom,tn=Yn("objectActions").getBoundingClientRect().top,Pi=Ba(st*.026,12,38),On=Math.max(.14,(tn-Yt-2*Pi)/st),Kr=Q===A?1.14:Q===T?.56:Q===E?.9:.46,Ii=se?Math.min(.7/(ye-ce),.86*ut/(st*(qe-Ie))):Math.min(.798,On/Math.max(1,ye-ce),.91*ut/(st*Math.max(Kr,qe-Ie)));return se?{fit:Ii,x:0,y:(1-(Yt+tn)/st-(ye+ce)*Ii)*.936}:{fit:Ii,x:-(Ie+qe)*Ii*st/ut,y:1-(Yt+tn)/st-(ye+ce)*Ii}}function We(se){if(!Me)return;let{figure:Re,homeRotation:be,anchor:Ce,inspection:[G,ge,Te,Pe,ye]}=Q;if(pe){let Pn=Math.min(1600,Math.floor(innerWidth*t.getPixelRatio()));B.setSize(Pn,Math.max(1,Math.round(Pn*innerHeight/innerWidth))),l(B),pe=!1,me=!0}if(se<0&&(se=0),!me&&!ze&&!we&&O===1)return;if(me=!1,O=Ba(O+(we?-se/.45:se/.62),0,1),we&&O<=0){ve();return}let ce=xe.smootherstep(O,0,1);if(v.value=ce,Q.pose?.(ce),Hr.style.setProperty("--held",ce),!we&&O>=1&&ze&&!Ue&&($+=se,ee+=se*.44*xe.smoothstep($,2.2,3.18)),N&&!we){N.t=Math.min(1,N.t+se/.58);let Pn=xe.smootherstep(N.t,0,1);ie=As(N.from,N.to,Pn),ee=N.yaw*(1-Pn),Pn===1?N=null:me=!0}let Ie=innerHeight,qe=innerWidth;if(Q===w){let Pn=F&&!we?1:0;L=s.matches?Pn:L+Ba(Pn-L,-se/.61,se/.61),L!==Pn&&(me=!0)}let st=xe.smootherstep(L,0,.57),ut=st?As(Math.atan2(Math.sin(ee),Math.cos(ee)),0,st):ee;te.setFromEuler(new kt(As(ie,.105,st),ut,0,"XYZ"));let Yt=Ve();if(L>.35){let Pn=Ve(!0),zs=xe.smootherstep(L,.35,1);for(let Xo of["fit","x","y"])Yt[Xo]=As(Yt[Xo],Pn[Xo],zs)}V.aspect=qe/Ie*As(1,ye/Pe,ce),V.fov=As(e.getEffectiveFOV(),Math.atan(.5/(ye*Yt.fit))*360/Math.PI,ce),V.updateProjectionMatrix();let tn=Math.tan(V.fov*Math.PI/360),Pi=Ce.clone().applyMatrix4(e.matrixWorldInverse),On=Ce.clone().project(e),Kr=new $e().copy(e.quaternion).invert().multiply(be),Ii=Math.exp(As(Math.log(Math.max(.1,-Pi.z)),Math.log(G),ce)),xr=As(On.x,Yt.x,ce),Fs=As(On.y,Yt.y,ce)+.21*ce*(1-ce);Re.position.set(xr*Ii*tn*V.aspect-ce*ge,Fs*Ii*tn-ce*Te,-Ii),Re.quaternion.copy(Kr).slerp(te,ce),t.render(W,V)}C.onclick=()=>{Q!==w||we||(Ue=null,F||Z(!1),R(!F),a())},Hi.onclick=ae,Yn("return").onclick=ue;function Se(se){if(Ue=null,Z(!1),Q===A&&!s.matches){let Re=be=>Math.atan2(Math.sin(be),Math.cos(be));N={from:se+Re(ie-se),to:se,yaw:Re(ee),t:0}}else ee=0,ie=se;a()}Yn("forward").onclick=()=>Se(Q.frontTilt??0),Yn("overhead").onclick=()=>Se(Math.PI/2),Yn("underside").onclick=()=>Se(-Math.PI/2);function Le(se){return Q===A?se:Ba(se,-.94,1.2)}return zu.onclick=()=>{$=3.2,Z(!ze)},Hr.oncancel=se=>{se.preventDefault(),ue()},Hr.onkeydown=se=>{se.key==="Escape"&&(se.preventDefault(),se.stopPropagation(),ue()),["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(se.key)&&(se.preventDefault(),Z(!1),ee+=(se.key==="ArrowRight"?1:se.key==="ArrowLeft"?-1:0)*Math.PI/12,ie=Le(ie+(se.key==="ArrowDown"?1:se.key==="ArrowUp"?-1:0)*.13)),se.key===" "&&se.target.tagName!=="BUTTON"&&(se.preventDefault(),$=3.2,Z(!ze))},Po.onpointerdown=se=>{we||Ue||se.button!==0||(Po.setPointerCapture(se.pointerId),Ue={id:se.pointerId,x:se.clientX,y:se.clientY,amount:0})},Po.onpointermove=se=>{if(!Ue||se.pointerId!==Ue.id)return;let Re=se.clientX-Ue.x,be=se.clientY-Ue.y;if(Ue.amount+=Math.hypot(Re,be),Ue.amount>3){Z(!1);let Ce=4.85/Math.min(innerHeight,innerWidth);ee+=Re*Ce,ie=Le(ie+be*Ce)}Ue.x=se.clientX,Ue.y=se.clientY},Po.onpointerup=se=>{!Ue||se.pointerId!==Ue.id||(Ue.amount<4&&($=3.2,Z(!ze)),Ue=null)},Po.onpointercancel=Po.onlostpointercapture=()=>{Ue=null},{locate:je,hit:U,placement:Ye,open:ae,restore:ve,paint:We,resize(){Me&&(pe=!0)},get held(){return Me}}}var a6={loa:12.29,lwl:10.82,beam:4.04,air:19.15,I:15.715,J:3.962,P:15.455,E:5.95},ln=16448502,Xr=14935519,gt=62572755,Tn=11779784,ko=35272008,Wi=1318451,rp=2109001,Uo=724757,Ti=5529191,Do=15591383,Vu=93607207,ri=[-1,1],gn=Math.PI,mn=xe.lerp,Lo=xe.smoothstep,Wr=(n,e,t)=>n.map((i,s)=>mn(i,e[s],t));function qr(n,e,t,i=gt){for(let s=1;s<e.length;s++)n.rod(e[s-1],e[s],t,i,t,6)}function Zn(n,e,t,i=gt,s=16){qr(n,Array.from({length:s+1},(r,o)=>e(o/s)),t,i)}function l2(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new Jt(i);return s.anisotropy=8,{value:s}}function l6(n){n.fillStyle=n.strokeStyle="#d2dbe1";let e=i=>n.fill(new Path2D(i));e("M0 9 Q6 2 14 2 Q46 6 79 1 Q69 11 49 12 L29 11 Q13 43 33 67 Q51 88 81 70 Q53 101 22 78 Q-1 55 19 11 Z");function t(i){n.save(),n.translate(i,0),e("M2 16 L9 8 L16 15 L9 23 Z M0 32 L11 26 Q10 60 16 68 L6 70 Q3 63 4 37 Z"),n.restore()}t(39),e("M58 31 L70 26 L70 34 Q95 13 97 43 L98 58 Q99 66 104 66 L95 71 Q89 69 89 57 L88 41 Q86 23 70 40 L72 66 L64 70 L62 35 Z"),e("M104 31 L115 26 L116 53 Q116 72 134 58 L132 34 L128 31 L142 26 L144 61 L149 67 L138 71 L135 64 Q109 81 107 55 L106 35 Z"),e("M148 30 L160 26 L177 61 Q193 31 176 28 Q194 20 190 40 Q188 51 175 71 L170 70 L153 35 Z"),t(193),e("M248 62 Q237 77 221 68 C196 52 224 10 244 32 Q249 36 249 45 L220 48 Q224 69 248 62 M220 43 L239 40 Q226 21 220 43"),e("M251 6 L265 0 L265 56 Q266 70 277 65 Q259 80 257 61 L255 11 Z")}function c6(n){n.save(),n.beginPath(),n.rect(0,0,2048,640),n.clip(),n.strokeStyle="#c1cddb",n.lineWidth=20,n.lineCap="round";for(let[e,t,i]of[[1241,276,.47],[1016,624,1.93],[1466,624,3.91]]){n.beginPath();for(let s=0;s<=500;s++){let r=9+212*s/500,o=i-s*.0506;n.lineTo(e+r*Math.cos(o),t+r*Math.sin(o))}n.stroke()}n.restore(),n.save(),n.translate(41,236),n.scale(2.81,2.81),l6(n),n.restore(),n.fillStyle="#1b304b",n.textAlign="center",n.font="bold 93px Arial",n.fillText("SEATTLE, WA",430,771),n.font="italic bold 77px Arial",n.fillText("LIFESLING",425,921),n.fillStyle="#a32626",n.beginPath(),n.moveTo(100,922),n.lineTo(161,856),n.lineTo(154,922),n.fill(),n.save(),n.translate(1508,829),n.scale(1.44,1.12),n.strokeStyle=n.fillStyle="#f9f6db",n.lineWidth=17;for(let e of ri){n.beginPath(),n.moveTo(-124,92*e),n.lineTo(124,-92*e),n.stroke();for(let t of ri)for(let i of ri)n.beginPath(),n.arc(121*t+6*i,-e*89*t+9*i,11,0,2*gn),n.fill()}n.beginPath(),n.ellipse(0,-22,79,75,0,0,2*gn),n.fill(),n.fillRect(-48,20,96,52),n.fillStyle="#12131a";for(let e of ri){n.beginPath(),n.ellipse(34*e,-18,20,24,e*.31,0,2*gn),n.fill();for(let t=1;t<=2;t++)n.fillRect(e*15*t,39,5,32)}n.fill(new Path2D("M0 -7 L-11 24 L11 24 Z")),n.restore()}function h6(n){for(let e of[!1,!0]){n.save(),e&&n.translate(1024,0),n.beginPath(),n.rect(0,0,1024,2048),n.clip();let t=(i,s,r,o,a=1.9,l="#4c607a63")=>{n.strokeStyle=l,n.lineWidth=a,n.beginPath(),n.moveTo(i,s),n.lineTo(r,o),n.stroke()};for(let i=0;i<=15;i++){let s=i*140,r=e?s*.67+585:s-145;t(0,s,1024,r),t(0,s+4,1024,r+4,2,"#ffffffbf")}for(let[i,s]of[[1024,2048],[0,2048],[e?1024:0,0]]){for(let r=0;r<10;r++)t(i,s,i+(i?-1:1)*(40+r*29),s+(s?-1:1)*(430-r*45),2,"#47586833");for(let r=1;r<=4;r++)n.fillStyle="#93a8ba18",n.strokeStyle="#43556746",n.lineWidth=2,n.beginPath(),n.ellipse(i,s,r*53,r*69,0,0,2*gn),n.fill(),n.stroke()}if(!e){t(16,0,16,2048,13,"#97a9b96e");for(let i of[1,2,3,4])t(i*200,2048,i*200-22,0,2,"#7790a960");n.fillStyle="#0e57a4",n.beginPath(),n.ellipse(116,476,33,26,0,0,2*gn),n.fill(),n.fillStyle="white",n.fill(new Path2D("M98 491 L119 456 L115 487 Z M120 488 L123 470 L136 484 Z")),n.fillStyle="#264767",n.font="italic bold 39px Georgia",n.textAlign="center",n.fillText("H 41",117,550)}n.restore()}}function h2(){return{nameplate:l2(2048,1024,c6),sailcloth:l2(2048,2048,h6)}}var Io=[[-6.145,1.02],[-5.96,1.31],[-5.61,1.57],[-5.21,1.68],[-4.35,1.812],[-3,1.94],[-1.65,1.997],[-.42,1.968],[.86,1.808],[2.05,1.55],[3.41,1.086],[4.68,.557],[5.32,.218],[5.645,0]];function u2(n){let e=0;for(;e<Io.length-2&&n>Io[e+1][0];)e++;let t=Io[Math.max(e-1,0)],i=Io[e],s=Io[e+1],r=Io[Math.min(e+2,Io.length-1)],o=s[0]-i[0],a=xe.clamp((n-i[0])/o,0,1);return mn(i[1],s[1],a*a*(3-2*a))+o*a*(1-a)*((1-a)*(s[1]-t[1])/(s[0]-t[0])-a*(r[1]-i[1])/(r[0]-i[0]))}var Gu=n=>1.4+.222*((n+2.7)/8.345)**2,Fn=(n,e,t=0,i=0)=>[n,Gu(n)+t,e*(u2(n)-i)],c2=(n,e,t)=>{let i=1-e/Gu(n),s=Lo(-n,4.84,6.15),r=.38*Math.pow(Math.max(0,n/5.645),4),o=u2(n)*(1-(.123+.115*s)*i*i+.035*i);return[n-i*r,e,t*o]};function u6(n){let e=i=>-5.555-.59*Lo(i,0,.16)+1.18*Lo(i,.16,1.43),t=(i,s,r)=>c2(mn(e(s),5.645,i),s,r);for(let i of ri){let s=[[-.52,.094,1122862],[.094,.182,15398135],[.182,1.3,462625],[1.3,1.345,16448247],[1.345,1.377,gt],[1.377,1.399,Xr]];for(let[a,l,c]of s){let h=d=>d>=1.3,u=(d,m)=>{let y=Gu(mn(e(l),5.645,d))-1.4,g=mn(a+(h(a)?y:0),l+(h(l)?y:0),m);return t(d,g,i)},p=c===462625?(d,m)=>{let[y,g]=u(d,m);return[4+xe.clamp((-y-.99)/4,0,.995),1-(1.38-g)/2]}:void 0;n.skin(u,96,p?19:3,c,p)}Zn(n,a=>Fn(mn(-4.96,5.608,a),i,-.038,-.003),.023,gt,51),n.skin((a,l)=>{let c=.16+1.24*l,h=t(0,c,i);return[h[0]-.39*Math.sin(a*gn*.72)*Lo(l,0,.27),c,h[2]*(1-.25*a)]},10,26,ln),n.skin((a,l)=>{let c=.16+1.24*l,[h,,u]=t(0,c,i);return[h-.3*Lo(l,0,.27),c,mn(u*.75,i*.42,a)]},6,26,ln);let r=(a,l)=>Fn(mn(-4.966,5.645,a),i*l);n.skin(r,86,4,ln),n.skin((a,l)=>[-5.26+.31*a,1.4+.006*a,i*(.42+l*mn(1.25,1.3,a))],2,3,ln);let o=t(0,.16,i);n.quad(o,[o[0],.16,i*.42],[-5.55,.16,i*.42],[-5.55,.16,i*1.12],Xr),n.skin((a,l)=>{let c=.16+1.24*l;return[e(c)-.3*Lo(l,0,.27)+1.24*a,c,i*.418]},2,26,ln)}n.skin((i,s)=>t(0,-.36+.52*s,i*2-1),6,13,1385009);for(let i=0;i<4;i++){let s=-5.982+i*.25,r=.256+.296*i;n.box(s,r-.056,0,.391,.117,.855,ln),n.box(s,r+.007,0,.293,.015,.766,11120814),n.box(s+.12,r+.136,0,.09,.295,.83,Xr)}for(let i of ri)if(qr(n,[[-6.12,.18,.49*i],[-6.03,.4,.49*i],[-5.48,.92,.49*i],[-5.35,1.16,.49*i]],.023),i>0)for(let s of[-4.25,-2.59])for(let[r,o,a]of[[1.14,.009,gt],[1,.021,Uo],[.82,.028,ko]])n.skin((l,c)=>{let h=l*2*gn,u=c2(s+r*c*(.159*Math.sign(Math.cos(h))+.102*Math.cos(h)),.91+r*c*.1*Math.sin(h),i);return u[2]+=o,u},26,1,a);n.skin((i,s)=>{let r=.675+.189*s;return[t(0,r,1)[0]-.315,r,mn(.436,1.16,i)]},1,10,ln,(i,s)=>[5.049+.322*i,.224+.126*s])}function f6(n){let e=(i,s,r,o=0)=>{let a=Lo(i,-.72,4.27),l=1.493-.985*a+.055*Math.cos(i+.3);return[i,Gu(i)-.02+(.544-.269*a)*s,r*(l+(.116-.066*a)*Math.sin(s*gn)-(.306-.163*a)*s+o)]},t=(i,s)=>{let[,,r]=e(i,1,1);return[i,e(i,1,1)[1]+.057*(1-s*s),s*r]};n.skin((i,s)=>t(mn(-2.61,4.35,i),2*s-1),40,12,ln),n.skin((i,s)=>e(4.35,s,2*i-1),1,8,Xr),n.skin((i,s)=>e(-2.61,s,2*i-1),1,8,Xr);for(let i of ri){n.skin((s,r)=>e(mn(-2.61,4.35,s),r,i),53,12,ln);for(let[s,r]of[[-1.56,.63],[-.54,.63],[.55,.87],[1.49,.65]])for(let[o,a,l]of[[1.12,.013,Tn],[1,.028,Uo],[.869,.034,ko]])n.skin((c,h)=>{let u=c*gn*2,p=Math.cos(u),d=Math.sin(u),m=.54+.283*o*h*Math.sign(d)*Math.pow(Math.abs(d),.34),y=s+r*.5*o*h*Math.sign(p)*Math.pow(Math.abs(p),.31)+.125*(m-.5);return e(y,m,i,a)},32,5,l);for(let[s,r,o]of[[1,Uo,.012],[.921,ko,.021]])n.skin((a,l)=>{let c=t(1.41+.426*(a-.5)*s,i*(.481+(l-.5)*.823*s));return c[1]+=o,c},3,9,r);Zn(n,s=>{let r=t(-1.8+s*3.61,i*.962);return r[1]+=.04,r},.017);for(let s=0;s<4;s++){let r=(.38+.055*s)*i;n.rod([1.54,2.019,r],[-2.66,2.06,r],.011,s===2?2438748:Do),n.box(-2.03,2.055,r,.217,.06,.047,Uo)}for(let s of[.148,.197])Zn(n,r=>e(mn(-2.43,2.98,r),s,i,.008),s>.16?.008:.012,Wi);for(let[s,r,o]of[[.087,.022,gt],[.071,.039,1127273]])n.skin((a,l)=>e(-2.224+s*l*Math.cos(a*2*gn),.234+s*1.69*l*Math.sin(a*2*gn),i,r),20,2,o);n.tri(e(-2.256,.191,i,.044),e(-2.202,.303,i,.044),e(-2.208,.187,i,.044),ln),n.rod([-1.29,1.471,1.613*i],[1.05,1.507,1.655*i],.026,gt),n.box(-.605,1.504,1.627*i,.193,.047,.081,Ti)}n.box(-1.52,2.024,0,1.29,.06,.86,Xr),n.box(-1.18,2.06,0,.91,.047,.671,ko),n.box(-2.631,1.767,0,.071,.606,.787,Wi),n.box(-2.671,1.75,0,.036,.55,.664,Vu);for(let[i,s]of[[.32,.547],[2.5,.61],[3.86,.352]]){let r=t(i,0)[1]+.026;n.box(i,r,0,s,.078,s,Tn),n.box(i,r+.044,0,s-.069,.031,s-.069,ko);for(let o of ri)n.box(i+s*.48,r+.059,s*.338*o,.042,.025,.082,gt)}}function d6(n){for(let e of ri){let t=[-3.94,-2.23,-.54,1.26,2.97,4.46];for(let i=0;i<t.length;i++){let s=t[i];if(n.rod(Fn(s,e,.011,.088),Fn(s,e,.651,.129),.016,gt,.013),n.box(...Fn(s,e,.023,.09),.147,.033,.076,Tn),i)for(let r of[.324,.64]){let o=t[i-1],a=i===1?.048:.023;Zn(n,l=>Fn(mn(o,s,l),e,r-a*Math.sin(gn*l),.12),.009,i===1?Ti:Tn,7),i===1&&(n.rod(Fn(o,e,r,.12),Fn(o+.142,e,r-.011,.12),.02,gt),n.rod(Fn(s-.119,e,r-.011,.12),Fn(s,e,r,.12),.019,gt))}}for(let i of[.322,.656])Zn(n,s=>Fn(mn(4.46,5.72,s),e,i,.073*(1-s)),.019),qr(n,[Fn(-3.94,e,i,.122),[-4.64,1.4+i,e*1.586],[-5.21,1.41+i,e*1.37],[-5.26,1.41+i,e*.51]],.018);qr(n,[Fn(4.5,e,.028,.09),Fn(4.79,e,.64,.079),[5.607,2.268,.054*e],[5.78,2.252,.046*e],[5.43,1.61,.06*e]],.019);for(let i of[1.353,.51])n.rod([-5.06,1.408,i*e],[-5.26,2.07,i*e],.021,gt);n.rod([-4.61,1.41,1.58*e],[-4.64,2.066,1.59*e],.021,gt),n.box(-4.888,1.787,e*1.291,.515,.066,.531,Vu),n.rod([-5.1,2.052,1.41*e],[-5.11,2.92,1.43*e],.014,Tn,.007);for(let i of[-4.72,-.35,4.89]){let[s,r,o]=Fn(i,e,.043,.17);n.box(s,r,o,.167,.058,.065,gt),n.rod([s-.152,r+.037,o],[s+.152,r+.037,o],.022,gt)}n.box(5.61,2.132,.07*e,.127,.084,.058,e<0?13571868:1483362)}n.box(5.67,1.649,0,.95,.089,.185,gt),n.rod([5.985,1.62,0],[6.145,1.39,0],.031,gt);for(let e of ri)n.rod([6.145,1.37,0],[5.93,1.462,.223*e],.093,gt,.018);n.rod([4.793,1.596,0],[4.793,1.765,0],.117,Tn),n.rod([4.79,1.763,0],[5.99,1.691,0],.026,gt)}function p6(n,e,t,i){n.box(-3.695,1.417,0,2.186,.041,1.55,10847847);for(let o of ri){n.box(-3.615,1.571,o*1.04,2.052,.306,.557,Xr),n.box(-3.608,1.746,o*.924,1.997,.084,.407,Wi),n.box(-3.618,1.684,o*1.298,2.037,.367,.157,ln);for(let a of[-2.933,-3.677]){let l=1.355*o;for(let[c,h,u,p]of[[1.779,.077,.123,gt],[1.856,.141,.083,Tn],[1.997,.06,.115,Uo]])n.rod([a,c,l],[a,c+h,l],u,p);for(let c=0;c<3;c++)n.rod([a,1.877+.021*c,l],[a,1.897+.021*c,l],.092,Do)}qr(n,[[-4.29,1.439,o*1.554],[-3.63,2.937,o*1.335],[-3.61,3.021,o*1.184],[-3.6,3.065,0]],.047),qr(n,[[-4.32,1.446,o*1.569],[-4.035,1.986,o*1.523],[-3.16,2.91,o*1.26],[-3.12,2.953,0]],.029),n.box(-4.308,1.5,o*1.569,.169,.19,.079,Tn),n.box(-3.617,3.065,o*.575,.112,.073,1.147,gt),n.rod([-5.128,1.498,o*1.471],[-4.49,2.909,o*1.396],.021,gt),n.rod([-3.73,2.867,o*1.35],[-4.836,2.049,o*1.453],.019,gt),n.rod([-5.084,2.053,o*1.423],[-5.174,2.784,o*1.414],.014,gt)}let s=(o,a)=>[-5.285+o*2.492+.108*a*a,2.975-.199*a*a-.226*o**4+.045*Math.sin(3*gn*o),1.415*a*(1-.145*o**4)];n.skin((o,a)=>s(o,a*2-1),28,16,Wi);for(let o of[0,.29,.65,1])Zn(n,a=>s(o,2*a-1),.013,o===0?rp:Ti);for(let o of ri){n.skin((l,c)=>{let h=s(l,o);return h[1]-=c*(.09+.057*Math.sin(3*gn*l)),h},26,2,Wi),Zn(n,l=>s(l,o),.011,Tn,24);let a=(l,c)=>[-3.157+1.108*l-.382*l*c,1.888+.886*c-.113*l*c,o*(1.288-.206*c-.078*l)];e.skin(a,9,9,ko);for(let l of[0,1])n.skin((c,h)=>a(l===1?1-.22*c:.109*c,h),3,9,Wi),Zn(n,c=>a(l,c),.022,rp);for(let l of[0,1])n.skin((c,h)=>a(c,l===1?1-.137*h:.108*h),9,2,Wi);n.rod([-3.07,1.924,o*1.244],[-2.494,2.67,o*1.034],.022,gt),n.rod([-2.432,2.654,o*1.006],[-2.118,1.928,o*1.195],.026,gt),n.rod([-3.41,1.889,o*1.237],[-3.145,2.707,o*1.087],.016,gt)}let r=(o,a)=>[-1.973+.089*o*o-.426*a,1.961+a*(.771-.06*o*o),o*(1.206-.194*a)];e.skin((o,a)=>r(2*o-1,a),22,6,ko);for(let o of[-1,-.345,.345,1])Zn(n,a=>r(o,a),.039,Wi,4);for(let o of[0,1])Zn(n,a=>r(a*2-1,o),.066,Wi);n.skin((o,a)=>Wr(r(a*2-1,1),s(1,a*2-1),o),6,14,rp),n.box(-4.46,1.578,.018,.46,.32,.809,Xr),n.box(-4.441,1.757,.018,.443,.073,.79,Wi),t(n,-4.42,1.832,-.086),n.box(-3.84,2.398,0,.175,.302,.438,ln),n.box(-3.94,2.408,0,.037,.235,.371,Uo),n.box(-3.961,2.408,0,.01,.192,.327,5271422),n.box(-5.413,1.769,.956,.485,.064,.811,Vu),n.box(-5.398,1.987,.958,.419,.412,.697,1461946),n.box(-5.398,2.212,.958,.447,.076,.732,ln);for(let o of ri)n.box(-5.624,2.173,.958+o*.222,.024,.079,.055,Tn),n.box(-5.4,2.014,.958+o*.363,.26,.034,.026,ln);n.box(-4.91,1.765,1.645,.37,.581,.142,m6),n.box(-4.91,2.036,1.649,.423,.082,.198,ln),n.skin((o,a)=>[-5.09+o*.36,1.885+.089*a,1.722],1,1,ln,(o,a)=>[5.035+.34*o,.073+.096*a]),n.rod([-5.054,1.75,-1.292],[-5.17,2.02,-1.245],.037,gt),n.rod([-5.17,2.021,-1.245],[-5.17,2.213,-1.245],.313,gt),n.ball(-5.17,2.196,-1.245,.305,.095,.305,Tn),n.rod([-5.174,2.321,-1.34],[-5.174,2.321,-1.15],.02,Vu),n.box(-5.283,1.764,-.708,.223,.345,.289,13119009),i(n,-5.191,1.43,.413)}var m6=15657430;function g6(n){let{air:e,E:t,P:i,J:s,I:r}=a6,o=3.378,a=_=>[5.552-s-.014*(_-1.45)+.117*Math.sin(gn*(_-1.45)/(e-1.45)),_,0],l=(_,x,v=.008,M=Ti)=>n.rod(_,x,v,M,v,5);Zn(n,_=>a(1.927+(e-1.927)*_),.107,Tn,19),Zn(n,_=>{let x=a(2.002+(e-2.09)*_);return x[0]-=.095,x},.026,Ti,19),n.rod(a(e-.056),a(e+.12),.062,ln),n.rod(a(e+.12),a(e+.416),.013,gt,.006),n.rod(a(e+.304),[1.06,e+.333,-.054],.021,x6);for(let _ of ri){let x=[.69,7.128,1.526*_],v=[.826,12.103,1.144*_],M=Fn(.493,_,.037,.069);for(let S of[x,v])n.rod(a(S[1]-.066),S,.048,Tn,.023),n.ball(...S,.041,.044,.05,ln);qr(n,[M,x,v,a(17.437)],.011,Ti);for(let[S,E]of[[M,a(7.067)],[x,a(12.036)],[x,a(2.228)],[v,a(7.28)]])l(S,E,.009,Ti);for(let S of[x,a(7.067)]){let E=T=>Wr(M,S,T);n.rod(M,E(.081),.017,gt),n.rod(E(.017),E(.061),.025,Tn);for(let T of[.011,.063])n.rod(E(T),E(T+.005),.032,gt)}n.rod(Fn(.66,_,.056,.492),a(4.032),.03,gt);for(let S of[-.05,.041]){let E=a(2.03),T=a(e-.136);E[0]+=S,T[0]+=S,E[2]=_*.137,T[2]=_*.085,l(E,T,.011,S<0?Do:Ti)}}l([.74,12.093,-1.133],[.493,1.601,-1.855],.008,Do),n.skin((_,x)=>[.696-.992*_-.022*x,11.766-.745*x-.117*_+.046*Math.sin(7*_),-1.224-.23*_+.067*Math.cos(8*_+x)],23,8,Uo,(_,x)=>[-8-x,_]);let h=.185;function u(_,x){let v=t*(1-x)+.109*x,M=h+.178*x,S=o+i*x,E=.117*Math.sin(gn*Math.pow(_,.838))*(.57+.43*Math.sin(gn*x));return[a(S)[0]-.139-v*_*Math.cos(M),S+(.412-.071*Math.sin(gn*_))*_*(1-x),-v*(Math.sin(M)*_+E)]}n.skin(u,36,48,16776436,(_,x)=>[2.002+.496*_*(1-x),.002+.996*x]);for(let _ of[0,1])Zn(n,x=>u(_,x),.018,Tn,24);Zn(n,_=>u(_,0),.018,ln,21);let p=u(1,0),d=_=>[mn(a(o)[0]-.028,p[0]-.2,_),o-.123+.422*_,mn(0,p[2]-.042,_)];n.loft([0,.97,1].map(_=>{let[x,v,M]=d(_);return[[x,v-.107,M-.071],[x,v+.103,M-.082],[x,v+.103,M+.082],[x,v-.107,M+.071]]}),[Tn,ln,Tn,10202041]),n.box(...d(1),.075,.194,.158,Ti),n.rod(a(2.139),d(.32),.045,Tn),n.rod(a(2.139),d(.19),.069,ln),n.box(-3.602,3.134,-.657,.133,.088,.307,Ti);for(let _=0;_<4;_++){let x=d(.831+_*.023),v=[-3.602,3.144,-.6-.036*_];l(x,v,.013,_%2?Do:Ti),n.ball(...Wr(x,v,.295),.042,.067,.035,gt)}l(d(.96),a(e-.184),.009,Do),l(d(1),u(.998,0),.022,Ti);let m=a(1.465+r),y=[5.552,1.688,0];l(y,m,.021,Ti),n.rod(y,Wr(y,m,.026),.068,gt,.048),n.rod(y,Wr(y,m,.008),.113,Wi);let g=(_,x)=>{let[v,M]=Wr(Wr(y,m,.014),Wr(y,m,.984),x),S=3.895*(1-x)+.026;return[v-S*_,M+.997*_*(1-x)-.053*Math.sin(_*gn)*(1-x),-S*((.24+.174*x)*_+.113*Math.sin(gn*Math.pow(_,.82)))]},f=_=>Math.max(.28,1-.043/(1.02-_));n.skin((_,x)=>{let v=mn(.017,1,x);return g(_*f(v),v)},33,52,16251641,(_,x)=>[2.503+.491*(1-_*(1-x)),.002+.996*x]),n.skin((_,x)=>{let v=mn(.017,1,x);return g(mn(f(v),1,_),v)},4,52,1055538),n.skin((_,x)=>g(_,.017*x),35,3,1055538),Zn(n,_=>g(1,_),.023,Wi,28),Zn(n,_=>g(0,_),.02,Tn,25),n.ball(...g(.973,.008),.057,.057,.039,gt);for(let _ of ri)qr(n,[g(1,0),[-.668,1.561,1.683*_],[-2.92,1.953,1.405*_]],.012,Do)}var x6=13450292;function f2(n,e,t,i){u6(n),f6(n),d6(n),p6(n,e,t,i);let s=n.count;return g6(n),s}var vt=16382713,Rs=12174022,pt=63162829,Wu=8752534,An=2106154,ar=1119514,lp=35732556,Ps=1319478,Kl=2190765,op=12723748,v6=16730904,m2=16759870,Xu=15064775,Ai=[-1,1],jn=Math.PI,Ft=xe.lerp,ap=(n,e,t)=>n.map((i,s)=>Ft(i,e[s],t));function Oa(n,e,t=.023,i=pt){for(let s=1;s<e.length;s++)n.rod(e[s-1],e[s],t,i,t,7)}function Cs(n,e,t=.021,i=pt,s=18){Oa(n,Array.from({length:s+1},(r,o)=>e(o/s)),t,i)}var g2={police:[8,4,1290,273],city:[8,295,1110,210],rescue:[1150,305,685,159],service:[8,532,1990,186],nine:[8,770,794,192],two:[810,755,340,250],crest:[1210,751,240,260],stern:[1484,744,551,270],aft9:[8,1036,550,338],aft2:[580,1036,550,338],mast9:[1202,1040,230,246],patrol:[1452,1050,557,132],yard:[1480,1220,510,119]};function x2(){let n=document.createElement("canvas");n.width=2048,n.height=1536;let e=n.getContext("2d");function t(r,o,a="#0e1220",l=700){let[c,h,u,p]=g2[r];e.textAlign="center",e.fillStyle=a,e.font=l+" 180px Arial, sans-serif";for(let[d,m]of o.entries()){let y=e.measureText(m),g=p/o.length,f=r.startsWith("aft")&&d===1?.29:.966;e.save(),e.translate(c+u*.5,h+g*(d+.91)),e.scale(u*f/y.width,g*.82/y.actualBoundingBoxAscent),e.fillText(m,0,0),e.restore()}}t("police",["POLICE"],"#0e1220",500),t("city",["SEATTLE"]),t("service",["SEATTLE POLICE"],"#fffef8",900),t("rescue",["RESCUE"]),t("nine",["Patrol 9"]),t("two",["2"]),t("mast9",["9"]),t("stern",["SEATTLE","POLICE"]),t("aft2",["PATROL","2"]),t("aft9",["PATROL","9"]),t("patrol",["HARBOR PATROL"]),t("yard",["KVICHAK"],"white"),e.save(),e.translate(1330,880);let i=new Path2D("M-99 -92 L-55 -79 L0 -117 L54 -79 L99 -92 Q83 -45 101 6 Q104 72 0 115 Q-104 72 -101 6 Q-81 -45 -99 -92Z");e.fillStyle="#d7ae53",e.fill(i),e.lineWidth=6,e.strokeStyle="#8d6329",e.stroke(i),e.scale(.88,.88),e.fillStyle="#223c70",e.fill(i),e.fillStyle="#ffde85",e.font="bold 38px Arial",e.fillText("POLICE",0,-35,168),e.beginPath(),e.arc(0,20,49,0,jn*2),e.strokeStyle="#eccc82",e.lineWidth=10,e.stroke(),e.fillStyle="#80aed4",e.fill(),e.fillStyle="#eee7ce",e.fill(new Path2D("M-40 27 L-18 6 L-7 13 L11 -10 L44 28Z")),e.fillStyle="#1b4774",e.fillRect(-33,32,66,10),e.restore();let s=new Jt(n);return s.anisotropy=8,{value:s}}function Hu(n,e,t,i=!1,s=1){let[r,o,a,l]=g2[e];n.skin(t,s,s===1?1:5,vt,(c,h)=>[4+(r+a*(i?1-c:c))/2048,1-(o+l*(1-h))/1536])}function Es(n,e,t,i,s,r,o,a){Hu(n,e,(l,c)=>[i+o*(l-.5),s+a*(c-.5),r*t],t<0)}function y6(n,e,t,i){n.box(e,t+.012,i,.236,.029,.094,pt);for(let s of[-.068,.068])n.rod([e+s,t,i],[e+s,t+.09,i],.018,pt);n.rod([e-.176,t+.086,i],[e+.176,t+.086,i],.022,pt)}function _6(n,e){let t=e?-6.08:-4.86,i=e?6.83:5.74,s=e?-6.83:-5.74,r=e?2.008:1.923,o=f=>e?.874+.853*f**4.7:1.177+.515*f**3.8,a=f=>(f-t)/(i-t),l=f=>r*(.941+.059*Math.sin(jn*Math.min(1,f*1.33)))*(1-f**(e?5.25:8.6)),c=(f,_,x)=>{let v=o(f),M=(v-_)/v,S=.23+.37*f**4;return[Ft(t,i,f)-(e?1.34:.91)*M*f**4.5,_,x*l(f)*(1-(.044+.36*f**3)*M-.47*Math.max(0,S-_))]},h=(f,_,x=0,v=0)=>[Ft(t,i,f),o(f)+x,_*(l(f)-v)],u=(f,_,x=0,v=0)=>h(a(f),_,x,v),p=f=>.095+.37*f**5,d=e?.882:.575,m=e?t:-1.34,y=[[f=>-.48,p,1515816],[p,f=>p(f)+.083,e?vt:Kl],[f=>p(f)+.083,o,83031283]];for(let[f,_,x]of y){for(let v of Ai)n.skin((M,S)=>c(M,Ft(f(M),_(M),S),v),70,9,x);n.skin((v,M)=>c(0,Ft(f(0),Math.min(_(0),d),M),2*v-1),1,8,x)}n.skin((f,_)=>h(Ft(a(m),1,f),2*_-1,.004),56,1,Wu),e||(n.skin((f,_)=>[Ft(t,m,f),d,(2*_-1)*(l(a(Ft(t,m,f)))-.095)],18,1,Rs),n.box(m,.875,0,.05,.612,3.81,vt));for(let f of Ai){e?(Hu(n,"nine",(v,M)=>{let S=c(a(-4.034+1.423*v),.58+.238*M,f);return S[2]+=.012*f,S},f<0,12),n.box(-5.554,.712,1.925*f,.476,.134,.029,An),Es(n,"yard",f,-5.554,.712,1.942,.441,.093)):(n.skin((v,M)=>u(Ft(t,m,v),f,0,.118*M),18,1,vt),n.skin((v,M)=>u(Ft(t,m,v),f,-.607*M,.118),18,1,Rs),n.box(t-.02,.869,f*1.187,.085,.609,1.183,vt),Cs(n,v=>u(Ft(t,m,v),f,-.112,.158),.021,m2),Hu(n,"police",(v,M)=>{let S=c(a(-.69+3.43*v),.372+.704*M+.062*v**3,f);return S[2]+=.011*f,S},f<0,32));let _=e?.195:.069,x=(v,M)=>{let S=e?.51-.316*xe.smoothstep(v,.38,.9):.037,E=M*jn,T=c(v,o(v)-S+_*Math.cos(E),f);return T[2]+=f*(_*Math.sin(E)+.012),T};n.skin(x,80,14,An),n.skin((v,M)=>ap(x(0,v),c(0,x(0,v)[1],f*.945),M),14,1,An);for(let v of[.22,.49,.82])Cs(n,M=>x(M,v),e?.012:.007,3158842,44);for(let v=1;v<9;v++)Cs(n,M=>x(v/9,M),.009,ar,8);if(e){n.skin((v,M)=>h(v,f,.016,Math.min(.126,l(v))*M),66,1,vt),n.box(-.877,.807,1.968*f,2.19,.126,.113,Ps),n.box(-.877,.899,1.888*f,2.27,.053,.281,14523701);for(let v=0;v<35;v++)n.box(-1.933+v*.062,.929,f*1.891,.012,.008,.237,10052662);Cs(n,v=>h(v,f,-.027),.016,vt,44)}else{for(let v of[-4.366,-3.938,-1.662]){let[M,S,E]=c(a(v),.596,f);n.ball(M,S,E,.083,.03,.017,An)}n.rod(u(-4.476,f,-.034,-.061),u(-4.476,f,-.349,-.023),.014,Xu)}for(let v of e?[-5.59,-2.46,1.03,4.92]:[-4.59,-1.75,1.06,4.45])y6(n,...u(v,f,.024,.091));Cs(n,v=>{let M=Ft(.61,.977,v),S=c(M,.19+.6*v*v,f);return S[2]+=.021*f,S},.032,vt,28)}let g=e?.37:d;n.box((s+t)*.5,g-.068,0,t-s,.132,3.537,Wu);for(let f of Ai){n.box((s+t)*.5,g+.002,f*1.03,.364,.017,.573,Rs),n.box((s+t)*.5,g+.019,f*1.11,.067,.018,.037,An),n.rod([t+.01,.127,.955*f],[s+.16,.062,.955*f],.246,An,.183,15),n.rod([s+.224,.068,.955*f],[s+.051,.048,.955*f],.193,pt,.158,16),n.rod([s+.052,.048,.955*f],[s+.042,.048,.955*f],.135,An,.135,16),n.rod([s,g+.019,f*1.704],[t,g+.02,f*1.704],.036,pt);let _=e?1.092:1.19;Hu(n,f>0?"stern":e?"aft9":"aft2",(x,v)=>[t-.069,g+.051+v*(e?.396:.491),f*_+(x-.5)*.925])}n.rod([s,g-.029,-1.76],[s,g-.029,1.76],.045,An);for(let f of Ai){let _=o(1);n.skin((x,v)=>{let M=c(1-.021*x,_-.716*(1-v),f);return M[0]+=.025,M[2]+=f*.036,M},4,3,vt)}return{edge:u,stern:t,floor:d}}function d2(n,e,t,i=!1){function s(h,u,p){h===1&&(h=0);let d=2*jn*h,m=Math.min(3,Math.floor(4*h)),y=u*.089,g=m===0||m===3?1-y-p:y+p,f=m<2?1-y-p:y+p;return[g+y*Math.cos(d),f+y*Math.sin(d)]}let r=h=>s(h,0,0),o=h=>s(h,1,.037),a=h=>s(h,.81,.071),l=h=>s(h,.72,.084);function c(h,u,p,d){n.skin((m,y)=>t(...ap(h(m),u(m),y),p),28,1,d)}if(c(r,o,0,vt),c(o,a,.008,pt),c(a,l,.011,ar),e.skin((h,u)=>t(...ap([.5,.5],l(h),u),.002),28,1,lp),i){let h=t(.535,.044,.037);n.rod(h,t(.322,.512,.061),.013,ar),n.rod(t(.292,.317,.061),t(.354,.79,.061),.019,An),n.ball(...h,.042,.039,.039,pt)}}function M6(n,e,t,i){let s=(a,l,c=0)=>[e+a,t+l,i+c];n.box(...s(-.173,-.182),.153,.748,.464,An),n.ball(...s(0,0),.19,.385,.232,1647927),n.rod(s(.031,.204),s(.051,.376),.079,12026208),n.ball(...s(.057,.437),.108,.138,.106,12026208),n.ball(...s(.025,.511),.129,.075,.124,Ps),n.ball(...s(.16,.49),.118,.013,.104,Ps),n.ball(...s(.136,.44),.057,.024,.101,ar);for(let a of Ai)n.rod(s(0,.166,.176*a),s(.199,-.071,.268*a),.084,1647927,.066),n.rod(s(.199,-.071,.268*a),s(.436,.016,.163*a),.062,1647927,.047),n.ball(...s(.438,.02,.166*a),.055,.058,.059,12026208),n.rod(s(.109,.205,.146*a),s(.133,-.25,.11*a),.052,2701644),n.box(...s(.162,.157,.126*a),.023,.044,.087,16301671)}function w6(n,e,t){let i=t?-2.056:-1.304,s=t?2.43:2.091,r=t?3.667:3.812,o=t?1.536:1.417,a=t?.87:1.19,l=t?2.052:2.097,c=t?3.508:3.624,h=t?2.052:2.091,u=t?2.816:1.563,p=i-(t?.244:.019),d=(T,b,w)=>[Ft(i,Ft(r,r-(t?.481:.123),b),T),Ft(a,l,b),w*o];for(let T of Ai){n.skin((A,C)=>d(A,C,T),2,1,vt);let b=t?1.565:1.687,w=(A,C,P,k)=>n.box((A+C)*.5,P,T*(o+.012),C-A,k,.025,Kl);if(t){w(i+.028,1.945,b,.404),Es(n,"service",T,-.357,b,o+.028,3.31,.362),w(2.473,3.191,b,.404),n.tri([3.19,b-.201,T*(o+.025)],[3.407,b-.201,T*(o+.025)],[3.19,b+.201,T*(o+.025)],Kl);for(let A of[1.586,2.912])n.box(A,b,T*(o+.039),.387,.211,.031,pt),n.box(A,b,T*(o+.06),.314,.136,.018,ar);Es(n,"crest",T,2.214,b,o+.026,.527,.581),Es(n,"rescue",T,1.516,1.899,o+.016,.961,.183),n.box(.17,1.167,o*T,.439,.218,.104,pt);for(let A of[.058,.279])n.box(A,1.168,(o+.056)*T,.099,.15,.026,ar)}else w(i+.05,.126,b,.339),w(.66,.954,b,.339),w(3.458,3.686,b,.339),Es(n,"city",T,2.199,b,o+.025,2.387,.34),Es(n,"crest",T,.393,b,o+.024,.49,.52),Es(n,"rescue",T,-.866,1.934,o+.013,.823,.153),Es(n,"patrol",T,.526,1.995,o+.015,.968,.091),Es(n,"yard",T,-.951,1.69,o+.031,.448,.109),n.box(-.114,1.641,o*T,.366,.162,.071,pt),n.box(-.114,1.641,(o+.045)*T,.309,.121,.026,ar);n.rod([i,l-.013,(o+.069)*T],[s+.704,l-.013,(o+.069)*T],.022,pt);for(let A of[i+.091,.334,s+.642])n.rod([A,l-.013,o*T],[A,l-.013,T*(o+.078)],.025,pt)}n.skin((T,b)=>d(1,b,2*T-1),1,1,Rs),n.skin((T,b)=>d(T,1,2*b-1),1,1,vt);let m=t?2.129:2.137,y=t?3.321:3.441,g=(T,b,w,A=0)=>[T,Ft(l,c,b),w*(o-(t?.077:.058)*b+A)],f=T=>Ft(i,h,T),_=T=>Ft(p,u,T),x=(T,b,w,A=0)=>g(Ft(f(T),_(T),b),b,w,A),v=(m-l)/(c-l),M=(y-l)/(c-l);for(let T of Ai){for(let[w,A]of[[0,v],[M,1]])n.skin((C,P)=>x(C,Ft(w,A,P),T),1,1,vt);let b=t?T<0?[0,.169,.26,.503,.74,1]:[0,.266,.579,1]:[0,.262,.556,1];for(let w=1;w<b.length;w++){let A=b[w-1],C=b[w];d2(n,e,(P,k,F)=>x(Ft(A,C,P),Ft(v,M,k),T,F))}if(t&&T<0)for(let w of[.008,.245])n.rod(x(w,0,T,.037),x(w,1,T,.037),.021,pt)}for(let T of[0,1]){let b=(w,A,C=0)=>{let P=x(T,A,2*w-1);return P[0]+=T?C:-C,P};for(let[w,A]of[[0,v],[M,1]])n.skin((C,P)=>b(C,Ft(w,A,P)),1,1,vt);for(let w=0;w<3;w++)d2(n,e,(A,C,P)=>b((A+w)/3,Ft(v,M,C),P),T===1)}for(let T of Ai)n.box(i-.051,(a+l)*.5,.985*T,.122,l-a,.974,vt),n.rod([i-.149,a+.33,.612*T],[i-.149,2.773,.612*T],.022,pt),n.rod([i-.142,2.771,.612*T],[i-.071,2.771,.612*T],.02,pt),n.box(h-.415,l+.131,.661*T,.366,.268,.781,Ps),M6(n,h-1.01,l+.131,T*.677),n.box(h-.579,l+.285,.667*T,.089,.23,.35,Ps),n.box(h-.629,l+.287,.667*T,.014,.193,.288,5738915);n.box(i-.081,(l+a)*.5,0,.089,l-a,.971,Ps),n.box(i-.139,1.746,-.34,.077,.027,.158,pt);let S=u-p+.359,E=(u+p)*.5;n.box(E,c,0,S,.124,o*2+.368,t?vt:Kl),n.box(E,c+.073,0,S-.138,.031,o*2+.22,t?Rs:Kl);for(let T of Ai){let b=T*(o+.124);n.rod([p-.125,c+.147,b],[u+.135,c+.147,b],.019,pt);for(let A of[p-.125,E,u+.135])n.rod([A,c+.074,b],[A,c+.15,b],.019,pt);let w=u-.313;n.box(w,c+.148,T*1.232,.192,.157,.283,vt),n.box(w,c+.174,T*1.38,.156,.085,.032,T>0?1282918:11936029),t&&n.quad([1.045,c+.083,T*1.376],[2.562,c+.083,T*1.376],[1.628,c+.319,T*1.376],[1.15,c+.319,T*1.376],lp)}if(t){n.box(-.625,c+.12,0,3.092,.064,1.181,An);for(let T=0;T<9;T++)n.box(-1.986+T*.337,c+.156,0,.012,.009,1.156,Rs)}return c}function b6(n,e,t,i){let s=e?-1.43:-.658,r=t+(e?2.043:1.677),o=s+.441;n.rod([o,t+.084,0],[s,r,0],.187,vt,.095,8),n.rod([s,r-.063,0],[s-.035,r+.686,0],.049,pt,.021,8),n.rod([s-.034,r+.66,0],[s-.035,r+.846,0],.067,ar),n.ball(s-.035,r+.846,0,.064,.052,.064,vt),n.box(s+.155,r-.11,0,.261,.095,1.792,vt),n.box(s+.57,r-.652,0,1.059,.104,.611,vt),n.box(s+.456,r-.485,0,.304,.28,.358,vt),n.rod([s+.86,r-.599,0],[s+.86,r-.311,0],.194,vt,.093);let a=s+.86;n.skin((c,h)=>[a+1.69*(c-.5),r-.258+.101*Math.sin(h*2*jn),.087*Math.cos(h*2*jn)],1,10,vt,()=>[-10,a]);for(let c of Ai){Es(n,e?"mast9":"two",c,s+.456,r-.485,.184,.244,.278);let h=.711*c;n.box(s+.142,r-.003,h,.277,.127,.319,1062789),n.box(s+.142,r+.065,h,.258,.027,.302,An);for(let u=0;u<3;u++)n.box(s+.052+.089*u,r-.001,h+.164*c,.051,.075,.021,3767251);n.box(s+.15,r-.24,h,.182,.104,.273,An),n.box(s+.249,r-.245,h,.029,.087,.222,vt),n.rod([s,t+.042,1.153*c],[s,t+.396,1.153*c],.038,pt,.027),n.rod([s,t+.396,1.153*c],[s-.159,r+1.429+.212*c,1.198*c],.013,Rs,.006),n.box(s+.039,t+.186,c*1.443,.243,.186,.079,pt)}n.rod([s+.059,r-.091,.465],[s+.051,r+.129,.465],.119,vt),n.ball(s+.049,r+.183,.465,.137,.151,.128,An),n.ball(s+.166,r+.178,.465,.034,.076,.081,lp);let l=e?1.72:.902;n.rod([l,t+.047,0],[l,t+.264,0],.075,pt),n.rod([l-.142,t+.283,0],[l+.167,t+.31,0],.125,pt,.16,16),n.rod([l+.166,t+.31,0],[l+.181,t+.312,0],.131,vt,.134,16),n.rod([s-.062,r+.232,0],[s+.32,r+.232,0],.059,pt,.109),n.rod([s+.313,r+.232,0],[s+.332,r+.232,0],.091,Ps),Cs(n,c=>[Ft(o,s,c)-.118-.11*Math.sin(c*9),Ft(t,r,c),-.139],.014,An),e||i(n,s-.13,t+.052,.21)}function p2(n,e,t,i){let s=(r,o,a=0)=>[e+o*Math.cos(r),t+o*Math.sin(r),i+a];n.skin((r,o)=>s(r*jn*2,.314+.074*Math.sin(o*2*jn),.062*Math.cos(o*2*jn)),36,10,v6);for(let r=0;r<4;r++){let o=(.25*r+.081)*2*jn;n.skin((a,l)=>s(o+.145*(a-.5),.314+.078*Math.sin(l*2*jn),.066*Math.cos(l*2*jn)),3,9,Xu),Cs(n,a=>s(o+a*jn/2,.399+.028*Math.sin(a*jn)),.01,Xu,9)}}function S6(n,e,{edge:t,stern:i,floor:s},r){for(let o of Ai){if(e){for(let l of[.402,.762])Cs(n,c=>t(Ft(2.682,6.662,c),o,l,.146),.024,pt,28),Oa(n,[[-6.054,s+l,.351*o],[-6.034,s+l,1.608*o],[-5.866,s+l,1.829*o],[-2.29,s+l,1.831*o],[-2.212,s+l-.074,1.831*o],[-2.212,s,1.831*o]]);for(let l of[2.682,3.67,5.225,6.57])n.rod(t(l,o,.008,.146),t(l,o,.762,.146),.026,pt);for(let l of[-5.84,-4.276,-3.309])n.rod([l,.87,1.828*o],[l,1.643,1.828*o],.024,pt);n.rod([-6.046,.797,o*.357],[-6.054,1.655,o*.357],.026,pt),n.box(-4.943,1.321,.97*o,1.172,.865,.889,Rs);for(let l=0;l<8;l++)n.box(-5.142,1.183+.053*l,o*1.421,.521,.026,.029,An);n.rod([-5.45,1.281,1.46*o],[-4.676,1.281,1.46*o],.33,Ps,.329,18);for(let l of[-5.351,-4.768])n.rod([l,1.281,o*1.46],[l+.037,1.281,o*1.46],.345,Xu,.345,18);p2(n,-4.04,1.536,o*1.867);let a=(l,c,h)=>[l,t(l,0)[1]+h,c*o];n.skin((l,c)=>a(4.24+.86*l,.063+.714*c,.041),8,1,vt),n.skin((l,c)=>a(4.28+.78*l,.099+.642*c,.049),8,1,Wu);for(let l of[.063,.777])n.skin((c,h)=>a(4.24+.86*c,l,.041*h),8,1,Rs);for(let l of[4.24,5.1])n.skin((c,h)=>a(l,.063+.714*c,.041*h),1,1,Rs)}else{Cs(n,l=>[Ft(2.045,3.611,l),2.381-.146*l*l,o*1.314],.022,vt);for(let l of[2.19,3.401,3.611])n.rod([l,2.094,o*1.314],[l,2.381-.146*((l-2.045)/1.566)**2,o*1.314],.022,vt);let a=[[-2.653,1.184,o*1.761],[-2.653,1.911,o*1.761],[-2.614,2.013,o*1.761],[-2.514,2.051,o*1.761],[-1.467,2.051,o*1.742],[-1.196,2.056,o*1.49]];Oa(n,a,.029,vt),n.rod([-1.615,1.231,o*1.759],[-1.615,2.055,o*1.749],.026,vt),n.box(-3.558,s+.017,o*.769,1.351,.042,.863,Wu),n.ball(-3.264,1.162,o*.319,.295,.372,.295,16728604),n.rod([-3.264,1.493,o*.319],[-3.264,1.613,o*.319],.065,An),Oa(n,[[-2.901,.61,.611*o],[-2.901,1.855,o*.611],[-2.901,1.946,.49*o],[-2.901,1.946,0]],.023,vt)}n.box(i+.707,s+.03,.932*o,.323,.033,.41,pt)}if(e){r(n,-6.107,.943,-.862);for(let o=0;o<5;o++)n.rod([i-.119,.362+o*.209,-.315],[i-.119,.362+o*.209,.315],.021,pt);for(let o of Ai)n.rod([i-.119,.237,o*.315],[i-.119,1.499,o*.315],.024,pt);n.rod([5.689,t(5.689,0)[1],0],[5.689,1.86,0],.121,pt),n.rod([5.578,1.843,0],[6.74,1.865,0],.028,pt)}else{p2(n,-2.038,1.687,.814),n.rod([-2.038,.612,.744],[-2.038,1.907,.744],.029,pt),n.box(-2.031,1.114,.158,.725,1.088,.754,12629392);for(let o=0;o<12;o++)n.rod([-2.839,1.295,-.298+o*.05],[-2.839,1.295,-.249+o*.05],.254,m2,.254,14);for(let o of Ai)n.rod([-2.839,1.295,.329*o],[-2.839,1.295,.351*o],.301,pt,.301,14);for(let o of[-.433,.433])Oa(n,[[4.081,1.399,o],[4.081,2.336,o],[4.146,2.392,o],[4.831,2.392,o],[4.915,2.303,o],[4.915,1.502,o]],.032,Ps),n.rod([4.611,2.392,o],[4.611,2.392,0],.029,Ps);n.rod([4.611,1.412,0],[4.611,2.393,0],.092,ar),n.rod([4.611,2.124,0],[4.611,2.272,0],.116,pt),Oa(n,[[4.611,2.334,0],[4.611,2.511,0],[4.282,2.525,0],[4.252,2.713,0],[4.624,2.864,0]],.079,op),n.ball(4.609,2.739,0,.174,.179,.175,op),n.rod([4.628,2.744,0],[4.904,2.844,0],.094,op,.111),n.rod([4.875,2.837,0],[5.088,2.916,0],.122,An,.084),n.rod([5.085,2.916,0],[5.113,2.926,0],.091,pt),Cs(n,o=>[4.399+.149*Math.cos(o*2*jn),2.647+.149*Math.sin(o*2*jn),-.198],.017,An,21)}}function v2(n,e,t,i){let s=t===9,r=_6(n,s),o=w6(n,e,s);b6(n,s,o,i),S6(n,s,r,i)}var No=36852850,ct=60928178,cp=n=>67108864+n,Qt=93409064,lr=16315615,Zr=16580095,En=923166,Xi=1189439,Jl=1783629,Ha=14262607,Va=15129532,Zu=16732945,qu=13313062,T6=1673297,fi=[-1,1],Cn=Math.PI,Ga=(n,e,t,i,s)=>{let r=e(0);for(let o=1;o<=t;o++){let a=e(o/t);n.rod(r,a,i,s,i,5),r=a}};function hp(n,e,t,i,s,r,o,a="x"){let l=c=>a==="x"?[e,t+s*Math.cos(c),i+s*Math.sin(c)]:[e+s*Math.sin(c),t+s*Math.cos(c),i];for(let c=0;c<24;c++)n.rod(l(c*Cn/12),l((c+1)*Cn/12),r,o===Zu&&c%6===0?Zr:o,r,6)}function y2(n,e){let t=e===0,i=e===2,s=[5.8,5.65,6.45][e],r=cp([539458,1059928,15722186][e]),o=i?Qt:lr,a=t||i?Qt:ct,l=m=>(t?1.02:.87)+(t?.64:.44)*m**4+(i?.41:.16)*(1-m)**4,c=m=>[1.94,1.82,1.76][e]*([.87,.63,.29][e]+[.15,.39,.72][e]*Math.sin(Cn*m))*(1-m**[5.15,4.5,4.2][e]),h=(m,y,g)=>{let f=l(m),_=Math.max(0,y/f),x=1-_,v=(i?1.23:t?.69:.32)*m**4,M=(i?1.85:t?.05:.58)*(1-m)**4;return[s*(2*m-1)+x*(M-v),y,g*c(m)*(1-(t?.22:.33)*x*x+.035*Math.sin(Cn*_))]},u=(m,y,g=0,f=0)=>[s*(2*m-1),l(m)+g,y*(c(m)-f)],p=[[-.47,.064,5386796],[.064,.124,i?Xi:Zr],[.124,.17,r],[.17,m=>m-.2,r,7],[m=>m-.2,m=>m-.164,i?Xi:Ha],[m=>m-.164,m=>m-.09,r],[m=>m-.09,m=>m-.05,t?En:o],[m=>m-.05,m=>m,o]];for(let[m,y,g,f=1]of p){let _=(x,v)=>{let M=l(x);return xe.lerp(typeof m=="function"?m(M):m,typeof y=="function"?y(M):y,v)};for(let x of fi)n.skin((v,M)=>h(v,_(v,M),x),44,f,g);n.skin((x,v)=>h(0,_(0,v),2*x-1),1,f,g)}n.skin((m,y)=>u(m,2*y-1),44,1,i||t?Qt:lr);for(let m of fi){Ga(n,_=>u(_,m,.027),36,.039,a);let y=t?.75:.63,g=t?.57:0;for(let _ of[y*.48,y])Ga(n,x=>u(g+(1-g)*x,m,_),28,_===y&&t?.023:.011,_===y&&t?ct:5465972);let f=t?6:9;for(let _=0;_<=f;_++){let x=g+(1-g)*_/f;if(n.rod(u(x,m),u(x,m,y+.012),.019,ct),_%3===0){let[v,M,S]=u(Math.min(.96,x+.03),m,.06,.15);n.box(v,M,S,.16,.077,.054,ct),n.rod([v-.15,M+.06,S],[v+.15,M+.06,S],.023,ct)}}for(let _ of t?[.57,.67,.76]:i?[.34,.44,.54,.64]:[.42,.62,.74]){let[x,v,M]=h(_,l(_)-.44,m),S=Math.atan2(m*(c(_+.005)-c(_-.005)),s*.02),E=(b,w,A)=>[x+b*Math.cos(S),v+w,M+b*Math.sin(S)+m*A],T=i?.116:t?.162:.246;for(let[b,w,A]of[[1.2,.016,i?Ha:ct],[1,.029,En],[.86,.036,No]])n.skin((C,P)=>E(T*b*P*Math.sin(C*2*Cn),.088*b*P*Math.cos(C*2*Cn),w),18,1,A)}t&&n.skin((_,x)=>{let v=.032+.134*(m<0?1-_:_),M=h(v,.55+.3*x,m);return M[2]+=.005*m,M},12,5,r,(_,x)=>[4+_,x])}n.rod(u(0,-1,.035),u(0,1,.035),.04,a);let d=l(1);n.box(s-.22,d+.053,0,.84,.094,.153,ct),n.rod([s+.19,d+.08,0],[s+.32,d-.28,0],.03,ct);for(let m of fi)n.rod([s+.32,d-.28,0],[s+.23,d-.13,m*.19],.062,ct,.01);return n.rod([s-.88,d-.16,0],[s-.88,d+.058,0],.105,ct),n.box(s-1.63,d-.21,0,.73,.13,.72,En),n.box(s-1.63,d-.135,0,.66,.052,.67,No),{L:s,sheer:l,beam:c,edge:u}}function Yu(n,e,t,i){n.rod([e,t,i],[e-.25,t+1.53,i],.021,Qt),n.ball(e-.25,t+1.54,i,.037,.04,.037,Ha);let s=(r,o)=>[e-.24-.98*r+.083*o,t+1.48-.51*o-.11*r+.036*r*Math.cos(r*10+o),i+.12*Math.sin(9*r+o*.9)*r];n.skin(s,18,10,Zr,(r,o)=>[-6-o,r])}function up(n,e,t,i){let l=(h,u,p)=>[e+h,t+u,i+p],c=(h,u,p,d,m)=>n.rod(l(...h),l(...u),p,d,m);n.rod(l(.53,-.78,0),l(.53,.23,0),.083,lr),hp(n,e+.5,t+.31,i,.46,.017,ct);for(let h=0;h<8;h++)c([.5,.31,0],[.5,.31+.46*Math.cos(h*Cn/4),.46*Math.sin(h*Cn/4)],.01,ct);n.ball(...l(0,0,0),.18,.135,.2,2504007),n.ball(...l(.042,.31,0),.152,.335,.221,9250075);for(let h of fi)c([0,.026,.11*h],[.39,-.1,.175*h],.106,2504007,.092),c([.39,-.1,.175*h],[.31,-.49,.18*h],.092,2504007,.065),n.ball(...l(.36,-.52,.18*h),.14,.066,.066,lr),c([.05,.49,h*.181],[.244,.266,h*.27],.08,9250075,.063),c([.244,.266,h*.27],[.48,.415,h*.433],.062,9250075,.046),n.ball(...l(.5,.415,h*.44),.049,.064,.048,13143140),c([.11,.17,h*.111],[.093,.56,h*.115],.087,Zu,.071);c([.065,.52,0],[.089,.68,0],.072,13143140),n.ball(...l(.1,.729,0),.105,.142,.098,13143140),n.ball(...l(.05,.752,0),.095,.115,.102,4927774),n.ball(...l(.2,.72,0),.022,.027,.022,13143140),n.ball(...l(.163,.757,0),.048,.024,.101,En),n.ball(...l(.1,.829,0),.12,.068,.106,16180921),n.ball(...l(.214,.805,0),.103,.012,.099,16180921)}function Yr(n,e,t){n.loft(e.map(([i,s,r,o,a])=>{let l=[];for(let c=0;c<4;c++)for(let h=0;h<=4;h++){let u=(c+h/4)*Cn/2;l.push([(c===0||c===3?s-a:i+a)+a*Math.cos(u),r,(c<2?o-a:a-o)+a*Math.sin(u)])}return l}),[t])}function A6(n,e){let{edge:t}=y2(n,0),i=cp(lr);for(let s=0;s<5;s++)n.box(-5.85-.13*s,.33,0,.119,.073,2.99,Qt);for(let s of fi)n.rod([-6.42,.29,s*1.15],[-5.72,.04,s*1.15],.037,ct),n.rod([-6.42,-.13,s*.21],[-6.42,.37,s*.21],.027,ct),n.rod([-6.42,.37,s*.21],[-5.84,1.17,s*.21],.027,ct),n.box(-4.27,1.22,1.44*s,2.57,.35,.39,i),n.box(-4.19,1.43,1.44*s,2.45,.12,.41,Jl),n.rod([-5.6,1.17,1.57*s],[-5.6,1.71,1.57*s],.024,ct),n.rod([-5.6,1.71,1.57*s],[-2.45,1.71,1.63*s],.022,Qt),n.rod([-5.6,1.71,1.57*s],[-5.6,1.71,.44*s],.022,Qt),n.rod([-5.6,1.71,.44*s],[-5.6,1.18,.44*s],.023,ct);for(let s=0;s<4;s++)n.box(-6.41,-.06+s*.145,0,.089,.02,.43,ct);Yu(n,-5.62,1.3,-1.34),Yr(n,[[-2.87,3.38,1.065,1.39,.77],[-2.82,3.29,1.55,1.25,.69]],i),Yr(n,[[-2.87,3.34,1.53,1.28,.67],[-2.87,3.34,1.61,1.28,.67]],Qt),Yr(n,[[-2.91,1.94,1.46,1.48,.18],[-2.91,1.87,2.05,1.48,.16]],i),Yr(n,[[-2.92,1.89,2.02,1.49,.17],[-2.92,1.89,2.09,1.49,.17]],Qt),Yr(e,[[-2.89,1.86,2.07,1.45,.14],[-2.82,1.5,3.13,1.36,.14]],No),up(n,.51,1.97,.55),n.box(.31,2.15,.55,.093,.58,.53,Xi),n.box(1.39,2.03,.44,.56,.32,1.53,Qt),n.box(1.39,2.2,.44,.59,.068,1.56,Xi),n.box(1.29,2.39,.55,.119,.29,.43,En),n.box(1.222,2.39,.55,.022,.25,.38,6854823),n.ball(1.42,2.27,-.04,.115,.102,.115,En),n.rod([1.03,2.04,.99],[.94,2.37,.99],.019,ct),n.ball(.94,2.37,.99,.043,.043,.043,qu);for(let s of fi)n.box(-1.89,2.115,s*.89,1.49,.21,.38,Jl),n.rod([-2.82,2.08,s*1.29],[-2.77,3.14,s*1.22],.081,Qt),n.rod([-.49,3.01,.98*s],[-2.71,3.01,.98*s],.021,Qt),n.rod([.16,2.08,1.464*s],[.16,3.1,1.38*s],.022,ct);n.box(-2.935,2.1,0,.096,2.02,1.18,Qt),n.box(-2.99,2.47,0,.025,1.03,.99,No),n.box(-3.01,1.95,-.44,.04,.044,.19,Ha);for(let s of fi){for(let[r,o,a]of[[-2.76,.068,.25],[-1.32,.03,.13],[-.15,0,.16],[.16,0,.082],[1.12,-.04,.135],[1.72,-.35,.28]])n.quad([r-a/2,2.07,1.46*s],[r+a/2,2.07,1.46*s],[r+o+a/2,3.14,1.37*s],[r+o-a/2,3.14,1.37*s],lr),n.rod([r-a/2,2.08,1.46*s],[r+o-a/2,3.12,1.37*s],.022,En),n.rod([r+a/2,2.08,1.46*s],[r+o+a/2,3.12,1.37*s],.022,En);n.box(.58,1.55,1.499*s,1.06,1.07,.038,Qt),n.box(.58,1.55,1.524*s,.958,.945,.03,i),n.box(.27,1.91,1.56*s,.088,.115,.04,En),n.box(.33,1.92,1.593*s,.19,.032,.052,ct),n.rod([-.18,1.74,1.57*s],[-.18,2.27,1.57*s],.02,ct);for(let r=0;r<5;r++)n.box(-2.16,1.66+.051*r,1.49*s,.69,.022,.03,En);n.rod([1.845,2.04,.466*s],[1.495,3.14,.445*s],.055,lr),n.rod([1.78,2.33,.73*s],[1.58,2.97,1.08*s],.021,En),n.rod([1.82,2.23,1.02*s],[1.62,2.84,.45*s],.016,En),n.rod([1.7,2.07,s*1.34],[1.46,3.15,s*1.27],.108,lr),n.rod([1.32,2.93,1.38*s],[1.46,2.9,1.82*s],.018,ct),n.box(1.46,2.81,1.82*s,.057,.26,.17,ct);for(let r of[.368,.452]){let[o,a,l]=t(r,s,.16,.37);n.rod([o,a,l],[o-.145,.934,s*2.073],.013,Va),n.rod([o-.145,.934,s*2.073],[o-.2,.45,s*2.073],.105,Zr),n.ball(o-.145,.932,s*2.073,.101,.077,.101,Xi),n.ball(o-.2,.453,s*2.073,.103,.081,.103,Xi)}}Yr(n,[[-3.11,2.08,3.074,1.71,.31],[-3.11,2.08,3.195,1.71,.31]],Xi),Yr(n,[[-3.12,2.09,3.17,1.72,.32],[-3.03,1.93,3.28,1.67,.3],[-2.92,1.73,3.34,1.42,.26]],i),n.skin((s,r)=>[-5.51+s*2.52,2.79+.32*s+.11*Math.sin(Cn*r)-.034*Math.sin(3*Cn*s),3.16*(r-.5)],12,9,Jl);for(let s of fi){n.rod([-5.47,1.13,1.56*s],[-5.47,2.79,1.56*s],.03,ct),n.rod([-5.47,1.89,1.56*s],[-4.28,2.94,1.565*s],.023,ct),n.rod([-5.51,2.79,1.58*s],[-2.94,3.09,1.58*s],.057,Jl),n.box(1.27,3.357,s*1.35,.41,.15,.167,Xi),n.box(1.29,3.372,s*1.43,.28,.11,.06,s>0?T6:qu),n.rod([-2.56,3.52,s*1.45],[.81,3.52,s*1.45],.023,Qt);for(let r=0;r<=4;r++)n.rod([-2.56+r*.84,3.31,s*1.45],[-2.56+r*.84,3.52,s*1.45],.019,ct);n.rod([-.88,3.33,1.04*s],[-1.23,5.08+1.1*s,1.1*s],.017,ct,.009),n.rod([.83,3.44,.45*s],[1.49,3.44,.45*s],.036,ct,.102),n.box(.91,3.39,s*.45,.12,.19,.075,ct)}hp(n,-4.71,1.95,-1.627,.286,.062,Zu,"z"),n.rod([-4.96,1.72,-1.59],[-4.59,2.21,-1.59],.02,Va),n.rod([-.47,3.33,0],[-.86,5.17,0],.104,Zr,.047),n.rod([-1.65,3.33,0],[-.86,5.1,0],.029,ct),n.box(-.68,4.42,0,.14,.086,2.01,Qt),n.box(-.36,4.14,0,.91,.077,.56,ct),n.rod([-.06,4.16,0],[-.06,4.45,0],.352,Zr,.375,22),n.ball(-.06,4.44,0,.376,.1,.376,Zr),n.rod([-.06,4.26,0],[-.06,4.295,0],.372,Xi,.372,22),n.ball(-.86,5.22,0,.076,.12,.076,lr);for(let s of fi)n.rod([-.78,4.46,s*.98],[-.86,5.14,0],.012,ct)}function E6(){let n=document.createElement("canvas");n.width=n.height=2048;let e=n.getContext("2d");e.scale(1,2);for(let i of[!1,!0]){e.save(),i&&e.translate(1024,0),e.beginPath(),e.rect(0,0,1024,1024),e.clip();let s=e.createLinearGradient(0,0,1024,0);s.addColorStop(0,"#17335333"),s.addColorStop(.27,"#ffffff24"),s.addColorStop(.73,"#ffffff00"),s.addColorStop(1,"#72603926"),e.fillStyle=s,e.fillRect(0,0,1024,1024),e.strokeStyle="#36261161";for(let r=0;r<16;r++){let o=73*r;e.lineWidth=1.6,e.beginPath(),e.moveTo(1024,o),e.lineTo(0,i?o*.66+340:o+58),e.stroke(),e.strokeStyle="#ffffff7a",e.beginPath(),e.moveTo(1024,o+2),e.lineTo(0,i?o*.66+342:o+60),e.stroke(),e.strokeStyle="#36261161"}for(let r=0;r<4;r++)e.beginPath(),e.arc(1024,1024,46+r*47,Cn,Cn*1.5),e.stroke(),e.beginPath(),e.arc(0,i?902:1024,46+r*47,Cn*1.5,Cn*2),e.stroke();for(let r of[361,695])e.fillStyle="#253a4dac",e.fillRect(0,r,1024,4);if(!i){e.textAlign="center",e.fillStyle="#153559",e.save(),e.translate(810,421),e.scale(1,.41),e.font="bold 88px Arial",e.fillText("USA",0,0),e.font="bold 89px Arial",e.fillText("1642",0,107),e.restore(),e.beginPath(),e.moveTo(780,258),e.lineTo(887,175),e.lineTo(893,248),e.closePath(),e.fill(),e.fillStyle="#cb4236",e.beginPath(),e.moveTo(777,265),e.lineTo(962,247),e.lineTo(925,264),e.closePath(),e.fill();for(let r of[808,912])for(let o=1;o<8;o++)e.fillStyle="#5a4a3b88",e.beginPath(),e.arc(o*121,r-o*4,4,0,2*Cn),e.fill()}e.restore()}let t=new Jt(n);return t.anisotropy=4,t}function C6(n,e){let t=e===2,{edge:i,L:s}=y2(n,e),r=t?Qt:ct,o=t?7747108:Xi,a=t?Ha:ct,l=t?Qt:cp(Zr),c=t?1.62:.94,h=t?14.25:16.22,u=t?-3.1:-4.03;Yr(n,[[-2.53,3.35,.86,1.34,.44],[-2.44,3.06,1.25,1.27,.51],[-2.34,2.7,1.58,1.06,.51]],l);for(let m of fi){if(t)for(let y=0;y<6;y++)n.ball(-1.75+y*.69,1.33,m*1.204,.213,.118,.062,Ha),n.ball(-1.75+y*.69,1.33,m*1.219,.164,.088,.064,No);else for(let[y,g]of[[-2,-.68],[-.586,.67],[.76,2.41]])n.quad([y,1.21,m*1.292],[g,1.21,m*1.292],[g-.236,1.476,m*1.14],[y+.05,1.476,m*1.14],En),n.quad([y+.071,1.244,m*1.286],[g-.098,1.244,m*1.286],[g-.241,1.452,m*1.16],[y+.11,1.452,m*1.16],No);n.rod([-1.91,1.64,m*.94],[1.87,1.64,m*.94],.028,Qt);for(let y of[-1.78,-.8,.2,1.14,1.81])n.box(y,1.59,m*.94,.074,.108,.053,Qt);n.box(-3.41,1.028,m*.995,2.03,.286,.48,l),n.box(-3.43,1.188,m*.995,1.98,.076,.45,Jl);for(let y of[-3.27,-2.73])n.rod([y,1.18,m*1.14],[y,1.36,m*1.14],.094,ct,.064),n.rod([y,1.36,m*1.14],[y,1.401,m*1.14],.099,Xi);n.rod(i(.017,m,.62),i(.173,m,.62),.022,ct),n.rod([-3.25,1.34,m*1.14],[1.29,1.66,m*1.01],.012,Va)}n.rod(i(.017,-1,.62),i(.017,1,.62),.026,ct),n.box(1.92,1.602,0,.71,.08,.83,En),n.box(1.92,1.65,0,.651,.046,.774,No);let p=(m,y)=>[-2.75+1.36*m,1.49+(.14+.46*Math.sin(Cn*y))*(1-m**3),2.1*(y-.5)];n.skin(p,9,12,o);for(let m of fi)n.skin((y,g)=>[-2.74+y*1.32,1.23+g*(.4-.14*y**3),m*1.05],8,2,o);for(let m of[0,.67])Ga(n,y=>p(m,y),12,.021,Va);n.box(u,1.09,0,.5,.41,.91,Qt),up(n,u,1.345,0),hp(n,-s+.57,1.36,t?-.65:1.044,.242,.052,Zu,"z"),Yu(n,-s+.065,1.13,t?-.31:.52),t&&(n.rod([s-1.3,1.18,0],[s+1.51,1.71,0],.14,Qt,.067),n.rod([s-.52,.54,0],[s+1.51,1.71,0],.018,En));function d(m,y,g,f){let _=A=>[m-.019*(A-1.57),A,0],x=f?2.32:2.69;n.rod(_(.91),_(y+.28),f?.073:.104,r,.048),n.rod(_(y+.23),_(y+.89),.011,En),n.rod(_(y+.32),[m-.77,y+.39,0],.02,qu);for(let A of fi){let C=i(f?.19:t?.57:.51,A),P=C;for(let k of f?[.54]:[.42,.732]){let F=y*k,L=_(F),N=[L[0]-.226,F+.092,A*(1-k)*2.1];n.rod(L,N,.041,r,.025),n.rod(P,N,.013,En),P=N}n.rod(P,_(y-.18),.011,En),n.rod(C,_(y*.43),.012,ct),(!t||f)&&n.rod(i(.015,A),_(y+.1),.011,En)}let v=t?1:-1;function M(A,C){let P=x+(y-x)*C,k=g*(1-C)*(.989+.31*C),F=.2+.23*C;return[_(P)[0]-.101-k*A*Math.cos(F),P+.19*A*(1-C),v*k*(A*Math.sin(F)+.115*Math.sin(Cn*A))]}n.skin(M,18,32,t?12210734:16776691,(A,C)=>[t?2.503+.496*A*(1-C):2+.496*(1-A*(1-C)),C]);for(let A of[0,1])Ga(n,C=>M(A,C),22,.024,o);for(let A of[.222,.439,.649,.826]){Ga(n,F=>M(1-F*.535,A-.018*F),7,.017,t?14979418:14671573);let[C,P,k]=M(1,A);n.rod([C,P,k],[C-.28,P-.044,k+.064],.016,qu)}let S=M(1,0);S[1]-=.11,n.rod(_(x-.086),S,.095,t?Qt:Xi,.091),n.rod(_(x-.83),M(.38,0),.025,ct);for(let A of fi)n.rod(S,[S[0]+.48,1.12,A*.645],.018,Va);if(f)return;let E=y-(t?.61:1.26),T=t?[s+1.48,1.71,0]:[s-.32,1.46,0];n.rod(T,_(E+.15),.021,ct);function b(A,C){let P=(t?5.77:4.13)*(1-C);return[xe.lerp(T[0],_(E)[0],C)-P*A,xe.lerp(T[1],E,C)+A*1.03*(1-C),v*P*(.372*A+.132*Math.sin(A*Cn))]}n.skin(b,20,28,t?15185021:14871535,(A,C)=>[2.503+.496*(1-A)*(1-C),C]);let w=t?.015:.026;for(let A of fi)for(let C of[0,1])n.skin((P,k)=>{let F=C?b(1-w*k,P):b(P,w*k);return F[2]+=A*.018,F},25,2,o);Ga(n,A=>b(1,A),20,.024,o),n.rod(b(1,0),[-3.27,1.35,v*1.14],.019,Va)}d(c,h,t?4.31:4.9,!1),t&&d(-4.37,9.83,2.47,!0)}function _2(n,e,t,i){let s={value:E6()},r=document.createElement("canvas");r.width=512,r.height=128;let o=r.getContext("2d");o.textAlign="center",o.fillStyle="#e5bd77",o.font="bold 86px Georgia",o.fillText("FAIRVIEW",256,74,490),o.font="bold 35px Arial",o.fillText("S E A T T L E",256,119);let a={value:new Jt(r)},l=x2();function c(p,d=0){let m=p===Xn,y=n(),g=p===0||m?n():null,f;d?v2(y,g,d,Yu):m?f=f2(y,g,up,Yu):g?A6(y,g):C6(y,p);let _=y.finish(),x=m?11.3:p?10:d?7.69:7,v=p===1||d===9?-1:1,M=new ys(-x,x,x,-x,.1,55),S=new I(0,m?9.3:p?7:d?3.25:2,0),E=new ns(1024,1024),T=new wt(1024,1024,{depthTexture:E}),b=new Oe(_.geometry,new Ma({side:Ut})),w=new Ge;function A(C){M.position.copy(S).addScaledVector(new I(.26*C,.63,.84*C),26),M.lookAt(S),M.updateMatrixWorld();let P=e.getRenderTarget();e.setRenderTarget(T),e.render(b,M),e.setRenderTarget(P),w.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)}if(A(v),m){let C=v;_.setTack=P=>{if(P!==C){C=P;for(let k of[_.geometry.attributes.position,_.geometry.attributes.normal]){for(let F=f*3+2;F<k.array.length;F+=3)k.array[F]=-k.array[F];k.needsUpdate=!0}A(P)}}}else b.material.dispose();if(_.material.defines=m?{VESSEL:1,HUNTER:1}:{VESSEL:1},Object.assign(_.material.uniforms,m?h2():{sailcloth:s,nameplate:d?l:a},{skyMap:t,clock:i,boatDepth:{value:E},sunView:{value:w}}),g){let C=g.finish();C.material.uniforms=_.material.uniforms,C.material.defines={..._.material.defines,PANES:1},C.material.depthWrite=!1,C.renderOrder=1,_.add(C)}return _}let h=new Map;function u(p){return h.has(p)||h.set(p,c(0,p)),h.get(p)}return{boats:[u(2),c(1),c(2),c(Xn)],motor:u}}var Is=16382709,R6=16774617;var $l=1587032,hs=1386033,qi=11188929,zn=16759574,P6=13977906,M2=3560551,I6=new I(0,1,0),D6=`
 #ifdef VESSEL
 varying vec3 local;
 uniform float clock;
 #endif
 varying vec3 paint;
 varying vec3 n;
 varying vec3 world;
 varying vec2 st;
 void main(){
   st=uv;
   vec3 norm=normal;
   #ifdef VESSEL
   local=position;
   #endif
   world=(modelMatrix*vec4(position,1.)).xyz;
   #ifdef VESSEL
   if(uv.x== -10.){
      float angle=clock*2.51;
      mat2 sweep=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      local.xz=vec2(uv.y,0.)+sweep*(position.xz-vec2(uv.y,0.));
      norm.xz=sweep*normal.xz;
      world=(modelMatrix*vec4(local,1.)).xyz;
      st=vec2(-1.);
   }else if(uv.x< -5.5){
      world.z+=.086*uv.y*sin(uv.y*7.-clock*6.+local.y*1.6);
      world.y+=.034*uv.y*cos(uv.y*10.-clock*5.);
   }
   #ifdef HUNTER
   // Let the cloth breathe between fixed edges. Keep the tack, clew
   // and full-length luff registered with the spars on either course.
   if(uv.x>2.&&uv.x<3.){
     float t=(uv.y-.002)/.996;
     float u=(uv.x<2.5?(uv.x-2.002)/.496:(2.994-uv.x)/.491)/max(.001,1.-t);
     float billow=sin(3.14159*clamp(u,0.,1.))*sin(3.14159*t);
     world.z+=.078*billow*sin(.84*clock+.31*local.y+.42*local.x);
   }
   #endif
   #endif
   n=mat3(modelMatrix)*norm;
   paint=color;
   gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }`,L6=`
 uniform float fade;
 uniform float reflected;
 uniform float seaLevel;
 uniform float darkness;
 uniform sampler2D lettering;
 #ifdef VESSEL
 uniform sampler2D skyMap;
 uniform sampler2D sailcloth;
 uniform sampler2D nameplate;
 uniform float clock;
 uniform sampler2D boatDepth;
 uniform mat4 sunView;
 varying vec3 local;
 float shade(){
   vec3 q=(sunView*vec4(local,1.)).xyz*.5+.5;
   float visible=0.;
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      visible+=step(q.z-.00077,texture2D(boatDepth,q.xy+vec2(i,j)/1024.).x);
   }
   return visible/9.;
 }
 vec3 surroundings(vec3 r){
   vec2 p=vec2(atan(r.x,-r.z)/6.283185,.666667-clamp(r.y,-.09,.16)*2.716);
   vec3 lake=textureLod(skyMap,p,1.1).rgb;
   return mix(lake,vec3(.29,.57,.76),smoothstep(.08,.52,r.y));
 }
 #endif
 varying vec3 paint;
 varying vec3 n;
 varying vec3 world;
 varying vec2 st;
 void main(){
   float h=(world.y-seaLevel)*(1.-2.*reflected);
   #ifdef VESSEL
   // Small waves break the waterline and wrap a thin bright edge
   // around the cutwater. Use the same surface in the reflected pass.
   float chatter=sin(7.3*local.x+clock*4.7+sin(3.*local.x+clock))+.47*sin(21.*local.x-clock*3.6);
   float bowWave=smoothstep(2.6,4.6,local.x);
   h-=.018*chatter+bowWave*(.078+.032*chatter);
   #endif
   if(h<0.)discard;
   vec3 v=normalize(cameraPosition-world);
   vec3 N=normalize(n);
   if(dot(N,v)<0.)N=-N;
   N.y*=1.-2.*reflected;
   v.y*=1.-2.*reflected;
   vec3 sun=normalize(vec3(.26,.63,.84));
   float light=max(0.,dot(sun,N));
   vec3 tint=mix(vec3(.46,.53,.59),vec3(.81,.88,.95),N.y*.5+.5)+light*vec3(.4,.37,.29);
   vec3 col=paint;
   if(st.x>=0.&&st.x<1.5){
     vec4 decal=texture2D(lettering,st);
     col=mix(col,decal.rgb,decal.a);
   }
   float glint=pow(max(0.,dot(N,normalize(sun+v))),35.);
   #ifdef VESSEL
   float ao=shade();
   vec3 r=reflect(-v,N);
   float rim=pow(1.-max(0.,dot(v,N)),3.);
   #ifdef HUNTER
   if(st.x< -7.5){
     vec2 uv=vec2(st.y,-8.-st.x);
     vec4 skull=texture2D(nameplate,vec2(.558+.357*uv.x,.344-.32*uv.y));
     col=mix(col,skull.rgb,skull.a)*(.85+.14*sin(7.*uv.x-clock*6.));
   }else
   #endif
   if(st.x< -5.5){
     vec2 uv=vec2(st.y,-6.-st.x);
     float stripe=cos((uv.y*13.-.5)*3.14159);
     float edge=max(.04,fwidth(uv.y)*18.);
     col=mix(vec3(1.),vec3(.82,.1,.14),smoothstep(-edge,edge,stripe));
     if(uv.x<.4&&uv.y<7./13.){
        vec2 star=uv*vec2(14.,9.);
        star.x+=.5*mod(floor(star.y),2.);
        col=mix(vec3(.05,.13,.28),vec3(.92),1.-smoothstep(.07,.24,length(fract(star)-.5)));
     }
     col*=.86+.25*N.y+.12*sin(7.*uv.x-clock*6.);
   #ifdef HUNTER
   }else if(st.x>3.5&&st.x<5.){
     vec2 uv=st-vec2(4.,0.);
     // Leave space for the forward quarter port on the starboard side.
     if(local.z>0.&&uv.x<.409&&uv.y>.516){
       uv.x=.559+.25*local.x;
       if(uv.x>.407)uv.x=0.;
     }
     vec4 art=texture2D(nameplate,uv);
     float run=clock*.97+local.x;
     float shimmer=.5+.5*sin(4.*run+2.8*r.y+sin(7.*local.x-clock));
     vec3 ray=r;ray.y+=.011*sin(3.*local.x+clock+shimmer)+.006*sin(5.*h+4.5*local.x);
     col=mix(paint*vec3(.72,.75,.85),surroundings(ray),.083+.43*rim+.064*max(-r.y,0.));
     col+=vec3(.028,.048,.085)*smoothstep(.86,1.32,local.y);
     col+=vec3(.086,.129,.166)*exp(-28.*abs(ray.y-.092));
     col+=vec3(.044,.089,.11)*exp(-5.*abs(h-.21-.151*shimmer))*(.28+.76*shimmer);
     col=mix(col,art.rgb*(.76+.14*light+.08*ao),art.a)+.65*glint;
   }else if(st.x>=5.){
     vec4 label=texture2D(nameplate,st-vec2(5.,0.));
     if(label.a<.12)discard;
     col=label.rgb*tint;
   #else
   }else if(st.x>3.5){
     vec4 title=texture2D(nameplate,st-vec2(4.,0.));
     if(title.a<.12)discard;
     col=title.rgb*tint;
   #endif
   }else if(st.x>1.5){
     // Backlit canvas with panel seams, reef patches and draft stripes.
     vec4 print=texture2D(sailcloth,st-vec2(2.,0.));
     col=mix(col,print.rgb,print.a);
     col*=vec3(.87,.91,.95)*(.80+.18*abs(dot(N,sun))+.13*N.y+.11*ao);
     #ifdef HUNTER
     float weave=sin(local.y*83.+local.x*31.)*sin(47.*local.z+local.x*81.);
     float fullness=dot(N,sun);
     float fold=sin(local.x*18.+5.*local.y+sin(local.y*3.)+.6*sin(clock*1.96));
     col*=.769+.131*fullness*fullness+.045*ao+.006*weave+.030*fold*exp(-.67*abs(local.y-3.6));
     #endif
   }else if(abs(st.x+2.)<.2){
     vec3 reflection=surroundings(r);
     col=mix(col*vec3(.37,.52,.61),reflection,.35+rim*.43+.21*max(r.y,0.));
     col+=glint*.85+.065*smoothstep(2.08,3.12,local.y);
   }else if(abs(st.x+3.)<.2){
     col=surroundings(r)*.68+vec3(.27+glint*.74);
   }else{
     if(abs(st.x+5.)<.2)col*=.94+.06*sin(local.z*142.+9.*sin(local.x*2.)+351.*local.y);
     col=col*tint+glint*.25;
     if(abs(st.x+4.)<.2){
       col=mix(col,surroundings(r),.094+.44*rim+.15*max(0.,-r.y));
       // Broken up-light on the curved sides from the moving lake.
       float d=sin(4.*local.x-.78*clock)+.45*sin(11.*local.x+clock);
       col+=vec3(.09,.15,.17)*exp(-23.*abs(r.y-.09));
       col+=vec3(.034,.059,.076)*exp(-4.*abs(h-.45-.08*d))*(1.+.49*d);
     }
     col*=mix(.81,1.,ao);
   }
   col*=.93+.07*ao;
   col+=vec3(.073,.074,.062)*paint*(1.-light);
   #ifdef HUNTER
   col*=.82+.18*ao;
   #endif
   #else
   col=col*tint+glint*.23;
   #endif
   col*=.74+.26*smoothstep(0.,.49,h);
   #ifdef VESSEL
   col=mix(col,vec3(.87,.93,.96),(.12+.55*bowWave)*(1.-smoothstep(0.,.063,h)));
   #endif
   float mist=smoothstep(20.,1600.,length(cameraPosition-world));
   col=mix(col,vec3(.66,.75,.81),.28*mist);
   col*=1.-darkness*.89;
   #ifdef PANES
   gl_FragColor=vec4(col,fade*(.48+.46*rim));
   #else
   gl_FragColor=vec4(col,fade);
   #endif
 }`;function k6(){let n=document.createElement("canvas");n.width=1024,n.height=128;let e=n.getContext("2d");e.fillStyle="#10283c",e.textAlign="center",e.textBaseline="middle",e.font="italic 900 115px Arial, sans-serif",e.fillText("KENMORE AIR",512,68,1e3);let t=new Jt(n);return t.anisotropy=4,t}function w2(n){let e={seaLevel:{value:n},darkness:{value:0},reflected:{value:0},lettering:{value:k6()}};function t(){let i=[],s=[],r=[],o=[],a=new ot,l=new I,c=new I,h=new $e;function u(M,S,E,T=-1,b=-1){T===-1&&S>16777215&&(T=-Math.floor(S/16777216)),a.setHex(S&16777215,Xs),i.push(...M),s.push(a.r,a.g,a.b),r.push(...E),o.push(T,b)}function p(M,S,E,T,b){let w=new I(...M),A=l.fromArray(S).sub(w).cross(c.fromArray(E).sub(w)).normalize().toArray();for(let[C,P]of[M,S,E].entries())u(P,T,A,...b?.[C]||[])}function d(M,S,E,T,b,w=!1){p(M,S,E,b,w?[[0,0],[1,0],[1,1]]:null),p(M,E,T,b,w?[[0,0],[1,1],[0,1]]:null)}function m(M,S){let{position:E,normal:T}=M.attributes;for(let b of M.index.array)u(l.fromBufferAttribute(E,b).toArray(),S,c.fromBufferAttribute(T,b).toArray());M.dispose()}function y(M,S,E,T,b,w,A){m(new Zs(1,14,9).scale(T,b,w).translate(M,S,E),A)}function g(M,S,E,T,b,w,A){m(new ii(T,b,w).translate(M,S,E),A)}function f(M,S,E,T,b=E,w=7){let A=l.fromArray(S).sub(c.fromArray(M)),C=A.length();h.setFromUnitVectors(I6,A.normalize()),m(new lo(b,E,C,w).applyQuaternion(h).translate(...c.fromArray(M).lerp(l.fromArray(S),.5).toArray()),T)}function _(M,S){for(let E=1;E<M.length;E++){let T=M[E-1],b=M[E];for(let w=0;w<T.length;w++){let A=(w+1)%T.length;d(T[w],T[A],b[A],b[w],S[w%S.length])}}for(let E of[M[0],M.at(-1)])for(let T=1;T<E.length-1;T++)p(E[0],E[T],E[T+1],S[0])}function x(M,S,E,T,b){let w=[];for(let A=0;A<=E;A++)for(let C=0;C<=S;C++){let P=C/S,k=A/E,F=(N,z)=>new I(...M(Math.min(1,P+N),Math.min(1,k+z))).sub(new I(...M(Math.max(0,P-N),Math.max(0,k-z)))),L=F(.002,0).cross(F(0,.002)).normalize();w.push([M(P,k),T,L.toArray(),...b?b(P,k):[]])}for(let A=0;A<E;A++)for(let C=0;C<S;C++){let P=A*(S+1)+C,k=P+S+1;for(let F of[P,P+1,k+1,P,k+1,k])u(...w[F])}}function v(){let M=new at;for(let[E,T,b]of[["position",i,3],["normal",r,3],["color",s,3],["uv",o,2]])M.setAttribute(E,new Ke(T,b));let S=new Ne({vertexShader:D6,fragmentShader:L6,uniforms:{...e,fade:{value:1}},vertexColors:!0,side:Ut,transparent:!0,forceSinglePass:!0});return new Oe(M,S)}return{tri:p,quad:d,ball:y,box:g,rod:f,loft:_,skin:x,finish:v,get count(){return i.length/3}}}return{batch:t,shared:e}}function b2(n){let{quad:e,tri:t,ball:i,rod:s,box:r,loft:o,finish:a}=n();o([[-5.45,2.89,.09,.1],[-4.65,2.83,.19,.23],[-2.6,2.6,.44,.46],[-1.51,2.47,.66,.67],[-1.06,2.45,.73,.74],[.97,2.45,.74,.76],[1.37,2.43,.7,.71],[1.94,2.34,.6,.59],[2.24,2.38,.55,.56]].map(([m,y,g,f])=>Array.from({length:24},(_,x)=>{let v=x*Math.PI/12;return[m,y+g*Math.sign(Math.cos(v))*Math.pow(Math.abs(Math.cos(v)),.73),f*Math.sign(Math.sin(v))*Math.pow(Math.abs(Math.sin(v)),.67)]})),Array.from({length:24},(m,y)=>y<5||y>=19?zn:y>=9&&y<=14?14475999:Is));for(let[m,y,g,f]of[[2.17,2.3,.597,hs],[2.26,3.22,.628,zn],[3.2,3.27,.598,16762167],[3.27,3.29,.512,hs],[3.29,3.51,.185,qi]])s([m,2.4,0],[y,2.4,0],g,f,g,32);i(3.53,2.4,0,.27,.16,.16,qi),s([2.31,1.92,0],[2.16,1.63,-.37],.09,hs);for(let m of[-1,1]){o([[0,1,0],[5.78,1,.18],[6.93,.92,.216],[7.22,.78,.21],[7.33,.53,.184]].map(([x,v,M])=>[[1.15,0],[1.03,.1],[.53,.157],[-.66,.091],[-1.06,0],[-.16,-.07],[.98,-.092]].map(([S,E])=>[.29+S*v,3.19+M+E*v,m*x])),[zn,zn,zn,zn,14259985,zn,zn]),s([1.02,1.94,.58*m],[.74,3.23,4.32*m],.052,Is),s([.86,2.73,2.94*m],[.34,3.23,2.94*m],.026,qi),s([-.41,3.23,2.94*m],[.86,2.73,2.94*m],.019,qi),s([-.36,3.35,5.52*m],[-.3,3.36,6.91*m],.022,hs),i(.52,3.38,7.315*m,.079,.047,.06,m<0?15808814:2538375),e([-5.53,2.94,0],[-4.15,2.94,0],[-4.44,3.02,m*2.41],[-5.37,3.02,m*2.45],zn),s([-4.15,2.95,0],[-4.44,3.02,m*2.41],.064,zn,.026),s([-5.45,2.96,0],[-5.36,3.02,m*2.41],.038,zn,.024);let g=(x,v,M)=>[x,v,M*m];e(g(1.24,3.106,0),g(1.24,3.106,.601),g(1.866,2.6,.52),g(1.91,2.61,0),M2),s(g(1.24,3.106,0),g(1.93,2.61,0),.023,Is),e(g(1.9,2.61,0),g(1.855,2.6,.5),g(2.42,2.96,.32),g(2.42,3,0),hs);for(let[x,v,M]of[[-1.42,-.91,.688],[-.84,-.28,.77],[-.22,.37,.78],[.46,1.19,.77]]){let S=v>1?1.66:v;e(g(x,2.54,M),g(S,2.54,S>1.5?.677:M),g(v,3.063,M-.096),g(x,3.063,M-.096),hs),e(g(x+.035,2.67,M+.004),g(S-.034,2.67,S>1.5?.69:M+.004),g(v-.034,3.036,M-.075),g(x+.035,3.036,M-.075),M2),s(g(x,2.5,M),g(x,2.08,M-.033),.009,qi)}e(g(-4.98,2.8,.195),g(-1.12,2.38,.755),g(-1.12,2.5,.756),g(-4.98,2.85,.195),$l),e(g(-4.98,2.74,.18),g(-1.12,2.27,.74),g(-1.12,2.33,.753),g(-4.98,2.786,.18),zn),e(g(-1.12,2.398,.779),g(1.83,2.398,.71),g(1.83,2.51,.71),g(-1.12,2.51,.779),$l),e(g(.055-1.14*m,2.046,.771),g(.055+1.14*m,2.046,.771),g(.055+1.14*m,2.367,.778),g(.055-1.14*m,2.367,.778),Is,!0);let f=m*1.18;o([[-3.18,.38,.068,.21],[-2.65,.41,.183,.02],[-.34,.49,.303,-.06],[-.32,.49,.303,-.22],[1.67,.49,.307,-.11],[2.91,.54,.242,.07],[3.58,.65,.106,.45],[3.69,.65,.01,.606]].map(([x,v,M,S])=>[[x,S,f],[x,v-.22,f-M],[x,v-.14,f-M],[x,v-.1,f-M],[x,v,f-M*.78],[x,v,f+M*.78],[x,v-.1,f+M],[x,v-.14,f+M],[x,v-.22,f+M]]),[9215658,qi,$l,Is,13949661,Is,$l,qi,9215658]);for(let[x,v]of[[-1.16,-1.9],[1.16,1.58],[.79,-1.88]])s([x,1.91,.43*m],[v,.45,f],.056,qi);s([1.53,.43,f],[-1.12,1.86,.43*m],.015,hs),s([-3.05,.61,f],[-3.1,.01,f],.038,hs),r(-3.18,.145,f,.21,.3,.046,qi);for(let x=0;x<3;x++)s([.92,.67+x*.31,f-m*x*.164],[.38,.67+x*.31,f-m*x*.164],.029,qi);let _=(x,v,M=.069)=>g(x,v,M);e(_(-5.52,2.91),_(-3.54,2.91),_(-4.96,4.54),_(-5.62,4.54),zn),t(_(-5.52,2.91),_(-5.62,4.54),_(-5.79,3.76),zn),e(_(-5.66,3.32,.073),_(-4.14,3.57,.073),_(-4.29,3.74,.073),_(-5.71,3.48,.073),$l),s(_(-5.21,3.02),_(-5.38,4.52),.014,13077014)}for(let m of[1.57,-1.88])s([m,.419,-1.18],[m,.419,1.18],.062,qi);s([-3.54,2.91,0],[-4.96,4.54,0],.069,zn),s([-4.96,4.54,0],[-5.62,4.54,0],.068,zn),i(-5.55,4.64,0,.061,.071,.061,P6),s([-.85,3.31,0],[-1.03,3.68,0],.018,hs);let c=new _n,h=a();c.add(h);let u=n();for(let m=0;m<3;m++){let y=m*Math.PI*2/3,g=(f,_)=>[0,f*Math.cos(y)-_*Math.sin(y),f*Math.sin(y)+_*Math.cos(y)];u.quad(g(.1,-.047),g(1.21,-.11),g(1.21,.032),g(.1,.047),hs),u.quad(g(1.21,-.11),g(1.293,-.094),g(1.293,.016),g(1.21,.032),zn)}let p=u.finish();p.position.set(3.52,2.4,0),p.material.depthWrite=!1,p.renderOrder=2;let d=new Oe(new dl(1.29,48),new es({color:7045777,side:Ut,transparent:!0,depthWrite:!1}));return d.rotation.y=Math.PI*.5,d.position.copy(p.position),d.renderOrder=1,c.add(p,d),{group:c,body:h,prop:p,disc:d}}function S2(n){let{rod:e,finish:t}=n();for(let[i,s,r,o,a]of[[-.18,.24,.4,Is,.4],[.24,.35,.4,Is,.23],[.35,.49,.23,16736277],[.49,1.11,.23,Is],[1.11,1.26,.23,16736277],[1.26,1.32,.23,Is,.15],[1.32,1.39,.154,hs],[1.39,1.58,.11,R6],[1.58,1.62,.12,qi]])e([0,i,0],[0,s,0],r,o,a,16);return t()}function T2(n,e,t){let{box:i,quad:s,rod:r,ball:o,finish:a}=n(),l=new _n,c=2371638,h=11241827,u=15592675,p=8688791,d=1256513,m=15969558;i(0,.13,0,3.46,.44,66,c),i(0,.38,0,3.5,.19,66,h);for(let f of[-1,1]){i(f*1.74,.3,0,.09,.19,66,u);for(let _=-32;_<33;_+=2)i(f*1.77,.27,_,.085,.29,.14,c),r([f*1.49,.46,_],[f*1.49,.56,_],.038,p),r([f*1.49,.57,_-.15],[f*1.49,.57,_+.15],.038,p)}for(let f=-32;f<33;f+=.46)i(0,.477,f,3.25,.009,.032,6440759);for(let f of[-32,-7,6,31])r([1.42,-.18,f],[1.42,1.68,f],.16,c),r([1.42,1.68,f],[1.42,1.99,f],.18,u,.02),i(.93,.76,f-.37,.35,.6,.29,u),i(.93,1.11,f-.37,.38,.1,.31,d);for(let f=0;f<18;f++){let _=.5+f*.068;i(0,_,33.5+f,2.4,.15,1.02,p);for(let x of[-1,1]){let v=x*1.16;r([v,_,33+f],[v,_+1.07,33.51+f],.038,u),r([v,_+1.07,33.51+f],[v,_+.068,34+f],.038,u)}}for(let f of[-1,1])r([f*1.16,1.53,33],[f*1.16,2.76,51],.066,u);i(0,1.01,50,25,1.92,10,5261372),i(0,3.61,51.2,22,4.1,9.4,14144450);for(let f of[-1,1]){for(let _=0;_<8;_++){let x=46.95+_*1.15;i(f*11.04,3.82,x,.09,2.52,1.06,3626341),i(f*11.17,3.82,x-.54,.15,2.75,.055,d)}s([0,7.21,44],[0,7.21,57],[f*12.4,5.99,57],[f*12.4,5.99,44],d)}for(let f=-10;f<=10;f+=2)i(f,3.74,46.39,1.88,2.66,.12,3626341),i(f,3.74,46.24,.064,2.8,.1,u);i(0,5.91,50.7,24.7,.43,13.37,d),i(0,5.63,50.7,24.75,.14,13.45,m);let y=(f,_,x=0)=>[-14.1+f*.41+x*.912,_,42.2-f*.912+x*.41];for(let f of[-4.8,4.8])r(y(f,.36,.19),y(f,6.8,.19),.084,d);s(y(6.25,4.81),y(-6.25,4.81),y(-6.25,6.8),y(6.25,6.8),m,!0),r([1.39,.43,-6],[1.39,5.9,-6],.05,p);for(let f=0;f<5;f++){let _=x=>[1.35-x*.32,5.7-x*x*.036,-6-x*.28];r(_(f),_(f+1),.34-f*.043,f%2?u:15885849,.297-f*.043)}for(let f of[-28,-1,29])i(.38,.84,f,1.01,.69,1.43,13817291),i(.38,1.21,f,1.04,.09,1.48,d),o(.37,1.47,f,.32,.21,.4,6899005);l.add(a());let g=new _n;for(let f of[e.body,e.prop]){let _=f.clone();_.material=f.material.clone(),_.material.uniforms={...f.material.uniforms,fade:{value:1}},_.rotation.x=.72*(f===e.prop),g.add(_)}return g.position.set(-3.38,0,15),g.rotation.y=Math.PI/2,l.add(g),l.position.set(rs.x,t,rs.z),l}function A2(n,e,t,i){let s=new at;s.setAttribute("position",new rt(new Float32Array(n*3),3));let r=new Ys(s,new Ne({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:t,fragmentShader:i}));return r.frustumCulled=!1,r.renderOrder=3,r}function U6(n){return A2(ss.length,n,`
   uniform float pixels;
   uniform float yellow;
   void main(){
     vec4 view=modelViewMatrix*vec4(position,1.);
     view.z+=.16;
     gl_Position=projectionMatrix*view;
     float diameter=pixels*projectionMatrix[1][1]*.13/gl_Position.w;
     gl_PointSize=clamp(diameter+6.+10.*yellow,4.,36.);
   }`,`
   uniform float yellow;
   uniform float on;
   void main(){
     float r=2.*distance(gl_PointCoord,vec2(.5));
     vec3 color=mix(vec3(1.),vec3(1.,.76,.025),yellow);
     gl_FragColor=vec4(color,on*min(1.,1.-smoothstep(.19,.42,r)+.83*pow(max(0.,1.-r),2.)));
   }`)}function N6(n){return A2(1024,n,`
   uniform float pixels;
   uniform float time;
   uniform float sprayPower;
   varying float alpha;
   float rnd(float x){return fract(sin(x*37.74)*4086.13);}
   void main(){
     float i=float(gl_VertexID);
     float k=rnd(i+8.);
     float t=fract(time/(.6+.52*k)+rnd(i));
     float s=mod(i,2.)*2.-1.;
     float spread=.32+2.69*rnd(i+33.);
     vec3 p=vec3(1.08-2.1*k-t*(6.+15.*k),.08+4.*t*(1.-t)*rnd(i+123.)*1.13*sprayPower,
       s*(1.34+spread*t));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     gl_PointSize=clamp(pixels*projectionMatrix[1][1]*(.09+.33*t)/gl_Position.w,1.,24.);
     alpha=sprayPower*(1.-t)*.75;
   }`,`
   varying float alpha;
   void main(){
     float r=distance(gl_PointCoord,vec2(.5));
     gl_FragColor=vec4(.93,.98,1.,alpha*(1.-smoothstep(.05,.5,r)));
   }`)}function E2(n,e,t,i=!1){let s=rm(i?241:0),r=new ts,o=new _n;r.add(o);let a=new Ot,{batch:l,shared:c}=w2(e),h=new wt(1,1,{samples:Math.min(4,t.capabilities.maxSamples)}),u=new wt(1,1),p=b2(l);o.add(T2(l,p,e));let d={pixels:{value:1},time:{value:0},sprayPower:{value:0},yellow:{value:0},on:{value:0}},m=U6(d),y=N6(d),g=S2(l),f=ss.map(()=>g.clone()),{boats:_,motor:x}=_2(l,t,n.horizon,d.time),v=_.map(()=>new Tt);o.add(...f,..._,p.group,m,y),Object.assign(n,{trafficView:{value:h.texture},trafficMirror:{value:u.texture},boatTracks:{value:v},jetStern:{value:0},floatTrack:{value:new Tt},trail:{value:new Tt},taxi:{value:new fe}});let M=s.advance(0),S=!1,E=null,T=new Dn,b=new I,w=new pn;function A(W,V){let{clientX:B,clientY:X,pointerType:oe}=W;T.setFromCamera(new fe(B/innerWidth*2-1,1-X/innerHeight*2),V);for(let de of[Xn,0,1,2]){let j=_[de];if(!j.visible||j.material.uniforms.fade.value<.5)continue;let te=(oe==="touch"?13:4)*2*V.position.distanceTo(j.position)/(innerHeight*V.projectionMatrix.elements[5]),Q=(Me,we,ze,Ue)=>(w.min.set(Me,Math.max(0,ze),-1.9),w.max.set(we,Ue,1.9),w.applyMatrix4(j.matrixWorld).expandByScalar(te),T.ray.intersectBox(w,b));if(de===Xn&&Q(-6.16,6.16,0,3.23))return de;if(de===0&&M.boats[0].unit){let Me=M.boats[0].unit===9?6.84:5.75;if(Q(-Me,Me,0,2)||Q(-2.27,2.88,2,3.81)||Q(-1.93,1.07,3.81,6.46))return de;continue}if(Q(de===2?-6.6:-5.8,de===2?7.3:5.8,0,de===0?3.5:2)||de===0&&Q(-1.6,.6,3.5,5.3)||de===2&&Q(-6.5,-4,2,9.6))return de;if(de>0){let Me=de===Xn?19.15:de===1?16:14;for(let we=2;we<Me;we+=2){let ze=5.4*(1-(we-2)/Me);if(Q(1-ze,1+ze,we,we+2))return de}}}return-1}function C(W,V){E={i:W,start:M.seconds,rotation:V.quaternion.clone(),fov:V.getEffectiveFOV()},V.zoom=1}function P(W,V=!1){s.sail(V),M=s.advance(0),C(Xn,W),E.passage=!0,L(W,!1)}function k(W,V=2){s.patrol(V),M=s.advance(0),C(0,W),E.passage=!0,L(W,!1)}function F(){E?.i===Xn&&(E.change={at:M.seconds,from:E.detail,to:E.detail>.5?0:1})}function L(W,V){let{i:B,start:X,rotation:oe,fov:de}=E,{x:j,z:te,v:Q,visibility:Me,unit:we}=M.boats[B],ze=M.seconds-X,Ue=B===Xn,O=E.passage?we?32:41:22;if(ze>=O||Me<.25)return E=null,"done";let{change:$}=E,ee=$?xe.lerp($.from,$.to,V?1:St(0,.86,M.seconds-$.at)):Ue&&!V?St(.179,.346,ze/O)*(1-St(.707,.85,ze/O)):0;E.detail=ee;let ie=Ue?1-St(.5,.98,W.aspect):0,ne=new I(j+(we?.044:Ue?-.07:.24)*Q-2.79*Math.sign(Q)*ie*ee,e+(we?2.93:[2.48,7.82,7.12,9.44][B])-7.37*ee,te),me=we?Math.max(9.34,(we===9?17.4:15.4)/W.aspect):Ue?xe.lerp(Math.max(24.6,15.5/W.aspect),Math.max(6.6,(15.45-6.92*ie)/W.aspect),ee):Math.max([9.5,21,19][B],(B===2?19:16)/W.aspect),pe=2*Math.atan(.5*me/ne.distanceTo(W.position))*180/Math.PI,_e=V||E.passage?1:St(0,1.18,ze),Ye=V?0:St(O-2.2,O,ze),je=new I(27,2,300),U=2*Math.atan(Math.tan(23*Math.PI/360)/Math.min(1,W.aspect/1.41))*180/Math.PI;return W.lookAt(ne.lerp(je,Ye)),W.quaternion.slerp(oe,1-_e),W.fov=xe.lerp(xe.lerp(de,pe,_e),U,Ye),W.updateProjectionMatrix(),we?"patrol"+we:["trawler","sloop","ketch","tinuviel"][B]}function N(W){let{seconds:V,plane:B,boats:X,lights:oe,lastContact:de,swellAge:j}=M,te=W?0:1;d.time.value=V,c.darkness.value=1-te,d.yellow.value=te*Number(oe.yellow),d.on.value=W?1-St(.12,.32,V%4):oe.flash,m.visible=d.on.value>0;let Q=m.geometry.attributes.position;f.forEach((Ue,O)=>{let $=V*2.5+7.5*O;Ue.position.set(ss[O].x,e+.048*Math.sin($),ss[O].z),Ue.rotation.z=.049*Math.sin($-.7),Q.setXYZ(O,Ue.position.x-1.46*Ue.rotation.z,Ue.position.y+1.46,Ue.position.z)}),Q.needsUpdate=!0;let Me=x(X[0].unit);n.jetStern.value=X[0].jetStern,_[0]!==Me&&(o.remove(_[0]),_[0]=Me,o.add(Me)),X.forEach(({x:Ue,z:O,v:$,power:ee,visibility:ie},ne)=>{let me=_[ne],pe=V*(1.65+.22*ne)+ne*4;me.visible=!W&&ie>0,me.position.set(Ue,e+.044*Math.sin(pe),O);let _e=ne===Xn?(-.052-.021*Math.sin(.387*V))*Math.sign($):ne===1?.105:ne===2?-.083:0;ne===Xn&&me.setTack(Math.sign($)),me.rotation.set(_e+.014*Math.sin(pe*.77),$<0?Math.PI:0,(ne===0?.012:0)+.008*Math.sin(pe),"YZX"),me.material.uniforms.fade.value=ie,v[ne].set(Ue,O,Math.sign($),ee*te)}),p.group.visible=!W&&B.visibility>0,p.body.material.uniforms.fade.value=B.visibility;let we=St(0,.42,B.speed);p.disc.material.opacity=B.visibility*.13*we,p.prop.material.uniforms.fade.value=B.visibility*(1-.79*we),p.prop.rotation.x=we?V*92:.72;let ze=B.height===0?.03*Math.sin(V*2.74):0;p.group.position.set(B.x,e+B.height+ze,B.z),p.group.rotation.set(B.bank,B.yaw,B.angle,"YZX"),y.visible=p.group.visible&&B.foam>.01,y.position.set(B.x,e,B.z),y.rotation.y=B.yaw,d.sprayPower.value=B.foam,n.floatTrack.value.set(B.x,B.z,Math.cos(B.yaw),B.height),n.taxi.value.set(-Math.sin(B.yaw),Math.min(1,B.speed/4)),n.trail.value.set(B.foam*te,B.visibility*te,j,Math.min(500,de))}function z(W,V){N(V),a.copy(W),a.near=8,a.far=3400,a.updateProjectionMatrix();let B=Math.min(1,1920/t.domElement.width,1500/t.domElement.height),X=Math.round(t.domElement.width*B),oe=Math.round(t.domElement.height*B);h.setSize(X,oe),u.setSize(Math.ceil(X*.66),Math.ceil(oe*.66)),t.setClearColor(0,0);for(let de of[u,h]){let j=de===u;o.scale.y=j?-1:1,o.position.y=j?2*e:0,c.reflected.value=Number(j),d.pixels.value=de.height,t.setRenderTarget(de),t.render(r,a)}t.setRenderTarget(null)}function H(W,V,B){if(M=s.advance(W,S),E)return L(V,B);if(!S)return;let{plane:X,time:oe,departure:de}=M,j=de?Nr+15:Hl+3,te=de?oe<-100:oe>200;if(oe>j)return S=!1,"done";let Q=new I(X.x+Math.cos(X.yaw)*2.1,e+X.height+2.35,X.z);te&&Q.lerp(new I(rs.x,3.45,rs.z+11),.92);let Me=te?108:43+22*St(3,17,Math.abs(oe-Nr));V.fov=2*Math.atan(Me*.5/(Q.distanceTo(V.position)*Math.min(1.86,V.aspect)))*180/Math.PI;let we=new I(332,4,300),ze=te?1:B?+(oe>=3.25):St(3.25,6.55,oe),Ue=we.sub(V.position).normalize().lerp(Q.sub(V.position).normalize(),ze),O=B?0:St(j-3,j,oe),$=new I(27,2,300).sub(V.position).normalize();V.lookAt(Ue.lerp($,O).add(V.position)),V.fov=xe.lerp(2*Math.atan(.584/V.aspect)*180/Math.PI,V.fov,te||B?ze:St(4,7.18,oe));let ee=2*Math.atan(Math.tan(23*Math.PI/360)/Math.min(1,V.aspect/1.41))*180/Math.PI;return V.fov=xe.lerp(V.fov,ee,O),V.updateProjectionMatrix(),te?de?"castOff":"tieUp":oe<0?"keying":oe<3.25?"lights":"tracking"}return{render:z,advance:H,boatAt:A,watchBoat:C,sail:P,changeLens:F,patrol:k,get unit(){return E?.i===0?M.boats[0].unit:0},returnPass(W){P(W,M.boats[Xn].v>0)},get hunter(){return E?.i===Xn},get close(){return E?.detail>.5},cue(W){s.cue(W),S=!0},get cut(){return M.cut},get following(){return S||!!E},release(){S=!1,E=null}}}var C2=`uniform sampler2D trafficView;
uniform sampler2D trafficMirror;
uniform vec4 boatTracks[4]; // X, Z, direction and wave energy
uniform float jetStern;     // Distance aft to the waterjets, zero on Fairview
uniform vec2 taxi;          // forward Z and relative taxi speed
uniform vec4 floatTrack;    // X, Z, forward X and altitude
uniform vec4 trail;         // spray, visibility and contact ages

// Smooth the leading crest across a pixel at grazing angles. Separate
// the short aerated trail from the much longer, outward-running waves.
vec3 boatWake(vec2 p,vec4 boat,float footprint){
    vec2 d=boat.xy-p;
    float aft=d.x*boat.z;
    if(aft< -6.||aft>690.||boat.w==0.)return vec3(0.);
    // Deep-water Kelvin half-angle asin(1/3).
    float side=abs(d.y),front=side-.353553*(aft+3.);
    float width=1.6+max(0.,aft)*.052;
    if(front>width*2.+footprint||front< -width*4.-footprint&&aft>64.)return vec3(0.);
    float source=boat.x-boat.z*aft*.667;
    float start=smoothstep(-487.,-395.,source)*(1.-smoothstep(893.,1000.,source));
    float gain=boat.w*start*smoothstep(-5.,1.,aft)*(1.-smoothstep(460.,690.,aft));
    float phase=front+.042*width*sin(.18*p.x+.32*p.y);
    bool motor=boat.w>.9;
    float k=motor?2.38:3.62;
    float waves=cos(phase*k)+.46*cos(phase*k*1.37);
    float weight=exp(-abs(front)/width)/(1.+max(aft,0.)*.005);
    vec2 tilt=vec2(.353553*boat.z,-sign(d.y))*waves*.195*weight
              *(1.-smoothstep(.5,2.2,footprint));
    float foam=exp(-abs(front)/(.39+.56*footprint))*exp(-max(0.,aft)*.053);
    foam+=smoothstep(2.,6.,aft)*exp(-side/(1.31+.032*aft)-.069*aft);
    foam*=gain*(motor?.86:.56);
    if(aft<28.&&side<7.){
       // Start the bow wave at the waterline, inboard of the stem.
       float entry=aft+(motor?(jetStern>0.?jetStern-.72:5.1):5.32);
       float crest=1.81*(1.-exp(-.45*max(0.,entry)))+.128*max(0.,entry-3.);
       float width=.16+.048*max(0.,entry)+.23*footprint;
       float bow=exp(-abs(side-crest)/width)*smoothstep(-.25,1.,entry)*exp(-max(0.,entry-2.5)*.167);
       float prop=motor?smoothstep(5.3,6.9,aft)*exp(-side*side*.46)*(1.-smoothstep(7.,28.,aft)):0.;
       if(motor&&jetStern>0.){
          // Two turbulent streams broaden and merge behind the rescue platform.
          float run=max(0.,aft-jetStern);
          float swirl=.13*sin(3.*p.x+timer*5.+2.*p.y)+.085*sin(6.*p.y-timer*6.);
          float jet=(side-.955+swirl)/(.34+.056*run+.25*footprint);
          prop=smoothstep(jetStern-.4,jetStern+.3,aft)*(1.-smoothstep(8.,28.,aft))
              *(.24*exp(-side*.9)+1.31*exp(-jet*jet));
       }
       foam+=start*boat.w*(bow+.69*prop);
    }
    return vec3(tilt*gain,foam);
}

// The splash spreads across the lake even after the floats leave it.
vec2 airplaneSwell(vec2 p,float age){
    if(age<=0.||age>177.)return vec2(0.);
    vec2 v=p-vec2(clamp(p.x,-6.,137.),315.);
    float r=length(v),q=r-2.6*age;
    float width=4.8+.052*r;
    if(abs(q)>width*2.)return vec2(0.);
    float gain=(1.-smoothstep(width*.3,width*2.,abs(q)))*smoothstep(0.,3.,age)
               *(1.-smoothstep(136.,177.,age))/(1.+.009*r);
    return .139*gain*v/max(1.,r)*(cos(q*1.6)+.39*sin(q*2.5));
}
float floats(vec2 p,float footprint){
    if(trail.y<.01)return 0.;
    vec2 d=floatTrack.xy-p;
    vec2 heading=vec2(floatTrack.z,taxi.x);
    float aft=dot(d,heading);
    float side=abs(dot(d,vec2(-heading.y,heading.x)));
    if(aft< -6.||aft>187.||side>38.)return 0.;
    float run=aft+2.;
    float airFade=1.-smoothstep(0.,1.2,floatTrack.w);
    // The run begins at touchdown and ends at rotation. Leave the
    // churned water behind for several seconds as the aircraft climbs.
    float age=trail.z;
    float speed=trail.x;
    if(floatTrack.z<0.&&age>0.){
        run=aft+2.-(42.-floatTrack.x);
        speed=exp(-.4*age);
    }
    if(floatTrack.z>0.)speed*=smoothstep(29.,36.,p.x);
    // Paired white plumes over a broader trail of entrained air.
    if(run< -2.)return 0.;
    float line=abs(side-1.17-.128*run);
    float jet=exp(-line/(.41+.033*max(0.,run)+.28*footprint));
    float foam=(.17*taxi.y*airFade+.91*speed)*jet*exp(-.015*run);
    foam+=speed*.63*exp(-side/(1.9+.048*run)-.022*run)*smoothstep(2.,9.,run);
    float shadow=exp(-.168*side*side-.045*aft*aft)*airFade;
    return trail.y*(foam*smoothstep(-1.,2.,run)-.23*shadow);
}
vec3 movingWater(vec3 base,vec2 p,vec2 uv,vec2 slope,float foam,float depth){
    // Mirror in the actual water plane, then break up the reflection
    // with short wind ripples. Keep the beam of reflected light narrow.
    vec2 pixel=1./vec2(textureSize(trafficMirror,0));
    vec2 wave=texture2D(ripples,p*vec2(.117,.318)+timer*vec2(.013,-.052),-.8).rg-.5;
    // Long broken horizontal strips, anchored in lake coordinates.
    // The fine component must survive the very low grazing angle where
    // mip filtering alone would leave an almost perfect mirror.
    vec2 along=vec2(atan(p.x,p.y),log(1.+depth));
    vec2 phase=along*vec2(134.,293.)+timer*vec2(.41,-1.77);
    float stripe=skyGrain(phase)-.5;
    float chop=skyGrain(phase*vec2(2.42,4.75)+timer*.7)-.5;
    vec2 offset=(wave+2.*slope)*pixel*vec2(3.7,12.);
    offset+=pixel*vec2(4.3*chop,23.*stripe+12.*chop);
    vec4 image=texture2D(trafficMirror,clamp(uv+offset,pixel*.5,1.-pixel*.5));
    float strength=clamp(.33+.17*wave.y+.41*stripe+.36*chop,.035,.61);
    base=base*(1.-image.a*strength)+image.rgb*strength;
    if(abs(foam)>.001){
       float broken=.69+.48*wave.x+.29*wave.y+.47*chop;
       base=mix(base,foam>0.?vec3(.87,.93,.94):vec3(.06,.12,.15),sat(abs(foam)*broken));
    }
    return base;
}
`;var cr=`uniform sampler2D horizon;
uniform sampler2D needleDetail;
uniform float elevatorHeight;
#ifdef NEW_YEAR
uniform bool nye;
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
uniform sampler2D kenmoreDetail;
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
    // Keep the central machinery and trusses at 8x resolution, with the
    // surrounding neighborhood at 2x horizontally. Both day/night pairs
    // include the shore seen through the structures and the first ripples.
    float column=fract(st.x)*16384.;
    float level=640.-st.y*960.;
    if(column>5392.&&column<9440.&&level<320.&&level> -64.)
        base=westBank(base,vec2(column,level),dx,dy);
    #ifdef WEST_WATER
    vec2 terminal=vec2(column-5196.,84.-level);
    vec2 terminalEdge=min(terminal,vec2(256.,128.)-terminal);
    if(min(terminalEdge.x,terminalEdge.y)>0.){
        if(level<0.)terminal+=westRipple(vec2(column,level));
        vec2 uv=terminal/256.+vec2(0.,.5*isNight);
        vec2 zoom=vec2(64.,3.75);
        vec3 close=textureGrad(kenmoreDetail,uv,zoom*dx,zoom*dy).rgb;
        base=mix(base,close,smoothstep(0.,20.,terminalEdge.x)*smoothstep(0.,12.,terminalEdge.y));
    }
    #endif
    vec2 bridge=vec2(column-9688.,st.y*960.-480.);
    if(abs(bridge.x)<448.&&bridge.y>0.&&bridge.y<240.){
        base=bankDetail(auroraDetail,base,bridge,dx,dy,192.,448.,240.);
    }
    vec2 park=vec2(column-11200.,st.y*960.-448.);
    if(abs(park.x)<544.&&park.y>0.&&park.y<224.){
        base=bankDetail(parkDetail,base,park,dx,dy,160.,544.,224.);
    }
    #ifdef NEW_YEAR
    if(nye){
        // Grade the city and Westlake together, before adding the steelwork.
        // The high-resolution shoreline tile includes part of the sky.
        float altitude=2501.22*d.y/max(.01,length(d.xz));
        vec3 haze=mix(vec3(.12,.123,.19),vec3(.012,.022,.056),smoothstep(38.,355.,altitude));
        base*=mix(vec3(1.),vec3(.69,.79,.99),smoothstep(18.,81.,altitude));
        // Retain illuminated buildings on the higher hillsides.
        float lit=smoothstep(.36,.75,max(base.r,base.g));
        base=mix(base,haze,(1.-lit)*smoothstep(72.,230.,altitude));
    }
    #endif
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
    if(nye){
        // Coloured floods on the legs and gallery. Preserve the red beacon.
        float h=slope*range;
        float wash=.5+.5*sin(seconds*1.24+h*.041);
        vec3 lamps=mix(vec3(.43,.62,1.14),vec3(.84,.39,1.1),wash);
        steel*=mix(lamps,vec3(1.),smoothstep(209.,217.,h));
    }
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
`;var R2=`uniform sampler2D rooms;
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
`;var P2=[[[-2.84,1.34,-2.06],[-5.81,0,-4.4],[0,3.3,0]],[[-6.65,1.38,-5.94],[-7.98,0,-8.96],[-5.45,2.52,-4.18]],[[-6.58,1.43,-2.64],[-8.35,0,-4.18],[-5.8,2.6,-1.4]],[[-6.58,4.13,-6.19],[-8.36,2.76,-8.53],[-4.82,5.1,-4.38]],[[-4.66,1.46,-7.62],[-5.56,0,-9.02],[-3.47,2.49,-6.83]],[[-3.58,4.18,-7.54],[-4.74,2.76,-9.03],[-2.57,5.1,-6.62]],[[-1.76,4.12,-6.72],[-2.58,2.76,-9.01],[0,5.1,-4.31]],[[-1.85,1.32,-7.73],[-3.42,0,-9.03],[-.33,2.55,-6.42]],[[-.89,1.37,-5.5],[-1.58,0,-6.54],[1.1,2.7,-4.37]],[[-5.12,1.44,-5.54],[-5.48,0,-7.1],[-1.53,2.61,-3.68]],[[1.53,1.48,-6.93],[.05,-.42,-12.3],[3.23,3.65,.32]],[[-8.93,1.58,-2.89],[-16,-.51,-12.25],[-8.07,5.1,5.2]]];var I2=`varying vec2 st;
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
`;var D2=`varying vec2 st;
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
`;function L2(n){n.depthTexture=new ns(n.width,n.height,zi);let e=new wt(1,1,{depthBuffer:!1}),t=new wt(1,1,{depthBuffer:!1}),i={colorMap:{value:n.texture},depthMap:{value:n.depthTexture},fieldMap:{value:e.texture},lens:{value:new Tt},texel:{value:new fe}},s=`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,r=new Rt(2,2),o=c=>{let h=new Oe(r,new Ne({vertexShader:s,fragmentShader:c,uniforms:i,depthTest:!1,depthWrite:!1}));return h.frustumCulled=!1,h},a=o(I2),l=o(D2);return{texture:t.texture,render(c,h){let{width:u,height:p}=n;e.setSize(Math.ceil(u/2),Math.ceil(p/2)),t.setSize(u,p);let d=h.projectionMatrix.elements;i.lens.value.set(2/d[0],2/d[5],1/h.near,1/h.far),i.texel.value.set(1/u,1/p),c.setRenderTarget(e),c.render(a,h),c.setRenderTarget(t),c.render(l,h),c.setRenderTarget(null)}}}function k2(){let n=[],t=new Ot;t.rotation.y=-Math.PI/2;let i=new qs,s=new Ge;function r(a,l){a.computeBoundingBox();let c=a.boundingBox,{min:h,max:u}=c,p=u.z-h.z,d=u.y-h.y,m=Math.min(768,1280/Math.max(p,d)),y=new wt(Math.round(p*m),Math.round(d*m),{generateMipmaps:!0,minFilter:Mn}),g=new Tt(h.z,h.y,1/p,1/d),f={value:null};return n.push({box:c,target:y,texture:f,eye:new I,night:null}),new Ne({vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,side:l.side,transparent:!0,depthWrite:!1,defines:{DOCK_GLASS:1,PIER_RANGE:10 .toFixed(1)},uniforms:{...l.uniforms,pierView:f,pierUV:{value:g}}})}function o(a,l,c,h,u){let p=u.position;i.setFromProjectionMatrix(s.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let d of n){let{box:m,target:y,texture:g,eye:f}=d,{min:_,max:x}=m,v=p.x-x.x;v<=.001||m.distanceToPoint(p)>=10||!i.intersectsBox(m)||f.equals(p)&&d.night===h.isNight.value||(t.position.set(x.x-v,p.y,p.z),t.updateMatrixWorld(),t.projectionMatrix.makePerspective(_.z-p.z,x.z-p.z,x.y-p.y,_.y-p.y,v,u.far),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),g.value=null,c.visible=!0,h.secondary.value=1,a.setRenderTarget(y),a.render(l,t),a.setRenderTarget(null),h.secondary.value=0,c.visible=!1,g.value=y.texture,f.copy(p),d.night=h.isNight.value)}}return{register:r,render:o}}function U2(n){let e=[],t=53209,i=16712,s=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(a,l,c){let h=a==="Shore | Fairview bank and pavement";if(!h&&!/^Eastlake \| (Trees and parking|Hillside block|Back gardens)/.test(a)||![22,44,45,46,57].includes(l))return;let u=c.index.array,p=[],d=h?72:60,m=h?36:32;for(let y=0;y<u.length;){let g=u[y+1],f=!h&&u[y]===g+13&&u[y+2]===g+2&&u[y+59]===g+14,_=c.attributes.position.getX(g),x=!1;if(!f&&_<-39&&_>-138&&u[y]>=g+12&&u[y]<=g+16&&y+d<=u.length){let w=u.subarray(y,y+d);x=Math.min(...w)===g&&Math.max(...w)===g+m-1&&new Set(w).size===m}if(!f&&!x){p.push(u[y++],u[y++],u[y++]);continue}let v=t;f||(t=i);let M=new pn,S=new I;for(let w=0;w<m;w++)M.expandByPoint(S.fromBufferAttribute(c.attributes.position,g+w));let E=M.getCenter(new I),T=M.getSize(S).multiplyScalar(.54),b=s();for(let w=0;w<6;w++){let A=w*2.4+s()*.8,C=w?.51+s()*.24:0,P=new I(Math.cos(A)*C,w?s()*1.1-.64:.41,Math.sin(A)*C).multiply(T),k=T.clone().multiplyScalar(w?.43+.31*s():.79);k.y*=1.1;let F=new Ge().compose(P.add(E),new $e().setFromEuler(new kt(s()*.8,A,s()*.45)),k),L=new ot().setRGB(.105+b*.16,.208+b*.15,.108+b*.036).multiplyScalar(.82+s()*.37);e.push([F,L])}f||(i=t,t=v),y+=d}p.length!==u.length&&c.setIndex(p)}function o(){if(!e.length)return null;let a=new Ne({uniforms:{isNight:n.isNight,sun:n.sun},vertexShader:`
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
        }`}),l=new ao(new uo(1,0),a,e.length);return e.forEach(([c,h],u)=>{l.setMatrixAt(u,c),l.setColorAt(u,h)}),l.userData.group=19,l.name="Eastlake | Canopy",e.length=0,l}return{gather:r,finish:o}}var N2=[[94,-845,-1601,-805,-1602,-806,-1611,-708,-1614,-707,-1601,-696,-1599,-695,-1559,-709,-1558,-709,-1542,-844,-1542],[93,-4807,-2487,-4793,-2538,-4784,-2535,-4777,-2561,-4787,-2563,-4770,-2625,-4671,-2606,-4673,-2598,-4649,-2592,-4655,-2568,-4638,-2563,-4636,-2570,-4569,-2553,-4571,-2545,-4538,-2536,-4580,-2394,-4592,-2398,-4599,-2375,-4644,-2386,-4640,-2405,-4648,-2407,-4652,-2390,-4703,-2402,-4696,-2427,-4751,-2441,-4747,-2458,-4798,-2465,-4796,-2470,-4804,-2471,-4800,-2485],[84,-5058,-2741,-5056,-2767,-5068,-2766,-5064,-2832,-4851,-2830,-4851,-2821,-4814,-2820,-4816,-2757,-4832,-2757,-4827,-2677,-4840,-2677,-4841,-2650,-4890,-2652,-4889,-2672,-4898,-2673,-4898,-2652,-4944,-2654,-4944,-2673,-4952,-2673,-4952,-2655,-4999,-2656,-4999,-2676,-5009,-2677,-5009,-2658,-5055,-2660,-5055,-2685,-5071,-2686,-5066,-2741],[93,-4782,-2724,-4781,-2751,-4793,-2751,-4789,-2816,-4686,-2819,-4686,-2811,-4663,-2806,-4576,-2809,-4577,-2800,-4541,-2799,-4543,-2731,-4555,-2732,-4557,-2704,-4548,-2704,-4550,-2651,-4565,-2652,-4566,-2627,-4611,-2628,-4611,-2648,-4621,-2648,-4621,-2629,-4666,-2631,-4666,-2652,-4676,-2652,-4676,-2638,-4723,-2640,-4722,-2659,-4733,-2660,-4734,-2641,-4781,-2642,-4780,-2669,-4794,-2669,-4792,-2724],[98,-4966,-2943,-4970,-3053,-4866,-3049,-4865,-3036,-4847,-3036,-4848,-3005,-4865,-3005,-4867,-2952,-4904,-2952,-4904,-2943],[72,-4747,-3064,-4747,-3047,-4720,-3047,-4720,-3012,-4744,-3013,-4745,-2943,-4790,-2944,-4789,-2960,-4823,-2960,-4822,-3048,-4801,-3048,-4801,-3064],[70,-4659,-2974,-4661,-3027,-4570,-3032,-4568,-2993,-4551,-2993,-4550,-2951,-4570,-2950,-4568,-2898,-4657,-2898,-4668,-2974],[97,-4774,-3138,-4567,-3137,-4572,-3072,-4762,-3071,-4762,-3089,-4774,-3089],[121,-4021,-2690,-3938,-2689,-3942,-2466,-3958,-2452,-4024,-2493],[76,-2498,-2494,-2498,-2514,-2513,-2514,-2510,-2685,-2409,-2680,-2409,-2598,-2419,-2598,-2424,-2557,-2425,-2452,-2475,-2452,-2475,-2494],[94,-2256,-2549,-2161,-2546,-2163,-2447,-2256,-2450],[97,-2255,-2590,-2254,-2689,-2161,-2686,-2162,-2588],[97,-1843,-2695,-1843,-2689,-1795,-2695,-1781,-2689,-1783,-2581,-1877,-2580,-1879,-2690],[102,-1781,-2552,-1780,-2448,-1878,-2447,-1878,-2555],[68,-1573,-2691,-1569,-2521,-1608,-2522,-1608,-2510,-1649,-2510,-1654,-2691],[99,-4254,-3111,-4196,-3109,-4197,-3089,-4172,-3088,-4177,-2955,-4190,-2956,-4192,-2910,-4251,-2909,-4252,-2954,-4282,-2955,-4277,-3089,-4255,-3088],[91,-4034,-3059,-4019,-3059,-4016,-3066,-3901,-3064,-3901,-3057,-3888,-3057,-3890,-2947,-3940,-2941,-3940,-2947,-3977,-2943,-3977,-2949,-3985,-2949,-3985,-2941,-4021,-2942,-4021,-2950,-4036,-2950],[100,-4015,-3224,-3895,-3222,-3896,-3213,-3884,-3212,-3885,-3123,-3900,-3123,-3901,-3103,-4015,-3104,-4014,-3126,-4031,-3127,-4028,-3216,-4015,-3216],[99,-3859,-3214,-3847,-3213,-3847,-3221,-3727,-3220,-3727,-3210,-3715,-3210,-3717,-3120,-3732,-3121,-3732,-3100,-3846,-3102,-3846,-3123,-3862,-3124],[96,-3813,-2937,-3849,-2938,-3849,-2948,-3861,-2948,-3861,-3049,-3847,-3049,-3847,-3065,-3729,-3064,-3729,-3054,-3718,-3053,-3720,-2944,-3733,-2944,-3733,-2938,-3777,-2945,-3777,-2938,-3808,-2938,-3812,-2946],[97,-3561,-3057,-3498,-3057,-3497,-2935,-3562,-2934,-3562,-2989,-3570,-2989,-3570,-3003,-3561,-3003],[102,-3383,-3051,-3320,-3052,-3314,-2957,-3322,-2939,-3380,-2937,-3381,-2989,-3392,-2988,-3392,-3006,-3382,-3007],[103,-3472,-3057,-3409,-3055,-3410,-2939,-3471,-2935,-3477,-3001,-3471,-3001],[100,-3291,-3048,-3229,-3049,-3224,-2956,-3229,-2940,-3291,-2935,-3291,-2989,-3302,-2989,-3302,-3002,-3291,-3002],[196,-1554,-4147,-1515,-4147,-1515,-4162,-1249,-4161,-1249,-4145,-1212,-4145,-1211,-3862,-1250,-3863,-1251,-3844,-1341,-3844,-1341,-3819,-1425,-3819,-1425,-3843,-1515,-3844,-1515,-3865,-1554,-3865],[57,-1971,-4090,-1970,-3862,-2045,-3861,-2046,-4017,-2031,-4017,-2031,-4090],[160,-1517,-3608,-1027,-3611,-1023,-3363,-1059,-3326,-1059,-3304,-1519,-3304,-1567,-3346,-1566,-3549,-1517,-3550],[55,-2843,-1339,-2622,-1338,-2623,-1243,-2640,-1243,-2640,-1151,-2861,-1152,-2861,-1246,-2846,-1246],[101,-3308,-1679,-3396,-1681,-3399,-1836,-3304,-1813,-3301,-1728],[91,-1369,-1305,-1343,-1305,-1343,-1320,-1288,-1320,-1288,-1336,-1229,-1336,-1230,-1192,-1363,-1189,-1363,-1201,-1370,-1201],[49,-1112,-1424,-1110,-1552,-1103,-1552,-1103,-1563,-1027,-1561,-1020,-1542,-1021,-1493,-1027,-1493,-1027,-1367,-994,-1367,-992,-1307,-985,-1307,-984,-1282,-994,-1281,-993,-1214,-1074,-1212,-1083,-1268,-1073,-1268,-1074,-1316,-1087,-1316,-1088,-1364,-1104,-1363,-1102,-1424],[71,-975,-2105,-968,-2105,-969,-2150,-854,-2150,-854,-2106,-845,-2106,-844,-2082,-854,-2082,-854,-2010,-957,-2010,-957,-2018,-968,-2018],[74,-2247,-2138,-2174,-2140,-2171,-2032,-2244,-2030],[23,-3031,-1268,-3066,-1267,-3064,-1220,-3167,-1219,-3169,-1342,-3031,-1343],[103,1896,-1669,1776,-1669,1777,-1751,1826,-1751,1826,-1743,1839,-1751,1839,-1743,1849,-1743,1849,-1750,1897,-1750,1902,-1686],[117,1761,-1589,1898,-1588,1898,-1479,1759,-1480],[98,2193,-2198,2248,-2198,2248,-2173,2265,-2173,2265,-2160,2271,-2160,2271,-2017,2168,-2016,2168,-2160,2192,-2160],[184,-473,-3575,-228,-3576,-227,-3327,-478,-3325],[90,1375,-3567,1471,-3568,1471,-3558,1606,-3567,1607,-3519,1594,-3518,1594,-3503,1609,-3503,1610,-3423,1583,-3423,1583,-3410,1592,-3411,1593,-3356,1499,-3358,1499,-3365,1387,-3356,1386,-3410,1396,-3410,1396,-3423,1373,-3423],[89,1365,-3997,1455,-3997,1455,-3985,1468,-3985,1468,-3997,1524,-3998,1526,-3871,1366,-3879],[93,1529,-4043,1366,-4042,1365,-4121,1521,-4121],[96,1725,-3994,1725,-3879,1661,-3879,1661,-3885,1654,-3879,1551,-3880,1551,-3994,1652,-3994,1652,-3982,1660,-3982,1660,-3994],[94,1748,-3997,1821,-3996,1823,-3982,1823,-3996,1897,-3996,1896,-3900,1837,-3894,1837,-3900,1769,-3895,1769,-3901,1748,-3901],[100,1722,-4040,1550,-4040,1550,-4121,1722,-4121,1730,-4088,1722,-4088],[101,1750,-4121,1811,-4120,1809,-4038,1751,-4038],[108,1895,-4032,1829,-4038,1829,-4119,1892,-4119],[111,2298,-2562,2292,-2571,2292,-2675,2321,-2675,2321,-2691,2421,-2691,2421,-2675,2459,-2675,2451,-2478,2420,-2478,2420,-2461,2319,-2461,2319,-2478,2289,-2478,2289,-2562],[75,2290,-3042,2392,-3043,2392,-3030,2395,-3042,2450,-3043,2450,-2933,2300,-2931,2300,-2947,2291,-2947],[94,2470,-3042,2628,-3038,2627,-2928,2468,-2934],[76,2287,-3197,2341,-3197,2341,-3187,2347,-3187,2347,-3197,2439,-3201,2447,-3195,2447,-3088,2288,-3085],[68,2483,-3201,2635,-3196,2635,-3083,2476,-3087,2476,-3188,2483,-3188],[71,2943,-2675,2943,-2590,2862,-2590,2862,-2675],[133,5015,-3516,5015,-3615,4982,-3615,4981,-4088,5582,-3937,5539,-3766,5456,-3766,5452,-3055,4982,-3054,4981,-3516],[89,461,-1588,563,-1589,565,-1404,462,-1403],[76,2525,-2074,2525,-2107,2508,-2107,2508,-2121,2524,-2121,2523,-2174,2506,-2175,2506,-2189,2523,-2189,2522,-2223,2501,-2223,2501,-2263,2626,-2264,2622,-2033,2499,-2034,2499,-2074],[108,2815,-1718,2757,-1719,2756,-1770,2763,-1770,2763,-1854,2771,-1854,2771,-1880,2747,-1880,2748,-1952,2764,-1954,2765,-2131,2849,-2130,2849,-2146,3191,-2144,3116,-2059,3153,-2026,2928,-1758,2916,-1756,2916,-1730,2908,-1731,2909,-1719,2848,-1718,2848,-1733,2816,-1733],[96,2557,-4150,2600,-4150,2600,-4103,2623,-4103,2623,-4037,2603,-4037,2603,-3989,2527,-3991,2528,-4135,2557,-4135],[95,-2393,-2315,-2243,-2312,-2244,-2218,-2395,-2220],[35,-2416,-1388,-2313,-1386,-2319,-1212,-2422,-1216],[93,-2855,-3619,-2851,-3448,-2884,-3447,-2884,-3432,-2965,-3431,-2965,-3453,-3033,-3453,-3035,-3617],[78,-2851,-3305,-2853,-3471,-2670,-3474,-2668,-3307],[75,-1735,-3561,-1602,-3561,-1601,-3447,-1734,-3451],[61,-2153,-2181,-2097,-2181,-2097,-2196,-2058,-2196,-2056,-2039,-2151,-2039],[81,-3475,-2645,-3469,-2681,-3379,-2681,-3379,-2661,-3372,-2661,-3372,-2577,-3413,-2576,-3413,-2545,-3473,-2545],[49,-1328,-1731,-1254,-1731,-1251,-1547,-1240,-1547,-1239,-1514,-1250,-1514,-1250,-1472,-1368,-1471,-1371,-1663,-1327,-1664],[103,-1694,-3079,-1694,-3047,-1682,-3047,-1682,-3032,-1635,-3031,-1635,-3045,-1624,-3045,-1624,-3078,-1585,-3078,-1585,-3063,-1566,-3063,-1566,-3026,-1584,-3026,-1583,-2946,-1734,-2945,-1734,-3026,-1748,-3026,-1748,-3074],[59,-3031,-2210,-3019,-2210,-3020,-2229,-2938,-2230,-2936,-2077,-3021,-2076,-3022,-2136,-3033,-2135],[98,-2393,-4015,-2397,-3846,-3031,-3848,-3031,-4015],[72,-470,-3238,-290,-3232,-290,-3184,-279,-3184,-278,-3146,-284,-3146,-284,-3121,-290,-3121,-290,-3090,-468,-3080],[65,-2414,-2171,-2325,-2173,-2324,-2119,-2301,-2119,-2300,-2076,-2318,-2075,-2318,-2036,-2372,-2034,-2371,-2091,-2415,-2090],[104,2943,-2542,2943,-2694,3129,-2695,3129,-2755,3172,-2755,3172,-2700,3236,-2700,3236,-2543],[96,-992,-3850,-992,-4151,-678,-4150,-678,-3850],[53,-832,-3300,-836,-3619,-653,-3621,-648,-3303],[64,-683,-3200,-678,-3123,-806,-3119,-808,-3202],[89,-785,-3102,-714,-3102,-713,-2962,-728,-2962,-728,-2954,-817,-2953,-818,-3018,-784,-3018],[106,-680,-2682,-676,-2568,-668,-2569,-666,-2396,-815,-2394,-819,-2680],[97,459,-2296,526,-2296,526,-2218,459,-2218],[62,4442,-2578,4529,-2446,4018,-2112,3932,-2244],[90,550,-2297,616,-2296,615,-2218,549,-2219],[106,2778,-2195,2788,-2195,2786,-2366,2777,-2366,2777,-2385,3211,-2390,3211,-2380,3316,-2381,3316,-2372,3335,-2372,3335,-2344,3366,-2344,3366,-2303,3318,-2297,3319,-2240,3287,-2239,3288,-2225,3267,-2224,3267,-2170,3101,-2175,3100,-2272,2986,-2270,2987,-2171,2778,-2168],[45,-3209,-2254,-3180,-2255,-3180,-2276,-3138,-2276,-3136,-2138,-3164,-2138,-3164,-2123,-3190,-2123,-3190,-2137,-3207,-2137],[66,-3343,-2353,-3250,-2354,-3248,-2176,-3340,-2175],[59,-4934,-2210,-4840,-2166,-4886,-2070,-4980,-2114],[50,-2847,-2220,-2810,-2220,-2809,-2198,-2801,-2198,-2800,-2043,-2889,-2041,-2891,-2192,-2847,-2193],[96,-2503,-2255,-2428,-2257,-2427,-2140,-2449,-2139,-2448,-2032,-2535,-2032,-2536,-2147,-2502,-2148],[62,-1542,-2228,-1542,-2309,-1413,-2310,-1412,-2230,-1441,-2229,-1441,-2220,-1461,-2220,-1461,-2229,-1499,-2229,-1498,-2221,-1516,-2220,-1516,-2230],[50,-4307,-2233,-4277,-2295,-4186,-2251,-4221,-2178,-4233,-2184,-4245,-2160,-4300,-2186,-4283,-2222],[82,-2013,-2229,-1930,-2231,-1928,-2092,-2011,-2091],[72,-1590,-2047,-1722,-2046,-1725,-2253,-1744,-2253,-1744,-2318,-1572,-2320,-1571,-2240,-1593,-2239],[53,-811,-2313,-663,-2313,-663,-2215,-701,-2215,-701,-2068,-691,-2068,-691,-2014,-811,-2014],[73,-686,-1725,-685,-1642,-784,-1641,-785,-1723],[88,-827,-1402,-813,-1402,-811,-1485,-643,-1488,-643,-1447,-655,-1447,-658,-1168,-813,-1169,-812,-1302,-837,-1303],[43,-203,-1275,-174,-1275,-174,-1264,-112,-1264,-113,-1190,-168,-1190,-168,-1181,-197,-1181,-197,-1189,-207,-1190],[51,564,-2169,607,-2169,607,-2155,622,-2155,622,-2041,603,-2041,603,-2031,547,-2041,547,-2157,564,-2157],[60,526,-2031,450,-2039,450,-2159,477,-2159,477,-2171,506,-2171,506,-2159,526,-2159],[58,645,-2675,782,-2677,785,-2501,648,-2499],[103,2283,-4015,2282,-4114,2351,-4114,2352,-4099,2378,-4099,2377,-4116,2416,-4117,2423,-3922,2266,-3920,2265,-4014],[83,1948,-3565,1984,-3565,1984,-3546,2009,-3546,2009,-3515,2022,-3516,2022,-3487,2011,-3487,2011,-3439,2022,-3439,2022,-3344,1978,-3344,1979,-3329,1922,-3328,1927,-3549,1948,-3549],[83,1927,-2494,1934,-2494,1933,-2587,1966,-2588,1960,-2665,1964,-2671,2040,-2672,2039,-2588,2071,-2588,2071,-2492,2081,-2493,2081,-2458,2004,-2457,2004,-2442,1933,-2444],[25,884,-4098,929,-4098,929,-4106,941,-4107,946,-4096,946,-4121,971,-4121,972,-4098,991,-4098,992,-4034,975,-4034,975,-4011,940,-4011,940,-4034,886,-4034,885,-4052,866,-4051,865,-4078,884,-4078],[58,-5,-2470,103,-2470,103,-2388,-5,-2388],[103,-93,-3078,-74,-3078,-74,-3112,-19,-3113,-19,-3078,5,-3079,7,-2946,-1,-2945,-1,-2932,-35,-2931,-35,-2943,-90,-2942],[27,2505,-4030,2447,-4030,2446,-4131,2465,-4131,2465,-4145,2513,-4145,2513,-4117,2504,-4117],[69,1394,-3114,1527,-3114,1534,-2963,1387,-2963],[97,1208,-2495,1207,-2691,1308,-2691,1303,-2481,1272,-2481,1272,-2495],[76,1179,-4148,1361,-4148,1361,-4044,1305,-4044,1305,-4033,1263,-4033,1263,-4010,1274,-4010,1274,-4026,1333,-4026,1333,-3862,1178,-3862],[95,822,-2691,982,-2691,983,-2467,840,-2467,840,-2606,822,-2606],[111,344,-4046,460,-4046,460,-4007,483,-4006,483,-4046,603,-4045,602,-3878,344,-3879],[49,1934,-4073,2038,-4072,2037,-3986,2053,-3986,2052,-3943,1918,-3945,1919,-3989,1933,-3989],[78,1742,-3450,1654,-3449,1654,-3558,1664,-3558,1664,-3577,1736,-3577],[86,1559,-3155,1708,-3156,1710,-2945,1561,-2944],[69,612,-2539,611,-2514,550,-2514,550,-2541,534,-2541,536,-2669,623,-2667,622,-2538],[58,-87,-3299,-87,-3617,34,-3618,34,-3596,43,-3596,36,-3530,43,-3530,43,-3505,36,-3505,43,-3383,35,-3383,35,-3344,42,-3344,36,-3295],[58,3291,-3702,3494,-3755,3463,-3710,3288,-3376],[32,2955,-4050,3001,-4061,2968,-4193,3087,-4222,3154,-3960,3036,-3930,3029,-3955,2982,-3944],[54,1763,-2546,1774,-2546,1773,-2687,1801,-2688,1801,-2702,1852,-2702,1852,-2689,1882,-2689,1889,-2466,1774,-2462,1764,-2467],[62,567,-3377,567,-3366,598,-3365,598,-3301,445,-3301,446,-3610,536,-3610,534,-3377],[60,356,-2676,427,-2677,423,-2518,342,-2517,342,-2493,326,-2493,326,-2478,272,-2478,270,-2638,357,-2639],[56,931,-3598,984,-3598,995,-3575,993,-3373,940,-3373,940,-3406,886,-3406,885,-3568,923,-3568],[88,320,-3587,380,-3587,380,-3532,421,-3533,422,-3374,373,-3374,373,-3379,279,-3374,278,-3532,320,-3532],[103,47,-3104,103,-3104,103,-3069,125,-3069,126,-2942,24,-2941,23,-3071,47,-3071],[109,1918,-3140,2082,-3141,2083,-2956,1920,-2955],[30,1360,-3473,1175,-3474,1176,-3610,1361,-3608],[93,2109,-2625,2158,-2620,2162,-2649,2208,-2648,2210,-2621,2260,-2624,2259,-2499,2248,-2499,2247,-2441,2120,-2441,2121,-2529,2108,-2529],[89,1658,-3358,1741,-3358,1741,-3381,1768,-3381,1767,-3526,1744,-3526,1743,-3607,1910,-3608,1910,-3527,1883,-3526,1883,-3382,1906,-3382,1908,-3301,1658,-3296],[72,3113,-3668,3257,-3705,3251,-3679,3253,-3410,3120,-3375,3118,-3478,3135,-3479,3134,-3586,3119,-3586],[34,685,-4010,685,-4047,668,-4047,668,-4094,785,-4094,785,-3906,636,-3906,636,-4010],[83,688,-3146,773,-3146,773,-3124,789,-3125,784,-2964,650,-2964,650,-3125,688,-3125],[84,522,-3188,555,-3188,555,-3175,575,-3175,575,-3118,613,-3118,613,-2989,458,-2989,458,-3129,497,-3129,497,-3171,522,-3171],[59,149,-2665,234,-2666,233,-2506,178,-2505,178,-2518,136,-2518,134,-2653],[31,-218,-3621,-129,-3619,-129,-3515,-218,-3515],[51,2525,-3298,2523,-3608,2641,-3608,2642,-3299],[52,2222,-4092,2282,-4093,2282,-4032,2222,-4065],[99,2222,-4100,2222,-4011,2238,-4011,2238,-3906,2077,-3906,2077,-4100],[59,-115,-2654,-64,-2654,-63,-2636,-41,-2636,-39,-2465,-65,-2465,-65,-2453,-114,-2453],[51,2255,-3045,2217,-3045,2217,-3009,2196,-3009,2196,-2981,2106,-2981,2105,-3102,2238,-3102,2238,-3083,2255,-3083],[75,1208,-3408,1234,-3408,1234,-3422,1303,-3423,1303,-3360,1332,-3360,1332,-3306,1303,-3306,1303,-3299,1209,-3305],[67,120,-3612,244,-3617,247,-3297,121,-3294,114,-3346,121,-3346,114,-3472,120,-3472,120,-3504,113,-3504,113,-3532,121,-3532,121,-3569,113,-3569],[91,-187,-3097,-133,-3098,-132,-3061,-111,-3062,-109,-2934,-211,-2933,-213,-3061,-187,-3062],[162,3297,-2656,3320,-2644,3363,-2726,3293,-2763,3416,-2998,3622,-2890,3544,-2741,3563,-2731,3436,-2489,3282,-2569,3298,-2599,3273,-2612],[90,2775,-3480,2789,-3485,2780,-3521,2879,-3544,2879,-3566,2858,-3565,2858,-3590,2906,-3591,2907,-3615,3009,-3623,3010,-3373,2782,-3321,2782,-3362,2790,-3364,2786,-3384,2793,-3386],[75,3014,-3168,3091,-3263,3064,-3278,3075,-3301,3104,-3286,3114,-3309,3223,-3261,3199,-3216,3112,-3102,2980,-3004,2837,-2953,2767,-2945,2756,-3090,2782,-3092,2784,-3061,2906,-3096],[44,2303,-3608,2419,-3607,2418,-3297,2302,-3297],[89,2042,-3567,2265,-3576,2267,-3392,2133,-3385,2133,-3391,2080,-3390,2079,-3464,2044,-3464],[84,1763,-3110,1802,-3110,1802,-3121,1873,-3113,1873,-3088,1889,-3088,1888,-2948,1789,-2943,1789,-2949,1745,-2949,1747,-3088,1763,-3088],[49,1639,-2637,1675,-2637,1675,-2619,1702,-2619,1702,-2591,1715,-2591,1715,-2555,1705,-2555,1706,-2487,1608,-2485,1606,-2617,1639,-2617],[90,1587,-2495,1490,-2495,1489,-2662,1586,-2663],[75,1369,-2495,1367,-2627,1454,-2629,1456,-2497],[80,1185,-3158,1340,-3158,1339,-2942,1185,-2943],[55,824,-4036,871,-4036,872,-4024,911,-4022,912,-3978,976,-3978,982,-3891,898,-3890,894,-3960,895,-3889,826,-3889],[45,836,-3181,985,-3182,986,-3096,931,-3096,931,-3030,985,-3030,985,-2943,838,-2942],[80,733,-3549,718,-3549,717,-3448,631,-3448,631,-3555,644,-3555,644,-3580,718,-3580,718,-3572,733,-3572],[105,445,-2667,529,-2667,530,-2516,522,-2516,523,-2474,460,-2474,458,-2518,447,-2518],[64,313,-3891,266,-3891,266,-4036,313,-4036],[107,148,-3074,313,-3075,313,-2988,293,-2987,293,-2922,168,-2921,167,-2988,148,-2988],[96,88,-4062,255,-4063,255,-3859,85,-3858],[70,73,-2558,-9,-2558,-9,-2687,73,-2687],[141,57,-3879,-50,-3873,-50,-3881,-87,-3881,-87,-3927,-96,-3927,-98,-4131,64,-4131,65,-3927,57,-3926],[48,-227,-3327,-226,-3457,-176,-3458,-176,-3470,-154,-3470,-141,-3454,-137,-3424,-124,-3424,-124,-3397,-137,-3398,-142,-3301,-220,-3301,-220,-3328],[57,-262,-2590,-245,-2590,-245,-2672,-164,-2673,-164,-2642,-153,-2642,-152,-2594,-162,-2594,-162,-2567,-178,-2567,-178,-2542,-165,-2542,-164,-2493,-176,-2493,-176,-2458,-258,-2457],[63,-278,-3060,-279,-2935,-470,-2935,-470,-3061],[88,-411,-2677,-319,-2671,-319,-2388,-470,-2388,-470,-2671,-411,-2671],[52,291,-1533,222,-1533,220,-1741,245,-1741,245,-1756,272,-1757,273,-1741,295,-1741],[52,2183,-1532,2183,-1611,2119,-1611,2119,-1701,2424,-1703,2425,-1612,2379,-1611,2379,-1521,2424,-1521,2424,-1428,2119,-1426,2118,-1520,2157,-1520,2157,-1531],[53,2359,-1522,2358,-1609,2212,-1607,2212,-1520],[77,2129,-2026,1929,-2029,1931,-2190,2015,-2189,2015,-2176,2083,-2175,2083,-2189,2132,-2188],[62,-81,-2239,51,-2241,53,-2043,-80,-2042],[25,3199,-1502,3258,-1451,3214,-1400,3155,-1452],[102,1761,-1389,1860,-1389,1861,-1202,1762,-1202],[69,817,-1720,982,-1722,983,-1625,819,-1624],[93,699,-1707,786,-1708,786,-1670,799,-1671,801,-1611,788,-1611,789,-1578,701,-1576],[95,780,-1272,780,-1236,793,-1236,793,-1182,780,-1182,780,-1171,670,-1170,669,-1271],[57,933,-1255,933,-1232,950,-1231,951,-1171,840,-1170,838,-1253],[72,650,-2237,786,-2239,788,-2036,652,-2035],[93,627,-1278,630,-1171,574,-1171,574,-1277],[81,371,-1641,388,-1640,386,-1611,408,-1610,408,-1584,429,-1583,422,-1457,379,-1458,380,-1483,330,-1485,346,-1635,371,-1634],[104,-453,-2240,-351,-2239,-352,-2214,-237,-2213,-237,-2239,-130,-2239,-131,-2057,-454,-2059],[58,-286,-1379,-372,-1379,-372,-1411,-475,-1411,-474,-1497,-286,-1497],[69,92,-1342,146,-1342,147,-1196,92,-1196],[99,1891,-2041,1852,-2041,1852,-2029,1797,-2029,1797,-2043,1763,-2042,1762,-2179,1802,-2179,1802,-2233,1850,-2233,1850,-2181,1890,-2181],[100,103,-2214,197,-2214,197,-2179,305,-2178,305,-2214,420,-2214,419,-2045,103,-2045],[69,579,-1739,672,-1740,673,-1602,580,-1601],[64,323,-1278,421,-1276,422,-1156,340,-1155,340,-1228,324,-1228],[52,2497,-1700,2604,-1701,2606,-1437,2592,-1437,2593,-1373,2501,-1372],[51,92,-1425,91,-1509,194,-1510,196,-1421,164,-1421,164,-1409,121,-1408,121,-1422],[38,3032,-1298,3083,-1257,3048,-1215,2998,-1257],[103,490,-1239,483,-1293,541,-1294,544,-1171,464,-1170,462,-1239],[98,167,-1295,251,-1295,253,-1181,168,-1181],[54,3724,-2121,3866,-2001,3476,-1543,3334,-1662],[22,3087,-1254,3143,-1204,3107,-1165,3052,-1215],[44,2383,-2051,2383,-2162,2375,-2162,2375,-2183,2384,-2183,2384,-2207,2451,-2207,2449,-2007,2384,-2007,2384,-2031,2377,-2031,2377,-2051],[47,2079,-1579,1942,-1578,1941,-1758,2080,-1758],[79,854,-1557,963,-1556,962,-1425,873,-1425,873,-1487,854,-1487],[50,4875,-2411,4965,-2389,4942,-2299,4852,-2322],[49,4843,-2637,4932,-2612,4905,-2518,4816,-2543],[49,4887,-2412,4798,-2438,4825,-2530,4913,-2505],[46,4666,-2191,4831,-2241,4841,-2207,4676,-2157],[63,4634,-2378,4713,-2677,4830,-2646,4750,-2346],[118,2599,-2718,2599,-2697,2610,-2697,2610,-2677,2599,-2677,2599,-2653,2612,-2653,2611,-2619,2599,-2619,2599,-2501,2612,-2501,2612,-2479,2600,-2473,2612,-2473,2612,-2439,2600,-2440,2600,-2421,2481,-2421,2482,-2718],[94,342,-3196,432,-3195,432,-3142,342,-3142],[97,342,-3112,432,-3113,432,-3060,342,-3060],[122,340,-3030,433,-3030,433,-2927,339,-2927],[106,-470,-1188,-470,-1297,-423,-1297,-423,-1280,-288,-1280,-284,-1168,-323,-1168,-323,-1184,-331,-1184,-331,-1168,-367,-1168,-367,-1184,-376,-1184,-376,-1168,-413,-1168,-413,-1181,-424,-1181,-424,-1196,-434,-1196,-434,-1183],[27,-1372,-2286,-1360,-2286,-1360,-2307,-1293,-2308,-1292,-2253,-1277,-2237,-1277,-2206,-1369,-2206,-1363,-2264,-1372,-2264],[109,-2150,-1750,-2067,-1750,-2068,-1681,-2150,-1682],[114,-2152,-1650,-2069,-1649,-2070,-1581,-2153,-1580],[120,-2154,-1552,-2072,-1551,-2072,-1479,-2155,-1479],[165,-2291,-3631,-1968,-3631,-1963,-3604,-1937,-3604,-1934,-3584,-1891,-3584,-1891,-3609,-1750,-3599,-1750,-3443,-1934,-3443,-1934,-3305,-2068,-3305,-2068,-3320,-2134,-3320,-2134,-3304,-2298,-3304,-2298,-3613,-2291,-3613],[78,-2278,-1714,-2249,-1714,-2248,-1720,-2186,-1714,-2187,-1634,-2279,-1635],[118,-2283,-1487,-2284,-1581,-2184,-1581,-2184,-1487],[79,-2366,-1720,-2314,-1714,-2314,-1634,-2405,-1635,-2405,-1714],[113,-2411,-1487,-2411,-1582,-2312,-1582,-2312,-1487],[76,-2895,-2563,-2896,-2689,-2785,-2696,-2783,-2564],[107,-2781,-2510,-2778,-2415,-2895,-2412,-2895,-2458,-2888,-2458,-2895,-2507,-2839,-2507,-2838,-2518,-2819,-2518,-2819,-2511],[71,1665,-1468,1549,-1468,1548,-1596,1664,-1597],[88,989,-2080,978,-2080,978,-2042,887,-2041,887,-2028,847,-2028,846,-2204,874,-2204,874,-2263,993,-2260],[96,1556,-1342,1613,-1342,1613,-1353,1669,-1353,1669,-1367,1732,-1367,1732,-1239,1727,-1239,1727,-1227,1672,-1227,1672,-1216,1615,-1216,1615,-1202,1563,-1202,1563,-1214,1556,-1214],[41,-43,-1510,-3,-1510,-1,-1422,-29,-1422,-29,-1411,-75,-1411,-75,-1422,-104,-1422,-106,-1530,-44,-1530],[48,-169,-1411,-259,-1411,-257,-1602,-137,-1601,-137,-1513,-168,-1514],[45,2283,-2207,2351,-2208,2351,-2182,2360,-2183,2360,-2162,2351,-2162,2352,-2051,2359,-2051,2359,-2034,2351,-2034,2351,-2008,2286,-2007],[99,1705,-2034,1565,-2034,1566,-2181,1597,-2181,1593,-2252,1728,-2259,1728,-2179,1705,-2179],[59,1498,-2127,1525,-2127,1525,-2019,1371,-2018,1370,-2123,1398,-2123,1398,-2132,1497,-2133],[104,1358,-1262,1357,-1373,1367,-1374,1366,-1478,1392,-1478,1391,-1574,1369,-1599,1321,-1599,1321,-1585,1204,-1583,1200,-1724,1416,-1727,1416,-1706,1458,-1706,1486,-1685,1501,-1652,1502,-1632,1515,-1631,1516,-1557,1502,-1557,1503,-1537,1515,-1537,1517,-1440,1501,-1440,1502,-1417,1514,-1417,1515,-1332,1502,-1332,1502,-1301,1519,-1301,1520,-1203,1373,-1206,1372,-1262],[61,1183,-2122,1210,-2122,1210,-2132,1313,-2131,1312,-2122,1340,-2122,1339,-2017,1183,-2018],[54,702,-1504,794,-1502,795,-1456,790,-1446,767,-1446,766,-1399,702,-1400],[52,94,-1750,127,-1750,127,-1743,194,-1743,196,-1658,161,-1658,161,-1647,101,-1646],[44,-359,-1760,-273,-1761,-273,-1731,-169,-1732,-168,-1644,-358,-1643],[37,-401,-1775,-373,-1775,-374,-1738,-361,-1737,-362,-1646,-394,-1645,-395,-1596,-468,-1597,-467,-1759,-401,-1759],[64,-1249,-2167,-1156,-2168,-1154,-2034,-1248,-2033],[91,-1772,-1537,-1853,-1537,-1853,-1226,-1983,-1226,-1982,-1638,-1899,-1637,-1899,-1718,-1772,-1718],[90,-2851,-1554,-2748,-1558,-2748,-1467,-2851,-1467],[83,-3295,-1431,-3235,-1431,-3235,-1412,-3194,-1412,-3194,-1237,-3253,-1237,-3253,-1260,-3295,-1260],[84,-4111,-2109,-4111,-1680,-4137,-1625,-4234,-1671,-4254,-1670,-4262,-1680,-4259,-1700,-4252,-1702,-4260,-1789,-4254,-1799,-4260,-1886,-4253,-1897,-4260,-1928,-4254,-1947,-4260,-1985,-4254,-1995,-4260,-2086,-4254,-2100,-4124,-2099,-4124,-2109],[53,-4768,-1986,-4676,-1946,-4707,-1876,-4731,-1887,-4739,-1870,-4807,-1900],[68,-922,-1639,-924,-1723,-828,-1725,-827,-1640],[56,-1899,-2049,-1901,-2221,-1804,-2230,-1804,-2218,-1767,-2219,-1764,-2051],[56,-3155,-1653,-3154,-1733,-3028,-1733,-3028,-1726,-2878,-1731,-2874,-1675,-2879,-1653],[81,-3413,-1486,-3360,-1485,-3360,-1469,-3315,-1468,-3316,-1296,-3375,-1297,-3375,-1311,-3419,-1311],[62,-1164,-1622,-1199,-1622,-1202,-1731,-1193,-1731,-1194,-1741,-1147,-1742,-1146,-1724,-1114,-1724,-1118,-1592,-1164,-1591],[88,-3534,-1536,-3483,-1535,-3483,-1511,-3439,-1510,-3440,-1343,-3500,-1344,-3500,-1367,-3539,-1367],[54,-4833,-1492,-4803,-1479,-4806,-1472,-4789,-1464,-4838,-1353,-4902,-1381,-4856,-1489,-4838,-1481],[94,-1125,-1468,-1125,-1351,-1145,-1351,-1145,-1300,-1126,-1300,-1133,-1221,-1189,-1221,-1189,-1420,-1176,-1420,-1176,-1468],[68,-1379,-2160,-1293,-2162,-1291,-2035,-1312,-2035,-1312,-2024,-1341,-2022,-1341,-2036,-1378,-2036],[68,-1731,-1718,-1622,-1719,-1612,-1539,-1740,-1537,-1742,-1651,-1730,-1651],[50,-2843,-1652,-2843,-1731,-2717,-1731,-2717,-1725,-2696,-1725,-2696,-1733,-2566,-1733,-2562,-1675,-2564,-1652],[93,-3235,-1606,-3235,-1671,-3289,-1671,-3289,-1787,-3200,-1787,-3200,-1671,-3177,-1671,-3177,-1606],[90,-2719,-1555,-2569,-1557,-2568,-1468,-2611,-1466,-2611,-1478,-2625,-1478,-2625,-1467,-2718,-1466],[55,-4959,-1549,-4891,-1520,-4946,-1394,-5014,-1424],[75,-3432,-1673,-3492,-1673,-3492,-1689,-3539,-1690,-3537,-1850,-3525,-1850,-3525,-1876,-3477,-1875,-3477,-1860,-3444,-1859,-3444,-1836,-3434,-1836,-3430,-1792],[32,-4195,-1288,-4173,-1278,-4179,-1265,-3874,-1130,-3877,-1122,-3786,-1082,-3801,-1049,-3892,-1089,-3886,-1103,-3938,-1126,-3984,-1022,-4312,-1167,-4308,-1318,-4202,-1271],[53,-4646,-1199,-4575,-1168,-4629,-1047,-4700,-1078],[56,-4768,-1256,-4703,-1227,-4758,-1105,-4823,-1134],[93,-3163,-1558,-3012,-1557,-3012,-1466,-3104,-1467,-3104,-1477,-3120,-1477,-3120,-1467,-3164,-1468],[44,-3659,-1763,-3652,-1961,-3624,-1960,-3624,-1968,-3569,-1958,-3572,-1861,-3561,-1860,-3562,-1822,-3572,-1822,-3574,-1761],[53,-4908,-2038,-4809,-2001,-4844,-1910,-4942,-1946],[91,-3664,-1576,-3568,-1574,-3569,-1532,-3560,-1532,-3560,-1486,-3574,-1487,-3581,-1421,-3615,-1421,-3615,-1402,-3625,-1393,-3638,-1392,-3650,-1402,-3650,-1421,-3667,-1422],[62,-1023,-2175,-1028,-2081,-1037,-2081,-1036,-2032,-1064,-2031,-1064,-2018,-1124,-2016,-1126,-2183,-1045,-2185,-1045,-2175],[101,-1409,-1456,-1541,-1457,-1540,-1561,-1409,-1560],[65,-2648,-2171,-2564,-2173,-2562,-2036,-2612,-2036,-2612,-2020,-2645,-2020],[87,-2982,-1556,-2880,-1557,-2879,-1467,-2981,-1466],[96,-3994,-1896,-3839,-1891,-3839,-1853,-3850,-1853,-3851,-1818,-3839,-1818,-3839,-1778,-3852,-1778,-3852,-1743,-3841,-1743,-3842,-1691,-3851,-1691,-3852,-1671,-3821,-1671,-3820,-1756,-3710,-1756,-3711,-1591,-3729,-1591,-3730,-1471,-3777,-1471,-3777,-1483,-3827,-1483,-3826,-1504,-3863,-1504,-3863,-1516,-3900,-1516,-3900,-1541,-3934,-1541,-3934,-1553,-3973,-1553,-3973,-1570,-4008,-1570,-4008,-1582,-4041,-1582,-4039,-1714,-3971,-1714,-3970,-1737,-4049,-1738,-4048,-1791,-4036,-1791,-4035,-1870,-3995,-1870],[58,-4989,-1356,-4924,-1326,-4981,-1203,-5046,-1233],[65,-1021,-1735,-1020,-1625,-1104,-1623,-1106,-1724,-1098,-1724,-1099,-1751,-1065,-1751,-1065,-1735],[101,-1523,-1723,-1394,-1720,-1396,-1619,-1526,-1623],[54,-1558,-2146,-1414,-2148,-1413,-2089,-1424,-2088,-1423,-2033,-1449,-2032,-1449,-2019,-1526,-2018,-1527,-2032,-1549,-2032],[105,-1689,-1342,-1418,-1344,-1417,-1212,-1692,-1213],[94,-2289,-1237,-2286,-1384,-2199,-1383,-2200,-1361,-2155,-1361,-2154,-1393,-2075,-1392,-2072,-1247,-2097,-1248,-2097,-1214,-2145,-1215,-2145,-1200,-2252,-1202,-2269,-1223,-2269,-1237],[90,-2545,-1584,-2545,-1725,-2451,-1723,-2453,-1621,-2438,-1620,-2440,-1516,-2512,-1518,-2510,-1584],[55,-2769,-2148,-2671,-2154,-2670,-2118,-2659,-2119,-2659,-2054,-2694,-2054,-2694,-2036,-2752,-2036,-2753,-2085,-2769,-2084],[36,-4603,-1452,-4531,-1421,-4617,-1229,-4690,-1260],[53,-4770,-1379,-4734,-1393,-4721,-1425,-4694,-1435,-4690,-1444,-4649,-1461,-4637,-1454,-4694,-1353,-4683,-1351,-4696,-1320,-4707,-1324,-4716,-1303,-4767,-1324,-4757,-1349],[58,-4721,-2119,-4710,-2089,-4740,-2016,-4840,-2057,-4801,-2151],[56,-4875,-1307,-4812,-1278,-4870,-1156,-4933,-1185],[68,-987,-3129,-930,-3130,-928,-3047,-914,-3047,-913,-2978,-970,-2978,-970,-2959,-1019,-2958,-1021,-3061,-1e3,-3061,-1e3,-3088,-986,-3088],[77,-2129,-2694,-2045,-2693,-2045,-2451,-2129,-2451],[115,-2357,-3155,-2302,-3154,-2307,-3080,-2266,-3079,-2264,-3168,-2236,-3168,-2236,-3152,-2191,-3152,-2194,-2952,-2360,-2953],[98,-2528,-2518,-2628,-2516,-2629,-2565,-2618,-2565,-2620,-2691,-2531,-2693],[78,-4123,-3226,-4122,-3139,-4262,-3137,-4264,-3224],[53,-1025,-2524,-1100,-2522,-1102,-2646,-1091,-2646,-1091,-2665,-1081,-2666,-1081,-2680,-1039,-2681,-1039,-2669,-1027,-2669],[70,-3793,-2566,-3901,-2564,-3903,-2703,-3788,-2704],[62,-4662,-3618,-4550,-3619,-4549,-3290,-4661,-3290],[65,-4681,-3168,-4680,-3236,-4574,-3234,-4574,-3226,-4557,-3226,-4557,-3198,-4568,-3198,-4569,-3161],[55,-3681,-3169,-3621,-3168,-3621,-3147,-3608,-3146,-3618,-2973,-3704,-2974,-3701,-3147,-3682,-3147],[98,-3905,-3617,-3388,-3617,-3388,-3423,-3218,-3423,-3219,-3313,-3231,-3301,-3495,-3302,-3495,-3292,-3522,-3292,-3522,-3347,-3579,-3347,-3579,-3356,-3642,-3356,-3642,-3346,-3905,-3346],[96,-4817,-4121,-4561,-4121,-4557,-4034,-4580,-4035,-4574,-3907,-4803,-3908,-4797,-4035,-4822,-4035],[101,-1334,-2680,-1226,-2681,-1223,-2458,-1269,-2458,-1269,-2448,-1291,-2448,-1291,-2458,-1331,-2457],[100,-866,-2548,-990,-2547,-991,-2686,-866,-2687],[62,-1735,-2686,-1688,-2687,-1688,-2669,-1670,-2669,-1668,-2529,-1692,-2528,-1692,-2519,-1750,-2518,-1752,-2662,-1734,-2662],[59,-2708,-3183,-2669,-3183,-2669,-3168,-2649,-3168,-2652,-2988,-2734,-2993,-2732,-3175,-2709,-3174],[36,-2816,-2975,-2845,-2975,-2845,-2989,-2870,-2989,-2870,-3051,-2856,-3051,-2856,-3069,-2785,-3071,-2783,-2990,-2816,-2989],[77,-2921,-2910,-2921,-2955,-2961,-2954,-2961,-2988,-2981,-2987,-2983,-3108,-2890,-3109,-2888,-2971,-2880,-2971,-2879,-2910],[81,-4292,-2709,-4075,-2712,-4073,-2588,-4290,-2584],[77,-1187,-3896,-1186,-3951,-1201,-3951,-1201,-4001,-1188,-4001,-1187,-4024,-1043,-4023,-1043,-4e3,-1017,-3999,-1019,-3846,-1044,-3847,-1044,-3825,-1186,-3827,-1186,-3848,-1201,-3848,-1200,-3896],[100,-2383,-2539,-2384,-2687,-2294,-2681,-2293,-2553,-2329,-2553,-2329,-2540],[82,-2609,-3173,-2526,-3172,-2527,-2980,-2520,-2980,-2520,-2912,-2612,-2912],[89,-3021,-2989,-3178,-2989,-3178,-3091,-3021,-3091],[54,-3869,-2418,-3820,-2419,-3820,-2432,-3665,-2437,-3660,-2303,-3752,-2299,-3752,-2324,-3808,-2322,-3808,-2340,-3866,-2338],[85,-4882,-4085,-4875,-3911,-4975,-3908,-4979,-4082],[59,-4985,-3216,-4896,-3215,-4898,-3109,-4976,-3111,-4975,-3184,-4985,-3184],[94,-1064,-2964,-1159,-2962,-1160,-3049,-1145,-3050,-1145,-3070,-1190,-3070,-1191,-3185,-1033,-3187,-1032,-3070,-1065,-3070],[82,-1395,-2608,-1394,-2536,-1411,-2536,-1410,-2461,-1542,-2459,-1542,-2474,-1550,-2474,-1551,-2566,-1533,-2566,-1533,-2584,-1550,-2584,-1551,-2675,-1523,-2681,-1519,-2675,-1481,-2675,-1480,-2685,-1435,-2675,-1397,-2689,-1374,-2681,-1372,-2608],[76,-3636,-2412,-3526,-2413,-3523,-2323,-3635,-2320],[83,-4288,-3606,-3992,-3607,-3992,-3499,-4179,-3499,-4178,-3304,-4288,-3304],[89,-2922,-2518,-2942,-2517,-2943,-2534,-2995,-2534,-2997,-2673,-2944,-2673,-2944,-2691,-2915,-2692,-2913,-2546,-2921,-2545],[54,-3227,-2454,-3360,-2452,-3362,-2573,-3353,-2573,-3354,-2637,-3330,-2638,-3331,-2696,-3259,-2697,-3258,-2636,-3238,-2637,-3237,-2569,-3229,-2570],[51,-5003,-2436,-4904,-2395,-4944,-2298,-5043,-2339],[112,-5108,-3418,-5099,-3418,-5106,-3516,-5102,-3528,-5065,-3528,-5065,-3552,-5016,-3553,-5015,-3506,-4847,-3509,-4847,-3530,-4804,-3525,-4805,-3556,-4758,-3557,-4758,-3540,-4741,-3540,-4741,-3530,-4700,-3530,-4697,-3360,-4753,-3359,-4753,-3367,-5101,-3361],[64,-2446,-3611,-2326,-3612,-2324,-3303,-2444,-3303],[100,-1920,-2966,-2051,-2966,-2051,-2993,-2057,-2993,-2056,-3150,-2031,-3150,-2031,-3184,-1940,-3184,-1940,-3148,-1915,-3148,-1914,-2991,-1920,-2991],[67,-4164,-3379,-4019,-3379,-4019,-3304,-4164,-3303],[91,-836,-3619,-833,-3378,-883,-3377,-884,-3441,-971,-3440,-973,-3537,-985,-3537,-986,-3575,-971,-3575,-971,-3617],[62,-1122,-2528,-1197,-2528,-1198,-2680,-1139,-2681,-1139,-2648,-1123,-2648],[82,-1368,-3173,-1222,-3174,-1221,-3080,-1251,-3080,-1250,-2961,-1337,-2960,-1338,-3080,-1368,-3080],[107,-1582,-3111,-1733,-3111,-1733,-3190,-1666,-3198,-1666,-3182,-1645,-3182,-1645,-3195,-1583,-3189],[48,-1785,-3118,-1778,-2954,-1885,-2952,-1887,-3117],[79,-1976,-2687,-1903,-2679,-1901,-2537,-1909,-2537,-1909,-2491,-1971,-2491,-1971,-2531,-2004,-2530,-2004,-2662,-1976,-2663],[71,-2162,-3119,-2079,-3120,-2078,-2982,-2138,-2972,-2138,-2983,-2165,-2983],[119,-2502,-3016,-2487,-3016,-2493,-3162,-2463,-3162,-2463,-3170,-2383,-3169,-2384,-3100,-2403,-3100,-2395,-2995,-2416,-2995,-2424,-2927,-2498,-2927],[40,-2556,-3306,-2556,-3325,-2548,-3325,-2548,-3429,-2556,-3429,-2557,-3474,-2546,-3474,-2547,-3580,-2556,-3580,-2557,-3606,-2485,-3606,-2483,-3303],[39,-2583,-3323,-2582,-3305,-2655,-3303,-2660,-3604,-2583,-3606,-2582,-3579,-2594,-3579,-2592,-3476,-2584,-3476,-2583,-3435,-2591,-3435,-2589,-3330],[77,-2756,-2542,-2758,-2685,-2746,-2685,-2747,-2705,-2689,-2706,-2689,-2687,-2655,-2687,-2647,-2485,-2690,-2484,-2690,-2497,-2715,-2499,-2717,-2543],[75,-3134,-2677,-3131,-2514,-3202,-2514,-3204,-2689,-3163,-2690,-3162,-2677],[74,-3496,-2390,-3404,-2392,-3402,-2269,-3412,-2269,-3411,-2235,-3484,-2233,-3485,-2252,-3494,-2252],[61,-3639,-2696,-3543,-2697,-3542,-2613,-3531,-2613,-3531,-2572,-3542,-2572,-3541,-2537,-3637,-2536],[41,-3774,-2701,-3655,-2702,-3655,-2483,-3773,-2482],[87,-4148,-2960,-4144,-3106,-4049,-3104,-4052,-2959],[50,-4849,-2371,-4762,-2330,-4809,-2236,-4897,-2284,-4863,-2367],[56,-1522,-3078,-1421,-3080,-1421,-3055,-1409,-3055,-1407,-2960,-1436,-2960,-1436,-2952,-1517,-2950,-1517,-2962,-1541,-2961,-1542,-3059,-1521,-3060]];function F2(n){return Math.max(0,-n-110)*.112}function z2(n,e,t,i){if(["Eastlake | Waterfront and hillside","Eastlake | Back gardens and canopy"].includes(n))for(let s=t*3;s<(t+i)*3;s+=3)e[s+1]-=F2(e[s+2])}function B2(n){let e=[],t=[],i=[];function s(c,h,u,p,d,m){e.push(c.x,h,c.y),t.push(u,p,d,m)}function r(c,h,u,p,d,m){let y=e.length/3,g=Math.max(1,Math.round(c.distanceTo(h)/2.76)),f=(p-u)/2.93;s(c,u,0,f,d,m),s(h,u,g,f,d,m),s(h,p,g,0,d,m),s(c,p,0,0,d,m),i.push(y,y+1,y+2,y,y+2,y+3)}for(let[c,...h]of N2){let u=[];for(let w=0;w<h.length;w+=2)u.push(new fe(h[w]/10,h[w+1]/10));let p=new Tl().setFromPoints(u),{x:d,y:m}=u[0],y=Math.abs(Math.sin(d*177+m*67)*132.8)%1,g=w=>.835+.201*(-w.y-96.012)-F2(w.y),f=g(p.max),_=g(p.min),x=c*.1,v=(f+_)*.5+x,M=p.getSize(new fe),S=Math.max(M.x,M.y)<22&&y<.63&&x<12,E=S?Math.min(2.6,x*.23,M.x*.25):0,T=v-E;for(let w=0;w<u.length;w++)r(u[w],u[(w+1)%u.length],f-1.4,T,y,0);let b=p.getCenter(new fe);if(S)for(let w=0;w<u.length;w++){let A=u[w],C=u[(w+1)%u.length],P=e.length/3;s(A,T,0,0,y,1),s(C,T,0,0,y,1),s(b,v,0,0,y,1),i.push(P,P+1,P+2)}else{let w=e.length/3;for(let A of u)s(A,T,0,0,y,1);for(let A of Ni.triangulateShape(u,[]))i.push(...A.map(C=>C+w))}}let o=new at;o.setAttribute("position",new Ke(e,3)),o.setAttribute("detail",new Ke(t,4)),o.setIndex(i);let a=new Ne({uniforms:{sun:n.sun,isNight:n.isNight},side:Ut,vertexShader:`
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
      }`}),l=new Oe(o,a);return l.name="Eastlake | Mapped hillside",l.userData.group=19,l}var O2=`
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
`;var fp=0,V2=1,Bn=2,Ei=3,Kn=4,G2=5,Ql=6,Fo=7,H2=8,W6=9,W2=10,ec=11,Yi=12,X2=13,ju=14,tc=15,dp=16,q2=17,X6=18,Ku=19,q6=20,Rn=4.785,hr=2.87,nc=Rn+4*hr,Ju={x0:-108.252,x1:-65.393,z0:-52.15,z1:-30.258},pp={x0:-95,x1:-78.41,z0:-69.78,z1:-52.15},Y6={x0:-104.45,x1:-69.31,z0:-79.8,z1:-69.78};function Y2(n){let e=223516,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=[],s=[],r=[],o=[];function a(x,v,M,S,E,T,b,w,A,C){let P=new Ge;P.compose(new I(v,M,S),C||new $e,new I(E,T,b)),x.push([P,w,A,t(),t()])}function l(x,v,M,S,E,T,b,w=1){a(b===dp?o:i,x,v,M,S,E,T,b,w)}function c(x,v,M,S,E=1){let T=v.clone().sub(x),b=T.length(),w=x.clone().lerp(v,.5),A=new $e().setFromUnitVectors(new I(0,1,0),T.normalize());a(s,w.x,w.y,w.z,M,b,M,S,E,A)}function h(x,v,M=0,S=1){let E=(L,N,z)=>M?new I(x+z*M,N,v-L):new I(x+L,N,v+z*S),T=(L,N,z,H,W,V,B,X)=>{M?l(x+z*M,N,v-L,V,W,H,B,X):l(x+L,N,v+z*S,H,W,V,B,X)},b=(L,N,z,H=Yi,W=1)=>c(E(...L),E(...N),z,H,W);function w(L,N,z,H,W,V,B=!1,X=1){T(L,N,z+.002,H+.102,W+.111,.024,Bn,.59),T(L,N,z+.049,H,W,.025,V2,X);for(let oe of[-1,1])T(L+oe*(H/2+.016),N,z+.072,.049,W+.063,.109,Bn),T(L,N+oe*(W/2+.013),z+.079,H+.088,.04,.111,Bn);T(L,N-W/2-.071,z+.068,H+.17,.054,.167,Ei,.93),T(L,N+W/2+.071,z+.058,H+.13,.025,.132,Kn,.88);for(let oe=1;oe<V;oe++)T(L+(oe/V-.5)*H,N,z+.074,.04,W,.062,Bn);B&&T(L,N-.297*W,z+.076,H,.046,.065,Bn,.92)}function A(L,N,z,H,W){let V=E(L,N+.135,z),B=.62+.56*t();a(s,V.x,N+.156,V.z,W,.31,W,t()<.47?W2:Ql,B),a(s,V.x,N+.291,V.z,W+.024,.052,W+.024,W2,B),H>.78&&b([L,N+.3,z],[L,N+H*.94,z],.032,ju);let X=.78+.22*Math.sin(L*11.8+N);for(let oe=0;oe<12;oe++){let de=oe*2.4,j=(.17+t()*.96)*W,te=.092+W*(.27+t()*.56);a(r,V.x+Math.sin(de)*j*1.26,N+.28+H*(.19+.83*t())*X,V.z+Math.cos(de)*j,te,te*(.69+.91*t()),te,W6,.56+t()*.95)}}function C(L,N,z,H){T(L,N+.37,z,.61,.11,.56,H),T(L,N+.63,z-.25,.59,.47,.092,H,.94);for(let W of[-1,1]){T(L+.272*W,N+.54,z,.053,.047,.55,Yi);for(let V of[-1,1])T(L+.27*W,N+.285,z+.21*V,.036,.55,.037,Yi)}}function P(L,N,z,H){let W=z*.5;T(L,N+.022,.846,z,.146,1.87,Ql),T(L,N+.046,1.782,z+.024,.179,.083,Ei),T(L,N-.072,1.701,z-.012,.069,.128,Bn);for(let X of[-W,W])T(L+X,N+.046,.85,.087,.17,1.86,Ei),T(L+X,N+1.146,.899,.053,.059,1.78,Bn),T(L+X,N+.242,.899,.043,.048,1.78,Bn),T(L+X,N+.687,.918,.014,.86,1.68,dp),T(L+X,N+.617,.06,.057,1.08,.064,Bn);for(let X of[1.146,.242])T(L,N+X,1.776,z+.042,.054,.065,Bn);let V=Math.ceil(z/1.47);for(let X=0;X<=V;X++)T(L+(X/V-.5)*z,N+.618,1.772,.047,1.064,.048,Bn),X<V&&T(L+((X+.5)/V-.5)*z,N+.691,1.772,z/V-.067,.858,.016,dp);let B=H%2?1:-1;if(H%5!==1&&A(L+B*(W-.54),N+.107,1.23,.29+.83*t(),.19+.103*t()),H%4===2&&A(L+B*(W-1.25),N+.107,1.28,.22,.17),H%4!==0){let X=[ec,q2,Yi,ec,H2][H%5],oe=L-B*(.33+.21*Math.sin(H*5.73));C(oe-.82,N+.11,.84,X),H%3&&C(oe+.82,N+.11,.84,X),b([oe,N+.09,1.05],[oe,N+.72,1.05],.041);let de=E(oe,N+.77,1.05);a(s,de.x,de.y,de.z,.394,.067,.394,H2,1)}if(H%3===0){let X=L-B*(W-.78);T(X,N+.82,.96,.85,.39,.54,Yi),T(X,N+.62,.96,1.11,.06,.58,Kn);for(let oe of[-.3,.3])T(X+oe,N+.37,.96,.067,.57,.47,Bn)}if(H===2||H===13){let X=H===2?-.61:1.34;T(L+X,N+.904,1.819,.86,.52,.048,H===2?q2:ec,.85),T(L+X,N+1.035,1.85,.86,.063,.023,H===2?ec:Yi)}}function k(L,N,z,H=0){T(L,3.507,H+.013,N+.11,1.935,.047,Yi),T(L,3.507,H+.044,N,1.822,.035,z,.82+t()*.21);for(let V of[-1,1])T(L+V*(N*.5+.065),3.507,H+.093,.105,2.056,.2,Ei,.84),T(L,3.507+V*.958,H+.093,N+.234,.096,.191,Ei,.92);if(z===Ku)T(L,3.507,H+.091,.027,1.822,.065,Ei,.87),T(L-.097,3.507-.103,H+.136,.044,.22,.062,Kn),T(L+.097,3.507-.103,H+.136,.044,.22,.062,Kn);else if(z===Fo)for(let V of[-.25,0,.25])T(L+V*N,3.507,H+.116,.041,1.82,.074,Ei,.81);else for(let V of[-.525,0,.52])T(L,3.507+V,H+.105,N,.064,.113,Ei,.81)}function F(L,N,z,H,W){for(let B of[-1,1]){let X=L+.316*B;b([X,z,N+.36],[X,H+.892,N+.36],.035,Kn),b([X,H+.892,N+.36],[X,H+.892,N-.13],.035,Kn),b([X,H+.892,N-.13],[X,H,N-.13],.035,Kn);for(let oe=z+.2;oe<H;oe+=1.56)b([X,oe,N],[X,oe,N+.36],.024,Kn)}for(let B=z+.13;B<H;B+=.306)b([L-.31,B,N+.36],[L+.31,B,N+.36],.021,Kn);if(!W)return;let V=(B,X)=>[L+.44*Math.cos(B*Math.PI/8),X,N+.31+.78*Math.sin(B*Math.PI/8)];for(let B=0;B<=8;B++)if(B%2===0&&b(V(B,z+2.21),V(B,H+.526),.017,Bn),B<8)for(let X=z+2.21;X<H+.63;X+=1.28)b(V(B,X),V(B+1,X),.023,Kn)}return{window:w,put:T,bar:b,service:k,balcony:P,ladder:F,planter:A}}function u(x,v,M,S,E,T,b=0){let w=E+T;function A(C,P,k,F,L,N){l(x,C,v-b/2,P,k,F-b,L,N),b&&l(x,C,v+(F-b)/2-.01,M-10.5,k,b+.02,L,N)}A(E+.061,M+.264,.117,S+.26,Yi),A(E+T*.5+.013,M+.23,T-.077,S+.226,Kn),A(w+.021,M+.322,.086,S+.323,Ei,.91),A(w+.074,M-.145,.028,S-.146,G2);for(let C of[-1,1])l(x,w+.14,v+C*(S*.5+.036),b&&C>0?M-10.5:M+.26,.18,.194,Kn),l(x+C*(M*.5+.036),w+.14,v-b/2,.194,.18,S+.23-b,Kn);return w+.12}function p({x0:x,x1:v,z0:M,z1:S},E){let T=(x+v)/2,b=(M+S)/2,w=v-x,A=S-M,C=2.196;l(T,(Rn+C)/2,b,w-.7,Rn-C,A-.7,Ql),l(T,(nc+Rn)/2,b,w,nc-Rn,A,fp),l(T,Rn+.008,b,w+.286,.213,A+.275,Ei),l(T,Rn-.121,b,w+.16,.096,A+.16,Bn,.75);let P=u(T,b,w,A,nc,E?.602:.475,E?5.68:0),k=h(T,S),F=h(T,M,0,-1),L=5.26;for(let z of[-1,1]){let H=h(z>0?v:x,S,z),W=z*(w-L)/2;if(E){let V=T+W,B=S-2.52,X=nc+hr;l(V,(X+Rn)/2,B,L,X-Rn,6.14,fp),l(V,Rn+.016,B,L+.22,.197,6.35,Ei),u(V,B,L,6.14,X,.855);let oe=h(V-z*L/2,S,-z);for(let de=0;de<5;de++){let j=Rn+hr*(de+.536);if(k.window(W,j,.552,L-.364,2.14,5,de!==3),H.window(1.05,j,0,2.707,2.105,2,de!==3),H.window(4.346,j+.06,0,1.633,de===4?1.925:1.01,2,de===4),de===4){oe.window(2.922,j,0,2.08,1.81,2);continue}H.window(6.87,j+.06,0,1.622,1.01,2);for(let te=0;te<4;te++)H.window(9.921+te*3.384,j,0,2.24,1.764,2,!0)}k.ladder(z*15.74,0,2.294,P,!0);for(let[de,j]of[[2.108,Ku],[5.61,tc],[9.11,Ku],[12.61,Fo],[16.11,Fo],[19.61,tc]])H.service(de,3.067,j,-.347);H.bar([.03,2.312,-.109],[.03,Rn,-.109],.067,X6)}else{let V=Math.floor(A/3.32);for(let B=0;B<V;B++){let X=(B+.5)*A/V,oe=A>12&&B===2&&z>0;for(let de=0;de<4;de++)H.window(X,Rn+hr*de+(oe?1.34:1.55),0,oe?2.92:2.16,oe?2.28:1.76,2,!oe);H.service(X,A/V-.58,B%2?tc:Fo,-.347)}}if(A<12)for(let V=0;V<2;V++){let B=z*(w/2-2.38-V*4.43);for(let X=0;X<4;X++)k.window(B,Rn+hr*(X+.54),0,2.68,1.885,2,!0);k.service(B,3.74,Fo,-.347)}if(E||A<12){let V=E?3:4;for(let B=0;B<V;B++){let X=z*(w/2-2.275-B*4.295);for(let oe=0;oe<4;oe++)F.window(X,Rn+hr*(oe+.54),0,2.88,1.778,3,!0);F.service(X,3.29,Fo,-.347)}}for(let V of[E?2.979:.274,A-.27]){H.bar([V,Rn,.091],[V,nc,.091],.066,Ei,.82);for(let B=0;B<4;B++)H.put(V,Rn+.48+hr*B,.102,.164,.047,.153,Bn)}}if(E){for(let z=0;z<4;z++){let H=Rn+z*hr;for(let W of[-1,1]){for(let V=0;V<2;V++){let B=W*(5.25+V*7.069);k.window(B,H+1.39,0,5.61,2.304,4,!1,.77),k.balcony(B,H,5.984,4*z+2*V+(W>0?1:0)),k.put(B-2.989,H+1.751,.104,.116,.268,.114,X2)}k.window(W*1.034,H+1.61,0,1.225,1.023,2),k.window(W*8.782,H+1.61,0,.905,.995,1)}}for(let z=-5;z<=5;z++)k.service(z*3.779,3.33,Math.abs(z)<3?Fo:Math.abs(z)===4?Ku:tc,-.35);for(let z of[-20.409,-13.08,-5.87,5.53,13.43,20.648])k.put(z,3.5,-.2,.289,2.52,.392,Ql)}let N=E?[[-9.18,6.09,5.44,5.65],[8.92,5.96,6.4,5.17],[-1.1,-1.22,4.8,4.68]]:[[1.85,0,3.88,3.73]];for(let[z,H,W,V]of N)l(T+z,P+.625,b+H,W,1.255,V,fp,.94),l(T+z,P+1.305,b+H,W+.26,.158,V+.26,Kn),l(T+z,P+1.39,b+H,W-.064,.055,V-.064,G2,.87),l(T+z,P+.58,b+H+V*.5,W*.72,.774,.082,tc,.64);for(let z=0;z<Math.floor(w/5.7);z++)for(let H=0;H<Math.floor(A/6.15);H++){let W=(z+.5)*w/Math.floor(w/5.7)-w/2,V=(H+.5)*A/Math.floor(A/6.15)-A/2;E&&Math.abs(W)>15.8&&V>4||N.some(([B,X,oe,de])=>Math.abs(W-B)<oe*.5+1.12&&Math.abs(V-X)<de*.5+1.12)||(l(T+W,P+.014,b+V,1.58,.095,1.472,Yi),l(T+W,P+.146,b+V,1.255,.233,1.23,Ei),l(T+W,P+.275,b+V,1.12,.063,1.09,Bn),l(T+W,P+.335,b+V,.97,.058,.92,V2,.87),t()<.58&&c(new I(T+W-1.28,P,b+V),new I(T+W-1.28,P+.408,b+V),.107,Kn))}}p(Ju,!0),p(pp,!1),p(Y6,!1);let d=h(pp.x1,pp.z1,1);for(let x=0;x<4;x++)d.balcony(8.815,Rn+hr*x,4.28,18+x);let m=h(Ju.x1,Ju.z1,1);for(let x=0;x<10;x++){let v=x*4.68+.05;m.put(v,1.711,1.068,4.686,.238,.295,ju,.75),m.put(v,1.51,.7,.42,.34,2.28,ju,.69),x%3===0&&(m.put(v,2.355,1.819,.162,.34,.179,Yi),m.put(v,2.583,1.819,.164,.135,.188,X2),m.put(v,2.666,1.819,.208,.053,.227,Yi)),x%2===0&&(m.put(v,2.532,1.243,.478,.688,.433,Ql),m.put(v,2.892,1.243,.532,.064,.487,Kn),m.put(v,2.66,1.471,.192,.127,.022,Bn))}m.ladder(5.16,2.258,-.77,2.32,!1),m.ladder(31.08,2.258,-.77,2.32,!1);for(let x of[1.94,7.51,25.16,29.04,33.5,38.95])m.planter(x,2.197,1.06,.39+t()*1.06,.31);for(let x of[-106.31,-99.8,-94.35,-87.26,-79.81,-71.53,-66.43])l(x,1.659,-29.09,.369,.25,1.77,ju);function y(x,v,M){let S=E=>[v+.288*Math.cos(E*Math.PI/12),2.867+.288*Math.sin(E*Math.PI/12),M];for(let E=0;E<24;E++)x.bar(S(E-.56),S(E+.56),.068,E%6===0?ec:q6);x.put(v,2.752,M-.093,.044,1.1,.047,Yi)}y(m,12.48,2.117),y(h(-86.82,Ju.z1),8.67,2.271);let g={...n,sunDepth:n.harborDepth,sunVP:n.harborVP},f=`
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
    }`;function _(x,v,M,S=!1){let E=new Float32Array(x.length*4);v.setAttribute("panel",new Cr(E,4));let T=new Ne({uniforms:g,vertexShader:f,fragmentShader:cr+O2,transparent:S,depthWrite:!S}),b=new ao(v,T,x.length);return x.forEach(([w,A,C,P,k],F)=>{b.setMatrixAt(F,w),E.set([A,C,P,k],F*4)}),b.name="North shore | Union Harbor "+M,b.userData.group=21,b}return[_(i,new ii,"buildings"),_(s,new lo(1,1,1,9),"metalwork and pots"),_(r,new uo(1,0),"plantings"),_(o,new ii,"balcony glass",!0)]}function Z2(n,e){return n==="Family | Indoor tree"&&![11,13,71].includes(e)||n==="Dock | Planters"&&![11,38].includes(e)}var Z6=`
  attribute vec3 pigment;
  attribute float type;
  varying vec3 wp,normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    wp=position;normalAtPoint=normal;color=pigment;leafUV=uv;kind=type;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,j6=cr+`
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
  }`;function j2(n){let e=new Ne({vertexShader:Z6,fragmentShader:j6,uniforms:n,side:Ut}),t=1718,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,s=(v,M,S)=>new I(v,M,S),r=(v,M,S)=>s(v*Math.cos(M),S,v*Math.sin(M)),o=Math.PI*2,a=[],l=[],c=[],h=[],u=[];function p(v,M,S,E,T){a.push(v.x,v.y,v.z),l.push(...M),h.push(S,E),c.push(T)}function d(v,M){u.push(v,v+1,M,M,v+1,M+1)}function m(v){let M=new at;for(let[E,T,b]of[["position",a,3],["pigment",l,3],["uv",h,2],["type",c,1]])M.setAttribute(E,new Ke(T,b)),T.length=0;M.setIndex(u.slice()),u.length=0,M.computeVertexNormals();let S=new Oe(M,e);return S.userData.group=v,S.name=v===7?"Family | Potted tree":"Dock | Flowers",S}function y(v,M,S,E,T=!1){let b=M.clone().sub(v).normalize(),w=s(1,0,0).cross(b).normalize(),A=w.clone().cross(b),C=T?[.117,.059,.023]:[.058,.114,.018];for(let P=0;P<=5;P++){let k=w.clone().multiplyScalar(Math.cos(P*o/5)).addScaledVector(A,Math.sin(P*o/5)),F=c.length;p(v.clone().addScaledVector(k,S),C,0,0,0),p(M.clone().addScaledVector(k,E),C,0,1,0),P&&d(F-2,F)}}function g(v,M,S,E,T,b,w,A=!1,C=!1){let P=r(1,M+Math.PI/2,i()*.78-.39).normalize(),k=r(1,M,0),F=(i()-.5)*.95,L=A?4:6;for(let N=0;N<=L;N++){let z=N/L,H=E*(.021+Math.pow(Math.max(0,Math.sin(Math.PI*z)),A?.37:C?.58:.86)*(A?.38+1.2*z:1)),W=v.clone().addScaledVector(k,S*z);W.y+=T*z-b*z*z;for(let V=-1;V<=1;V++){let B=W.clone().addScaledVector(P,V*H);B.y+=H*(F*V*z+Math.abs(V)*(A?.38:-.26)),p(B,w,V,z,A?2:1),N&&V<1&&d(c.length-4,c.length-1)}}}function f(v,M,S,E=!1){let T=i(),b=.49+i()*.98,w=[.027+T*.068,.084+T*.125,.013+T*.028].map(A=>A*b);g(v,M,S,S*(E?.47:.213),S*(.11+.92*i()),S*(E?.45:.56+i()*.41),w,!1,E)}let _=s(-.774,.654,-.37);for(let v=0;v<5;v++){let M=2.4*v,S=.64-.061*v+.045*i(),E=_.clone().add(r(.012,M,0));for(let T=1;T<=8;T++){let b=T/8,w=_.clone().add(r(.014+(.058+.023*v)*b,M+.28*i(),S*b));if(y(E,w,.009-.006*b,.008-.006*b,!0),T>=3)for(let A=0;A<2;A++){let C=M+.49*T+(A?-.82:1.83)+i()*.65,P=w.clone().add(r(.045+i()*.058,C,.041+i()*.055));y(w,P,.0027,.0013);for(let k=0;k<5;k++){let F=C+1.24*k,L=P.clone().add(r(.018,F,i()*.026));y(P,L,.0011,7e-4),f(L,F,.066+i()*.064)}}E=w}}let x=m(7);for(let[v,M]of[[2.298,-3.743],[2.323,-5.252],[.826,-7.013]]){let S=s(v,.364,M);for(let E=0;E<16;E++){let T=E*2.4,b=E<10,w=S.clone().add(r(.07*i(),T,0)),A=b?.319+.152*i():.158+.091*i(),C=.083+i()*.14;for(let k=1;k<=5;k++){let F=S.clone().add(r(C*k/5,T+i()*.26,A*k/5));if(y(w,F,.005-5e-4*k,.0045-55e-5*k),k<5)for(let L=0;L<3;L++)f(F,k*1.29+T+L*2.1,.067+i()*.06,!0);w=F}if(!b)continue;let P=i()<.3;for(let k=0;k<9;k++){let F=w.clone().add(r(.036*Math.sqrt(k/9),k*2.4,.034-.0033*k));y(w,F,.0012,.001);let L=.61+.52*i();for(let N=0;N<6;N++){let z=N*1.047+k,H=(P?[.93,.83,.72]:[.69,.014,.042]).map(W=>W*L);g(F,z,.018+i()*.007,.011,.022+i()*.014,.016,H,!0)}g(F,T+k,.006,.005,.013,0,[1,.52,.12],!0)}}}return[x,m(13)]}function K2(n,e,t){let i=new at,s=[],r=[],o=[],a=12,l=4*(a+1);return t.forEach(([c,h,u,p],d)=>{for(let m=0;m<4;m++)for(let y=0;y<=a;y++){let g=(m+y/a)*Math.PI/2,f=(h-p)*(m===0||m===3?1:-1)+p*Math.cos(g),_=(u-p)*(m<2?1:-1)+p*Math.sin(g),x=s.length/3;if(s.push(n+f,c,e+_),r.push(f,_),d){let v=(x+1)%l===0?x+1-l:x+1;o.push(x-l,v-l,x,x,v-l,v)}}}),i.setIndex(o),i.setAttribute("position",new Ke(s,3)),i.setAttribute("uv",new Ke(r,2)),i.computeVertexNormals(),i}function J2(n,e,t){let i=n.attributes.position,s=new Float32Array(i.count*3);for(let o=0;o<i.count;o++){let a=n.attributes.normal.getX(o),l=i.getZ(o)<-5.45,c=t===8?.92-i.getY(o):.884-i.getY(o)+(t===10?2.7676:0),h=t===8?(l?.21:.137)-.067*a:.133;s[3*o]=Math.sqrt(h*(1-.69*xe.smoothstep(c,0,.18))),s[3*o+2]=.29}n.setAttribute("incident",new rt(s,3)),n.setAttribute("lightuv",new rt(new Float32Array(i.count*2),2));let r=new Oe(n,e);return r.userData.group=t,r.name=t===8?"Kitchen | Galley fittings":"Vanity | Porcelain",r}function $2(n){let e=new Map,t=29,i=4,s=3;function r(m,y,g=0,f=0,_=0){e.has(m)||e.set(m,[]);let x=y.index?y.toNonIndexed():y;e.get(m).push(x.translate(g,f,_))}function o(m,y,g,f,_,x,v,M=.003){r(m,new So(_,x,v,2,M),y,g,f)}function a(m,y,g,f){let _=f.map(([x,v])=>new fe(v,x));r(m,new fo(_,32),y,0,g)}function l(m,y,g,f){let _=new Mi(g.map(([x,v])=>new I(x,v,y)));r(m,new po(_,42,f,16,!1))}let c=-6.007,h=-7.654;r(60,K2(-7.3594,-6.0045,[[.916,.234,.39,.06],[.923,.234,.39,.06],[.929,.231,.387,.058],[.931,.224,.38,.057],[.931,.199,.343,.058],[.929,.188,.331,.055],[.923,.181,.325,.051],[.91,.177,.321,.048],[.775,.161,.305,.048],[.752,.155,.299,.047],[.738,.143,.287,.046],[.731,.122,.269,.045],[.721,.035,.035,.0349]])),o(t,h,.932,c,.089,.024,.415,.01),o(s,h,.922,c,.088,.003,.417,.001);for(let m of[-1,1]){let y=c+.142*m;a(t,h,y,[[.94,.035],[.951,.035],[.956,.03],[.97,.027],[.971,.024],[.974,.024],[.977,.029],[.999,.028],[1.003,.023],[1.004,0]]),o(t,h,.994,y+m*.059,.024,.016,.127,.0075),a(m===1?58:52,h,y,[[1.003,.01],[1.005,.009],[1.005,0]])}a(t,h,c,[[.943,.04],[.95,.039],[.956,.033],[.98,.031],[.982,.029],[.986,.029],[.988,.032],[1.009,.028],[1.013,.019],[1.014,0]]),l(t,c,[[h,.99],[h+.006,1.033],[-7.602,1.068],[-7.535,1.087],[-7.456,1.093],[-7.414,1.081],[-7.402,1.058],[-7.402,1.046]],.014),a(t,-7.402,c,[[1.032,.016],[1.034,.017],[1.049,.017],[1.051,.014]]),a(s,-7.402,c,[[1.032,0],[1.032,.014],[1.034,.014]]);let u=c-.299;a(t,h,u,[[.919,.021],[.93,.021],[.935,.018],[.978,.013],[.987,.01],[.987,0]]),o(t,h,.961,u-.024,.011,.012,.053),l(t,u,[[h,.98],[h,1.11],[h+.015,1.141],[h+.068,1.16],[h+.113,1.143],[h+.136,1.101]],.005),o(i,-7.52,1.431,-4.731,.082,.022,.836),o(15,-7.52,1.419,-4.731,.061,.006,.816);let p=-4.902;o(i,-7.627,1.135,p,.011,.121,.076);for(let m of[1.163,1.107]){o(60,-7.62,m,p,.006,.039,.035);for(let y of[-1,1])o(3,-7.616,m+.004,p+.00635*y,.002,.008,.002,5e-4);o(3,-7.616,m-.008,p,.002,.004,.004,8e-4)}let d=[];for(let[m,y]of e)d.push(J2(ka(y),n[m],8));for(let m of[9,10]){let y=K2(-3.743,-7.9065,[[.881,.251,.346,.209],[.889,.251,.346,.209],[.895,.247,.342,.209],[.897,.24,.335,.205],[.897,.174,.221,.163],[.893,.159,.203,.154],[.879,.146,.189,.145],[.764,.131,.168,.129],[.718,.112,.151,.111],[.696,.088,.114,.087],[.684,.032,.032,.0319]]);m===10&&y.translate(-.7132,2.7676,-.2591),d.push(J2(y,n[60],m))}return d}function mp(n,e,t,i,s=!1){let o=new wt(2048,2048,{depthBuffer:!0}),a=new ns(2048,2048,zi);a.compareFunction=Nl,a.minFilter=a.magFilter=dn,o.depthTexture=a;let l=s?36:10,c=new ys(-l,l,l,-l,.1,s?124:50),h=s?new I(-86.8,8,-54):new I(-4.35,1.6,-4.2);c.position.copy(h).addScaledVector(i,s?62:24),c.lookAt(h),c.updateMatrixWorld();let u=new es({colorWrite:!1,side:Ut}),p=t.filter(d=>d.visible&&(d.material.transparent||d.userData.group===19||s&&d.userData.group!==21));for(let d of p)d.visible=!1;e.overrideMaterial=u,n.setRenderTarget(o),n.render(e,c),n.setRenderTarget(null),e.overrideMaterial=null;for(let d of p)d.visible=!0;return u.dispose(),{depth:a,matrix:new Ge().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)}}var Q2=`uniform float timer;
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
`;var e3=`// Surface details in metres. Keep thread, grain and seams fixed to the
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
`;var t3=`uniform sampler2D reflections;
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
    #ifdef WEST_WATER
    if(depth>1650.)return backdrop;
    float footprint=min(4.,depth*depth/(max(.12,above)*float(textureSize(trafficView,0).y))*0.12);
    vec3 motion=vec3(0.);
    if(isNight<.5){
        for(int i=0;i<4;i++)motion+=boatWake(spot.xz,boatTracks[i],footprint);
        motion.z+=floats(spot.xz,footprint);
        if(depth<190.)motion.xy+=airplaneSwell(spot.xz,trail.z)+airplaneSwell(spot.xz,trail.w);
    }
    if(depth>350.)return movingWater(backdrop,spot.xz,coords,vec2(0.),motion.z,depth);
    #else
    if(depth>350.)return backdrop;
    #endif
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
    #ifdef WEST_WATER
    slope+=motion.xy;
    #endif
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
        #ifdef NEW_YEAR
        if(nye)surface+=newYearReflection(r,breeze)*occl*(.24+.62*f);
        #endif
    }
    surface*=.49+.51*sunlit;
    vec3 c=mix(surface,backdrop,smoothstep(110.,345.,depth));
    #ifdef WEST_WATER
    c=movingWater(c,uv,coords,slope,motion.z,depth);
    #endif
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
      #ifdef NEW_YEAR
      if(nye&&dir.y>=0.)backdrop=newYearSky(dir,backdrop);
      #endif
      vec3 bg=dir.y<0.?lake(dir,backdrop):backdrop;
      #ifdef WEST_WATER
      vec4 traffic=texture2D(trafficView,coords);
      bg=bg*(1.-traffic.a)+traffic.rgb;
      #endif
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
`;var gp=`uniform sampler2D ripples;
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
`;var n3=`uniform highp sampler2D roomDepth;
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
`;var q=n=>document.getElementById(n),cn=q("scene"),uc=q("view"),i3=q("status"),[Un,$n,t8]=window.library,dt=window.compact,v3=new I().fromArray(dt.cams.Marina[0]),n8=new I(-70.2,7.72,-38.95),i8=new Ge().lookAt(v3,n8,new I(0,1,0));dt.cams["Union Harbor close-up"]=[v3.toArray(),new $e().setFromRotationMatrix(i8).toArray(),.446];Un["Union Harbor close-up"]=window.harborView||"assets/views/union-harbor-close-up.jpg";dt.cams["Refrigerator magnets"]=j0();Un["Refrigerator magnets"]=window.fridgeView||"assets/views/refrigerator-magnets.jpg";var Vo="Ship\u2019s bell";dt.cams[Vo]=X0();Un[Vo]=window.bellView||"assets/views/ships-bell.jpg";dt.cams["Homework note"]=Q0();Un["Homework note"]=window.homeworkView||"assets/views/homework-note.jpg";dt.cams["Candy dish"]=Jm();Un["Candy dish"]=window.dishView||"assets/views/candy-dish.jpg";dt.cams["Belize keepsake"]=e2();Un["Belize keepsake"]=window.belizeView||"assets/views/belize-keepsake.jpg";dt.cams["School project"]=i2();Un["School project"]=window.schoolView||"assets/views/school-project.jpg";dt.cams.Grinch=Zm();Un.Grinch=window.grinchView||"assets/views/grinch.jpg";dt.cams["Stamp albums"]=Lm();Un["Stamp albums"]=window.albumView||"assets/views/stamp-albums.jpg";dt.cams["Space Needle"]=[dt.cams["Deck to downtown"][0],new $e().setFromEuler(new kt(.046,-2.15,0,"YXZ")).toArray(),xe.degToRad(8.5)];Un["Space Needle"]=window.needleView||"assets/views/space-needle.jpg";var kn="Lake traffic",Go="Kenmore Air",Xa="Tinuviel",Ho="Harbor Patrol",mr=n=>n===Xa||n===Ho;dt.cams[Ho]=yu(dt.cams.Terrace[0]);Un[Ho]=window.patrolView||"assets/views/harbor-patrol.jpg";dt.cams[Xa]=yu(dt.cams.Terrace[0]);Un[Xa]=window.tinuvielView||"assets/views/tinuviel.jpg";dt.cams[Go]=fm(dt.cams.Terrace[0]);Un[Go]=window.kenmoreView||"assets/views/kenmore-air.jpg";dt.cams[kn]=yu(dt.cams.Terrace[0]);Un[kn]=window.trafficView||"assets/views/lake-traffic.jpg";dt.cams["Gas Works Park"]=dm(dt.cams.Terrace[0]);Un["Gas Works Park"]=window.parkView||"assets/views/gas-works-park.jpg";dt.cams["Aurora Bridge"]=pm(dt.cams.Terrace[0]);Un["Aurora Bridge"]=window.auroraView||"assets/views/aurora-bridge.jpg";for(let[n,e]of Object.entries(vu))dt.cams[n]=e(dt.cams.Terrace[0]),Un[n]=window.westFrames?.[n]||"assets/views/"+n.toLowerCase().replaceAll(" ","-")+".jpg";var Rp=()=>mr(he)||he===Go||he===kn||he==="Space Needle"||he==="Gas Works Park"||he==="Aurora Bridge"||he in vu;$n["Kitchen passage"]=$n.Kitchen;$n["Boat at the window"]=$n.Kitchen;$n["Deck tree"]=$n["Christmas tree"];$n.Upstairs=$n["Bedroom windows"];$n["Picture window"]=$n.Kitchen;var on=new ts,Y=new Ot(50,1,.025,800),qt=new Ot,y3=["Union Harbor","Tender","Tender bow","Moorage","Waterline","Lakefront","West elevation","North elevation","Bird\u2019s-eye","Lake Union at night"],s8=new I(-4.2,2.11,-4.1),_3=-.5212,_t,Qu,Wa,ef,Pt,zt,un=!1,It="3d",he="Family room",Vt="full",At=!0,fs=!1,Ci=!1,ur,rc,Jn,tf=!0;var Ls=!1,M3=0;var rf=null,of,jr,w3,Us,Zi,Qn,fr=!1,Ri=null,Tp=!1,Ap,ds=!1,ht=null,xn=null,Gt=null,Ns=null,Wo=!1,oc=!1,us={value:0},b3=k2(),Pp=performance.now(),dr=()=>he==="Front door",lc=["Kitchen","Kitchen passage"],S3=["Upstairs","Primary bedroom","Bedroom windows"],cc=n=>n==="Office"?"Downstairs bedroom":n==="Main bath"?"Downstairs bathroom":n==="Office bedroom"?"Upstairs office / bedroom":n==="Terrace"?"Upper deck":n,Ip=()=>!location.hash||location.hash==="#home-tour"?"Dock approach":["#small-bedroom","#downstairs-bedroom"].includes(location.hash)?"Office":location.hash==="#hall-walk"?"Kitchen passage":location.hash==="#dressing-room"?"Office bedroom":location.hash==="#upper-deck"?"Terrace":Ro.find(n=>location.hash==="#"+n.toLowerCase().replaceAll(" ","-").replace("\u2019",""))||"Family room",pr={},vn=[],yn=new Set,Ze={blueHour:{value:0},hatScale:{value:Or},needleDetail:{value:null},elevatorHeight:{value:qd(23)},parkDetail:{value:null},auroraDetail:{value:null},westDetail:{value:null},kenmoreDetail:{value:null},sunDepth:{value:null},sunVP:{value:null},harborDepth:{value:null},harborVP:{value:null},rooms:{value:null},bounds:{value:new Float32Array(P2.flat(2))},hingeAngle:us,eyePos:{value:Y.position},bathTex:{value:null},bathPlane:{value:new fe},bathVP:{value:new Ge},horizon:{value:null},isNight:{value:0},cut:{value:0},secondary:{value:0},interior:{value:0},sun:{value:new I(.26,.63,.84).normalize()},illumination:{value:null},ripples:{value:null},buildings:{value:null},reflections:{value:null},mirrorVP:{value:new Ge},timer:{value:0}},xp=async(n,e)=>{["day","night","aurora","needle","west"].includes(n)&&e.startsWith("assets/")&&(e+="?v=westlake2");let t=await new go().loadAsync(e);t.flipY=!1,t.wrapS=t.wrapT=oo,["needle","park","aurora","west","kenmore"].includes(n)?(t.wrapS=t.wrapT=Ui,t.anisotropy=4,Ze[n+"Detail"].value=t):n==="lights"||n==="rooms"?(t.wrapS=t.wrapT=Ui,t.generateMipmaps=!1,t.minFilter=dn):(["day","night"].includes(n)&&(t.wrapT=Ui),t.anisotropy=4),pr[n]=t},r8=async()=>{let{mesh:n,verts:e,indices:t}=dt,i=await $r(n,!0),s=0;function r(m,y,g,f=!1){let _=new m(y*g),x=new Uint8Array(_.buffer),v=x.length/y;for(let M=0;M<v;M++)for(let S=M;S<x.length;S+=v)x[S]=i[s++];if(f)for(let M=g;M<_.length;M++)_[M]+=_[M-g];return _}let o=r(Int16Array,e,3,!0),a=r(Int8Array,e,3),l=r(Int16Array,e,2,!0),c=r(Uint16Array,e,2),h=r(Uint8Array,e,3),u=r(Uint32Array,t,1,!0);if(s!==i.length)throw Error("Incomplete model");let p=new Float32Array(o.length),d=0;for(let[,,,m,,y,g,f,_]of dt.lists){let x=d+3*m;for(;d<x;d+=3)p[d]=o[d]/_+y,p[d+1]=o[d+1]/_+g,p[d+2]=o[d+2]/_+f}if(d!==p.length)throw Error("Mesh length mismatch");return{ps:p,normals:a,uv:l,st:c,colors:h,ids:u}},vp=`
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
 }`,o8="varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}";function a8(n){let e=0,t=[];for(let[i,s,r,o]of dt.lists){let a=dt.mats[r];if(i===22&&a.name.startsWith("zzz Light ")){if(o%81!==0)throw Error("Fir bulb topology changed");for(let l=e;l<e+o;l+=81){let h=new pn().setFromArray(n.subarray(l*3,(l+81)*3)).getCenter(new I);t.push([h.x,h.y,h.z,...a.emissiveFactor])}}e+=o}return t}function l8(n,e){let t=n.attributes.position.array,i=new Float32Array(t.length);for(let s=0;s<t.length;s+=3){let r=t[s],o=t[s+1],a=t[s+2];for(let l=0;l<e.length;l++){let c=e[l],h=c[1]-o;if(Math.abs(h)>.278)continue;let u=c[0]-r,p=c[2]-a,d=u*u+h*h+p*p;if(d>.074)continue;let m=.00261*(1-d/.074)/(46e-5+d);i[s]+=m*c[3],i[s+1]+=m*c[4],i[s+2]+=m*c[5]}}n.setAttribute("festoon",new rt(i,3))}function c8(n){let e=new at;e.setAttribute("position",new Ke(n.flatMap(s=>s.slice(0,3)),3)),e.setAttribute("spark",new Ke(n.flatMap(s=>s.slice(3)),3));let t=new Ne({uniforms:{isNight:Ze.isNight,height:{value:800}},depthTest:!0,depthWrite:!1,transparent:!0,blending:Rl,blendSrc:Sa,blendDst:Sa,blendEquation:gs,vertexShader:`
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
     }`}),i=new Ys(e,t);i.name="Fir | Glints",i.userData.group=22,i.renderOrder=4,i.onBeforeRender=s=>{t.uniforms.height.value=s.getRenderTarget()?.height||s.domElement.height},on.add(i),vn.push(i)}function h8({ps:n,normals:e,uv:t,st:i,colors:s,ids:r},o,a,l){if(l.length!==2016*60*6*4)throw Error("Incomplete daylight map");let p=new Uint8Array(l.length);for(let C=0;C<6;C++)for(let P=0;P<60;P++)for(let k=0;k<36;k++){let F=224*(k+36*(P+60*C)),L=224*(C%2+2*(k+36*(Math.floor(C/2)+3*P)));p.set(l.subarray(F,F+224),L)}let d=new ma(p,112,108,60);d.minFilter=d.magFilter=dn,d.needsUpdate=!0,Ze.daylight={value:d};let m=new Er(a,1024,2048,Ra);m.minFilter=m.magFilter=dn,m.needsUpdate=!0,Ze.transfer={value:m};let y=new Er(new Uint8Array([255,255,255,255]),1,1);y.needsUpdate=!0,Ze.illumination.value=pr.lights,Ze.rooms.value=pr.rooms||y;let g=cr+R2+Q2.replace("// FINISHES",e3),f=dt.mats.map((C,P)=>{let k=C.pbrMetallicRoughness,F=k.baseColorFactor||[1,1,1,1],L=P===5||F[3]<1,N={...Ze,door:{value:0},image:{value:pr[P]||y},id:{value:P},alpha:{value:F[3]},base:{value:new I(...F)},metal:{value:C.name==="Wool carpet"?0:Math.min(1,k.metallicFactor??1)},rough:{value:k.roughnessFactor??1},glow:{value:C.name==="zzzzzz Pool water"?-3:C.name==="zzzzz Seattle desktop"?-2:C.name==="z Reflecting windows"?-.36:C.name==="z Linen shade"?-.54:C.name==="z Deep window"?-.093:C.emissiveTexture?0:C.emissiveFactor?1:0},artGain:{value:C.extras?.art_gain||0},outdoor:{value:C.name.startsWith("z ")?1:0},cedar:{value:P>=21&&P<=25?1:0},wood:{value:[10,13,16,26,31,32,35,36,37,42].includes(P)||P>=21&&P<=25?1:0},cloth:{value:[17,43,47,48,49,50,57,66,67,68,72,73,74,75,76,84,86,88,95,100].includes(P)||P>=101&&P<=113||C.name==="zz Navy outdoor cushions"?1:0}};return new Ne({uniforms:N,transparent:L,side:P===5?vi:Ut,depthWrite:!L,vertexShader:vp,fragmentShader:g})}),_=a8(n);c8(_);let x=U2(Ze),v=0,M=0;for(let[C,P,k,F,L]of dt.lists){let z=function(B,X,oe,de=!1){N.setAttribute(B,new rt(X.subarray(oe*v,oe*(v+F)),oe,de))};if(P==="North shore | Waterfront apartments"||P.startsWith("Eastlake | Hillside block")||Z2(P,k)||k===60&&(P==="Kitchen | Sink & taps"||P.startsWith("Vanity | Basin and fittings"))){v+=F,M+=L;continue}if(C===19&&z2(P,n,v,F),C===20){let B=P==="Tender | Painter and spring line";for(let X=3*v;X<3*(v+F);X+=3)n[X+1]-=.056*(B?xe.smoothstep(-n[X],8.81,9.13):1)}let N=new at;if(z("position",n,3),z("normal",e,3,!0),z("uv",t,2),z("lightuv",i,2,!0),z("incident",s,3,!0),N.setIndex(new rt(r.subarray(M,M+L),1)),N.computeBoundingSphere(),P==="Family | Books and stationery"&&!O0(N,k)){v+=F,M+=L;continue}if(P==="Kitchen | Sink & taps"&&k===29){let B=[];for(let X=0;X<L;X+=3)N.attributes.position.getY(N.index.getX(X))<.8&&B.push(N.index.getX(X),N.index.getX(X+1),N.index.getX(X+2));N.setIndex(B)}C===19&&x.gather(P,k,N);let H=f[k];k===5&&P.endsWith("\xB7 south | Glazing")&&(H=b3.register(N,H)),P==="Kitchen | Things on the breakfast bar"&&k===140&&em(N,H);let W=0;if(C===22){l8(N,_);let B=dt.mats[k],X=B.name.startsWith("zzz Light ");H=new Ne({defines:{FIR:1},vertexShader:vp,fragmentShader:g,side:Ut,uniforms:{...H.uniforms,bulb:{value:X?1:0},leaf:{value:B.name.startsWith("zzz Fir ")?1:0}}})}P.startsWith("Front door |")&&(W=1),P.startsWith("Vestibule |")&&(W=2),(P==="Dining \xB7 west | Glazing"||P==="Upper \xB7 west | Glazing")&&k===5&&(W=3),W&&(H=new Ne({vertexShader:vp,fragmentShader:g,side:H.side,transparent:H.transparent,depthWrite:H.depthWrite,uniforms:{...H.uniforms,door:{value:W}}}));let V=new Oe(N,H);V.name=P,V.userData.group=C,W===1&&(V.frustumCulled=!1),on.add(V),vn.push(V),v+=F,M+=L}let S=x.finish(),E=B2(Ze);on.add(E),vn.push(E);for(let C of Y2(Ze))on.add(C),vn.push(C);S&&(on.add(S),vn.push(S));for(let C of j2(Ze))on.add(C),vn.push(C);for(let C of $2(f))on.add(C),vn.push(C);for(let C of J0(Ze,pr.magnetFaces))on.add(C),vn.push(C);for(let C of V0(f))on.add(C),vn.push(C);for(let C of Nm(Ze))on.add(C),vn.push(C);let T=(C,P,k,F,L,N,z,H,W,V)=>{let B=new ii((P-C)*.3048,(N-L)*.3048,(F-k)*.3048);B.translate(-(C+P)*.1524,(L+N)*.1524,-(k+F)*.1524);let X=B.getAttribute("position"),oe=B.getAttribute("normal"),de=new Float32Array(X.count*3);for(let te=0;te<X.count;te++){B.attributes.uv.setXY(te,(X.getX(te)+X.getZ(te))*768,X.getY(te)*-486);let Q=new I().fromBufferAttribute(oe,te);de[3*te]=Math.sqrt(W*(.86+.18*Q.y)),de[3*te+1]=Math.sqrt(V*Math.max(Q.dot(Ze.sun.value),0)),de[3*te+2]=.17}B.setAttribute("incident",new rt(de,3)),B.setAttribute("lightuv",new rt(new Float32Array(X.count*2),2));let j=new Oe(B,f[z]);j.userData.group=H,j.name="Joinery",vn.push(j),on.add(j)};T(27.09,27.34,4.625,4.87,-.07,10.62,26,4,.31,.76);for(let C=0;C<18;C++){let P=13.76+C*.164;T(25.001,25.043,P,P+.157,3.025,3.175,39,8,.115,0)}for(let C=0;C<3;C++){let P=25.011+C*.17;T(P,P+.162,16.693,16.727,3.025,3.175,39,8,.115,0)}ur=new Oe(new Zs(580,48,32),new Ne({side:Nn,depthWrite:!1,uniforms:Ze,vertexShader:o8,fragmentShader:cr+`
 void main(){
    vec3 dir=normalize(wp-cameraPosition);
    vec3 col=environment(dir,cameraPosition.y-lakeY);
    // Capture incident radiance at half scale in square-root space.
    if(secondary>2.5)col*=mix(.54,.91,interior)*(1.-.41*isNight);
    gl_FragColor=vec4(col*(1.+.043*interior),1.);
 }`})),ur.renderOrder=-3,ur.frustumCulled=!1,ef=new wt(1080,720,{depthBuffer:!0,generateMipmaps:!0,minFilter:Mn}),Ze.reflections.value=ef.texture,Qu=new wt(1050,710,{depthBuffer:!0}),Wa=new wt(1080,720,{depthBuffer:!0,samples:Math.min(4,Pt.capabilities.maxSamples)}),Ap=L2(Wa),Ze.buildings.value=Ap.texture;let b=new Er(o,512,512,Ra);b.wrapS=b.wrapT=oo,b.magFilter=dn,b.minFilter=Mn,b.generateMipmaps=!0,b.anisotropy=4,b.needsUpdate=!0,Ze.ripples.value=b,_t=E2(Ze,_3,Pt,mr(Ip())),rc=new Oe(new Rt(2,2),new Ne({uniforms:Ze,defines:{WEST_WATER:1,NEW_YEAR:1},vertexShader:`
 uniform mat4 rayTransform;
 varying vec2 coords;varying vec3 wp;
 void main(){
   vec2 ndc=position.xy;
   coords=ndc*.5+.5;
   wp=(rayTransform*vec4(ndc,0.,1.)).xyz;
   gl_Position=vec4(ndc,0.,1.);
 }`,fragmentShader:cr+gp+C2+Am+t3,depthTest:!1,depthWrite:!1})),Ze.rayTransform={value:new Ge},rc.frustumCulled=!1,on.add(ur);let w=vn.find(C=>C.name==="Roof | Exposed pine"),A=new Oe(w.geometry,new Ne({uniforms:{...Ze,roomDepth:{value:Wa.depthTexture}},depthTest:!1,depthWrite:!1,transparent:!0,blending:Rl,blendSrc:dh,blendDst:Sa,vertexShader:`
     uniform vec3 sun;
     varying vec4 clip;
     varying vec3 wp;
     varying float facing;
     void main(){
       wp=position;
       facing=max(0.,dot(normal,vec3(sun.x,-sun.y,sun.z)));
       clip=projectionMatrix*viewMatrix*vec4(wp,1.);
       gl_Position=clip;
     }`,fragmentShader:cr+gp+n3}));A.name="Lake | Reflected sunlight",rc.add(A)}var u8=[{plane:-11.431*.3048,sign:-1,disc:new Fi(new I(-11.431,5.35,-25.94).multiplyScalar(.3048),.42)},{plane:-15.469*.3048,sign:1,disc:new Fi(new I(-15.469,14.37,-26.79).multiplyScalar(.3048),.54)}],s3=new qs,f8=new Ge;function d8(){let{x:n,y:e}=Y.position;Ze.bathPlane.value.set(0,0),Ze.bathTex.value=null;let{plane:t,sign:i,disc:s}=u8[e>2.8?1:0];if((n-t)*i<.001||s.center.distanceToSquared(Y.position)>91||(s3.setFromProjectionMatrix(f8.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),!s3.intersectsSphere(s)))return;Ze.bathPlane.value.set(t,i);let r=Y.getWorldDirection(new I);qt.position.copy(Y.position),qt.position.x=t*2-n,r.x*=-1,qt.up.set(0,1,0).applyQuaternion(Y.quaternion),qt.up.y*=-1,qt.up.z*=-1,qt.lookAt(r.add(qt.position)),qt.projectionMatrix.copy(Y.projectionMatrix),qt.updateMatrixWorld(),Ze.bathVP.value.multiplyMatrices(qt.projectionMatrix,qt.matrixWorldInverse),ur.visible=!1,Ze.secondary.value=2,Pt.setRenderTarget(Qu),Pt.render(on,qt),Pt.setRenderTarget(null),Ze.bathTex.value=Qu.texture,Ze.secondary.value=0}function p8(){if(!At||Vt!=="full"||["Tender","Tender bow","Union Harbor"].includes(he))return;let n=Y.position.clone().sub(zt.target),e=Math.hypot(n.x,n.z);if(e<.05)return;let t=xe.smoothstep(-n.z/e,.27,.88),i=xe.smoothstep(n.x/e,.34,.95)*xe.smoothstep(-n.z/e,-.76,-.22),s=Math.max(t*.71,i*.535,he==="Bird\u2019s-eye"?.69:0);if(s>0&&n.y/e<Math.tan(s)){let r=n.length(),o=r*Math.cos(s)/e;n.x*=o,n.z*=o,n.y=r*Math.sin(s),Y.position.copy(zt.target).add(n),Y.lookAt(zt.target)}}var nf=()=>he==="Moorage"&&Vt==="full"&&It==="3d";function m8(){let n=q("homePin");if(!nf()){n.hidden=!0;return}let e=rn(15,12.6,18.7).project(Y),t=(e.x+1)*innerWidth*.5,i=(1-e.y)*innerHeight*.5;n.hidden=Math.abs(e.z)>1||t<9||t>innerWidth-9||i<23||i>innerHeight-23,!n.hidden&&(n.classList.toggle("right",t<135),n.style.left=t+"px",n.style.top=i+"px")}function g8(n){if(b3.render(Pt,on,ur,Ze,n),!Zi?.active){let e=n.getWorldDirection(new I);qt.position.copy(n.position),qt.position.y=_3*2-n.position.y,e.y*=-1,qt.up.set(0,1,0).applyQuaternion(n.quaternion),qt.up.x*=-1,qt.up.z*=-1,qt.lookAt(e.add(qt.position)),qt.projectionMatrix.copy(n.projectionMatrix),qt.updateMatrixWorld(),Ze.mirrorVP.value.multiplyMatrices(qt.projectionMatrix,qt.matrixWorldInverse),ur.visible=!0,Ze.secondary.value=1,Pt.setRenderTarget(ef),Pt.render(on,qt),Pt.setRenderTarget(null),ur.visible=!1,Ze.secondary.value=0}Ze.rayTransform.value.extractRotation(n.matrixWorld).multiply(n.projectionMatrixInverse),Pt.setRenderTarget(Wa),Pt.setClearColor(0,0),Pt.render(on,n),Pt.setRenderTarget(null),Ap.render(Pt,n)}function T3(){Qn?.active&&Qn.render(Y),_t.render(Y,Ze.isNight.value),Pt.render(rc,Y)}function Ep(){if(!un||It!=="3d")return;p8();let{x:n,y:e,z:t}=Y.position;Ze.blueHour.value=fs&&!Qn?.active?1-xe.smoothstep(Math.hypot(n+8.12,t-.279,e-1.07),3.8,7.6):0;let i=!At&&n<.03&&n>-8.36&&t<0&&t>-9.05&&!(n<-5.8&&t>-1.49)&&!(e>3.35&&t>-4.41&&n<-5.71);if(Ze.interior.value=i?1:0,!At&&e>3.35&&n<-5.88&&n>-8.25&&t>-5.1&&t<-3.6&&(Ze.interior.value=xe.smoothstep(-t,3.94,4.94)),!At&&n>-1.46&&t<-3.17&&t>-6.04&&e<2.65){let r=xe.smoothstep(t,-4.89,-4.015);Ze.interior.value=xe.smoothstep(-n,.065,.672)*r}Y.updateMatrixWorld(),m8();let s=hn()||hc()&&n>0;if(Ri?.locate(!At&&Vt==="full"&&!Gt&&!Zi?.active,he,s),d8(),Vt==="full"){g8(Y),T3();return}Pt.render(on,Y)}function Dt(){tf=!0,M3=performance.now()}function af(){if(!un)return;Ri?.resize(),Us?.resize();let n=Math.max(innerWidth,1),e=Math.max(innerHeight,1),t=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(345e4/(n*e)));Pt.setPixelRatio(t),Pt.setSize(n,e,!1);let i=Math.min(1600,Math.ceil(n*t*.85));if(Wa.setSize(Math.floor(n*t),Math.floor(e*t)),Qu.setSize(Math.min(1050,i),Math.max(1,Math.round(Math.min(1050,i)*e/n))),ef.setSize(i,Math.max(1,Math.round(i*e/n))),Y.aspect=n/e,Zi?.active)return Zi.resize();if(oc&&!Gt)jd(Y,he==="Space Needle");else if(["Christmas tree","Deck tree"].includes(he))Y.zoom=Math.min(.889,Math.max(.586,Y.aspect*1.07));else if(At){if(Y.zoom=Math.min(1,Y.aspect/1.38),Vt==="full"&&he==="Bird\u2019s-eye")Y.zoom=Math.min(.78,Y.aspect/1.145);else if(Vt==="full"&&he==="Moorage"){let s=Y.aspect<.89;if(s!==Tp){let o=Y.position.clone().sub(zt.target);o.applyAxisAngle(new I(0,1,0),(s?1:-1)*.435),Y.position.copy(zt.target).add(o),Tp=s,zt.update()}let r=1-Math.max(0,(s?122:102)/e-.132);Y.zoom=(s?Math.min(.9,Y.aspect/.46):Math.min(.945,Y.aspect/.98))*Math.max(.68,r)}}else he===Go?Y.zoom=Math.min(1,Y.aspect/1.64):he===kn&&!_t.following&&!Wo?Y.zoom=Math.min(1,Y.aspect/1.41):he==="Aurora Bridge"&&!Gt?Y.zoom=Math.min(1,Y.aspect/.8):he===Vi&&!Ns?Y.zoom=Math.min(1,Y.aspect/1.25):he==="Dock connections"?Y.zoom=Math.min(1,Y.aspect/1.228):["Fairview dock","Dock approach"].includes(he)?Y.zoom=Math.min(1,Y.aspect/.99):["Kitchen","Kitchen passage","Galley","Downstairs hall","Main bath","Office","Upstairs","Office bedroom","Living room overlook","iMac desk","Primary bedroom","Bedroom windows","Terrace","Boat at the window","Upper bath","Shower","Bedroom closet","Marina","Stair landing"].includes(he)?Y.zoom=C3(he):he==="Union Harbor close-up"?Y.zoom=Math.min(1,Y.aspect/1.52):he==="Refrigerator magnets"?Y.zoom=Math.min(1,Y.aspect/1.44):he===Vo||he==="Homework note"?Y.zoom=Math.min(1,Y.aspect/.72):he==="Candy dish"?Y.zoom=Math.min(1,Y.aspect/1.15):he==="Dining room"?Y.zoom=Math.min(1,Y.aspect/.7):he==="Belize keepsake"?Y.zoom=Math.min(1,Y.aspect/.67):he==="School project"?Y.zoom=Math.min(1,Y.aspect/.66):he==="Grinch"?Y.zoom=Math.min(1,Y.aspect/.68):he==="Stamp albums"?Y.zoom=Math.min(1,Y.aspect/1.24):he==="Piano"?Y.zoom=Math.min(1,Y.aspect/.88):he==="Family room"?Y.zoom=Math.min(1,Y.aspect/1.363):hn()?Y.zoom=kp():dr()?Y.zoom=Math.min(innerHeight<540?.85:.954,Y.aspect/.84):he==="Buddha"&&(Y.zoom=Math.min(.91,Y.aspect/1.17));if(["Terrace","Deck to downtown","Lake windows","Marina","Picture window","Boat at the window","Window sofa"].includes(he)){let s=xe.degToRad(he==="Boat at the window"?47:42);Y.zoom=Math.max(Y.zoom,Y.aspect*Math.tan(xe.degToRad(Y.fov*.5))/Math.tan(s))}Y.updateProjectionMatrix(),Dt()}function lf(){let n=fs||Qn?.active;Ze.isNight.value=n?1:0,Ze.horizon.value=n?pr.night:pr.day,q("time").textContent=fs?"Daylight":"Night",q("time").setAttribute("aria-pressed",String(fs)),Dt()}function A3(n){Vt=n,Ri?.placement(Vt);let e=Vt==="main"?[3,4,5,6,10]:Vt==="upper"?[1,2,4,5,7,8,9]:[];for(let t of vn){let i=t.userData.group;t.visible=i>=13?Vt==="full":!e.includes(i)&&!(Vt==="upper"&&(i===6&&!t.name.startsWith("Terrace")||i===3&&t.name.startsWith("Stairs")))}Ze.cut.value=Vt==="full"?0:1,ur.visible=!1,on.background=Vt==="full"?null:new ot(14411494),document.querySelectorAll("[data-floor]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.floor===Vt)))}function r3(n){if(n==="full")return yt(he);A3(n);let e=Vt==="main"?1.4:3.72;zt.minDistance=6.4,zt.maxDistance=38,zt.maxPolarAngle=Math.PI*.505,zt.target.set(-4.2,e,-4.4),Y.position.set(1,e+(Vt==="upper"?15:19),1.4),Y.fov=45,Y.zoom=1,zt.update(),af(),an()}function yt(n){if(oc=!1,Qn?.active&&mr(n)&&(n=kn),_t?.release(),Wo=!1,n==="Space Needle"&&(Pp=performance.now()),Us?.close(),jr?.close(),Zi?.close(),Gt=Ns=null,cn.style.cursor="",Ri?.restore(),ks(),ht=null,ds=!1,us.value=0,he=n,uc.value=n,fr=!1,yn.clear(),Jn=null,Ci=!1,At=y3.includes(n),un){A3("full"),fs=!mr(n)&&(n==="Christmas tree"||n.endsWith("at night")||rf===!0),lf();let[e,t,i]=dt.cams[n];if(Y.position.fromArray(e),zo=n==="Stair landing"||n==="Landing bookcase"?Up(-e[0]/.3048,-e[2]/.3048):e[1]>3?9.1:0,Y.quaternion.fromArray(t),Y.fov=i*180/Math.PI,Y.zoom=1,Y.near=At?.365:["Marina","Union Harbor close-up"].includes(n)?.18:.025,zt.enabled=At&&It==="3d",At){if(Tp=!1,zt.maxDistance=["Moorage","Union Harbor"].includes(n)?215:38,zt.maxPolarAngle=["Moorage","Union Harbor"].includes(n)?Math.PI*.39:Math.PI*.505,zt.minDistance=n==="Union Harbor"?34:n==="Moorage"?23:["Tender","Tender bow"].includes(n)?1.82:n==="Bird\u2019s-eye"?15:6.4,zt.target.copy(s8),["Union Harbor","Tender","Tender bow","Moorage","Bird\u2019s-eye","Waterline","Lakefront","West elevation","North elevation"].includes(n)){let s=new I(0,0,-1).applyQuaternion(Y.quaternion),o=({"Union Harbor":3.4,Tender:.79,"Tender bow":-.58,Moorage:5.84,"Bird\u2019s-eye":4.4,Waterline:6.33,Lakefront:7.1,"West elevation":7.54,"North elevation":7.26}[n]*.3048-Y.position.y)/s.y;zt.target.copy(Y.position).addScaledVector(s,o)}n==="Lake Union at night"&&zt.target.set(-5.02,2.36,-4.02),zt.update()}af(),n===Xa&&It==="3d"&&_t.sail(Y),n===Ho&&It==="3d"&&_t.patrol(Y),oc=Qn?.active&&(n==="Downtown at night"||n==="Space Needle"),oc?Sm(Y,n==="Space Needle"):["Deck to downtown","Downtown at night"].includes(n)&&am(Y)}an()}function an(){let n=fc(),e=!!(Fe||ht)?.paused;document.body.classList.toggle("touring",n||hn()),document.body.classList.toggle("paused",e),document.body.classList.toggle("atDock",hn()),q("guide").hidden=!n||!!Gt,q("pause").textContent=e?"Resume":"Pause",q("resumeTour").hidden=!oi||n||Ls||!!Gt,oi&&(q("resumeAt").textContent=cc(oi.destination),q("resumeLabel").textContent=oi.journey||oi.tour.shortcut||oi.tour.hallOnly?"Resume walk":"Resume tour"),q("continueWalk").hidden=Ls||!!Gt||!n&&!oi,q("continueWalk").textContent=n?e?"Resume walk":"Continue walk":q("resumeLabel").textContent,q("tour").textContent=n||oi?"Restart from dock":"Guided tour";let t=It==="gallery",i=!!Qn?.active;q("zoomOut").hidden=!Gt&&he!==Vi||t,q("findHome").hidden=t||!!Gt||!["Westlake marinas","Queen Anne Hill"].includes(he);let s=(he===kn||he===Go||mr(he))&&!t&&un;q("watchPatrol").hidden=q("sailTinuviel").hidden=i||!s||he!==kn||_t.following,q("switchPatrol").hidden=!s||!_t.unit,q("switchPatrol").hidden||(q("switchPatrol").textContent=_t.unit===2?"Watch Patrol 9":"Watch Patrol 2"),q("returnPass").hidden=q("hullDetail").hidden=!s||!_t.hunter,q("lakeTraffic").hidden=t||he!=="Terrace"||!!Gt,q("wideLake").hidden=!s||!_t.following&&!Wo,q("landing").hidden=q("takeoff").hidden=i||!s||_t.following;let r=["Stamp albums","Living room","Window sofa","Family room"].includes(he)&&!hc();q("browseStamps").hidden=!r,q("pickPen").hidden=t||!r,q("ringBell").hidden=he!==Vo,q("playPiano").hidden=t||!["Piano","Family room"].includes(he);let o=nf(),a=hn();q("newYear").hidden=!un||t||i,q("yearLens").textContent=he==="Downtown at night"?"Close-up":"Lower deck",q("yearViews").querySelector("[value=here]").disabled=At||t,q("newYear").classList.toggle("featured",["Space Needle","Deck to downtown","Downtown at night","Terrace"].includes(he)),document.body.classList.toggle("moorage",o),q("homePin").hidden=!o,q("dockWelcome").hidden=!(a||o),q("pierWalk").hidden=!o,q("dockTour").hidden=!a,q("dockTitle").textContent=o?"Eastlake \xB7 Fairview Ave E":"Dox #16",q("dockHint").textContent=o?"16 homes on the dock \xB7 Drag to orbit":"Drag to look \xB7 Tap the door to enter",t&&(q("pickup").hidden=!0),q("tree").hidden=t||he==="Christmas tree",q("portrait").hidden=he!=="Christmas tree"&&he!=="Deck tree",q("portrait").textContent=fr?"Wide view":"Tree portrait",document.body.classList.toggle("verticalPhoto",t&&(fr||Ci&&["Deck tree","Christmas tree"].includes(he))),q("tour").hidden=Ls,q("hall").hidden=Ls||t||Fe?.hallOnly===!0,q("upstairs").hidden=he==="Upstairs"||t,q("kitchen").hidden=he==="Kitchen"||t;let l=t&&Ci&&$n[he]===$n.Kitchen;document.body.classList.toggle("wide",l),l||(document.body.classList.remove("enlarged"),q("photoWrap").scrollLeft=0),q("mode").setAttribute("aria-pressed",String(t)),document.body.classList.toggle("photos",t),q("floors").hidden=!At||t,q("family").hidden=he==="Family room"||t,q("study").hidden=!$n[he],q("study").textContent=Ci?"Blender render":"Original photo",q("front").hidden=t||dr(),q("door").hidden=t||!dr()||!!ht||a,q("door").disabled=!!ht,q("door").textContent=ds?"Close door":"Open door",q("door").setAttribute("aria-pressed",String(ds));let c=S3.includes(he),h=lc.includes(he);q("walk").hidden=t||n||!c&&!h&&!At&&!dr()&&he!=="Buddha"&&!["Dock approach","Fairview dock"].includes(he),q("walk").textContent=c?"Walk onto deck":h?"Walk into kitchen":"Walk inside",q("exterior").hidden=o||t,q("exterior").textContent="Moorage",q("mode").hidden=Ls,q("mode").textContent=t?"Back to 3D":"Saved views",q("time").hidden=t||i,q("reset").hidden=t||n||a,q("hereName").textContent=cc(he),Fu(),q("pad").hidden=t||At,q("hint").textContent=dr()&&!t?"Click the door to open or close \xB7 WASD to walk \xB7 Hold Shift to pan":t?Ci?l?"Tap the panorama to enlarge":he==="Family room"?"Family photograph":"Reference photograph":"Blender render":Vt!=="full"?"Double-click a room to enter":At?"Drag to orbit \xB7 Scroll to zoom":"Drag to look \xB7 WASD or arrows to walk \xB7 Hold Shift to pan",!t&&Gt?q("hint").textContent="Drag to pan \xB7 Click again or press Esc to zoom out":!t&&he===Xa?q("hint").textContent="Tinuviel \xB7 Hunter 41 AC":!t&&he===Ho?q("hint").textContent="Seattle Police \xB7 Harbor Patrol":t&&he===Ho?q("hint").textContent="Seattle Police \xB7 Patrol 2":!t&&he===Go?q("hint").textContent="Kenmore Air \xB7 Lake Union terminal":!t&&he===kn?q("hint").textContent=_t.following||Wo?"Press Esc for the wide view":fs||i?"Lake Union":"Tap a boat to follow it \xB7 Yellow flashes signal a seaplane":he==="Stamp albums"?q("hint").textContent=t?"Select Stamp albums to browse the collection":"Tap a book, pen or notepad \xB7 Drag to look around":!t&&he==="School project"?q("hint").textContent="Tap the sculpture to pick it up \xB7 Drag to look around":!t&&he==="Grinch"?q("hint").textContent="Tap the Grinch to pick him up \xB7 Drag to look around":!t&&he==="Candy dish"?q("hint").textContent="Tap the dish to pick it up \xB7 Drag to look around":!t&&he==="Belize keepsake"?q("hint").textContent="Tap the bird to pick it up \xB7 Drag to look around":he===Vo||!t&&lc.includes(he)?q("hint").textContent=t?"Tap the bell to ring it":"Tap the bell to ring it \xB7 Drag to look around":!t&&he==="Piano"?q("hint").textContent="Select the piano to play \xB7 Drag to look around":!t&&he==="Aurora Bridge"?q("hint").textContent="Click the Aurora Bridge to zoom in \xB7 Drag to look":!t&&he==="Gas Works Park"?q("hint").textContent="Click Gas Works Park to zoom in \xB7 Drag to look":!t&&he===Vi?q("hint").textContent="Floating home on Westlake \xB7 Tap the house to zoom out":!t&&he in vu?q("hint").textContent="Drag to explore the shore \xB7 Scroll to zoom":!t&&["Deck to downtown","Downtown at night","Space Needle"].includes(he)&&(q("hint").textContent="Click the Space Needle to zoom in \xB7 Drag to look"),t&&(q("photo").src=Ci?$n[he]:fr?$n["Tree portrait"]:Un[he],q("photo").alt=he===Vo?"A brass ship\u2019s bell above the green notes. Tap to ring it.":he==="Refrigerator magnets"?"Yay! Science!, Yay! Geeks!, a sea turtle photo, a spotted turtle and a pink owl on the refrigerator":he==="Homework note"?$0:(Ci?"Original photograph of ":Rp()?"View from the deck of ":"Blender render of ")+he)}function yp(n){let e=Ro.indexOf(he);do e=(e+n+Ro.length)%Ro.length;while(Qn?.active&&mr(Ro[e]));yt(Ro[e])}var $u={w:"up",a:"left",s:"down",d:"right",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right"};function x8(n){if(!un||It!=="3d"||!At||Vt==="full")return;let e=new fe(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),t=new Dn;t.setFromCamera(e,Y);let i=Vt==="upper",s=new ni(new I(0,1,0),i?-2.774:0),r=t.ray.intersectPlane(s,new I);if(!r)return;let o=-r.x/.3048,a=-r.z/.3048,l=i?["Upper bath","Shower","Bedroom closet","Upstairs","Primary bedroom","Office bedroom","Living room overlook","iMac desk","Bedroom windows","Terrace"]:["Front door","Entry hall","Family room","Piano","Window sofa","Lake windows","Living room","Dining room","Kitchen","Kitchen passage","Galley","Picture window","Boat at the window","Marina","Union Harbor","Christmas tree","Deck tree","Downstairs hall","Main bath","Office","Deck to downtown"],c=null,h=1/0;for(let p of l){let[d]=dt.cams[p],m=Math.hypot(d[0]-r.x,d[2]-r.z);m<h&&(h=m,c=p)}if(h>3.25)return;let u=L3(o,a,i);yt(c),u&&(Y.position.x=r.x,Y.position.z=r.z),Dt()}function o3(){ht||dr()&&q("door").disabled||(ds=!ds,an(),Dt())}var rn=(n,e,t)=>new I(-n*.3048,t*.3048,-e*.3048),E3=()=>[244,232,220,208,196,184,172,160,148,136,124,112,99,88,77,65,54,43,35,29].map(n=>rn(-5.15,n,5.12));function v8(){if(en.matches)return Ds(!1,!0);yt("Fairview dock");let[,n,e,t,i,s,r]=Lp()[0].keys[0],o=new Mi([Y.position.clone(),...E3(),rn(-4.68,27.7,4.99),rn(-3.89,26.48,4.77),rn(n,e,t)]),a=new $e().setFromEuler(new kt(xe.degToRad(s),xe.degToRad(i),0,"YXZ"));ht={elapsed:0,path:o,arrival:{initial:Y.quaternion.clone(),look:a,fov:r,startFov:Y.fov}},cf(),an(),Dt()}function y8(n){if(n>=44e3||en.matches)return Ds(!1,!0);let{path:e,arrival:t}=ht,i=44e3-n,s=i>2e3?n/43e3:1-i*i/(4e3*43e3),r=xe.smoothstep(n,39600,44e3);Y.position.copy(e.getPointAt(s)),Y.quaternion.slerpQuaternions(t.initial,t.look,r),Y.zoom=xe.lerp(Math.min(1,Y.aspect/.99),kp(),r),Y.fov=xe.lerp(t.startFov,t.fov,r),Y.updateProjectionMatrix(),Dt()}function _8(){let n=us.value,e=he==="Fairview dock",t=e||he==="Dock approach"||he==="Moorage"||he==="Bird\u2019s-eye";yt(e?"Fairview dock":t?"Dock approach":"Front door"),us.value=n;let i=Y.position.clone(),s=t?[rn(-5.04,22.3,4.96),rn(-4.94,19.14,4.87),rn(-4.37,17.43,4.78),rn(-2.8,16.776,4.69),rn(-.04,16.785,4.62),rn(1.85,16.87,4.55)]:[];e&&s.unshift(...E3(),rn(-5.15,26.25,5.12));let r=new Mi([i,...s,rn(2.965,16.605,4.45),rn(3.16,14.884,4.66),rn(3.23,13.3,4.72),rn(3.655,12.57,4.74),rn(4.45,12.33,4.75),rn(5.9,12.32,4.75),rn(7.33,12.11,4.76),rn(8.48,11.21,4.76)]);ht={elapsed:0,path:r,fov:Y.fov,initialZoom:Y.zoom,dock:t,fromShore:e,offset:e?(252.89-26.25)*.3048/r.getLength():0},ds=!t||n>.5,cf(),an(),Dt()}function Dp(n,e=!1){let{dock:t,fromShore:i,offset:s}=ht;ht.elapsed+=n*1e3;let r=ht.arrival?44e3:i?55400:t?11400:5600,o=e?r:Math.max(0,ht.elapsed-260);if(q("duration").style.transform="scaleX("+Math.min(o/r,1)+")",ht.arrival)return y8(o);let a=i?44e3:0,l=en.matches?1:xe.clamp((o-a)/(t?11400:5600),0,1),c=i?l+l*l-l*l*l:l*l*(3-2*l),h=en.matches?1:i?xe.smoothstep(o,0,a):0;Y.position.copy(ht.path.getPointAt(s*(i?en.matches?1:Math.min(1,o/a):0)+(1-s)*c));let u=(d,m)=>xe.smoothstep(c,d,m),p=t?2.826+(i?.315*(1-xe.smoothstep(o,a-3900,a+400)):0)-1.258*u(.135,.371)+1.515*u(.47,.659)-1.506*u(.684,.811)+1.354*u(.845,1):3.042-1.471*u(.318,.637)+1.36*u(.683,1);t&&c>.495&&(ds=!0),Y.rotation.set(-.09+.062*xe.smoothstep(c,.05,.68),p,0,"YXZ"),Y.zoom=xe.lerp(ht.initialZoom,1,t?u(.38,.97):u(.05,.96)),Y.fov=t?ht.fov+(i?17.8*h:0)+24*u(.08,.55)-14.5*u(.775,1):xe.lerp(ht.fov,69,u(.13,.88)),Y.updateProjectionMatrix(),l>=1&&(ht=null,ds=!1,he="Living room",uc.value=he,Y.zoom=1,Y.updateProjectionMatrix(),an()),Dt()}function Lp(n="Primary bedroom"){let e=(r,o)=>{let[a,l,c]=dt.cams[r],h=new kt().setFromQuaternion(new $e().fromArray(l),"YXZ");return[o,-a[0]/.3048,-a[2]/.3048,a[1]/.3048,h.y*180/Math.PI,h.x*180/Math.PI,c*180/Math.PI]},t=[];function i(r,o,a,l=[],c=!1){let h=e(r,a),u=[...l,h];for(let p=1;p<u.length;p++){let d=u[p][4]-u[p-1][4];u[p][4]-=360*Math.round(d/360)}t.push({name:r,cut:c,keys:u,duration:a,total:a+o})}let s=[0,-3.36,24.96,4.6,152.35,-9.1,50];return t.push({name:"Front door",dock:!0,keys:[s],duration:0,total:0}),i("Living room",1.85,12.84,[[...s],[1.2,-3.48,24.78,4.66,148,-8,52],[2.95,-4.46,21.18,4.7,142,-9,62],[4.38,-4.13,17.68,4.66,116,-11,70],[5.92,-1.073,16.85,4.57,113,-13,73],[7.28,1.93,16.89,4.45,149,-11,80],[8.1,3.036,16.47,4.48,177,-5,80],[9.5,3.22,13.16,4.72,147,-5,76],[10.46,4.49,12.32,4.8,95,-4,73],[11.5,6.802,12.08,4.8,127,-4,71]]),t.at(-1).entry=!0,i("Family room",3.3,0,[],!0),i("Kitchen",4.45,3.65,[e("Family room",0)]),i("Kitchen passage",1.45,2.74,[e("Kitchen",0),[1.32,18.96,8.38,4.83,-9,-7,66]]),i("Galley",3.95,8.08,[e("Kitchen passage",0),[1.84,16.94,14.56,4.79,1,-9,66],[3.06,16.94,17.72,4.77,19,-9,68],[4.35,17.078,19.73,4.78,68,-7,68],[5.63,18.573,19.98,4.754,92,-7,68],[6.87,19.65,20.392,4.71,123,-9,67]]),i("Boat at the window",4.45,3.25,[[0,25.048,10.945,4.666,82,-4,62],[1.7,25.135,10.339,4.998,90,-9,63]],!0),i("Christmas tree",5.66,3.47,[[0,21.026,6.114,4.27,142.9,-8.9,48],[1.276,21.226,5.197,3.96,139.3,-7.7,49]],!0),i("Downstairs hall",2.7,5.95,[e("Kitchen passage",0),[1.82,16.94,14.66,4.78,0,-7,67],[3.54,16.982,19.11,4.77,-7,-8,68],[4.81,17.4,21.2,4.77,-33,-9,70]],!0),i("Main bath",3.48,3.22,[e("Downstairs hall",0),[1.47,15.76,22.74,4.76,-23,-8,70],[2.36,15.54,23.83,4.83,-19,-9,68]]),i("Office",3.45,8.12,[e("Main bath",0),[1.72,15.125,22.747,4.78,-54,-8,68],[2.79,13.837,22.687,4.747,-88,-8,68],[4.24,10.826,22.647,4.74,-86,-12,65],[5.24,8.96,22.945,4.67,-85,-16,62],[6.09,8.207,24.201,4.64,-98,-21,63],[7.03,8.787,25.928,4.59,-113,-20,62]]),i("Stair landing",1.1,9.15,[[0,16.724,15.864,4.774,-83,15,68],[1.44,15.22,16.302,4.77,-88,14,68],e("Landing bookcase",2.88),e("Landing bookcase",4.44),[5.33,12.405,16.479,8.111,-80,-16,68],[6.2,11.39,16.458,9.21,-51,-14,68],[7.24,10.416,17.323,9.25,0,2,68],[8.21,10.214,18.852,9.21,57,11,66]],!0),i("Upstairs",3.6,6.96,[e("Stair landing",0),[1.04,11.4,19.547,9.27,88,25,68],[2.8,13.777,19.596,12.09,87,17,68],[3.86,15.22,19.627,13.752,83,4,67],[5.41,16.928,20.31,13.793,92,-5,64]]),i("Office bedroom",3.5,3.85,[[0,12.91,22.81,13.836,-90,-7,67],[1.72,9.493,22.78,13.82,-92,-7,67],[2.87,7.464,22.912,13.55,-127,-8,65]],!0),i("Living room overlook",3.52,3.56,[e("Office bedroom",0),[1.88,6.28,20.421,13.779,-177,-13,60]]),i("iMac desk",3.55,2.88,[[0,6.65,19.317,13.87,-26,-9,64],[1.38,5.81,20.365,13.63,-22,-11,62]],!0),i("Upper bath",3.5,3.33,[[0,11.83,22.858,13.856,5,-16,67],[1.92,11.59,24.594,13.841,33,-15,67]],!0),i("Primary bedroom",4,3.29,[[0,11.88,22.75,13.864,84,-9,65],[1.58,13.97,22.72,13.866,93,-6,65]],!0),i("Terrace",4.6,8.76,[e(n,0),[1.67,17.563,20.789,13.798,125,-8,65],[3.22,18.121,17.293,13.712,130,-8,65],[4.91,20.865,16.46,13.79,158,-7,64],[6.22,21.324,14.361,13.8,171,-9,63],[7.36,21.948,12.487,13.875,170,-11,62]]),t}function C3(n){let e=Math.min(1,Math.max(.57,Y.aspect/1.39));return n==="Boat at the window"||n==="Marina"?Math.min(e,Math.max(.36,Y.aspect*.766)):n==="Office"?Math.min(e,Math.max(.4,Y.aspect*1.04)):e}function M8(n,e){let t=n.keys;if(e>=n.duration)return t[t.length-1];let i=Math.max(0,t.findIndex(c=>c[0]>e)-1),s=t[i],r=t[i+1],o=r[0]-s[0],a=xe.clamp((e-s[0])/o,0,1);function l(c,h){if(c<=0||c>=t.length-1)return 0;let[u,p,d]=[t[c-1],t[c],t[c+1]],m=(p[h]-u[h])/(p[0]-u[0]),y=(d[h]-p[h])/(d[0]-p[0]);return m*y>0?2*m*y/(m+y):0}return s.map((c,h)=>h===0?e:c+(r[h]-c)*a*a*(3-2*a)+o*a*(1-a)*((1-a)*l(i,h)-a*l(i+1,h)))}var Fe=null,oi=null,hn=()=>!!Fe?.chapters[Fe.index]?.dock,fc=()=>!!ht||!!(Fe&&!hn()),hc=()=>Fe?.chapters[Fe.index]?.entry&&Fe.time<10.5,R3=()=>ht?ht.arrival?"Front door":"Living room":Fe.chapters[Fe.index].name,kp=()=>Math.min(1,Math.max(.58,Y.aspect/.65),innerHeight<480?.85:1);function ic(n=!1){if(!hn()||Ri?.held)return;Fe.walkOnly=!n,n&&(oi=null);let[e,t]=Fe.chapters[1].keys,i=new kt().setFromQuaternion(Y.quaternion,"YXZ"),s=xe.radToDeg(i.y);e[4]=s-360*Math.round((s-t[4])/360),e[5]=xe.radToDeg(i.x),e[6]=Y.getEffectiveFOV(),yn.clear(),Jn=xn=null,cn.style.cursor="",gr(1,!1)}function ks(n=!0){!Fe&&!ht||(n&&!hn()&&!oi&&(oi={tour:Fe,journey:ht,active:he,destination:R3()}),Fe=ht=null,yn.clear(),Jn=xn=null,cn.style.cursor="",q("veil").style.opacity=0,an(),Dt())}function a3(){if(!oi||!un)return;let n=oi;oi=null,It="3d",yt(n.active),n.journey?(ht=n.journey,ht.paused=ht.explored=!1,cf(),an(),Dp(0)):(Fe=n.tour,Fe.paused=Fe.walkOnly=!1,gr(Fe.index,!1,Fe.time))}function Bo(){let n=Fe||ht;!fc()||n.paused||Gt||(n.paused=!0,q("veil").style.opacity=0,an())}function _p(){if(!fc())return;let n=Fe||ht;if(!n.paused)return Bo();yn.clear(),Jn=xn=null,n.paused=!1,an(),n.explored&&!en.matches&&q("veil").animate([{opacity:1},{opacity:0}],{duration:330,easing:"ease-out"}),n.explored=!1,Dt()}function cf(){let n=ht||Fe,e=!!ht||n.shortcut||n.walkOnly;q("walkName").textContent=e?"Walking to":n.hallOnly?"Hall walk":"Home tour",q("stopCount").textContent=e?"":n.index+1+" / "+n.chapters.length,q("stopName").textContent=cc(R3()),q("backStop").hidden=e,q("backStop").disabled=n.index===0,q("nextStop").textContent=e?"Skip walk":n.index===n.chapters.length-1?"Finish":"Next";let t=q("stops");t.hidden=e,e||(t.replaceChildren(...n.chapters.map((i,s)=>new Option(s+1+" \xB7 "+cc(i.name),s))),t.value=n.index),q("duration").style.transform="scaleX(0)"}function Mp(n){if(ht){if(n<0)return;Dp(0,!0)}else if(Fe?.shortcut){if(n>0){let e=Fe.chapters.at(-1).name;ks(!1),yt(e)}}else Fe?.walkOnly&&n>0?gr(1,!0):Fe&&gr(Fe.index+n,!0)}function w8(){if(!un)return;ks();let n=lc.includes(he),e=n?"Galley":"Terrace";if(en.matches)return yt(e);let t=Lp(n?"Primary bedroom":he),i=n?t.filter(s=>s.name==="Galley"||he==="Kitchen"&&s.name==="Kitchen passage"):[t.at(-1)];yn.clear(),Jn=null,ht=null,fr=!1,Ci=!1,Fe={index:0,chapters:i.map(s=>({...s,total:s.duration})),time:0,paused:!1,shortcut:!0},gr(0,!1)}function Ds(n=!1,e=!1){if(!un)return;It="3d",yt(n?"Kitchen passage":"Front door");let t=Lp(),i=n?t.filter(s=>["Downstairs hall","Main bath","Office"].includes(s.name)):t;!e&&!n&&(oi=null),Fe={index:0,chapters:i,time:0,paused:!1,walkOnly:e,hallOnly:n},gr(0,!1)}function gr(n,e,t){if(n>=Fe.chapters.length){ks(!1);return}Fe.index=Math.max(n,0);let i=Fe.chapters[Fe.index];he=i.name,uc.value=he,yn.clear(),Jn=xn=null,i.dock&&(Fe.paused=!1,us.value=0,ds=!1),fs=i.name==="Christmas tree"||rf===!0,lf(),Fe.time=t??(e||en.matches?i.duration:0),Fe.explored=!1,i.dock||cf(),an(),P3(0)}function P3(n){let e=Fe.chapters[Fe.index];if(e.dock&&n>0)return;let t=hc();Fe.time+=n,t&&!hc()&&an();let i=Fe.walkOnly&&e.entry&&Fe.time>=e.duration;if(i&&(Fe.time=e.duration),!e.dock&&Fe.time>=e.total){if(Fe.shortcut&&Fe.index===Fe.chapters.length-1){ks(!1),yt(e.name);return}return gr(Fe.index+1,!1)}let[,s,r,o,a,l,c]=M8(e,Fe.time),h=Up(s,r);zo=h!==null&&Math.abs(o-4.7-h)<.8?h:o>11?9.1:0,Y.position.copy(rn(s,r,o)),Y.rotation.set(l*Math.PI/180,a*Math.PI/180,0,"YXZ");let u=C3(e.name);Y.zoom=e.dock?kp():e.entry?xe.lerp(1,u,xe.smoothstep(Fe.time,0,3)):e.name==="Christmas tree"?Math.min(.95,Math.max(.586,Y.aspect*1.04)):u,Y.fov=c,Y.updateProjectionMatrix();let p=e.cut?1-xe.smoothstep(Fe.time,0,.43):0,d=Fe.chapters[Fe.index+1]?.cut?xe.smoothstep(Fe.time,e.total-.37,e.total):0;q("veil").style.opacity=en.matches||Fe.paused?0:Math.max(p,d);let m=Fe.walkOnly&&!e.dock?Fe.time/e.duration:(Fe.index+(e.dock?0:Fe.time/e.total))/Fe.chapters.length;q("duration").style.transform="scaleX("+m+")",i&&ks(),Dt()}function I3(){if(location.hash==="#new-years-eve"&&un){D3(),yt("Downtown at night");return}location.hash==="#hall-walk"&&un?Ds(!0):(!location.hash||location.hash==="#home-tour")&&un?Ds(!1,!0):yt(Ip())}function b8(n){let e=-Y.position.x/.3048,t=-Y.position.z/.3048,i=!At&&Y.position.y<2.52&&e>1.45&&e<4.89&&t>11.35&&t<17.48;if(dr()){let o=!!ht||i;if(q("door").disabled!==o&&(q("door").disabled=o),!ht){let a=i?"Door open":ds?"Close door":"Open door";q("door").textContent!==a&&(q("door").textContent=a)}}let s=ds||i||hc()?1.58825:0;if(Math.abs(s-us.value)<1e-5)return;let r=n*2.77;us.value=en.matches?s:us.value+xe.clamp(s-us.value,-r,r),Dt()}function wp(n){let e=new Dn;e.setFromCamera(new fe(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Y);let t=rn(1.869,14.441,0);e.ray.origin.sub(t).applyAxisAngle(Y.up,-us.value).add(t),e.ray.direction.applyAxisAngle(Y.up,-us.value);let i=e.ray.intersectPlane(new ni(new I(0,0,1),4.4313348),new I);return i&&i.x>-1.396&&i.x<-.573&&i.y>.018&&i.y<2.13}function l3(n){return un&&!At&&It==="3d"&&!hn()&&!Gt?w3(n,Us.sheet):null}function c3(n){return un&&!At&&It==="3d"&&!hn()&&!Gt&&of.hit(n)}function bp(){It==="3d"&&!en.matches&&of.swing(),q0().catch(()=>{q("hint").textContent="Sound unavailable. Check your browser\u2019s audio settings."})}function h3(n){return!Ci&&[Vo,"Homework note",...lc].includes(he)&&Z0(n,q("photo"),dt.cams[he])}function u3(n){return un&&!At&&It==="3d"&&!hn()&&!Gt&&Zi.hit(n)}function f3(n){return un&&It==="3d"&&Vt==="full"&&!hn()&&!_t.following&&um(n,Y,Pt,Wa)}function d3(n){return he===kn&&un&&It==="3d"&&Vt==="full"&&!Ze.isNight.value&&!_t.following?_t.boatAt(n,Y):-1}function sc(n){if(!Gt&&he===Vi&&(!n||n===Vi))return yt("Westlake marinas");if(yn.clear(),cn.style.cursor="",Gt){let{name:e,rotation:t,fov:i,zoom:s}=Gt;he=e,At=y3.includes(he),Y.quaternion.copy(t),Y.fov=i,Y.zoom=s,Y.updateProjectionMatrix(),Gt=Ns=null}else{if(Gt={name:he,rotation:Y.quaternion.clone(),fov:Y.fov,zoom:Y.zoom},n==="Space Needle"){let e=Ze.elevatorHeight.value,t=Y.getEffectiveFOV()>15;(e<38||e>151||t&&(e<76||e>114))&&(Pp=performance.now())}he=n,At=!1,Ns=mm(Y,n),en.matches&&sf()}uc.value=he,zt.enabled=At,an(),Dt()}function sf(){Ns&&(Ns(1/0),Ns=null,Dt())}function D3(){Oo(),Bo(),_t.following&&(_t.release(),Wo=!0),Qn.open()}function S8(){for(let n of[uc,q("jump")])for(let e of n.options)mr(e.value)&&(e.disabled=Qn.active);lf(),an()}function p3(n){if(n==="here")Oo(),Bo(),hf(),sf();else{if(It="3d",yt(n),oc)return;n==="Office bedroom"&&(Y.position.z+=.185),n==="Picture window"&&(Y.position.z+=.09)}Y.lookAt(os(154)),Dt()}var T8={patrol2:"Seattle Police \xB7 Patrol 2",patrol9:"Seattle Police \xB7 Patrol 9",tinuviel:"Tinuviel \xB7 Hunter 41 AC",trawler:"Fairview \xB7 Motor trawler",sloop:"Sloop \xB7 USA 1642",ketch:"Ketch \xB7 Tanbark sails",castOff:"Leaving Kenmore Air \xB7 Lake Union",tieUp:"Arriving at Kenmore Air \xB7 Lake Union",keying:"Pilot radio \xB7 122.9 MHz",lights:"Buoys A\u2013E \xB7 Flashing yellow for 60 seconds",tracking:"Kenmore Air \xB7 Press Esc for the wide view"};function m3(n){fs&&(rf=!1),yt(kn),_t.cue(n),Y.zoom=1,an(),Dt()}function A8(){q("lakeTraffic").onclick=()=>yt(kn),q("sailTinuviel").onclick=()=>yt(Xa),q("watchPatrol").onclick=()=>yt(Ho),q("switchPatrol").onclick=()=>{_t.patrol(Y,_t.unit===2?9:2),an(),Dt()},q("hullDetail").onclick=()=>_t.changeLens(),q("returnPass").onclick=()=>_t.returnPass(Y),q("landing").onclick=()=>m3(!1),q("takeoff").onclick=()=>m3(!0),q("wideLake").onclick=()=>yt(kn),q("newYear").onclick=D3,q("yearLens").onclick=()=>p3(he==="Downtown at night"?"Space Needle":"Downtown at night"),q("yearViews").onchange=e=>{let t=e.target.value;e.target.value="",e.target.blur(),p3(t)},q("zoomOut").onclick=()=>sc(),q("findHome").onclick=()=>sc(Vi),o2(cc,yt,Oo),q("dockTour").onclick=()=>ic(!0),q("resumeTour").onclick=a3,q("continueWalk").onclick=()=>{fc()?(Fe||ht).paused&&_p():a3()},q("stops").onchange=()=>{let e=q("stops"),t=Number(e.value);e.blur(),gr(t,!0)},q("tree").onclick=()=>yt("Christmas tree"),q("tour").onclick=()=>{hn()||Ds(),ic(!0)},q("homePin").onclick=()=>Ds(!1,!0),q("pierWalk").onclick=v8,q("hall").onclick=()=>Ds(!0),q("upstairs").onclick=()=>yt("Upstairs"),q("kitchen").onclick=()=>yt("Kitchen"),q("pause").onclick=_p,q("backStop").onclick=()=>Mp(-1),q("nextStop").onclick=()=>Mp(1),q("exitTour").onclick=()=>ks(),q("ringBell").onclick=bp,q("photo").onpointermove=e=>{q("photo").style.cursor=h3(e)?"pointer":""},q("photo").onclick=e=>{if(h3(e))return bp();if(!document.body.classList.contains("wide"))return;let t=document.body.classList.toggle("enlarged");q("photoWrap").scrollLeft=t?q("photo").width*(he==="Kitchen passage"?.64:he==="Kitchen"?.515:.191)-innerWidth/2:0,q("hint").textContent=t?"Scroll sideways \xB7 Tap to fit":"Tap the panorama to enlarge"},q("next").onclick=()=>yp(1),q("prior").onclick=()=>yp(-1),q("exterior").onclick=()=>yt("Moorage"),q("front").onclick=()=>Ds(!1,!0),q("door").onclick=o3,q("walk").onclick=()=>{if(nf()&&Ds(!1,!0),hn())return ic();if(S3.includes(he)||lc.includes(he))return w8();if(dr()||he==="Buddha"||["Fairview dock","Dock approach"].includes(he)||At&&Vt==="full")return _8();yt(Vt==="upper"?"Primary bedroom":"Lake windows")},window.addEventListener("hashchange",()=>{It==="gallery"&&!Ls&&q("mode").click(),I3()}),q("reset").onclick=()=>Vt!=="full"?r3(Vt):yt(he),q("mode").onclick=()=>{if(_t?.following&&!mr(he)&&yt(kn),Gt&&sc(),ks(),fr=!1,It=It==="3d"?"gallery":"3d",Ci=!1,mr(he)&&un)return yt(he);zt&&(zt.enabled=At&&It==="3d"),ht=null,yn.clear(),an(),Dt()},q("family").onclick=()=>yt("Family room"),q("portrait").onclick=()=>{It==="3d"&&q("mode").click(),Ci=!1,fr=!fr,an()},q("study").onclick=()=>{fr=!1,It==="3d"&&q("mode").click(),Ci=!Ci,an()},q("time").onclick=()=>{_t.following&&yt(kn),fs=!fs,rf=fs,lf(),he===kn&&an()},document.querySelectorAll("[data-floor]").forEach(e=>e.onclick=()=>r3(e.dataset.floor)),document.querySelectorAll("[data-move]").forEach(e=>{e.onpointerdown=t=>{Bo(),e.setPointerCapture(t.pointerId),yn.add(e.dataset.move)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=()=>yn.delete(e.dataset.move)}),cn.ondblclick=x8;let n=null;cn.onclick=()=>{typeof n=="number"?jr.open(n):n&&Us.open(n),n=null},cn.onpointerdown=e=>{if(n=null,!e.isPrimary||e.button!==0){xn=null;return}sf(),xn=[e.clientX,e.clientY],!At&&(Jn=xn,cn.setPointerCapture(e.pointerId))},cn.onpointermove=e=>{if(e.isPrimary){if(!Jn&&!xn){cn.style.cursor=c3(e)||l3(e)!=null||u3(e)||Ri?.hit(e)||hn()&&wp(e)?"pointer":!e.buttons&&d3(e)>=0?"zoom-in":!e.buttons&&f3(e)?Gt||he===Vi?"zoom-out":"zoom-in":"";return}if(xn){let t=e.pointerType==="touch"?10:5;if(Math.hypot(xn[0]-e.clientX,xn[1]-e.clientY)<t)return;xn=null,cn.style.cursor=""}!Jn||At||(Bo(),k3((Jn[0]-e.clientX)*.0035,(Jn[1]-e.clientY)*.0035),Jn=[e.clientX,e.clientY])}},cn.onpointerup=e=>{if(e.isPrimary){if(xn&&Math.hypot(xn[0]-e.clientX,xn[1]-e.clientY)<(e.pointerType==="touch"?10:5)){let t=d3(e),i=t<0&&f3(e),s=l3(e);c3(e)?bp():s!=null?n=s:Ri?.hit(e,!0)?Ri.open():u3(e)?Zi.open():hn()?wp(e)&&ic():t>=0?(_t.watchBoat(t,Y),cn.style.cursor="",an(),Dt()):i?sc(i):(dr()||he==="Dock approach"||he==="Entry hall"||he==="Buddha")&&wp(e)&&o3()}Jn=xn=null}},cn.onpointercancel=cn.onlostpointercapture=e=>{e.isPrimary&&(xn=Jn=null)},cn.addEventListener("wheel",e=>{At||(Bo(),hf(),sf(),Y.zoom=xe.clamp(Y.zoom*Math.exp(-e.deltaY*.001),hn()?.52:.72,3),Y.updateProjectionMatrix(),Dt())},{passive:!0}),window.addEventListener("resize",af),window.addEventListener("blur",()=>{yn.clear(),ac=!1,Jn=xn=null}),window.addEventListener("keydown",e=>{if(q("tools").open||(ac=e.shiftKey,Us?.active||jr?.active||Zi?.active||e.defaultPrevented||Ri?.held||e.target.tagName==="SELECT"||e.metaKey||e.ctrlKey||e.altKey))return;if(e.key==="Escape"&&(_t?.following||Wo)&&!Gt)return yt(kn);if(e.key==="Escape"&&(Gt||he===Vi)&&It==="3d")return sc();if(e.key==="Escape"&&Qn?.active)return Qn.close();if(Fe||ht){if(e.key==="Escape"){ks();return}if(hn()){if(e.key==="PageDown"||["Enter"," "].includes(e.key)&&e.target.tagName!=="BUTTON"){e.preventDefault(),e.repeat||ic();return}if(e.key==="PageUp"){e.preventDefault(),gr(0,!1);return}let i=$u[e.key.toLowerCase()];if(i&&(e.shiftKey||e.key.startsWith("Arrow"))){e.preventDefault(),yn.add(i);return}}if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault(),_p();return}if(e.key==="PageDown"||e.key==="PageUp"){e.preventDefault(),Mp(e.key==="PageDown"?1:-1);return}$u[e.key.toLowerCase()]&&(hn()?ks():Bo())}if(e.key==="Escape"){if(nf())return Ds(!1,!0);It==="gallery"&&!Ls&&q("mode").click();return}(e.key==="PageDown"||e.key==="PageUp")&&yp(e.key==="PageDown"?1:-1);let t=$u[e.key.toLowerCase()];!At&&It==="3d"&&t&&(e.preventDefault(),yn.add(t))}),window.addEventListener("keyup",e=>{ac=e.shiftKey,yn.delete($u[e.key.toLowerCase()])})}var E8=[[.54,18.52,.66,9.82],[5.86,18.45,9.78,14.11],[2.45,4.72,10.91,14.1],[3.16,6.23,11.08,13.67],[2.41,4.09,13.85,15.49],[18.28,19.45,5.86,12.24],[19.2,26.79,5.58,12.36],[19.18,20.2,12.06,12.65],[20.01,22.31,4.31,5.96],[5.99,7.99,13.78,20.64],[1.87,10.28,20.36,28.86],[15.63,17.92,13.77,17.55],[15.99,17.92,17.36,23.44],[16.01,22.13,18.99,20.94],[19.27,22.13,17.38,23.8],[20.47,22.36,23.15,26.16],[9.45,17.92,21.926,23.44],[14.405,16.002,23.21,24.966],[13.639,15.914,24.54,28.7],[-.66,29.03,-3.21,-.52],[-.66,-.42,-1.1,30.5],[-.53,.56,10.82,15.56],[-.6,4.28,15.22,19.3],[-.6,.61,16.74,30.5],[-.66,29.03,30.25,30.52],[28.04,29.11,-1.91,30.49],[26.49,28.37,13.74,30.37],[19.49,28.8,-.86,4.52],[-.6,.38,11.46,13.4]],C8=[[15.73,26.87,15.34,26.36],[15.1,16.1,18.53,20.85],[9.24,16.63,21.87,23.68],[7.76,10.02,21.96,23.55],[.57,8.11,15.22,23.68],[.63,5.26,23.34,29.15],[11.2,12.6,23.43,25.11],[6.9,15.15,24.87,28.9],[10.19,11.94,24.57,25.08],[20.32,22.39,13.41,15.97],[19.76,26.78,5.62,13.88]],R8=[[5.775,13.99,.5,3.923],[13.83,17.78,1.25,8.56],[5.43,10.65,4.19,6.26],[.25,3.47,.41,6.42],[1.325,5.114,6.21,9.54],[17.86,18.62,12.58,14.18],[9.76,13.46,11.4,12.98],[8.87,14.31,12.01,14.39],[13.68,15.47,12.9,14.23],[20.1,21.92,11.62,13.36],[24.23,26.05,11.62,13.36],[23.119,24.813,5.827,7.58],[22.615,24.31,10.013,11.88],[24.81,26.28,7.815,9.534],[1.3,5.18,19.99,27.04],[12.12,13.6,24.47,29.4],[15.886,16.78,24.35,26.84],[26.05,29.43,16.01,28.16],[7.12,12.52,-1.65,-.17]],P8=[[.225,8.5,14.825,18.03],[.22,5.83,26.86,29.6],[2.146,4.91,24.58,27.31],[15.939,18.813,14.842,16.771],[19.37,27.4,17.69,25.43],[24.93,27.03,16.84,17.92],[24.93,27.03,25.17,26.279],[13.52,16.06,25.03,28.52],[6.21,9.01,24.39,29.43],[9.297,11.05,27.047,29.46]],g3=(n,e,t)=>e>=n[0]&&e<=n[1]&&t>=n[2]&&t<=n[3],L3=(n,e,t)=>!t&&n>=-7.43&&n<=-2.98&&e>=-1.51&&e<=282.9?e>253.52?n>=-7.38&&n<=-3.09:!(n>=-3.7&&[4.36,8.9,10.16,18.21,23.01,27.35,29.54,76,111.47,159,203,245].some(i=>Math.abs(e-i)<.86)||n<=-6.72&&[12.28,13.7,17.23,22.1,31.09,54,96.5,139,183,222].some(i=>Math.abs(e-i)<.84)):!t&&n>=-3.72&&n<.45&&e>=15.64&&e<18.04?!0:!(!(t?C8:E8).some(i=>g3(i,n,e))||(t?P8:R8).some(i=>g3(i,n,e))||!t&&Math.hypot(n-1.318,e-15.37)<.72||!t&&Math.hypot(n-26.645,e+.916)<1.79||!t&&Math.hypot(n-23.43,e-8.757)<1.99),Up=(n,e)=>n<9.18||n>15.88||e<15.21||e>20.83||n<9.82&&e<18.29||n>11.16&&Math.abs(e-18.04)<.29?null:4.55+(e<18?-4.55:4.55)*xe.clamp((n-11.4)/3.82,0,1),zo=0,ac=!1;function hf(){_t.following&&(_t.release(),Wo=!0,an()),fc()&&!Gt&&((Fe||ht).explored=!0)}function k3(n,e){if(hf(),Rp()){let i=.174*(Y.fov/8.5)/Y.zoom;n*=i,e*=i}let t=new kt().setFromQuaternion(Y.quaternion,"YXZ");t.y+=n,t.x=xe.clamp(t.x+e,-1.47,1.47),Y.quaternion.setFromEuler(t),Dt()}function I8(n,e=!1){let t=Number(yn.has("right"))-Number(yn.has("left")),i=Number(yn.has("up"))-Number(yn.has("down"));if(!t&&!i)return;if(ac||e){let h=1.25*n/(Math.hypot(t,i)*(Rp()?1:Math.max(1,Y.zoom)));return k3(-t*h,i*h)}hf(),Y.near>.025&&(Y.near=.025,Y.updateProjectionMatrix());let s=Y.getWorldDirection(new I);s.y=0,s.normalize();let r=new I().crossVectors(s,Y.up),o=s.multiplyScalar(i);o.addScaledVector(r,t).normalize().multiplyScalar(n*1.24);let a=Y.position,l=(h,u)=>{let p=-(a.x+h)/.3048,d=-(a.z+u)/.3048,m=Up(p,d),y=zo>4.55?9.1:0;if(m!==null&&Math.abs(zo-m)<.62)y=m;else if(Math.abs(zo-y)>.65||!L3(p,d,y>0))return;zo=y,a.x+=h,a.z+=u};l(o.x,0),l(0,o.z);let c=a.x>.72&&a.x<2.39?xe.clamp((-a.z/.3048-254)*.14,0,2.8):0;a.y=xe.lerp(a.y,(4.78+zo+c)*.3048,Math.min(1,n*13)),Dt()}var en=matchMedia("(prefers-reduced-motion: reduce)"),x3=performance.now(),Sp=0;function Cp(n){if(Ls)return;let e=Math.max(0,(n-x3)*.001);x3=n;let t=Math.min(Fe||ht?.19:.072,e),i=Qn?.active;if(i&&!document.hidden&&Qn.advance(n,Y),Ri?.held||Us?.active){document.hidden||(Us?.active?Us:Ri).paint(t),requestAnimationFrame(Cp);return}if(It==="3d"){if(!document.hidden&&(!en.matches||_t.following)){let r=_t.advance(Math.min(.5,e),Y,en.matches);if(r&&r!=="done"){_t.cut&&!en.matches&&q("veil").animate([{opacity:1},{opacity:0}],{duration:450});let o=T8[r];if(r==="tinuviel"){let a=_t.close?"Full sail":"Hull detail";q("hullDetail").textContent!==a&&(q("hullDetail").textContent=a)}q("hint").textContent!==o&&(q("hint").textContent=o),Dt()}r==="done"&&yt(kn)}if(Ns)Ns(n)||(Ns=null),Dt();else if(!document.hidden&&!q("tools").open&&!jr?.active&&!Zi?.active&&!xn&&!q("pickup").matches(":active")&&!q("stops").matches(":is(:open)")){let r=Fe||ht;hn()||Gt||!r||r.paused?yn.size&&!At&&I8(Math.min(.072,t),hn()||!!Gt):Fe?P3(t):Dp(t)}b8(t),of.update(n)&&Dt()}Ze.elevatorHeight.value=qd(23+(en.matches?0:Math.max(0,n-Pp)*.001));let s=i||he==="Space Needle"||he===kn||he===Go?32:n-M3>65e3?185:49;tf&&It==="3d"&&!document.hidden?(Ze.timer.value=en.matches?0:n*.001,tf=!1,Ep(),Sp=n):!jr?.active&&!Zi?.active&&It==="3d"&&Vt==="full"&&!document.hidden&&(!en.matches||i)&&n-Sp>=s&&(Ze.timer.value=en.matches?0:n*.001,T3(),Sp=n),requestAnimationFrame(Cp)}function U3(n){Ls||(Qn?.close(),Us?.close(),jr?.close(),Zi?.close(),Ri?.restore(),q("pickup").hidden=!0,Ls=!0,un=!1,console.error(n),un||(he=Ip()),It="gallery",q("loading").hidden=!0,q("navigation").hidden=!1,q("error").hidden=!1,yt(he))}function Oo(){Jn=xn=null,yn.clear(),ac=!1,cn.style.cursor=""}async function D8(){A8(),jr=Cm({reduce:en,stop:Oo}),q("browseStamps").onclick=()=>jr.open(),Pt=new cu({canvas:cn,antialias:!0,powerPreference:"high-performance",alpha:!1}),Pt.debug.onShaderError=(l,c,h,u)=>{throw new Error("GL shader: "+l.getShaderInfoLog(h)+" "+l.getShaderInfoLog(u))},cn.addEventListener("webglcontextlost",()=>U3(Error("WebGL context lost"))),i3.textContent="Loading wood, glass and water\u2026";let n=Object.entries({...t8,lights:dt.lights,needle:window.needleDetail||"assets/textures/needle.png",magnetFaces:window.magnetFaces||"assets/textures/magnets.jpg",park:window.parkDetail||"assets/textures/gas-works.jpg",kenmore:window.kenmoreDetail||"assets/textures/kenmore.jpg",west:window.westDetail||"assets/textures/westlake.jpg",aurora:window.auroraDetail||"assets/textures/aurora.jpg"}).map(([l,c])=>xp(l,c));typeof CAPTURE>"u"&&n.push(xp("rooms",window.roomAtlas||"assets/rooms.jpg?v=daylight"));let[e,t,i,s]=await Promise.all([r8(),$r(window.swell),$r(window.transferMap||"assets/transfer.bin",!0),$r(window.daylightMap||"assets/daylight.bin",!0),...n,xp("panorama",$n.Kitchen)]);dt.mats.forEach((l,c)=>{l.name.startsWith("zz ")&&l.extras?.art_gain&&(pr[c]=pr.panorama)}),i3.textContent="Applying light and reflections\u2026",h8(e,t,i,s),of=Y0(Y,vn),w3=km({scene:on,meshes:vn,camera:Y,night:Ze.isNight}),Zi=Gm({camera:Y,meshes:vn,queue:Dt,resize:af,sit:Oo});let r=mp(Pt,on,vn,Ze.sun.value);Ze.sunDepth.value=r.depth,Ze.sunVP.value=r.matrix;let o=mp(Pt,on,vn,Ze.sun.value,!0);Ze.harborDepth.value=o.depth,Ze.harborVP.value=o.matrix;let a=l=>{Ep(),Pt.setRenderTarget(l),Pt.render(rc,Y),Pt.setRenderTarget(null)};Us=H0({camera:Y,renderer:Pt,meshes:vn,stop:Oo,freeze:a,queue:Dt,reduce:en,night:Ze.isNight}),Ri=await a2({scene:on,meshes:vn,camera:Y,renderer:Pt,night:Ze.isNight,reduce:en,data:dt.carving,canvas:cn,repaint:Dt,stopMoving:Oo,freeze:a}),zt=new fu(Y,cn),zt.enablePan=!1,zt.maxPolarAngle=Math.PI*.505,zt.minDistance=6.4,zt.maxDistance=38,zt.addEventListener("change",Dt),Qn=Tm({renderer:Pt,env:Ze,reduce:en,changed:S8}),un=!0,I3(),Ep(),tf=!1,q("navigation").hidden=!1,q("loading").hidden=!0,requestAnimationFrame(Cp)}D8().catch(U3);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
