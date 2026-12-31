import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Continuous porcelain from the outer lip to the drain. The counter cutout
// is rectangular, so the bowl must fit inside it even at its widest point.
function basin(x,z,profile){
  const g=new T.BufferGeometry(),points=[],normals=[],uv=[],index=[];
  const steps=12,ring=4*(steps+1);
  profile.forEach(([h,w,d,r],j)=>{
    for(let q=0;q<4;q++)for(let k=0;k<=steps;k++){
      const a=(q+k/steps)*Math.PI/2;
      const u=(w-r)*(q===0||q===3?1:-1)+r*Math.cos(a);
      const v=(d-r)*(q<2?1:-1)+r*Math.sin(a);
      const i=points.length/3;
      points.push(x+u,h,z+v);uv.push(u,v);
      // A fillet's tangents depend on its profile, not which diagonal is
      // used to triangulate the long straight runs between the corners.
      const slope=t=>{
        const [height,width,depth,radius]=profile[t];
        const dy=height-h;
        const dr=(width-radius-w+r)*Math.abs(Math.cos(a))+
          (depth-radius-d+r)*Math.abs(Math.sin(a))+radius-r;
        const len=Math.hypot(dy,dr)||1;
        return [dy/len,-dr/len];
      };
      const prev=slope(Math.max(0,j-1)),next=slope(Math.min(profile.length-1,j+1));
      const radial=next[0]-prev[0],up=next[1]-prev[1],len=Math.hypot(radial,up);
      normals.push(radial*Math.cos(a)/len,up/len,radial*Math.sin(a)/len);
      if(j){
        const next=(i+1)%ring===0?i+1-ring:i+1;
        index.push(i-ring,i,next-ring,i,next,next-ring);
      }
    }
  });
  g.setIndex(index);
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  return g;
}

function fittingMesh(g,material,group,id){
  const pos=g.attributes.position;
  const l=new Float32Array(pos.count*3);
  for(let i=0;i<pos.count;i++){
    const facing=g.attributes.normal.getX(i);
    const atWindow=pos.getZ(i)< -5.45;
    const depth=id===41?0:group===8?.92-pos.getY(i):.884-pos.getY(i)+(group===10?2.7676:0);
    const sky=group===8?(atWindow?.21:.137)-.067*facing:id===41?.128+.021*g.attributes.normal.getY(i):.133;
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
    [.726,.088,.146,.06],[.723,.058,.076,.051],[.721,.035,.035,.0349]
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
  // Tie the utensil rod back to the backsplash, and close the open toe gap.
  for(const z of [-7.299,-6.594]){
    box(chrome,-7.774,1.4057,z,.079,.015,.015,.006);
    box(chrome,-7.802,1.4057,z,.013,.046,.044,.006);
  }
  box(graphite,-6.573,.012,-8.584,.79,.026,.675);
  for(let i=0;i<4;i++){
    const x=-6.2301+(i-1.5)*.06035;
    box(graphite,x,.9661,-4.882,.003,.0015,.013,.0006);
  }
  const result=[];
  function finish(group){
    for(const [id,batch] of groups)result.push(fittingMesh(mergeGeometries(batch),mats[id],group,id));
    groups.clear();
  }
  finish(8);
  for(const group of [9,10]){
    const upper=group===10,sign=upper?1:-1;
    const x=upper?-4.4562:-3.743,z=upper?-8.1656:-7.9065;
    const offset=upper?2.7676:0,y=.897+offset,stem=x-sign*.203;
    // A single continuous vanity top replaces four overlapping blocks.
    // The rounded inner edge runs under the porcelain on every side.
    add(41,basin(x,z,[
      [.640,.173,.219,.12],[.640,.289,.504,.009],[.642,.2926,.5076,.011],
      [.878,.2926,.5076,.011],[.882,.291,.506,.01],[.8839,.287,.502,.009],
      [.8839,.277,.492,.009],[.8839,.181,.225,.124],[.8839,.173,.219,.12],
      [.881,.17,.216,.12],[.875,.17,.216,.12],[.644,.17,.216,.12],[.640,.173,.219,.12]
    ]),0,offset);
    add(60,basin(x,z,[
      [.881,.251,.300,.18],[.889,.251,.300,.18],[.895,.247,.296,.177],
      [.897,.24,.289,.17],[.897,.174,.221,.163],[.893,.159,.203,.154],
      [.879,.146,.189,.145],[.764,.131,.168,.129],[.718,.112,.151,.111],
      [.696,.088,.114,.087],[.687,.059,.073,.053],[.684,.032,.032,.0319]
    ]),0,offset);
    // Mirrored three-hole mixers. Seat the escutcheons on the flat lip.
    for(const side of [-1,1]){
      const a=z+.101*side;
      turn(chrome,stem,a,[[y-.003,.029],[y+.005,.029],[y+.01,.023],[y+.043,.019],
        [y+.045,.023],[y+.063,.023],[y+.066,.019],[y+.066,0]]);
      box(chrome,stem,y+.055,a+.037*side,.021,.016,.082,.007);
      turn(side===sign?52:58,stem,a,[[y+.065,.008],[y+.067,.007],[y+.067,0]]);
    }
    turn(chrome,stem,z,[[y-.002,.027],[y+.008,.027],[y+.014,.021],[y+.042,.019],[y+.045,.014],[y+.045,0]]);
    pipe(chrome,z,[[stem,y+.032],[stem+sign*.012,y+.078],[stem+sign*.047,y+.099],
      [stem+sign*.113,y+.096],[stem+sign*.145,y+.077],[stem+sign*.15,y+.055]],.013);
    const end=stem+sign*.15;
    turn(chrome,end,z,[[y+.044,.014],[y+.046,.016],[y+.058,.016],[y+.06,.012]]);
    turn(graphite,end,z,[[y+.044,0],[y+.044,.014],[y+.045,.014]]);
    finish(group);
  }
  return result;
}
