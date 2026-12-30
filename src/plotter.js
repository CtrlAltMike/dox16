import * as T from 'three';
import {slip} from './passage.mjs';

// North-up detail of the Eastlake shore. One small canvas, updated only
// while the instrument face is visible to the person at the wheel.
export function plotter(){
 const screen=document.createElement('canvas');
 screen.width=512;screen.height=320;
 const g=screen.getContext('2d'),map=new T.CanvasTexture(screen);
 map.colorSpace=T.SRGBColorSpace;
 const mesh=new T.Mesh(new T.PlaneGeometry(.331,.205),new T.MeshBasicMaterial({map,toneMapped:false}));
 mesh.position.set(-3.821,2.39,.514);
 mesh.rotation.y=-Math.PI/2;
 let last=-1;
 function paint(route,degrees,knots,now){
   if(now-last<.24)return;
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
 return {mesh,paint};
}
