import {resource} from './resources.js';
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
// Local inch coordinates and the UV charts match the packed Blender sculpture.
async function sculpture(data) {
 const raw=await resource(data.mesh,true);
 let ptr=0;
 const field=(T,n,d,delta=true)=>{
   const a=new T(n*d),u=new Uint8Array(a.buffer),width=u.length/n;
   for(let j=0;j<width;j++)for(let k=j;k<u.length;k+=width)u[k]=raw[ptr++];
   if(delta)for(let j=d;j<a.length;j++)a[j]+=a[j-d];
   return a;
 };
 const g=new T.BufferGeometry(),N=data.count;
 const pos=Float32Array.from(field(Int16Array,N,3),k=>k*.0254/6200);
 g.setAttribute('position',new T.BufferAttribute(pos,3));
 g.setAttribute('normal',new T.BufferAttribute(field(Int8Array,N,3,false),3,true));
 g.setAttribute('uv',new T.BufferAttribute(field(Uint16Array,N,2),2,true));
 const indices=field(Int32Array,data.indices,1);
 g.setIndex(new T.BufferAttribute(new Uint32Array(indices.buffer),1));
 if(ptr!==raw.length)throw Error('Figure data length mismatch');
 return g;
}
export async function welcome({scene,camera,renderer,night,reduce,data,canvas,repaint,freeze,stopMoving}){
 const [g,grain]=await Promise.all([sculpture(data),new T.TextureLoader().loadAsync(data.map)]);
 grain.anisotropy=4;grain.flipY=false;
 const picked={value:0};
 const figure=new T.Mesh(g,new T.ShaderMaterial({vertexShader:vertex,fragmentShader:wood,
   uniforms:{picked,grain:{value:grain},isNight:night}}));
 figure.name='Welcome | Laughing Buddha';
 const anchor=new T.Vector3().fromArray(data.anchor);
 figure.position.copy(anchor);figure.rotation.y=Math.PI;
 const contact=new T.Mesh(new T.PlaneGeometry(.283,.212),new T.ShaderMaterial({
    vertexShader:'varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 st;void main(){vec2 r=abs((st-vec2(.45,.51))*2.);
      float d=pow(pow(r.x,2.45)+pow(r.y,2.45),1./2.45);
      gl_FragColor=vec4(.052,.032,.021,(1.-smoothstep(.38,.96,d))*.67);}`,
    transparent:true,depthWrite:false}));
 contact.rotation.x=-Math.PI/2;contact.position.copy(anchor);contact.position.y-=.1261;contact.renderOrder=1;
 scene.add(figure,contact);
 const stage=new T.Scene(),lens=new T.PerspectiveCamera(32,1,.005,20);
 const back=new T.WebGLRenderTarget(4,4,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:false});
 const wash=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{lift:picked,photograph:{value:back.texture}},vertexShader:vertex2,fragmentShader:backdrop,depthTest:false,depthWrite:false}));
 wash.frustumCulled=false;wash.renderOrder=-10;
 stage.add(wash);
 const ray=new T.Raycaster(),projected=new T.Vector3(),onScreen=new T.Vector3();
 const heldRotation=new T.Quaternion(),homeRotation=figure.quaternion.clone();
 let held=false,closing=false,spin=false,drag=null,progress=0,age=0,turnAngle=0,tilt=0;
 let visible=false,dirty=false,capture=false,allowed=true;
 function placement(full){
    allowed=full;
    figure.visible=contact.visible=full&&!held;
    pickup.hidden=true;
 }
 function locate(enabled,name,dock=false){
    visible=false;pickup.hidden=true;
    if(!enabled||!allowed||held)return;
    const eye=camera.position;
    if(eye.z>anchor.z+.003||eye.x< -1.449||eye.y>2.7||eye.distanceTo(anchor)>(dock?4.1:2.57))return;
    onScreen.copy(anchor).project(camera);
    const {x,y,z}=onScreen;
    if(z<0||z>1||Math.abs(x)>.998||Math.abs(y)>.995)return;
    visible=true;
    if(name!=='Front door'&&name!=='Buddha'&&eye.distanceTo(anchor)>1.82)return;
    const cx=(x+1)*innerWidth*.5, cy=(1-y)*innerHeight*.5;
    projected.copy(anchor);projected.y+=.144;projected.project(camera);
    const crown=(1-projected.y)*innerHeight*.5;
    pickup.hidden=false;
    const w=pickup.offsetWidth/2;
    const top=$('navigation').querySelector('header').getBoundingClientRect().bottom;
    // Keep the label off the carving even at the low, close viewpoint.
    let place='above',px=cx,py=crown-18;
    if(py<top+41){
       place='side';
       px=clamp(cx+Math.abs(cy-crown)*.84+w+17,w+8,innerWidth-w-10);
       py=cy;
       if(px-w<cx+Math.abs(cy-crown)*.57){
          place='below';px=cx;py=Math.min(innerHeight-84,cy+Math.abs(cy-crown)+39);
       }
    }
    if(py<top+15||cy<top+4||innerHeight<315){pickup.hidden=true;return;}
    pickup.dataset.place=place;
    pickup.style.left=clamp(px,w+8,innerWidth-w-8)+'px';
    pickup.style.top=py+'px';
 }
 function hit(e){
    if(!visible||held)return false;
    ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},camera);
    const gap=ray.ray.distanceToPoint(anchor);
    // Give the small carving a finger-sized target in the wider dock view.
    if(e.pointerType==='touch'&&gap<.145)return true;
    if(gap>.166)return false;
    return !!ray.intersectObject(figure,false).length;
 }
 function startSpin(start){
    spin=start;dirty=true;
    spinButton.textContent=spin?'Pause spin':'Spin';
    spinButton.setAttribute('aria-pressed',String(spin));
 }
 function open(){
    if(held||!allowed)return;
    stopMoving();
    held=true;closing=false;age=0;turnAngle=0;tilt=0;
    capture=dirty=true;progress=reduce.matches?1:0;
    startSpin(!reduce.matches);
    contact.visible=false;pickup.hidden=true;canvas.style.cursor='';
    stage.add(figure);
    panel.style.setProperty('--held',0);
    panel.showModal();spinButton.focus({preventScroll:true});
    document.body.classList.add('holding');
    repaint();
 }
 function restore(){
    if(!held)return;
    held=false;closing=false;drag=null;
    picked.value=0;figure.position.copy(anchor);figure.quaternion.copy(homeRotation);
    scene.add(figure);figure.visible=contact.visible=allowed;
    document.body.classList.remove('holding');panel.close();
    back.setSize(4,4);repaint();
 }
 function putBack(){
    if(!held||closing)return;
    closing=true;drag=null;dirty=true;
    if(reduce.matches)restore();
 }
 // Meter the same 3D surface at each angle. Keep the base, staff and
 // raised hand inside the available space, including on narrow screens.
 const [distance,eyeX,eyeY,fx,fy]=data.inspection;
 const rotation=new T.Matrix4(),sample=new T.Vector3();
 function frame(){
    let top=-Infinity,bottom=Infinity,left=Infinity,right=-Infinity;
    rotation.makeRotationFromQuaternion(heldRotation);
    for(let j=0;j<g.attributes.position.count;j+=17){
       sample.fromBufferAttribute(g.attributes.position,j).applyMatrix4(rotation);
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
    const fit=Math.min(.798,room/Math.max(1,top-bottom),.91*W/(H*Math.max(.90,right-left)));
    return {fit,x:-(left+right)*fit*H/W,y:1-(topLimit+bottomLimit)/H-(top+bottom)*fit};
 }
 function paint(dt){
    if(!held)return;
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
    panel.style.setProperty('--held',k);
    if(!closing&&progress>=1&&spin&&!drag){
       age+=dt;
       turnAngle+=dt*.44*T.MathUtils.smoothstep(age,2.2,3.18);
    }
    const H=innerHeight,W=innerWidth;
    heldRotation.setFromEuler(new T.Euler(tilt,turnAngle,0,'XYZ'));
    const view=frame();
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
    renderer.render(stage,lens);
 }
 pickup.onclick=open;
 $('return').onclick=putBack;
 $('forward').onclick=()=>{
    drag=null;turnAngle=0;tilt=0;startSpin(false);repaint();
 };
 spinButton.onclick=()=>{age=3.2;startSpin(!spin)};
 panel.oncancel=e=>{e.preventDefault();putBack()};
 panel.onkeydown=e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();putBack();}
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
       e.preventDefault();startSpin(false);
       turnAngle+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*Math.PI/12;
       tilt=clamp(tilt+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)*.13,-.94,1.2);
    }
    if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();age=3.2;startSpin(!spin);}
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
       const scale=4.85/Math.min(innerHeight,innerWidth);
       turnAngle+=dx*scale;tilt=clamp(tilt+dy*scale,-.94,1.2);
    }
    drag.x=e.clientX;drag.y=e.clientY;
 };
 turn.onpointerup=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(drag.amount<4){age=3.2;startSpin(!spin);}
    drag=null;
 };
 turn.onpointercancel=turn.onlostpointercapture=()=>{drag=null};
 return {locate,hit,placement,open,restore,paint,resize(){if(held)capture=true},get held(){return held}};
}
