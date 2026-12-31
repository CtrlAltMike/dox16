import {moulding as casework} from './yacht-upholstery.js';

// H41 deck hardware layout, items 13–17 and 31. Local axes match the
// hull stations in tinuviel.js. Positive z is the starboard quarter.
const white=0x4f9faf4,glass=0x4e9eee9,steel=0x3c6cdd2,shadow=0x515a5f,
  dark=0x1d2631,grip=0xc7ccc6,navy=0x1b2a40;
const sides=[-1,1],mix=(a,b,t)=>a+(b-a)*t,pi=Math.PI;
const channel=.319,locker=1.104,top=1.414;
const sweep=z=>.051*z*z;
const pos=(x,y,z)=>[x+sweep(z),y,z];

// Round the corners of the moulded GRP. Preserve straight runs between
// radii so the tread and its non-skid insert sit on the same plane.
function fillet(points,axes=2){
 const result=[points[0].slice(0,axes)];
 for(let i=1;i<points.length-1;i++){
   const p=points[i].slice(0,axes),r=points[i][axes]??.026;
   const offset=q=>{
     const t=r/Math.hypot(...p.map((v,k)=>v-q[k]));
     return p.map((v,k)=>mix(v,q[k],t));
   };
   const a=offset(points[i-1]),c=offset(points[i+1]);
   for(let j=0;j<=5;j++){
     const t=j/5;
     result.push(a.map((v,k)=>mix(mix(v,p[k],t),mix(p[k],c[k],t),t)));
   }
 }
 result.push(points.at(-1).slice(0,axes));
 return result;
}
function bent(b,points,r,color=steel){
 const curve=fillet(points,3);
 b.tube(t=>{
   const f=t*(curve.length-1),i=Math.min(curve.length-2,Math.floor(f));
   return curve[i].map((v,k)=>mix(v,curve[i+1][k],f-i));
 },curve.length-1,r,color,8);
}
function lockerLids(b,s){
 // The two hinged lids rest on the same broad ledge. The channels
 // drain outside the centre section holding the folded ladder.
 const corner=(t,r,y)=>{
   // Sample half a segment past the axes so each straight edge joins
   // two corners and the last vertex meets the first.
   const a=2*pi*(t+.5/40);
   const x=-5.665+r*(Math.cos(a)*.048+Math.sign(Math.cos(a))*.103);
   const z=s*(.703+r*(Math.sin(a)*.048+Math.sign(Math.sin(a))*.285));
   return pos(x,y,z);
 };
 b.skin((u,v)=>corner(u,v,.832),40,1,shadow);
 b.skin((u,v)=>corner(u,v*.955,.842),40,1,white);
 b.skin((u,v)=>corner(u,.955,.832+.01*v),40,1,glass);
 b.skin((u,v)=>corner(u,v*.81,.844),40,1,grip);
 for(const z of [.461,.94]){
   b.box(...pos(-5.499,.844,s*z),.056,.014,.077,steel);
   b.rod(pos(-5.50,.854,s*(z-.04)),pos(-5.50,.854,s*(z+.04)),.01,steel);
 }
 const disk=(x,y,z,r,c)=>b.rod(pos(x,y,z),pos(x,y+.012,z),r,c,r,16);
 disk(-5.748,.846,s*.703,.046,steel);
 disk(-5.748,.858,s*.703,.031,dark);
 b.rod(pos(-5.762,.871,s*.703),pos(-5.73,.871,s*.703),.009,steel);
 // Grab handle at each end of the recessed boarding ladder.
 const z=s*.345;
 bent(b,[[-6.004,.381,z],[-6.024,.733,z,.049],[-5.823,.743,z]],.017);
 for(const [x,y] of [[-6.004,.399],[-5.845,.743]])disk(x,y,z,.032,steel);
}
function ladder(b){
 for(const s of sides){
   const z=.208*s;
   b.box(-6.021,.405,z,.11,.038,.077,steel);
   b.rod([-6.043,.432,z-.049],[-6.043,.432,z+.049],.025,steel);
   for(let j=0;j<3;j++){
     const h=.435+.032*j;
     b.rod([-6.047,h,z],[-5.74,h,z],.017-j*.0015,steel);
     b.rod([-5.804,h,z],[-5.776,h,z],.019,navy);
     b.rod([-6.059+.094*j,h,z],[-6.059+.094*j,h,0],.016,steel);
   }
 }
 for(let j=0;j<3;j++){
   b.box(-6.059+.094*j,.449+.032*j,0,.057,.023,.375,dark);
   for(const d of [-1,1])b.rod([-6.059+.094*j+d*.017,.462+.032*j,-.182],
     [-6.059+.094*j+d*.017,.462+.032*j,.182],.003,grip);
 }
}

export function transom(b,section){
 // The after edge of the rub rail turns down and around the swim
 // platform. A curved lip blends each quarter into the locker recess.
 const lip=(h,s,t)=>{
   const [x,y,z]=section(0,h,s);
   const span=Math.min(locker,Math.abs(z)-.04);
   const reach=.072+.10*Math.sin(pi*(h-.12)/(top-.12));
   const a=t*pi*.5;
   return [x-reach*Math.sin(a),y,s*span+(z-s*span)*Math.cos(a)];
 };
 const edge=h=>lip(h,1,1)[0]-sweep(locker);
 const foot=edge(.384),cap=edge(top);
 // A continuous platform, two shallow locker lids and a narrower
 // walk-through. Sink the bottom tread well below the cockpit sole.
 const side=fillet([[foot,.384],[-5.897,.384,.031],[-5.845,.828,.039],
    [-5.446,.828,.038],[-5.381,1.342,.055],[cap,top]]);
 const center=fillet([[foot,.384],[-5.697,.384],[-5.674,.694],[-5.492,.694],
    [-5.46,.968],[-5.26,.968],[-5.23,1.205],[-5.049,1.205],[-5.025,top,.026],[-4.86,top]]);
 function panel(points,from,to){
   b.skin((u,v)=>{
     const d=v*(points.length-1),i=Math.min(points.length-2,Math.floor(d));
     const p=points[i],q=points[i+1];
     return pos(mix(p[0],q[0],d-i),mix(p[1],q[1],d-i),mix(from,to,u));
   },8,points.length-1,white);
 }
 panel(center,-channel,channel);
 // Close the flat bottom and boot stripe all the way around the tail.
 for(const [lo,hi,col,n] of [[-.52,.094,0x122739,15],[.094,.12,glass,2]]){
   b.skin((u,v)=>section(0,mix(lo,hi,v),2*u-1),6,n,col);
 }
 b.skin((u,v)=>{
   const [x,y,z]=lip(mix(.12,.384,v),1,1),k=u*2-1;
   return [x+(k*k-1)*sweep(z)*v,y,z*k];
 },20,12,white);
 for(const s of sides){
   panel(side,s*channel,s*locker);
   b.skin((u,v)=>lip(mix(.12,top,v),s,u),13,49,white);
   b.tube(t=>{const p=lip(mix(.14,top,t),s,0);p[2]+=.003*s;return p},42,.021,steel);
   // Return the inner wall to the edge of the shelf, including the
   // horizontal parts of the step profile.
   function wall(profile,limit,z){
     for(let j=1;j<profile.length;j++){
       const [x0,y0]=profile[j-1],[x1,y1]=profile[j];
       if(y1===y0)continue;
       b.skin((u,v)=>{
         const y=mix(y0,y1,v);
         return pos(mix(mix(x0,x1,v),limit(y),u),y,z);
       },1,Math.max(1,Math.ceil((y1-y0)*32)),glass);
     }
   }
   wall(side,edge,s*locker);
   // Join only the gap between the two profiles. Each tread contributes
   // two break points at the same height, on either side of the step.
   const rows=[...side,...center].map(p=>p[1]).sort((a,b)=>a-b);
   function at(profile,h){
     const i=profile.findIndex(p=>p[1]>=h);
     if(i<=0)return profile[0][0];
     const a=profile[i-1],c=profile[i];
     return mix(a[0],c[0],(h-a[1])/(c[1]-a[1]));
   }
   for(let j=1;j<rows.length;j++){
     const a=rows[j-1],c=rows[j];
     if(c===a)continue;
     const p=(curve,y,dir)=>pos(at(curve,y+dir*.000001),y,s*channel);
     b.quad(p(side,a,1),p(center,a,1),p(center,c,-1),p(side,c,-1),glass);
   }
   b.skin((u,v)=>{
     const [x,,z]=lip(top,s,v);
     return [mix(x,-4.85,u),top,z];
   },3,14,white);
   b.skin((u,v)=>pos(mix(cap,-4.85,u),top,s*mix(channel,locker,v)),4,8,white);
   lockerLids(b,s);
   // Stern quarter mooring fairleads, the transom shower and drain.
   b.rod([-5.395,1.30,s*1.06],[-5.33,1.444,s*1.05],.043,steel);
   b.rod([-5.437,1.45,s*1.06],[-5.178,1.45,s*1.05],.023,steel);
   const fitting=(y,z,r,depth,c)=>{
     const x=-5.446+(y-.828)*.126+sweep(z);
     b.rod([x+.015,y,s*z],[x-depth,y,s*z],r,c,r,19);
   };
   fitting(.917,1.012,.041,.013,steel);fitting(.917,1.012,.027,.025,shadow);
   if(s<0){
     fitting(1.148,.842,.111,.022,steel);fitting(1.148,.842,.094,.03,white);
     fitting(1.148,.842,.021,.042,shadow);
   }
 }
 for(const [x,y,w] of [[-5.583,.694,.124],[-5.36,.968,.128],[-5.14,1.205,.114]]){
   b.box(x,y+.005,0,w,.012,.562,grip);
   b.box(x-w*.48,y+.009,0,.012,.014,.564,navy);
 }
 ladder(b);
 // Lettering on the starboard face follows the convex moulding.
 b.skin((u,v)=>{
   const y=1.012+.165*v;
   return pos(-5.454+(y-.828)*.126,y,.374+.672*u);
 },14,2,white,(u,v)=>[5.049+.322*u,.224+.126*v]);
 b.rod([-4.929,top,0],[-4.929,top+.013,0],.073,steel,.073,18);
 b.rod([-4.929,top+.013,0],[-4.929,top+.016,0],.048,shadow,.048,18);
}

// Straight section of the pushpit between the two aft bends. The bimini
// hinges clamp to this same tube above the padded seat back.
export function pushpit(s,t,h=2.105){
 return [mix(-4.67,-5.183,t),h,s*mix(1.581,1.432,t)];
}
export function railGear(b,edge){
 const teak=0x5976434,canvas=0xb1b2940,cream=0xbefe9d9;
 for(const s of sides){
   // Welded rails wrap around both aft seats. Leave the gate above
   // the ladder clear, except for the removable lifeline.
   const foot=(x,z,h)=>[x,h,z*s];
   for(const [h,end] of [[1.748,.324],[2.105,.64]]){
     bent(b,[edge(-3.94,s,end,.12),[...pushpit(s,0,h),.11],
       [...pushpit(s,1,h),.22],[-5.226,h,s*.397,.081],[-5.203,h-.119,s*.39]],.017);
   }
   for(const [x,z,u,v] of [[-4.54,1.578,-4.59,1.601],[-5.036,1.338,-5.17,1.371],[-5.134,.394,-5.225,.397]]){
     b.rod(foot(x,z,1.402),foot(u,v,2.104),.019,steel);
     b.rod(foot(x,z,1.406),foot(x,z,1.44),.049,steel,.042,12);
     for(let j=0;j<3;j++){
       const a=j*pi*2/3;
       b.rod(foot(x+.032*Math.cos(a),z+.032*Math.sin(a),1.44),
         foot(x+.032*Math.cos(a),z+.032*Math.sin(a),1.446),.006,dark);
     }
   }
   // Stand the teak seats on the coaming. The inboard corners clear
   // both the padded quarter seats and the curved fibreglass return.
   for(const [x,z] of [[-4.794,1.28],[-5.034,1.11]]){
     b.rod(foot(x,z,1.853),foot(x,z,1.896),.023,steel,.023,14);
     b.rod(foot(x,z-.069,1.889),foot(x,z+.163,1.889),.014,steel);
     b.rod(foot(x,z,1.89),foot(x-.033,1.468,1.749),.012,steel);
   }
   for(let j=0;j<6;j++){
     const span=.419-.032*(j-2.5)**2;
     casework(b,-5.079+j*.075,1.919,s*(1.184+.041*j),.069,.037,span,.008,teak);
   }
   b.rod(foot(-4.854,1.251,1.93),foot(-4.854,1.251,1.948),.054,steel,.054,18);
   b.rod(foot(-4.854,1.251,1.947),foot(-4.854,1.251,1.95),.041,dark,.041,18);
   b.rod(foot(-5.122,1.418,2.104),foot(-4.764,1.553,2.104),.043,canvas);
   casework(b,-4.976,1.567,s*.75,.06,.299,.5,.023,white);
   b.rod(foot(-5.029,.594,1.556),foot(-5.029,.87,1.556),.013,steel);
   for(const z of [.594,.87])b.rod(foot(-5.029,z,1.556),foot(-4.999,z,1.556),.013,steel);
 }
 // Quick-release gate, clips and the stern light on the port rail.
 b.tube(t=>[-5.224-.018*Math.sin(pi*t),2.027-.064*Math.sin(pi*t),.397*(2*t-1)],13,.008,steel);
 for(const s of sides)b.rod([-5.224,2.026,.397*s],[-5.233,2.004,.305*s],.014,steel);
 b.box(-5.239,2.096,-.693,.074,.082,.149,dark);
 b.box(-5.28,2.096,-.693,.026,.056,.116,white);
 // Starboard ice chest, stainless shelf and its diagonal braces.
 casework(b,-5.417,1.769,.937,.493,.044,.842,.019,teak);
 for(const z of [.542,1.336]){
   const x=-5.24+.041*z;
   bent(b,[[-5.112,1.45,z],[-5.647,1.735,z,.034],[-5.647,1.934,z]],.015);
   b.rod([-5.118,1.396,z],[-5.118,1.469,z],.035,steel);
   b.rod([x,1.748,z],[x,2.105,z],.016,steel);
   for(const y of [1.748,1.934,2.105])b.rod([x,y-.026,z],[x,y+.026,z],.023,steel);
 }
 bent(b,[[-5.217,1.934,.542],[-5.668,1.934,.542,.044],[-5.668,1.934,1.336,.044],[-5.185,1.934,1.336]],.016);
 casework(b,-5.436,1.979,.94,.399,.374,.702,.048,0x41553b6);
 casework(b,-5.436,2.154,.94,.409,.048,.711,.018,0x4225cc4);
 casework(b,-5.436,2.207,.94,.43,.071,.728,.029,white);
 for(const z of [.709,1.17]){
   b.box(-5.661,2.164,z,.023,.083,.054,steel);
   b.box(-5.676,2.142,z,.012,.033,.037,white);
 }
 for(const s of sides){
   const z=.94+s*.366;
   bent(b,[[-5.568,2.08,z],[-5.568,1.954,z+s*.024,.037],
           [-5.31,1.954,z+s*.024,.037],[-5.31,2.08,z]],.016,white);
   for(const x of [-5.568,-5.31])b.rod([x,2.08,z-s*.049],[x,2.08,z+s*.007],.029,white);
 }
 b.box(-5.64,2.036,.94,.018,.058,.161,white);
 b.box(-5.652,2.036,.94,.008,.039,.136,navy);
 // Lifesling bag hangs outboard of the pushpit. Roll the flap over
 // the face, leaving the printed panel and the two seams visible.
 casework(b,-4.929,1.747,1.613,.384,.586,.168,.056,cream);
 casework(b,-4.929,2.019,1.614,.411,.098,.198,.039,cream);
 for(const x of [-5.03,-4.817]){
   b.box(x,1.751,1.699,.014,.48,.009,0xcac0a9);
   b.rod([x,2.059,1.537],[x,2.112,1.499],.016,navy);
 }
 b.skin((u,v)=>[-5.097+u*.334,1.859+.098*v,1.707],1,1,white,(u,v)=>[5.035+.34*u,.073+.096*v]);
 for(let j=0;j<4;j++)b.box(-4.932,1.842-.013*j,1.701,.18-.016*j,.004,.004,0x8b887d);
 // Port-side rail mount and vented kettle grill.
 b.rod([-5.054,1.75,-1.292],[-5.288,1.997,-1.237],.034,steel);
 b.ball(-5.29,2.059,-1.237,.284,.113,.284,steel);
 b.rod([-5.29,2.07,-1.237],[-5.29,2.172,-1.237],.284,steel,.298,32);
 b.ball(-5.29,2.172,-1.237,.304,.108,.304,steel);
 b.rod([-5.29,2.166,-1.237],[-5.29,2.183,-1.237],.305,dark,.305,36);
 for(const dz of [-.091,.091])b.rod([-5.29,2.259,-1.237+dz],[-5.29,2.318,-1.237+dz],.012,steel);
 b.rod([-5.29,2.318,-1.34],[-5.29,2.318,-1.135],.02,teak);
 for(let i=-5;i<=5;i++){
   const x=-5.29-.293*Math.cos(i*.133),z=-1.237+.293*Math.sin(i*.133);
   b.rod([x,2.124,z],[x-.005,2.148,z],.009,dark);
 }
 // Tank bracket wraps the lower pushpit tube. The can and straps sit
 // entirely aft of the rail, clear of the gate and the barbecue.
 const red=0x4bd2622;
 casework(b,-5.387,1.795,-.716,.226,.341,.31,.037,red);
 casework(b,-5.387,1.611,-.716,.268,.03,.346,.009,steel);
 bent(b,[[-5.387,1.939,-.776],[-5.387,2.021,-.776],[-5.387,2.021,-.658],[-5.387,1.939,-.658]],.014,dark);
 b.rod([-5.387,1.946,-.603],[-5.387,1.975,-.603],.031,red,.028,16);
 b.rod([-5.387,1.975,-.603],[-5.387,2.004,-.603],.033,dark,.033,16);
 for(const z of [-.812,-.621]){
   bent(b,[[-5.49,1.61,z],[-5.249,1.61,z,.022],[-5.214,1.749,z]],.013,steel);
   bent(b,[[-5.503,1.614,z],[-5.503,1.97,z,.038],[-5.269,1.97,z,.038],[-5.269,1.614,z]],.008,navy);
   b.box(-5.263,1.857,z,.013,.035,.026,steel);
   b.box(-5.255,1.857,z,.005,.019,.018,navy);
 }
 for(const s of sides)b.rod([-5.275,1.661,-.716-.075*s],[-5.275,1.9,-.716+.075*s],.009,red);
}
