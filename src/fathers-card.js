import * as T from 'three';

// Millimetres, using the proportions of the photographed front cover.
const W=130,H=182,stand=16,insert=114,depth=103;
const figureHeight=150;
const V=T.Vector3,{lerp,clamp,smootherstep:ease}=T.MathUtils;
const half=Math.PI/2;
const restAngle=.18;

// Each panel has its own real crease. The two sides share a ridge running
// out from the spine. Its inclination follows the book angle so the dot
// product with either bottom edge stays constant (the paper cannot stretch).
function rig({cover,stock,pop},night){
 const book=new T.Group();
 const material=new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{print:{value:stock},night,shade:{value:0}},
   vertexShader:`
    varying vec2 st;
    varying vec3 n;
    void main(){
      st=uv;
      n=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:`
    uniform sampler2D print;
    uniform float night;
    uniform float shade;
    varying vec2 st;
    varying vec3 n;
    void main(){
      if(shade>0.){
        float alpha=textureLod(print,st,4.7).a;
        if(shade<.3)alpha*=smoothstep(.406,.43,st.y);
        gl_FragColor=vec4(.06,.03,.05,shade*alpha);
        return;
      }
      vec4 paper=texture2D(print,st);
      if(paper.a<.5)discard;
      vec3 front=gl_FrontFacing?n:-n;
      vec3 color=gl_FrontFacing?paper.rgb:vec3(.99,.94,.83);
      float diffuse=dot(front,normalize(vec3(-.32,.54,.92)));
      float light=.79+.23*diffuse+.045*front.z;
      gl_FragColor=vec4(color*light*mix(vec3(1.),vec3(.97,.85,.71),night),1.);
    }`
 });
 function printed(texture,shade=0){
   const m=material.clone();
   m.uniforms.print.value=texture;
   m.uniforms.night=night;
   m.uniforms.shade.value=shade;
   if(shade){m.transparent=true;m.depthWrite=false}
   return m;
 }
 const face=printed(cover),figure=printed(pop);
 const soft=printed(stock,.26),contact=printed(pop,.34);
 const cream=new T.MeshBasicMaterial({color:0xf8ecd3,side:T.DoubleSide});
 const blue=new T.MeshBasicMaterial({color:0x123d5a});
 function leaf(width,height,finish,side=0,offset=0,rows=3008){
   const g=new T.PlaneGeometry(width,height),st=g.attributes.uv;
   for(let i=0;i<st.count;i++){
     let x=st.getX(i),y=1-st.getY(i);
     if(side){
       x=((side===1?1024:0)+1.5+x*1021)/2048;
       y=(offset+1.5+y*(rows-3))/3008;
     }
     st.setXY(i,x,y);
   }
   const mesh=new T.Mesh(g,finish);
   mesh.matrixAutoUpdate=false;book.add(mesh);
   return mesh;
 }
 function place(mesh,center,right,up){
   mesh.matrix.makeBasis(right,up,new V().crossVectors(right,up).normalize()).setPosition(center);
   mesh.matrixWorldNeedsUpdate=true;
 }
 const upright=new V(0,1,0);
 const spine=new T.Mesh(new T.PlaneGeometry(3.62,H),blue);
 spine.position.y=H/2;
 book.add(spine);
 const edges=[];
 const wings=[-1,1].map(s=>{
   const board=leaf(W,H,material,s,0,1216);
   const outside=leaf(W,H,s<0?face:blue);
   const stage=leaf(insert,stand,cream);
   const players=leaf(insert,figureHeight,material,s,1216,976);
   const castShadow=leaf(insert,figureHeight,soft,s,1216,976);
   const flap=leaf(insert,depth,material,s,2192,816);
   const jumper=s<0?leaf(98,94,figure):null;
   const shadow=s<0?leaf(98,94,contact):null;
   const edge=new T.Mesh(new T.BoxGeometry(W-.1,H-.1,.54),cream);
   book.add(edge);edges.push(edge);
   return (theta,ridge,k)=>{
     const along=new V(Math.cos(theta),0,s*Math.sin(theta));
     const inward=new V().crossVectors(along,upright);
     const root=new V(s*1.8*(1-k),0,0);
     const center=root.clone().addScaledVector(along,s*W/2).addScaledVector(upright,H/2);
     edge.position.copy(center);edge.rotation.y=-s*theta;
     place(board,center.clone().addScaledVector(inward,.32),along,upright);
     place(outside,center.addScaledVector(inward,-.32),along.clone().negate(),upright);
     const foot=root.multiplyScalar(.19).addScaledVector(along,s*insert/2);
     const back=ridge.clone().negate();
     place(stage,foot.clone().addScaledVector(ridge,stand/2),along,back);
     foot.addScaledVector(ridge,stand);
     place(castShadow,new V(0,figureHeight/2-3,0).addScaledVector(along,s*insert/2).addScaledVector(inward,.6),along,upright);
     place(players,foot.clone().addScaledVector(upright,figureHeight/2),along,upright);
     place(flap,foot.clone().addScaledVector(ridge,depth/2),along,back);
     if(jumper){
       const rise=foot.addScaledVector(along,-19-4*k).addScaledVector(upright,93+7*k);
       place(shadow,rise.clone().addScaledVector(inward,.24).addScaledVector(upright,-3),along,upright);
       rise.addScaledVector(inward,.36+9*k);
       place(jumper,rise,along,upright);
     }
   };
 });
 // Move around the spine from a face-on view of the cover. Frame the
 // projected page corners throughout, including narrow portrait screens.
 function fold(k,zoom,turn,pitch){
   const spread=.40;
   const theta=lerp(half-restAngle,spread,k);
   const forward=Math.sin(spread)/Math.sin(theta);
   const ridge=new V(0,Math.sqrt(Math.max(0,1-forward*forward)),forward);
   spine.scale.x=1-k;
   spine.visible=k<1;
   for(const wing of wings)wing(theta,ridge,k);
   const yaw=(half+restAngle)*(1-k)+turn*(1-zoom);
   book.rotation.set(lerp(.61*k+pitch,1.22,zoom),yaw,0);
   const box=new T.Box3();
   for(const side of [-1,0,1]){
     const end=new V(side*(W*Math.cos(theta)+2*(1-k)),0,Math.abs(side)*W*Math.sin(theta));
     box.expandByPoint(end.clone().applyEuler(book.rotation));
     box.expandByPoint(end.clone().setY(H).applyEuler(book.rotation));
     // The flap is scalloped, deepest just to either side of the middle.
     const tip=end.multiplyScalar(.6).addScaledVector(ridge,stand+(side?60:99));
     box.expandByPoint(tip.applyEuler(book.rotation));
   }
   const size=box.getSize(new V());
   const center=box.getCenter(new V()).lerp(new V(8,0,stand+56).applyEuler(book.rotation),zoom);
   book.position.copy(center).negate();
   return size;
 }
 return {book,fold,edges};
}

export function fathersCard({meshes,camera,textures,night,reduce}){
 const desk=meshes.find(m=>m.name==='Office bedroom | Writing desk');
 const anchor=new V(-1.474,3.52852+H/2000,-8.70);
 const rotation=new T.Quaternion().setFromAxisAngle(new V(0,1,0),.20);
 const group=new T.Group(),{book,fold,edges}=rig(textures,night);
 // Use the same partly open book in the room and at the start of the lift.
 const standing=new T.Group();
 standing.name="Office bedroom | Father's Day card";
 standing.position.copy(anchor);standing.quaternion.copy(rotation);standing.scale.setScalar(.001);
 fold(0,0,0,0);
 standing.add(book);desk.add(standing);

 // Follow the two supporting bottom edges, leaving the centre open.
 const shade=new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   uniforms:{halfWidth:{value:W/2}},
   vertexShader:'varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`uniform float halfWidth; varying vec2 p;
    void main(){
      float d=length(vec2(max(abs(p.x)-halfWidth,0.),p.y));
      gl_FragColor=vec4(.085,.043,.02,.49*exp(-d*.27)+.12*exp(-d*.085));
    }`
 });
 for(const edge of edges){
   const shadow=new T.Mesh(new T.PlaneGeometry(W+44,44),shade);
   shadow.position.copy(edge.position).applyEuler(book.rotation).add(book.position);
   shadow.position.y=-H/2+.35;
   shadow.rotation.set(-half,book.rotation.y+edge.rotation.y,0,'YXZ');
   standing.add(shadow);
 }
 const ray=new T.Raycaster();
 const obstacles=meshes.filter(m=>m.isMesh&&m.userData.group<=10&&!m.material.transparent);
 let sculpture;
 function hit(e){
   const {x,y,z}=camera.position;
   if(!desk.visible||y<3.53||x< -2.67||x>0||z< -8.92||z> -4.45)return false;
   ray.setFromCamera({x:e.clientX*2/innerWidth-1,y:1-e.clientY*2/innerHeight},camera);
   ray.far=5;
   const target=ray.intersectObjects(edges,false)[0];
   if(!target)return false;
   ray.far=target.distance-.001;
   sculpture??=desk.parent.getObjectByName('Office bedroom | School project');
   if(sculpture?.visible&&ray.intersectObject(sculpture,false).length)return false;
   return !obstacles.some(m=>m.visible&&ray.intersectObject(m,false).length);
 }

 const dialog=document.getElementById('note');
 const toggle=document.getElementById('foldCard'),detail=document.getElementById('cardDetail');
 let amount,zoom,delay,opened,reading,turn,pitch,drag,dirty;
 function labels(){
   toggle.textContent=opened?'Fold':'Open';
   detail.textContent=reading?'Full card':'Signatures';
   detail.setAttribute('aria-pressed',String(reading));
   dirty=true;
 }
 function show(active){
   standing.visible=!active;
   if(!active)fold(0,0,0,0);
   (active?group:standing).add(book);
   dialog.classList.toggle('card',active);
   dialog.setAttribute('aria-label',active?"Father’s Day pop-up card":"Handwritten note");
   toggle.hidden=detail.hidden=!active;
   toggle.disabled=detail.disabled=false;
   drag=null;reading=false;turn=pitch=zoom=0;
   opened=reduce.matches;amount=opened?1:0;
   delay=1.15;labels();
 }
 toggle.onclick=()=>{
   delay=0;opened=!opened;reading=false;labels();
 };
 detail.onclick=()=>{
   delay=0;opened=true;reading=!reading;labels();
 };
 dialog.addEventListener('pointerdown',e=>{
   if(standing.visible||e.target!==dialog||!e.isPrimary||reading||amount<1||toggle.disabled)return;
   drag={x:e.clientX,y:e.clientY,turn,pitch};
   dialog.setPointerCapture(e.pointerId);
 });
 dialog.addEventListener('pointermove',e=>{
   if(!drag)return;
   turn=clamp(drag.turn+3*(e.clientX-drag.x)/innerWidth,-.56,.56);
   pitch=clamp(drag.pitch+2*(e.clientY-drag.y)/innerHeight,-.32,.58);
   dirty=true;
 });
 dialog.addEventListener('lostpointercapture',()=>{drag=null});
 function advance(dt,closing,held){
   if(closing){
     toggle.disabled=detail.disabled=true;
     delay=0;reading=opened=false;drag=null;
   }else if(held&&delay>0){
     delay-=dt;
     if(delay<=0){opened=true;labels()}
   }
   const last=amount,prior=zoom;
   if(reduce.matches){
     if(delay>0){delay=0;opened=true;labels()}
     amount=+opened;zoom=+reading;
   }else{
     if(held&&(opened||zoom===0))amount=clamp(amount+dt*(opened ? .52 : closing ? -1.24 : -.74),0,1);
     zoom=clamp(zoom+dt*(reading&&amount===1?1.75:-2.5),0,1);
   }
   dirty||=last!==amount||prior!==zoom;
   return amount===0;
 }
 function frame(space){
   dirty=false;
   const k=ease(amount,0,1),z=ease(zoom,0,1);
   const size=fold(k,z,k*turn,k*pitch);
   const w=innerWidth-20,h=space-12;
   const fit=Math.min(w/(size.x+13),h/(size.y+12),8);
   const read=Math.min(w/121,h/107,12);
   return lerp(fit,read,z);
 }
 return {group,anchor,rotation,hit,show,advance,frame,get dirty(){return dirty}};
}
