import * as T from 'three';

export function fridgeView(){
  const eye=new T.Vector3(-6.43,.936,-7.39);
  const target=new T.Vector3(-6.598,.804,-8.15);
  const rotation=new T.Matrix4().lookAt(eye,target,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(rotation).toArray(),.528];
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
function shadow(shape,angle,depth){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.translate(128,128);
  ctx.scale(2,-2);
  ctx.rotate(angle);
  ctx.beginPath();
  for(const point of shape.getPoints(10))ctx.lineTo(point.x,point.y);
  ctx.closePath();
  ctx.shadowColor='rgba(25,15,10,.46)';
  ctx.shadowOffsetX=depth*.56;
  ctx.shadowOffsetY=depth;
  ctx.shadowBlur=depth*1.8;
  ctx.fill();
  const mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false});
  const m=new T.Mesh(new T.PlaneGeometry(128,128),mat);
  m.rotation.z=-angle;
  return m;
}

function finish(env,faces){
  return new T.ShaderMaterial({
    uniforms:{faces:{value:faces},isNight:env.isNight,secondary:env.secondary,bathPlane:env.bathPlane},
    vertexShader:`
      varying vec2 st;
      varying vec3 wp,axis;
      void main(){
        st=uv;
        wp=(modelMatrix*vec4(position,1.)).xyz;
        axis=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      uniform sampler2D faces;
      uniform float isNight,secondary;
      uniform vec2 bathPlane;
      varying vec2 st;
      varying vec3 wp,axis;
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
        color*=mix(vec3(1.,.982,.972),vec3(.86,.655,.46),isNight);
        if(secondary>2.5)color*=.5;
        gl_FragColor=vec4(color,1.);
      }`
  });
}

export function fridgeMagnets(env,texture){
  const material=finish(env,texture);
  function place(name,{shape,project},x,y,tilt,depth,relief){
    const bevel=.43;
    const body=new T.ExtrudeGeometry(shape,{depth:depth-2*bevel,curveSegments:9,
      bevelThickness:bevel,bevelSize:bevel,bevelSegments:3});
    body.translate(0,0,bevel);
    function print(g){
      const {position,uv}=g.attributes;
      for(let i=0;i<position.count;i++){
        const [u,v]=project(position.getX(i),position.getY(i));
        uv.setXY(i,u/texture.image.width,v/texture.image.height);
      }
      return new T.Mesh(g,material);
    }
    const mesh=print(body);
    mesh.name='Kitchen | '+name;
    mesh.userData.group=8;
    mesh.position.set(x,y,-8.15225);
    mesh.rotation.z=T.MathUtils.degToRad(tilt);
    mesh.scale.setScalar(.001);
    mesh.add(shadow(shape,mesh.rotation.z,depth));
    if(relief)mesh.add(print(relief.translate(0,0,depth)));
    return mesh;
  }
  return [
    place('YAY! SCIENCE!',plaque(86,49,2.5,[425,30],[960,712],[571,1007],[34,319]),-6.818,.901,-23,2.5),
    place('Sea turtle photograph',plaque(85,59,1,[1025,60],[1880,25],[1928,619],[1060,663]),-6.52,.854,5,3.3),
    place('YAY! GEEKS!',plaque(88,49,2.6,[26,1164],[928,1076],[970,1588],[62,1679]),-6.735,.708,11,2.5),
    place('Pink owl',owl(),-6.667,.768,19,3.1),
    place('Spotted turtle',turtle(),-6.414,.747,-12,5.5,shell())
  ];
}
