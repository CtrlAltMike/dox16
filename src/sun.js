import * as T from 'three';

// Small, fixed sun camera for the dock, tender and surrounding water.
// Render once, independent of the eye. The house interior still uses
// the precomputed light and its higher resolution receiver maps.
export function sunMap(renderer,scene,meshes,sun,harbor=false){
  const width=2048;
  const target=new T.WebGLRenderTarget(width,width,{depthBuffer:true});
  const depth=new T.DepthTexture(width,width,T.UnsignedIntType);
  depth.compareFunction=T.LessEqualCompare;
  depth.minFilter=depth.magFilter=T.LinearFilter;
  target.depthTexture=depth;
  const half=harbor?36:10;
  const camera=new T.OrthographicCamera(-half,half,half,-half,.1,harbor?124:50);
  const center=harbor?new T.Vector3(-86.8,8,-54):new T.Vector3(-4.35,1.6,-4.2);
  camera.position.copy(center).addScaledVector(sun,harbor?62:24);
  camera.lookAt(center);camera.updateMatrixWorld();
  const shader=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
  const hidden=meshes.filter(m=>m.visible&&(m.material.transparent||m.userData.group===19||
    (harbor&&m.userData.group!==21)));
  for(const m of hidden)m.visible=false;
  scene.overrideMaterial=shader;
  renderer.setRenderTarget(target);
  renderer.render(scene,camera);
  renderer.setRenderTarget(null);
  scene.overrideMaterial=null;
  for(const m of hidden)m.visible=true;
  shader.dispose();
  return {depth,matrix:new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)};
}
