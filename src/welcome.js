import {loadAsset,resource} from './resources.js';
import {belize} from './belize.js';
import {hawaii} from './hawaii.js';
import {schoolProject} from './school-project.js';
import {grinch} from './grinch.js';
import {ballcap} from './ballcap.js';
import {boatKey} from './boat-key.js';
import * as T from 'three';
const $=id=>document.getElementById(id);
const clamp=T.MathUtils.clamp, mix=T.MathUtils.lerp;
const spinButton=$('spin'), pickup=$('pickup'), panel=$('inspect'), turn=$('turn');
const vertex=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;point=p.xyz;loc=uv;
    gl_Position=projectionMatrix*p;
  }`;
const wood=`
  varying vec3 N; varying vec3 point; varying vec2 loc;
  uniform sampler2D grain;uniform float picked;uniform float isNight;
  void main(){
    vec3 base=texture2D(grain,loc).rgb;
    vec3 n=normalize(N), v=normalize(-point);
    vec3 l=normalize(vec3(-.54,.72,.65));
    float soft=max(0.,dot(n,l)*.72+.28);
    float side=max(0.,dot(n,normalize(vec3(.82,.53,-.44))));
    float rim=pow(clamp(1.-dot(v,n),0.,1.),3.);
    float polish=pow(max(0.,dot(n,normalize(l+v))),30.);
    vec3 ambient=mix(vec3(.575,.56,.535),vec3(.750,.738,.725),picked);
    vec3 radiance=ambient+vec3(.35,.34,.32)*soft+vec3(.20,.212,.219)*side;
    vec3 c=base*radiance+polish*.054+rim*(.048+.115*side);
    // The photographs retain broad light and shade in the carved grooves.
    // Use a soft fill for inspection so fine, dark lines remain readable.
    vec3 fill=base*(.938+.084*soft+.053*side)+.012*polish+rim*(.011+.048*side);
    c=mix(c,fill,picked);
    c*=mix(vec3(1.),vec3(.82,.66,.49),isNight*(1.-picked));
    gl_FragColor=vec4(c,1.);
  }`;
const vertex2=`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}`;
const backdrop=`
 varying vec2 st;
 uniform sampler2D photograph;
 uniform float lift;
 void main(){
    vec2 q=st-.5;
    vec3 col=textureLod(photograph,st,4.78*lift).rgb;
    vec3 shade=mix(vec3(.05,.088,.107),vec3(.247,.275,.26),exp(-7.*dot(q,q)));
    vec3 bg=col*.215+shade*.804;
    gl_FragColor=vec4(mix(col,bg,lift),1.);
 }`;
// The sculptures use quantized local inches and the same UV and index packing.
async function sculpture(data) {
 const raw=await resource(data.mesh,true);
 let ptr=0;
 // Each newer sculpture carries its counts in the file header.
 const counts=data.count?[data.count,data.indices]:new Uint32Array(raw.buffer,raw.byteOffset,2);
 if(!data.count)ptr=8;
 const field=(T,n,d,delta=true)=>{
   const a=new T(n*d),u=new Uint8Array(a.buffer),width=u.length/n;
   for(let j=0;j<width;j++)for(let k=j;k<u.length;k+=width)u[k]=raw[ptr++];
   if(delta)for(let j=d;j<a.length;j++)a[j]+=a[j-d];
   return a;
 };
 const g=new T.BufferGeometry(),N=counts[0];
 const pos=Float32Array.from(field(Int16Array,N,3),k=>k*.0254/(data.units??6200));
 g.setAttribute('position',new T.BufferAttribute(pos,3));
 g.setAttribute('normal',new T.BufferAttribute(field(Int8Array,N,3,false),3,true));
 g.setAttribute('uv',new T.BufferAttribute(field(Uint16Array,N,2),2,true));
 const indices=field(Int32Array,counts[1],1);
 g.setIndex(new T.BufferAttribute(new Uint32Array(indices.buffer),1));
 if(ptr!==raw.length)throw Error('Figure data length mismatch');
 return g;
}
// Sample the unfolded doll in metres, including the ends of the long tufts.
function outline(doll){
 const points=[],v=new T.Vector3();
 doll.pose(1);
 doll.figure.updateMatrixWorld(true);
 const root=new T.Matrix4().makeRotationFromQuaternion(doll.figure.quaternion.clone().invert());
 doll.figure.traverse(m=>{
   if(!m.isMesh)return;
   const pos=m.geometry.attributes.position;
   for(let i=0;i<pos.count;i+=m.userData.pile?137:17){
     v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld).sub(doll.figure.position).applyMatrix4(root);
     points.push(...v);
   }
 });
 doll.pose(0);
 return new T.Float32BufferAttribute(points,3);
}

export async function welcome({scene,camera,renderer,night,reduce,data,canvas,repaint,freeze,stopMoving,meshes,fridge,wakeTree}){
 const loader=new T.TextureLoader();
 const texture=path=>loadAsset(path,url=>loader.loadAsync(url));
 const [g,grain,form,artPaint,birdShape,birdWood,dishShape,dishWood]=await Promise.all([sculpture(data),texture(data.map),
   sculpture({mesh:'assets/school-project.bin'}),
   texture('assets/school-project.jpg'),
   sculpture({mesh:'assets/belize.bin'}),
   texture('assets/belize.jpg'),
   sculpture({mesh:'assets/hawaii.bin',units:5000}),
   texture('assets/hawaii.jpg')]);
 grain.anisotropy=4;grain.flipY=false;
 const picked={value:0};
 const buddha=new T.Mesh(g,new T.ShaderMaterial({vertexShader:vertex,fragmentShader:wood,
   uniforms:{picked,grain:{value:grain},isNight:night}}));
 buddha.name='Welcome | Laughing Buddha';
 buddha.position.fromArray(data.anchor);buddha.rotation.y=Math.PI;
 const shadow=new T.Mesh(new T.PlaneGeometry(.283,.212),new T.ShaderMaterial({
    vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 st;void main(){vec2 r=abs((st-vec2(.45,.51))*2.);
      float d=pow(pow(r.x,2.45)+pow(r.y,2.45),1./2.45);
      gl_FragColor=vec4(.052,.032,.021,(1.-smoothstep(.38,.96,d))*.67);}`,
    transparent:true,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.copy(buddha.position);shadow.position.y-=.1261;shadow.renderOrder=1;
 const carving={figure:buddha,contact:shadow,title:'Laughing Buddha',label:'Buddha',pickup:'Pick up Buddha',
    size:'10 in tall  ×  7 in wide',inspection:data.inspection,points:g.attributes.position,stride:17};
 const doll={...grinch(night,picked),title:'The Grinch',label:'Grinch',pickup:'Pick up the Grinch',size:'21 in tall',
    inspection:[1.3,0,0,2.5,2.5],stride:1};
 doll.points=outline(doll);
 const art=schoolProject(form,artPaint,vertex,picked,night);
 const bird=belize(birdShape,birdWood,vertex,picked,night);
 const dish=hawaii(dishShape,dishWood,vertex,picked,night);
 const cap=ballcap(picked,night),key=boatKey(picked,night);
 let sofaNearby=false,dollNearby=false,returned=false,pocketed=false;
 const keyOut=()=>returned&&!pocketed;
 const room=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent);
 const inscription=$('inscription');
 let birdNearby=false,dishNearby=false,reading=false,detail=0,preset=null;
 let fridgeNearby=false,magnified=false;
 const printZoom=$('printZoom'),pan=new T.Vector2();
 for(const item of [carving,doll,art,bird,dish,cap,key]){
   item.anchor=item.figure.position.clone();
   item.homeRotation=item.figure.quaternion.clone();
   scene.add(item.figure,item.contact);
 }
 key.figure.visible=key.contact.visible=false;
 const office=meshes.filter(m=>m.name.startsWith('Office bedroom |')&&!m.material.transparent);
 const furniture=meshes.filter(m=>m.name.startsWith('Family |')&&!m.material.transparent);
 const stage=new T.Scene(),lens=new T.PerspectiveCamera(32,1,.005,20);
 const back=new T.WebGLRenderTarget(4,4,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false});
 const wash=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{lift:picked,photograph:{value:back.texture}},vertexShader:vertex2,fragmentShader:backdrop,depthTest:false,depthWrite:false}));
 wash.frustumCulled=false;wash.renderOrder=-10;
 stage.add(wash);
 const ray=new T.Raycaster(),projected=new T.Vector3(),onScreen=new T.Vector3();
 const heldRotation=new T.Quaternion();
 let current;
 let held=false,closing=false,spin=false,drag=null,progress=0,age=0,turnAngle=0,tilt=0;
 let visible=false,dirty=false,capture=false,allowed=true;
 function placement(layer){
    allowed=layer==='full';
    carving.figure.visible=carving.contact.visible=allowed&&!(held&&current===carving);
    art.figure.visible=art.contact.visible=layer!=='main'&&!(held&&current===art);
    bird.figure.visible=bird.contact.visible=layer!=='upper'&&!(held&&current===bird);
    dish.figure.visible=dish.contact.visible=layer!=='upper'&&!(held&&current===dish);
    doll.figure.visible=doll.contact.visible=layer!=='upper'&&!(held&&current===doll);
    cap.figure.visible=cap.contact.visible=layer!=='upper'&&!(held&&current===cap);
    key.figure.visible=key.contact.visible=layer!=='upper'&&keyOut()&&!(held&&current===key);
    pickup.hidden=true;
 }
 function locate(enabled,name,dock=false){
    visible=birdNearby=dishNearby=sofaNearby=dollNearby=fridgeNearby=false;pickup.hidden=true;
    if(!enabled||!allowed||held)return;
    const eye=camera.position;
    fridgeNearby=!dock&&fridge.nearby(eye);
    sofaNearby=!dock&&eye.y<2.7&&eye.z<-.63&&eye.z> -4.1&&eye.distanceTo(cap.anchor)<4.6;
    dollNearby=!dock&&eye.y<2.7&&eye.x>doll.anchor.x&&eye.z> -3.98&&eye.distanceTo(doll.anchor)<4.6;
    birdNearby=!dock&&eye.y<2.7&&eye.z> -4.08&&eye.z<0&&eye.x<0&&eye.distanceTo(bird.anchor)<5.4;
    dishNearby=!dock&&eye.y<2.7&&eye.z< -1.48&&eye.z> -4.02&&eye.x> -8.3&&eye.distanceTo(dish.anchor)<4.55;
    // Leave the cap and key for visitors to discover by touching them.
    // Only the other keepsakes get a floating pickup button.
    if(eye.y>2.7){
       if(eye.x< -2.67||eye.x>0||eye.z< -8.72||eye.z> -4.45||eye.distanceTo(art.anchor)>4.4)return;
       current=art;
    }else if(eye.z<=carving.anchor.z+.003&&eye.x>=-1.449&&eye.distanceTo(carving.anchor)<=(dock?4.1:2.57)){
       current=carving;
    }else if(dishNearby&&(name==='Candy dish'||name==='Dining room'||eye.distanceTo(dish.anchor)<1.12)){
       current=dish;
    }else if(birdNearby&&(name==='Piano'||name===bird.title||eye.distanceTo(bird.anchor)<1.28)){
       current=bird;
    }else if(dollNearby){
       current=doll;
    }else return;
    const {anchor}=current;
    // A close-up can show just the face, with the hip pivot out of frame.
    // The ray still tests the actual visible surface in that case.
    visible=current===doll||current===art||current===bird;
    onScreen.copy(anchor).project(camera);
    const {x,y,z}=onScreen;
    if(z<0||z>1||Math.abs(x)>.998||Math.abs(y)>.995)return;
    visible=true;
    const nearby=current===bird||current===dish ? true : current===art ? name==='iMac desk'||name==='School project'||eye.distanceTo(anchor)<1.56 :
      current===doll ? name==='Grinch' :
      dock||name==='Front door'||name==='Buddha'||eye.distanceTo(anchor)<=1.82;
    if(!nearby)return;
    if(pickup.textContent!==current.pickup)pickup.textContent=current.pickup;
    const cx=(x+1)*innerWidth*.5, cy=(1-y)*innerHeight*.5;
    projected.copy(anchor);projected.y+=current===doll ? .254 : current===carving ? .144 : .106;projected.project(camera);
    let crown=(1-projected.y)*innerHeight*.5;
    if(current===dish){
       // Leave space for the high nose on the far side of the bowl.
       const radius=.153*innerHeight*.5/(eye.distanceTo(anchor)*Math.tan(camera.getEffectiveFOV()*Math.PI/360));
       crown=cy-radius*.68;
    }
    pickup.hidden=false;
    const w=pickup.offsetWidth/2;
    const top=$('navigation').querySelector('header').getBoundingClientRect().bottom;
    // Keep the label off the object even at the low, close viewpoint.
    let place='above',px=cx,py=crown-18;
    // Leave the adjacent iMac screen clear even on narrow displays.
    if(current===art&&name==='iMac desk'&&cy+Math.abs(cy-crown)<innerHeight-124){
       place='below';py=cy+Math.abs(cy-crown)+39;
    }else if(py<top+41){
       place='side';
       const offset=current===dish ? 1.65 : current===doll ? .59 : .84;
       px=clamp(cx+Math.abs(cy-crown)*offset+w+17,w+8,innerWidth-w-10);
       py=current===doll ? mix(cy,crown,.3) : cy;
       if(px-w<cx+Math.abs(cy-crown)*(current===dish ? 1.48 : .57)){
          place='below';px=cx;py=Math.min(innerHeight-84,cy+Math.abs(cy-crown)+39);
       }
    }
    if(py<top+15||cy<top+4||innerHeight<315){pickup.hidden=true;return;}
    pickup.dataset.place=place;
    pickup.style.left=clamp(px,w+8,innerWidth-w-8)+'px';
    pickup.style.top=py+'px';
 }
 function hit(e,select=false){
    if(held||(!visible&&!birdNearby&&!dishNearby&&!sofaNearby&&!dollNearby&&!fridgeNearby))return false;
    ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},camera);
    if(fridgeNearby){
       const print=fridge.hit(ray,room,e.pointerType==='touch');
       if(print){
          if(select){current=print;visible=true;}
          return true;
       }
    }
    if(sofaNearby){
       for(const item of [cap,key]){
          if(item===key&&!keyOut())continue;
          const gap=ray.ray.distanceToPoint(item.anchor);
          if(gap>(item===cap?.19:.115))continue;
          const hit=ray.intersectObject(item.figure,true)[0];
          const pad=e.pointerType==='touch'?.066:.032;
          if(!hit&&(item!==key||gap>pad))continue;
          const distance=hit?.distance??camera.position.distanceTo(item.anchor)-pad;
          const blocker=ray.intersectObjects(room,false)[0];
          if(blocker&&blocker.distance<distance)continue;
          if(select){current=item;visible=true}
          return true;
       }
    }
    // Test the tabletop carvings independently of the nearest pickup prompt. Only a
    // deliberate selection can change the object a button will pick up.
    for(const item of [dish,bird]){
       if(item===dish ? !dishNearby : !birdNearby)continue;
       const gap=ray.ray.distanceToPoint(item.anchor);
       if(gap<(item===dish ? .196 : .139)){
          const hit=ray.intersectObject(item.figure,false)[0];
          const distance=camera.position.distanceTo(item.anchor);
          if(hit||(e.pointerType==='touch'&&gap<.056&&distance>1)){
             const blocker=ray.intersectObjects(furniture,false)[0];
             if(!blocker||blocker.distance>=(hit?.distance??distance)){
                if(select){current=item;visible=true;}
                return true;
             }
          }
       }
    }
    // The doll is also reachable from the window sofa view.
    if(dollNearby&&ray.ray.distanceToPoint(doll.anchor)<=.33){
       let depth=ray.intersectObject(doll.figure,true)[0]?.distance;
       if(!depth&&e.pointerType==='touch'){
          projected.copy(doll.anchor);projected.y+=.099;
          if(ray.ray.distanceToPoint(projected)<.144)depth=camera.position.distanceTo(projected);
       }
       if(depth){
          const blocker=ray.intersectObjects(furniture,false)[0];
          if(!blocker||blocker.distance>=depth){
             if(select){current=doll;visible=true}
             return true;
          }
       }
    }
    if(!visible||(current!==art&&current!==carving))return false;
    const {figure,anchor}=current;
    const gap=ray.ray.distanceToPoint(anchor);
    if(current===art){
       if(gap>.135)return false;
       const hit=ray.intersectObject(figure,false)[0];
       const touch=e.pointerType==='touch'&&gap<.066&&camera.position.distanceTo(anchor)>1;
       if(!hit&&!touch)return false;
       const blocker=ray.intersectObjects(office,false)[0];
       return !blocker||blocker.distance>=(hit?.distance??camera.position.distanceTo(anchor));
    }
    // Give the small carving a finger-sized target in the wider dock view.
    if(e.pointerType==='touch'&&gap<.145)return true;
    if(gap>.166)return false;
    return !!ray.intersectObject(figure,false).length;
 }
 function readBase(value){
    reading=value;
    inscription.textContent=value?'Whole bird':'Inscription';
    inscription.setAttribute('aria-pressed',String(value));
    panel.classList.toggle('reading',value);
    dirty=true;
 }
 function startSpin(start){
    preset=null;
    if(reading){turnAngle=0;tilt=.105;readBase(false);}
    spin=start;dirty=true;
    spinButton.textContent=spin?'Pause spin':'Spin';
    spinButton.setAttribute('aria-pressed',String(spin));
 }
 function open(){
    if(held||!allowed||!visible)return;
    if(current===doll)wakeTree();
    const {figure,contact,title,label,size}=current;
    $('statueName').textContent=title;
    $('objectHint').textContent='Drag to turn  ·  '+size;
    turn.setAttribute('aria-label',current.description||'Rotate the '+label);
    stopMoving();
    panel.classList.toggle('wide',current===bird||current===dish||current===cap);
    $('overhead').hidden=$('underside').hidden=current!==dish&&current!==cap;
    $('return').textContent=current===key?'Take key':'Put back';
    spinButton.hidden=!!current.printAspect;
    printZoom.hidden=!current.printAspect;
    printZoom.textContent='Zoom in';
    magnified=false;
    inscription.hidden=current!==bird;
    detail=0;readBase(false);
    held=true;closing=false;age=0;turnAngle=current.initialTurn??0;tilt=current.frontTilt??0;
    capture=dirty=true;progress=reduce.matches?1:0;
    startSpin(!current.printAspect&&!reduce.matches);
    contact.visible=false;pickup.hidden=true;canvas.style.cursor='';
    stage.add(figure);
    panel.style.setProperty('--held',0);
    panel.showModal();(current.printAspect?printZoom:spinButton).focus({preventScroll:true});
    document.body.classList.add('holding');
    repaint();
 }
 function restore(){
    if(!held)return;
    const {figure,contact,anchor,homeRotation}=current;
    current.pose?.(0);
    if(current.description)turn.removeAttribute('aria-label');
    held=false;closing=false;drag=null;
    picked.value=0;figure.position.copy(anchor);figure.quaternion.copy(homeRotation);
    scene.add(figure);figure.visible=contact.visible=allowed;
    if(current===cap){
       returned=true;
       key.figure.visible=key.contact.visible=allowed&&keyOut();
    }
    if(current===key&&pocketed)figure.visible=contact.visible=false;
    document.body.classList.remove('holding');panel.close();
    back.setSize(4,4);repaint();
 }
 function putBack(){
    if(!held||closing)return;
    closing=true;drag=null;dirty=true;
    if(reduce.matches)restore();
 }
 // Fit the silhouette at each angle between the caption and controls.
 const rotation=new T.Matrix4(),sample=new T.Vector3();
 function frame(base=false){
    const {points,stride,inspection:[distance,eyeX,eyeY,fx,fy]}=current;
    let top=-Infinity,bottom=Infinity,left=Infinity,right=-Infinity;
    rotation.makeRotationFromQuaternion(heldRotation);
    for(let j=0;j<points.count;j+=stride){
       sample.fromBufferAttribute(points,j);
       if(base&&sample.y>-.039)continue;
       sample.applyMatrix4(rotation);
       const inv=1/(distance-sample.z);
       const x=(sample.x-eyeX)*fx*inv,y=(sample.y-eyeY)*fy*inv;
       top=Math.max(top,y);bottom=Math.min(bottom,y);
       left=Math.min(left,x);right=Math.max(right,x);
    }
    const H=innerHeight,W=innerWidth;
    const topLimit=$('caption').getBoundingClientRect().bottom;
    const bottomLimit=$('objectActions').getBoundingClientRect().top;
    const pad=clamp(H*.026,12,38);
    const room=Math.max(.14,(bottomLimit-topLimit-2*pad)/H);
    const width=current.printAspect??(current===cap||current===key?1.44:current===dish ? 1.14 : current===doll ? .56 : current===carving ? .90 : .46);
    let fit=base?Math.min(.70/(top-bottom),.86*W/(H*(right-left))):
       Math.min(.798,room/Math.max(1,top-bottom),.91*W/(H*Math.max(width,right-left)));
    if(magnified){
       // Keep all four corners reachable, even on a narrow phone.
       fit*=2.2;
       const dx=Math.max(0,(fit*(right-left)*H-.91*W)/2);
       const dy=Math.max(0,(fit*(top-bottom)-room)*H/2);
       pan.x=clamp(pan.x,-dx,dx);pan.y=clamp(pan.y,-dy,dy);
       return {fit,x:2*pan.x/W,y:1-(topLimit+bottomLimit+2*pan.y)/H};
    }
    // Compensate for the depth of the forward face in the magnified view.
    if(base)return {fit,x:0,y:(1-(topLimit+bottomLimit)/H-(top+bottom)*fit)*.936};
    return {fit,x:-(left+right)*fit*H/W,y:1-(topLimit+bottomLimit)/H-(top+bottom)*fit};
 }
 function paint(dt){
    if(!held)return;
    const {figure,homeRotation,anchor,inspection:[distance,eyeX,eyeY,fx,fy]}=current;
    if(capture){
        const w=Math.min(1600,Math.floor(innerWidth*renderer.getPixelRatio()));
        back.setSize(w,Math.max(1,Math.round(w*innerHeight/innerWidth)));
        freeze(back);
        capture=false;dirty=true;
    }
    if(dt<0)dt=0;
    if(!dirty&&!spin&&!closing&&progress===1)return;
    dirty=false;
    progress=clamp(progress+(closing?-dt/.45:dt/.62),0,1);
    if(closing&&progress<=0){restore();return;}
    const k=T.MathUtils.smootherstep(progress,0,1);
    picked.value=k;
    current.pose?.(k);
    panel.style.setProperty('--held',k);
    if(!closing&&progress>=1&&spin&&!drag){
       age+=dt;
       turnAngle+=dt*.44*T.MathUtils.smoothstep(age,2.2,3.18);
    }
    if(preset&&!closing){
       preset.t=Math.min(1,preset.t+dt/.58);
       const a=T.MathUtils.smootherstep(preset.t,0,1);
       tilt=mix(preset.from,preset.to,a);
       turnAngle=preset.yaw*(1-a);
       if(a===1)preset=null;
       else dirty=true;
    }
    const H=innerHeight,W=innerWidth;
    // Approach the lettering squarely, then return to the angle in hand.
    if(current===bird){
       const target=reading&&!closing?1:0;
       detail=reduce.matches?target:detail+clamp(target-detail,-dt/.61,dt/.61);
       if(detail!==target)dirty=true;
    }
    const align=T.MathUtils.smootherstep(detail,0,.57);
    const yaw=align?mix(Math.atan2(Math.sin(turnAngle),Math.cos(turnAngle)),0,align):turnAngle;
    heldRotation.setFromEuler(new T.Euler(mix(tilt,.105,align),yaw,0,'XYZ'));
    const view=frame();
    if(detail>.35){
       const zoom=frame(true),amount=T.MathUtils.smootherstep(detail,.35,1);
       for(const key of ['fit','x','y'])view[key]=mix(view[key],zoom[key],amount);
    }
    // Interpolate both calibrated focal lengths during pickup. The mesh
    // keeps its original physical dimensions as the camera approaches.
    lens.aspect=W/H*mix(1,fy/fx,k);
    lens.fov=mix(camera.getEffectiveFOV(),Math.atan(.5/(fy*view.fit))*360/Math.PI,k);
    lens.updateProjectionMatrix();
    const halfF=Math.tan(lens.fov*Math.PI/360);
    const startView=anchor.clone().applyMatrix4(camera.matrixWorldInverse);
    const from=anchor.clone().project(camera);
    const origin=new T.Quaternion().copy(camera.quaternion).invert().multiply(homeRotation);
    const depth=Math.exp(mix(Math.log(Math.max(.1,-startView.z)),Math.log(distance),k));
    const x=mix(from.x,view.x,k),y=mix(from.y,view.y,k)+.21*k*(1-k);
    figure.position.set(x*depth*halfF*lens.aspect-k*eyeX,y*depth*halfF-k*eyeY,-depth);
    figure.quaternion.copy(origin).slerp(heldRotation,k);
    if(current===key&&closing&&pocketed){
       // Pocket the key below the frame instead of returning it to the sofa.
       figure.position.set(.08*(1-k),-.43*(1-k),-distance);
       figure.quaternion.copy(heldRotation);
    }
    renderer.render(stage,lens);
 }
 inscription.onclick=()=>{
    if(current!==bird||closing)return;
    drag=null;
    if(!reading)startSpin(false);
    readBase(!reading);repaint();
 };
 pickup.onclick=open;
 $('return').onclick=()=>{
    if(held&&!closing&&current===key)pocketed=true;
    putBack();
 };
 function face(angle){
    drag=null;startSpin(false);
    if(magnified)zoomPrint(false);
    if(current===dish&&!reduce.matches){
       const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
       preset={from:angle+wrap(tilt-angle),to:angle,yaw:wrap(turnAngle),t:0};
    }else{turnAngle=0;tilt=angle;}
    repaint();
 }
 function zoomPrint(value){
    if(!current.printAspect||closing)return;
    magnified=value;pan.set(0,0);
    panel.classList.toggle('reading',value);
    turnAngle=tilt=0;
    printZoom.textContent=value?'Zoom out':'Zoom in';
    $('objectHint').textContent=(value?'Drag to pan':'Drag to turn')+'  ·  '+current.size;
    turn.setAttribute('aria-label',value?'Pan the photograph':'Rotate the photograph');
    dirty=true;repaint();
 }
 printZoom.onclick=()=>zoomPrint(!magnified);
 $('forward').onclick=()=>face(current.frontTilt??0);
 $('overhead').onclick=()=>face(Math.PI/2);
 $('underside').onclick=()=>face(-Math.PI/2);
 function tip(angle){return current.printAspect||current===dish||current===cap||current===key?angle:clamp(angle,-.94,1.2)}
 spinButton.onclick=()=>{age=3.2;startSpin(!spin)};
 panel.oncancel=e=>{e.preventDefault();putBack()};
 panel.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();putBack();}
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
       e.preventDefault();startSpin(false);
       const dx=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
       const dy=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;
       if(magnified){pan.x+=dx*48;pan.y+=dy*48;}
       else{turnAngle+=dx*Math.PI/12;tilt=tip(tilt+dy*.13);}
    }
    if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();toggleDetail();}
 };
 turn.onpointerdown=e=>{
    if(closing||drag||e.button!==0)return;
    turn.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,amount:0};
 };
 turn.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    drag.amount+=Math.hypot(dx,dy);
    if(drag.amount>3){
       startSpin(false);
       if(magnified){pan.x+=dx;pan.y+=dy;}
       else{
          const scale=4.85/Math.min(innerHeight,innerWidth);
          turnAngle+=dx*scale;tilt=tip(tilt+dy*scale);
       }
    }
    drag.x=e.clientX;drag.y=e.clientY;
 };
 function toggleDetail(){
    if(current.printAspect)return zoomPrint(!magnified);
    age=3.2;startSpin(!spin);
 }
 turn.onpointerup=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(drag.amount<4)toggleDetail();
    drag=null;
 };
 turn.onpointercancel=turn.onlostpointercapture=()=>{drag=null};
 return {locate,hit,placement,open,restore,paint,
   openPostIt(){
     if(!fridgeNearby||held)return;
     current=fridge.note;visible=true;open();
   },
   keyring:{ignition:key.ignition,get carried(){return pocketed}},
   release:()=>back.dispose(),resize(){if(held)capture=true},get held(){return held}};
}
