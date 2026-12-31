// Transom X, centreline Z and paint for the 15 short launches in the
// export. All face +X alongside identical float edges at Z - 1.24 m.
const ivory=0xf1eee4,fog=0xd6e0e3,navy=0x233f5c,cedar=0x9a4930;
export const berths=new Map([
  ['North slips near Lynn Street',[[-31.507,-36.598,ivory],[-20.970,-36.535,fog]]],
  ['Next pier south',[[19.847,.436,ivory],[31.943,.442,fog]]],
  ['South moorings',[[49.565,2.369,fog],[62.378,2.273,ivory]]],
  ['Boston Street slips',[[83.498,-1.350,cedar]]],
  ['Beyond Boston Street',[[107.607,.149,ivory],[119.980,.279,navy]]],
  ['South reach',[[135.787,-1.211,cedar],[147.740,-1.283,navy]]],
  ['North reach',[[-129.822,.406,ivory],[-118.019,.717,fog]]],
  ['North point',[[-156.868,-1.714,fog],[-145.033,-1.666,ivory]]]
]);

export const length=5.462,beam=1.831;

// Hull, deck, windows and cabin are batched with the houses. Keep the
// rest of each material, including the rails just behind the boats.
export function removeBlockBoats(name,mat,g){
  if(![4,19,24,56].includes(mat)||!name.startsWith('Eastlake | '))return;
  const sites=berths.get(name.slice(11));
  if(!sites)return;
  const p=g.attributes.position;
  const inside=i=>sites.some(([x,z])=>p.getX(i)>=x-.003&&p.getX(i)<=x+length+.003&&
    Math.abs(p.getZ(i)-z)<beam/2+.003&&p.getY(i)<.86);
  const idx=g.index.array,keep=[];
  for(let i=0;i<idx.length;i+=3){
    if(inside(idx[i])&&inside(idx[i+1])&&inside(idx[i+2]))continue;
    keep.push(idx[i],idx[i+1],idx[i+2]);
  }
  if(keep.length!==idx.length)g.setIndex(keep);
}
