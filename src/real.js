import {resource} from './resources.js';
import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {note} from './note.js';
import {bellView,shipsBell,chime,savedBellHit} from './bell.js';
import {fridgeMagnets,fridgeView} from './magnets.js';
import {homeworkMessage,homeworkView,labelHomework} from './homework.js';
import {newYear,showPosition,showFraming} from './new-year.js';
import midnight from './midnight.glsl';
import {albums} from './albums.js';
import {bindAlbums,albumsView} from './album-covers.js';
import {stationery,keepStationery} from './stationery.js';
import {christmasHat,hatScale} from './christmas-hat.js';
import {piano} from './piano.js';
import {grinchView} from './grinch.js';
import {dishView} from './hawaii.js';
import {belizeView} from './belize.js';
import {schoolProjectView} from './school-project.js';
import {spots,bindNavigation,arrangeActions} from './navigation.js';
import {welcome} from './welcome.js';
import {lakePass} from './lake-pass.js';
import trafficShader from './traffic.glsl';
import {trafficView,kenmoreView,elevatorHeight,frameNeedle,needleSite,landmarkHit,landmarkLens,parkView,bridgeView,westViews,homeName} from './landmarks.js';
import common from './boat.glsl';
import reflections from './reflection.glsl';
import {rooms} from './rooms.js';
import {contacts} from './contacts.js';
import {dockGlass} from './dock-glass.js';
import {canopy} from './canopy.js';
import {hillside,regrade} from './eastlake.js';
import {unionHarbor} from './harbor.js';
import {plantings,oldPlant} from './plantings.js';
import {galley} from './galley.js';
import {shingles} from './shingles.js';
import {moorings,replaceBoat} from './moorings.js';
import {sunMap} from './sun.js';
import surface from './material.glsl';
import finishes from './finishes.glsl';
import lake from './water.glsl';
import wakes from './swell.glsl';
import caustics from './caustics.glsl';

const $=id=>document.getElementById(id), canvas=$('scene'), select=$('view');
const status=$('status');
const [frames,studies,images]=window.library;
const compact=window.compact;
// A closer look from the same spot as Marina. Keep the overhead orbit.
const harborEye=new T.Vector3().fromArray(compact.cams.Marina[0]);
const harborAim=new T.Vector3(-70.2,7.72,-38.95);
const harborRotation=new T.Matrix4().lookAt(harborEye,harborAim,new T.Vector3(0,1,0));
compact.cams['Union Harbor close-up']=[harborEye.toArray(),new T.Quaternion().setFromRotationMatrix(harborRotation).toArray(),.446];
frames['Union Harbor close-up']=window.harborView||'assets/views/union-harbor-close-up.jpg';
compact.cams['Refrigerator magnets']=fridgeView();
frames['Refrigerator magnets']=window.fridgeView||'assets/views/refrigerator-magnets.jpg';
const bellName='Ship’s bell';
compact.cams[bellName]=bellView();
frames[bellName]=window.bellView||'assets/views/ships-bell.jpg';
compact.cams['Homework note']=homeworkView();
frames['Homework note']=window.homeworkView||'assets/views/homework-note.jpg';
compact.cams['Candy dish']=dishView();
frames['Candy dish']=window.dishView||'assets/views/candy-dish.jpg';
compact.cams['Belize keepsake']=belizeView();
frames['Belize keepsake']=window.belizeView||'assets/views/belize-keepsake.jpg';
compact.cams['School project']=schoolProjectView();
frames['School project']=window.schoolView||'assets/views/school-project.jpg';
compact.cams.Grinch=grinchView();
frames.Grinch=window.grinchView||'assets/views/grinch.jpg';
compact.cams['Stamp albums']=albumsView();
frames['Stamp albums']=window.albumView||'assets/views/stamp-albums.jpg';
// A longer lens from the same spot on the deck, looking southwest.
// Keep the normal wide framing of Deck to downtown and the guided walk.
compact.cams['Space Needle']=[
 compact.cams['Deck to downtown'][0],
 new T.Quaternion().setFromEuler(new T.Euler(.046,-2.15,0,'YXZ')).toArray(),
 T.MathUtils.degToRad(8.5)
];
frames['Space Needle']=window.needleView||'assets/views/space-needle.jpg';
const lakeName='Lake traffic',terminalName='Kenmore Air',hunterName='Tinuviel',patrolName='Harbor Patrol';
const boatView=name=>name===hunterName||name===patrolName;
compact.cams[patrolName]=trafficView(compact.cams.Terrace[0]);
frames[patrolName]=window.patrolView||'assets/views/harbor-patrol.jpg';
compact.cams[hunterName]=trafficView(compact.cams.Terrace[0]);
frames[hunterName]=window.tinuvielView||'assets/views/tinuviel.jpg';
compact.cams[terminalName]=kenmoreView(compact.cams.Terrace[0]);
frames[terminalName]=window.kenmoreView||'assets/views/kenmore-air.jpg';
compact.cams[lakeName]=trafficView(compact.cams.Terrace[0]);
frames[lakeName]=window.trafficView||'assets/views/lake-traffic.jpg';
compact.cams['Gas Works Park']=parkView(compact.cams.Terrace[0]);
frames['Gas Works Park']=window.parkView||'assets/views/gas-works-park.jpg';
compact.cams['Aurora Bridge']=bridgeView(compact.cams.Terrace[0]);
frames['Aurora Bridge']=window.auroraView||'assets/views/aurora-bridge.jpg';
for(const [name,view] of Object.entries(westViews)){
 compact.cams[name]=view(compact.cams.Terrace[0]);
 frames[name]=window.westFrames?.[name]||'assets/views/'+name.toLowerCase().replaceAll(' ','-')+'.jpg';
}
const isLandmark=()=>boatView(active)||active===terminalName||active===lakeName||active==='Space Needle'||active==='Gas Works Park'||active==='Aurora Bridge'||active in westViews;
studies['Kitchen passage']=studies.Kitchen;
studies['Boat at the window']=studies.Kitchen;
studies['Deck tree']=studies['Christmas tree'];
studies.Upstairs=studies['Bedroom windows'];
studies['Picture window']=studies.Kitchen;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.025,800),mirror=new T.PerspectiveCamera();
const orbits=['Union Harbor','Tender','Tender bow','Moorage','Waterline','Lakefront','West elevation','North elevation','Bird’s-eye','Lake Union at night'];
const mid=new T.Vector3(-4.2,2.11,-4.1),lakeY=-.5212;
let traffic,bathRT,front,rt,renderer,orbitCtrl,ready=false,mode='3d',active='Family room',layer='full',orbit=true,night=false,study=false,sky,water,drag,needFrame=true,dragging=false,failed=false,lastInput=0,staticTime=0,nightOverride=null;
let bell,collection,tableHit,letter,instrument,celebration,portrait=false,inspection=null,moorageTall=false,contactPass;
let doorOpen=false,journey=null,pressedAt=null;
let previousView=null,zoomFrame=null,manualLens=false;
let showPreset=false;
const hingeAngle={value:0};
const pierWindows=dockGlass();
let elevatorStart=performance.now();
const isEntrance=()=>active==='Front door';

const kitchenViews=['Kitchen','Kitchen passage'];
const bedroomViews=['Upstairs','Primary bedroom','Bedroom windows'];
const viewLabel=name=>name==='Office'?'Downstairs bedroom':name==='Main bath'?'Downstairs bathroom':name==='Office bedroom'?'Upstairs office / bedroom':name==='Terrace'?'Upper deck':name;
const initialView=()=>!location.hash||location.hash==='#home-tour'?'Dock approach':['#small-bedroom','#downstairs-bedroom'].includes(location.hash)?'Office':location.hash==='#hall-walk'?'Kitchen passage':location.hash==='#dressing-room'?'Office bedroom':location.hash==='#upper-deck'?'Terrace':spots.find(name=>location.hash==='#'+name.toLowerCase().replaceAll(' ','-').replace('’',''))||'Family room';
let textures={},meshes=[],keys=new Set();
const env={blueHour:{value:0},
 hatScale:{value:hatScale},
 needleDetail:{value:null},
 elevatorHeight:{value:elevatorHeight(23)},
 parkDetail:{value:null},
 auroraDetail:{value:null},
 westDetail:{value:null},kenmoreDetail:{value:null},
 sunDepth:{value:null},sunVP:{value:null},
 harborDepth:{value:null},harborVP:{value:null},
 rooms:{value:null},bounds:{value:new Float32Array(rooms.flat(2))},
 hingeAngle,eyePos:{value:camera.position},bathTex:{value:null},bathPlane:{value:new T.Vector2()},bathVP:{value:new T.Matrix4()},horizon:{value:null},isNight:{value:0},cut:{value:0},secondary:{value:0},interior:{value:0},sun:{value:new T.Vector3(.26,.63,.84).normalize()},
 illumination:{value:null},ripples:{value:null},buildings:{value:null},reflections:{value:null},mirrorVP:{value:new T.Matrix4()},timer:{value:0}
};
const loadTexture=async (name,data)=>{
 if(['day','night','aurora','needle','west'].includes(name)&&data.startsWith('assets/'))data+='?v=westlake2';
 const texture=await new T.TextureLoader().loadAsync(data);
 texture.flipY=false;
 texture.wrapS=texture.wrapT=T.RepeatWrapping;
 if(['needle','park','aurora','west','kenmore'].includes(name)){
  texture.wrapS=texture.wrapT=T.ClampToEdgeWrapping;
  texture.anisotropy=4;
  env[name+'Detail'].value=texture;
 }else if(name==='lights'||name==='rooms'){
  texture.wrapS=texture.wrapT=T.ClampToEdgeWrapping;
  texture.generateMipmaps=false;texture.minFilter=T.LinearFilter;
 }else if(['day','night'].includes(name)){
  texture.wrapT=T.ClampToEdgeWrapping;
  texture.anisotropy=4;
 }else texture.anisotropy=4;
 textures[name]=texture;
};
const decode=async()=>{
 const {mesh,verts:V,indices:F}=compact;
 const raw=await resource(mesh,true);
 let at=0;
 function field(Type,n,d,delta=false){
  const out=new Type(n*d),a=new Uint8Array(out.buffer),stride=a.length/n;
  for(let j=0;j<stride;j++)for(let k=j;k<a.length;k+=stride)a[k]=raw[at++];
  if(delta)for(let i=d;i<out.length;i++)out[i]+=out[i-d];
  return out;
 }
 const positions=field(Int16Array,V,3,true),normals=field(Int8Array,V,3),uv=field(Int16Array,V,2,true),st=field(Uint16Array,V,2),colors=field(Uint8Array,V,3),ids=field(Uint32Array,F,1,true);
 if(at!==raw.length)throw Error('Incomplete model');
 const ps=new Float32Array(positions.length);
 let posIndex=0;
 for(const [,,,n,,x,y,z,k] of compact.lists){
    const end=posIndex+3*n;
    for(;posIndex<end;posIndex+=3){
       ps[posIndex]=positions[posIndex]/k+x;
       ps[posIndex+1]=positions[posIndex+1]/k+y;
       ps[posIndex+2]=positions[posIndex+2]/k+z;
    }
 }
 if(posIndex!==ps.length)throw Error('Mesh length mismatch');
 return {ps,normals,uv,st,colors,ids};
};
const geoVert=`
 uniform float door;uniform vec3 eyePos;uniform float hingeAngle;
 #ifdef FIR
 attribute vec3 festoon;
 varying vec3 holiday;
 #endif
 attribute vec2 lightuv; attribute vec3 incident;
 varying vec3 wp; varying vec3 norm; varying vec2 tex;
 varying vec3 vertexLight; varying vec2 atlas;
 void main(){
   wp=position;norm=normal;tex=uv/1024.;atlas=lightuv;
   if(door==1.){
     float angle=hingeAngle;
     mat2 swing=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
     vec2 hinge=vec2(-.5696712,-4.4016168);
     wp.xz=hinge+swing*(wp.xz-hinge);
     norm.xz=swing*norm.xz;
   }
   if(door==3.){
     // On the upper floor keep the pane open across the width of the walkable threshold.
     vec3 nearest=position.y>2.65?vec3(clamp(eyePos.x,-6.83,-6.19),4.22,-4.375):vec3(-6.42,1.48,-1.45);
     float opening=1.-smoothstep(.34,1.08,distance(eyePos,nearest));
     if(wp.x> -6.86)wp.x-=opening*.829;
   }
   #ifdef FIR
   holiday=festoon;
   #endif
   vertexLight=incident;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`;
const waterVert=`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`;
// Extract filaments from the export so their light and glow follow the actual 3D bulbs.
function treeBulbs(ps){
 let offset=0;const bulbs=[];
 for(const [group,name,mat,n] of compact.lists){
    const m=compact.mats[mat];
    if(group===22&&m.name.startsWith('zzz Light ')){
       // This Blender export stores 81 vertices per small globe, including cap vertices.
       if(n%81!==0)throw Error('Fir bulb topology changed');
       for(let k=offset;k<offset+n;k+=81){
          const box=new T.Box3().setFromArray(ps.subarray(k*3,(k+81)*3));
          const p=box.getCenter(new T.Vector3());
          bulbs.push([p.x,p.y,p.z,...m.emissiveFactor]);
       }
    }
    offset+=n;
 }
 return bulbs;
}
function warmNeedles(g,bulbs){
 const pos=g.attributes.position.array;
 const colors=new Float32Array(pos.length);
 // Accumulate small, falloff-limited pools once. Even the tips of nearby needles receive light.
 for(let k=0;k<pos.length;k+=3){
   const x=pos[k],y=pos[k+1],z=pos[k+2];
   for(let i=0;i<bulbs.length;i++){
      const b=bulbs[i],dy=b[1]-y;if(Math.abs(dy)>.278)continue;
      const dx=b[0]-x,dz=b[2]-z;
      const r2=dx*dx+dy*dy+dz*dz;
      if(r2>.074)continue;
      const w=.00261*(1-r2/.074)/(.00046+r2);
      colors[k]+=w*b[3];colors[k+1]+=w*b[4];colors[k+2]+=w*b[5];
   }
 }
 g.setAttribute('festoon',new T.BufferAttribute(colors,3));
}
function lightGlints(bulbs){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(bulbs.flatMap(b=>b.slice(0,3)),3));
 g.setAttribute('spark',new T.Float32BufferAttribute(bulbs.flatMap(b=>b.slice(3)),3));
 const mat=new T.ShaderMaterial({
   uniforms:{isNight:env.isNight,height:{value:800}},depthTest:true,depthWrite:false,transparent:true,
   blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,
   vertexShader:`
     attribute vec3 spark;varying vec3 tint;uniform float height;
     void main(){
       vec4 p=modelViewMatrix*vec4(position,1.);
       p.z+=.012;
       tint=spark;
       gl_PointSize=clamp(height*.091*projectionMatrix[1][1]/max(.045,-p.z),2.,224.);
       gl_Position=projectionMatrix*p;
     }`,
   fragmentShader:`
     varying vec3 tint;uniform float isNight;
     void main(){
       vec2 d=gl_PointCoord-.5;
       float r=length(d)*2.;
       float bloom=.84*exp(-19.*r)+.39*exp(-5.2*r)+.09*exp(-3.*r*r);
       float bright=1.-smoothstep(.025,.067,r);
       vec3 halo=mix(.055,.89,isNight)*(bloom*pow(tint,vec3(.65))+vec3(bright*.74));
       gl_FragColor=vec4(halo,0.);
     }`
 });
 const glints=new T.Points(g,mat);
 glints.name='Fir | Glints';glints.userData.group=22;glints.renderOrder=4;
 glints.onBeforeRender=(renderer)=>{mat.uniforms.height.value=renderer.getRenderTarget()?.height||renderer.domElement.height};
 scene.add(glints);meshes.push(glints);
}

function build({ps,normals,uv,st,colors,ids},swell,transfer,daylight){
 // Six directional volumes in a 2 x 3 grid, within the 256 texel minimum
 // supported by WebGL2 even on phones.
 const width=56,height=36,depth=60;
 if(daylight.length!==width*height*depth*6*4)throw Error('Incomplete daylight map');
 const data=new Uint8Array(daylight.length);
 for(let i=0;i<6;i++)for(let z=0;z<depth;z++)for(let y=0;y<height;y++){
   const from=width*4*(y+height*(z+depth*i));
   const to=width*4*((i%2)+2*(y+height*(Math.floor(i/2)+3*z)));
   data.set(daylight.subarray(from,from+width*4),to);
 }
 const day=new T.Data3DTexture(data,width*2,height*3,depth);
 day.minFilter=day.magFilter=T.LinearFilter;day.needsUpdate=true;
 env.daylight={value:day};
 const field=new T.DataTexture(transfer,1024,2048,T.RGFormat);
 field.minFilter=field.magFilter=T.LinearFilter;field.needsUpdate=true;
 env.transfer={value:field};
 const white=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);white.needsUpdate=true;
 env.illumination.value=textures.lights;
 env.rooms.value=textures.rooms||white;
 const materialShader=common+reflections+surface.replace('// FINISHES',finishes);
 const mats=compact.mats.map((mat,i)=>{
  const p=mat.pbrMetallicRoughness,c=p.baseColorFactor||[1,1,1,1];
  const transparent=i===5||c[3]<1;
  const uniforms={...env,door:{value:0},image:{value:textures[i]||white},id:{value:i},alpha:{value:c[3]},base:{value:new T.Vector3(...c)},
  metal:{value:mat.name==="Wool carpet"?0:Math.min(1,p.metallicFactor??1)},rough:{value:p.roughnessFactor??1},glow:{value:mat.name==='zzzzzz Pool water'?-3:mat.name==='zzzzz Seattle desktop'?-2:mat.name==='z Reflecting windows'?-.36:mat.name==='z Linen shade'?-.54:mat.name==='z Deep window'?-.093:mat.emissiveTexture?0:mat.emissiveFactor?1:0},artGain:{value:mat.extras?.art_gain||0},outdoor:{value:mat.name.startsWith('z ')?1:0},
  cedar:{value:i>=21&&i<=25?1:0},wood:{value:([10,13,16,26,31,32,35,36,37,42].includes(i)||i>=21&&i<=25)?1:0},
  cloth:{value:([17,43,47,48,49,50,57,66,67,68,72,73,74,75,76,84,86,88,95,100].includes(i)||(i>=101&&i<=113||mat.name==="zz Navy outdoor cushions"))?1:0}};
  return new T.ShaderMaterial({uniforms,transparent,side:i===5?T.FrontSide:T.DoubleSide,depthWrite:!transparent,vertexShader:geoVert,fragmentShader:materialShader});
 });
 const bulbs=treeBulbs(ps);lightGlints(bulbs);
 const crowns=canopy(env);
 let begin=0,first=0;
 for(const [group,name,mat,n,m] of compact.lists){
   if(replaceBoat(name)||name==='North shore | Waterfront apartments'||name.startsWith('Eastlake | Hillside block')||oldPlant(name,mat)||mat===60&&(name==='Kitchen | Sink & taps'||name.startsWith('Vanity | Basin and fittings'))){
     begin+=n;first+=m;continue;
   }
   if(group===19)regrade(name,ps,begin,n);
   if(group===20){
     // Seat the tender in the lake. Leave the cleats on the deck, lowering
     // the lines gradually from there to the eyes on the inflatable tubes.
     const line=name==='Tender | Painter and spring line';
     for(let i=3*begin;i<3*(begin+n);i+=3){
       ps[i+1]-=.056*(line?T.MathUtils.smoothstep(-ps[i],8.81,9.13):1);
     }
   }
   const g=new T.BufferGeometry();
   function attr(key,data,d,normalized=false){g.setAttribute(key,new T.BufferAttribute(data.subarray(d*begin,d*(begin+n)),d,normalized));}
   attr('position',ps,3);attr('normal',normals,3,true);attr('uv',uv,2);attr('lightuv',st,2,true);attr('incident',colors,3,true);
   g.setIndex(new T.BufferAttribute(ids.subarray(first,first+m),1));g.computeBoundingSphere();
   if(name==='Family | Books and stationery'&&!keepStationery(g,mat)){
     begin+=n;first+=m;continue;
   }
   if(name==='Kitchen | Sink & taps' && mat===29){
     // Retain only the drain. The new tap is a separate curved assembly.
     const drain=[];
     for(let i=0;i<m;i+=3){
       if(g.attributes.position.getY(g.index.getX(i))<.8)
         drain.push(g.index.getX(i),g.index.getX(i+1),g.index.getX(i+2));
     }
     g.setIndex(drain);
   }
   if(group===19)crowns.gather(name,mat,g);
   let material=mats[mat];
   if(mat===5&&name.endsWith('· south | Glazing'))material=pierWindows.register(g,material);
   if(name==='Kitchen | Things on the breakfast bar'&&mat===140)labelHomework(g,material);
   let kind=0;
   if(group===22){
      warmNeedles(g,bulbs);
      const meta=compact.mats[mat];
      const bulb=meta.name.startsWith('zzz Light ');
      material=new T.ShaderMaterial({defines:{FIR:1},vertexShader:geoVert,fragmentShader:materialShader,side:T.DoubleSide,uniforms:{...material.uniforms,bulb:{value:bulb?1:0},leaf:{value:meta.name.startsWith('zzz Fir ')?1:0}}});
   }
   if(name.startsWith('Front door |'))kind=1;
   if(name.startsWith('Vestibule |'))kind=2;
   if((name==='Dining · west | Glazing'||name==='Upper · west | Glazing')&&mat===5)kind=3;
   if(kind){
      const copy=new T.ShaderMaterial({vertexShader:geoVert,fragmentShader:materialShader,side:material.side,transparent:material.transparent,depthWrite:material.depthWrite,uniforms:{...material.uniforms,door:{value:kind}}});
      material=copy;
   }
   const obj=new T.Mesh(g,material);obj.name=name;obj.userData.group=group;
   if(name==='Roof | Shingles')Object.assign(obj,shingles(g,env));
   if(kind===1)obj.frustumCulled=false;

   scene.add(obj);meshes.push(obj);begin+=n;first+=m;
 }

 const trees=crowns.finish();
 const homes=hillside(env);
 scene.add(homes);meshes.push(homes);
 for(const part of unionHarbor(env)){scene.add(part);meshes.push(part);}
 for(const boat of moorings(env,lakeY)){scene.add(boat);meshes.push(boat);}
 if(trees){scene.add(trees);meshes.push(trees);}
 for(const plant of plantings(env)){scene.add(plant);meshes.push(plant);}
 for(const fitting of galley(mats)){scene.add(fitting);meshes.push(fitting);}
 for(const magnet of fridgeMagnets(env,textures.magnetFaces)){scene.add(magnet);meshes.push(magnet);}
 for(const item of stationery(mats)){scene.add(item);meshes.push(item);}
 for(const item of christmasHat(env)){scene.add(item);meshes.push(item);}
 // Insets at the cut wall edges and a plank under the exposed deck corner.
 const trimBox=(a,b,c,d,e,f,mat,group,sky,sun)=>{
   const g=new T.BoxGeometry((b-a)*.3048,(f-e)*.3048,(d-c)*.3048);
   g.translate(-(a+b)*.1524,(e+f)*.1524,-(c+d)*.1524);
   const pos=g.getAttribute('position'),ns=g.getAttribute('normal');
   const l=new Float32Array(pos.count*3);
   for(let j=0;j<pos.count;j++){
     g.attributes.uv.setXY(j,(pos.getX(j)+pos.getZ(j))*768,pos.getY(j)*-486);
     const n=new T.Vector3().fromBufferAttribute(ns,j);
     l[3*j]=Math.sqrt(sky*(.86+.18*n.y));
     l[3*j+1]=Math.sqrt(sun*Math.max(n.dot(env.sun.value),0));
     l[3*j+2]=.17;
   }
   g.setAttribute('incident',new T.BufferAttribute(l,3));
   g.setAttribute('lightuv',new T.BufferAttribute(new Float32Array(pos.count*2),2));
   const m=new T.Mesh(g,mats[mat]);m.userData.group=group;m.name='Joinery';meshes.push(m);scene.add(m);
 };
 trimBox(27.09,27.34,4.625,4.87,-.07,10.62,26,4,.31,.76);
 // The wall steps forward behind the chopping board, hiding the original
 // run of tiles. Return the border around that projection.
 for(let i=0;i<18;i++){
   const t=13.76+i*.164;
   trimBox(25.001,25.043,t,t+.157,3.025,3.175,39,8,.115,.0);
 }
 for(let i=0;i<3;i++){
   const t=25.011+i*.17;
   trimBox(t,t+.162,16.693,16.727,3.025,3.175,39,8,.115,.0);
 }
 sky=new T.Mesh(new T.SphereGeometry(580,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:env,vertexShader:waterVert,fragmentShader:common+`
 void main(){
    vec3 dir=normalize(wp-cameraPosition);
    vec3 col=environment(dir,cameraPosition.y-lakeY);
    // Capture incident radiance at half scale in square-root space.
    if(secondary>2.5)col*=mix(.54,.91,interior)*(1.-.41*isNight);
    gl_FragColor=vec4(col*(1.+.043*interior),1.);
 }`}));
 sky.renderOrder=-3;sky.frustumCulled=false;
 rt=new T.WebGLRenderTarget(1080,720,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 env.reflections.value=rt.texture;
 bathRT=new T.WebGLRenderTarget(1050,710,{depthBuffer:true});
 front=new T.WebGLRenderTarget(1080,720,{depthBuffer:true,samples:Math.min(4,renderer.capabilities.maxSamples)});
 contactPass=contacts(front);
 env.buildings.value=contactPass.texture;
 const map=new T.DataTexture(swell,512,512,T.RGFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;
 env.ripples.value=map;
 traffic=lakePass(env,lakeY,renderer,boatView(initialView()));
 water=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:env,defines:{WEST_WATER:1,NEW_YEAR:1},vertexShader:`
 uniform mat4 rayTransform;
 varying vec2 coords;varying vec3 wp;
 void main(){
   vec2 ndc=position.xy;
   coords=ndc*.5+.5;
   wp=(rayTransform*vec4(ndc,0.,1.)).xyz;
   gl_Position=vec4(ndc,0.,1.);
 }`,fragmentShader:common+wakes+trafficShader+midnight+lake,depthTest:false,depthWrite:false}));
 env.rayTransform={value:new T.Matrix4()};
 water.frustumCulled=false;scene.add(sky);

 // The room is cached when the viewer stands still. Redraw only the light
 // on the pine with the lake, using the original depth to mask obstructions.
 const pine=meshes.find(m=>m.name==='Roof | Exposed pine');
 const shimmer=new T.Mesh(pine.geometry,new T.ShaderMaterial({
   uniforms:{...env,roomDepth:{value:front.depthTexture}},
   depthTest:false,depthWrite:false,transparent:true,
   blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,
   vertexShader:`
     uniform vec3 sun;
     varying vec4 clip;
     varying vec3 wp;
     varying float facing;
     void main(){
       wp=position;
       facing=max(0.,dot(normal,vec3(sun.x,-sun.y,sun.z)));
       clip=projectionMatrix*viewMatrix*vec4(wp,1.);
       gl_Position=clip;
     }`,
   fragmentShader:common+wakes+caustics
 }));
 shimmer.name='Lake | Reflected sunlight';
 water.add(shimmer);
}
// Reflect across each vanity's actual silvered surface. The visible side
// and projected bounds matter even when the eye is outside the bathroom.
const bathMirrors=[
  {plane:-11.431*.3048,sign:-1,disc:new T.Sphere(new T.Vector3(-11.431,5.35,-25.94).multiplyScalar(.3048),.42)},
  {plane:-15.469*.3048,sign:1,disc:new T.Sphere(new T.Vector3(-15.469,14.37,-26.79).multiplyScalar(.3048),.54)}
];
const bathFrustum=new T.Frustum(),bathClip=new T.Matrix4();
function bathrooms(){
  const {x,y}=camera.position;
  env.bathPlane.value.set(0,0);
  env.bathTex.value=null;
  const {plane,sign,disc}=bathMirrors[y>2.8?1:0];
  if((x-plane)*sign<.001 || disc.center.distanceToSquared(camera.position)>91)return;
  bathFrustum.setFromProjectionMatrix(bathClip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  if(!bathFrustum.intersectsSphere(disc))return;
  env.bathPlane.value.set(plane,sign);
  const direction=camera.getWorldDirection(new T.Vector3());
  mirror.position.copy(camera.position);mirror.position.x=plane*2-x;
  direction.x*=-1;
  mirror.up.set(0,1,0).applyQuaternion(camera.quaternion);mirror.up.y*=-1;mirror.up.z*=-1;
  mirror.lookAt(direction.add(mirror.position));mirror.projectionMatrix.copy(camera.projectionMatrix);mirror.updateMatrixWorld();
  env.bathVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
  sky.visible=false;env.secondary.value=2;
  renderer.setRenderTarget(bathRT);renderer.render(scene,mirror);renderer.setRenderTarget(null);
  env.bathTex.value=bathRT.texture;
  env.secondary.value=0;
}
function clearRoofs(){
 if(!orbit||layer!=='full'||['Tender','Tender bow','Union Harbor'].includes(active))return;
 const d=camera.position.clone().sub(orbitCtrl.target),h=Math.hypot(d.x,d.z);
 if(h<.05)return;
 const toYard=T.MathUtils.smoothstep(-d.z/h,.27,.88);
 const acrossDock=T.MathUtils.smoothstep(d.x/h,.34,.95)*T.MathUtils.smoothstep(-d.z/h,-.76,-.22);
 const elevation=Math.max(toYard*.71,acrossDock*.535,active==='Bird’s-eye'?.69:0);
 if(elevation>0&&d.y/h<Math.tan(elevation)){
    const radius=d.length(),scale=radius*Math.cos(elevation)/h;
    d.x*=scale;d.z*=scale;d.y=radius*Math.sin(elevation);
    camera.position.copy(orbitCtrl.target).add(d);camera.lookAt(orbitCtrl.target);
 }
}
const isMoorage=()=>active==='Moorage'&&layer==='full'&&mode==='3d';
// Anchor the label on the original roof even while orbiting.
function locateHome(){
 const pin=$('homePin');
 if(!isMoorage()){pin.hidden=true;return}
 const roof=positionAt(15,12.6,18.7).project(camera);
 const x=(roof.x+1)*innerWidth*.5,y=(1-roof.y)*innerHeight*.5;
 pin.hidden=Math.abs(roof.z)>1||x<9||x>innerWidth-9||y<23||y>innerHeight-23;
 if(pin.hidden)return;
 pin.classList.toggle('right',x<135);
 pin.style.left=x+'px';
 pin.style.top=y+'px';
}
// Cache the opaque foreground, glass and reflected shoreline for this view.
function cacheScene(view){
 pierWindows.render(renderer,scene,sky,env,view);
 if(!instrument?.active){
   const look=view.getWorldDirection(new T.Vector3());
   mirror.position.copy(view.position);mirror.position.y=lakeY*2-view.position.y;
   look.y*=-1;mirror.up.set(0,1,0).applyQuaternion(view.quaternion);mirror.up.x*=-1;mirror.up.z*=-1;
   mirror.lookAt(look.add(mirror.position));mirror.projectionMatrix.copy(view.projectionMatrix);mirror.updateMatrixWorld();
   env.mirrorVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   sky.visible=true;env.secondary.value=1;
   renderer.setRenderTarget(rt);renderer.render(scene,mirror);renderer.setRenderTarget(null);
   sky.visible=false;env.secondary.value=0;
 }
 env.rayTransform.value.extractRotation(view.matrixWorld).multiply(view.projectionMatrixInverse);
 renderer.setRenderTarget(front);renderer.setClearColor(0x000000,0);renderer.render(scene,view);renderer.setRenderTarget(null);
 contactPass.render(renderer,view);
}
function renderLake(){
 if(celebration?.active)celebration.render(camera);
 traffic.render(camera,env.isNight.value);
 renderer.render(water,camera);
}
function draw(){
 if(!ready||mode!=='3d')return;
 clearRoofs();
 const {x,y,z}=camera.position;
 env.blueHour.value=night&&!celebration?.active?1-T.MathUtils.smoothstep(Math.hypot(x+8.12,z-.279,y-1.07),3.8,7.6):0;
 const inside=!orbit&&x<.03&&x> -8.36&&z<0&&z> -9.05&&!(x< -5.8&&z> -1.49)&&!(y>3.35&&z> -4.41&&x< -5.71);
 env.interior.value=inside?1:0;
 if(!orbit&&y>3.35&&x< -5.88&&x> -8.25&&z> -5.1&&z< -3.6)
   env.interior.value=T.MathUtils.smoothstep(-z,3.94,4.94);
 if(!orbit&&x> -1.46&&z< -3.17&&z> -6.04&&y<2.65){
   const threshold=T.MathUtils.smoothstep(z,-4.89,-4.015);
   env.interior.value=T.MathUtils.smoothstep(-x,.065,.672)*threshold;
 }
 camera.updateMatrixWorld();
 locateHome();
 const onDock=atDock()||(onApproach()&&x>0);
 inspection?.locate(!orbit&&layer==='full'&&!previousView&&!instrument?.active,active,onDock);
 bathrooms();
 if(layer==='full'){
   cacheScene(camera);
   renderLake();
   return;
 }
 renderer.render(scene,camera);
}
function queue(){needFrame=true;lastInput=performance.now();}
function resize(){
 if(!ready)return;
 inspection?.resize();letter?.resize();
 const w=Math.max(innerWidth,1),h=Math.max(innerHeight,1);
 const ratio=Math.min(window.devicePixelRatio||1,1.85,Math.sqrt(3450000/(w*h)));
 renderer.setPixelRatio(ratio);
 renderer.setSize(w,h,false);
 const rw=Math.min(1600,Math.ceil(w*ratio*.85));
 front.setSize(Math.floor(w*ratio),Math.floor(h*ratio));
 bathRT.setSize(Math.min(1050,rw),Math.max(1,Math.round(Math.min(1050,rw)*h/w)));
 rt.setSize(rw,Math.max(1,Math.round(rw*h/w)));
 camera.aspect=w/h;
 if(instrument?.active)return instrument.resize();
 if(showPreset&&!previousView)showFraming(camera,active==='Space Needle');
 else if(['Christmas tree','Deck tree'].includes(active))camera.zoom=Math.min(.889,Math.max(.586,camera.aspect*1.07));
 else if(orbit){
   camera.zoom=Math.min(1,camera.aspect/1.38);
   if(layer==='full'&&active==='Bird’s-eye')camera.zoom=Math.min(.78,camera.aspect/1.145);
   else if(layer==='full'&&active==='Moorage'){
     // Keep both ends of the dock in frame. A tall screen looks along it.
     const tall=camera.aspect<.89;
     if(tall!==moorageTall){
        const offset=camera.position.clone().sub(orbitCtrl.target);
        offset.applyAxisAngle(new T.Vector3(0,1,0),(tall?1:-1)*.435);
        camera.position.copy(orbitCtrl.target).add(offset);
        moorageTall=tall;
        orbitCtrl.update();
     }
     const clearance=1-Math.max(0,(tall?122:102)/h-.132);
     camera.zoom=(tall?Math.min(.9,camera.aspect/.46):Math.min(.945,camera.aspect/.98))*Math.max(.68,clearance);
   }
 }
 else if(active===terminalName)camera.zoom=Math.min(1,camera.aspect/1.64);
 else if(active===lakeName&&!traffic.following&&!manualLens)camera.zoom=Math.min(1,camera.aspect/1.41);
 else if(active==='Aurora Bridge'&&!previousView)camera.zoom=Math.min(1,camera.aspect/.80);
 else if(active===homeName&&!zoomFrame)camera.zoom=Math.min(1,camera.aspect/1.25);
 else if(active==='Dock connections')camera.zoom=Math.min(1,camera.aspect/1.228);
 else if(['Fairview dock','Dock approach'].includes(active))camera.zoom=Math.min(1,camera.aspect/.99);
 else if(['Kitchen','Kitchen passage','Galley','Downstairs hall','Main bath','Office','Upstairs','Office bedroom','Living room overlook','iMac desk','Primary bedroom','Bedroom windows','Terrace','Boat at the window','Upper bath','Shower','Bedroom closet','Marina','Stair landing'].includes(active))camera.zoom=roomFit(active);
 else if(active==='Union Harbor close-up')camera.zoom=Math.min(1,camera.aspect/1.52);
 else if(active==='Refrigerator magnets')camera.zoom=Math.min(1,camera.aspect/1.44);
 else if(active===bellName)camera.zoom=Math.min(1,camera.aspect/.72);
 else if(active==='Homework note')camera.zoom=Math.min(1,camera.aspect/.72);
 else if(active==='Candy dish')camera.zoom=Math.min(1,camera.aspect/1.15);
 else if(active==='Dining room')camera.zoom=Math.min(1,camera.aspect/.70);
 else if(active==='Belize keepsake')camera.zoom=Math.min(1,camera.aspect/.67);
 else if(active==='School project')camera.zoom=Math.min(1,camera.aspect/.66);
 else if(active==='Grinch')camera.zoom=Math.min(1,camera.aspect/.68);
 else if(active==='Stamp albums')camera.zoom=Math.min(1,camera.aspect/1.24);
 else if(active==='Piano')camera.zoom=Math.min(1,camera.aspect/.88);
 else if(active==='Family room')camera.zoom=Math.min(1,camera.aspect/1.363);
 else if(atDock())camera.zoom=dockZoom();
 else if(isEntrance())camera.zoom=Math.min(innerHeight<540?.85:.954,camera.aspect/.84);
 else if(active==='Buddha')camera.zoom=Math.min(.91,camera.aspect/1.17);
 // Keep the shoreline in a moderate perspective on wide displays.
 // Use one focal length for the foreground, glass, lake and horizon.
 if(['Terrace','Deck to downtown','Lake windows','Marina','Picture window','Boat at the window','Window sofa'].includes(active)){
   const maxHalf=T.MathUtils.degToRad(active==='Boat at the window'?47:42);
   camera.zoom=Math.max(camera.zoom,camera.aspect*Math.tan(T.MathUtils.degToRad(camera.fov*.5))/Math.tan(maxHalf));
 }
 camera.updateProjectionMatrix();
 queue();
}
function lighting(){
 // Midnight is temporary. Keep the normal lighting choice for each room.
 const dark=night||celebration?.active;
 env.isNight.value=dark?1:0;
 env.horizon.value=dark?textures.night:textures.day;
 $('time').textContent=night?'Daylight':'Night';
 $('time').setAttribute('aria-pressed',String(night));queue();
}
function cutaway(value){
 layer=value;inspection?.placement(layer);
 const hidden=layer==='main'?[3,4,5,6,10]:layer==='upper'?[1,2,4,5,7,8,9]:[];
 for(const m of meshes){
    const g=m.userData.group;
    m.visible=g>=13?layer==='full':!hidden.includes(g)&&!(layer==='upper'&&(g===6&&!m.name.startsWith('Terrace')||g===3&&m.name.startsWith('Stairs')));
 }
 env.cut.value=layer==='full'?0:1;
 sky.visible=false;
 scene.background=layer==='full'?null:new T.Color(0xdbe6e6);
 document.querySelectorAll('[data-floor]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.floor===layer)));
}
function floor(value){
 if(value==='full')return focus(active);
 cutaway(value);
 const top=layer==='main'?1.4:3.72;
 orbitCtrl.minDistance=6.4;orbitCtrl.maxDistance=38;orbitCtrl.maxPolarAngle=Math.PI*.505;
 orbitCtrl.target.set(-4.2,top,-4.4);
 camera.position.set(1,top+(layer==='upper'?15:19),1.4);
 camera.fov=45;camera.zoom=1;
 orbitCtrl.update();resize();labels();
}
function focus(name){
 showPreset=false;
 if(celebration?.active&&boatView(name))name=lakeName;
 traffic?.release();manualLens=false;
 if(name==='Space Needle')elevatorStart=performance.now();
 letter?.close();collection?.close();instrument?.close();
 previousView=zoomFrame=null;
 canvas.style.cursor='';
 inspection?.restore();
 stopTour();
 journey=null;doorOpen=false;hingeAngle.value=0;
 active=name;select.value=name;portrait=false;keys.clear();drag=null;study=false;
 orbit=orbits.includes(name);
 if(ready){
  cutaway('full');
  night=!boatView(name)&&(name==='Christmas tree'||name.endsWith('at night')||nightOverride===true);lighting();
  const [loc,rot,fov]=compact.cams[name];
  camera.position.fromArray(loc);level=name==='Stair landing'||name==='Landing bookcase'?stairHeight(-loc[0]/.3048,-loc[2]/.3048):loc[1]>3?9.1:0;camera.quaternion.fromArray(rot);
  // Keep thin window frames and glazing distinct at the far side of the marina.
  camera.fov=fov*180/Math.PI;camera.zoom=1;
  camera.near=orbit?.365:['Marina','Union Harbor close-up'].includes(name)?.18:.025;
  orbitCtrl.enabled=orbit&&mode==='3d';
  if(orbit){
    moorageTall=false;
    orbitCtrl.maxDistance=['Moorage','Union Harbor'].includes(name)?215:38;
    orbitCtrl.maxPolarAngle=['Moorage','Union Harbor'].includes(name)?Math.PI*.39:Math.PI*.505;
    orbitCtrl.minDistance=name==='Union Harbor'?34:name==='Moorage'?23:['Tender','Tender bow'].includes(name)?1.82:name==='Bird’s-eye'?15:6.4;
    orbitCtrl.target.copy(mid);
    if(['Union Harbor','Tender','Tender bow','Moorage','Bird’s-eye','Waterline','Lakefront','West elevation','North elevation'].includes(name)){
      const look=new T.Vector3(0,0,-1).applyQuaternion(camera.quaternion);
      const targetHeight={'Union Harbor':3.4,'Tender':.79,'Tender bow':-.58,'Moorage':5.84,'Bird’s-eye':4.4,'Waterline':6.33,'Lakefront':7.1,'West elevation':7.54,'North elevation':7.26}[name]*.3048;
      const distance=(targetHeight-camera.position.y)/look.y;
      orbitCtrl.target.copy(camera.position).addScaledVector(look,distance);
    }
    if(name==='Lake Union at night')orbitCtrl.target.set(-5.02,2.36,-4.02);
    orbitCtrl.update();
  }
  resize();
  if(name===hunterName&&mode==='3d')traffic.sail(camera);
  if(name===patrolName&&mode==='3d')traffic.patrol(camera);
  showPreset=celebration?.active&&(name==='Downtown at night'||name==='Space Needle');
  if(showPreset)showPosition(camera,name==='Space Needle');
  else if(['Deck to downtown','Downtown at night'].includes(name))frameNeedle(camera);
 }
 labels();
}
function labels(){
 const walking=inWalk(),paused=Boolean((tour||journey)?.paused);
 document.body.classList.toggle('touring',walking||atDock());
 document.body.classList.toggle('paused',paused);
 document.body.classList.toggle('atDock',atDock());
 $('guide').hidden=!walking||!!previousView;
 $('pause').textContent=paused?'Resume':'Pause';
 $('resumeTour').hidden=!bookmark||walking||failed||!!previousView;
 if(bookmark){
    $('resumeAt').textContent=viewLabel(bookmark.destination);
    $('resumeLabel').textContent=bookmark.journey||bookmark.tour.shortcut||bookmark.tour.hallOnly?'Resume walk':'Resume tour';
 }
 $('continueWalk').hidden=failed||!!previousView||(!walking&&!bookmark);
 $('continueWalk').textContent=walking?(paused?'Resume walk':'Continue walk'):$('resumeLabel').textContent;
 $('tour').textContent=walking||bookmark?'Restart from dock':'Guided tour';
 const gallery=mode==='gallery';
 const showing=!!celebration?.active;
 $('zoomOut').hidden=(!previousView&&active!==homeName)||gallery;
 $('findHome').hidden=gallery||!!previousView||!['Westlake marinas','Queen Anne Hill'].includes(active);
 const lake=(active===lakeName||active===terminalName||boatView(active))&&!gallery&&ready;
 $('watchPatrol').hidden=$('sailTinuviel').hidden=showing||!lake||active!==lakeName||traffic.following;
 $('switchPatrol').hidden=!lake||!traffic.unit;
 if(!$('switchPatrol').hidden)$('switchPatrol').textContent=traffic.unit===2?'Watch Patrol 9':'Watch Patrol 2';
 $('returnPass').hidden=$('hullDetail').hidden=!lake||!traffic.hunter;
 $('lakeTraffic').hidden=gallery||active!=='Terrace'||!!previousView;
 $('wideLake').hidden=!lake||(!traffic.following&&!manualLens);
 $('landing').hidden=$('takeoff').hidden=showing||!lake||traffic.following;
 const atTable=['Stamp albums','Living room','Window sofa','Family room'].includes(active)&&!onApproach();
 $('browseStamps').hidden=!atTable;
 $('pickPen').hidden=gallery||!atTable;
 $('ringBell').hidden=active!==bellName;
 $('playPiano').hidden=gallery||!['Piano','Family room'].includes(active);
 const aerial=isMoorage(),dock=atDock();
 $('newYear').hidden=!ready||gallery||showing;
 $('yearLens').textContent=active==='Downtown at night'?'Close-up':'Lower deck';
 $('yearViews').querySelector('[value=here]').disabled=orbit||gallery;
 $('newYear').classList.toggle('featured',['Space Needle','Deck to downtown','Downtown at night','Terrace'].includes(active));
 document.body.classList.toggle('moorage',aerial);
 $('homePin').hidden=!aerial;
 $('dockWelcome').hidden=!(dock||aerial);
 $('pierWalk').hidden=!aerial;
 $('dockTour').hidden=!dock;
 $('dockTitle').textContent=aerial?'Eastlake · Fairview Ave E':'Dox #16';
 $('dockHint').textContent=aerial?'16 homes on the dock · Drag to orbit':'Drag to look · Tap the door to enter';
 if(gallery)$('pickup').hidden=true;
 $('tree').hidden=gallery||active==='Christmas tree';
 $('portrait').hidden=active!=='Christmas tree'&&active!=='Deck tree';
 $('portrait').textContent=portrait?'Wide view':'Tree portrait';
 document.body.classList.toggle('verticalPhoto',gallery&&(portrait||study&&['Deck tree','Christmas tree'].includes(active)));
 $('tour').hidden=failed;
 $('hall').hidden=failed||gallery||tour?.hallOnly===true;
 $('upstairs').hidden=active==='Upstairs'||gallery;
 $('kitchen').hidden=active==='Kitchen'||gallery;
 const wide=gallery&&study&&studies[active]===studies.Kitchen;
 document.body.classList.toggle('wide',wide);
 if(!wide){document.body.classList.remove('enlarged');$('photoWrap').scrollLeft=0;}
 $('mode').setAttribute('aria-pressed',String(gallery));
 document.body.classList.toggle('photos',gallery);
 $('floors').hidden=!orbit||gallery;
 $('family').hidden=active==='Family room'||gallery;
 $('study').hidden=!studies[active];
 $('study').textContent=study?'Blender render':'Original photo';
 $('front').hidden=gallery||isEntrance();
 $('door').hidden=gallery||!isEntrance()||!!journey||dock;
 $('door').disabled=!!journey;
 $('door').textContent=doorOpen?'Close door':'Open door';
 $('door').setAttribute('aria-pressed',String(doorOpen));
 const deckStart=bedroomViews.includes(active),galleyStart=kitchenViews.includes(active);
 $('walk').hidden=gallery||walking||(!deckStart&&!galleyStart&&!orbit&&!isEntrance()&&active!=='Buddha'&&!['Dock approach','Fairview dock'].includes(active));
 $('walk').textContent=deckStart?'Walk onto deck':galleyStart?'Walk into kitchen':'Walk inside';
 $('exterior').hidden=aerial||gallery;
 $('exterior').textContent='Moorage';
 $('mode').hidden=failed;
 $('mode').textContent=gallery?'Back to 3D':'Saved views';
 $('time').hidden=gallery||showing;
 $('reset').hidden=gallery||walking||dock;
 $('hereName').textContent=viewLabel(active);
 arrangeActions();
 $('pad').hidden=gallery||orbit;
 $('hint').textContent=isEntrance()&&!gallery?'Click the door to open or close · WASD to walk · Hold Shift to pan':gallery?(study?(wide?'Tap the panorama to enlarge':active==='Family room'?'Family photograph':'Reference photograph'):'Blender render'):(layer!=='full'?'Double-click a room to enter':orbit?'Drag to orbit · Scroll to zoom':'Drag to look · WASD or arrows to walk · Hold Shift to pan');
 if(!gallery&&previousView)$('hint').textContent='Drag to pan · Click again or press Esc to zoom out';
 else if(!gallery&&active===hunterName)$('hint').textContent='Tinuviel · Hunter 41 AC';
 else if(!gallery&&active===patrolName)$('hint').textContent='Seattle Police · Harbor Patrol';
 else if(gallery&&active===patrolName)$('hint').textContent='Seattle Police · Patrol 2';
 else if(!gallery&&active===terminalName)$('hint').textContent='Kenmore Air · Lake Union terminal';
 else if(!gallery&&active===lakeName)$('hint').textContent=traffic.following||manualLens?
    'Press Esc for the wide view':night||showing?'Lake Union':'Tap a boat to follow it · Yellow flashes signal a seaplane';
 else if(active==='Stamp albums')$('hint').textContent=gallery?'Select Stamp albums to browse the collection':'Tap a book, pen or notepad · Drag to look around';
 else if(!gallery&&active==='School project')$('hint').textContent='Tap the sculpture to pick it up · Drag to look around';
 else if(!gallery&&active==='Grinch')$('hint').textContent='Tap the Grinch to pick him up · Drag to look around';
 else if(!gallery&&active==='Candy dish')$('hint').textContent='Tap the dish to pick it up · Drag to look around';
 else if(!gallery&&active==='Belize keepsake')$('hint').textContent='Tap the bird to pick it up · Drag to look around';
 else if(active===bellName||(!gallery&&kitchenViews.includes(active)))$('hint').textContent=gallery?'Tap the bell to ring it':'Tap the bell to ring it · Drag to look around';
 else if(!gallery&&active==='Piano')$('hint').textContent='Select the piano to play · Drag to look around';
 else if(!gallery&&active==='Aurora Bridge')$('hint').textContent='Click the Aurora Bridge to zoom in · Drag to look';
 else if(!gallery&&active==='Gas Works Park')$('hint').textContent='Click Gas Works Park to zoom in · Drag to look';
 else if(!gallery&&active===homeName)$('hint').textContent='Floating home on Westlake · Tap the house to zoom out';
 else if(!gallery&&active in westViews)$('hint').textContent='Drag to explore the shore · Scroll to zoom';
 else if(!gallery&&['Deck to downtown','Downtown at night','Space Needle'].includes(active))
    $('hint').textContent='Click the Space Needle to zoom in · Drag to look';
 if(gallery){
   $('photo').src=study?studies[active]:portrait?studies['Tree portrait']:frames[active];
   $('photo').alt=active===bellName?'A brass ship’s bell above the green notes. Tap to ring it.':
     active==='Refrigerator magnets'?'Yay! Science!, Yay! Geeks!, a sea turtle photo, a spotted turtle and a pink owl on the refrigerator':
     active==='Homework note'?homeworkMessage:(study?'Original photograph of ':isLandmark()?'View from the deck of ':'Blender render of ')+active;
 }
}
function step(dir){
 let i=spots.indexOf(active);
 do{i=(i+dir+spots.length)%spots.length;}while(celebration?.active&&boatView(spots[i]));
 focus(spots[i]);
}
const keyMap={w:'up',a:'left',s:'down',d:'right',arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right'};
function jumpToPlan(e){
 if(!ready||mode!=='3d'||!orbit||layer==='full')return;
 const v=new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
 const ray=new T.Raycaster();ray.setFromCamera(v,camera);
 const up=layer==='upper', plane=new T.Plane(new T.Vector3(0,1,0),up?-2.774:0);
 const hit=ray.ray.intersectPlane(plane,new T.Vector3());if(!hit)return;
 const x=-hit.x/.3048,z=-hit.z/.3048;
 const allowed=up?['Upper bath','Shower','Bedroom closet','Upstairs','Primary bedroom','Office bedroom','Living room overlook','iMac desk','Bedroom windows','Terrace']:['Front door','Entry hall','Family room','Piano','Window sofa','Lake windows','Living room','Dining room','Kitchen','Kitchen passage','Galley','Picture window','Boat at the window','Marina','Union Harbor','Christmas tree','Deck tree','Downstairs hall','Main bath','Office','Deck to downtown'];
 let nearest=null,dist=Infinity;
 for(const name of allowed){
   const [pos]=compact.cams[name];const ds=Math.hypot(pos[0]-hit.x,pos[2]-hit.z);
   if(ds<dist){dist=ds;nearest=name;}
 }
 if(dist>3.25)return;
 const exact=canStand(x,z,up);
 focus(nearest);
 if(exact){camera.position.x=hit.x;camera.position.z=hit.z;}
 queue();
}
function doorToggle(){
 if(journey||(isEntrance()&&$('door').disabled))return;
 doorOpen=!doorOpen;
 labels();queue();
}
const positionAt=(x,y,z)=>new T.Vector3(-x*.3048,z*.3048,-y*.3048);
const pierCenterline=()=>[244,232,220,208,196,184,172,160,148,136,124,112,99,88,77,65,54,43,35,29].map(y=>positionAt(-5.15,y,5.12));
function walkPier(){
 if(reduce.matches)return beginTour(false,true);
 focus('Fairview dock');
 // Finish on the same dock mark as the interactive opening, clear of
 // the last piling. Only the visitor can start the separate walk inside.
 const [,x,y,h,yaw,pitch,fov]=homeRoute()[0].keys[0];
 const path=new T.CatmullRomCurve3([camera.position.clone(),...pierCenterline(),
   positionAt(-4.68,27.7,4.99),positionAt(-3.89,26.48,4.77),positionAt(x,y,h)]);
 const look=new T.Quaternion().setFromEuler(new T.Euler(T.MathUtils.degToRad(pitch),T.MathUtils.degToRad(yaw),0,'YXZ'));
 journey={elapsed:0,path,arrival:{initial:camera.quaternion.clone(),look,fov,startFov:camera.fov}};
 guideWalk();labels();queue();
}
function approachDoor(ms){
 if(ms>=44000||reduce.matches)return beginTour(false,true);
 const {path,arrival}=journey;
 // Cruise at walking pace and ease to a standstill over the final two seconds.
 const remaining=44000-ms;
 const fraction=remaining>2000?ms/43000:1-remaining*remaining/(4000*43000);
 const turn=T.MathUtils.smoothstep(ms,39600,44000);
 camera.position.copy(path.getPointAt(fraction));
 camera.quaternion.slerpQuaternions(arrival.initial,arrival.look,turn);
 camera.zoom=T.MathUtils.lerp(Math.min(1,camera.aspect/.99),dockZoom(),turn);
 camera.fov=T.MathUtils.lerp(arrival.startFov,arrival.fov,turn);
 camera.updateProjectionMatrix();queue();
}
function stepInside(){
 // From the covered porch, across the threshold, then left through the arch.
 const angle=hingeAngle.value;
 const fromShore=active==='Fairview dock';
 const dock=fromShore||active==='Dock approach'||active==='Moorage'||active==='Bird’s-eye';
 focus(fromShore?'Fairview dock':dock?'Dock approach':'Front door');
 hingeAngle.value=angle;
 const initial=camera.position.clone();
 const bridge=dock?[positionAt(-5.04,22.30,4.96),positionAt(-4.94,19.14,4.87),positionAt(-4.37,17.43,4.78),positionAt(-2.80,16.776,4.69),positionAt(-.04,16.785,4.62),positionAt(1.85,16.87,4.55)]:[];
 if(fromShore)bridge.unshift(...pierCenterline(),positionAt(-5.15,26.25,5.12));
 const path=new T.CatmullRomCurve3([initial,...bridge,positionAt(2.965,16.605,4.45),positionAt(3.16,14.884,4.66),positionAt(3.23,13.3,4.72),positionAt(3.655,12.57,4.74),positionAt(4.45,12.33,4.75),positionAt(5.9,12.32,4.75),positionAt(7.33,12.11,4.76),positionAt(8.48,11.21,4.76)]);
 journey={elapsed:0,path,fov:camera.fov,initialZoom:camera.zoom,dock,fromShore,offset:fromShore?(252.89-26.25)*.3048/path.getLength():0};
 doorOpen=!dock||angle>.5;
 guideWalk();labels();queue();
}
function enter(dt,skip=false){
 const {dock,fromShore,offset}=journey;
 journey.elapsed+=dt*1000;
 const duration=journey.arrival?44000:fromShore?55400:dock?11400:5600;
 const ms=skip?duration:Math.max(0,journey.elapsed-260);
 $('duration').style.transform='scaleX('+Math.min(ms/duration,1)+')';
 if(journey.arrival)return approachDoor(ms);
 const approach=fromShore?44000:0;
 const u=reduce.matches?1:T.MathUtils.clamp((ms-approach)/(dock?11400:5600),0,1);
 const v=fromShore?u+u*u-u*u*u:u*u*(3.-2.*u);
 const along=reduce.matches?1:fromShore?T.MathUtils.smoothstep(ms,0,approach):0;
 camera.position.copy(journey.path.getPointAt(offset*(fromShore?(reduce.matches?1:Math.min(1,ms/approach)):0)+(1-offset)*v));
 const smooth=(a,b)=>T.MathUtils.smoothstep(v,a,b);
 const yaw=dock
   ?2.826+(fromShore?.315*(1.-T.MathUtils.smoothstep(ms,approach-3900,approach+400)):0)-1.258*smooth(.135,.371)+1.515*smooth(.47,.659)-1.506*smooth(.684,.811)+1.354*smooth(.845,1)
   :3.042-1.471*smooth(.318,.637)+1.36*smooth(.683,1);
 if(dock&&v>.495)doorOpen=true;
 camera.rotation.set(-.09+.062*T.MathUtils.smoothstep(v,.05,.68),yaw,0,'YXZ');
 camera.zoom=T.MathUtils.lerp(journey.initialZoom,1,dock?smooth(.38,.97):smooth(.05,.96));
 camera.fov=dock?journey.fov+(fromShore?17.8*along:0)+24*smooth(.08,.55)-14.5*smooth(.775,1):T.MathUtils.lerp(journey.fov,69,smooth(.13,.88));
 camera.updateProjectionMatrix();
 if(u>=1){
    journey=null;doorOpen=false;active='Living room';select.value=active;camera.zoom=1;
    camera.updateProjectionMatrix();labels();
 }
 queue();
}
// Each key is [seconds, plan x, plan y, eye height, heading, pitch, lens angle].
// Maintain the exact rendered camera at each stop. Short fades change rooms where
// walking straight to the next stop would put the viewer through a counter or wall.
function homeRoute(deckStart='Primary bedroom'){
 const snap=(name,t)=>{
   const [p,q,f]=compact.cams[name],a=new T.Euler().setFromQuaternion(new T.Quaternion().fromArray(q),'YXZ');
   return [t,-p[0]/.3048,-p[2]/.3048,p[1]/.3048,a.y*180/Math.PI,a.x*180/Math.PI,f*180/Math.PI];
 };
 const chapters=[];
 function stop(name,wait,duration,frames=[],cut=false){
   const last=snap(name,duration),keys=[...frames,last];
   for(let i=1;i<keys.length;i++){
     const change=keys[i][4]-keys[i-1][4];
     keys[i][4]-=360*Math.round(change/360);
   }
   chapters.push({name,cut,keys,duration,total:duration+wait});
 }
 // The first stop waits for a visitor. Keep the piling to the left of
 // number 16, then curve around it and cross the short bridge to the mat.
 const dock=[0,-3.36,24.96,4.6,152.35,-9.1,50];
 chapters.push({name:'Front door',dock:true,keys:[dock],duration:0,total:0});
 stop('Living room',1.85,12.84,[[...dock],
   [1.2,-3.48,24.78,4.66,148,-8,52],
   [2.95,-4.46,21.18,4.70,142,-9,62],
   [4.38,-4.13,17.68,4.66,116,-11,70],
   [5.92,-1.073,16.85,4.57,113,-13,73],
   [7.28,1.93,16.89,4.45,149,-11,80],
   [8.1,3.036,16.47,4.48,177,-5,80],
   [9.5,3.22,13.16,4.72,147,-5,76],
   [10.46,4.49,12.32,4.8,95,-4,73],
   [11.5,6.802,12.08,4.8,127,-4,71]]);
 chapters.at(-1).entry=true;
 stop('Family room',3.3,0,[],true);
 stop('Kitchen',4.45,3.65,[snap('Family room',0)]);
 // Keep the breakfast bar on the left. The side doorway is behind the
 // stove, across from the bottom flight of the stairs.
 stop('Kitchen passage',1.45,2.74,[snap('Kitchen',0),
   [1.32,18.96,8.38,4.83,-9,-7,66]]);
 stop('Galley',3.95,8.08,[snap('Kitchen passage',0),
   [1.84,16.94,14.56,4.79,1,-9,66],
   [3.06,16.94,17.72,4.77,19,-9,68],
   [4.35,17.078,19.73,4.78,68,-7,68],
   [5.63,18.573,19.98,4.754,92,-7,68],
   [6.87,19.65,20.392,4.71,123,-9,67]]);
 stop('Boat at the window',4.45,3.25,[[0,25.048,10.945,4.666,82,-4,62],[1.7,25.135,10.339,4.998,90,-9,63]],true);
 stop('Christmas tree',5.66,3.47,[[0,21.026,6.114,4.27,142.9,-8.9,48],[1.276,21.226,5.197,3.96,139.3,-7.7,49]],true);
 // From the same bell-side opening, stay on the ground floor and
 // follow the end of the stair enclosure to the cross hall.
 stop('Downstairs hall',2.7,5.95,[snap('Kitchen passage',0),
   [1.82,16.94,14.66,4.78,0,-7,67],
   [3.54,16.982,19.11,4.77,-7,-8,68],
   [4.81,17.40,21.2,4.77,-33,-9,70]],true);
 stop('Main bath',3.48,3.22,[snap('Downstairs hall',0),
   [1.47,15.76,22.74,4.76,-23,-8,70],
   [2.36,15.54,23.83,4.83,-19,-9,68]]);
 stop('Office',3.45,8.12,[snap('Main bath',0),
   [1.72,15.125,22.747,4.78,-54,-8,68],
   [2.79,13.837,22.687,4.747,-88,-8,68],
   [4.24,10.826,22.647,4.74,-86,-12,65],
   // Come through the doorway, then look along the twin from its foot.
   [5.24,8.96,22.945,4.67,-85,-16,62],
   [6.09,8.207,24.201,4.64,-98,-21,63],
   [7.03,8.787,25.928,4.59,-113,-20,62]]);
 // Look at the shelf from several treads away, then follow the turn.
 stop('Stair landing',1.1,9.15,[
   [0,16.724,15.864,4.774,-83,15,68],
   [1.44,15.22,16.302,4.77,-88,14,68],
   snap('Landing bookcase',2.88),snap('Landing bookcase',4.44),
   [5.33,12.405,16.479,8.111,-80,-16,68],
   [6.20,11.39,16.458,9.21,-51,-14,68],
   [7.24,10.416,17.323,9.25,0,2,68],
   [8.21,10.214,18.852,9.21,57,11,66]],true);
 stop('Upstairs',3.6,6.96,[snap('Stair landing',0),
   [1.04,11.4,19.547,9.27,88,25,68],
   [2.8,13.777,19.596,12.09,87,17,68],
   [3.86,15.22,19.627,13.752,83,4,67],
   [5.41,16.928,20.31,13.793,92,-5,64]]);
 stop('Office bedroom',3.5,3.85,[[0,12.91,22.81,13.836,-90,-7,67],
   [1.72,9.493,22.78,13.82,-92,-7,67],[2.87,7.464,22.912,13.55,-127,-8,65]],true);
 stop('Living room overlook',3.52,3.56,[snap('Office bedroom',0),
   [1.88,6.28,20.421,13.779,-177,-13,60]]);
 stop('iMac desk',3.55,2.88,[[0,6.65,19.317,13.87,-26,-9,64],
   [1.38,5.81,20.365,13.63,-22,-11,62]],true);
 stop('Upper bath',3.5,3.33,[[0,11.83,22.858,13.856,5,-16,67],
   [1.92,11.59,24.594,13.841,33,-15,67]],true);
 stop('Primary bedroom',4,3.29,[[0,11.88,22.75,13.864,84,-9,65],
   [1.58,13.97,22.72,13.866,93,-6,65]],true);
 stop('Terrace',4.6,8.76,[snap(deckStart,0),
   [1.67,17.563,20.789,13.798,125,-8,65],
   [3.22,18.121,17.293,13.712,130,-8,65],
   [4.91,20.865,16.46,13.79,158,-7,64],
   [6.22,21.324,14.361,13.80,171,-9,63],
   [7.36,21.948,12.487,13.875,170,-11,62]]);
 return chapters;
}
function roomFit(name){
 const fit=Math.min(1,Math.max(.57,camera.aspect/1.39));
 // Keep the cruiser, the pool platform and the west condo wing together on phones.
 if(name==='Boat at the window'||name==='Marina')return Math.min(fit,Math.max(.36,camera.aspect*.766));
 // Keep the whole twin in frame on narrow phones, including both posts.
 return name==='Office'?Math.min(fit,Math.max(.4,camera.aspect*1.04)):fit;
}
function sampleChapter(c,t){
 const keys=c.keys;
 if(t>=c.duration)return keys[keys.length-1];
 const i=Math.max(0,keys.findIndex(k=>k[0]>t)-1),a=keys[i],b=keys[i+1];
 const dt=b[0]-a[0],u=T.MathUtils.clamp((t-a[0])/dt,0,1);
 // Monotone cubic interpolation avoids overshooting the turn on the stairs.
 function tangent(i,j){
   if(i<=0||i>=keys.length-1)return 0;
   const [l,m,r]=[keys[i-1],keys[i],keys[i+1]];
   const v=(m[j]-l[j])/(m[0]-l[0]),w=(r[j]-m[j])/(r[0]-m[0]);
   return v*w>0?2*v*w/(v+w):0;
 }
 return a.map((q,j)=>j===0?t:q+(b[j]-q)*u*u*(3-2*u)+dt*u*(1-u)*((1-u)*tangent(i,j)-u*tangent(i+1,j)));
}
// A temporary activity freezes the walk clock. Manual exploration pauses it
// until Resume. Visiting another view keeps the route as a one-click bookmark.
let tour=null,bookmark=null;
const atDock=()=>!!tour?.chapters[tour.index]?.dock;
const inWalk=()=>!!journey||!!(tour&&!atDock());
const onApproach=()=>tour?.chapters[tour.index]?.entry&&tour.time<10.5;
const destination=()=>journey?(journey.arrival?'Front door':'Living room'):tour.chapters[tour.index].name;
// Keep the carving clear of the controls on narrow phones and short screens.
const dockZoom=()=>Math.min(1,Math.max(.58,camera.aspect/.65),innerHeight<480?.85:1);
function enterHome(guided=false){
 if(!atDock()||inspection?.held)return;
 tour.walkOnly=!guided;
 if(guided)bookmark=null;
 // Ease back from the visitor's current view along the shortest arc.
 const [start,next]=tour.chapters[1].keys;
 const look=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
 const yaw=T.MathUtils.radToDeg(look.y);
 start[4]=yaw-360*Math.round((yaw-next[4])/360);
 start[5]=T.MathUtils.radToDeg(look.x);
 start[6]=camera.getEffectiveFOV();
 keys.clear();drag=pressedAt=null;
 canvas.style.cursor='';
 chapter(1,false);
}
function stopTour(remember=true){
 if(!tour&&!journey)return;
 // Keep the original route if a side trip itself includes a short walk.
 if(remember&&!atDock()&&!bookmark){
    bookmark={tour,journey,active,destination:destination()};
 }
 tour=journey=null;
 keys.clear();drag=pressedAt=null;
 canvas.style.cursor='';
 $('veil').style.opacity=0;
 labels();queue();
}
function resumeTour(){
 if(!bookmark||!ready)return;
 const saved=bookmark;
 bookmark=null;
 mode='3d';
 focus(saved.active);
 if(saved.journey){
   journey=saved.journey;
   journey.paused=journey.explored=false;
   guideWalk();labels();enter(0);
 }else{
   tour=saved.tour;
   tour.paused=tour.walkOnly=false;
   chapter(tour.index,false,tour.time);
 }
}
function pauseForExploration(){
 const walk=tour||journey;
 if(!inWalk()||walk.paused||previousView)return;
 walk.paused=true;
 $('veil').style.opacity=0;
 labels();
}
function playPause(){
 if(!inWalk())return;
 const walk=tour||journey;
 if(!walk.paused)return pauseForExploration();
 keys.clear();drag=pressedAt=null;
 walk.paused=false;
 labels();
 // A visitor can walk away from the route while paused. Crossfade back
 // rather than interpolating the camera through a wall.
 if(walk.explored&&!reduce.matches){
   $('veil').animate([{opacity:1},{opacity:0}],{duration:330,easing:'ease-out'});
 }
 walk.explored=false;
 queue();
}
function guideWalk(){
 const trip=journey||tour;
 const single=!!journey||trip.shortcut||trip.walkOnly;
 $('walkName').textContent=single?'Walking to':trip.hallOnly?'Hall walk':'Home tour';
 $('stopCount').textContent=single?'':(trip.index+1)+' / '+trip.chapters.length;
 $('stopName').textContent=viewLabel(destination());
 $('backStop').hidden=single;
 $('backStop').disabled=trip.index===0;
 $('nextStop').textContent=single?'Skip walk':trip.index===trip.chapters.length-1?'Finish':'Next';
 const list=$('stops');
 list.hidden=single;
 if(!single){
   list.replaceChildren(...trip.chapters.map((c,i)=>new Option((i+1)+' · '+viewLabel(c.name),i)));
   list.value=trip.index;
 }
 $('duration').style.transform='scaleX(0)';
}
function skipWalk(dir){
 if(journey){
   if(dir<0)return;
   enter(0,true);
 }else if(tour?.shortcut){
   if(dir>0){
     const end=tour.chapters.at(-1).name;
     stopTour(false);focus(end);
   }
 }else if(tour?.walkOnly&&dir>0){
   chapter(1,true);
 }else if(tour)chapter(tour.index+dir,true);
}
// Reuse the home tour's validated approaches from the matching camera.
function walkToRoom(){
 if(!ready)return;
 stopTour();
 const kitchen=kitchenViews.includes(active);
 const target=kitchen?'Galley':'Terrace';
 if(reduce.matches)return focus(target);
 const route=homeRoute(kitchen?'Primary bedroom':active);
 const chapters=kitchen?route.filter(c=>c.name==='Galley'||(active==='Kitchen'&&c.name==='Kitchen passage')):[route.at(-1)];
 keys.clear();drag=null;journey=null;portrait=false;study=false;
 tour={index:0,chapters:chapters.map(c=>({...c,total:c.duration})),time:0,paused:false,shortcut:true};
 chapter(0,false);
}
function beginTour(hallOnly=false,walkOnly=false){
 if(!ready)return;
 mode='3d';focus(hallOnly?'Kitchen passage':'Front door');
 const route=homeRoute();
 const chapters=hallOnly?route.filter(c=>['Downstairs hall','Main bath','Office'].includes(c.name)):route;
 if(!walkOnly&&!hallOnly)bookmark=null;
 tour={index:0,chapters,time:0,paused:false,walkOnly,hallOnly};
 chapter(0,false);
}
function chapter(i,skip,elapsed){
 if(i>=tour.chapters.length){stopTour(false);return}
 tour.index=Math.max(i,0);
 const c=tour.chapters[tour.index];
 active=c.name;select.value=active;
 keys.clear();drag=pressedAt=null;
 if(c.dock){
    tour.paused=false;
    hingeAngle.value=0;doorOpen=false;
 }
 night=c.name==='Christmas tree'||nightOverride===true;lighting();
 tour.time=elapsed??((skip||reduce.matches)?c.duration:0);
 tour.explored=false;
 if(!c.dock)guideWalk();
 labels();
 tourFrame(0);
}
function tourFrame(dt){
 const c=tour.chapters[tour.index];
 if(c.dock&&dt>0)return;
 const outside=onApproach();
 tour.time+=dt;
 if(outside&&!onApproach())labels();
 const arrived=tour.walkOnly&&c.entry&&tour.time>=c.duration;
 if(arrived)tour.time=c.duration;
 if(!c.dock&&tour.time>=c.total){
    if(tour.shortcut&&tour.index===tour.chapters.length-1){stopTour(false);focus(c.name);return}
    return chapter(tour.index+1,false);
 }
 const [,x,y,h,yaw,pitch,fov]=sampleChapter(c,tour.time);
 const stair=stairHeight(x,y);
 level=stair!==null&&Math.abs(h-4.7-stair)<.8?stair:h>11?9.1:0;
 camera.position.copy(positionAt(x,y,h));
 camera.rotation.set(pitch*Math.PI/180,yaw*Math.PI/180,0,'YXZ');
 const roomZoom=roomFit(c.name);
 camera.zoom=c.dock?dockZoom():c.entry?T.MathUtils.lerp(1,roomZoom,T.MathUtils.smoothstep(tour.time,0,3)):
   c.name==='Christmas tree'?Math.min(.95,Math.max(.586,camera.aspect*1.04)):roomZoom;
 camera.fov=fov;camera.updateProjectionMatrix();
 const fadeIn=c.cut?1-T.MathUtils.smoothstep(tour.time,0,.43):0;
 const fadeOut=tour.chapters[tour.index+1]?.cut?T.MathUtils.smoothstep(tour.time,c.total-.37,c.total):0;
 $('veil').style.opacity=reduce.matches||tour.paused?0:Math.max(fadeIn,fadeOut);
 const progress=tour.walkOnly&&!c.dock?tour.time/c.duration:(tour.index+(c.dock?0:tour.time/c.total))/tour.chapters.length;
 $('duration').style.transform='scaleX('+progress+')';
 // Walk inside stops at the sofa. Offer the rest of this route from here.
 if(arrived)stopTour();
 queue();
}
function routeFromURL(){
 if(location.hash==='#new-years-eve'&&ready){
    openCelebration();focus('Downtown at night');return;
 }
 if(location.hash==='#hall-walk'&&ready)beginTour(true);
 else if((!location.hash||location.hash==='#home-tour')&&ready)beginTour(false,true);
 else focus(initialView());
}

function moveLeaf(dt){
 const x=-camera.position.x/.3048,y=-camera.position.z/.3048;
 const passage=!orbit&&camera.position.y<2.52&&x>1.45&&x<4.89&&y>11.35&&y<17.48;
 if(isEntrance()){
    const disable=!!journey||passage;
    if($('door').disabled!==disable)$('door').disabled=disable;
    if(!journey){
       const title=passage?'Door open':doorOpen?'Close door':'Open door';
       if($('door').textContent!==title)$('door').textContent=title;
    }
 }
 const target=doorOpen||passage||onApproach()?1.58825:0;
 if(Math.abs(target-hingeAngle.value)<.00001)return;
 const step=dt*2.77;
 hingeAngle.value=reduce.matches?target:hingeAngle.value+T.MathUtils.clamp(target-hingeAngle.value,-step,step);
 queue();
}
function doorHit(e){
 const ray=new T.Raycaster();
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
 const origin=positionAt(1.869,14.441,0);
 ray.ray.origin.sub(origin).applyAxisAngle(camera.up,-hingeAngle.value).add(origin);
 ray.ray.direction.applyAxisAngle(camera.up,-hingeAngle.value);
 const point=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),4.4313348),new T.Vector3());
 return point&&point.x> -1.396&&point.x< -.573&&point.y>.018&&point.y<2.13;
}
function tableAt(e){
 return ready&&!orbit&&mode==='3d'&&!atDock()&&!previousView?tableHit(e,letter.sheet):null;
}
function bellAt(e){
 return ready&&!orbit&&mode==='3d'&&!atDock()&&!previousView&&bell.hit(e);
}
function ringBell(){
 if(mode==='3d'&&!reduce.matches)bell.swing();
 chime().catch(()=>{
    $('hint').textContent='Sound unavailable. Check your browser’s audio settings.';
 });
}
function photoBellAt(e){
 return !study&&[bellName,'Homework note',...kitchenViews].includes(active)&&savedBellHit(e,$('photo'),compact.cams[active]);
}
function pianoAt(e){
 return ready&&!orbit&&mode==='3d'&&!atDock()&&!previousView&&instrument.hit(e);
}
function landmarkAt(e){
 return ready&&mode==='3d'&&layer==='full'&&!atDock()&&!traffic.following&&landmarkHit(e,camera,renderer,front);
}
function boatAt(e){
 return active===lakeName&&ready&&mode==='3d'&&layer==='full'&&!env.isNight.value&&!traffic.following?
   traffic.boatAt(e,camera):-1;
}
function toggleLandmark(name){
 if(!previousView&&active===homeName&&(!name||name===homeName))return focus('Westlake marinas');
 // Keep the viewer at the same window or deck, including at night.
 keys.clear();canvas.style.cursor='';
 if(previousView){
   const {name,rotation,fov,zoom}=previousView;
   active=name;orbit=orbits.includes(active);
   camera.quaternion.copy(rotation);camera.fov=fov;camera.zoom=zoom;
   camera.updateProjectionMatrix();
   previousView=zoomFrame=null;
 }else{
   previousView={name:active,rotation:camera.quaternion.clone(),fov:camera.fov,zoom:camera.zoom};
   // From the distant skyline, allow several seconds of visible travel
   // before the car disappears. In the close view only cue a hidden car.
   if(name==='Space Needle'){
      const h=env.elevatorHeight.value;
      const wide=camera.getEffectiveFOV()>15;
      if(h<38||h>151||(wide&&(h<76||h>114)))elevatorStart=performance.now();
   }
   active=name;orbit=false;
   zoomFrame=landmarkLens(camera,name);
   if(reduce.matches)finishZoom();
 }
 select.value=active;orbitCtrl.enabled=orbit;
 labels();queue();
}
function finishZoom(){
 if(zoomFrame){zoomFrame(Infinity);zoomFrame=null;queue();}
}
function openCelebration(){
 // Stop automatic camera travel in place. The walk can resume independently.
 holdView();
 pauseForExploration();
 if(traffic.following){traffic.release();manualLens=true;}
 celebration.open();
}
function celebrationChanged(){
 for(const list of [select,$('jump')]){
    for(const option of list.options)if(boatView(option.value))option.disabled=celebration.active;
 }
 lighting();labels();
}
function watchFrom(place){
 if(place==='here'){
    holdView();pauseForExploration();markExplored();
    finishZoom();
 }else{
    mode='3d';focus(place);
    if(showPreset)return;
    // One step along the office windows clears the central mullion.
    if(place==='Office bedroom')camera.position.z+=.185;
    if(place==='Picture window')camera.position.z+=.09;
 }
 // Rotate a normal walking camera. A wall still blocks the line of sight.
 camera.lookAt(needleSite(154));
 queue();
}
const trafficHints={
 patrol2:'Seattle Police · Patrol 2',
 patrol9:'Seattle Police · Patrol 9',
 tinuviel:'Tinuviel · Hunter 41 AC',
 trawler:'Fairview · Motor trawler',
 sloop:'Sloop · USA 1642',
 ketch:'Ketch · Tanbark sails',
 castOff:'Leaving Kenmore Air · Lake Union',
 tieUp:'Arriving at Kenmore Air · Lake Union',
 keying:'Pilot radio · 122.9 MHz',
 lights:'Buoys A–E · Flashing yellow for 60 seconds',
 tracking:'Kenmore Air · Press Esc for the wide view'
};
function watchFlight(takeoff){
 if(night)nightOverride=false;
 focus(lakeName);
 traffic.cue(takeoff);
 camera.zoom=1;
 labels();queue();
}
function hook(){
 $('lakeTraffic').onclick=()=>focus(lakeName);
 $('sailTinuviel').onclick=()=>focus(hunterName);
 $('watchPatrol').onclick=()=>focus(patrolName);
 $('switchPatrol').onclick=()=>{traffic.patrol(camera,traffic.unit===2?9:2);labels();queue()};
 $('hullDetail').onclick=()=>traffic.changeLens();
 $('returnPass').onclick=()=>traffic.returnPass(camera);
 $('landing').onclick=()=>watchFlight(false);
 $('takeoff').onclick=()=>watchFlight(true);
 $('wideLake').onclick=()=>focus(lakeName);
 $('newYear').onclick=openCelebration;
 $('yearLens').onclick=()=>watchFrom(active==='Downtown at night'?'Space Needle':'Downtown at night');
 $('yearViews').onchange=e=>{
    const place=e.target.value;
    e.target.value='';e.target.blur();
    watchFrom(place);
 };
 $('zoomOut').onclick=()=>toggleLandmark();
 $('findHome').onclick=()=>toggleLandmark(homeName);
 bindNavigation(viewLabel,focus,holdView);
 $('dockTour').onclick=()=>enterHome(true);
 $('resumeTour').onclick=resumeTour;
 $('continueWalk').onclick=()=>{
    if(!inWalk())resumeTour();
    else if((tour||journey).paused)playPause();
 };
 $('stops').onchange=()=>{
    const list=$('stops');
    const index=Number(list.value);
    list.blur();
    chapter(index,true);
 };
 $('tree').onclick=()=>focus('Christmas tree');
 $('tour').onclick=()=>{if(!atDock())beginTour();enterHome(true)};
 $('homePin').onclick=()=>beginTour(false,true);
 $('pierWalk').onclick=walkPier;
 $('hall').onclick=()=>beginTour(true);
 $('upstairs').onclick=()=>focus('Upstairs');
 $('kitchen').onclick=()=>focus('Kitchen');
 $('pause').onclick=playPause;
 $('backStop').onclick=()=>skipWalk(-1);
 $('nextStop').onclick=()=>skipWalk(1);
 $('exitTour').onclick=()=>stopTour();
 $('ringBell').onclick=ringBell;
 $('photo').onpointermove=e=>{$('photo').style.cursor=photoBellAt(e)?'pointer':'';};
 $('photo').onclick=e=>{
   if(photoBellAt(e))return ringBell();
   if(!document.body.classList.contains('wide'))return;
   const large=document.body.classList.toggle('enlarged');
   $('photoWrap').scrollLeft=large?$('photo').width*(active==='Kitchen passage'?.64:active==='Kitchen'?.515:.191)-innerWidth/2:0;
   $('hint').textContent=large?'Scroll sideways · Tap to fit':'Tap the panorama to enlarge';
 };
 $('next').onclick=()=>step(1);$('prior').onclick=()=>step(-1);
 $('exterior').onclick=()=>focus('Moorage');
 $('front').onclick=()=>beginTour(false,true);
 $('door').onclick=doorToggle;
 $('walk').onclick=()=>{
    if(isMoorage())beginTour(false,true);
    if(atDock())return enterHome();
    if(bedroomViews.includes(active)||kitchenViews.includes(active))return walkToRoom();
    if(isEntrance()||active==='Buddha'||['Fairview dock','Dock approach'].includes(active)||(orbit&&layer==='full'))return stepInside();
    focus(layer==='upper'?'Primary bedroom':'Lake windows');
 };
 window.addEventListener('hashchange',()=>{if(mode==='gallery'&&!failed)$('mode').click();routeFromURL();});
 $('reset').onclick=()=>layer!=='full'?floor(layer):focus(active);
 $('mode').onclick=()=>{
    if(traffic?.following&&!boatView(active))focus(lakeName);
    if(previousView)toggleLandmark();
    stopTour();portrait=false;mode=mode==='3d'?'gallery':'3d';study=false;
    if(boatView(active)&&ready)return focus(active);
    if(orbitCtrl)orbitCtrl.enabled=orbit&&mode==='3d';
    journey=null;keys.clear();labels();queue();
 };
 $('family').onclick=()=>focus('Family room');
 $('portrait').onclick=()=>{
   if(mode==='3d')$('mode').click();
   study=false;portrait=!portrait;labels();
 };
 $('study').onclick=()=>{
   portrait=false;
   if(mode==='3d')$('mode').click();
   study=!study;labels();
 };
 $('time').onclick=()=>{
    if(traffic.following)focus(lakeName);
    night=!night;nightOverride=night;lighting();
    if(active===lakeName)labels();
 };
 document.querySelectorAll('[data-floor]').forEach(b=>b.onclick=()=>floor(b.dataset.floor));
 document.querySelectorAll('[data-move]').forEach(b=>{
    b.onpointerdown=e=>{pauseForExploration();b.setPointerCapture(e.pointerId);keys.add(b.dataset.move);};
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.move);
 });
 canvas.ondblclick=jumpToPlan;
 // Open on the completed click. On touchscreens the compatibility click
 // after pointerup would otherwise land on a stamp in the new dialog.
 let pendingPick=null;
 canvas.onclick=()=>{
   if(typeof pendingPick==='number')collection.open(pendingPick);
   else if(pendingPick)letter.open(pendingPick);
   pendingPick=null;
 };
 canvas.onpointerdown=e=>{
   pendingPick=null;
   if(!e.isPrimary||e.button!==0){pressedAt=null;return;}
   finishZoom();
   pressedAt=[e.clientX,e.clientY];
   if(orbit)return;
   drag=pressedAt;canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
    if(!e.isPrimary)return;
    if(!drag&&!pressedAt){
       canvas.style.cursor=bellAt(e)||tableAt(e)!=null||pianoAt(e)||inspection?.hit(e)||(atDock()&&doorHit(e))?'pointer':
          !e.buttons&&boatAt(e)>=0?'zoom-in':
          !e.buttons&&landmarkAt(e)?(previousView||active===homeName?'zoom-out':'zoom-in'):'';
       return;
    }
    if(pressedAt){
       const threshold=e.pointerType==='touch'?10:5;
       if(Math.hypot(pressedAt[0]-e.clientX,pressedAt[1]-e.clientY)<threshold)return;
       // A pan that loops back to the starting point is still a pan.
       pressedAt=null;canvas.style.cursor='';
    }
    if(!drag||orbit)return;
    pauseForExploration();
    lookBy((drag[0]-e.clientX)*.0035,(drag[1]-e.clientY)*.0035);
    drag=[e.clientX,e.clientY];
 };
 canvas.onpointerup=e=>{
   if(!e.isPrimary)return;
   if(pressedAt&&Math.hypot(pressedAt[0]-e.clientX,pressedAt[1]-e.clientY)<(e.pointerType==='touch'?10:5)){
      const boat=boatAt(e),landmark=boat<0&&landmarkAt(e);
      const pick=tableAt(e);
      if(bellAt(e))ringBell();
      else if(pick!=null)pendingPick=pick;
      else if(inspection?.hit(e,true))inspection.open();
      else if(pianoAt(e))instrument.open();
      else if(atDock()){if(doorHit(e))enterHome();}
      else if(boat>=0){
        traffic.watchBoat(boat,camera);canvas.style.cursor='';labels();queue();
      }
      else if(landmark)toggleLandmark(landmark);
      else if((isEntrance()||active==='Dock approach'||active==='Entry hall'||active==='Buddha')&&doorHit(e))doorToggle();
   }
   drag=pressedAt=null;
 };
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.isPrimary)pressedAt=drag=null;};
 canvas.addEventListener('wheel',e=>{
    if(orbit)return;
    pauseForExploration();
    markExplored();
    finishZoom();
    camera.zoom=T.MathUtils.clamp(camera.zoom*Math.exp(-e.deltaY*.001),atDock()?.52:.72,3);
    camera.updateProjectionMatrix();queue();
 },{passive:true});
 window.addEventListener('resize',resize);
 window.addEventListener('blur',()=>{keys.clear();shiftHeld=false;drag=pressedAt=null;});
 window.addEventListener('keydown',e=>{
    if($('tools').open)return;
    shiftHeld=e.shiftKey;
    if(letter?.active||collection?.active||instrument?.active||e.defaultPrevented||inspection?.held||e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape'&&(traffic?.following||manualLens)&&!previousView)return focus(lakeName);
    if(e.key==='Escape'&&(previousView||active===homeName)&&mode==='3d')return toggleLandmark();
    if(e.key==='Escape'&&celebration?.active)return celebration.close();
    if(tour||journey){
      if(e.key==='Escape'){stopTour();return}
      if(atDock()){
         if(e.key==='PageDown'||(['Enter',' '].includes(e.key)&&e.target.tagName!=='BUTTON')){
            e.preventDefault();if(!e.repeat)enterHome();return;
         }
         if(e.key==='PageUp'){e.preventDefault();chapter(0,false);return}
         const k=keyMap[e.key.toLowerCase()];
         if(k&&(e.shiftKey||e.key.startsWith('Arrow'))){
            e.preventDefault();keys.add(k);return;
         }
      }
      if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();playPause();return}
      if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();skipWalk(e.key==='PageDown'?1:-1);return}
      if(keyMap[e.key.toLowerCase()]){if(atDock())stopTour();else pauseForExploration();}
    }
    if(e.key==='Escape'){
       if(isMoorage())return beginTour(false,true);
       if(mode==='gallery'&&!failed)$('mode').click();
       return;
    }
    if(e.key==='PageDown'||e.key==='PageUp')step(e.key==='PageDown'?1:-1);
    const k=keyMap[e.key.toLowerCase()];
    if(!orbit&&mode==='3d'&&k){
       e.preventDefault();keys.add(k);
    }
 });
 window.addEventListener('keyup',e=>{
    shiftHeld=e.shiftKey;
    keys.delete(keyMap[e.key.toLowerCase()]);
 });
}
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
const canStand=(x,z,up)=>{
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
const stairHeight=(x,z)=>{
 if(x<9.18||x>15.88||z<15.21||z>20.83)return null;
 // Keep the visitor in front of the pine case on the first half of the turn.
 if(x<9.82&&z<18.29)return null;
 if(x>11.16&&Math.abs(z-18.04)<.29)return null;
 return 4.55+(z<18?-4.55:4.55)*T.MathUtils.clamp((x-11.4)/3.82,0,1);
};
let level=0;
let shiftHeld=false;
function markExplored(){
 if(traffic.following){traffic.release();manualLens=true;labels()}
 if(inWalk()&&!previousView)(tour||journey).explored=true;
}
function lookBy(yaw,pitch){
 markExplored();
 if(isLandmark()){
    const gain=.174*(camera.fov/8.5)/camera.zoom;
    yaw*=gain;pitch*=gain;
 }
 const r=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
 r.y+=yaw;
 r.x=T.MathUtils.clamp(r.x+pitch,-1.47,1.47);
 camera.quaternion.setFromEuler(r);
 queue();
}
function walk(dt,panOnly=false){
 const x=Number(keys.has('right'))-Number(keys.has('left'));
 const y=Number(keys.has('up'))-Number(keys.has('down'));
 if(!x&&!y)return;
 // Read Shift every frame so a held direction switches without a new keypress.
 if(shiftHeld||panOnly){
   const angle=1.25*dt/(Math.hypot(x,y)*(isLandmark()?1:Math.max(1,camera.zoom)));
   return lookBy(-x*angle,y*angle);
 }
 markExplored();
 if(camera.near>.025){camera.near=.025;camera.updateProjectionMatrix();}
 const forward=camera.getWorldDirection(new T.Vector3());forward.y=0;forward.normalize();
 const side=new T.Vector3().crossVectors(forward,camera.up);
 const dir=forward.multiplyScalar(y);
 dir.addScaledVector(side,x).normalize().multiplyScalar(dt*1.24);
 const p=camera.position;
 const tryStep=(dx,dz)=>{
   const x=-(p.x+dx)/.3048,z=-(p.z+dz)/.3048;
   const stair=stairHeight(x,z);
   let target=level>4.55?9.1:0;
   if(stair!==null&&Math.abs(level-stair)<.62)target=stair;
   else if(Math.abs(level-target)>.65||!canStand(x,z,target>0))return;
   level=target;p.x+=dx;p.z+=dz;
 };
 tryStep(dir.x,0);tryStep(0,dir.z);
 const bank=p.x>.72&&p.x<2.39?T.MathUtils.clamp((-p.z/.3048-254)*.14,0,2.8):0;
 p.y=T.MathUtils.lerp(p.y,(4.78+level+bank)*.3048,Math.min(1,dt*13));
 queue();
}
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
let prev=performance.now(),lastWater=0;
function tick(t){
 if(failed)return;
 const elapsed=Math.max(0,(t-prev)*.001);prev=t;
 const dt=Math.min((tour||journey) ? .19 : .072,elapsed);
 const showing=celebration?.active;
 if(showing&&!document.hidden)celebration.advance(t,camera);
 if(inspection?.held||letter?.active){
    if(!document.hidden)(letter?.active?letter:inspection).paint(dt);
    requestAnimationFrame(tick);return;
 }
 if(mode==='3d'){
    if(!document.hidden&&(!reduce.matches||traffic.following)){
       const shot=traffic.advance(Math.min(.5,elapsed),camera,reduce.matches);
       if(shot&&shot!=='done'){
          if(traffic.cut&&!reduce.matches)$('veil').animate([{opacity:1},{opacity:0}],{duration:450});
          const hint=trafficHints[shot];
          if(shot==='tinuviel'){
             const title=traffic.close?'Full sail':'Hull detail';
             if($('hullDetail').textContent!==title)$('hullDetail').textContent=title;
          }
          if($('hint').textContent!==hint)$('hint').textContent=hint;
          queue();
       }
       if(shot==='done')focus(lakeName);
    }
    if(zoomFrame){
       if(!zoomFrame(t))zoomFrame=null;
       queue();
    }else if(!document.hidden&&!$('tools').open&&!collection?.active&&!instrument?.active&&!pressedAt&&
              !$('pickup').matches(':active')&&!$('stops').matches(':is(:open)')){
       const walkState=tour||journey;
       if(atDock()||previousView||!walkState||walkState.paused){
          if(keys.size&&!orbit)walk(Math.min(.072,dt),atDock()||!!previousView);
       }else if(tour)tourFrame(dt);
       else enter(dt);
    }
    moveLeaf(dt);
    if(bell.update(t))queue();
 }
 // Start partway up, in clear view from the lake. Use the same position
 // for full redraws, the idle lake pass, and day/night lighting changes.
 env.elevatorHeight.value=elevatorHeight(23+(reduce.matches?0:Math.max(0,t-elevatorStart)*.001));
 const lakeInterval=showing||active==='Space Needle'||active===lakeName||active===terminalName?32:t-lastInput>65000?185:49;
 if(needFrame&&mode==='3d'&&!document.hidden){
   env.timer.value=reduce.matches?0:t*.001;
   needFrame=false;
   draw();lastWater=t;
 }else if(!collection?.active&&!instrument?.active&&mode==='3d'&&layer==='full'&&!document.hidden&&(!reduce.matches||showing)&&t-lastWater>=lakeInterval){
   env.timer.value=reduce.matches?0:t*.001;renderLake();lastWater=t;
 }
 requestAnimationFrame(tick);
}
function fallback(e){
 if(failed)return;
 celebration?.close();
 letter?.close();collection?.close();instrument?.close();inspection?.restore();$('pickup').hidden=true;failed=true;ready=false;console.error(e);
 if(!ready)active=initialView();
 mode='gallery';$('loading').hidden=true;$('navigation').hidden=false;
 $('error').hidden=false;focus(active);
}
function holdView(){
 drag=pressedAt=null;keys.clear();shiftHeld=false;canvas.style.cursor='';
}
async function init(){
 hook();
 // The albums also work in the saved views on devices without WebGL.
 collection=albums({reduce,stop:holdView});
 $('browseStamps').onclick=()=>collection.open();
 renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false});
 renderer.debug.onShaderError=(gl,p,v,f)=>{throw new Error('GL shader: '+gl.getShaderInfoLog(v)+' '+gl.getShaderInfoLog(f))};
 canvas.addEventListener('webglcontextlost',()=>fallback(Error('WebGL context lost')));
 status.textContent='Loading wood, glass and water…';
 const tasks=Object.entries({...images,lights:compact.lights,needle:window.needleDetail||'assets/textures/needle.png',
    magnetFaces:window.magnetFaces||'assets/textures/magnets.jpg',
    park:window.parkDetail||'assets/textures/gas-works.jpg',
    kenmore:window.kenmoreDetail||'assets/textures/kenmore.jpg',
    west:window.westDetail||'assets/textures/westlake.jpg',
    aurora:window.auroraDetail||'assets/textures/aurora.jpg'}).map(([i,url])=>loadTexture(i,url));
 if(typeof CAPTURE==='undefined')tasks.push(loadTexture('rooms',window.roomAtlas||'assets/rooms.jpg?v=daylight'));
 const [data,swell,transfer,daylight]=await Promise.all([decode(),resource(window.swell),resource(window.transferMap||'assets/transfer.bin',true),
    resource(window.daylightMap||'assets/daylight.bin',true),...tasks,loadTexture('panorama',studies.Kitchen)]);
 compact.mats.forEach((mat,i)=>{if(mat.name.startsWith('zz ')&&mat.extras?.art_gain)textures[i]=textures.panorama});
 status.textContent='Applying light and reflections…';
 build(data,swell,transfer,daylight);
 bell=shipsBell(camera,meshes);
 tableHit=bindAlbums({scene,meshes,camera,night:env.isNight});
 instrument=piano({camera,meshes,queue,resize,sit:holdView});
 const shadow=sunMap(renderer,scene,meshes,env.sun.value);
 env.sunDepth.value=shadow.depth;env.sunVP.value=shadow.matrix;
 const harborShadow=sunMap(renderer,scene,meshes,env.sun.value,true);
 env.harborDepth.value=harborShadow.depth;env.harborVP.value=harborShadow.matrix;
 const freeze=target=>{
   draw();renderer.setRenderTarget(target);
   renderer.render(water,camera);renderer.setRenderTarget(null);
 };
 letter=note({camera,renderer,meshes,stop:holdView,freeze,queue,reduce,night:env.isNight});
 inspection=await welcome({scene,meshes,camera,renderer,night:env.isNight,reduce,data:compact.carving,canvas,
    repaint:queue,
    stopMoving:holdView,
    freeze
 });
 orbitCtrl=new OrbitControls(camera,canvas);orbitCtrl.enablePan=false;orbitCtrl.maxPolarAngle=Math.PI*.505;
 orbitCtrl.minDistance=6.4;orbitCtrl.maxDistance=38;
 orbitCtrl.addEventListener('change',queue);
 celebration=newYear({renderer,env,reduce,changed:celebrationChanged});
 ready=true;routeFromURL();
 draw();needFrame=false;
 $('navigation').hidden=false;$('loading').hidden=true;
 requestAnimationFrame(tick);
}
init().catch(fallback);
