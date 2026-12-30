import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {finish,design,surface,cushionItem} from './keepsakes.js';

const {PI,cos,sin,abs,sqrt,exp}=Math;
const tau=2*PI;
function stitch(c,path,width,color,dash=[]){
  c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;
  c.lineWidth=width;c.setLineDash(dash);
  c.stroke(new Path2D(path));
}
// Follow the uneven crossbar, linked letters and long tails on the
// embroidered signature. The second line is small, spaced typewriter text.
function signature(c){
  c.save();
  c.translate(837,300);c.scale(.46,.54);
  const pen=(d,w)=>stitch(c,d,w,'#edba92');
  pen('M23 55 Q172 60 256 56 M490 196 Q682 159 781 164',13);
  pen('M47 14 Q86 63 87 134 M134 16 Q152 101 167 155',23);
  pen('M229 109 C167 134 177 63 236 79 M213 117 Q213 166 265 135 Q279 129 279 103 Q264 164 307 130 Q324 115 320 102 Q305 165 355 125 L365 98 Q351 163 395 126 L404 97 Q386 162 432 124 L437 97 M434 126 Q456 69 468 117 Q476 139 507 115',15);
  pen('M553 97 C513 69 478 140 529 118 L553 93 L551 249 M555 121 Q586 126 584 78 Q579 141 621 94 L619 76 Q632 129 658 91 L656 68 Q671 121 697 83 M733 88 C702 29 667 125 719 100 L735 78 Q751 124 771 88 L767 75 Q780 105 800 90 L800 58 Q824 79 836 241 M808 90 Q831 126 852 90',16);
  c.fillStyle='#eabb97';c.font='bold 78px Courier New,monospace';
  for(const [i,letter] of [...'Whiskey'].entries())c.fillText(letter,47+i*62,224+4*sin(i*2.5));
  c.restore();
}
function panels(c){
  const seam='#ab8973';
  for(let i=0;i<=6;i++){
    const x=i*2048/6;
    stitch(c,`M${x} 0V512`,16,'#413f423d');
    stitch(c,`M${x} 0V512`,3.7,'#0b0e13');
    for(const s of [-1,1])stitch(c,`M${x+s*11} 0V512`,1.65,'#907869',[6,3]);
    if(i===6)break;
    c.save();c.translate(x+2048/12,242);
    c.fillStyle='#111217';c.beginPath();c.arc(0,0,10,0,tau);c.fill();
    for(let j=0;j<34;j++){
      c.rotate(tau/34);
      stitch(c,'M3 0L15 0',2.8,j%3===1?'#7c5444':'#996c55');
    }
    c.restore();
  }
  for(const y of [483,503])stitch(c,`M0 ${y}H2048`,1.7,seam,[7,3]);
  signature(c);
}
function brim(c){
  for(let row=0;row<7;row++){
    const inset=40+row*18;
    const p=new Path2D();
    for(let i=-120;i<=120;i++){
      const a=PI*i/240;
      const x=(494-inset)*Math.sign(a)*sqrt(abs(sin(a)));
      const y=78+(640-inset)*sqrt(cos(a));
      p.lineTo(512+x,y);
    }
    c.lineWidth=2.6;c.strokeStyle='#ad8871';c.setLineDash([14,4]);c.stroke(p);
    c.lineWidth=5.2;c.strokeStyle='#dfb38d';c.setLineDash([2,16]);c.stroke(p);
  }
}

export function ballcap(picked,night){
  const figure=new T.Group(),material=finish(picked,night);
  figure.name='Family | Hemingway Whiskey cap';
  const twill=material(0x242832,-1),binding=material(0x13171e,-1);
  function add(g,m){
    const mesh=new T.Mesh(g,m);figure.add(mesh);return mesh;
  }
  // Each radial panel is soft above the sweatband. Lift the hem over
  // the rear opening and fold the front panels just above the lettering.
  function crown(u,v){
    const a=(u-.5)*tau,d=PI-abs(a),b=v*PI/2;
    const opening=.044*sqrt(Math.max(0,1-(d/.502)**2));
    const front=Math.max(0,cos(a));
    const hem=.003+.015*front**3.6;
    const rise=sin(b),radius=Math.max(0,cos(b))**.82;
    const seam=exp(-115*sin(3*a)**2);
    const crease=exp(-(((v-.465-.062*sin(3*a+.5))/.067)**2));
    const wrinkle=.004*sin(5*a+v*6)+.002*sin(11*a-4*v)-.009*crease*front;
    const r=radius*(1+.085*sin(PI*v))-.013*seam*radius+
      wrinkle*sin(PI*v)*10+.011*sin(17*a+31*v)*sin(PI*v);
    const y=hem+(.099-hem)*rise+opening*(1-rise)**1.8+sin(PI*v)*(.0035*cos(4*a+.65)-.002*seam)
      -.011*rise**6+.003*sin(6*a+b)*sin(PI*v)**2;
    return [.094*r*sin(a),y-.05,.105*r*cos(a)-.031-.009*rise];
  }
  add(surface(144,52,crown),material(0x252933,-1,design(2048,512,panels)));
  add(surface(144,4,(u,v)=>{
    const [x,y,z]=crown(u,v*.11);
    return [x*.967,y,(z+.031)*.967-.031];
  }),binding);
  // The fabric wraps around both faces of the bent bill.
  function bill(u,v){
    const t=u*2-1,x=t*.084;
    const start=.104*sqrt(1-(x/.094)**2)-.007;
    const edge=.061+.117*Math.max(0,1-t**4)**.25;
    const z=start+(edge-start)*v;
    const y=.003+(.0168+.004*v-.0045*v*v)*(1-t*t);
    return [x,y-.05,z-.031,.5+x/.174,1-(z-.048)/.139];
  }
  add(surface(80,16,(u,v)=>bill(1-u,v)),material(0x1a202b,-1,design(1024,768,brim)));
  add(surface(80,12,bill).translate(0,-.0027,0),binding);
  add(surface(80,2,(u,v)=>{
    const [x,y,z]=bill(u,1);return [x,y-v*.0027,z];
  }),twill);
  const button=add(new T.SphereGeometry(1,28,12),twill);
  button.position.set(0,.039,-.04);button.scale.set(.009,.0047,.009);
  // A real opening above the adjustable strap and dark nickel clasp.
  add(surface(40,5,(u,v)=>{
    const a=(u-.5)*1.28;
    return [.095*sin(a),-.048+.019*v,-.031-.106*cos(a)];
  }),twill);
  const buckle=material(0x93928b,.88);
  for(const [x,y,w,h] of [[.028,.011,.003,.024],[.042,.011,.003,.024],[.035,.022,.016,.003],[.035,0,.016,.003]]){
    const part=add(new RoundedBoxGeometry(w,h,.004,2,.0012),buckle);
    part.position.set(x,y-.049,-.134+.43*(x-.027));part.rotation.y=-.43;
  }
  return {...cushionItem(figure,-2.915,-.845,.546,2.73,.364,.44,
    'shade(vec2(0.,.031),vec2(.104,.112))+.66*shade(vec2(0.,-.097),vec2(.087,.057))'),
    title:'Hemingway Whiskey',label:'cap',size:'Cotton cap',
    frontTilt:.25,initialTurn:-.25,inspection:[.65,0,0,3.95,3.95]};
}
