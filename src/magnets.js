import * as T from 'three';
import {postIt,noteFace,reading} from './fridge-note.js';

export function fridgeView(){
  const eye=new T.Vector3(-6.45,1.366,-7.025);
  const target=new T.Vector3(-6.555,1.279,-8.15);
  const rotation=new T.Matrix4().lookAt(eye,target,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(rotation).toArray(),1.046];
}

// Local dimensions in mm. The atlas holds five regions of the original
// photograph. Map the four photographed corners to each flat souvenir.
function plaque(w,h,r,tl,tr,br,bl){
  const shape=new T.Shape();
  const x=w/2,y=h/2;
  shape.moveTo(-x+r,-y);
  shape.lineTo(x-r,-y).quadraticCurveTo(x,-y,x,-y+r);
  shape.lineTo(x,y-r).quadraticCurveTo(x,y,x-r,y);
  shape.lineTo(-x+r,y).quadraticCurveTo(-x,y,-x,y-r);
  shape.lineTo(-x,-y+r).quadraticCurveTo(-x,-y,-x+r,-y);
  return {shape,project(x,y){
    const u=T.MathUtils.clamp(.5+x/w,0,1),v=T.MathUtils.clamp(.5-y/h,0,1);
    return [0,1].map(i=>(1-v)*((1-u)*tl[i]+u*tr[i])+v*((1-u)*bl[i]+u*br[i]));
  }};
}

// Traces in pixels from the upper left of the turtle tile. Keep the
// narrow gaps between the flippers, head and tail open in silhouette.
function cutout(cx,cy,path){
  const shape=new T.Shape(),scale=.098;
  for(const segment of path){
    const points=segment.map((p,i)=>scale*(i%2?cy-p:p-cx));
    if(points.length===2)shape.moveTo(...points);
    if(points.length===4)shape.quadraticCurveTo(...points);
    if(points.length===6)shape.bezierCurveTo(...points);
  }
  shape.closePath();
  return {shape,project:(x,y)=>[992+cx+x/scale,688+cy-y/scale]};
}
function owl(){
  return cutout(210,1164,[
    [68,998],[40,906,91,945,124,951],[141,954,159,935,216,939],
    [281,942,300,976,325,983],[354,990,392,973,396,1004],
    [397,1016,376,1034,376,1049],[407,1152,324,1366,252,1390],
    [233,1399,177,1375,105,1373],[56,1369,22,1291,22,1170],
    [22,1095,33,1053,68,998]
  ]);
}
function turtle(){
  return cutout(376,447,[
    [307,171],[301,122,284,77],[399,29,396,84,434,136],
    [450,143,465,144],[554,31,563,20,673,26],[683,151,572,137,558,186],
    [582,194,604,207],[749,138,760,391,684,516],[635,469,673,401,680,317],
    [668,335,646,390],[631,475,582,557,532,619],[531,672,490,715,512,789],
    [521,826,528,851,515,871],[422,800,385,771,420,692],[366,703,303,693],
    [282,727,319,762],[247,744,265,674],[229,649,201,607],
    [175,715,29,680,20,639],[23,613,83,610,111,584],[129,553,147,519,178,500],
    [156,351,243,227,307,171]
  ]);
}

// The curved carapace shares the print coordinates of the body below.
function shell(){
  const g=new T.PlaneGeometry(2,2,40,40);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i);
    const u=x*Math.sqrt(1-y*y/2),v=y*Math.sqrt(1-x*x/2);
    p.setXYZ(i,18.8*u,26.4*v,9.2*Math.sqrt(Math.max(0,1-u*u-v*v))-.15);
  }
  g.rotateZ(-.47).translate(3.1,2.1,0);
  g.computeVertexNormals();
  return g;
}

// The kitchen light maps were baked before these pieces were added.
// Project their outlines onto the enamel with a soft falloff at the edges.
function shadow(shape,angle,depth,span=128){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.translate(128,128);
  const scale=256/span;
  ctx.scale(scale,-scale);
  ctx.rotate(angle);
  ctx.beginPath();
  for(const point of shape.getPoints(10))ctx.lineTo(point.x,point.y);
  ctx.closePath();
  ctx.shadowColor='rgba(25,15,10,.46)';
  ctx.shadowOffsetX=scale*depth*.28;
  ctx.shadowOffsetY=scale*depth*.5;
  ctx.shadowBlur=scale*depth*.9;
  ctx.fill();
  const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false});
  const m=new T.Mesh(new T.PlaneGeometry(span,span),mat);
  m.rotation.z=-angle;
  return m;
}

function finish(env,faces,enamel=new T.Vector3()){
  return new T.ShaderMaterial({
    uniforms:{faces:{value:faces},enamel:{value:enamel},isNight:env.isNight,secondary:env.secondary,bathPlane:env.bathPlane},
    vertexShader:`
      varying vec2 st;
      varying vec3 wp,axis,local;
      void main(){
        st=uv;
        local=position;
        wp=(modelMatrix*vec4(position,1.)).xyz;
        axis=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      uniform sampler2D faces;
      uniform vec3 enamel;
      uniform float isNight,secondary;
      uniform vec2 bathPlane;
      varying vec2 st;
      varying vec3 wp,axis,local;
      void main(){
        if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
        vec3 n=normalize(axis);
        vec3 view=normalize(cameraPosition-wp);
        vec3 light=normalize(vec3(-.76,1.,.89));
        vec3 ink=texture2D(faces,st).rgb;
        float front=smoothstep(.02,.58,n.z);
        vec3 color=mix(vec3(.105,.095,.083)+ink*.16,ink,front);
        float shine=pow(max(dot(n,normalize(view+light)),0.),38.);
        color=color*(.59+.27*max(dot(n,light),0.))+.098*shine+.015;
        if(enamel.x>0.){
          // A domed enamel face recessed inside the polished brass lip.
          vec3 dome=normalize(n+vec3(local.xy*.021,0.));
          float glint=pow(max(0.,dot(dome,normalize(view+light))),64.);
          vec3 brass=vec3(1.,.75,.32)*(.39+.74*max(dot(n,light),0.));
          color=mix(brass,enamel*(.65+.39*dot(light,dome)),smoothstep(.95,1.,n.z));
          color+=vec3(.86,.77,.62)*(.68*shine+.64*glint);
        }
        color*=mix(vec3(1.,.982,.972),vec3(.86,.655,.46),isNight);
        if(secondary>2.5)color*=.5;
        gl_FragColor=vec4(color,1.);
      }`
  });
}

function heart(){
  const s=new T.Shape();
  s.moveTo(0,-18);
  s.bezierCurveTo(-6,-12,-20,-3,-20,7);
  s.bezierCurveTo(-20,18,-7,22,0,11);
  s.bezierCurveTo(7,22,20,18,20,7);
  s.bezierCurveTo(20,-3,6,-12,0,-18);
  return s;
}

function star(){
  const s=new T.Shape();
  for(let i=0;i<10;i++){
    const angle=Math.PI*i/5,r=i%2?10:21;
    const x=Math.sin(angle)*r,y=Math.cos(angle)*r;
    if(!i)s.moveTo(x,y);else s.lineTo(x,y);
  }
  s.closePath();
  return s;
}

// Pixel rectangles in fridge-prints.jpg, with the sailing print upright.
// Door coordinates, paper dimensions and pin offsets below are in millimetres.
const prints={
  // Freezer. The gap between the actual door meshes runs from 1286 to 1306.
  jack:{name:'Meeting Jack',tile:[8,8,624,836],x:-6756,y:1550,angle:6,pin:[-30,74,-12]},
  paris:{name:'Disneyland Paris',tile:[8,864,944,708],x:-6548,y:1664,angle:-3,pin:[-46,63,11]},
  party:{name:'Mad Hatter Tea Party',tile:[648,8,624,836],x:-6342,y:1572,angle:-6,pin:[20,85,-13]},
  card:{name:'Happy New Year!',tile:[1928,464,480,384],x:-6536,y:1450,angle:3,pin:[8,57,-9]},
  // Refrigerator
  family:{name:'Family portrait',tile:[1928,8,532,436],x:-6712,y:1122,angle:-5,pin:[-12,54,9]},
  sailing:{name:'Sailing',tile:[1288,8,624,836],x:-6372,y:1077,angle:-4.5,pin:[41,85,-12]},
  tennis:{name:'Tennis',tile:[968,864,944,708],x:-6643,y:901,angle:4,pin:[39,68,5]}
};

const doorZ=-8.15232;
function paperItem(env,atlas,{name,tile,x,y,angle,side}){
  const [u,v,tw,th]=tile??[0,0,atlas.image.width,atlas.image.height];
  // Photos fit inside a 4 × 6 inch sheet including the margins.
  // The square Post-it fills the entire sheet.
  const [width,height]=side?[side,side]:tw>th?[152.4,101.6]:[101.6,152.4];
  const scale=side?side/tw:Math.min((width-5)/tw,(height-5)/th);
  const paper=new T.PlaneGeometry(width/1000,height/1000,14,18);
  const {position,uv}=paper.attributes;
  for(let i=0;i<position.count;i++){
    const across=2*uv.getX(i)-1,down=1-uv.getY(i);
    const curl=down**3*(.45+across*across*(1.2+.6*Math.sign(angle)*across));
    position.setZ(i,curl/1000);
  }
  paper.computeVertexNormals();
  const lift={value:0};
  const material=new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{photos:{value:atlas},lift,isNight:env.isNight,secondary:env.secondary,bathPlane:env.bathPlane,
      region:{value:new T.Vector4(u,v,tw,th)},size:{value:new T.Vector2(tw*scale,th*scale)},
      stock:{value:side?new T.Vector3(1,.95,.64):new T.Vector3(.982,.974,.946)}},
    vertexShader:`
      varying vec3 wp,axis;
      varying vec2 mm;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        axis=normalMatrix*normal;
        mm=1000.*vec2(position.x,-position.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      uniform sampler2D photos;
      uniform vec3 stock;
      uniform vec4 region;
      uniform vec2 size,bathPlane;
      uniform float isNight,secondary,lift;
      varying vec3 wp,axis;
      varying vec2 mm;
      void main(){
        if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
        vec2 inset=abs(mm)-.5*size;
        float edge=max(inset.x,inset.y);
        vec2 st=(region.xy+region.zw*(.5+mm/size))/vec2(textureSize(photos,0));
        vec3 ink=texture2D(photos,st).rgb;
        float aa=max(.05,fwidth(edge)*.52);
        vec3 paper=gl_FrontFacing?mix(ink,stock,smoothstep(-aa,aa,edge)):stock;
        // Matte stock has a fine tooth and diffuse shading on both sides.
        vec3 grain=fract(floor(mm.xyx*5.)*vec3(.1031,.1030,.0973));
        grain+=dot(grain,grain.yzx+33.33);
        float fleck=fract((grain.x+grain.y)*grain.z)-.5;
        paper+=.028*fleck*(1.-smoothstep(.16,.52,length(fwidth(mm))));
        vec3 normal=normalize(axis)*(gl_FrontFacing?1.:-1.);
        float diffuse=.72+.29*max(0.,dot(normal,normalize(vec3(-.32,.38,1.))));
        float fill=.875+.044*(wp.y-1.)+.05*(wp.x+6.55);
        vec3 color=paper*mix(fill,diffuse,lift);
        color*=mix(vec3(1.,.99,.98),vec3(.90,.72,.54),isNight*(1.-lift));
        if(secondary>2.5)color*=.5;
        gl_FragColor=vec4(color,1.);
      }`
  });
  const figure=new T.Mesh(paper,material);
  figure.name='Kitchen | '+name+(side?'':' print');
  figure.position.set(x*.001,y*.001,doorZ+.00055);
  figure.rotation.z=T.MathUtils.degToRad(angle);
  const outline=new T.Shape([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>new T.Vector2(a*width/2,b*height/2)));
  const contact=shadow(outline,figure.rotation.z,side?1.8:3.2,side?80:192);
  contact.position.set(x*.001,y*.001,doorZ+.00015);
  contact.rotation.z=0;
  contact.scale.setScalar(.001);
  figure.userData.group=contact.userData.group=8;
  const distance=.42,focal=distance*1000/height;
  return {figure,contact,title:name,label:side?'Post-it':'photograph',size:side?'4 cm square':'4 × 6 in matte print',printAspect:width/height,
    anchor:figure.position.clone(),homeRotation:figure.quaternion.clone(),
    inspection:[distance,0,0,focal,focal],points:position,stride:1,
    pose(k){lift.value=k}};
}

function fridgeNote(env){
  const texture=readable=>{
    const map=new T.CanvasTexture(noteFace(readable));
    map.flipY=false;
    return map;
  };
  const marks=texture(false),note=paperItem(env,marks,postIt);
  const {photos,region}=note.figure.material.uniforms;
  const pose=note.pose;
  let writing;
  note.description=reading;
  note.pose=k=>{
    pose(k);
    if(k>0)writing??=texture(true);
    photos.value=k>0?writing:marks;
    const {width,height}=photos.value.image;
    region.value.set(0,0,width,height);
  };
  return note;
}

export function fridgeMagnets(env,texture,photos){
  const material=finish(env,texture);
  const pieces=[],targets=new Map();
  function place(print,name,{shape,project},depth,relief,glaze){
    const picture=paperItem(env,photos,print);
    const [dx,dy,tilt]=print.pin;
    const bevel=glaze?1.55:.43;
    const body=new T.ExtrudeGeometry(shape,{depth:depth-2*bevel,curveSegments:9,
      bevelThickness:bevel,bevelSize:bevel,bevelSegments:3});
    body.translate(0,0,bevel);
    function face(g){
      if(glaze)return new T.Mesh(g,finish(env,texture,glaze));
      const {position,uv}=g.attributes;
      for(let i=0;i<position.count;i++){
        const [u,v]=project(position.getX(i),position.getY(i));
        uv.setXY(i,u/texture.image.width,v/texture.image.height);
      }
      return new T.Mesh(g,material);
    }
    const mesh=face(body);
    mesh.name='Kitchen | '+name;
    mesh.userData.group=8;
    mesh.position.copy(picture.figure.localToWorld(new T.Vector3(dx*.001,dy*.001,.0001)));
    mesh.rotation.z=T.MathUtils.degToRad(tilt);
    mesh.scale.setScalar(.001);
    mesh.add(shadow(shape,mesh.rotation.z,depth));
    if(relief)mesh.add(face(relief.translate(0,0,depth)));
    pieces.push(picture.figure,picture.contact,mesh);
    targets.set(picture.figure,picture);
    targets.set(mesh,picture);
  }
  place(prints.jack,'Pink owl',owl(),3.1);
  place(prints.paris,'YAY! GEEKS!',plaque(88,49,2.6,[26,1164],[928,1076],[970,1588],[62,1679]),2.5);
  place(prints.party,'YAY! SCIENCE!',plaque(86,49,2.5,[425,30],[960,712],[571,1007],[34,319]),2.5);
  place(prints.card,'Gold star',{shape:star()},5,null,new T.Vector3(1,.76,.21));
  place(prints.family,'Red heart',{shape:heart()},6,null,new T.Vector3(.89,.105,.144));
  place(prints.sailing,'Spotted turtle',turtle(),5.5,shell());
  place(prints.tennis,'Sea turtle photograph',plaque(85,59,1,[1025,60],[1880,25],[1928,619],[1060,663]),3.3);
  const note=fridgeNote(env);
  pieces.push(note.figure,note.contact);
  targets.set(note.figure,note);
  // Select the paper through its magnet too. Both the magnet and its
  // own contact shadow stay on the door while the print is in hand.
  const faces=[...targets.keys()];
  return {pieces,note,
    nearby({x,y,z}){
      return y<2.7&&x>=-8.4&&x<=-4.45&&z>doorZ&&z< -1.48;
    },
    hit(ray,room,touch){
      let target=ray.intersectObjects(faces,false)[0];
      // Pad a fingertip hit in empty space only. A photo always wins a direct tap.
      if(!target&&touch&&ray.ray.distanceToPoint(note.anchor)<.047)
        target={object:note.figure,distance:ray.ray.origin.distanceTo(note.anchor)};
      if(!target)return;
      // The prints are visible from across the breakfast bar as well.
      // Only allow the pick when the line of sight is clear.
      const blocker=ray.intersectObjects(room,false)[0];
      if(!blocker||blocker.distance>=target.distance)return targets.get(target.object);
    }
  };
}
