import * as T from 'three';

// The house uses its own baked lighting. These loose objects also need a
// soft key and edge light in the inspection scene as they turn in the hand.
export function finish(picked,night){
  return (color,gloss=0,map=null)=>new T.ShaderMaterial({
    uniforms:{picked,night,base:{value:new T.Color(color).convertLinearToSRGB()},print:{value:map},gloss:{value:gloss}},
    side:T.DoubleSide,defines:map?{PRINT:1}:{},
    vertexShader:`
      varying vec3 p,n,local;
      varying vec2 st;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        p=eye.xyz;n=normalMatrix*normal;local=position*1000.;st=uv;
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying vec3 p,n,local;
      varying vec2 st;
      uniform float picked,night,gloss;
      uniform vec3 base;
      uniform sampler2D print;
      float noise(vec3 p){
        vec3 a=fract(p*.1031);
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      void main(){
        vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
        vec3 V=normalize(-p),L=normalize(vec3(-.54,.74,.53));
        float soft=max(0.,.24+.76*dot(L,N));
        float edge=max(0.,dot(N,normalize(vec3(.7,.4,-.6))));
        float rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
        float spec=max(0.,dot(N,normalize(L+V)));
        vec3 c=base;
        float d=length(fwidth(local));
        float grit=(noise(floor(local*4.))-.5)*(1.-smoothstep(.26,.96,d));
        if(gloss<0.){
          float twill=sin(19.*(local.x+local.y+.52*local.z));
          float nap=.063*grit+.012*twill*(1.-smoothstep(.12,.52,d));
          c+=nap+.006*sin(local.y*.31+.25*local.x+sin(local.z*.42));
          c+=.048*max(0.,grit-.21);
          c+=.05*pow(spec,9.)+.055*rim;
        }
        #ifdef PRINT
          vec4 t=texture2D(print,st);
          if(gloss<0.){
            float silk=.83+.21*sin(local.x*12.+local.y*3.)*(1.-smoothstep(.35,.95,d));
            t.rgb*=silk+.21*pow(spec,5.)+.33*grit;
            if(!gl_FrontFacing)t.rgb*=.25;
          }
          c=mix(c,t.rgb,t.a);
        #endif
        c*=.55+.47*soft+.24*edge+.07*picked;
        if(gloss>0.){
          c+=gloss*(.49*pow(spec,39.)+.19*rim);
          c+=.058*grit;
          if(gloss>.6){
            vec3 r=reflect(-V,N);
            c*=.38+.51*smoothstep(-.18,.22,r.y);
            c+=.44*exp(-23.*abs(r.y-.48))+.085*grit;
          }
        }
        gl_FragColor=vec4(c*mix(vec3(1.),vec3(.72,.54,.38),night*(1.-picked)),1.);
      }`
  });
}
export function design(w,h,paint){
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  paint(canvas.getContext('2d'));
  const map=new T.CanvasTexture(canvas);
  map.anisotropy=4;
  return map;
}
export function surface(nx,ny,point){
  const positions=[],uv=[],indices=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const u=i/nx,v=j/ny,[x,y,z,s=u,t=v]=point(u,v);
    positions.push(x,y,z);uv.push(s,t);
    if(i&&j){
      const a=j*(nx+1)+i;
      indices.push(a-nx-2,a-nx-1,a,a-nx-2,a,a-1);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
export function cushionItem(figure,x,z,y,angle,w,h,shadow){
  const contact=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st; void main(){
      st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying vec2 st;
      float shade(vec2 center,vec2 size){
        float d=length((st-center)/size);
        return .42*(1.-smoothstep(.68,1.15,d))+.45*exp(-1.25*d*d);
      }
      void main(){gl_FragColor=vec4(.064,.037,.022,min(.84,${shadow}));}`
  }));
  contact.renderOrder=1;
  contact.rotation.set(-Math.PI/2,angle,0,'YXZ');
  contact.position.set(x,.4969,z);
  figure.position.set(x,y,z);
  figure.rotation.y=angle;
  // A sparse local silhouette is enough to frame the inspection lens.
  const points=[],p=new T.Vector3();
  for(const mesh of figure.children){
    mesh.updateMatrix();
    const v=mesh.geometry.attributes.position;
    for(let i=0;i<v.count;i+=11)points.push(...p.fromBufferAttribute(v,i).applyMatrix4(mesh.matrix));
  }
  return {figure,contact,stride:1,points:new T.Float32BufferAttribute(points,3)};
}
