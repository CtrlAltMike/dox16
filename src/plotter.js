import * as T from 'three';
import {slip} from './passage.mjs';

// Mount a moving compass card on the curved bowl. North stays fixed in
// lake coordinates as the pedestal turns with the boat.
function compass(){
 const disk=document.createElement('canvas');
 disk.width=disk.height=512;
 const g=disk.getContext('2d');
 g.fillStyle='#101f24';g.fillRect(0,0,512,512);g.translate(256,256);
 g.textAlign='center';g.textBaseline='middle';
 for(let i=0;i<72;i++){
   g.fillStyle=i?'#cee1cf':'#ffcc66';
   if(!(i%6)){
     g.font='bold 37px sans-serif';
     g.fillText(i%18?i*5:['N','E','S','W'][i/18],0,-166);
   }
   g.fillRect(-2,-241,4,i%6?18:36);g.rotate(Math.PI/36);
 }
 const geometry=new T.SphereGeometry(1,48,16,0,2*Math.PI,0,Math.PI/2);
 const {position,uv}=geometry.attributes;
 for(let i=0;i<position.count;i++)uv.setXY(i,.5+.499*position.getZ(i),.5+.499*position.getX(i));
 const map=new T.CanvasTexture(disk);map.anisotropy=4;
 // Reflection of the dodger apertures on the dark glass of the dome.
 const card=new T.Mesh(geometry,new T.ShaderMaterial({
   uniforms:{dial:{value:map}},
   vertexShader:`
     varying vec2 st;
     varying vec3 n,v;
     void main(){
       vec4 pos=modelViewMatrix*vec4(position,1.);
       n=normalMatrix*normal;v=-pos.xyz;st=uv;
       gl_Position=projectionMatrix*pos;
     }`,
   fragmentShader:`
     varying vec2 st;
     varying vec3 n,v;
     uniform sampler2D dial;
     void main(){
       vec3 N=normalize(n),V=normalize(v),r=reflect(-V,N);
       vec3 color=texture2D(dial,st).rgb;
       float edge=pow(1.-max(0.,dot(N,V)),3.);
       float glass=1.-smoothstep(.19,.28,abs(r.y-.24));
       glass*=smoothstep(.45,.51,abs(r.x));
       color+=vec3(.5,.71,.86)*(.11*edge+glass*(.15+.25*edge));
       gl_FragColor=vec4(color,1.);
     }`
 }));
 card.scale.set(.097,.067,.097);card.position.set(-3.76,2.327,0);
 return card;
}

function covers(panel){
 // Printed on the removable grey covers, one on each side of the compass.
 const canvas=document.createElement('canvas');
 canvas.width=512;canvas.height=128;
 const g=canvas.getContext('2d');
 g.fillStyle='#3f454a';g.textAlign='center';g.font='bold 81px Arial';
 g.fillText('GARMIN',256,107);
 g.fillStyle='#397eb8';g.beginPath();g.moveTo(381,40);g.lineTo(403,8);g.lineTo(425,40);g.fill();
 const map=new T.CanvasTexture(canvas);map.anisotropy=4;
 const label=new T.Mesh(new T.PlaneGeometry(.103,.026),
   new T.MeshBasicMaterial({map,alphaTest:.46,toneMapped:false}));
 label.rotation.set(-Math.PI/2,0,-Math.PI/2,'XYZ');
 for(const s of [-1,1]){
   const decal=label.clone();
   decal.position.set(-3.711,2.3095,.236*s);panel.add(decal);
 }
 const pilot=document.createElement('canvas');
 pilot.width=512;pilot.height=128;
 const title=pilot.getContext('2d');
 title.fillStyle='#eee';title.font='bold 82px Arial';title.textAlign='center';
 title.fillText('Raymarine',256,94);
 const logo=new T.Mesh(new T.PlaneGeometry(.107,.027),new T.MeshBasicMaterial({
   map:new T.CanvasTexture(pilot),alphaTest:.45,toneMapped:false
 }));
 logo.rotation.copy(label.rotation);
 logo.position.set(-3.498,2.378,0);
 panel.add(logo);
 label.scale.setScalar(2.21);
 label.rotation.set(0,Math.PI/2,0);label.position.set(-3.462,2.653,0);
 panel.add(label);
}

// North-up detail of the Eastlake shore. Repaint the moving chart only
// while on deck, and keep the last frame at rest in the slip.
export function plotter(){
 const screen=document.createElement('canvas');
 screen.width=512;screen.height=320;
 const g=screen.getContext('2d'),map=new T.CanvasTexture(screen);
 map.colorSpace=T.SRGBColorSpace;
 const mesh=new T.Mesh(new T.PlaneGeometry(.368,.23),new T.MeshBasicMaterial({map,toneMapped:false}));
 mesh.position.set(-3.592,2.65,-.019);
 mesh.rotation.y=-Math.PI/2;
 const card=compass(),panel=new T.Group();
 panel.add(mesh,card);covers(panel);
 let last=-1,docked=false;
 function paint(route,degrees,knots,now){
   card.rotation.y=Math.PI+route.course;
   if(docked&&!route.speed||route.speed&&now-last<.24)return;
   docked=!route.speed;
   last=now;
   g.fillStyle='#0a212b';g.fillRect(0,0,512,320);
   g.save();g.beginPath();g.rect(0,0,303,320);g.clip();
   // Pan with the boat, maintaining a fixed metres-per-pixel scale
   // through both turns at the ends of the reach.
   const x=z=>247-3.35*z,y=a=>161+3.35*(a-route.position.x);
   g.fillStyle='#c5e4ed';g.fillRect(0,0,303,320);
   for(const [offset,color] of [[31,'#97d3e2'],[16,'#79c4da'],[-6,'#f9e3aa']]){
     g.beginPath();g.moveTo(320,-10);
     for(let i=-110;i<=160;i+=4)g.lineTo(x(offset+2.1*Math.cos(.16*i)+3*Math.sin(i*.056)),y(i));
     g.lineTo(320,340);g.fillStyle=color;g.fill();
     g.lineWidth=1.7;g.strokeStyle='#537d88';g.stroke();
   }
   for(let i=-100;i<=150;i+=12){
     g.fillStyle='#806f57';g.fillRect(x(4),y(i),279-x(4),4);
     for(const k of [0,1,2])g.fillRect(x(4)+k*12,y(i)-10,8,24);
   }
   g.fillStyle='#566d72';g.fillRect(284,0,3,320);
   g.fillStyle='#658690';g.font='18px sans-serif';
   for(let i=-100;i<=150;i+=25){
     g.fillRect(0,y(i),303,1);
     g.fillText('·',x(57),y(i+10));g.fillText('·',x(28),y(i+18));
   }
   for(let z=0;z<=75;z+=25)g.fillRect(x(z),0,1,320);
   g.save();g.translate(202,209);g.rotate(-Math.PI/2);
   g.fillStyle='#376d85';g.font='bold 19px sans-serif';g.fillText('EASTLAKE',0,0);g.restore();
   g.fillStyle='#133747';g.font='bold 26px sans-serif';g.fillText('N',20,49);
   g.fillRect(28,59,3,35);
   g.beginPath();g.moveTo(20,67);g.lineTo(29,51);g.lineTo(39,67);g.fill();
   g.fillRect(18,296,67,5);g.fillRect(18,290,3,10);g.fillRect(82,290,3,10);
   g.font='bold 20px sans-serif';g.fillText('20 m',26,284);
   g.fillStyle='#f9ce50';g.strokeStyle='#49351f';g.beginPath();g.arc(x(slip.z),y(slip.x),7,0,Math.PI*2);g.fill();g.stroke();
   g.save();g.translate(x(route.position.z),y(route.position.x));g.rotate(Math.PI+route.course);
   g.setLineDash([9,5]);g.lineWidth=3;g.strokeStyle='#923749';
   g.beginPath();g.moveTo(0,-16);g.lineTo(0,-16-route.speed*36);g.stroke();
   g.setLineDash([]);g.strokeStyle='#ffffff';
   g.beginPath();g.moveTo(0,-19);g.lineTo(12,16);g.lineTo(0,11);g.lineTo(-12,16);
   g.closePath();g.fillStyle='#bc402d';g.fill();g.stroke();g.restore();g.restore();
   g.fillStyle='#a3d3d4';g.font='bold 27px sans-serif';
   g.fillText('COG',326,49);g.fillText('SOG',326,195);
   g.fillStyle='#f1f7dc';g.font='bold 65px sans-serif';g.fillText(degrees,321,120);
   g.fillText(knots,321,261);g.font='26px sans-serif';g.fillText('kn',447,258);
   g.fillStyle='#416a70';g.fillRect(320,144,173,2);
   map.needsUpdate=true;
 }
 return {mesh:panel,paint};
}
