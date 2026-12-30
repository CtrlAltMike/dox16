import * as T from 'three';
import {cabinGeometry} from './saloon.js';
import {lightField} from './yacht-probes.js';
import {artwork} from './cabin-detail.js';
import fragmentShader from './cabin.glsl';

// The sun passes through the real portlights and hatches. Keep the light
// camera in the boat frame, including when the boat changes course.
export function saloon(night,renderer,finishes,queue){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=1024;
 artwork(canvas.getContext('2d'));
 const print=new T.CanvasTexture(canvas);print.anisotropy=4;
 const size=1024,depth=new T.DepthTexture(size,size);
 depth.compareFunction=T.LessEqualCompare;
 depth.minFilter=depth.magFilter=T.LinearFilter;
 const target=new T.WebGLRenderTarget(size,size,{depthTexture:depth});
 const lens=new T.OrthographicCamera(-3.33,3.33,3.33,-3.33,.1,19);
 const center=new T.Vector3(0,.97,0),direction=new T.Vector3(),sunView=new T.Matrix4();
 const geometry=cabinGeometry();
 const caster=new T.Mesh(geometry,new T.MeshDepthMaterial({side:T.DoubleSide}));
 const mesh=new T.Mesh(geometry,new T.ShaderMaterial({
   vertexColors:true,side:T.DoubleSide,
   uniforms:{...finishes,...lightField('cabin',queue),night,printMap:{value:print},sunDir:{value:direction},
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
 mesh.prepareShadow=()=>{
   direction.set(.26,.63,.84).normalize().applyQuaternion(inverse.copy(mesh.quaternion).invert());
   if(direction.distanceToSquared(prev)<.00019)return;
   prev.copy(direction);
   lens.position.copy(center).addScaledVector(direction,8);
   lens.lookAt(center);lens.updateMatrixWorld();
   sunView.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse);
   const prior=renderer.getRenderTarget();
   renderer.setRenderTarget(target);renderer.render(caster,lens);renderer.setRenderTarget(prior);
 };
 mesh.invalidateShadow=()=>{prev.setScalar(0);target.dispose()};
 return mesh;
}
