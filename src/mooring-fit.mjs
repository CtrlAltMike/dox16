// Offsets along the deck for the three overlapping house cleats. Keep
// the two spring lines in the same order at both ends of the crossing.
const slide={3:.287,9:.18,11:-.43};
const dock=new Set([5,6,8,10]);
const drop=k=>dock.has(k)?.011:0;
const hardware=(k,x,y,z)=>[x,y-drop(k),z+(slide[k]||0)];

// Centre of cleat, centre of pile, radius to the laid line. The two
// ends of the first bridle share the timber pile.
const runs=[
  [.1707,.5852,.4816,-.317,.172],
  [.1676,-1.2466,.4816,-.317,.172],
  [.1494,-3.6089,.6096,-2.7219,.149],
  [.1646,-6.733,.5395,-5.7943,.149],
  [.1524,-9.0556,.5395,-9.525,.149],
  [2.4018,.4206,2.606,-.7346,.149]
];
function landing([x,z,cx,cz,r],k,side){
  // Tangent from the cleat to the existing wrap, on opposite sides
  // for the two ropes. The old endpoints went into the pile.
  const dx=x-cx-(side<0?.0244:0),dz=z+(slide[k]||0)-cz;
  const d2=dx*dx+dz*dz,along=r*r/d2;
  const across=side*Math.sign(dz)*Math.sqrt(along*(1-along));
  return [along*dx+across*dz-side*.1432,along*dz-across*dx];
}

// The export uses 12 spans per free length, eight vertices per ring
// with doubled vertices at both capped ends. Translate complete rings.
const span=i=>Math.min(12,Math.max(0,Math.floor(i/8)-1))/12;
export function mooringFit(mat){
  const stride={124:72,20:80,3:48}[mat];
  if(stride)return (x,y,z,i)=>hardware(Math.floor(i/stride),x,y,z);
  if(mat!==119&&mat!==118)return;
  const hemp=mat===119;
  const ends=runs.map((r,k)=>landing(r,k,hemp?1:-1));
  return (x,y,z,i)=>{
    let k,local;
    if(hemp){
      if(i>=4440)return [x,y,z]; // spare coil and four fender cords
      if(i>=2400){
        const pair=Math.floor((i-2400)/680),a=6+2*pair;
        local=(i-2400)%680;
        if(local<560)return hardware(a+Math.floor(local/280),x,y,z);
        const t=span(local-560);
        return [x,y-drop(a)*(1-t),z+t*(slide[a+1]||0)];
      }
      k=Math.floor(i/400);
      local=i%400-280;
      if(local<0)return hardware(k,x,y,z);
    }else{
      k=Math.floor((i-336)/792);
      local=i-336-792*k;
      if(k<0||local>=120)return [x,y,z]; // existing wraps
    }
    const t=span(local),[dx,dz]=ends[k];
    return [x+t*dx,y-drop(k)*(1-t),z+t*dz+(1-t)*(slide[k]||0)];
  };
}

// The cleats belong to either float. The wraps belong to driven piles.
// Free lengths follow the movement at the cleat, fading to zero at the pile.
export function mooringWeights(mat,i,x){
  if(mat===118||mat===119&&i<2400){
    const light=mat===118;
    const k=light?Math.floor((i-336)/792):Math.floor(i/400);
    const local=light?i-336-792*k:i-280-400*k;
    if(light&&(k<0||local>=120))return [0,0];
    const weight=1-span(local);
    return dock.has(k)?[weight,0]:[0,weight];
  }
  if(mat===119&&i>=2960&&i<4440){
    const local=(i-2960)%680;
    if(local<120)return [1,span(local)];
  }
  // The fenders and their cords are between the two floats.
  if(mat===19||mat===56||mat===119&&i>=6240)return [1,x<.24?1:.5];
  return [1,x<.3?1:0];
}
