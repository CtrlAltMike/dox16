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
  // Fit the outer moorings as well as the apartments into one atlas.
  const half=harbor?39.5:10;
  const camera=new T.OrthographicCamera(-half,half,half,-half,.1,harbor?150:50);
  const center=harbor?new T.Vector3(-86.8,4,-34):new T.Vector3(-4.35,1.6,-4.2);
  camera.position.copy(center).addScaledVector(sun,harbor?75:24);
  camera.lookAt(center);camera.updateMatrixWorld();
  const shader=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide});
  // Remember the original casters. A graphics reset can happen while a
  // cutaway floor is hidden or a collectible is in the visitor's hand.
  const casters=new Set(meshes.filter(m=>m.visible&&!m.material.transparent&&m.userData.group!==19&&
    (!harbor||m.userData.group===21)));
  function render(){
    const visible=scene.children.map(m=>m.visible);
    for(const m of scene.children)m.visible=casters.has(m);
    scene.overrideMaterial=shader;
    try{
      renderer.setRenderTarget(target);
      renderer.render(scene,camera);
    }finally{
      renderer.setRenderTarget(null);
      scene.overrideMaterial=null;
      scene.children.forEach((m,i)=>{m.visible=visible[i]});
    }
  }
  return {depth,render,release:()=>target.dispose(),
    matrix:new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)};
}
