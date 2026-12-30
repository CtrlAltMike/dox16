// Walkable paths in the floor plan's original feet, including the U-shaped stair.
const mainAreas=[
  [.54,18.52,.66,9.82],[5.86,18.45,9.78,14.11],
  [2.45,4.72,10.91,14.1],[3.16,6.23,11.08,13.67],[2.41,4.09,13.85,15.49],
  [18.28,19.45,5.86,12.24],[19.2,26.79,5.58,12.36],[19.18,20.2,12.06,12.65],
  [20.01,22.31,4.31,5.96],
  [5.99,7.99,13.78,20.64],[1.87,10.28,20.36,28.86],
  // The stair landing leads to the short hall behind the bell. Turn
  // through the opening between the end of the cooktop and the far jamb.
  [15.63,17.92,13.77,17.55],[15.99,17.92,17.36,23.44],
  [16.01,22.13,18.99,20.94],[19.27,22.13,17.38,23.8],
  [20.47,22.36,23.15,26.16],
  // The cross hall runs back to the small bedroom, clear of the stair
  // enclosure. Only the side opening above connects to the galley.
  [9.45,17.92,21.926,23.44],
  [14.405,16.002,23.21,24.966],[13.639,15.914,24.54,28.7],
  [-.66,29.03,-3.21,-.52],[-.66,-.42,-1.1,30.5],[-.53,.56,10.82,15.56],
  [-.6,4.28,15.22,19.3],[-.6,.61,16.74,30.5],
  [-.66,29.03,30.25,30.52],[28.04,29.11,-1.91,30.49],
  [26.49,28.37,13.74,30.37],[19.49,28.8,-.86,4.52],
  [-.6,.38,11.46,13.4]
];
const upperAreas=[
 [15.73,26.87,15.34,26.36],[15.1,16.1,18.53,20.85],
 [9.24,16.63,21.87,23.68],[7.76,10.02,21.96,23.55],
 [.57,8.11,15.22,23.68],[.63,5.26,23.34,29.15],
 [11.2,12.6,23.43,25.11],[6.9,15.15,24.87,28.9],[10.19,11.94,24.57,25.08],
 // Full upper deck and the open half of the bedroom slider, in plan feet.
 [20.32,22.39,13.41,15.97],[19.76,26.78,5.62,13.88]
];
const mainObstacles=[
 // Window sofa, dark settee with the hanging throws, and coffee table.
 [5.775,13.99,.5,3.923],[13.83,17.78,1.25,8.56],
 [5.43,10.65,4.19,6.26],
 [.25,3.47,.41,6.42],[1.325,5.114,6.21,9.54],
 // Bench under the keys, projecting keyboard and instrument case.
 [17.86,18.62,12.58,14.18],
 [9.76,13.46,11.4,12.98],[8.87,14.31,12.01,14.39],[13.68,15.47,12.9,14.23],
 [20.10,21.92,11.62,13.36],[24.23,26.05,11.62,13.36],
 [23.119,24.813,5.827,7.58],[22.615,24.31,10.013,11.88],[24.81,26.28,7.815,9.534],
 // Main-floor twin and headboard flush in the window corner. Keep the foot clear.
 [1.3,5.18,19.99,27.04],
 [12.12,13.6,24.47,29.4],[15.886,16.78,24.35,26.84],
 [26.05,29.43,16.01,28.16],[7.12,12.52,-1.65,-.17]
];
const upperObstacles=[
 // Floating bed, desk and swivel chair. Leave a clear walk to the overlook.
 [.225,8.5,14.825,18.03],[.22,5.83,26.86,29.6],[2.146,4.91,24.58,27.31],
 // The chest is against the terrace wall. Keep the aisle in front of the closet open.
 [15.939,18.813,14.842,16.771],[19.37,27.4,17.69,25.43],
 [24.93,27.03,16.84,17.92],[24.93,27.03,25.17,26.279],
 // Vanity, glass shower enclosure and toilet, in plan feet.
 [13.52,16.06,25.03,28.52],[6.21,9.01,24.39,29.43],[9.297,11.05,27.047,29.46]];
const contains=(r,x,z)=>x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3];
export const canStand=(x,z,up)=>{
 if(!up&&x>=-7.43&&x<=-2.98&&z>=-1.51&&z<=282.9){
   if(z>253.52)return x>=-7.38&&x<=-3.09;
   if(x>=-3.7&&[4.36,8.9,10.16,18.21,23.01,27.35,29.54,76,111.47,159,203,245].some(y=>Math.abs(z-y)<.86))return false;
   if(x<=-6.72&&[12.28,13.7,17.23,22.1,31.09,54,96.5,139,183,222].some(y=>Math.abs(z-y)<.84))return false;
   return true;
 }
 if(!up&&x>=-3.72&&x<.45&&z>=15.64&&z<18.04)return true;
 if(!(up?upperAreas:mainAreas).some(b=>contains(b,x,z)))return false;
 if((up?upperObstacles:mainObstacles).some(b=>contains(b,x,z)))return false;
 if(!up&&Math.hypot(x-1.318,z-15.37)<.72)return false;
 if(!up&&Math.hypot(x-26.645,z+.916)<1.79)return false;
 if(!up&&Math.hypot(x-23.43,z-8.757)<1.99)return false;
 return true;
};
export const stairHeight=(x,z)=>{
 if(x<9.18||x>15.88||z<15.21||z>20.83)return null;
 // Keep the visitor in front of the pine case on the first half of the turn.
 if(x<9.82&&z<18.29)return null;
 if(x>11.16&&Math.abs(z-18.04)<.29)return null;
 return 4.55+(z<18?-4.55:4.55)*Math.max(0,Math.min(1,(x-11.4)/3.82));
};

// Both keyboard and pointer walks use the same floor and stair transitions.
// Steps are small enough that a move cannot skip a wall or change storeys.
export function stepHeight(x,z,level){
 const stairs=stairHeight(x,z);
 if(stairs!==null&&Math.abs(level-stairs)<.62)return stairs;
 const floor=level>4.55?9.1:0;
 return Math.abs(level-floor)<=.65&&canStand(x,z,floor>0)?floor:null;
}

// A floor tap aims at the point under the cursor. A long or horizontal
// sightline asks for a few paces, never a trek to the far shore.
// Input distances are plan feet. The viewing direction is a unit vector.
export function planStride(x,z,level,eye,dx,dz,dy){
 const flat=Math.hypot(dx,dz);
 if(flat<.001)return null;
 const heading=Math.atan2(dx,dz);
 // Some close-ups put the lens over the table or desk. Set the first
 // foot down on the nearest clear side before taking another stride.
 if(stepHeight(x,z,level)===null){
   for(let distance=.08;distance<1.6;distance+=.08){
     for(let i=0;i<32;i++){
       const angle=heading+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/16;
       const ax=Math.sin(angle),az=Math.cos(angle);
       if(canStand(x+ax*distance,z+az*distance,level>0)){
         return {x,z,heading,face:null,ax,az,distance,level,settle:true};
       }
     }
   }
   return null;
 }
 const reach=dy<-.001?Math.min(6.6,Math.max(.25,eye*flat/-dy)):6.6;
 const samples=Math.ceil(reach/.075);
 function trace(offset){
   const angle=heading+offset;
   const ax=Math.sin(angle),az=Math.cos(angle);
   let h=level,distance=0;
   for(let i=1;i<=samples;i++){
     const d=reach*i/samples;
     const next=stepHeight(x+ax*d,z+az*d,h);
     if(next===null)break;
     h=next;
     distance=d;
     // Intersect the stairs at their own height rather than the floor below.
     if(dy<0&&eye+level+d*dy/flat<=h)break;
   }
   return {ax,az,distance,level:h};
 }
 let path=trace(0);
 // A small correction gets past a jamb or piling. Keep a clear line of
 // sight to the destination and never route around an unseen corner.
 if(path.distance<reach-.4){
   let best=path.distance+.38;
   // At the dock the camera faces the front door across a piling. Stay
   // on the boards until the gangway instead of stopping at the edge.
   const onPier=level===0&&x< -2.98;
   const offsets=[.12,-.12,.26,-.26];
   if(onPier){
     const lane=Math.atan2(-5.15-x,Math.sign(dz)*4.8);
     const angle=Math.atan2(Math.sin(lane-heading),Math.cos(lane-heading));
     if(Math.abs(angle)<1.04)offsets.push(angle);
   }
   for(const offset of offsets){
     const test=trace(offset);
     const score=test.distance*(1-(onPier ? .85 : 1.35)*Math.abs(offset));
     if(score>best){best=score;path=test}
   }
 }
 // Leave enough space to see the return flight. On a U-turn the first
 // click faces along the landing, the next faces down (or up) the stairs.
 const endX=x+path.ax*path.distance,endZ=z+path.az*path.distance;
 let face=null;
 if(path.level===4.55&&path.distance>1.25){
   if(endX<=11.12&&path.ax<-.86&&level!==4.55){
     path.distance=Math.min(path.distance,(10.52-x)/path.ax);
     face=endZ<18?0:-Math.PI;
   }else if(level===4.55&&endX<=11.16&&Math.abs(path.az)>.86&&
      ((z<18&&endZ>=19.21)||(z>18&&endZ<=16.72))){
     const center=path.az>0?19.48:16.47;
     path.distance=Math.min(path.distance,(center-z)/path.az);
     face=Math.PI/2;
   }
 }
 return {x,z,heading,face,...path};
}

// Change the room controls without jumping to that room's preset camera.
export function walkingPlace(x,z,level){
 if(level>0&&level<9.1)return 'Stair landing';
 if(level===9.1){
   if(z<14.45)return 'Terrace';
   if(x<8.4&&z<24||x<6)return 'Office bedroom';
   if(x<15.3&&z>24)return 'Upper bath';
   return x<15.8?'Upstairs':'Primary bedroom';
 }
 if(x< -1)return z>42?'Fairview dock':'Dock approach';
 if(x<5.5&&z>11&&z<19.7)return 'Front door';
 if(z<0||x>19&&z<5.16)return 'Deck to downtown';
 if(x>27.5)return 'Marina';
 if(x<10.4&&z>20.2)return 'Office';
 if(z>23.8&&x<16.8)return 'Main bath';
 if(z>17.6)return x>18?'Galley':'Downstairs hall';
 if(x>15.48&&z>=9.5&&x<18.8)return 'Kitchen passage';
 if(x>18.8)return z>9.5?'Dining room':'Kitchen';
 return x<6&&z>10?'Entry hall':'Living room';
}
