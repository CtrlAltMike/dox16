import * as T from 'three';
import {rooms} from './rooms.js';

// Sample the actual scene once at each station, then integrate the reflection
// lobe across it. Keep this out of the startup path, especially on phones.
const filter = `
uniform samplerCube radiance;
uniform float finish;
varying vec2 uvw;
const float TAU=6.2831853;
void main(){
  vec2 xy=uvw*2.-1.;
  vec3 n=vec3(xy,1.-abs(xy.x)-abs(xy.y));
  if(n.z<0.)n.xy=(1.-abs(n.yx))*sign(n.xy);
  n=normalize(n);
  if(finish==0.){
    gl_FragColor=textureLod(radiance,n,.12);
    return;
  }
  vec3 u=normalize(cross(n,abs(n.z)<.91?vec3(0,0,1):vec3(0,1,0)));
  vec3 v=cross(n,u);
  vec3 result=vec3(0.);
  float weight=0.;
  float a2=pow(finish,4.);
  for(int i=0;i<192;i++){
    float t=(float(i)+.5)/192.;
    float theta=TAU*fract(float(i)*.618034);
    float z=sqrt((1.-t)/(1.+(a2-1.)*t));
    vec3 h=n*z+(u*cos(theta)+v*sin(theta))*sqrt(max(0.,1.-z*z));
    vec3 l=reflect(-n,h);
    float nl=max(0.,dot(l,n));
    float pdf=a2/(12.56637*pow((a2-1.)*z*z+1.,2.));
    float mip=max(0.,.5*log2(256.*256.*6./(12.56637*192.*pdf))-.45);
    vec3 sampleColor=textureLod(radiance,l,mip).rgb;
    result+=nl*sampleColor*sampleColor;
    weight+=nl;
  }
  gl_FragColor=vec4(sqrt(result/weight),1.);
}`;

export async function capture({scene,sky,renderer,env,textures}){
 const cube=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const lens=new T.CubeCamera(.022,900,cube);
 const output=new T.WebGLRenderTarget(384,256,{depthBuffer:false});
 const roughness={value:0};
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{radiance:{value:cube.texture},finish:roughness},
    vertexShader:'varying vec2 uvw;void main(){uvw=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:filter,depthTest:false,depthWrite:false
 }));
 quad.frustumCulled=false;
 const camera=new T.Camera();
 const sheet=document.createElement('canvas');
 sheet.width=4*384;sheet.height=2*rooms.length/4*256;
 const ctx=sheet.getContext('2d',{alpha:false});
 sky.visible=true;
 env.secondary.value=3;
 for(let k=0;k<rooms.length*2;k++){
    const night=Number(k>=rooms.length), i=k%rooms.length;
    env.isNight.value=night;
    env.interior.value=Number(i<8||i===9);
    env.horizon.value=night?textures.night:textures.day;
    lens.position.fromArray(rooms[i][0]);
    lens.update(renderer,scene);
    renderer.setRenderTarget(output);
    renderer.autoClear=false;
    renderer.clear();
    for(let j=0;j<=5;j++){
      const size=256>>j;
      renderer.setViewport(j?256:0,j?256-2*size:0,size,size);
      roughness.value=j/5;
      renderer.render(quad,camera);
    }
    renderer.autoClear=true;
    const pixels=new Uint8ClampedArray(384*256*4);
    renderer.readRenderTargetPixels(output,0,0,384,256,new Uint8Array(pixels.buffer));
    ctx.putImageData(new ImageData(pixels,384,256),k%4*384,Math.floor(k/4)*256);
    renderer.setRenderTarget(null);
    document.getElementById('status').textContent='Capturing room '+(k+1);
    await new Promise(resolve=>requestAnimationFrame(resolve));
 }
 sheet.toBlob(blob=>{
    const link=document.createElement('a');
    link.href=URL.createObjectURL(blob);link.download='rooms.jpg';
    link.textContent='Save room atlas';
    // The viewer's pointer handlers still reference the rest of the page.
    link.style.pointerEvents='auto';
    document.getElementById('status').replaceChildren(link);
 },'image/jpeg',.965);
}
