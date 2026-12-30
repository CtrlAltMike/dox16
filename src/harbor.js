import * as T from 'three';
import common from './boat.glsl';
import surface from './harbor.glsl';

// Four levels over the service floor and the two raised corners visible
// through the round window. All three bars sit on the original pile deck.
const wall=0,pane=1,sash=2,trim=3,metal=4,roof=5,concrete=6,screen=7,wood=8,
      green=9,pot=10,linen=11,iron=12,lamp=13,cedar=14,vent=15,glazing=16,
      brick=17,copper=18,door=19,buoy=20;
const base=4.785,level=2.87,cap=base+4*level;
const west={x0:-108.252,x1:-65.393,z0:-52.15,z1:-30.258};
const neck={x0:-95,x1:-78.41,z0:-69.78,z1:-52.15};
const east={x0:-104.45,x1:-69.31,z0:-79.8,z1:-69.78};

export function unionHarbor(env){
  let seed=223516;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const blocks=[],round=[],bush=[],clear=[];
  function add(list,x,y,z,w,h,d,kind,shade,rot){
    const m=new T.Matrix4();
    m.compose(new T.Vector3(x,y,z),rot||new T.Quaternion(),new T.Vector3(w,h,d));
    list.push([m,kind,shade,random(),random()]);
  }
  function box(x,y,z,w,h,d,kind,shade=1){
    add(kind===glazing?clear:blocks,x,y,z,w,h,d,kind,shade);
  }
  function pipe(a,b,r,kind,shade=1){
    const axis=b.clone().sub(a),len=axis.length(),p=a.clone().lerp(b,.5);
    const spin=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
    add(round,p.x,p.y,p.z,r,len,r,kind,shade,spin);
  }

  // Each local coordinate system is measured across a wall, up and outward.
  function facade(x,z,side=0,forward=1){
    const point=(u,y,v)=>side?new T.Vector3(x+v*side,y,z-u):new T.Vector3(x+u,y,z+v*forward);
    const put=(u,y,v,w,h,d,kind,shade)=>{
      if(side)box(x+v*side,y,z-u,d,h,w,kind,shade);
      else box(x+u,y,z+v*forward,w,h,d,kind,shade);
    };
    const bar=(a,b,r,kind=iron,shade=1)=>pipe(point(...a),point(...b),r,kind,shade);
    function window(u,y,v,w,h,count,transom=false,brightness=1){
      // The dark reveal sits behind an outer aluminium frame. The glass
      // is inset, with a projecting drip sill and a shallow metal head.
      put(u,y,v+.002,w+.102,h+.111,.024,sash,.59);
      put(u,y,v+.049,w,h,.025,pane,brightness);
      for(const s of [-1,1]){
        put(u+s*(w/2+.016),y,v+.072,.049,h+.063,.109,sash);
        put(u,y+s*(h/2+.013),v+.079,w+.088,.04,.111,sash);
      }
      put(u,y-h/2-.071,v+.068,w+.17,.054,.167,trim,.93);
      put(u,y+h/2+.071,v+.058,w+.13,.025,.132,metal,.88);
      for(let j=1;j<count;j++){
        put(u+(j/count-.5)*w,y,v+.074,.04,h,.062,sash);
      }
      if(transom)put(u,y-.297*h,v+.076,w,.046,.065,sash,.92);
    }
    function planter(u,y,v,h,r){
      const center=point(u,y+.135,v);
      const tone=.62+.56*random();
      add(round,center.x,y+.156,center.z,r,.31,r,random()<.47?pot:concrete,tone);
      add(round,center.x,y+.291,center.z,r+.024,.052,r+.024,pot,tone);
      if(h>.78)bar([u,y+.3,v],[u,y+h*.94,v],.032,cedar);
      const heightBias=.78+.22*Math.sin(u*11.8+y);
      for(let i=0;i<12;i++){
        const angle=i*2.4,dist=(.17+random()*.96)*r;
        const s=.092+r*(.27+random()*.56);
        add(bush,center.x+Math.sin(angle)*dist*1.26,y+.28+h*(.19+.83*random())*heightBias,center.z+Math.cos(angle)*dist,
            s,s*(.69+.91*random()),s,green,.56+random()*.95);
      }
    }
    function chair(u,y,v,kind){
      put(u,y+.37,v,.61,.11,.56,kind);
      put(u,y+.63,v-.25,.59,.47,.092,kind,.94);
      for(const s of [-1,1]){
        put(u+.272*s,y+.54,v,.053,.047,.55,iron);
        for(const j of [-1,1])put(u+.27*s,y+.285,v+.21*j,.036,.55,.037,iron);
      }
    }
    function balcony(u,y,w,index){
      const half=w*.5;
      put(u,y+.022,.846,w,.146,1.87,concrete);
      put(u,y+.046,1.782,w+.024,.179,.083,trim);
      put(u,y-.072,1.701,w-.012,.069,.128,sash);
      // Projecting decks, with clear wind screens in individual bays.
      for(const offset of [-half,half]){
        put(u+offset,y+.046,.85,.087,.17,1.86,trim);
        put(u+offset,y+1.146,.899,.053,.059,1.78,sash);
        put(u+offset,y+.242,.899,.043,.048,1.78,sash);
        put(u+offset,y+.687,.918,.014,.86,1.68,glazing);
        put(u+offset,y+.617,.06,.057,1.08,.064,sash);
      }
      for(const h of [1.146,.242])put(u,y+h,1.776,w+.042,.054,.065,sash);
      const bays=Math.ceil(w/1.47);
      for(let j=0;j<=bays;j++){
        put(u+(j/bays-.5)*w,y+.618,1.772,.047,1.064,.048,sash);
        if(j<bays)put(u+((j+.5)/bays-.5)*w,y+.691,1.772,w/bays-.067,.858,.016,glazing);
      }
      const s=index%2?1:-1;
      if(index%5!==1)planter(u+s*(half-.54),y+.107,1.23,.29+.83*random(),.19+.103*random());
      if(index%4===2)planter(u+s*(half-1.25),y+.107,1.28,.22,.17);
      if(index%4!==0){
        const fabric=[linen,brick,iron,linen,wood][index%5];
        const pos=u-s*(.33+.21*Math.sin(index*5.73));
        chair(pos-.82,y+.11,.84,fabric);
        if(index%3)chair(pos+.82,y+.11,.84,fabric);
        bar([pos,y+.09,1.05],[pos,y+.72,1.05],.041);
        const p=point(pos,y+.77,1.05);
        add(round,p.x,p.y,p.z,.394,.067,.394,wood,1.);
      }
      if(index%3===0){
        const pos=u-s*(half-.78);
        put(pos,y+.82,.96,.85,.39,.54,iron);
        put(pos,y+.62,.96,1.11,.06,.58,metal);
        for(const dx of [-.3,.3])put(pos+dx,y+.37,.96,.067,.57,.47,sash);
      }
      if(index===2||index===13){
        const dx=index===2?-.61:1.34;
        put(u+dx,y+.904,1.819,.86,.52,.048,index===2?brick:linen,.85);
        put(u+dx,y+1.035,1.85,.86,.063,.023,index===2?linen:iron);
      }
    }
    function service(u,w,kind,face=0){
      const y=3.507;
      put(u,y,face+.013,w+.11,1.935,.047,iron);
      put(u,y,face+.044,w,1.822,.035,kind,.82+random()*.21);
      for(const s of [-1,1]){
        put(u+s*(w*.5+.065),y,face+.093,.105,2.056,.2,trim,.84);
        put(u,y+s*.958,face+.093,w+.234,.096,.191,trim,.92);
      }
      if(kind===door){
        put(u,y,face+.091,.027,1.822,.065,trim,.87);
        put(u-.097,y-.103,face+.136,.044,.22,.062,metal);
        put(u+.097,y-.103,face+.136,.044,.22,.062,metal);
      }else if(kind===screen){
        for(const dx of [-.25,0,.25])put(u+dx*w,y,face+.116,.041,1.82,.074,trim,.81);
      }else{
        for(const dy of [-.525,0,.52])put(u,y+dy,face+.105,w,.064,.113,trim,.81);
      }
    }
    // Galvanized ladder with safety hoops, stiles and wall brackets.
    function ladder(u,v,lo,hi,cage){
      for(const s of [-1,1]){
        const q=u+.316*s;
        bar([q,lo,v+.36],[q,hi+.892,v+.36],.035,metal);
        bar([q,hi+.892,v+.36],[q,hi+.892,v-.13],.035,metal);
        bar([q,hi+.892,v-.13],[q,hi,v-.13],.035,metal);
        for(let h=lo+.2;h<hi;h+=1.56)bar([q,h,v],[q,h,v+.36],.024,metal);
      }
      for(let h=lo+.13;h<hi;h+=.306)bar([u-.31,h,v+.36],[u+.31,h,v+.36],.021,metal);
      if(!cage)return;
      const hoop=(i,h)=>[u+.44*Math.cos(i*Math.PI/8),h,v+.31+.78*Math.sin(i*Math.PI/8)];
      for(let j=0;j<=8;j++){
        if(j%2===0)bar(hoop(j,lo+2.21),hoop(j,hi+.526),.017,sash);
        if(j<8)for(let h=lo+2.21;h<hi+.63;h+=1.28)bar(hoop(j,h),hoop(j+1,h),.023,metal);
      }
    }
    return {window,put,bar,service,balcony,ladder,planter};
  }

  function parapet(x,z,w,d,h,rise,step=0){
    const top=h+rise;
    // Stop the lower parapet at the two corner towers.
    function fascia(y,width,height,depth,kind,shade){
      box(x,y,z-step/2,width,height,depth-step,kind,shade);
      if(step)box(x,y,z+(depth-step)/2-.01,w-10.5,height,step+.02,kind,shade);
    }
    fascia(h+.061,w+.264,.117,d+.26,iron);
    fascia(h+rise*.5+.013,w+.23,rise-.077,d+.226,metal);
    fascia(top+.021,w+.322,.086,d+.323,trim,.91);
    fascia(top+.074,w-.145,.028,d-.146,roof);
    for(const s of [-1,1]){
      box(x,top+.14,z+s*(d*.5+.036),step&&s>0?w-10.5:w+.26,.18,.194,metal);
      box(x+s*(w*.5+.036),top+.14,z-step/2,.194,.18,d+.23-step,metal);
    }
    return top+.12;
  }
  function building({x0,x1,z0,z1},main){
    const x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0;
    const ground=2.196;
    box(x,(base+ground)/2,z,w-.7,base-ground,d-.7,concrete);
    box(x,(cap+base)/2,z,w,cap-base,d,wall);
    box(x,base+.008,z,w+.286,.213,d+.275,trim);
    box(x,base-.121,z,w+.16,.096,d+.16,sash,.75);
    const top=parapet(x,z,w,d,cap,main?.602:.475,main?5.68:0);
    const lake=facade(x,z1),back=facade(x,z0,0,-1);
    const corner=5.26;
    for(const s of [-1,1]){
      const end=facade(s>0?x1:x0,z1,s);
      const cornerU=s*(w-corner)/2;
      if(main){
        const tx=x+cornerU,tz=z1-2.52,peak=cap+level;
        box(tx,(peak+base)/2,tz,corner,peak-base,6.14,wall);
        box(tx,base+.016,tz,corner+.22,.197,6.35,trim);
        parapet(tx,tz,corner,6.14,peak,.855);
        const inner=facade(tx-s*corner/2,z1,-s);
        // Corner returns and two stacks of narrow bathroom windows.
        for(let j=0;j<5;j++){
          const y=base+level*(j+.536);
          lake.window(cornerU,y,.552,corner-.364,2.14,5,j!==3);
          end.window(1.05,y,0,2.707,2.105,2,j!==3);
          end.window(4.346,y+.06,0,1.633,j===4?1.925:1.01,2,j===4);
          if(j===4){inner.window(2.922,y,0,2.08,1.81,2);continue;}
          end.window(6.87,y+.06,0,1.622,1.01,2);
          for(let i=0;i<4;i++)end.window(9.921+i*3.384,y,0,2.24,1.764,2,true);
        }
        lake.ladder(s*15.74,0,2.294,top,true);
        for(const [u,style] of [[2.108,door],[5.61,vent],[9.11,door],[12.61,screen],[16.11,screen],[19.61,vent]])
          end.service(u,3.067,style,-.347);
        end.bar([.03,2.312,-.109],[.03,base,-.109],.067,copper);
      }else{
        const count=Math.floor(d/3.32);
        for(let i=0;i<count;i++){
          const u=(i+.5)*d/count;
          const slider=d>12&&i===2&&s>0;
          for(let j=0;j<4;j++)end.window(u,base+level*j+(slider?1.34:1.55),0,slider?2.92:2.16,slider?2.28:1.76,2,!slider);
          end.service(u,d/count-.58,i%2?vent:screen,-.347);
        }
      }
      // Keep the transverse bar clear of windows where the wings intersect.
      if(d<12)for(let i=0;i<2;i++){
        const u=s*(w/2-2.38-i*4.43);
        for(let j=0;j<4;j++)lake.window(u,base+level*(j+.54),0,2.68,1.885,2,true);
        lake.service(u,3.74,screen,-.347);
      }
      if(main||d<12){
        const count=main?3:4;
        for(let i=0;i<count;i++){
          const u=s*(w/2-2.275-i*4.295);
          for(let j=0;j<4;j++)back.window(u,base+level*(j+.54),0,2.88,1.778,3,true);
          back.service(u,3.29,screen,-.347);
        }
      }
      for(const u of [main?2.979:.274,d-.27]){
        end.bar([u,base,.091],[u,cap,.091],.066,trim,.82);
        for(let j=0;j<4;j++)end.put(u,base+.48+level*j,.102,.164,.047,.153,sash);
      }
    }
    if(main){
      for(let j=0;j<4;j++){
        const floor=base+j*level;
        for(const s of [-1,1]){
          for(let i=0;i<2;i++){
            const u=s*(5.25+i*7.069);
            lake.window(u,floor+1.39,0,5.61,2.304,4,false,.77);
            lake.balcony(u,floor,5.984,4*j+2*i+(s>0?1:0));
            lake.put(u-2.989,floor+1.751,.104,.116,.268,.114,lamp);
          }
          lake.window(s*1.034,floor+1.61,0,1.225,1.023,2);
          lake.window(s*8.782,floor+1.61,0,.905,.995,1);
        }
      }
      for(let i=-5;i<=5;i++)lake.service(i*3.779,3.33,Math.abs(i)<3?screen:Math.abs(i)===4?door:vent,-.35);
      for(const u of [-20.409,-13.08,-5.87,5.53,13.43,20.648]){
        lake.put(u,3.5,-.2,.289,2.52,.392,concrete);
      }
    }
    // Gravel, pipe boots, low skylights, mechanical penthouses and fan curbs.
    const units=main?[[-9.18,6.09,5.44,5.65],[8.92,5.96,6.4,5.17],[-1.1,-1.22,4.8,4.68]]:[[1.85,0,3.88,3.73]];
    for(const [a,b,l,k] of units){
      box(x+a,top+.625,z+b,l,1.255,k,wall,.94);
      box(x+a,top+1.305,z+b,l+.26,.158,k+.26,metal);
      box(x+a,top+1.39,z+b,l-.064,.055,k-.064,roof,.87);
      box(x+a,top+.58,z+b+k*.5,l*.72,.774,.082,vent,.64);
    }
    for(let i=0;i<Math.floor(w/5.7);i++)for(let j=0;j<Math.floor(d/6.15);j++){
      const a=(i+.5)*w/Math.floor(w/5.7)-w/2,b=(j+.5)*d/Math.floor(d/6.15)-d/2;
      if((main&&Math.abs(a)>15.8&&b>4)||units.some(([u,v,l,k])=>Math.abs(a-u)<l*.5+1.12&&Math.abs(b-v)<k*.5+1.12))continue;
      box(x+a,top+.014,z+b,1.58,.095,1.472,iron);
      box(x+a,top+.146,z+b,1.255,.233,1.23,trim);
      box(x+a,top+.275,z+b,1.12,.063,1.09,sash);
      box(x+a,top+.335,z+b,.97,.058,.92,pane,.87);
      if(random()<.58)pipe(new T.Vector3(x+a-1.28,top,z+b),new T.Vector3(x+a-1.28,top+.408,z+b),.107,metal);
    }
  }
  building(west,true);
  building(neck,false);
  building(east,false);
  // A narrower stack opens onto the sheltered courtyard between wings.
  const court=facade(neck.x1,neck.z1,1);
  for(let j=0;j<4;j++)court.balcony(8.815,base+level*j,4.28,18+j);
  // Lower wharf. New timbers follow the retained grid of original piles.
  const south=facade(west.x1,west.z1,1);
  for(let i=0;i<10;i++){
    const u=i*4.68+.05;
    south.put(u,1.711,1.068,4.686,.238,.295,cedar,.75);
    south.put(u,1.51,.7,.42,.34,2.28,cedar,.69);
    if(i%3===0){
      south.put(u,2.355,1.819,.162,.34,.179,iron);
      south.put(u,2.583,1.819,.164,.135,.188,lamp);
      south.put(u,2.666,1.819,.208,.053,.227,iron);
    }
    if(i%2===0){
      south.put(u,2.532,1.243,.478,.688,.433,concrete);
      south.put(u,2.892,1.243,.532,.064,.487,metal);
      south.put(u,2.66,1.471,.192,.127,.022,sash);
    }
  }
  south.ladder(5.16,2.258,-.77,2.32,false);
  south.ladder(31.08,2.258,-.77,2.32,false);
  for(const u of [1.94,7.51,25.16,29.04,33.5,38.95])south.planter(u,2.197,1.06,.39+random()*1.06,.31);
  for(const x of [-106.31,-99.8,-94.35,-87.26,-79.81,-71.53,-66.43]){
    box(x,1.659,-29.09,.369,.25,1.77,cedar);
  }
  // Lifebuoys on the handrail, with four white bands.
  function ring(face,u,v){
    const arc=i=>[u+.288*Math.cos(i*Math.PI/12),2.867+.288*Math.sin(i*Math.PI/12),v];
    for(let i=0;i<24;i++)face.bar(arc(i-.56),arc(i+.56),.068,i%6===0?linen:buoy);
    face.put(u,2.752,v-.093,.044,1.1,.047,iron);
  }
  ring(south,12.48,2.117);
  ring(facade(-86.82,west.z1),8.67,2.271);

  // Share material code and the dedicated afternoon shadow map across batches.
  const uniforms={...env,sunDepth:env.harborDepth,sunVP:env.harborVP};
  const vertexShader=`
    attribute vec4 panel;
    varying vec3 wp,normalW,span;
    flat varying vec4 detail;
    varying vec2 st;
    void main(){
      wp=(instanceMatrix*vec4(position,1.)).xyz;
      mat3 a=mat3(instanceMatrix);
      span=vec3(length(a[0]),length(a[1]),length(a[2]));
      normalW=normalize(a*(normal/(span*span)));
      detail=panel;
      st=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
    }`;
  function batch(parts,geometry,name,transparent=false){
    const info=new Float32Array(parts.length*4);
    geometry.setAttribute('panel',new T.InstancedBufferAttribute(info,4));
    const material=new T.ShaderMaterial({
      uniforms,vertexShader,fragmentShader:common+surface,transparent,depthWrite:!transparent
    });
    const mesh=new T.InstancedMesh(geometry,material,parts.length);
    parts.forEach(([matrix,kind,shade,r1,r2],i)=>{
      mesh.setMatrixAt(i,matrix);
      info.set([kind,shade,r1,r2],i*4);
    });
    mesh.name='North shore | Union Harbor '+name;
    mesh.userData.group=21;
    return mesh;
  }
  return [batch(blocks,new T.BoxGeometry(),'buildings'),
          batch(round,new T.CylinderGeometry(1,1,1,9),'metalwork and pots'),
          batch(bush,new T.IcosahedronGeometry(1,0),'plantings'),
          batch(clear,new T.BoxGeometry(),'balcony glass',true)];
}
