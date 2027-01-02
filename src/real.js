import {canStand,stairHeight,stepHeight,planStride,walkingPlace} from './walk.mjs';
import {AssetError,loadAsset,prepareLocalFiles,resource} from './resources.js';
import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {note} from './note.js';
import {bellView,shipsBell,chime,savedBellHit} from './bell.js';
import {fridgeMagnets,fridgeView} from './magnets.js';
import {savedPostItHit,readSavedPostIt,readSavedNote} from './fridge-note.js';
import {savedPillowHit} from './pillow.js';
import {fairyPaper,fairyMessage} from './fairy-letter.js';
import {homeworkMessage,homeworkView,labelHomework} from './homework.js';
import {newYear,showPosition,showFraming} from './new-year.js';
import midnight from './midnight.glsl';
import {albums} from './albums.js';
import {bindAlbums,albumsView} from './album-covers.js';
import {stationery,keepStationery} from './stationery.js';
import {watercolor} from './watercolor.js';
import {christmasHat,hatScale} from './christmas-hat.js';
import {piano} from './piano.js';
import {iMac} from './imac.js';
import {dockSound} from './dock-sound.js';
import {sailing} from './sailing.js';
import {grinchView} from './grinch.js';
import {treeEyes} from './tree-eyes.mjs';
import {treeWind} from './tree-wind.mjs';
import {dishView} from './hawaii.js';
import {belizeView} from './belize.js';
import {schoolProjectView} from './school-project.js';
import {spots,bindNavigation,arrangeActions,unlockPass} from './navigation.js';
import {welcome} from './welcome.js';
import {lakePass} from './lake-pass.js';
import {dockTethers,floatMotion} from './float-motion.mjs';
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
import {fitHome,originalCutoff,removeCoincidentFaces} from './home-fit.mjs';
import {showerWalls,houseDetails,fenderBodies,fenderLines} from './house-details.js';
import {galley} from './galley.js';
import {shingles} from './shingles.js';
import {removeBlockBoats} from './eastlake-berths.mjs';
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
const savedExteriors=new Set(['North elevation','West elevation','Dock approach','Fairview dock','Dock connections','Front door','Waterline','Lakefront','Deck to downtown','Tender','Bird’s-eye','Moorage']);
const savedRooms=new Set(['Office bedroom','Living room overlook','Kitchen','Galley','Stair landing','Dining room','Picture window','Boat at the window','Main bath','Upper bath','Shower']);
const compact=window.compact;
// Stand clear of the daybed and look through the round opening toward the
// seating downstairs. Keep the original side-window spot for the fireworks.
const officeWindow=compact.cams['Office bedroom'][0];
function interiorView(eye,aim,degrees){
 const rotation=new T.Matrix4().lookAt(new T.Vector3(...eye),new T.Vector3(...aim),new T.Vector3(0,1,0));
 return [eye,new T.Quaternion().setFromRotationMatrix(rotation).toArray(),T.MathUtils.degToRad(degrees)];
}
compact.cams['Office bedroom']=interiorView([-1.85,4.723,-5.793],[-1.483,3.707,-4.747],83);
compact.cams['Living room overlook']=interiorView([-1.939,4.815,-5.526],[-2.6,.982,-1.665],39);
compact.cams['Stair landing']=interiorView([-3.057,2.768,-5.506],[-4.17,2.993,-6.352],70);
// A closer look from the same spot as Marina. Keep the overhead orbit.
const harborEye=new T.Vector3().fromArray(compact.cams.Marina[0]);
const harborAim=new T.Vector3(-70.2,7.72,-38.95);
const harborRotation=new T.Matrix4().lookAt(harborEye,harborAim,new T.Vector3(0,1,0));
compact.cams['Union Harbor close-up']=[harborEye.toArray(),new T.Quaternion().setFromRotationMatrix(harborRotation).toArray(),.446];
frames['Union Harbor close-up']='assets/views/union-harbor-close-up.jpg';
compact.cams['Refrigerator magnets']=fridgeView();
frames['Refrigerator magnets']='assets/views/refrigerator-magnets.jpg';
const bellName='Ship’s bell';
compact.cams[bellName]=bellView();
frames[bellName]='assets/views/ships-bell.jpg';
compact.cams['Homework note']=homeworkView();
frames['Homework note']='assets/views/homework-note.jpg';
compact.cams['Candy dish']=dishView();
frames['Candy dish']='assets/views/candy-dish.jpg';
compact.cams['Belize keepsake']=belizeView();
frames['Belize keepsake']='assets/views/belize-keepsake.jpg';
compact.cams['School project']=schoolProjectView();
frames['School project']='assets/views/school-project.jpg';
compact.cams.Grinch=grinchView();
frames.Grinch='assets/views/grinch.jpg';
compact.cams['Stamp albums']=albumsView();
frames['Stamp albums']='assets/views/stamp-albums.jpg';
// A longer lens from the same spot on the deck, looking southwest.
// Keep the normal wide framing of Deck to downtown and the guided walk.
compact.cams['Space Needle']=[
 compact.cams['Deck to downtown'][0],
 new T.Quaternion().setFromEuler(new T.Euler(.046,-2.15,0,'YXZ')).toArray(),
 T.MathUtils.degToRad(8.5)
];
frames['Space Needle']='assets/views/space-needle.jpg';
const lakeName='Lake traffic',terminalName='Kenmore Air',hunterName='Tinuviel',patrolName='Harbor Patrol';
const boatView=name=>name===hunterName||name===patrolName;
compact.cams[patrolName]=trafficView(compact.cams.Terrace[0]);
frames[patrolName]='assets/views/harbor-patrol.jpg';
compact.cams[hunterName]=trafficView(compact.cams.Terrace[0]);
frames[hunterName]='assets/views/tinuviel.jpg';
compact.cams[terminalName]=kenmoreView(compact.cams.Terrace[0]);
frames[terminalName]='assets/views/kenmore-air.jpg';
compact.cams[lakeName]=trafficView(compact.cams.Terrace[0]);
frames[lakeName]='assets/views/lake-traffic.jpg';
compact.cams['Gas Works Park']=parkView(compact.cams.Terrace[0]);
frames['Gas Works Park']='assets/views/gas-works-park.jpg';
compact.cams['Aurora Bridge']=bridgeView(compact.cams.Terrace[0]);
frames['Aurora Bridge']='assets/views/aurora-bridge.jpg';
for(const [name,view] of Object.entries(westViews)){
 compact.cams[name]=view(compact.cams.Terrace[0]);
 frames[name]='assets/views/'+name.toLowerCase().replaceAll(' ','-')+'.jpg';
}
const isLandmark=()=>boatView(active)||active===terminalName||active===lakeName||active==='Space Needle'||active==='Gas Works Park'||active==='Aurora Bridge'||active in westViews;
studies['Kitchen passage']=studies.Kitchen;
studies['Boat at the window']=studies.Kitchen;
studies['Deck tree']=studies['Christmas tree'];
studies.Upstairs=studies['Bedroom windows'];
studies['Picture window']=studies.Kitchen;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(50,1,.025,800),mirror=new T.PerspectiveCamera();
const floats=floatMotion(),{roomView,lakeView}=floats;
const orbits=['Union Harbor','Tender','Tender bow','Moorage','Waterline','Lakefront','West elevation','North elevation','Bird’s-eye','Lake Union at night'];
const mid=new T.Vector3(-4.2,2.11,-4.1),lakeY=-.5212;
let traffic,bathRT,front,rt,renderer,orbitCtrl,ready=false,mode='3d',active='Family room',layer='full',orbit=true,night=false,study=false,sky,water,drag,needFrame=true,dragging=false,failed=false,lastInput=0,staticTime=0,nightOverride=null;
let bell,collection,tableHit,letter,instrument,computer,updateSound,celebration,outing,portrait=false,inspection=null,moorageTall=false,contactPass;
let doorOpen=false,journey=null,pressedAt=null;
let previousView=null,zoomFrame=null,manualLens=false;
let showPreset=false;
const hingeAngle={value:0};
const pierWindows=dockGlass();
let elevatorStart=performance.now();
const isEntrance=()=>active==='Front door';

const kitchenViews=['Kitchen','Kitchen passage'];
const fridgeViews=['Refrigerator magnets','Kitchen'];
const bedroomViews=['Upstairs','Primary bedroom','Bedroom windows'];
const viewLabel=name=>name==='Office'?'Downstairs bedroom':name==='Main bath'?'Downstairs bathroom':name==='Office bedroom'?'Upstairs office / bedroom':name==='Terrace'?'Upper deck':name;
const viewHash=name=>'#'+name.toLowerCase().replaceAll(' ','-').replace('’','');
const initialView=()=>!location.hash||location.hash==='#home-tour'?'Dock approach':['#small-bedroom','#downstairs-bedroom'].includes(location.hash)?'Office':location.hash==='#hall-walk'?'Kitchen passage':location.hash==='#dressing-room'?'Office bedroom':location.hash==='#upper-deck'?'Terrace':spots.find(name=>location.hash===viewHash(name))||'Family room';
let textures={},meshes=[],fridge,eyes,decorations,keys=new Set();
const env={blueHour:{value:0},
 houseToLake:{value:floats.houseToLake},dockToLake:{value:floats.dockToLake},
 hatScale:{value:hatScale},pillowLift:{value:0},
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
 const texture=await loadAsset(data,url=>new T.TextureLoader().loadAsync(url));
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
 const ps=fitHome(positions,compact.lists);
 return {ps,normals,uv,st,colors,ids};
};
const geoVert=`
 uniform float door;uniform vec3 eyePos;uniform float hingeAngle;
 uniform mat4 houseToLake;
 varying float lakeHeight;
 #ifdef TETHER
 uniform mat4 dockToLake;
 attribute vec2 tether;
 #endif
 #ifdef FIR
 attribute vec3 festoon;
 varying vec3 holiday;
 #endif
 #ifdef TREE_JOINTS
 attribute float joint;
 uniform mat4 sway[TREE_JOINTS];
 #endif
 attribute vec2 lightuv; attribute vec3 incident;
 varying vec3 wp; varying vec3 norm; varying vec2 tex;
 varying vec3 vertexLight; varying vec2 atlas;
 void main(){
   wp=position;norm=normal;tex=uv/1024.;atlas=lightuv;
   #ifdef TREE_JOINTS
   mat4 pose=sway[int(joint)];
   wp=(pose*vec4(position,1.)).xyz;
   norm=mat3(pose)*normal;
   #endif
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
   vec4 point=vec4(wp,1.);
   #ifdef TETHER
   // Hinged bridge, utility loops and lines stay attached at both ends.
   point=mix(point,dockToLake*point,tether.x);
   point=mix(point,houseToLake*vec4(wp,1.),tether.y);
   #endif
   vec4 local=modelMatrix*point;
   lakeHeight=(houseToLake*local).y;
   gl_Position=projectionMatrix*viewMatrix*local;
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
 const tethers=new Map();
 let begin=0,first=0;
 for(const [group,name,mat,n,m] of compact.lists){
   const cutoff=originalCutoff(name,mat);
   if(name==='Kitchen | Mementos'||replaceBoat(name)||name==='North shore | Waterfront apartments'||name.startsWith('Eastlake | Hillside block')||oldPlant(name,mat)||cutoff===-Infinity){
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
   removeCoincidentFaces(name,mat,g);
   if(name==='Deck | Piling'&&mat===11){
     // The bottom of the four turns used to be buried in the two
     // mooring lines. Match the exposed fibre directly above it.
     const light=g.attributes.incident,turn=n/4;
     for(let i=0;i<turn;i++)light.copyAt(i,light,i+2*turn);
   }
   if(name==='Deck | Mooring cleats'){
     // The relocated fitting turned a quarter turn. Rotate its normals
     // and take outdoor illumination from the matching exposed cleat.
     const {normal,incident,position}=g.attributes;
     for(let i=0;i<n;i++)if(position.getX(i)>0){
       normal.setXYZ(i,-normal.getZ(i),normal.getY(i),normal.getX(i));
       incident.copyAt(i,incident,i%(n/6));
     }
   }
   if(name==='Family | Books and stationery'&&!keepStationery(g,mat)){
     begin+=n;first+=m;continue;
   }
   if(Number.isFinite(cutoff)){
     // Retain only the drain. The new tap is a separate curved assembly.
     const drain=[];
     for(let i=0;i<m;i+=3){
       if(g.attributes.position.getY(g.index.getX(i))<cutoff)
         drain.push(g.index.getX(i),g.index.getX(i+1),g.index.getX(i+2));
     }
     g.setIndex(drain);
   }
   if(group===19){
     removeBlockBoats(name,mat,g);
     if(!g.index.count){begin+=n;first+=m;continue;}
     crowns.gather(name,mat,g);
   }
   let material=mats[mat];
   if(name==='Tender | Painter and spring line'){
     if(mat===19)g.copy(fenderBodies());
     if(mat===56)g.copy(fenderLines());
   }
   if(dockTethers(g,group,name,mat)){
      if(!tethers.has(mat))tethers.set(mat,new T.ShaderMaterial({
         defines:{TETHER:1},vertexShader:geoVert,fragmentShader:materialShader,uniforms:material.uniforms,
         side:material.side,transparent:material.transparent,depthWrite:material.depthWrite
      }));
      material=tethers.get(mat);
   }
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
   if(name==='Upper bath | Shower surround'){
     g.copy(showerWalls());
     material=new T.ShaderMaterial({defines:{SHOWER_TILES:1},vertexShader:geoVert,
        fragmentShader:materialShader,uniforms:material.uniforms,side:T.DoubleSide});
   }
   const obj=new T.Mesh(g,material);obj.name=name;obj.userData.group=group;
   if(name==='Roof | Shingles')Object.assign(obj,shingles(g,env));
   if(kind===1)obj.frustumCulled=false;

   scene.add(obj);meshes.push(obj);begin+=n;first+=m;
 }

 const trees=crowns.finish();
 eyes=treeEyes(meshes,env.isNight);
 decorations=treeWind(meshes);
 const homes=hillside(env);
 scene.add(homes);meshes.push(homes);
 for(const part of unionHarbor(env)){scene.add(part);meshes.push(part);}
 for(const boat of moorings(env,lakeY)){scene.add(boat);meshes.push(boat);}
 if(trees){scene.add(trees);meshes.push(trees);}
 for(const plant of plantings(env)){scene.add(plant);meshes.push(plant);}
 for(const fitting of [...galley(mats),...houseDetails(mats)]){scene.add(fitting);meshes.push(fitting);}
 fridge=fridgeMagnets(env,textures.magnetFaces,textures.fridgePrints);
 for(const piece of fridge.pieces){scene.add(piece);meshes.push(piece);}
 for(const item of stationery(mats)){scene.add(item);meshes.push(item);}
 const overlook=meshes.find(m=>m.name==='Upper · west | Window surround');
 for(const part of watercolor(overlook,mats,textures.watercolor)){scene.add(part);meshes.push(part);}
 for(const item of christmasHat(env)){scene.add(item);meshes.push(item);}
 // Keep the house as the reference frame for the baked lighting, collision
 // plan, and object picking. The rest of the lake moves inversely in it.
 for(const m of meshes){
    const group=m.userData.group;
    if(m.name==='Waterfront | Stacked kayaks')continue;
    if((group>=13&&group<=21)||m.name==='Deck | Piling'){
       m.matrixAutoUpdate=false;
       m.matrix=m.name==='Dock | Flowers'?floats.dockToHouse:floats.lakeToHouse;
    }
 }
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
 uniform mat4 houseToLake;
 void main(){
    vec3 dir=mat3(houseToLake)*normalize(wp-cameraPosition);
    vec3 col=environment(dir,(houseToLake*vec4(cameraPosition,1.)).y-lakeY);
    // Capture incident radiance at half scale in square-root space.
    if(secondary>2.5)col*=mix(.54,.91,interior)*(1.-.41*isNight);
    gl_FragColor=vec4(col*(1.+.043*interior),1.);
 }`}));
 sky.renderOrder=-3;sky.frustumCulled=false;
 rt=new T.WebGLRenderTarget(1080,720,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 env.reflections.value=rt.texture;
 bathRT=new T.WebGLRenderTarget(768,768,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 front=new T.WebGLRenderTarget(1080,720,{depthBuffer:true,samples:Math.min(4,renderer.capabilities.maxSamples)});
 contactPass=contacts(front);
 env.buildings.value=contactPass.texture;
 const map=new T.DataTexture(swell,512,512,T.RGFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;
 env.ripples.value=map;
 const yachtFinishes={woodGrain:{value:textures[13]},fabric:{value:textures[50]}};
 traffic=lakePass(env,lakeY,renderer,boatView(initialView()),lightweight,yachtFinishes,queue);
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
     uniform mat4 houseToLake;
     varying vec4 clip;
     varying vec3 wp;
     varying float facing;
     void main(){
       wp=(houseToLake*vec4(position,1.)).xyz;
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
  {plane:-3.4843,sign:-1,disc:new T.Sphere(new T.Vector3(-11.431,5.35,-25.94).multiplyScalar(.3048),.42)},
  {plane:-4.715,sign:1,disc:new T.Sphere(new T.Vector3(-15.469,14.37,-26.79).multiplyScalar(.3048),.54)}
];
const bathFrustum=new T.Frustum(),bathClip=new T.Matrix4();
function bathrooms(camera){
  const {x,y}=camera.position;
  env.bathPlane.value.set(0,0);
  env.bathTex.value=null;
  const {plane,sign,disc}=bathMirrors[y>2.8?1:0];
  if((x-plane)*sign<.001 || disc.center.distanceToSquared(camera.position)>91)return;
  bathFrustum.setFromProjectionMatrix(bathClip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  if(!bathFrustum.intersectsSphere(disc))return;
  env.bathPlane.value.set(plane,sign);
  // Allocate the whole reflection texture to the mirror. Project through
  // its four edges from the reflected eye, even when viewed obliquely.
  mirror.position.copy(camera.position);mirror.position.x=plane*2-x;
  mirror.up.set(0,1,0);
  mirror.lookAt(plane,mirror.position.y,mirror.position.z);
  const dx=sign*(mirror.position.z-disc.center.z),dy=y-disc.center.y;
  const half=.403,near=Math.abs(x-plane);
  mirror.projectionMatrix.makePerspective(-half-dx,half-dx,half-dy,-half-dy,near,45);
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  mirror.updateMatrixWorld();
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
 const roof=positionAt(15,12.6,18.7).project(roomView);
 const x=(roof.x+1)*innerWidth*.5,y=(1-roof.y)*innerHeight*.5;
 pin.hidden=Math.abs(roof.z)>1||x<9||x>innerWidth-9||y<23||y>innerHeight-23;
 if(pin.hidden)return;
 pin.classList.toggle('right',x<135);
 pin.style.left=x+'px';
 pin.style.top=y+'px';
}
// Cache the opaque foreground, glass and reflected shoreline for this view.
function cacheScene(){
 pierWindows.render(renderer,scene,sky,env,roomView);
 if(!instrument?.active){
   // The reflection plane stays horizontal even while the deck rolls.
   const look=lakeView.getWorldDirection(new T.Vector3());
   mirror.position.copy(lakeView.position);mirror.position.y=lakeY*2-lakeView.position.y;
   look.y*=-1;mirror.up.set(0,1,0).applyQuaternion(lakeView.quaternion);mirror.up.x*=-1;mirror.up.z*=-1;
   mirror.lookAt(look.add(mirror.position));mirror.projectionMatrix.copy(lakeView.projectionMatrix);mirror.updateMatrixWorld();
   env.mirrorVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
   mirror.applyMatrix4(floats.lakeToHouse);
   sky.visible=true;env.secondary.value=1;
   renderer.setRenderTarget(rt);renderer.render(scene,mirror);renderer.setRenderTarget(null);
   sky.visible=false;env.secondary.value=0;
 }
 env.rayTransform.value.extractRotation(lakeView.matrixWorld).multiply(lakeView.projectionMatrixInverse);
 renderer.setRenderTarget(front);renderer.setClearColor(0x000000,0);renderer.render(scene,roomView);renderer.setRenderTarget(null);
 contactPass.render(renderer,roomView);
}
function renderLake(){
 if(celebration?.active)celebration.render(lakeView);
 traffic.render(lakeView,env.isNight.value,reduce.matches);
 renderer.render(water,lakeView);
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
 if(outing.aboard)env.interior.value=Number(outing.below);
 camera.updateMatrixWorld();
 floats.views(camera,orbit||outing.aboard,instrument?.active);
 if(layer==='full'){
    eyes.look(roomView,reduce.matches);
    decorations.pose(roomView,reduce.matches?null:env.timer.value);
 }
 outing.locate(layer==='full');
 locateHome();
 const onDock=atDock()||(onApproach()&&x>0);
 inspection?.locate(!orbit&&layer==='full'&&!previousView&&!instrument?.active&&!outing.aboard,active,onDock);
 bathrooms(roomView);
 if(layer==='full'){
   cacheScene();
   renderLake();
   return;
 }
 renderer.render(scene,camera);
}
function queue(){needFrame=true;lastInput=performance.now();}
function resizeBuffers(w,h){
 if(interrupted)return;
 // A room change can change the lens without changing the viewport. Don't
 // clear and reallocate the canvas every time that happens.
 const budget=lightweight?1650000:3450000;
 const ratio=Math.min(window.devicePixelRatio||1,lightweight?1.25:1.85,Math.sqrt(budget/(w*h)),
    renderer.capabilities.maxTextureSize/Math.max(w,h));
 const width=Math.max(1,Math.floor(w*ratio)),height=Math.max(1,Math.floor(h*ratio));
 if(canvas.width!==width||canvas.height!==height||renderer.getPixelRatio()!==ratio)
    renderer.setDrawingBufferSize(w,h,ratio);
 const rw=Math.min(lightweight?1100:1600,Math.ceil(w*ratio*.85));
 front.setSize(width,height);
 rt.setSize(rw,Math.max(1,Math.round(rw*h/w)));
}
function resize(){
 if(!ready)return;
 inspection?.resize();letter?.resize();
 const w=Math.max(innerWidth,1),h=Math.max(innerHeight,1);
 resizeBuffers(w,h);
 camera.aspect=w/h;
 if(instrument?.active)return instrument.resize();
 if(outing?.aboard){queue();return}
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
 else if(active==='Refrigerator magnets')camera.zoom=Math.min(1,camera.aspect/.74);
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
 if(name===hunterName&&!spots.includes(name))name=lakeName;
 cancelStride();
 if(name===hunterName||failed)outing?.release();
 else outing?.reset();
 computer?.close();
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
 $('watchPatrol').hidden=showing||!lake||active!==lakeName||traffic.following;
 $('sailTinuviel').hidden=$('watchPatrol').hidden||!spots.includes(hunterName);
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
 $('useMac').hidden=active!=='iMac desk';
 $('pickCard').hidden=gallery||active!=='iMac desk';
 $('postItKey').hidden=active!=='Refrigerator magnets'||study;
 $('lakeSounds').hidden=!ready||gallery;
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
 $('dockHint').textContent=aerial?'16 homes on the dock · Drag to orbit':'Tap to walk · Drag to look · Tap the door to enter';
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
 $('mode').textContent=failed?'Try 3D again':gallery?'Back to 3D':'Saved views';
 $('time').hidden=gallery||showing;
 $('reset').hidden=gallery||walking||dock;
 $('hereName').textContent=viewLabel(active);
 arrangeActions();
 $('pad').hidden=gallery||orbit;
 const moveHint=matchMedia('(pointer: coarse)').matches?'Tap to walk':'Click to walk';
 $('hint').textContent=isEntrance()&&!gallery?moveHint+' · Drag to look · Tap the door to open or close':gallery?(study?(wide?'Tap the panorama to enlarge':active==='Family room'?'Family photograph':'Reference photograph'):'Blender render'):(layer!=='full'?'Double-click a room to enter':orbit?'Drag to orbit · Scroll to zoom':moveHint+' · Drag to look · WASD or arrows to walk');
 if(!gallery&&previousView)$('hint').textContent='Drag to pan · Click again or press Esc to zoom out';
 else if(!gallery&&active===hunterName)$('hint').textContent='Tinuviel · Hunter 41 AC';
 else if(!gallery&&active===patrolName)$('hint').textContent='Seattle Police · Harbor Patrol';
 else if(gallery&&active===patrolName)$('hint').textContent='Seattle Police · Patrol 2';
 else if(gallery&&!study&&(savedRooms.has(active)||savedExteriors.has(active)||active==='Refrigerator magnets'))$('hint').textContent='Saved view';
 else if(!gallery&&active===terminalName)$('hint').textContent='Kenmore Air · Lake Union terminal';
 else if(!gallery&&active===lakeName)$('hint').textContent=traffic.following||manualLens?
    'Press Esc for the wide view':night||showing?'Lake Union':'Tap a boat to follow it · Yellow flashes signal a seaplane';
 else if(!gallery&&active==='Refrigerator magnets')$('hint').textContent='Tap an item to pick it up · Drag to look around';
 else if(active==='Stamp albums')$('hint').textContent=gallery?'Select Stamp albums to browse the collection':'Tap a book, pen or notepad · Drag to look around';
 else if(!gallery&&active==='School project')$('hint').textContent='Tap the sculpture to pick it up · Drag to look around';
 else if(active==='iMac desk')$('hint').textContent=gallery?'Tap the screen to use the iMac':'Tap the card or the iMac screen';
 else if(!gallery&&active==='Grinch')$('hint').textContent='Tap the Grinch to pick him up · Drag to look around';
 else if(!gallery&&active==='Candy dish')$('hint').textContent='Tap the dish to pick it up · Drag to look around';
 else if(!gallery&&active==='Belize keepsake')$('hint').textContent='Tap the bird to pick it up · Drag to look around';
 else if(active===bellName||(!gallery&&kitchenViews.includes(active)))$('hint').textContent=gallery?'Tap the bell to ring it':moveHint+' · Drag to look · Tap the bell to ring it';
 else if(!gallery&&active==='Piano')$('hint').textContent='Select the piano to play · Drag to look around';
 else if(!gallery&&active==='Aurora Bridge')$('hint').textContent='Click the Aurora Bridge to zoom in · Drag to look';
 else if(!gallery&&active==='Gas Works Park')$('hint').textContent='Click Gas Works Park to zoom in · Drag to look';
 else if(!gallery&&active===homeName)$('hint').textContent='Floating home on Westlake · Tap the house to zoom out';
 else if(!gallery&&active in westViews)$('hint').textContent='Drag to explore the shore · Scroll to zoom';
 else if(!gallery&&['Deck to downtown','Downtown at night','Space Needle'].includes(active))
    $('hint').textContent='Click the Space Needle to zoom in · Drag to look';
 if(gallery){
   const file=study?studies[active]:portrait?studies['Tree portrait']:frames[active];
   const version=study||portrait?'':fridgeViews.includes(active)?'?v=fridge2':
     savedExteriors.has(active)?'?v=exterior1':savedRooms.has(active)?'?v=home4':'';
   $('photo').src=window.tourFiles?.[file]||file+version;
   $('photo').alt=active===bellName?'A brass ship’s bell above the green notes. Tap to ring it.':
     active==='Office bedroom'?'A framed watercolor and round interior window above the upstairs daybed.':
     active==='Living room overlook'?'The living room sofa and coffee table seen through the round window above the daybed.':
     active==='Stair landing'?'The oak handrail meets the painted post at the top of the stairs.':
     active==='Refrigerator magnets'?'Seven family pictures held by magnets and a small yellow Post-it on the lower door.':
     active==='Kitchen'&&!study?'Kitchen with family photos on the refrigerator at the end of the galley.':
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
 if((journey&&!journey.paused)||(isEntrance()&&$('door').disabled))return;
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
   [8.21,10.151,17.833,9.16,32,8,70]],true);
 stop('Upstairs',3.6,6.96,[snap('Stair landing',0),
   [1.04,11.4,19.547,9.27,88,25,68],
   [2.8,13.777,19.596,12.09,87,17,68],
   [3.86,15.22,19.627,13.752,83,4,67],
   [5.41,16.928,20.31,13.793,92,-5,64]]);
 stop('Office bedroom',3.5,4.85,[[0,12.91,22.81,13.836,-90,-7,67],
   [1.72,9.493,22.78,13.82,-92,-7,67],[2.87,7.464,22.912,13.55,-127,-8,65],
   [3.83,6.6,21.15,14.37,-148,-25,70]],true);
 stop('Living room overlook',3.52,3.56,[snap('Office bedroom',0),
   [1.88,6.24,18.56,15.63,-179,-45,57]]);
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
 // Keep the circular opening in frame, including the casing on narrow screens.
 if(name==='Office bedroom')return Math.min(fit,Math.max(.38,camera.aspect/.975));
 if(name==='Living room overlook'||name==='Stair landing')return Math.min(fit,Math.max(.38,camera.aspect/.86));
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
 cancelStride();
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
 cancelStride();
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
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),roomView);
 const origin=positionAt(1.869,14.441,0);
 ray.ray.origin.sub(origin).applyAxisAngle(camera.up,-hingeAngle.value).add(origin);
 ray.ray.direction.applyAxisAngle(camera.up,-hingeAngle.value);
 const point=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),4.4313348),new T.Vector3());
 return point&&point.x> -1.396&&point.x< -.573&&point.y>.018&&point.y<2.13;
}
function doorAt(e){
 if(!ready||orbit||previousView||mode!=='3d'||level!==0)return false;
 const x=-camera.position.x/.3048,z=-camera.position.z/.3048;
 return (atDock()||(x<5.95&&x> -6&&z>10.8&&z<19.9))&&doorHit(e);
}
function readingAt(e){
 if(!ready||orbit||mode!=='3d'||atDock()||previousView)return null;
 if(letter.cardAt(e))return 'card';
 return letter.pillowAt(e)?'pillow':tableHit(e,letter.sheet);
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
function screenAt(e){
 return ready&&!orbit&&mode==='3d'&&!previousView&&computer.hit(e);
}
function landmarkAt(e){
 return ready&&mode==='3d'&&layer==='full'&&!atDock()&&!traffic.following&&landmarkHit(e,lakeView,renderer,front);
}
function boatAt(e){
 return active===lakeName&&ready&&mode==='3d'&&layer==='full'&&!env.isNight.value&&!traffic.following?
   traffic.boatAt(e,lakeView):-1;
}
function toggleZoom(name){
 if(!previousView&&active===homeName&&(!name||name===homeName))return focus('Westlake marinas');
 // Turn and zoom from the visitor's current position without moving their feet.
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
    if(place==='Office bedroom'){camera.position.fromArray(officeWindow);camera.position.z+=.185;}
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
 $('dismissError').onclick=()=>{$('error').hidden=true};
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
 $('zoomOut').onclick=()=>toggleZoom();
 $('findHome').onclick=()=>toggleZoom(homeName);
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
 const savedMacAt=e=>active==='iMac desk'&&computer.photoHit(e);
 const savedNoteAt=e=>!study&&fridgeViews.includes(active)&&savedPostItHit(e,$('photo'),compact.cams[active]);
 const savedPillowAt=e=>!study&&active==='Office'&&savedPillowHit(e,$('photo'));
 $('postItKey').onclick=()=>mode==='gallery'?readSavedPostIt():inspection?.openPostIt();
 $('savedPostIt').onkeydown=e=>e.stopPropagation();
 $('photo').onpointermove=e=>{$('photo').style.cursor=photoBellAt(e)||savedMacAt(e)||savedNoteAt(e)||savedPillowAt(e)?'pointer':'';};
 $('photo').onclick=e=>{
   if(savedMacAt(e))return computer.open();
   if(savedNoteAt(e))return readSavedPostIt();
   if(savedPillowAt(e))return readSavedNote(fairyPaper(),fairyMessage,'Handwritten note');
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
    if(failed){
       // Start clean after a permanent failure, at the room being browsed.
       if(active!==initialView())history.replaceState(null,'',viewHash(active));
       location.reload();
       return;
    }
    if(traffic?.following&&!boatView(active))focus(lakeName);
    if(previousView)toggleZoom();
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
 // Stop immediately on a new press, including controls outside the canvas.
 window.addEventListener('pointerdown',cancelStride,true);
 // Open on the completed click. On touchscreens the compatibility click
 // after pointerup would otherwise land on a stamp in the new dialog.
 let pendingPick=null;
 canvas.onclick=()=>{
   if(pendingPick===computer)computer.open();
   else if(typeof pendingPick==='number')collection.open(pendingPick);
   else if(pendingPick)letter.open(pendingPick);
   pendingPick=null;
 };
 canvas.onpointerdown=e=>{
   pendingPick=null;
   if(!e.isPrimary||e.button!==0){pressedAt=drag=null;return;}
   finishZoom();
   outing?.stopTurn();
   pressedAt=[e.clientX,e.clientY];
   if(orbit)return;
   drag=pressedAt;canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{
    if(!e.isPrimary)return;
    if(!drag&&!pressedAt){
       if(outing?.aboard){canvas.style.cursor=outing.atIgnition(e)?'pointer':'';return}
       canvas.style.cursor=bellAt(e)||readingAt(e)!=null||pianoAt(e)||screenAt(e)||inspection?.hit(e)||doorAt(e)?'pointer':
          !e.buttons&&outing?.hit(e,true)?'pointer':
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
      if(outing.aboard){drag=pressedAt=null;return outing.tap(e)}
      const boat=boatAt(e),landmark=boat<0&&landmarkAt(e);
      const pick=readingAt(e);
      if(bellAt(e))ringBell();
      else if(pick!=null)pendingPick=pick;
      else if(inspection?.hit(e,true))inspection.open();
      else if(screenAt(e))pendingPick=computer;
      else if(pianoAt(e))instrument.open();
      else if(outing.hit(e))outing.boardBoat();
      else if(atDock()&&doorHit(e))enterHome();
      else if(boat>=0){
        traffic.watchBoat(boat,camera);canvas.style.cursor='';labels();queue();
      }
      else if(landmark)toggleZoom(landmark);
      else if(doorAt(e))doorToggle();
      else startStride(e);
   }
   drag=pressedAt=null;
 };
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.isPrimary)pressedAt=drag=null;};
 canvas.addEventListener('wheel',e=>{
    if(orbit)return;
    cancelStride();
    pauseForExploration();
    markExplored();
    finishZoom();
    camera.zoom=T.MathUtils.clamp(camera.zoom*Math.exp(-e.deltaY*.001),atDock()?.52:.72,3);
    camera.updateProjectionMatrix();queue();
 },{passive:true});
 window.addEventListener('resize',resize);
 window.addEventListener('blur',holdView);
 window.addEventListener('keydown',e=>{
    if(interrupted&&!failed)return;
    if(outing?.aboard)return outing.key(e);
    if(stride){
       cancelStride();
       if(e.key==='Escape')return;
    }
    if($('tools').open)return;
    shiftHeld=e.shiftKey;
    if(letter?.active||collection?.active||instrument?.active||e.defaultPrevented||inspection?.held||e.target.tagName==='SELECT'||e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.key==='Escape'&&(traffic?.following||manualLens)&&!previousView)return focus(lakeName);
    if(e.key==='Escape'&&(previousView||active===homeName)&&mode==='3d')return toggleZoom();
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
let level=0;
let shiftHeld=false;
let stride=null;
function cancelStride(){
 stride=null;
 $('stepMark').hidden=true;
}
function eyeHeight(){
 const p=camera.position;
 const bank=p.x>.72&&p.x<2.39?T.MathUtils.clamp((-p.z/.3048-254)*.14,0,2.8):0;
 return (4.78+level+bank)*.3048;
}
function startStride(e){
 if(!ready||mode!=='3d'||orbit||layer!=='full'||isLandmark()||previousView||zoomFrame||
    traffic.following||inspection?.held||instrument?.active||collection?.active||letter?.active||keys.size)return;
 const point=new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight);
 const ray=new T.Raycaster();
 ray.setFromCamera(point,roomView);
 const p=camera.position,d=ray.ray.direction;
 const path=planStride(-p.x/.3048,-p.z/.3048,level,p.y/.3048-level,-d.x,-d.z,d.y);
 if(!path)return;
 const look=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
 const turn=T.MathUtils.euclideanModulo(path.heading-look.y+Math.PI,2*Math.PI)-Math.PI;
 if(atDock())stopTour(false);
 pauseForExploration();
 markExplored();
 if(camera.near>.025){camera.near=.025;camera.updateProjectionMatrix()}
 const mark=$('stepMark');
 mark.style.left=e.clientX+'px';mark.style.top=e.clientY+'px';
 mark.hidden=false;
 mark.animate(reduce.matches?[{opacity:1},{opacity:0}]:
    [{opacity:1,scale:.62},{opacity:.94,scale:1,offset:.36},{opacity:0,scale:1.35}],
    {duration:410,fill:'forwards'});
 // A short acceleration and braking phase keeps successive taps responsive.
 const travel=path.distance*.3048/1.45;
 const ramp=Math.min(.19,travel*.52);
 const close=camera.fov<42||Math.abs(p.y-eyeHeight())>.48;
 const duration=Math.max(close ? .6 : .22,travel+ramp);
 const bend=path.face===null?0:T.MathUtils.euclideanModulo(path.face-path.heading+Math.PI,2*Math.PI)-Math.PI;
 stride={path,look,turn,bend,duration,ramp,age:0,initialY:p.y,close,fov:camera.fov};
 if(reduce.matches)advanceStride(duration);
}
function advanceStride(dt){
 const {path,look,turn,bend,duration,ramp,initialY,close,fov}=stride;
 const t=stride.age=Math.min(duration,stride.age+dt);
 const left=duration-t;
 const along=t<ramp?t*t/(2*ramp):left<ramp?duration-ramp-left*left/(2*ramp):t-ramp/2;
 const dist=path.distance*along/(duration-ramp);
 const x=path.x+path.ax*dist,z=path.z+path.az*dist;
 const p=camera.position;
 // Reduced motion jumps directly to the already checked end of the path.
 const floor=t===duration||path.settle?path.level:stepHeight(x,z,level);
 if(floor===null)return cancelStride();
 level=floor;
 p.x=-x*.3048;p.z=-z*.3048;
 const ease=T.MathUtils.smoothstep(t,0,Math.min(duration,close ? .6 : .42));
 p.y=T.MathUtils.lerp(initialY,eyeHeight(),ease);
 const landing=T.MathUtils.smoothstep(t,duration*.46,duration);
 let pitch=look.x;
 if(close){
   pitch=T.MathUtils.lerp(look.x,-.17,ease);
   camera.fov=T.MathUtils.lerp(fov,64,ease);camera.updateProjectionMatrix();
 }
 if(path.face!==null)pitch=T.MathUtils.lerp(pitch,path.face===Math.PI/2?(path.az>0 ? .19 : -.34):-.13,landing);
 camera.rotation.set(pitch,look.y+turn*ease+bend*landing,0,'YXZ');
 if(t===duration){
   stride=null;
   if(!inWalk()){
     const place=walkingPlace(x,z,level);
     if(active!==place){active=select.value=place;labels()}
   }
 }
 queue();
}
function markExplored(){
 if(traffic.following){traffic.release();manualLens=true;labels()}
 if(inWalk()&&!previousView)(tour||journey).explored=true;
}
function lookBy(yaw,pitch){
 if(outing.aboard)return outing.look(yaw,pitch);
 outing.stopTurn();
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
   const target=stepHeight(x,z,level);
   if(target===null)return;
   level=target;p.x+=dx;p.z+=dz;
 };
 tryStep(dir.x,0);tryStep(0,dir.z);
 p.y=T.MathUtils.lerp(p.y,eyeHeight(),Math.min(1,dt*13));
 queue();
}
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
reduce.addEventListener('change',queue);
let prev=performance.now(),lastWater=0;
function animate(t){
 const elapsed=Math.max(0,(t-prev)*.001);prev=t;
 const lakeTime=reduce.matches?0:t*.001;
 const dt=Math.min((tour||journey) ? .19 : .072,elapsed);
 const showing=celebration?.active;
 updateSound(t,lakeView,env.interior.value,floats.wash,mode==='3d'&&layer==='full',
    showing||instrument?.active||computer?.active||collection?.active||inspection?.held||letter?.active);
 if(showing&&!document.hidden)celebration.advance(t,lakeView);
 if(computer.active)return;
 if(inspection?.held||letter?.active){
    if(!document.hidden)(letter?.active?letter:inspection).paint(dt);
    return;
 }
 if(mode==='3d'){
    if(!document.hidden&&(!reduce.matches||traffic.following)){
       const shot=traffic.advance(Math.min(.5,elapsed),camera,reduce.matches,lakeTime);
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
    }else if(!outing.aboard&&!document.hidden&&!$('tools').open&&!collection?.active&&!instrument?.active&&!pressedAt&&
              !$('pickup').matches(':active')&&!$('stops').matches(':is(:open)')){
       const walkState=tour||journey;
       if(atDock()||previousView||!walkState||walkState.paused){
          if(keys.size&&!orbit)walk(Math.min(.072,dt),atDock()||!!previousView);
          else if(stride)advanceStride(Math.min(.072,dt));
       }else if(tour)tourFrame(dt);
       else enter(dt);
    }
    moveLeaf(dt);
    if(bell.update(t))queue();
    if(layer==='full'&&!document.hidden&&eyes.update(dt))needFrame=true;
 }
 if(!document.hidden)outing.update(Math.min(.25,elapsed),mode==='3d'&&layer==='full'&&!orbit&&!previousView&&
    !instrument.active&&!collection?.active&&!inspection?.held&&!letter?.active&&!isLandmark()&&(!inWalk()||(tour||journey).paused),lakeTime);
 // Start partway up, in clear view from the lake. Use the same position
 // for full redraws, the idle lake pass, and day/night lighting changes.
 env.elevatorHeight.value=elevatorHeight(23+(reduce.matches?0:Math.max(0,t-elevatorStart)*.001));
 // Keep the deck moving smoothly during a long look out the window.
 // The cheap idle lake pass can slow right down between waves.
 const idleInterval=floats.moving||outing.rocking?65:185;
 const lakeInterval=showing||active==='Space Needle'||active===lakeName||active===terminalName?32:t-lastInput>65000?idleInterval:49;
 const afloat=layer==='full'&&!reduce.matches;
 if(afloat&&!collection?.active&&!instrument?.active&&decorations.due(lakeTime))needFrame=true;
 const lakeDue=!collection?.active&&!instrument?.active&&layer==='full'&&(afloat||showing)&&t-lastWater>=lakeInterval;
 // Return to level even if Reduce Motion switches on partway through a wake.
 if(mode==='3d'&&!document.hidden&&(needFrame||lakeDue||(!afloat&&floats.moving))){
   env.timer.value=lakeTime;
   const changed=floats.update(env.timer.value,afloat?traffic.waves:null,env.isNight.value);
   if(needFrame||changed||outing.rocking)draw();
   else renderLake();
   needFrame=false;lastWater=t;
 }
}
// Keep one animation loop through a graphics reset. Three rebuilds GPU
// resources. The tour must redraw the cached shadows and reflections.
let interrupted=false,lightweight=false,restoreTimer;
const sunMaps=[];
function tick(t){
 if(failed)return;
 if(!interrupted){
   try{animate(t)}
   catch(error){
     if(!renderer.getContext().isContextLost())return fallback(error);
   }
 }
 requestAnimationFrame(tick);
}
function fallback(e,message){
 if(failed)return;
 clearTimeout(restoreTimer);
 const view=ready?active:initialView();
 computer?.close();
 updateSound?.stop();
 failed=true;
 celebration?.close();
 letter?.close();collection?.close();instrument?.close();inspection?.restore();
 if(orbitCtrl)orbitCtrl.enabled=false;
 ready=false;
 console.error(e);
 $('navigation').inert=false;
 mode='gallery';$('loading').hidden=true;$('navigation').hidden=false;
 if(e instanceof AssetError&&e.file==='local-assets.js'){
    $('errorMessage').textContent='The local 3D files are missing. Open Dox 16.html for the standalone tour or browse saved views here.';
 }else{
    $('errorMessage').textContent=(message||(e instanceof AssetError?
       'The tour couldn’t load '+e.file+'.':'The 3D view couldn’t open.'))+' You can browse saved views or try 3D again.';
 }
 $('error').hidden=false;focus(view);
}
function waitForGraphics(){
 clearTimeout(restoreTimer);
 // A background tab may have to become visible before Chrome restores it.
 if(interrupted&&!failed&&!document.hidden){
   restoreTimer=setTimeout(()=>fallback(Error('WebGL restoration timed out'),
     'The 3D view was interrupted.'),10000);
 }
}
function graphicsLost(event){
 event.preventDefault();
 if(failed||interrupted)return;
 interrupted=true;
 lightweight=true;
 holdView();
 $('navigation').inert=true;
 canvas.inert=true;
 status.textContent='Restoring your view…';
 if(mode==='3d')$('loading').hidden=false;
 waitForGraphics();
 // Detach Three's disposal callbacks while the old context is lost.
 // Otherwise a later resize tries to delete handles in the new context.
 for(const target of [front,bathRT,rt])target?.dispose();
 contactPass?.release();
 for(const map of sunMaps)map.release();
 pierWindows.invalidate();
 traffic?.releaseBuffers();
 outing?.invalidateShadow();
 inspection?.release();
 letter?.release();
}
function present(){
 if(failed||interrupted)return;
 try{
    if(lightweight)front.samples=0;
    resizeBuffers(Math.max(1,innerWidth),Math.max(1,innerHeight));
    floats.update(0,null);
    for(const map of sunMaps)map.render();
    if(inspection.held||letter.active)(letter.active?letter:inspection).paint(0);
    else draw();
 }catch(error){
    // A reset can interrupt the first upload before Chrome sends the event.
    if(!renderer.getContext().isContextLost())fallback(error);
    return;
 }
 if(renderer.getContext().isContextLost())return;
 prev=performance.now();
 needFrame=false;
 canvas.inert=false;
 $('navigation').inert=false;
 $('navigation').hidden=false;
 $('loading').hidden=true;
}
function graphicsRestored(){
 if(failed||!interrupted)return;
 clearTimeout(restoreTimer);
 interrupted=false;
 // During startup the pending loads still own the first frame.
 if(!ready)return;
 inspection.resize();
 letter.resize();
 present();
}
function holdView(){
 cancelStride();
 drag=pressedAt=null;keys.clear();shiftHeld=false;canvas.style.cursor='';
}
async function init(){
 computer=iMac(roomView,meshes,holdView,queue,reduce);
 hook();
 // The albums also work in the saved views on devices without WebGL.
 collection=albums({reduce,stop:holdView});
 $('browseStamps').onclick=()=>collection.open();
 await prepareLocalFiles();
 let context=canvas.getContext('webgl2',{antialias:true,powerPreference:'high-performance',alpha:false});
 if(!context){
    lightweight=true;
    await new Promise(resolve=>setTimeout(resolve,450));
    context=canvas.getContext('webgl2',{antialias:false,alpha:false});
 }
 if(!context)return fallback(Error('WebGL 2 context unavailable'),'The browser couldn’t start WebGL 2.');
 renderer=new T.WebGLRenderer({canvas,context});
 renderer.debug.onShaderError=(gl,p,v,f)=>{
    if(!gl.isContextLost())throw new Error('GL shader: '+gl.getProgramInfoLog(p)+' '+gl.getShaderInfoLog(v)+' '+gl.getShaderInfoLog(f));
 };
 // Run after Three's own context listeners have rebuilt its internal state.
 canvas.addEventListener('webglcontextlost',graphicsLost);
 canvas.addEventListener('webglcontextrestored',graphicsRestored);
 document.addEventListener('visibilitychange',waitForGraphics);
 status.textContent='Loading wood, glass and water…';
 const tasks=Object.entries({...images,lights:compact.lights,needle:'assets/textures/needle.png',
    magnetFaces:'assets/textures/magnets.jpg',
    fridgePrints:'assets/textures/fridge-prints.jpg',
    watercolor:'assets/textures/watercolor.jpg',
    cover:'assets/textures/card-cover.jpg',
    stock:'assets/textures/card-stock.webp',
    pop:'assets/textures/card-pop.webp',
    park:'assets/textures/gas-works.jpg',
    kenmore:'assets/textures/kenmore.jpg',
    west:'assets/textures/westlake.jpg',
    aurora:'assets/textures/aurora.jpg'}).map(([i,url])=>loadTexture(i,url));
 if(typeof CAPTURE==='undefined')tasks.push(loadTexture('rooms','assets/rooms.jpg?v=home4'));
 const [data,swell,transfer,daylight]=await Promise.all([decode(),resource(window.swell),resource('assets/transfer.bin?v=home4',true),
    resource('assets/daylight.bin?v=home4',true),...tasks,loadTexture('panorama',studies.Kitchen)]);
 if(failed)return;
 compact.mats.forEach((mat,i)=>{if(mat.name.startsWith('zz ')&&mat.extras?.art_gain)textures[i]=textures.panorama});
 if(!interrupted)status.textContent='Applying light and reflections…';
 build(data,swell,transfer,daylight);
 bell=shipsBell(roomView,meshes);
 tableHit=bindAlbums({scene,meshes,camera:roomView,night:env.isNight});
 instrument=piano({camera,roomView,meshes,queue,resize,sit:holdView,turnAround(){
   pauseForExploration();markExplored();
   outing.turnAround();
 }});
 const shadow=sunMap(renderer,scene,meshes,env.sun.value);
 env.sunDepth.value=shadow.depth;env.sunVP.value=shadow.matrix;
 const harborShadow=sunMap(renderer,scene,meshes,env.sun.value,true);
 env.harborDepth.value=harborShadow.depth;env.harborVP.value=harborShadow.matrix;
 sunMaps.push(shadow,harborShadow);
 const freeze=target=>{
   draw();renderer.setRenderTarget(target);
   renderer.render(water,lakeView);renderer.setRenderTarget(null);
 };
 letter=note({camera:roomView,renderer,meshes,textures,stop:holdView,freeze,draw,queue,reduce,night:env.isNight});
 inspection=await welcome({scene,meshes,fridge,camera:roomView,renderer,night:env.isNight,reduce,data:compact.carving,canvas,
    wakeTree:eyes.wake,
    repaint:queue,
    stopMoving:holdView,
    freeze
 });
 if(failed)return;
 outing=sailing({renderer,camera,scene,meshes,traffic,env,floats,level:lakeY,reduce,holdView,queue,labels,
    keyring:inspection.keyring,engine(on){
       if(!on)return updateSound?.stopEngine();
       unlockPass(hunterName,viewLabel(hunterName));
       updateSound.startEngine();
    }});
 orbitCtrl=new OrbitControls(camera,canvas);orbitCtrl.enablePan=false;orbitCtrl.maxPolarAngle=Math.PI*.505;
 orbitCtrl.minDistance=6.4;orbitCtrl.maxDistance=38;
 orbitCtrl.addEventListener('change',queue);
 celebration=newYear({renderer,env,reduce,changed:celebrationChanged});
 if(typeof CAPTURE!=='undefined')for(const map of sunMaps)map.render();
 updateSound=dockSound($('lakeSounds'));
 ready=true;routeFromURL();
 present();
 requestAnimationFrame(tick);
}
init().catch(fallback);
