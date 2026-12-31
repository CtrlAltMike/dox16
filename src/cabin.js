import {textilePrint} from './cabin-textiles.js';
import * as T from 'three';
import {cabinGeometry,cupboards,glassZ} from './saloon.js';
import {lightField} from './yacht-probes.js';
import {artwork,screenEdge} from './cabin-detail.js';
import fragmentShader from './cabin.glsl';

// The sun passes through the real portlights and hatches. Keep the light
// camera in the boat frame, including when the boat changes course.
export function saloon(night,renderer,finishes,queue){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=1024;
 artwork(canvas.getContext('2d'));
 const print=new T.CanvasTexture(canvas);print.anisotropy=4;
 const motifs=new T.CanvasTexture(textilePrint());motifs.anisotropy=4;
 const size=1536,depth=new T.DepthTexture(size,size);
 depth.compareFunction=T.LessEqualCompare;
 depth.minFilter=depth.magFilter=T.LinearFilter;
 const target=new T.WebGLRenderTarget(size,size,{depthTexture:depth});
 const lens=new T.OrthographicCamera(-5.63,5.63,5.63,-5.63,.1,19);
 const center=new T.Vector3(0,.97,0),direction=new T.Vector3(),sunView=new T.Matrix4();
 const geometry=cabinGeometry();
 const caster=new T.Mesh(geometry,new T.MeshDepthMaterial({side:T.DoubleSide}));
 const mesh=new T.Mesh(geometry,new T.ShaderMaterial({
   vertexColors:true,side:T.DoubleSide,
   uniforms:{...finishes,...lightField('cabin',queue),night,motifs:{value:motifs},printMap:{value:print},sunDir:{value:direction},
     sunView:{value:sunView},sunDepth:{value:depth}},
   vertexShader:`
     varying vec3 p,N,col,eye;
     varying vec2 coord;
     void main(){
       p=position;N=normal;col=color;coord=uv;
       eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,fragmentShader
 }));
 const prev=new T.Vector3(),inverse=new T.Quaternion();
 const mirrors=reflections(mesh,renderer);
 // Keep clear panels separate from the opaque geometry and the shadow pass.
 const glass=new T.MeshBasicMaterial({
   color:0x9ebfd0,transparent:true,depthWrite:false,opacity:.115,side:T.DoubleSide
 });
 const pane=new T.PlaneGeometry(1,1,64,1);
 const p=pane.attributes.position;
 for(let i=0;i<p.count;i++){
   const [x,h,z]=screenEdge(p.getX(i)+.5);
   p.setXYZ(i,x,p.getY(i)>0?h:.816,z);
 }
 mesh.add(new T.Mesh(pane,glass));
 const panel=new T.PlaneGeometry(.354,.226);
 for(const x of cupboards){
   const window=new T.Mesh(panel,glass);
   window.position.set(x,1.086,glassZ);
   mesh.add(window);
 }
 let previous,lighting,ambient;
 mesh.prepareShadow=station=>{
   direction.set(.26,.63,.84).normalize().applyQuaternion(inverse.copy(mesh.quaternion).invert());
   const changed=direction.distanceToSquared(prev)>=.00019;
   if(changed){
     prev.copy(direction);
     lens.position.copy(center).addScaledVector(direction,8);
     lens.lookAt(center);lens.updateMatrixWorld();
     sunView.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse);
     const prior=renderer.getRenderTarget();
     renderer.setRenderTarget(target);renderer.render(caster,lens);renderer.setRenderTarget(prior);
   }
   const field=mesh.material.uniforms.probes.value;
   if(changed||previous!==station||lighting!==night.value||ambient!==field){
     previous=station;lighting=night.value;ambient=field;
     mirrors.render(station[1],station[2],station[3]);
   }
 };
 mesh.invalidateShadow=()=>{prev.setScalar(0);target.dispose();mirrors.invalidate()};
 return mesh;
}

// Each station has a fixed eye position in the boat frame. Project only
// the active mirror into one shared target, clipping at the mirror plane.
// Turning your head then reuses the reflection, even when the boat heels.
function reflections(mesh,renderer){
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
     camera.projectionMatrix.makePerspective(-width/2-dx,width/2-dx,height/2-offset.y,
       -height/2-offset.y,distance+.003,12);
     camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
     const prior=renderer.getRenderTarget();
     renderer.setRenderTarget(target);renderer.render(subject,camera);renderer.setRenderTarget(prior);
   },
   invalidate(){target.dispose()}
 };
}
