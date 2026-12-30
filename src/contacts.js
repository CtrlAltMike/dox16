import * as T from 'three';
import occlusion from './contacts.glsl';
import resolve from './resolve.glsl';

// Resolve contacts once per camera or lighting change. The animated lake
// keeps using the resulting premultiplied layer, including through glazing.
export function contacts(front){
  front.depthTexture=new T.DepthTexture(front.width,front.height,T.UnsignedIntType);
  const field=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const lit=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const uniforms={
    colorMap:{value:front.texture},depthMap:{value:front.depthTexture},
    fieldMap:{value:field.texture},lens:{value:new T.Vector4()},texel:{value:new T.Vector2()}
  };
  const vertexShader=`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`;
  const plane=new T.PlaneGeometry(2,2);
  const pass=fragmentShader=>{
     const quad=new T.Mesh(plane,new T.ShaderMaterial({
       vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false
     }));
     quad.frustumCulled=false;
     return quad;
  };
  const shadows=pass(occlusion),composite=pass(resolve);
  return {texture:lit.texture,release(){field.dispose();lit.dispose()},render(renderer,camera){
    const {width:w,height:h}=front;
    field.setSize(Math.ceil(w/2),Math.ceil(h/2));
    lit.setSize(w,h);
    const m=camera.projectionMatrix.elements;
    uniforms.lens.value.set(2/m[0],2/m[5],1/camera.near,1/camera.far);
    uniforms.texel.value.set(1/w,1/h);
    renderer.setRenderTarget(field);
    renderer.render(shadows,camera);
    renderer.setRenderTarget(lit);
    renderer.render(composite,camera);
    renderer.setRenderTarget(null);
  }};
}
