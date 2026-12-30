import * as T from 'three';

// Eastlake's distant tree crowns were exported as flat-capped six-sided
// solids. Use each crown's actual centre and extent for overlapping clusters.
// Keep any non-foliage triangles batched into the same mesh.
export function canopy(env){
  const clusters=[];
  let seed=53209,harborSeed=16712;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function gather(name,mat,geometry){
    const bank=name==='Shore | Fairview bank and pavement';
    if((!bank&&!/^Eastlake \| (Trees and parking|Hillside block|Back gardens)/.test(name))||
       ![22,44,45,46,57].includes(mat))return;
    const original=geometry.index.array;
    const kept=[];
    const count=bank?72:60,verts=bank?36:32;
    for(let k=0;k<original.length;){
      const first=original[k+1];
      const regular=!bank&&original[k]===first+13&&original[k+2]===first+2&&original[k+59]===first+14;
      // The crowns on the bank behind Union Harbor use a different fan
      // order. Match their closed rings, including the seven-sided trees.
      const x=geometry.attributes.position.getX(first);
      let ring=false;
      if(!regular&&x< -39&&x> -138&&original[k]>=first+12&&original[k]<=first+16&&k+count<=original.length){
        const indices=original.subarray(k,k+count);
        ring=Math.min(...indices)===first&&Math.max(...indices)===first+verts-1
            &&new Set(indices).size===verts;
      }
      if(!regular&&!ring){
        kept.push(original[k++],original[k++],original[k++]);
        continue;
      }
      // Use a separate sequence for the added crowns so the trees on
      // the rest of Fairview keep their original shape and colour.
      const savedSeed=seed;
      if(!regular)seed=harborSeed;
      const box=new T.Box3(),v=new T.Vector3();
      for(let j=0;j<verts;j++)box.expandByPoint(v.fromBufferAttribute(geometry.attributes.position,first+j));
      const center=box.getCenter(new T.Vector3()),size=box.getSize(v).multiplyScalar(.54);
      const tint=random();
      for(let j=0;j<6;j++){
         const a=j*2.4+random()*.8;
         const radial=j?.51+random()*.24:0;
         const offset=new T.Vector3(Math.cos(a)*radial,j?random()*1.1-.64:.41,Math.sin(a)*radial).multiply(size);
         const scale=size.clone().multiplyScalar(j?.43+.31*random():.79);
         scale.y*=1.1;
         const matrix=new T.Matrix4().compose(offset.add(center),
             new T.Quaternion().setFromEuler(new T.Euler(random()*.8,a,random()*.45)),scale);
         const color=new T.Color().setRGB(.105+tint*.16,.208+tint*.15,.108+tint*.036)
            .multiplyScalar(.82+random()*.37);
         clusters.push([matrix,color]);
      }
      if(!regular){harborSeed=seed;seed=savedSeed;}
      k+=count;
    }
    if(kept.length!==original.length)geometry.setIndex(kept);
  }
  function finish(){
    if(!clusters.length)return null;
    const material=new T.ShaderMaterial({uniforms:{isNight:env.isNight,sun:env.sun},
      vertexShader:`
        varying vec3 world,shade;
        uniform vec3 sun;
        void main(){
           world=(instanceMatrix*vec4(position,1.)).xyz;
           float direct=dot(normalize(mat3(instanceMatrix)*normal),sun);
           shade=instanceColor*(.74+.39*direct+.31*max(0.,direct));
           gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
        }`,
      fragmentShader:`
        uniform float isNight;
        varying vec3 world,shade;
        float speckle(vec3 p){
           p=fract(floor(p)*.1031);
           p+=dot(p,p.zyx+33.33);
           return fract((p.x+p.y)*p.z);
        }
        void main(){
           float leaf=.54*speckle(world*2.6)+.31*speckle(world*6.3)+.15*speckle(world*13.9);
           if(leaf<.23)discard;
           vec3 c=shade*(.36+1.22*leaf)+vec3(.149,.146,.057)*smoothstep(.58,.82,leaf);
           float haze=.10+.25*smoothstep(85.,240.,distance(world,cameraPosition));
           c=mix(c,vec3(.59,.68,.78),haze);
           gl_FragColor=vec4(c*mix(vec3(1.),vec3(.09,.094,.153),isNight),1.);
        }`});
    const mesh=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),material,clusters.length);
    clusters.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
    mesh.userData.group=19;
    mesh.name='Eastlake | Canopy';
    clusters.length=0;
    return mesh;
  }
  return {gather,finish};
}
