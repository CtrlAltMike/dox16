// Deck hardware on the original inflatable. Coordinates in the source
// model include the same 56 mm trim allowance used to float the tubes.
const bright=0x3c9d2df,black=0x10181e,rubber=0x24313a,white=0xeff2ed,
  red=0xc92c21,navy=0x16395b,pi=Math.PI;
export function tenderDetails(b){
 // Chrome bezels and recessed black instrument faces behind the wheel.
 for(const x of [-10.301,-10.188,-10.074]){
   const dial=(a,r,z)=>[x+r*Math.sin(a),.0506+r*Math.cos(a),z];
   b.rod(dial(0,0,-1.7),dial(0,0,-1.7047),.035,bright,.035,26);
   b.rod(dial(0,0,-1.7047),dial(0,0,-1.7056),.0305,black,.0305,26);
   for(let j=-8;j<=8;j++){
     const a=.287*j;
     b.rod(dial(a,j%2?.024:.021,-1.706),dial(a,.028,-1.706),.0012,j>5?red:white,.001,4);
   }
   const a=x< -10.25?-1.83:x< -10.1?-.37:.79;
   b.rod(dial(a,-.006,-1.707),dial(a,.024,-1.707),.0027,red,.001);
   b.box(x,.036,-1.706,.022,.006,.001,0x92b3a5);
   b.rod(dial(0,0,-1.707),dial(0,0,-1.709),.004,bright);
 }
 // Plotter with a hood, a knurled control and a depth chart.
 const x=-10.183;
 for(const s of [-1,1])b.box(x+.091*s,.207,-1.478,.019,.106,.069,rubber);
 b.box(x,.264,-1.477,.227,.158,.052,black);
 b.box(x,.343,-1.493,.232,.011,.092,rubber);
 b.box(x+.016,.264,-1.504,.168,.122,.005,0x4e99b4);
 for(const [i,c] of [[0,0x83bfc2],[1,0xb1d9c0],[2,0xe6ca91]]){
   b.skin((u,v)=>[x+.099-v*(.061+.018*Math.sin(u*4)+.009*Math.sin(u*11)-.013*i),.204+.12*u,-1.507-i*.0006],19,1,c);
 }
 b.tri([x-.007,.271,-1.51],[x-.014,.252,-1.51],[x,.255,-1.51],navy);
 b.rod([x-.087,.237,-1.503],[x-.087,.237,-1.522],.015,rubber);
 for(let i=0;i<4;i++)b.box(x-.088,.264+.016*i,-1.505,.016,.009,.006,i===3?red:0xb1b7b4);
 for(let j=0;j<5;j++){
   const xx=x-.081+j*.04;
   b.box(xx,.163,-1.576,.029,.012,.044,black);
   b.box(xx,.171,-1.576,.026,.009,.028,rubber);
   b.box(xx,.177,-1.566,.017,.003,.004,j===1?0x558e79:white);
 }
 // A coiled stop-switch lanyard and hoses leading to the outboard.
 b.box(-10.441,.012,-1.647,.058,.111,.057,rubber);
 b.rod([-10.441,.024,-1.676],[-10.441,.024,-1.697],.016,red);
 b.tube(t=>[-10.441+.085*t+.012*Math.sin(22*pi*t),.024-.226*t-.043*Math.sin(pi*t),-1.695-.046*t+.012*Math.cos(22*pi*t)],103,.0036,red);
 b.rod([-10.355,-.198,-1.74],[-10.355,-.242,-1.74],.008,black);
 b.tube(t=>[-10.181-.188*Math.sin(pi*t),-.13-.132*t+.13*Math.sin(2*pi*t),-2.754+.345*t],22,.019,black);
 b.tube(t=>[-10.137-.138*Math.sin(pi*t),-.126-.163*t+.147*Math.sin(2*pi*t),-2.767+.356*t],24,.012,rubber);
 // Moulded console door, hinges, recessed pull and corner screws.
 for(const s of [-1,1]){
   const a=-10.18+.265*s;
   b.box(a,-.087,-1.367,.013,.346,.394,0x919ba1);
   b.box(a+.008*s,-.087,-1.367,.011,.318,.368,0xe8e7de);
   for(const z of [-1.496,-1.247])b.box(a+.016*s,-.232,z,.01,.041,.06,bright);
   b.rod([a+.013*s,.026,-1.361],[a+.023*s,.026,-1.361],.027,bright,.027,14);
   b.rod([a+.023*s,.026,-1.361],[a+.024*s,.026,-1.361],.019,black,.019,14);
   for(const z of [-1.173,-1.55])b.rod([a,.099,z],[a+.012*s,.099,z],.006,bright);
 }
 // Contrast piping tucked into the backrest with two upholstered seams.
 b.rod([-10.45,.152,-2.303],[-9.58,.152,-2.303],.01,navy);
 for(const x of [-10.263,-9.768]){
   b.rod([x,-.039,-2.337],[x,.124,-2.337],.004,0xa1a4a5);
 }
 for(const s of [-1,1]){
   const x=-10.016+s*.932;
   b.tube(t=>[x+.006*s,-.151+.006*Math.sin(pi*t),-2.517+t*2.315],24,.006,0x93a0ac);
   // Moulded end cones with a dark rub ring and recessed drain plug.
   const cx=-10.0157+.6797*s;
   b.rod([cx,-.249,-2.941],[cx,-.249,-2.969],.122,rubber,.119,32);
   b.ball(cx,-.249,-2.965,.115,.115,.027,0x99a8b3);
   b.rod([cx,-.249,-2.987],[cx,-.249,-2.998],.038,black,.034,22);
   b.rod([cx,-.249,-2.998],[cx,-.249,-3.002],.023,rubber,.021,18);
 }
}
