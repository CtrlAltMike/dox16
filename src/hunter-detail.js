import {Shape,ExtrudeGeometry} from 'three';
import {moulding,cushion} from './yacht-upholstery.js';

const pi=Math.PI,{sin,cos}=Math;
const chrome=0x3c8d0d3,metal=0xaeb6bd,white=0x4eeeee7,black=0x0c1116,navy=0xb283952,
   salt=0xbede6d6,teak=0x5ab7545,maroon=0xb913931;
const sides=[-1,1];
function fastener(b,x,y,z,r=.009){
 b.rod([x,y,z],[x,y+.003,z],r,chrome,r*.86,10);
 b.box(x,y+.003,z,r*1.21,.0008,.0017,black);
}
export function hatch(b,x,y,w){
 // Sandwich the smoke acrylic between a rubber weather seal and a
 // radiused aluminium extrusion. Two dogs under the lip, hinges forward.
 moulding(b,x,y-.027,0,w+.015,.044,w+.015,.016,0x66645e);
 moulding(b,x,y,0,w,.079,w,.028,metal);
 moulding(b,x,y+.039,0,w-.026,.015,w-.026,.007,black);
 moulding(b,x,y+.046,0,w-.061,.014,w-.061,.006,0x21a3548);
 for(const s of sides){
   const z=w*.299*s;
   b.rod([x+w*.469,y+.057,z-.058],[x+w*.469,y+.057,z+.058],.014,chrome,.014,12);
   for(const e of sides){
     b.box(x+w*.464,y+.048,z+.034*e,.043,.019,.025,metal);
     fastener(b,x-w*.474,y+.047,w*.384*s+e*.026,.005);
   }
   const a=x-w*.346;
   b.rod([a,y+.051,z],[a,y+.064,z],.027,black,.027,20);
   b.rod([a,y+.064,z],[a,y+.067,z],.018,chrome,.016,16);
   b.rod([a,y+.068,z],[a-.034,y+.069,z-s*.051],.011,black,.016,10);
 }
}
export function deckDetails(b,edge,roof){
 for(const s of sides){
   // Mount the coachroof rails, currently several centimetres above the deck.
   for(const x of [-1.8,-.892,.012,.91,1.81]){
     const [a,h,z]=roof(x,s*.962);
     b.rod([a,h-.025,z],[a,h+.039,z],.017,chrome);
     b.rod([a,h-.011,z],[a,h+.008,z],.037,chrome,.032,12);
   }
   // Recessed deck fill caps, contrasting safety margins and boarding gate pins.
   for(const x of [-1.67,2.49]){
     const [a,h,z]=edge(x,s,.007,.246);
     b.rod([a,h-.014,z],[a,h+.006,z],.061,chrome,.058,22);
     b.rod([a,h+.006,z],[a,h+.008,z],.043,black,.043,20);
     b.rod([a,h+.008,z],[a,h+.011,z],.039,metal,.039,20);
     b.box(a,h+.011,z,.047,.003,.009,black);
   }
   for(const x of [-3.94,-2.23,-.54,1.26,2.97,4.46]){
     const [,y,z]=edge(x,s,.041,.09);
     for(const d of sides)fastener(b,x+.051*d,y,z);
     b.rod([x,y,z],[x,y+.068,z-.004*s],.025,chrome,.019,10);
   }
 }
 // Mast heel collar, exit sheaves, halyard cleats, track and inspection plate.
 for(const [y,r,c] of [[1.955,.169,black],[1.993,.16,chrome],[2.026,.134,metal],[2.257,.119,chrome]])
   b.rod([1.605,y,0],[1.605,y+.037,0],r,c,r*.97,22);
 for(const s of sides){
   for(let i=0;i<3;i++){
     const x=1.543+i*.057,z=s*.12;
     b.rod([x,2.067,z],[x,2.139,z+s*.029],.025,black,.019);
     b.rod([x-.022,2.104,z],[x+.022,2.104,z],.017,chrome);
   }
   b.rod([1.623,2.316,s*.101],[1.623,2.602,s*.101],.021,chrome);
 }
 moulding(b,1.714,2.631,0,.015,.219,.097,.005,0x485562);
 for(let i=-2;i<=2;i++)b.box(1.723,2.631+.027*i,0,.003,.006,.064,metal);
}

// The two stainless legs turn into one handhold over the central plotter.
export function binnacle(b){
 const x=-3.76;
 for(const s of sides){
   const z=s*.193;
   b.rod([x,1.44,z],[-3.51,2.702,z],.018,chrome,.018,14);
   b.rod([x,1.44,z],[x,1.477,z],.047,chrome,.031,14);
   for(let i=0;i<3;i++){
     const a=i*pi*2/3;
     fastener(b,x+.031*cos(a),1.469,z+.031*sin(a),.005);
   }
   b.tube(t=>[-3.51+.038*sin(t*pi/2),2.702+.167*sin(t*pi/2),z*cos(t*pi/2)],24,.018,chrome,12);
   for(const y of [2.52,2.766])b.rod([-3.54,y,z],[-3.467,y,z],.025,chrome,.025,12);
 }
 moulding(b,-3.52,2.65,0,.112,.32,.484,.039,white);
 moulding(b,-3.581,2.65,0,.019,.273,.449,.009,black);
 b.box(-3.59,2.65,-.019,.002,.232,.37,0x28475a);
 for(let i=0;i<4;i++)b.box(-3.596,2.735-.038*i,.192,.01,.026,.035,metal);
 b.rod([-3.595,2.56,.192],[-3.608,2.56,.192],.02,chrome,.019,16);
 for(let i=-3;i<=3;i++)b.box(-3.462,2.571,.033*i,.006,.027,.009,metal);

 // Three instrument covers around the tiered compass bowl.
 moulding(b,-3.687,2.235,0,.326,.086,.692,.042,white);
 for(const s of sides){
   const z=.236*s;
   moulding(b,-3.711,2.29,z,.161,.037,.159,.017,0xb7b9b6);
   for(const j of [-1,1])b.tube(t=>[-3.711+.046*j+.009*sin(t*pi),2.308,z+.13*(t-.5)],12,.0015,0xaaaead);
 }
 moulding(b,-3.538,2.31,0,.16,.084,.317,.03,white);
 moulding(b,-3.536,2.358,0,.141,.035,.147,.016,black);
 for(let j=-4;j<=4;j++)b.rod([-3.55+.011*j,2.375,-.054],[-3.529+.011*j,2.375,.054],.0019,0x343b3e);
 for(const [y,rad,c] of [[2.267,.142,white],[2.284,.131,white],[2.299,.122,chrome],[2.302,.119,white],[2.313,.1,black]])
   b.rod([x,y,0],[x,y+.017,0],rad,c,rad-.004,44);
 for(let j=0;j<6;j++)fastener(b,x+.108*cos(pi*j/3),2.319,.108*sin(pi*j/3),.005);
 b.ball(x,2.327,0,.095,.065,.095,black);
 b.rod([x+.099,2.331,0],[x+.07,2.385,0],.002,0xfbd145);
 b.rod([x-.099,2.331,0],[x-.07,2.385,0],.002,0xfbd145);
 // Starboard switch block holds the ignition and its hanging key.
 b.rod([x,2.205,.276],[x,2.205,.565],.02,chrome,.02,14);
 moulding(b,-3.745,2.229,.565,.057,.145,.176,.022,white);
 moulding(b,x+.109,1.79,0,.028,.298,.144,.012,0xc6c7bc);
 moulding(b,x+.125,1.79,0,.008,.272,.128,.003,white);
 // Recessed drink holders and the centreline brace down to the sole.
 moulding(b,-3.475,1.911,0,.272,.058,.416,.029,white);
 for(const [a,z] of [[-3.52,-.107],[-3.52,.107],[-3.408,0]]){
   b.rod([a,1.937,z],[a,1.945,z],.059,white,.056,26);
   b.rod([a,1.945,z],[a,1.946,z],.049,0x686965,.048,26);
   b.rod([a,1.946,z],[a,1.947,z],.039,0x424344,.038,26);
 }
 for(const s of sides){
   b.rod([x+.04,1.894,.192*s],[-3.466,1.894,.192*s],.016,chrome);
   b.rod([x+.036,1.894,.192*s],[x+.036,1.894,.09*s],.016,chrome);
 }
 b.tube(t=>[-3.36+.449*sin(t*pi/2),1.443+.458*cos(t*pi/2)**.44,0],36,.021,chrome,12);
 b.rod([-2.911,1.44,0],[-2.911,1.48,0],.052,chrome,.026,16);
 b.rod([-3.764,2.047,-.102],[-3.764,2.047,-.203],.046,chrome,.043,16);
 b.rod([-3.764,2.047,-.203],[-3.764,2.047,-.216],.031,black,.031,16);
 // VHF remote clipped to the starboard rail of the pedestal, with a
 // small speaker grille and a coiled lead returning under the console.
 b.rod([x,2.085,.097],[x,2.085,.296],.015,chrome);
 moulding(b,x,2.085,.296,.053,.115,.066,.014,metal);
 moulding(b,x-.046,2.085,.296,.055,.156,.083,.023,black);
 b.box(x-.074,2.116,.296,.004,.046,.057,0x5d9e97);
 for(let i=0;i<5;i++)b.box(x-.074,2.029+.008*i,.296,.004,.003,.046,0x485054);
 for(const s of sides)b.box(x-.074,2.079,.296+s*.015,.005,.011,.021,s>0?0xce4524:metal);
 b.tube(t=>{
    const a=t*32*pi;
    return [x-.047+.011*sin(a),2.013-.248*sin(pi*t)+.011*cos(a),.296-.19*t];
 },144,.0036,black,5);
 for(let i=0;i<6;i++){
   const a=i*pi/3;
   b.rod([-3.976,2.125+.046*cos(a),.046*sin(a)],[-3.983,2.125+.046*cos(a),.046*sin(a)],.005,chrome);
 }
}

// Aft cushions wrap around the wheel but leave the walk-through clear.
// The foam, piping and glass moulding use the same outline.
function corner(b,s,col){
 const path=new Shape();
 path.moveTo(-4.047,.662);path.lineTo(-4.047,1.202);path.lineTo(-4.572,1.202);
 path.quadraticCurveTo(-4.94,1.202,-4.94,.852);
 path.lineTo(-4.94,.396);path.quadraticCurveTo(-4.94,.337,-4.87,.337);
 path.lineTo(-4.65,.337);path.bezierCurveTo(-4.508,.337,-4.594,.662,-4.363,.662);
 path.closePath();
 function pad(y,h,r,c){
   const g=new ExtrudeGeometry(path,{depth:h-2*r,curveSegments:12,bevelSegments:4,bevelSize:r,bevelThickness:r});
   b.solid(g.rotateX(-pi/2).scale(1,1,-s).translate(0,y+r,0),c);
 }
 pad(1.409,.327,.026,white);pad(1.736,.061,.014,col);
 b.tube(t=>{const p=path.getPointAt(t);return [p.x,1.794,p.y*s]},80,.0034,0x524d45);
}
export function seats(b){
 const col=0xb938573;
 moulding(b,-3.783,1.424,0,2.38,.043,1.578,.02,white);
 moulding(b,-3.786,1.445,0,2.312,.003,1.242,.001,0xcfcfcf7);
 moulding(b,-4.411,1.447,0,1.068,.004,.527,.002,0x666966);
 moulding(b,-4.411,1.449,0,1.06,.004,.519,.002,0xcfffff9);
 b.rod([-4.023,1.45,0],[-4.023,1.453,0],.024,black,.024,18);
 for(const s of sides){
   corner(b,s,col);
   for(const x of [-3.923,-4.875])fastener(b,x,1.451,.226*s);
   moulding(b,-3.32,1.565,s*.961,1.453,.36,.636,.051,white);
   moulding(b,-3.657,1.673,s*1.287,2.126,.389,.16,.043,white);
   // Rounded ends of the quarter coamings above the swim steps.
   moulding(b,-5.055,1.642,s*.941,.162,.443,.041,.017,white);
   b.skin((u,v)=>{
     const a=u*pi/2,r=.266+.16*v;
     return [-4.71-r*sin(a),1.864,s*(.941+r*cos(a))];
   },16,1,white);
   for(const r of [.266,.426])b.skin((u,v)=>[-4.71-r*sin(u*pi/2),1.413+.451*v,s*(.941+r*cos(u*pi/2))],16,1,white);
   for(const x of [-2.963,-3.682]){
     cushion(b,x,1.768,.93*s,.713,.077,.543,col,0x625648);
     moulding(b,x,1.577,.641*s,.582,.215,.012,.006,0x8c908f);
     moulding(b,x,1.577,.634*s,.574,.206,.011,.005,white);
     b.rod([x,1.636,.63*s],[x,1.636,.61*s],.022,chrome,.019,16);
     b.box(x,1.636,.609*s,.029,.006,.004,black);
   }
   moulding(b,-4.024,1.447,.555*s,.183,.009,.065,.004,chrome);
   for(let i=-4;i<=4;i++)b.box(-4.024+i*.018,1.452,.555*s,.009,.002,.05,black);
 }
 moulding(b,-3.991,1.866,1.226,.633,.128,.084,.014,0x5b6062);
 moulding(b,-3.991,1.866,1.18,.604,.112,.016,.008,black);
 for(const x of [-4.18,-4.065,-3.95]){
   b.rod([x,1.866,1.176],[x,1.866,1.168],.05,chrome,.05,24);
   b.rod([x,1.866,1.168],[x,1.866,1.165],.044,0x232b31,.044,24);
   b.rod([x,1.866,1.163],[x+.021,1.888,1.163],.002,0xe6ded2);
 }
 b.box(-3.802,1.866,1.165,.043,.064,.018,0x9e3022);
 // Hatch boards slide into black channels on either side of the steps.
 for(let i=0;i<3;i++)moulding(b,-2.698,1.526+i*.179,0,.026,.174,.66,.009,teak);
 for(const s of sides)b.rod([-2.716,1.439,.341*s],[-2.716,2.01,.341*s],.016,chrome);
 b.rod([-2.74,1.927,-.128],[-2.74,1.927,.128],.011,chrome);
 for(const s of sides)b.rod([-2.74,1.927,s*.123],[-2.697,1.927,s*.123],.011,chrome);
}
