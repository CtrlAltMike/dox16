import * as T from 'three';
import fabric from './hat.glsl';

const {sin,cos,PI,sqrt,pow}=Math;
const V=T.Vector3;
const bell=x=>Math.exp(-x*x);
export const hatScale=.8;

// Unroll the middle back cushion in metres. s runs to the viewer's
// right, t goes over the piping and down the face, h is cloth loft.
function drape(s,t,h){
  // Resize the pattern around the middle of the bend before wrapping
  // it, keeping the cushion radius and the contact line fixed.
  s*=hatScale;
  t=.0485+(t-.0485)*hatScale;
  h*=hatScale;
  // Measure the turn at mid-thickness so the checks don't stretch
  // across the crown of the upholstery.
  const a=T.MathUtils.clamp(t/.075,0,1.293);
  const fall=Math.max(t-.075*a,0);
  const y=.957+(.048+h)*cos(a)-fall*.962+Math.min(t+.11,0)*.09;
  const z=-.473-(.048+h)*sin(a)-fall*.274-Math.min(t,0);
  return new V(-2.95-s,y,z);
}

// Swept closed sections with shared normals around the circumference.
function sweep(rows,cols,sample){
  const xyz=[],uv=[],index=[];
  for(let i=0;i<=rows;i++)for(let j=0;j<cols;j++){
    const [p,x,y]=sample(i/rows,j*2*PI/cols);
    xyz.push(p.x,p.y,p.z);uv.push(x,y);
    if(i===rows)continue;
    const a=i*cols+j,b=i*cols+(j+1)%cols;
    index.push(a,a+cols,b,b,a+cols,b+cols);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(index);g.computeVertexNormals();
  return g;
}

function crown(u,angle){
  const v=sin(angle),top=cos(angle),k=1-u;
  const width=.156*pow(k,.81)+.009;
  // Cut on the straight grain. Gather the folds near the tip without
  // shrinking the checks as the fabric narrows.
  const bias=.72-.15*sin(PI*u)+.25*u*u;
  const p=width*v;
  const s=-.116+.284*u+.027*sin(PI*u)+sin(bias)*p;
  const t=.035+.207*u-.017*sin(PI*u)+.008*sin(8*u+1)-cos(bias)*p;
  const ridge=v-.16*sin(6*u+.7);
  const folds=.011*sin(8*ridge+1.1)+.006*sin(16*v+5*u)
      -.025*bell((ridge+.26)*5.4)+.017*bell((ridge-.48)*4)
      +.009*sin(23*u+4*v)*bell((u-.77)*5);
  const loft=.021+.034*k+folds;
  const h=.003+loft*(1+top)*.5*T.MathUtils.smoothstep(u,-.015,.21)
          +.007*bell((u-.87)*8);
  return [drape(s,t,h),p+.004*sin(5*v+3*u)*k,.367*u+.009*sin(4*v+6*u)*k];
}

function cuff(u,angle){
  const q=2*u-1;
  const edge=pow(Math.max(0,1-pow(q,10)),.45);
  const along=.172*q;
  const roll=-.043*sin(angle)*edge+.005*cos(q*8)-.009*q*q;
  const s=-.118+.659*along+.752*roll;
  const t=.039-.752*along+.659*roll;
  const h=.034+.028*edge*cos(angle)+.003*sin(17*q+angle);
  return [drape(s,t,h),along,angle];
}
function puff(u,angle){
  const r=.041*(1+.038*sin(5*angle)*sin(7*PI*u));
  const p=new V(-cos(PI*u),sin(PI*u)*sin(angle),sin(PI*u)*cos(angle));
  return [drape(.181,.265,.048).addScaledVector(p,r*hatScale),u,angle];
}

// Silver guard hairs over a darker undercoat. Grow tufts in small groups
// on both surfaces so the silhouette stays soft from either side of the sofa.
function pile(cores){
  const count=22400;
  const pos=new T.BufferAttribute(new Float32Array(count*9),3);
  const normal=new T.BufferAttribute(new Float32Array(count*9),3);
  const uv=new T.BufferAttribute(new Float32Array(count*6),2);
  let seed=1612;
  function random(){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/4294967296;
  }
  const a=new V(),b=new V(),c=new V(),root=new V(),dir=new V(),side=new V(),tip=new V();
  let start=0;
  for(const core of cores){
    const {position,normal:n}=core.attributes,ids=core.index.array;
    const areas=[];let total=0;
    for(let i=0;i<ids.length;i+=3){
      a.fromBufferAttribute(position,ids[i]);
      b.fromBufferAttribute(position,ids[i+1]).sub(a);
      c.fromBufferAttribute(position,ids[i+2]).sub(a);
      total+=b.cross(c).length();
      areas.push(total);
    }
    const end=start===0?16400:count;
    let face=0;
    for(let i=start;i<end;i++){
      const target=total*(i-start+random())/(end-start);
      while(areas[face]<target)face++;
      const f=3*face,r=sqrt(random()),y=r*random();
      root.setScalar(0);dir.setScalar(0);
      for(let j=0;j<3;j++){
        const w=j===0?1-r:j===1?r-y:y;
        root.addScaledVector(a.fromBufferAttribute(position,ids[f+j]),w);
        dir.addScaledVector(a.fromBufferAttribute(n,ids[f+j]),w);
      }
      dir.normalize();
      const wave=sin(95*root.x+57*root.z+2*sin(103*root.y));
      const comb=cos(134*root.y-81*root.x+wave);
      a.set(.39*wave+.16,.43*comb-.36,.46*cos(97*root.x-123*root.z));
      b.set(random()-.5,random()-.5,random()-.5);
      tip.copy(dir).add(a).addScaledVector(b,.47).normalize();
      side.crossVectors(tip,b).setLength((.00019+.00064*random())*hatScale);
      tip.multiplyScalar((.009+.012*random()+.003*comb)*hatScale).add(root);
      const shade=.76+.18*wave+.12*comb+.47*random();
      for(let j=0;j<3;j++){
        const k=3*i+j,p=j===2?tip:a.copy(root).addScaledVector(side,j?1:-1);
        pos.setXYZ(k,p.x,p.y,p.z);normal.setXYZ(k,dir.x,dir.y,dir.z);
        uv.setXY(k,shade,j===2?1:0);
      }
    }
    start=end;
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',pos);g.setAttribute('normal',normal);g.setAttribute('uv',uv);
  return g;
}

export function christmasHat(env){
  const brim=sweep(72,28,cuff),ball=sweep(26,40,puff);
  function part(name,g,kind){
    const material=new T.ShaderMaterial({
      uniforms:{isNight:env.isNight,secondary:env.secondary,bathPlane:env.bathPlane},
      defines:{[kind]:1},side:T.DoubleSide,fragmentShader:fabric,
      vertexShader:`
        varying vec3 wp,axis;
        varying vec2 weave;
        void main(){
          wp=position;axis=normal;weave=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`
    });
    const m=new T.Mesh(g,material);
    m.name='Family | Christmas hat · '+name;m.userData.group=7;
    return m;
  }
  return [part('Buffalo plaid',sweep(88,96,crown),'PLAID'),
          part('Cuff',brim,'FUR'),part('Pom-pom',ball,'FUR'),
          part('Guard hairs',pile([brim,ball]),'HAIR')];
}
