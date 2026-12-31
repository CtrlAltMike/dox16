// Small fittings shared by the working boats and the boats in their slips.
// Positions are in metres, relative to the deck or mounting rail.
const steel=0x3c6d2d9,black=0x121b21,white=0xf3f5ef,navy=0x122641;
const turn=2*Math.PI;
export function winch(b,x,y,z,k,rope){
 const at=(h,r=0,a=0)=>[x+k*r*Math.cos(a),y+k*h,z+k*r*Math.sin(a)];
 for(const [lo,hi,r,top,col] of [
   [0,.036,.129,.123,black],[.036,.071,.122,.095,steel],[.071,.181,.083,.073,steel],
   [.181,.199,.074,.104,steel],[.199,.214,.097,.097,black],[.214,.229,.1,.094,steel],
   [.229,.24,.076,.066,black],[.24,.247,.037,.037,steel],[.247,.248,.02,.02,black]
 ])b.rod(at(lo),at(hi),k*r,col,k*top,14);
 b.tube(t=>at(.083+.076*t,.094-.009*t,t*turn*3.6),49,.011*k,rope);
 b.rod(at(.199,.097,.1),at(.24,.086,.86),.016*k,black);
}
export function coiledLine(b,x,y,z,k,rope,side=1){
 // A belayed hank hanging from a rail. Each turn settles a little lower.
 b.tube(t=>{
   const a=turn*5*t;
   return [x+k*(.128+.025*t)*Math.sin(a),y+k*(.228*Math.cos(a)-.164-.073*t),z+side*k*(.104*t+.016*Math.sin(a*2))];
 },82,.013*k,rope);
 b.tube(t=>[x+.12*k*Math.sin(3*turn*t),y+k*(-.062-.072*t),z+side*k*(.05+.083*Math.cos(3*turn*t))],35,.014*k,rope);
}
export function fender(b,x,y,z,size,cord,c=white){
 const p=h=>[x,y+size*h,z];
 b.rod(p(-.259),p(.259),size*.136,c,size*.136,14);
 for(const s of [-1,1]){
   b.rod(p(.259*s),p(.305*s),size*.136,c,size*.117,14);
   b.rod(p(.305*s),p(.365*s),size*.117,navy,size*.045,14);
   b.rod(p(.365*s),p(.399*s),size*.045,navy);
 }
 b.rod(p(.379),cord,size*.013,white);
}
