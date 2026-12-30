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
   g.fillStyle='#88cbd6';g.fillRect(0,0,303,320);
   g.fillStyle='#e5d6ac';g.fillRect(252,0,52,320);
   const x=z=>240-2.86*z,y=x=>139+2.86*x;
   for(const [a,z,width] of [[-39,0,6],[-25,-4,13],[-3,1,13],[7,1,7],[27,1,21],[51,3,18]]){
     g.fillStyle='#e7dfc5';g.fillRect(x(z),y(a-width/2),255-x(z),width*2.86);
     g.fillStyle='#958c75';g.fillRect(x(z),y(a),255-x(z),3);
   }
   g.strokeStyle='#34808a';g.lineWidth=2;g.setLineDash([6,6]);
   g.strokeRect(92,-20,76,360);g.setLineDash([]);
   g.fillStyle='#133747';g.font='bold 26px sans-serif';g.fillText('N',20,49);
   g.fillRect(28,59,3,35);
   g.beginPath();g.moveTo(20,67);g.lineTo(29,51);g.lineTo(39,67);g.fill();
   g.fillStyle='#f9ce50';g.strokeStyle='#49351f';g.beginPath();g.arc(x(slip.z),y(slip.x),7,0,Math.PI*2);g.fill();g.stroke();
   g.save();g.translate(x(route.position.z),y(route.position.x));g.rotate(Math.PI+route.course);
   g.beginPath();g.moveTo(0,-19);g.lineTo(12,16);g.lineTo(0,11);g.lineTo(-12,16);
   g.closePath();g.fillStyle='#bc402d';g.fill();g.stroke();g.restore();
   g.fillStyle='#a3d3d4';g.font='bold 27px sans-serif';
   g.fillText('COG',326,49);g.fillText('SOG',326,195);
   g.fillStyle='#f1f7dc';g.font='bold 65px sans-serif';g.fillText(degrees,321,120);
   g.fillText(knots,321,261);g.font='26px sans-serif';g.fillText('kn',447,258);
   g.fillStyle='#416a70';g.fillRect(320,144,173,2);
   map.needsUpdate=true;
 }
 return {mesh,paint};
}
