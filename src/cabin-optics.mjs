import * as T from 'three';

// Project onto the sunward port's sloping liner so even the top and
// bottom edges stay fixed on the depth grid as the sun sweeps the cabin.
// Blend back to a horizontal grid when the sun is ahead or astern.
export function cabinSun(){
 const lens=new T.OrthographicCamera(-6.4,6.4,3.2,-3.2,.1,5);
 // A small skew prevents an entire row of samples crossing a hatch
 // edge at once. X is forward and positive Z points to starboard.
 const base=lens.projectionMatrix.clone().multiply(new T.Matrix4().makeShear(.123,0,-.123,0,0,0));
 const shear=new T.Matrix4(),port=new T.Matrix4();
 const height=2;
 lens.position.y=1.61+height;
 lens.rotation.x=-Math.PI/2;
 lens.updateMatrixWorld();
 const direction=new T.Vector3(),view=new T.Matrix4();
 const inverse=new T.Quaternion(),world=new T.Vector3(.26,.63,.84).normalize(),next=new T.Vector3();
 function align(orientation){
   next.copy(world).applyQuaternion(inverse.copy(orientation).invert());
   if(direction.equals(next))return false;
   direction.copy(next);
   const x=-direction.x/direction.y,y=direction.z/direction.y;
   shear.set(1,0,x,x*height, 0,1,y,y*height, 0,0,1,0, 0,0,0,1);
   // After the first shear, f = (Y - 1.61)*y - Z is constant on a ray.
   // Its intersection height above the port centre is
   // (sign(y)*f + 1.44) / (abs(y) + .52), from the liner in saloon.js.
   const side=Math.sign(y),k=T.MathUtils.smoothstep(Math.abs(y),.7,1.14);
   const g=k/(Math.abs(y)+.52);
   port.set(1,-x*g*side,0,-x*g*1.44, 0,1-k+1.5*g,0,1.5*side*g*1.44,
     0,0,1,0, 0,0,0,1);
   lens.projectionMatrix.multiplyMatrices(base,port).multiply(shear);
   lens.projectionMatrixInverse.copy(lens.projectionMatrix).invert();
   view.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse);
   return true;
 }
 return {lens,direction,view,align};
}

// The mirror aperture is measured at the glass, not at the slightly
// deeper clipping plane. Scale all four edges to preserve the reflected ray.
function mirrorFrustum(camera,distance,dx,dy,width,height){
 const near=distance+.003,scale=near/distance;
 camera.projectionMatrix.makePerspective((-width/2-dx)*scale,(width/2-dx)*scale,
   (height/2-dy)*scale,(-height/2-dy)*scale,near,12);
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}

// Each station has a fixed eye position in the boat frame. Project only
// the active mirror into one shared target, clipping at the mirror plane.
// Turning your head then reuses the reflection, even when the boat heels.
export function vanityMirrors(mesh,renderer){
 const target=new T.WebGLRenderTarget(512,384);
 const camera=new T.PerspectiveCamera(),subject=new T.Mesh(mesh.geometry,mesh.material);
 const surface=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({
   map:target.texture,side:T.DoubleSide,toneMapped:false
 }));
 // Both mirrors in the aft head share a plane. Crop two apertures
 // from the same off-axis view to keep the reflections in register.
 const round=new T.Mesh(new T.CircleGeometry(.083,40),surface.material);
 round.position.set(-1.373,1.147,1.696);
 const combined=new T.PlaneGeometry(.424,.419);
 const left=-1.981-.212,span=-1.373+.083-left;
 for(const [panel,x,y] of [[combined,-1.981,1.092],[round.geometry,-1.373,1.147]]){
   const {position,uv}=panel.attributes;
   for(let i=0;i<uv.count;i++)uv.setXY(i,(x+position.getX(i)-left)/span,
     .5+(y-1.092+position.getY(i))/.419);
 }
 const single=surface.geometry;
 round.visible=surface.visible=false;
 mesh.add(surface,round);
 const v=new T.Vector3(),offset=new T.Vector3(),normal=new T.Vector3();
 return {
   render(x,y,z){
     const aft=x< -2.61;
     round.visible=x< -1.9&&z>.8&&!aft;
     surface.visible=aft||x>1.955||round.visible;
     if(!surface.visible)return;
     if(aft)surface.position.set(-2.694,1.149,-.439);
     else if(x>1.955)surface.position.set(2.982,1.092,.757);
     else surface.position.set(-1.981,1.092,1.696);
     const width=aft?.615:round.visible?span:.804,height=aft?.565:.419;
     surface.geometry=round.visible?combined:single;
     if(round.visible)surface.scale.setScalar(1);
     else surface.scale.set(width,height,1);
     surface.rotation.y=aft?Math.PI/2:0;
     normal.set(aft?1:0,0,aft?0:1);
     offset.set(x,y,z).sub(surface.position).reflect(normal);
     const distance=offset.dot(normal),dx=aft?-offset.z:offset.x-(round.visible?(span-.424)/2:0);
     camera.position.copy(surface.position).add(offset);
     camera.lookAt(v.copy(camera.position).sub(normal));
     mirrorFrustum(camera,distance,dx,offset.y,width,height);
     const prior=renderer.getRenderTarget();
     renderer.setRenderTarget(target);renderer.render(subject,camera);renderer.setRenderTarget(prior);
   },
   invalidate(){target.dispose()}
 };
}
