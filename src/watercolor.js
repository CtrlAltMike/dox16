import * as T from 'three';

// Above the daybed, midway between the window wall and the overlook trim.
// Local right and out point toward -X and -Z respectively.
export function watercolor(wall,mats,image){
  const cx=-.875,cy=4.18,halfW=.285,halfH=.38;
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,1));
  const pieces=[];
  function panel(material,draw){
    const points=[],uv=[],atlas=[],indices=[];
    function quad(corners,coords){
      const i=points.length/3;
      indices.push(i,i+1,i+2,i,i+2,i+3);
      uv.push(...coords);
      for(const [x,y,depth] of corners){
        // Borrow the plaster's baked window and lamplight at each corner.
        ray.ray.origin.set(cx-x,cy+y,-4.7);
        const {point,face:{a,b,c},barycoord}=ray.intersectObject(wall,false)[0];
        const st=T.Triangle.getInterpolatedAttribute(wall.geometry.attributes.lightuv,a,b,c,barycoord,new T.Vector2());
        atlas.push(st.x,st.y);
        points.push(point.x,point.y,point.z-depth);
      }
    }
    draw(quad);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('lightuv',new T.Float32BufferAttribute(atlas,2));
    g.setAttribute('incident',new T.Float32BufferAttribute(new Float32Array(points.length),3));
    g.setIndex(indices);
    g.computeVertexNormals();
    const mesh=new T.Mesh(g,material);
    mesh.name='Office bedroom | Watercolor';
    mesh.userData.group=10;
    pieces.push(mesh);
  }

  // Run the grain along each mitred rail. The profile gives the distance
  // from the paper edge and the projection from the wall, in millimetres.
  function surround(material,profile){
    panel(material,quad=>{
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
      for(let side=0;side<4;side++){
        const corner=(i,[edge,depth])=>{
          const [x,y]=corners[i%4];
          return [x*(halfW+edge/1000),y*(halfH+edge/1000),depth/1000];
        };
        for(let j=1;j<profile.length;j++){
          const strip=[corner(side,profile[j-1]),corner(side+1,profile[j-1]),
                       corner(side+1,profile[j]),corner(side,profile[j])];
          quad(strip,strip.flatMap(p=>[side*205+p[1-side%2]*1300,p[side%2]*800]));
        }
      }
    });
  }
  surround(mats[13],[[105,0],[105,36],[102,39],[81,39],[77,35],[77,18]]);
  surround(mats[51],[[77,18],[2,18],[0,16]]);

  // The original JPEG needs no exposure compensation. Let the paper
  // pick up the same light as the mat, especially under the warm lamp.
  const canvas=mats[99];
  image.wrapS=image.wrapT=T.ClampToEdgeWrapping;
  const paint=new T.ShaderMaterial({
    vertexShader:canvas.vertexShader,fragmentShader:canvas.fragmentShader,
    uniforms:{...canvas.uniforms,image:{value:image},artGain:{value:0}}
  });
  panel(paint,quad=>quad([[-halfW,-halfH,.016],[halfW,-halfH,.016],
                         [halfW,halfH,.016],[-halfW,halfH,.016]],
                         [0,1024,1024,1024,1024,0,0,0]));
  return pieces;
}
