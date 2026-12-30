import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {finish,design,cushionItem} from './keepsakes.js';

function anchor(c){
  c.fillStyle=c.strokeStyle='#1c3953';c.lineWidth=13;
  for(const x of [24,48,458,482])c.fillRect(x,0,8,256);
  c.beginPath();c.arc(255,55,21,0,Math.PI*2);c.stroke();
  c.stroke(new Path2D('M255 76V210 M206 100H304 M174 148Q255 257 336 148'));
  c.fill(new Path2D('M158 130L171 181 206 149Z M352 130L339 181 304 149Z'));
}

export function boatKey(picked,night){
  const material=finish(picked,night),figure=new T.Group();
  figure.name='Family | Boat key';
  const steel=material(0xdce1e4,.94),nickel=material(0x939ca5,.8);
  const black=material(0x242932,.28),yellow=material(0xffcd0b,.12);
  function add(geometry,m,x=0,y=0,z=0){
    const part=new T.Mesh(geometry,m);
    part.position.set(x,y,z);figure.add(part);return part;
  }
  function cut(shape,h,r,m,y){
    const geo=new T.ExtrudeGeometry(shape,{depth:h-2*r,bevelThickness:r,
      bevelSize:r,bevelSegments:8,curveSegments:24});
    geo.deleteAttribute('normal');geo.deleteAttribute('uv');
    const smooth=mergeVertices(geo,.000008);
    smooth.computeVertexNormals();
    return add(smooth.rotateX(-Math.PI/2),m,0,y-h/2+r,0);
  }
  function eye(shape,x,r){
    const hole=new T.Path();
    hole.absarc(x,0,r,0,2*Math.PI,true);shape.holes.push(hole);
  }
  // Bitted nickel blade, milled channel and a rubber bow with a brass eye.
  const blade=new T.Shape();
  blade.moveTo(-.041,.004);
  for(const [x,z] of [[-78,4],[-82,1],[-80,-3],[-76,-3],[-74,-1],[-71,-4],[-68,-2],
    [-66,-2],[-64,-4],[-61,-4],[-58,-1],[-56,-3],[-54,-3],[-54,-6],[-41,-6]])
    blade.lineTo(x/1000,z/1000);
  blade.closePath();
  cut(blade,.0026,.00036,steel,.004);
  add(new RoundedBoxGeometry(.029,.0007,.0016,1,.0003),nickel,-.065,.00534,-.0017);
  const bow=new T.Shape();
  bow.moveTo(-.049,-.006);bow.lineTo(-.041,-.013);
  bow.lineTo(-.019,-.013);bow.quadraticCurveTo(-.013,-.012,-.013,0);
  bow.quadraticCurveTo(-.013,.012,-.019,.013);bow.lineTo(-.041,.013);
  bow.lineTo(-.049,.006);bow.closePath();eye(bow,-.021,.005);
  cut(bow,.007,.0012,black,.004);
  for(const y of [.0007,.0073])
    add(new T.TorusGeometry(.00455,.0009,8,24),material(0xd0a35f,.85),-.021,y).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++)
    add(new RoundedBoxGeometry(.0015,.0014,.017,2,.00065),black,-.042+.004*i,.0076);
  // Both ends tip up to meet the ring, leaving its bottom on the seat.
  const bowParts=figure.children.length;
  const outline=new T.Shape();
  outline.moveTo(.021,-.0175);outline.lineTo(.066,-.0175);
  outline.bezierCurveTo(.102,-.0175,.102,.0175,.066,.0175);
  outline.lineTo(.021,.0175);outline.bezierCurveTo(-.006,.0175,-.006,-.0175,.021,-.0175);
  eye(outline,.010,.008);
  const foam=cut(outline,.019,.0039,yellow,.0097);
  const emblem=add(new T.PlaneGeometry(.056,.028),material(0xffcd0b,.12,design(512,256,anchor)),.052,.01955);
  emblem.rotation.x=-Math.PI/2;
  const ring=add(new T.TorusGeometry(.0155,.0011,16,60),steel,-.0055,.0168,-.0011);
  const split=ring.clone();split.position.z=.0011;figure.add(split);
  const hanging=[foam,emblem,ring,split].map(part=>part.clone());
  const axis=new T.Vector3(0,0,1);
  for(const [i,part] of figure.children.entries()){
    if(part===ring||part===split)break;
    const angle=i<bowParts?.219:-.087;
    const pivot=i<bowParts?new T.Vector3(-.082,.004,0):new T.Vector3(.092,.0097,0);
    part.position.sub(pivot).applyAxisAngle(axis,angle).add(pivot);
    if(i<bowParts)part.position.y-=.00235;
    part.rotateOnWorldAxis(axis,angle);
  }
  function ignition(){
    // The foam and split ring hang vertically below the key at the helm.
    const lock=new T.Group(),fob=new T.Group();
    lock.position.set(-3.82,2.205,.565);
    lock.rotation.y=-Math.PI/2;
    const pod=new T.Mesh(new RoundedBoxGeometry(.155,.118,.076,3,.014),black);
    pod.position.set(0,.023,-.038);lock.add(pod);
    const plate=new T.Mesh(new T.CylinderGeometry(.027,.027,.016,32),nickel);
    plate.rotation.x=Math.PI/2;plate.position.z=.008;lock.add(plate);
    const slot=new T.Mesh(new RoundedBoxGeometry(.005,.022,.003,1,.001),black);
    slot.position.z=.016;lock.add(slot);
    const head=new T.Mesh(new RoundedBoxGeometry(.008,.026,.039,3,.004),black);
    head.position.z=.035;fob.add(head);
    const chain=new T.Group();
    chain.add(...hanging);
    chain.rotation.set(Math.PI/2,0,-Math.PI/2,'ZXY');
    chain.position.set(0,-.023,.033);
    fob.add(chain);lock.add(fob);
    return {lock,fob};
  }
  return {...cushionItem(figure,-3.128,-.948,.496,2.8,.255,.107,
    'shade(vec2(.048,0.),vec2(.054,.023))+.8*shade(vec2(-.031,0.),vec2(.027,.017))+.6*shade(vec2(-.062,0.),vec2(.029,.006))'),
    title:'Boat key',label:'boat key',size:'Floating key ring',
    frontTilt:1.07,inspection:[.405,0,0,3.37,3.37],ignition};
}
