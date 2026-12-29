import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Continuous porcelain from the outer lip to the drain. The counter cutout
// is rectangular, so the bowl must fit inside it even at its widest point.
function basin(x,z,profile){
  const g=new T.BufferGeometry(),points=[],uv=[],index=[];
  const steps=12,ring=4*(steps+1);
  profile.forEach(([h,w,d,r],j)=>{
    for(let q=0;q<4;q++)for(let k=0;k<=steps;k++){
      const a=(q+k/steps)*Math.PI/2;
      const u=(w-r)*(q===0||q===3?1:-1)+r*Math.cos(a);
      const v=(d-r)*(q<2?1:-1)+r*Math.sin(a);
      const i=points.length/3;
      points.push(x+u,h,z+v);uv.push(u,v);
      if(j){
        const next=(i+1)%ring===0?i+1-ring:i+1;
        index.push(i-ring,next-ring,i,i,next-ring,next);
      }
    }
  });
  g.setIndex(index);
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();
  return g;
}

function fittingMesh(g,material,group){
  const pos=g.attributes.position;
  const l=new Float32Array(pos.count*3);
  for(let i=0;i<pos.count;i++){
    const facing=g.attributes.normal.getX(i);
    const atWindow=pos.getZ(i)< -5.45;
    const depth=group===8?.92-pos.getY(i):.884-pos.getY(i)+(group===10?2.7676:0);
    const sky=group===8?(atWindow?.21:.137)-.067*facing:.133;
    l[3*i]=Math.sqrt(sky*(1-.69*T.MathUtils.smoothstep(depth,.0,.18)));
    l[3*i+2]=.29;
  }
  g.setAttribute('incident',new T.BufferAttribute(l,3));
  g.setAttribute('lightuv',new T.BufferAttribute(new Float32Array(pos.count*2),2));
  const mesh=new T.Mesh(g,material);
  mesh.userData.group=group;
  mesh.name=group===8?'Kitchen | Galley fittings':'Vanity | Porcelain';
  return mesh;
}

// Measured against the existing sink rim. All parts share the same daylight,
// night lighting, cutaways and reflection captures as the rest of the kitchen.
export function galley(mats){
  const groups=new Map();
  const chrome=29,white=4,graphite=3;
  function add(mat,shape,x=0,y=0,z=0){
    if(!groups.has(mat))groups.set(mat,[]);
    const g=shape.index?shape.toNonIndexed():shape;
    groups.get(mat).push(g.translate(x,y,z));
  }
  function box(mat,x,y,z,w,h,d,r=.003){
    add(mat,new RoundedBoxGeometry(w,h,d,2,r),x,y,z);
  }
  function turn(mat,x,z,profile){
    const rings=profile.map(([h,r])=>new T.Vector2(r,h));
    add(mat,new T.LatheGeometry(rings,32),x,0,z);
  }
  function pipe(mat,z,pts,r){
    const curve=new T.CatmullRomCurve3(pts.map(([x,y])=>new T.Vector3(x,y,z)));
    add(mat,new T.TubeGeometry(curve,42,r,16,false));
  }
  const tap=-6.007;
  const base=-7.654;
  add(60,basin(-7.3594,-6.0045,[
    [.916,.234,.39,.06],[.923,.234,.39,.06],[.929,.231,.387,.058],
    [.931,.224,.38,.057],[.931,.199,.343,.058],[.929,.188,.331,.055],
    [.923,.181,.325,.051],[.91,.177,.321,.048],[.775,.161,.305,.048],
    [.752,.155,.299,.047],[.738,.143,.287,.046],[.731,.122,.269,.045],
    [.721,.035,.035,.0349]
  ]));
  box(chrome,base,.932,tap,.089,.024,.415,.01);
  box(graphite,base,.922,tap,.088,.003,.417,.001);
  for(const side of [-1,1]){
    const z=tap+.142*side;
    turn(chrome,base,z,[[.94,.035],[.951,.035],[.956,.03],[.97,.027],[.971,.024],
      [.974,.024],[.977,.029],[.999,.028],[1.003,.023],[1.004,0]]);
    box(chrome,base,.994,z+side*.059,.024,.016,.127,.0075);
    turn(side===1?58:52,base,z,[[1.003,.01],[1.005,.009],[1.005,0]]);
  }
  turn(chrome,base,tap,[[.943,.04],[.95,.039],[.956,.033],[.98,.031],[.982,.029],
    [.986,.029],[.988,.032],[1.009,.028],[1.013,.019],[1.014,0]]);
  pipe(chrome,tap,[[base,.99],[base+.006,1.033],[-7.602,1.068],[-7.535,1.087],
    [-7.456,1.093],[-7.414,1.081],[-7.402,1.058],[-7.402,1.046]],.014);
  turn(chrome,-7.402,tap,[[1.032,.016],[1.034,.017],[1.049,.017],[1.051,.014]]);
  turn(graphite,-7.402,tap,[[1.032,0],[1.032,.014],[1.034,.014]]);
  // Narrow drinking-water spout next to the mixer, as in the galley photo.
  const filter=tap-.299;
  turn(chrome,base,filter,[[.919,.021],[.93,.021],[.935,.018],[.978,.013],[.987,.01],[.987,0]]);
  box(chrome,base,.961,filter-.024,.011,.012,.053);
  pipe(chrome,filter,[[base,.98],[base,1.11],[base+.015,1.141],[base+.068,1.16],
    [base+.113,1.143],[base+.136,1.101]],.005);
  // Diffuser, with a shallow aluminium lip. The plaster return is at x=-7.632.
  box(white,-7.52,1.431,-4.731,.082,.022,.836);
  box(15,-7.52,1.419,-4.731,.061,.006,.816);
  const outletZ=-4.902;
  box(white,-7.627,1.135,outletZ,.011,.121,.076);
  for(const y of [1.163,1.107]){
    box(60,-7.62,y,outletZ,.006,.039,.035);
    for(const sign of [-1,1])box(3,-7.616,y+.004,outletZ+.00635*sign,.002,.008,.002,.0005);
    box(3,-7.616,y-.008,outletZ,.002,.004,.004,.0008);
  }
  const result=[];
  for(const [id,batch] of groups){
    result.push(fittingMesh(mergeGeometries(batch),mats[id],8));
  }
  for(const group of [9,10]){
    const g=basin(-3.743,-7.9065,[
      [.881,.251,.346,.209],[.889,.251,.346,.209],[.895,.247,.342,.209],
      [.897,.24,.335,.205],[.897,.174,.221,.163],[.893,.159,.203,.154],
      [.879,.146,.189,.145],[.764,.131,.168,.129],[.718,.112,.151,.111],
      [.696,.088,.114,.087],[.684,.032,.032,.0319]
    ]);
    if(group===10)g.translate(-.7132,2.7676,-.2591);
    result.push(fittingMesh(g,mats[60],group));
  }
  return result;
}
