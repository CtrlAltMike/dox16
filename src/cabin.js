import {slider} from './companionway.js';
import {textilePrint} from './cabin-textiles.js';
import * as T from 'three';
import {cabinGeometry,cupboards,glassZ,stemware} from './saloon.js';
import {lightField} from './yacht-probes.js';
import {artwork,screenEdge} from './cabin-detail.js';
import {cabinSun,vanityMirrors} from './cabin-optics.mjs';
import fragmentShader from './cabin.glsl';

// The sun passes through the real portlights and hatches. Keep the light
// camera in the boat frame, including when the boat changes course.
export function saloon(night,renderer,finishes,queue){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=1024;
 artwork(canvas.getContext('2d'));
 const print=new T.CanvasTexture(canvas);print.anisotropy=4;
 const motifs=new T.CanvasTexture(textilePrint());motifs.anisotropy=4;
 const width=2048,height=1024,depth=new T.DepthTexture(width,height);
 depth.compareFunction=T.LessEqualCompare;
 depth.minFilter=depth.magFilter=T.LinearFilter;
 const target=new T.WebGLRenderTarget(width,height,{depthTexture:depth});
 const {lens,direction,view:sunView,align}=cabinSun();
 const geometry=cabinGeometry();
 const caster=new T.Mesh(geometry,new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false}));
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
 const mirrors=vanityMirrors(mesh,renderer);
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
 // Clear hanging stemware shares the transparent pass with the locker
 // glass. Keep the curved rims visible against the teak behind them.
 const profile=[[0,.002],[.039,0],[.039,.004],[.005,.009],[.003,.059],
   [.006,.066],[.019,.069],[.033,.076],[.039,.092],[.039,.117],
   [.033,.145],[.032,.151],[.03,.151],[.031,.145],[.037,.117],
   [.037,.092],[.031,.078],[.018,.071],[0,.069]];
 const goblet=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,-h)),28);
 const rim=new T.TorusGeometry(.031,.0015,6,28);
 const crystal=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{night},
   vertexShader:`
     varying vec3 N,V;
     void main(){
       vec4 p=modelViewMatrix*vec4(position,1.);
       V=-p.xyz;N=normalMatrix*normal;
       gl_Position=projectionMatrix*p;
     }`,
   fragmentShader:`
     varying vec3 N,V;
     uniform float night;
     void main(){
       vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
       float edge=pow(1.-abs(dot(n,v)),3.);
       float stripe=1.-smoothstep(.03,.08+fwidth(r.x),abs(abs(r.x)-.72));
       vec3 tint=mix(vec3(.84,.91,.97),vec3(.86,.68,.45),night);
       gl_FragColor=vec4(tint*(1.-.39*night),.036+.43*edge+.14*stripe);
     }`
 });
 for(const x of stemware){
   const cup=new T.Mesh(goblet,crystal);
   cup.position.set(x,1.21,-1.435);
   const lip=new T.Mesh(rim,crystal);
   lip.rotation.x=Math.PI/2;lip.position.y=-.15;
   cup.add(lip);mesh.add(cup);
 }
 const slide=slider(geometry,geometry.userData.hatch);
 mesh.slideHatch=value=>{if(slide(value))direction.setScalar(0)};
 let previous,lighting,ambient;
 mesh.prepareShadow=station=>{
   // Even a fraction of a degree moves the patch visibly across the table.
   // At night the direct beam is off. Still allocate the depth map on
   // first use and after a graphics reset, even if the sun hasn't moved.
   const changed=(!night.value||!direction.lengthSq())&&align(mesh.quaternion);
   if(changed){
     const prior=renderer.getRenderTarget();
     renderer.setRenderTarget(target);renderer.render(caster,lens);renderer.setRenderTarget(prior);
   }
   const field=mesh.material.uniforms.probes.value;
   if(changed||previous!==station||lighting!==night.value||ambient!==field){
     previous=station;lighting=night.value;ambient=field;
     mirrors.render(station[1],station[2],station[3]);
   }
 };
 mesh.invalidateShadow=()=>{direction.setScalar(0);target.dispose();mirrors.invalidate()};
 return mesh;
}
