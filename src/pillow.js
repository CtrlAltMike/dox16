import * as T from 'three';
import {fairyPaper} from './fairy-letter.js';

// In the 3:2 still, the pillow sits at a slight angle to the turned sheet.
// Measure from the image centre so the letterbox bars are never clickable.
export function savedPillowHit(e,image){
 const box=image.getBoundingClientRect();
 const h=Math.min(box.height,box.width/1.5);
 const x=(e.clientX-box.left-box.width/2)/h-.206;
 const y=(e.clientY-box.top-box.height/2)/h+.029-.12*x;
 return Math.abs(x/.12)**1.5+Math.abs(y/.043)**1.5<=1;
}

// Both the case and the piping are part of the same pillow. Use their
// actual silhouettes, including when approaching the bed from the hall.
export function underPillow(meshes,camera,material){
 const pillow=meshes.filter(m=>m.name==='Small bedroom | Pillow');
 const mattress=meshes.find(m=>m.name==='Small bedroom | Twin mattress');
 const room=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent);
 const ray=new T.Raycaster(),bounds=new T.Box3();
 for(const part of pillow)bounds.expandByObject(part);
 const center=bounds.getCenter(new T.Vector3());
 function hit(e){
   const eye=camera.position;
   if(eye.y>2.7||eye.x>-.3||eye.z> -6||eye.z< -9||bounds.distanceToPoint(eye)>3.7)return false;
   ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},camera);
   if(!ray.ray.intersectsBox(bounds))return false;
   return pillow.includes(ray.intersectObjects(room,false)[0]?.object);
 }

 // A loose sheet in millimetres. Put a little curl into the corners.
 const paper=new T.PlaneGeometry(165,198,32,32),points=paper.attributes.position;
 for(let i=0;i<points.count;i++){
   const x=points.getX(i),y=points.getY(i);
   const curl=Math.max(0,(x-y-141)/40);
   points.setZ(i,5*curl*curl+.65*(x/82)**2+.6*(y/99)**2);
 }
 paper.computeVertexNormals();
 const group=new T.Mesh(paper,material);
 const anchor=new T.Vector3(-1.11,.574,-6.394);
 const rotation=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,Math.PI+.62,0,'YXZ'));
 const tucked=group.clone();
 tucked.position.copy(anchor);tucked.quaternion.copy(rotation);
 tucked.scale.setScalar(.001);tucked.visible=false;
 mattress.add(tucked);
 function raise(k,showPaper){
   // Create the high-resolution drawing only on first discovery.
   if((k||showPaper)&&!material.uniforms.ink.value){
     const ink=new T.CanvasTexture(fairyPaper());
     ink.anisotropy=4;material.uniforms.ink.value=ink;
   }
   tucked.visible=showPaper;
   mattress.material.uniforms.pillowLift.value=k;
   for(const part of pillow){
     part.rotation.set(-.24*k,.06*k,.14*k);
     part.position.copy(center).applyQuaternion(part.quaternion).negate().add(center);
     part.position.x+=.04*k;part.position.y+=.36*k;part.position.z-=.036*k;
   }
 }
 return {hit,raise,group,anchor,rotation};
}
