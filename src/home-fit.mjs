import {mooringFit} from './mooring-fit.mjs';

// Adjust the measured contact points in the original export. The viewer and
// offline lighting pass both use these positions, in metres, with Y up.
function adjustment(name,mat){
  if(name==='Mooring | Cleats, spring lines and hawsers')return mooringFit(mat);
  if(name==='Deck | Piling'&&mat===11)return (x,y,z)=>[x,y+.066,z];
  if(name==='Waterfront | Stacked kayaks'){
    // Two hulls share the rubber coaming, handles and shock cord material.
    if(mat===31)return (x,y,z)=>[-8.43+.91*(x+8.44145),y,z];
    return (x,y,z)=>mat===121||(mat===127&&y>.35)
      ?[x+.258,y+.225,z-.17]:[x-.125,y+.001,z+.18];
  }
  if(name==='Deck | Mooring cleats')return (x,y,z)=>{
    // Turn the cleat inside the living room along the narrow outside plank.
    if(z< -2&&x> -1)return [.175-(z+2.914),y-.0053,-2.536+(x+.3565)];
    // Keep the ladder feet and both kayak supports clear.
    return [x,y-.0053,z< -6?z-1.67:z< -4?z+.301:z];
  };
  if(name==='Deck | Ladder & rails')return (x,y,z)=>[x,y-.0013,z];
  if(name==='West deck | Bench'&&mat===32)return (x,y,z)=>[x,y<0?-.0124:y,z];
  if(name==='Dock | Galvanized handrail')return (x,y,z)=>[x,y-.0172,z];
  if(name==='Dock | Low path lights')return (x,y,z)=>[x,y-.0017,z< -9?z+.595:z< -4&&z> -4.3?z+.84:z];
  // Clear the cottage gangway. Move the embedded pile, both guides
  // and their fasteners by the same distance.
  if(name==='Dock | Piles'||name==='Mooring | Pile guides and steel cheeks')
    return (x,y,z)=>[x,y,x>2.4&&Math.abs(z+4.727)<.21?z-1.088:z];
  if(name.startsWith('Pier | Shoreward planks')&&![32,35,26,63].includes(mat))
    return (x,y,z)=>[x,y,x<2.35?z:Math.abs(z+71.92)<.20?z+.985:Math.abs(z+39.66)<.20?z+.32:z];
  if(name==='Pier | Shore leads and conduit'){
    // Keep each box, pole, insulators and service loop together. Ease
    // the spans of overhead wire back to the unchanged adjacent poles.
    return (x,y,z)=>{
      for(const [pole,shift] of [[-23.164,-.53],[-29.414,-.70],[-61.874,-1.11]]){
        const distance=Math.abs(z-pole);
        if(distance<2.8)return [x,y,z+shift*Math.min(1,(2.8-distance)/2.2)];
      }
      return [x,y,z];
    };
  }
  // Extend the feet only. The plants, sockets and overhead feeds stay put.
  if((name==='Dock | Planters'&&mat===38)||
     (name==='Dock | Power pedestals'&&(mat===20||mat===39)))
    return (x,y,z)=>[x,y<.009?-.0231:y,z];
  if(mat===124&&/^(Fairview|Cottage|North neighbor) \|/.test(name))
    return (x,y,z)=>[x,x>.65&&x<2.5&&Math.abs(y+.0217)<.0005?-.0232:y,z];
  const residence=/^Fairview \| Residence [1-5]$/.test(name);
  const row=/^Fairview \| (North|South) [5-8]$/.test(name);
  if(residence||row){
    // Keep the canopy overhang. Move both knee braces with their posts
    // and set the posts 58 mm in from the edge of the house float.
    const north=/North|Residence [45]/.test(name);
    const shift=(north?-1:1)*(.058+(residence?(north?.3062:.2695):.2146));
    if(mat===31){
      const start=residence?96:72;
      return (x,y,z,i)=>[i>=start&&i<start+64?x+shift:x,y,z];
    }
    if(residence?mat===35:mat===3||mat===19)return (x,y,z)=>{
      const foot=Math.abs(y+(residence?.009:.003))<.00065;
      const edge=north?x>.29&&x<.59:x>2.50&&x<2.78;
      if(edge&&(foot||Math.abs(y-2.255)<.006))return [x+shift,foot?-.0095:y,z];
      return [x,y,z];
    };
  }
  if(name==='Kitchen | At the sink'){
    // The gold mug and the sponge share a material.
    if(mat===61)return (x,y,z)=>x< -7.45?[x+.036,y-.003,z+.097]:[x,y,z];
    if(mat===19||mat===60)return (x,y,z)=>[x,y,z-.025];
  }
  if(name==='Kitchen | Electric cooktop'&&mat===19)
    return (x,y,z)=>[-6.2301+.90*(x+6.2484),y-.0039,z-.019];
  if(name==='Kitchen | Utensils'){
    // The narrow ledge behind the cooktop cannot support the whole crock.
    if([19,56,3,63].includes(mat))return (x,y,z)=>[x-.994,y-.0064,z-.048];
    if(mat===29||mat===9)return (x,y,z)=>[x,y-.0062,z];
  }
  if(name==='Kitchen | Cooking tools'&&[10,39,60,85].includes(mat))
    return (x,y,z)=>z< -7.02&&x> -7.6?[x,y-(x> -7.29?.0026:.0019),z]:[x,y,z];
  if(name.startsWith('Vanity | Basin and fittings')){
    const upper=name.endsWith('10'),center=upper?-8.1656:-7.9065;
    if(mat===50)return (x,y,z)=>[x,y-.0106,center-.4+.83*(z-center+.37175)];
    // Leave the drain (also black) in the bowl.
    if(mat===52||mat===39)return (x,y,z)=>(mat===52||y>(upper?3.78:1.01))?[x,y-.0092,z+.046]:[x,y,z];
  }
  if(name==='Upper bath | Above the sink'){
    if([41,39,36].includes(mat))return (x,y,z)=>[x,y-.0095,z];
    if(mat===52)return (x,y,z)=>[x-.030,y-.0073,z+.1274];
    if(mat===61)return (x,y,z)=>[x+.077,y-.0073,z+.2341];
    if(mat===50)return (x,y,z)=>[x,y-.0045,z];
  }
  // Extend only the bottoms of the plinths, leaving the bedding, drawers
  // and the lamps on the nightstands at their original heights.
  if((name==='Primary | Bed frame'&&(mat===12||mat===47))||(name==='Primary | Bedside cabinets'&&mat===30)){
    const gap=mat===12?.0293:mat===47?.0188:.0172;
    return (x,y,z)=>[x,y<2.83?y-gap:y,z];
  }
}

export function fitHome(coords,lists,positions=new Float32Array(coords.length)){
  let start=0;
  for(const [,name,mat,count,,x,y,z,scale] of lists){
    const end=start+3*count,move=adjustment(name,mat);
    for(let i=start;i<end;i+=3){
      positions[i]=coords[i]/scale+x;
      positions[i+1]=coords[i+1]/scale+y;
      positions[i+2]=coords[i+2]/scale+z;
      if(move)positions.set(move(positions[i],positions[i+1],positions[i+2],(i-start)/3),i);
    }
    start=end;
  }
  if(start!==coords.length||positions.length<start)throw Error('Mesh length mismatch');
  return positions;
}

// Keep legacy fittings out of both the visible scene and the lighting bake.
const replaced=new Set(['Stairs | Handrails','Stairs | Handrail brackets',
  'Office bedroom | Painted window jambs']);
// The low chrome pieces are the drain collars, which stay in the export.
export function originalCutoff(name,mat){
  if(replaced.has(name))return -Infinity;
  if(mat===41&&name.startsWith('Vanity | Cabinet '))return -Infinity;
  const kitchen=name==='Kitchen | Sink & taps';
  if(!kitchen&&!name.startsWith('Vanity | Basin and fittings'))return Infinity;
  if(mat===60)return -Infinity;
  if(mat===29)return name.endsWith('10')?3.55:.80;
  return Infinity;
}

// The roof caps include matching up- and down-facing polygons. The viewer
// draws both sides, so keep just the first (upper) face. Some timber trims,
// rope turns and vent pipes also contain exact duplicates in these batches.
export function removeCoincidentFaces(name,mat,g){
  if(!(name==='Mooring | Cleats, spring lines and hawsers'&&mat===118||
       name==='Dining · picture window | Shakes'&&mat===25||
       name.startsWith('Fairview | ')&&[20,28,120].includes(mat)))return;
  const p=g.attributes.position,index=g.index.array,keys=new Map();
  const id=Array.from({length:p.count},(_,i)=>{
    const key=p.getX(i)+','+p.getY(i)+','+p.getZ(i);
    if(!keys.has(key))keys.set(key,keys.size);
    return keys.get(key);
  });
  const triangles=new Set(),keep=[];
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2];
    const key=[id[a],id[b],id[c]].sort((x,y)=>x-y).join(',');
    if(triangles.has(key))continue;
    triangles.add(key);
    keep.push(a,b,c);
  }
  if(keep.length!==index.length)g.setIndex(keep);
}
