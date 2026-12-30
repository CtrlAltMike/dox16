import * as T from 'three';
import common from './boat.glsl';

// The pots and the carved stand are part of the original export. Replace
// only the solid placeholders growing out of the soil.
export function oldPlant(name,id){
  return name==='Family | Indoor tree' && ![11,13,71].includes(id)
    || name==='Dock | Planters' && ![11,38].includes(id);
}

const vertexShader=`
  attribute vec3 pigment;
  attribute float type;
  varying vec3 wp,normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    wp=position;normalAtPoint=normal;color=pigment;leafUV=uv;kind=type;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
  }`;
const fragmentShader=common+`
  varying vec3 normalAtPoint,color;
  varying vec2 leafUV;
  varying float kind;
  void main(){
    vec3 v=normalize(cameraPosition-wp);
    vec3 n=normalize(normalAtPoint);
    if(dot(n,v)<0.)n=-n;
    vec3 pigment=color;
    float brightness=.45+.55*smoothstep(.38,.86,wp.y);
    vec3 light=sun;
    if(wp.x<0.){
      brightness=.38+.55*smoothstep(.78,1.36,wp.y);
      light=normalize(vec3(.24,.44,1.));
    }
    vec3 scatter=vec3(.41,.51,.26);
    if(kind>.5){
      float x=abs(leafUV.x),y=leafUV.y;
      float detail=1.-smoothstep(.12,.89,fwidth(x));
      float spine=exp(-x*30.)*(1.-y);
      float vein=pow(.5+.5*cos((y-.18*x)*55.),13.)*(1.-x);
      float speckle=skyGrain(leafUV*vec2(8.,28.));
      pigment*=.78+.31*speckle+.19*y;
      if(kind<1.5){
        pigment*=1.+detail*(.68*spine+.26*vein);
        pigment=mix(pigment,pigment*vec3(1.4,1.26,.66),smoothstep(.75,1.,x));
      }else{
        pigment*=.49+.67*smoothstep(.0,.95,y);
        scatter=vec3(.67,.39,.34);
      }
    }
    float facing=dot(n,light),through=pow(max(0.,-dot(light,v)),3.);
    vec3 energy=vec3(.34,.4,.48)*(.67+.36*n.y)+vec3(1.43,1.27,.93)*max(0.,facing);
    energy+=scatter*max(0.,-facing)*(.9+1.6*through)*step(.5,kind);
    float shine=pow(max(0.,dot(n,normalize(light+v))),19.);
    vec3 c=pigment*energy*brightness+vec3(.84,.9,.99)*(.106*shine+.034*pow(1.-abs(dot(n,v)),3.))*brightness;
    c*=mix(vec3(1.),vec3(.27,.156,.077),isNight);
    gl_FragColor=vec4(secondary>2.5?.5*sqrt(c):grade(c),1.);
  }`;

// Build curled leaf blades, fluted flower petals and tapered twigs in
// world coordinates. One batch in the house and one on the dock.
export function plantings(env){
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:env,side:T.DoubleSide});
  let seed=1718;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const polar=(r,a,h)=>V(r*Math.cos(a),h,r*Math.sin(a));
  const tau=Math.PI*2;
  const P=[],C=[],K=[],UV=[],I=[];
  function vertex(p,c,u,v,k){
    P.push(p.x,p.y,p.z);C.push(...c);UV.push(u,v);K.push(k);
  }
  function quad(i,j){
    I.push(i,i+1,j,j,i+1,j+1);
  }
  function batch(group){
    const g=new T.BufferGeometry();
    for(const [k,src,n] of [['position',P,3],['pigment',C,3],['uv',UV,2],['type',K,1]]){
      g.setAttribute(k,new T.Float32BufferAttribute(src,n));
      src.length=0;
    }
    g.setIndex(I.slice());I.length=0;g.computeVertexNormals();
    const mesh=new T.Mesh(g,mat);
    mesh.userData.group=group;mesh.name=group===7?'Family | Potted tree':'Dock | Flowers';
    return mesh;
  }
  function shoot(p,q,r,s,wood=false){
    const d=q.clone().sub(p).normalize();
    const a=V(1,0,0).cross(d).normalize(),b=a.clone().cross(d);
    const c=wood?[.117,.059,.023]:[.058,.114,.018];
    for(let i=0;i<=5;i++){
      const side=a.clone().multiplyScalar(Math.cos(i*tau/5)).addScaledVector(b,Math.sin(i*tau/5));
      const offset=K.length;
      vertex(p.clone().addScaledVector(side,r),c,0,0,0);
      vertex(q.clone().addScaledVector(side,s),c,0,1,0);
      if(i)quad(offset-2,offset);
    }
  }
  function blade(p,a,len,width,rise,droop,c,flower=false,round=false){
    const side=polar(1,a+Math.PI/2,rand()*.78-.39).normalize();
    const forward=polar(1,a,0);
    const twist=(rand()-.5)*.95;
    const m=flower?4:6;
    for(let i=0;i<=m;i++){
      const f=i/m;
      const w=width*(.021+Math.pow(Math.max(0,Math.sin(Math.PI*f)),flower?.37:round?.58:.86)*(flower?.38+1.2*f:1));
      const stem=p.clone().addScaledVector(forward,len*f);
      stem.y+=rise*f-droop*f*f;
      for(let j=-1;j<=1;j++){
        const pos=stem.clone().addScaledVector(side,j*w);
        pos.y+=w*(twist*j*f+Math.abs(j)*(flower?.38:-.26));
        vertex(pos,c,j,f,flower?2:1);
        if(i&&j<1)quad(K.length-4,K.length-1);
      }
    }
  }
  function leaf(peak,angle,size,round=false){
    const tint=rand(),intensity=.49+rand()*.98;
    const green=[.027+tint*.068,.084+tint*.125,.013+tint*.028].map(x=>x*intensity);
    blade(peak,angle,size,size*(round?.47:.213),size*(.11+.92*rand()),size*(round?.45:.56+rand()*.41),green,false,round);
  }
  const pot=V(-.774,.654,-.37);
  for(let i=0;i<5;i++){
    const a=2.4*i,h=.64-.061*i+.045*rand();
    let p=pot.clone().add(polar(.012,a,0));
    for(let j=1;j<=8;j++){
      const f=j/8;
      const q=pot.clone().add(polar(.014+(.058+.023*i)*f,a+.28*rand(),h*f));
      shoot(p,q,.009-.006*f,.008-.006*f,true);
      if(j>=3){
        for(let k=0;k<2;k++){
          const yaw=a+.49*j+(k?-.82:1.83)+rand()*.65;
          const twig=q.clone().add(polar(.045+rand()*.058,yaw,.041+rand()*.055));
          shoot(q,twig,.0027,.0013);
          for(let l=0;l<5;l++){
            const az=yaw+1.24*l;
            const root=twig.clone().add(polar(.018,az,rand()*.026));
            shoot(twig,root,.0011,.0007);
            leaf(root,az,.066+rand()*.064);
          }
        }
      }
      p=q;
    }
  }
  const tree=batch(7);
  for(const [x,z] of [[2.298,-3.743],[2.323,-5.252],[.826,-7.013]]){
    const soil=V(x,.364,z);
    for(let j=0;j<16;j++){
      const a=j*2.4,bloom=j<10;
      let p=soil.clone().add(polar(.07*rand(),a,0));
      const height=bloom?.319+.152*rand():.158+.091*rand();
      const reach=.083+rand()*.14;
      for(let k=1;k<=5;k++){
        const q=soil.clone().add(polar(reach*k/5,a+rand()*.26,height*k/5));
        shoot(p,q,.005-.0005*k,.0045-.00055*k);
        if(k<5)for(let l=0;l<3;l++)leaf(q,k*1.29+a+l*2.1,.067+rand()*.06,true);
        p=q;
      }
      if(!bloom)continue;
      const pale=rand()<.3;
      for(let k=0;k<9;k++){
        const root=p.clone().add(polar(.036*Math.sqrt(k/9),k*2.4,.034-.0033*k));
        shoot(p,root,.0012,.001);
        const tint=.61+.52*rand();
        for(let petal=0;petal<6;petal++){
          const q=petal*1.047+k;
          const c=(pale?[.93,.83,.72]:[.69,.014,.042]).map(x=>x*tint);
          blade(root,q,.018+rand()*.007,.011,.022+rand()*.014,.016,c,true);
        }
        blade(root,a+k,.006,.005,.013,0,[1.,.52,.12],true);
      }
    }
  }
  return [tree,batch(13)];
}
