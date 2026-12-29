import * as T from 'three';
import common from './boat.glsl';

// Union Harbor, west wing. Register to the existing foundation and the
// overhead plan in feet. The round-window photograph supplies the stepped
// roof, projecting corners and the different elevations facing south and west.
const X=v=>-.3048*(199.8+(505-v)*.378);
const Z=u=>-.3048*(-61+(u-150)*.378);

export function retainCourtyard(geometry){
  const index=geometry.index.array,pos=geometry.attributes.position;
  const kept=[];
  // Keep the original east and connecting bars, and the building services
  // under all the apartments. Test whole triangles to preserve wall seams.
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2];
    const east=Math.min(pos.getZ(a),pos.getZ(b),pos.getZ(c))<Z(764)-.28;
    const base=Math.max(pos.getY(a),pos.getY(b),pos.getY(c))<4.79;
    if(east||base)kept.push(a,b,c);
  }
  geometry.setIndex(kept);
}

export function unionHarbor(env){
  const parts=[];
  const ivory=0,glass=1,frame=2,fiber=3,fascia=4,concrete=5,leaf=6;
  const x0=X(94),x1=X(466),z0=Z(764),z1=Z(574);
  const span=x1-x0,depth=z1-z0,middle=(x1+x0)*.5;
  function box(x,y,z,w,h,d,style,shade=1){
    parts.push([x,y,z,w,h,d,style,shade]);
  }
  const base=4.785,level=2.87,cap=base+4*level;
  box(middle,(cap+base)/2,(z0+z1)/2,span,cap-base,depth,ivory);
  box(middle,cap+.34,(z0+z1)/2,span+.15,.68,depth+.14,fascia);
  box(middle,cap+.7,(z0+z1)/2,span-.36,.07,depth-.37,concrete);
  const corner=5.26;
  const raised=cap+level;
  for(const x of [x0+corner/2,x1-corner/2]){
    box(x,(raised+base)/2,z1-2.53,corner,raised-base,6.14,ivory);
    box(x,raised+.47,z1-2.53,corner+.16,.94,6.31,fascia);
    box(x,raised+.95,z1-2.53,corner-.32,.06,5.82,concrete);
  }
  for(const x of [middle-8.55,middle+7.15]){
    box(x,cap+1.37,z0+5.7,5.48,1.28,5.46,ivory);
    box(x,cap+2.07,z0+5.7,5.74,.15,5.68,concrete);
  }
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){
    const x=x0+3.22+i*7.18,z=z0+3+j*6.4;
    if(Math.abs(x-middle)<14&&j===0)continue;
    box(x,cap+.93,z,1.34,.44,1.18,ivory);
    box(x,cap+1.16,z,.88,.06,.75,frame);
  }
  // Across and out are local to the facade, so the side windows wrap
  // around the same corners and the glass falls just behind each sash.
  function facade(x,z,side=0,forward=1){
    const put=(u,y,v,w,h,d,style,shade=1)=>{
      if(side)box(x+v*side,y,z-u,d,h,w,style,shade);
      else box(x+u,y,z+v*forward,w,h,d,style,shade);
    };
    function window(u,y,v,w,h,count,sill=false,shade=1){
      put(u,y,v+.018,w+.113,h+.115,.052,frame);
      put(u,y,v+.05,w,h,.027,glass,shade);
      for(let j=1;j<count;j++)put(u+w*(j/count-.5),y,v+.08,.043,h,.036,frame);
      if(sill)put(u,y-h*.295,v+.079,w,.047,.04,frame);
      put(u,y-h/2-.05,v+.065,w+.15,.052,.136,fiber);
    }
    function balcony(x,y,w,index){
      put(x,y+.07,.894,w,.16,1.79,fiber);
      put(x,y+1.12,1.732,w,.067,.057,frame);
      put(x,y+.39,1.732,w,.031,.042,frame);
      for(let j=0;j<=13;j++)put(x+(j/13-.5)*w,y+.632,1.732,.027,.97,.032,frame);
      for(const dx of [-w/2,w/2])put(x+dx,y+1.12,.87,.04,.064,1.74,frame);
      if(index%3){
        const pos=x+(index%2?.36:-.31)*w;
        put(pos,y+.32,1.1,.47,.34,.46,index%4?concrete:frame);
        for(let j=0;j<4;j++)put(pos+.13*Math.sin(5*j),y+.53+.072*j,1.12+.094*Math.cos(j),.29,.27,.28,leaf);
      }
      if(index%4){
        put(x-.21,y+.62,1.12,.69,.12,.7,frame);
        put(x-.21,y+.809,.851,.69,.41,.108,fiber,.62);
        for(const j of [-.3,.3])put(x-.21+j,y+.37,1.15,.04,.42,.65,frame);
      }
    }
    return {window,balcony,put};
  }
  const west=facade(middle,z1);
  for(const side of [-1,1]){
    const end=facade(side===1?x1:x0,z1,side);
    const cornerX=side*(span-corner)/2;
    for(let j=0;j<5;j++){
      const y=base+level*(j+.54);
      west.window(cornerX,y,.54,corner-.44,2.11,5,j!==3);
      end.window(1.07,y,0,2.66,2.04,j>2?2:1,j!==3);
      end.window(4.36,y,0,1.63,j===4?1.99:.997,2,j===4);
      if(j===4)continue;
      end.window(6.96,y,0,1.68,.997,2);
      for(let i=0;i<4;i++)end.window(9.91+i*3.4,y,0,2.21,1.72,2,true);
    }
    // Four balcony levels face the lake, with smaller windows between bays.
    for(let j=0;j<4;j++){
      const floor=base+j*level,y=floor+level*.54;
      for(let i=0;i<2;i++){
        const u=side*(5.34+i*7.18);
        west.window(u,y-.1,0,5.59,2.23,4,false,.66);
        west.balcony(u,floor,6.2,5+i*3+j+side);
      }
      west.window(side*1.15,y,0,1.33,.94,2);
      west.window(side*8.93,y,0,1.16,.96,1);
    }
  }
  const rear=facade(middle,z0,0,-1);
  for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<4;j++)
    rear.window(s*(10.42+i*4.2),base+level*(j+.55),0,3.12,1.7,2,true);
  // The exposed returns on the landward bar also face the water.
  for(const y of [127,353]){
    const wall=facade(X(y),Z(917));
    for(let j=0;j<4;j++)for(let i=0;i<2;i++)
      wall.window((i+.5)*4.32,base+level*(j+.55),0,2.67,1.6,2,true);
  }
  const geometry=new T.BoxGeometry(1,1,1);
  const info=new Float32Array(parts.length*4);
  geometry.setAttribute('panel',new T.InstancedBufferAttribute(info,4));
  const material=new T.ShaderMaterial({
    uniforms:env,
    vertexShader:`
      attribute vec4 panel;
      varying vec3 wp,normalW;
      varying vec4 detail;
      varying vec2 st;
      void main(){
        wp=(instanceMatrix*vec4(position,1.)).xyz;
        normalW=normal;
        detail=panel;
        st=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:common+`
      varying vec3 normalW;
      varying vec4 detail;
      varying vec2 st;
      void main(){
        vec3 n=normalW;
        float mode=detail.x;
        float random=hash(detail.zw);
        vec3 eye=normalize(cameraPosition-wp);
        float facing=abs(dot(eye,n));
        float light=.704+.34*max(dot(n,sun),0.)+.17*n.y;
        float siding=1.-.073*smoothstep(.4,.5,abs(fract(wp.y/.197)-.5));
        vec3 paint=vec3(.943,.918,.854)*siding;
        if(mode==2.)paint=vec3(.106,.139,.16);
        if(mode==3.)paint=vec3(.794,.78,.706);
        if(mode==4.)paint=vec3(.392,.477,.557);
        if(mode==5.)paint=vec3(.628,.634,.642)*(.91+.16*hash(floor(wp.xz*9.)));
        if(mode==6.)paint=vec3(.188,.272,.136);
        vec3 c=paint*light*detail.y;
        float landing=fract((wp.y-4.785)/2.87);
        float under=1.-smoothstep(0.,.28,1.-landing);
        if(wp.z>-30.32&&wp.z<-30.12&&abs(wp.x+86.82)<15.8)c*=1.-.45*under;
        c*=1.-.33*exp(-abs(wp.y-4.77)*3.6);
        c*=mix(vec3(1.),vec3(.146,.176,.234),isNight);
        if(mode==1.){
          vec3 r=reflect(-eye,n);
          vec3 sky=environment(r,wp.y-lakeY);
          float shade=detail.y*(.77+.22*st.y);
          float fres=pow(1.-facing,3.);
          float drape=step(random,.43)*smoothstep(.32,.41,abs(st.x-.5));
          float blind=step(.7,random)*step(1.3-random,st.y);
          vec3 inside=mix(vec3(.058,.075,.084),vec3(.42,.395,.321),drape+blind*.72);
          vec3 day=mix(inside,sky*vec3(.72,.83,.814),.39+.44*fres+.11*random);
          float warm=step(.528,random);
          vec3 night=sky*.41+warm*vec3(.92,.648,.372)*(.61+.21*st.y+.14*drape);
          c=shade*mix(day,night,isNight);
        }
        float d=length(cameraPosition-wp);
        c=mix(c,vec3(.61,.704,.79)*(1.-.9*isNight),.035+.21*smoothstep(54.,300.,d));
        gl_FragColor=vec4(c,1.);
      }`
  });
  const mesh=new T.InstancedMesh(geometry,material,parts.length);
  parts.forEach(([x,y,z,w,h,d,style,shade],i)=>{
    mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
    info.set([style,shade,x+z,y],4*i);
  });
  mesh.name='North shore | Union Harbor west wing';
  mesh.userData.group=21;
  return mesh;
}
