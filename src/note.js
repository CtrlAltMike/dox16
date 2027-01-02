import * as T from 'three';
import {padCenter,padRotation,sheetCenter,sheetRotation,pens,nibAt} from './stationery.js';
import {writing,message} from './handwriting.js';
import {fairyMessage} from './fairy-letter.js';
import {underPillow} from './pillow.js';
import {fathersCard} from './fathers-card.js';
import surface from './note.glsl';

const $=id=>document.getElementById(id);
const ease=T.MathUtils.smootherstep;
const vertex=`
 varying vec3 p;
 varying vec3 n;
 void main(){
   p=position;n=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;

export function note({camera,renderer,meshes,textures,stop,freeze,draw,queue,reduce,night}){
 const dialog=$('note'),controls=$('noteActions'),again=$('writeAgain');
 const items=meshes.filter(m=>m.userData.stationery);
 const stage=new T.Scene(),lens=new T.OrthographicCamera();
 const back=new T.WebGLRenderTarget(4,4,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false});
 const lift={value:0};
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
   uniforms:{photo:{value:back.texture},lift},depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D photo;uniform float lift;varying vec2 st;
     void main(){
       vec3 room=textureLod(photo,st,4.4*lift).rgb;
       float edge=dot(st-.5,st-.5);
       gl_FragColor=vec4(room*mix(1.,.52-.55*edge,lift),1.);
     }`
 }));
 bg.frustumCulled=false;bg.renderOrder=-10;stage.add(bg);
 const nib=new T.Vector3(),axis=new T.Vector3(),up=new T.Vector3(0,1,0);
 const ink=new T.CanvasTexture(document.createElement('canvas'));
 ink.generateMipmaps=false;ink.minFilter=T.LinearFilter;
 const models={};
 // Keep the actual tabletop geometry. Recenter in millimetres at the
 // writing surface and at each ballpoint for the inspection camera.
 for(const item of items){
   const key=item.userData.stationery,pen=pens[key];
   const anchor=pen?nibAt(pen):padCenter;
   const rotation=pen?new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,pen.angle,0,'YXZ')):padRotation;
   if(!models[key]){
     const group=new T.Group();
     models[key]={group,anchor,rotation};
     stage.add(group);
   }
   const geo=item.geometry.clone().translate(-anchor.x,-anchor.y,-anchor.z)
     .applyQuaternion(rotation.clone().invert()).scale(1000,1000,1000);
   const mat=new T.ShaderMaterial({
     vertexShader:vertex,fragmentShader:surface,defines:pen?{}:{PAPER:1},
     uniforms:{ink:{value:ink},nib:{value:nib},axis:{value:axis},night,
       gold:{value:item.userData.brass?1:0},
       finish:{value:key==='burgundy'?new T.Vector3(.54,.12,.235):new T.Vector3(.094,.105,.128)}}
   });
   models[key].group.add(new T.Mesh(geo,mat));
 }

 // The loose sheet has its own ink. Cancelling a second attempt leaves
 // the previous message intact. Only the pen choice needs to be saved.
 const savedInk=new T.CanvasTexture(document.createElement('canvas'));
 savedInk.anisotropy=4;
 const paper=new T.PlaneGeometry(100,114,16,16);
 const points=paper.attributes.position;
 for(let i=0;i<points.count;i++){
   const corner=Math.max(0,(points.getX(i)-points.getY(i)-72)/35);
   points.setZ(i,2.8*corner*corner);
 }
 paper.computeVertexNormals();
 const loose=new T.ShaderMaterial({
   vertexShader:vertex,fragmentShader:surface,defines:{PAPER:1,LOOSE:1},
   uniforms:{ink:{value:savedInk},night,lift}
 });
 const sheet=new T.Mesh(paper,loose);
 sheet.position.copy(sheetCenter);sheet.quaternion.copy(sheetRotation);sheet.scale.setScalar(.001);
 sheet.name='Family | Christmas note';sheet.visible=false;
 const pad=items.find(m=>m.userData.stationery==='pad');
 pad.add(sheet);
 const page=new T.Mesh(paper,loose);
 models.sheet={group:page,anchor:sheetCenter,rotation:sheetRotation};
 stage.add(page);
 const pillow=underPillow(meshes,camera,new T.ShaderMaterial({
   vertexShader:vertex,fragmentShader:surface,defines:{FAIRY:1},
   uniforms:{ink:{value:null},night,lift}
 }));
 models.pillow=pillow;
 stage.add(pillow.group);
 const card=fathersCard({camera,meshes,textures,night,reduce});
 models.card=card;
 stage.add(card.group);
 const padInk=models.pad.group.children[0].material.uniforms.ink;
 const storageKey='dox16.christmasNote.pen';
 let script,selected,elapsed,capture,dirty,closing,progress,signed,finished,reading,hold;
 let hasNote=false;
 function saveSheet(){
   const canvas=savedInk.image;
   canvas.width=script.sheet.width;canvas.height=script.sheet.height;
   canvas.getContext('2d').drawImage(script.sheet,0,0);
   savedInk.needsUpdate=true;hasNote=true;
 }
 try{
   const color=localStorage.getItem(storageKey);
   if(Object.hasOwn(pens,color)){
     script=writing();script.reset(pens[color].ink);script.trace(Infinity);
     saveSheet();sheet.visible=true;
   }
 }catch{ /* Storage can be unavailable in an offline or private window. */ }
 function replay(skip=false){
   script??=writing();
   ink.image=script.sheet;
   script.reset(pens[selected].ink);
   ink.needsUpdate=true;
   signed=false;finished=false;dirty=true;hold=0;
   elapsed=skip?script.duration+950:0;
   again.disabled=false;
   again.textContent='Finish now';
   $('noteText').textContent='';
 }
 function open(key='black'){
   if(dialog.open)return;
   stop();reading=key==='sheet'||key==='pillow'||key==='card';selected=key==='pad'?'black':key;
   if(key==='card')card.show(true);
   for(const [id,{group}] of Object.entries(models))group.visible=id===selected||(!reading&&id==='pad');
   for(const item of items)item.visible=!models[item.userData.stationery].group.visible;
   sheet.visible=false;
   progress=reduce.matches?1:0;closing=false;capture=true;
   again.hidden=reading;
   if(reading){
     finished=true;dirty=true;
     $('noteText').textContent=key==='card'?
       'Father’s Day, it is. Happy Father’s Day. Celebrate YOU, we must! The girls signed the scalloped flap in blue ink and drew hearts for Daddy.':
       key==='pillow'?fairyMessage:message;
   }else{
     padInk.value=ink;
     replay(reduce.matches);
   }
   document.body.classList.add('writing');
   dialog.showModal();$('putNoteBack').focus({preventScroll:true});
 }
 function close(){
   if(!dialog.open)return;
   if(selected==='pillow')pillow.raise(0,false);
   if(selected==='card')card.show(false);
   $('noteText').textContent='';
   for(const item of items)item.visible=true;
   sheet.visible=hasNote;
   lift.value=0;
   document.body.classList.remove('writing');
   dialog.close();back.setSize(4,4);queue();
 }
 function putBack(){
   if(closing)return;
   if(reduce.matches){close();return}
   // Slide the written leaf off the stack. The pad returns blank to
   // its old spot while the signed sheet travels to its own position.
   if(signed&&!reading){
     padInk.value=null;
     page.visible=true;
   }
   closing=true;again.disabled=true;
 }
 $('pickPen').onclick=()=>open();
 $('pickCard').onclick=()=>open('card');
 $('putNoteBack').onclick=putBack;
 again.onclick=()=>{
   if(finished)replay();
   else elapsed=script.duration+950;
 };
 dialog.oncancel=e=>{e.preventDefault();putBack()};
 function pose(model,goal,rotation,scale){
   const {anchor,group}=model;
   const from=anchor.clone().project(camera);
   const depth=-anchor.clone().applyMatrix4(camera.matrixWorldInverse).z;
   const initial=innerHeight*camera.projectionMatrix.elements[5]/(2000*Math.max(.03,depth));
   const k=lift.value;
   group.position.set(from.x*innerWidth/2,from.y*innerHeight/2,0).lerp(goal,k);
   group.position.y+=innerHeight*.06*Math.sin(Math.PI*k);
   group.quaternion.copy(camera.quaternion).invert().multiply(model.rotation).slerp(rotation,k);
   group.scale.setScalar(T.MathUtils.lerp(initial,scale,k));
 }
 function paint(dt){
   if(finished&&!reading&&!closing){
     hold+=dt;
     if(hold>=2.5){putBack();if(!dialog.open)return}
   }
   const holdingCard=selected==='card';
   const folded=!holdingCard||card.advance(dt,closing,progress===1);
   if(!dirty&&!capture&&finished&&!closing&&progress===1&&!(holdingCard&&card.dirty))return;
   dirty=false;
   const bedroom=selected==='pillow';
   const speed=bedroom?(closing?-1.32:.94):(closing?-1.55:1.8);
   if(!closing||folded)progress=reduce.matches?(closing?0:1):T.MathUtils.clamp(progress+dt*speed,0,1);
   if(closing&&progress===0){close();return}
   if(bedroom){
     // First lift the actual pillow. Only freeze the room when the
     // letter comes up to eye level. Reverse the sequence on return.
     const onBed=progress<.43;
     pillow.raise(ease(progress,0,.35),onBed);
     if(onBed){lift.value=0;draw();return}
   }
   if(capture){
     const w=Math.min(1600,Math.ceil(innerWidth*renderer.getPixelRatio()));
     back.setSize(w,Math.max(1,Math.round(w*innerHeight/innerWidth)));
     freeze(back);
     const x=innerWidth/2,y=innerHeight/2;
     Object.assign(lens,{left:-x,right:x,bottom:-y,top:y,near:1,far:10000});
     lens.position.z=5000;lens.updateProjectionMatrix();
     capture=false;
   }
   lift.value=ease(progress,bedroom ? .43 : 0,1);
   const space=controls.getBoundingClientRect().top;
   const angle=new T.Quaternion().setFromEuler(new T.Euler(-.145,.028,.034));
   if(reading){
     if(holdingCard)angle.identity();
     const fit=holdingCard?card.frame(space):bedroom?Math.min(innerWidth/178,Math.max(1,space-14)/211,5.5):
       Math.min(innerWidth/112,Math.max(1,space-30)/128,7.8);
     pose(models[selected],new T.Vector3(0,(innerHeight-space)*.5,0),angle,fit);
     renderer.render(stage,lens);
     return;
   }
   if(progress===1&&!finished&&!closing)elapsed+=dt*1000;
   const time=elapsed-170;
   const point=script.trace(Math.max(time,0));
   // Keep the signature even if the viewer puts the pen back as it lifts.
   if(!signed&&time>=script.duration){
     signed=true;saveSheet();
     try{localStorage.setItem(storageKey,selected)}catch{ /* Keep this visit's sheet. */ }
   }
   if(!finished)ink.needsUpdate=true;
   const rest=ease(time-script.duration,100,760);
   const scale=Math.min(innerWidth/(114+24*rest),Math.max(1,space-30)/128,7.8);
   const center=new T.Vector3(-13*scale*rest,(innerHeight-space)*.5,0);
   pose(models.pad,center,angle,scale);
   if(page.visible){
     pose(models.sheet,center,angle,scale);
     const arc=Math.sin(Math.PI*lift.value);
     page.position.y+=10*scale*arc;
     page.position.z+=scale*(.3+28*arc);
   }
   // In the same local coordinates used by the ink texture. Lift the tip
   // between strokes, then hold it clear of the finished signature.
   nib.set(point.x/10-50,57-point.y/10,point.lift*4+8*(1-ease(time,-170,0)));
   nib.lerp(new T.Vector3(60,-54,6),rest);nib.z+=Math.sin(rest*Math.PI)*18;
   axis.set(.65-.0019*nib.x,-.29+.0015*nib.y+.04*Math.sin(time*.002),.74)
     .lerp(new T.Vector3(.09,.595,.798),rest).normalize();
   const tilt=new T.Quaternion().setFromUnitVectors(up,axis);
   tilt.multiply(new T.Quaternion().setFromAxisAngle(up,Math.PI-.4));
   const tip=nib.clone().multiplyScalar(scale).applyQuaternion(angle).add(center);
   pose(models[selected],tip,angle.clone().multiply(tilt),scale);
   renderer.render(stage,lens);
   if(!finished&&rest===1&&progress===1){
     finished=true;again.textContent='Write again';
     $('noteText').textContent=message;
   }
 }
 return {sheet,pillowAt:pillow.hit,cardAt:card.hit,open,close,paint,release:()=>back.dispose(),resize(){capture=true},get active(){return dialog.open}};
}
