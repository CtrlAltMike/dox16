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
   // Mainsheet clutches at the after end of the cabin top.
   for(let i=0;i<4;i++){
     const z=s*(.38+.055*i);
     b.tube(t=>[-2.54-.194*t,2.062-.735*t*t,z+s*.081*t],12,.009,[salt,maroon,navy,salt][i]);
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

// Heading card, index marks and stainless retaining ring under the
// binnacle dome. The steering wheel itself is leather over a steel hoop.
export function binnacle(b){
 const x=-3.76;
 for(const [y,rad,c] of [[2.226,.117,chrome],[2.235,.119,black],[2.266,.115,chrome],[2.273,.104,black]])
   b.rod([x,y,0],[x,y+.012,0],rad,c,rad,36);
 b.ball(x,2.274,0,.096,.066,.096,0x111b21);
 const p=(r,y,a)=>[x+r*cos(a),y,r*sin(a)];
 for(let j=0;j<72;j++){
   const a=2*pi*j/72;
   b.rod(p(.094,2.292,a),p(j%6?.088:.076,j%6?2.304:2.319,a),j%6?.0008:.0017,0xf4e3c5,.001,4);
 }
 for(const s of sides){
   b.tube(t=>p(.084,2.307,pi+(t-.5)*.77+s*1.57),12,.0018,0xdab17f);
   b.rod([x-.097,2.276,s*.008],[x-.081,2.318,s*.008],.0016,0xca3827);
 }
 // Pedestal access door and quadrant. Place a pair of cup wells within reach.
 moulding(b,x+.109,1.79,0,.028,.298,.144,.012,0xc6c7bc);
 moulding(b,x+.125,1.79,0,.008,.272,.128,.003,white);
 for(const s of sides){
   b.rod([x,1.43,.192*s],[x,1.47,.192*s],.047,chrome,.031,14);
   for(let i=0;i<3;i++){
     const a=i*pi*2/3;
     fastener(b,x+.031*cos(a),1.466,.192*s+.031*sin(a),.005);
   }
   const z=.16*s;
   moulding(b,-3.514,1.892,z,.269,.041,.316,.019,teak);
   b.rod([-3.702,1.897,.192*s],[-3.585,1.897,.192*s],.017,chrome);
   b.rod([-3.491,1.913,z],[-3.491,1.921,z],.072,chrome,.072,28);
   b.rod([-3.491,1.921,z],[-3.491,1.922,z],.062,black,.062,28);
   b.tube(t=>[-3.491+.075*cos(pi*2*t),1.989,z+.075*sin(pi*2*t)],24,.006,chrome,6);
   for(const v of sides)b.rod([-3.491+.075*v,1.91,z],[-3.491+.075*v,1.99,z],.006,chrome);
 }
 b.rod([-3.764,2.047,-.102],[-3.764,2.047,-.203],.046,chrome,.043,16);
 b.rod([-3.764,2.047,-.203],[-3.764,2.047,-.216],.031,black,.031,16);
 // VHF remote clipped to the starboard rail of the pedestal, with a
 // small speaker grille and a coiled lead returning under the console.
 b.rod([x,2.085,.19],[x,2.085,.296],.015,chrome);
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

export function seats(b){
 const col=0xb263d5f;
 for(const s of sides){
   for(const x of [-3.104,-4.111]){
     cushion(b,x,1.76,.986*s,.995,.106,.511,col,0x8696a8);
     cushion(b,x,1.87,1.219*s,.979,.241,.088,col,0x8191a1,'z');
     // Moulded cockpit lockers with finger latches.
     moulding(b,x,1.575,.755*s,.901,.244,.021,.009,0x898f90);
     moulding(b,x,1.575,.741*s,.889,.229,.022,.01,white);
     b.rod([x,1.627,.732*s],[x,1.627,.724*s],.029,chrome,.029,18);
     b.rod([x,1.627,.724*s],[x,1.627,.718*s],.02,black,.019,18);
     b.box(x,1.627,.715*s,.039,.007,.009,chrome);
   }
   // Caulked cockpit sole, screw plugs and drain grates.
   for(let i=0;i<=8;i++)for(const x of [-2.707,-4.691])
     b.rod([x,1.445,.081*i*s],[x,1.447,.081*i*s],.006,0x5724026);
   moulding(b,-4.001,1.446,.626*s,.292,.012,.089,.005,chrome);
   for(let i=0;i<12;i++)b.box(-4.116+i*.021,1.452,.626*s,.011,.002,.065,black);
 }
 cushion(b,-4.441,1.768,.018,.447,.089,.794,col,0x7690a6);
 // Hatch boards slide into black channels on either side of the steps.
 for(let i=0;i<3;i++)moulding(b,-2.698,1.526+i*.179,0,.026,.171,.641,.011,teak);
 for(const s of sides)b.rod([-2.716,1.439,.341*s],[-2.716,2.01,.341*s],.016,chrome);
 b.rod([-2.74,1.927,-.128],[-2.74,1.927,.128],.011,chrome);
 for(const s of sides)b.rod([-2.74,1.927,s*.123],[-2.697,1.927,s*.123],.011,chrome);
}
