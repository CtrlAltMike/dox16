import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// In metres. Rolled edges pick up the windows even on the narrow mouldings.
export function moulding(b,x,y,z,l,h,d,r,c,angle=0){
 const g=new RoundedBoxGeometry(l,h,d,1,r);
 if(angle)g.rotateY(angle);
 b.solid(g.translate(x,y,z),c);
}

const {sin,cos,PI,abs,pow,sign}=Math;
const curve=(x,k)=>sign(x)*pow(abs(x),k);

// Sample both faces around a sewn perimeter. The crown and the crushed
// leading edge are separate from the piping. Map the same pattern onto a
// seat, a back, or a return cushion, using their own local normal.
export function cushion(b,x,y,z,l,h,d,col,thread,axis='y'){
 const back=axis!=='y';
 const a=(axis==='x'?d:l)*.5,w=(back?h:d)*.5,thick=(axis==='x'?l:back?d:h)*.5;
 const project=(u,v,n)=>{
   if(axis==='x')return [x+n,y+v,z+u];
   if(axis==='z')return [x+u,y+v,z+n+sign(z)*.086*v];
   return [x+u,y+n,z+v];
 };
 // Distribute samples along the straight runs as well as in the corners.
 const edge=(i,f,t)=>{
   const angle=(i+.001)*PI*2,c=cos(angle),s=sin(angle);
   const u=curve(c,.32),v=curve(s,.32);
   const r=1/Math.sqrt(u*u+v*v);
   const round=.044;
   const dx=(a-round)*u+round*r*u, dz=(w-round)*v+round*r*v;
   return project(f*dx,f*dz,t);
 };
 for(const side of [-1,1]){
   const point=(u,v)=>{
     const t=PI*.5*v;
     const f=1-.19*(1-cos(t))**2-.79*v**7;
     const n=side*thick*(.77*curve(sin(t),.54)+.23*(1-f*f));
     return edge(u,f,n);
   };
   b.skin(point,36,7,col);
   b.tube(t=>point(t,.4),36,.0036,thread,5);
   // Flatten the last two percent to close the centre without a pole.
   b.skin((u,v)=>edge(u,v*.02,side*thick),36,1,col);
 }
}

// Two pieces of fabric meeting in a pinched seam at the four corners.
export function pillow(b,x,y,z,size,angle,col,cord,motif){
 const shape=(u,v,s)=>{
   const m=(1-u*u)*(1-v*v);
   const a=size*.5*u*(1-.143*(1-v*v)),d=size*.5*v*(1-.108*(1-u*u));
   const wrinkle=sin(19*u+2*v)*sin(13*v-u)*.012*pow(Math.max(m,0),.3);
   const depth=.217*size*pow(Math.max(m,0),.52)+.005+wrinkle;
   return [x+a*cos(angle)-d*sin(angle),y+.9*d*cos(angle)+a*sin(angle)-.43*s*depth,
     z+sign(z)*(.47*d+.9*s*depth)];
 };
 for(const s of [-1,1]){
   b.skin((u,v)=>shape(u*2-1,v*2-1,s),18,18,col,
     motif==null?undefined:(u,v)=>[2+motif+.01+.98*(z>0?1-u:u),.01+.98*v]);
   for(const along of [true,false])b.tube(t=>along?shape(s,t*2-1,0):shape(t*2-1,s,0),16,.006,cord);
 }
}
