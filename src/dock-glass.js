import * as T from 'three';

// The south wall faces +X. Each bank of windows has its own setback.
// Use the entire opening as the near plane of a camera on the other
// side of the glass. Both sashes then share one continuous reflection.
export function dockGlass(){
  const panes=[];
  const range=10; // metres, beyond this use the existing pier light probe
  const camera=new T.PerspectiveCamera();
  camera.rotation.y=-Math.PI/2;
  const frustum=new T.Frustum(),clip=new T.Matrix4();

  function register(geometry,glass){
    geometry.computeBoundingBox();
    const box=geometry.boundingBox;
    const {min,max}=box;
    const width=max.z-min.z,height=max.y-min.y;
    const scale=Math.min(768,1280/Math.max(width,height));
    const target=new T.WebGLRenderTarget(Math.round(width*scale),Math.round(height*scale),{
      generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
    });
    const uv=new T.Vector4(min.z,min.y,1/width,1/height);
    const texture={value:null};
    panes.push({box,target,texture,eye:new T.Vector3(),night:null});
    return new T.ShaderMaterial({
      vertexShader:glass.vertexShader,fragmentShader:glass.fragmentShader,
      side:glass.side,transparent:true,depthWrite:false,defines:{DOCK_GLASS:1,PIER_RANGE:range.toFixed(1)},
      uniforms:{...glass.uniforms,pierView:texture,pierUV:{value:uv}}
    });
  }

  function render(renderer,scene,sky,env,view){
    const p=view.position;
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse));
    for(const pane of panes){
      const {box,target,texture,eye}=pane;
      const {min,max}=box;
      const d=p.x-max.x;
      if(d<=.001||box.distanceToPoint(p)>=range||!frustum.intersectsBox(box))continue;
      // Turning or zooming from the same dock mark needs no redraw.
      if(eye.equals(p)&&pane.night===env.isNight.value)continue;
      camera.position.set(max.x-d,p.y,p.z);
      camera.updateMatrixWorld();
      camera.projectionMatrix.makePerspective(min.z-p.z,max.z-p.z,max.y-p.y,min.y-p.y,d,view.far);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      texture.value=null;
      sky.visible=true;
      env.secondary.value=1;
      renderer.setRenderTarget(target);
      renderer.render(scene,camera);
      renderer.setRenderTarget(null);
      env.secondary.value=0;
      sky.visible=false;
      texture.value=target.texture;
      eye.copy(p);
      pane.night=env.isNight.value;
    }
  }
  function invalidate(){
    for(const pane of panes){
      pane.target.dispose();
      pane.night=null;
      pane.texture.value=null;
    }
  }
  return {register,render,invalidate};
}
