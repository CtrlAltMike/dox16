import * as T from 'three';
import {volumes} from './stamps.js';
import {padCenter,pens,nibAt} from './stationery.js';

// The exported stack shares meshes with stationery on both shelves of
// the table. Centers, top heights, angle in plan and binding material IDs.
const boards=[
 [-1.96485,-1.60778,.59894,.079,76],
 [-1.98530,-1.62070,.56590,-.022,70],
 [-1.97819,-1.61568,.53249,.068,12],
 [-1.98318,-1.61722,.49927,-.010,86],
 [-1.99426,-1.61930,.46604,.101,96]
];
const thickness=.0285,base=.42854;
const top=i=>base+(5-i)*thickness;
const albumBox=new T.Box3(new T.Vector3(-2.18,.427,-1.79),new T.Vector3(-1.78,.62,-1.44));

function arrange(scene,meshes){
 for(const m of [...meshes]){
   if(m.name!=='Family | Books and stationery')continue;
   const id=m.material.uniforms.id.value,index=boards.findIndex(v=>v[4]===id);
   if(index<0&&id!==91)continue;
   const g=m.geometry,p=g.attributes.position,v=new T.Vector3();
   const volume=new Int8Array(p.count).fill(-1);
   for(let i=0;i<p.count;i++){
     v.fromBufferAttribute(p,i);
     if(!albumBox.containsPoint(v))continue;
     // Heights midway between the page blocks, before resizing.
     const j=index>=0?index:[.5625,.5293,.4962,.4631,0].findIndex(h=>v.y>h);
     volume[i]=j;
     if(j===2){v.x-=.009;v.z-=.022}
     const [x,z,y,a]=boards[j];
     const u=(v.z-z)*Math.cos(a)-(v.x-x)*Math.sin(a);
     // Thin, slightly narrower stockbooks, resting flat on the one below.
     p.setXYZ(i,v.x+.087*u*Math.sin(a),top(j)+(v.y-y)*thickness/.0375,v.z-.087*u*Math.cos(a));
   }
   g.computeBoundingSphere();
   // Keep the room's baked lighting, changing only the book faces. The
   // same card and paper also appear on the table outside this stack.
   const groups=Array.from(boards,()=>[]),outside=[];
   const idx=g.index.array;
   for(let i=0;i<idx.length;i+=3){
     const target=groups[volume[idx[i]]]||outside;
     target.push(idx[i],idx[i+1],idx[i+2]);
   }
   g.setIndex(outside);
   for(const [j,faces] of groups.entries()){
     if(!faces.length)continue;
     const paper=id===91;
     const color=new T.Color(paper?(volumes[j].dark?'#383842':'#f7f5ef'):volumes[j].cloth);
     if(!paper&&j===0)color.multiplyScalar(.72);
     const geo=new T.BufferGeometry();
     for(const [name,attr] of Object.entries(g.attributes))geo.setAttribute(name,attr);
     geo.setIndex(faces);
     const old=m.material;
     // Finish 94 uses the tour's leather grain and grazing highlights.
     const mat=new T.ShaderMaterial({vertexShader:old.vertexShader,fragmentShader:old.fragmentShader,side:old.side,
       uniforms:{...old.uniforms,base:{value:new T.Vector3(...color)},id:{value:paper?91:94},
         rough:{value:paper?.78:.59},cloth:{value:0}}});
     const book=new T.Mesh(geo,mat);
     book.name=paper?'Album | Leaves':'Album | Binding';
     book.userData={group:m.userData.group,volume:j};
     scene.add(book);meshes.push(book);
   }
 }
}
export function albumsView(){
 const eye=new T.Vector3(-2.465,.922,-2.18);
 const camera=new T.PerspectiveCamera();
 camera.position.copy(eye);
 camera.lookAt(-2.058,.469,-1.628);
 return [eye.toArray(),camera.quaternion.toArray(),T.MathUtils.degToRad(43)];
}

function emblem(c,x,y,size){
 c.save();c.translate(x,y);c.scale(size/100,size/100);
 c.lineWidth=3.2;c.strokeRect(-50,-50,100,100);
 c.beginPath();
 for(let i=0;i<24;i++){
   const a=Math.PI*i/12,r=i%2?34:i%6?39:52;
   c.lineTo(r*Math.cos(a),r*Math.sin(a));
 }
 c.closePath();c.stroke();
 c.fill(new Path2D('M0 -30L6 -6 30 0 6 6 0 30 -6 6 -30 0 -6 -6Z'));
 c.restore();
}
function tooling(cover,night){
 const label=document.createElement('canvas');
 label.width=cover?900:1200;label.height=cover?1200:96;
 const c=label.getContext('2d');
 c.strokeStyle=c.fillStyle='#ffcf62';
 if(cover){
   for(const x of [303,313])c.fillRect(x,0,5,1200);
   emblem(c,154,1027,78);
   const groove=c.createLinearGradient(22,0,53,0);
   for(const [t,color] of [[0,'#0000'],[.4,'#2c0c0080'],[.59,'#ffffff24'],[1,'#fff0']])groove.addColorStop(t,color);
   c.fillStyle=groove;c.fillRect(22,0,31,1200);
 }else{
   for(const x of [13,302,596,890,1160]){
     c.fillRect(x,0,5,96);c.fillRect(x+24,0,5,96);
   }
   emblem(c,1030,48,67);
 }
 const image=new T.CanvasTexture(label);image.anisotropy=8;
 return new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{image:{value:image},night},
   vertexShader:`varying vec2 st; varying vec3 view;
     void main(){
       st=uv;vec4 p=modelViewMatrix*vec4(position,1.);
       view=transpose(normalMatrix)*p.xyz;
       gl_Position=projectionMatrix*p;
     }`,
   fragmentShader:`varying vec2 st;varying vec3 view;uniform sampler2D image;uniform float night;
     void main(){
       vec4 t=texture2D(image,st);
       float glint=.5+.5*sin(st.x*8.+st.y*5.+normalize(view).x*14.);
       vec3 foil=mix(vec3(.88,.59,.17),vec3(1.,.935,.63),glint);
       vec3 paint=mix(t.rgb,foil,smoothstep(.04,.14,t.r-t.b));
       gl_FragColor=vec4(paint*mix(vec3(1.),vec3(.83,.56,.33),night),t.a);
     }`
 });
}

export function bindAlbums({scene,meshes,night,camera}){
 arrange(scene,meshes);
 const cover=tooling(true,night),spine=tooling(false,night);
 boards.forEach(([x,z,,a],i)=>{
   const y=top(i);
   const face=new T.Mesh(new T.PlaneGeometry(.242,.332),cover);
   face.position.set(x,y+.0003,z);
   face.rotation.set(-Math.PI/2,-Math.PI/2-a,0,'YXZ');
   const edge=new T.Mesh(new T.PlaneGeometry(.33,thickness*.935),spine);
   edge.position.set(x+.12545*Math.sin(a),y-thickness*.5,z-.12545*Math.cos(a));
   edge.rotation.y=Math.PI-a;
   for(const obj of [face,edge]){
     obj.name='Album | Gold tooling';obj.userData.group=7;
     scene.add(obj);meshes.push(obj);
   }
 });
 const ray=new T.Raycaster();
 const tableBox=albumBox.clone().expandByPoint(new T.Vector3(-2.46,.42,-1.84));
 const center=new T.Vector2(),q=new T.Vector3();
 const targets=Object.entries(pens).map(([name,pen])=>({
    name,a:nibAt(pen),b:nibAt(pen).add(new T.Vector3(Math.sin(pen.angle),0,Math.cos(pen.angle)).multiplyScalar(.144))
 }));
 targets.push({name:'pad',a:padCenter,b:padCenter});
 function screen(p){
    q.copy(p).project(camera);
    return new T.Vector2((q.x+1)*innerWidth/2,(1-q.y)*innerHeight/2);
 }
 // Test the nearest opaque hit so taps cannot go through other objects.
 const interior=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent);
 return (e,sheet)=>{
   if(camera.position.y>3.4||tableBox.distanceToPoint(camera.position)>5.5)return null;
   ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},camera);
   if(!ray.ray.intersectsBox(tableBox))return null;
   const first=ray.intersectObjects(interior,false)[0],hit=first?.object;
   if(!hit)return null;
   if(hit.userData.stationery)return hit.userData.stationery;
   if(hit.userData.volume!=null)return hit.userData.volume;
   // Expand the very narrow pens on bare wood only. A finger near both
   // barrels selects the closer one. Never reach through a book or wall.
   if(hit.name!=='Family | Coffee table')return null;
   if(sheet.visible&&ray.intersectObject(sheet,false)[0]?.distance<first.distance)return 'sheet';
   const tap=center.set(e.clientX,e.clientY);
   let best=e.pointerType==='touch'?19:7,pick=null;
   for(const {a,b,name} of targets){
     const start=screen(a),line=screen(b).sub(start);
     const t=T.MathUtils.clamp(tap.clone().sub(start).dot(line)/(line.lengthSq()||1),0,1);
     const dist=tap.distanceTo(start.addScaledVector(line,t));
     if(dist<best){best=dist;pick=name}
   }
   return pick;
 };
}
