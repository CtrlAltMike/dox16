// Adjust the measured contact points in the original export. The viewer and
// offline lighting pass both use these positions, in metres, with Y up.
function adjustment(name,mat){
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
      if(move)positions.set(move(positions[i],positions[i+1],positions[i+2]),i);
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
