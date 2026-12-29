import * as T from 'three';

const inch=.0254, desk=3.52852;
const center=new T.Vector3(-1.331,desk+4*inch,-8.642);

export function schoolProjectView(){
  const eye=new T.Vector3(-1.411,3.756,-8.141);
  const aim=center.clone().add(new T.Vector3(-.014,.004,-.008));
  const m=new T.Matrix4().lookAt(eye,aim,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(m).toArray(),.644];
}

// The atlas holds the four views' paint in display colour. The fabric stays
// matte while the two metallic pigments pick up a moving highlight.
const finish=`
  varying vec3 N,point;
  varying vec2 loc;
  uniform sampler2D grain;
  uniform float picked,isNight;
  void main(){
    vec3 ink=texture2D(grain,loc).rgb;
    vec3 n=normalize(N),view=normalize(-point);
    vec3 key=normalize(vec3(-.55,.78,.6));
    float soft=clamp(dot(n,key)*.5+.5,0.,1.);
    float sheen=pow(max(dot(n,normalize(view+key)),0.),31.);
    float edge=pow(1.-clamp(dot(n,view),0.,1.),3.);
    float metal=smoothstep(.24,.67,ink.r);
    float copper=smoothstep(.04,.27,ink.r-ink.b);
    vec3 glint=mix(vec3(.92,.96,1.),vec3(1.,.69,.44),copper);
    vec3 color=ink*(.83+.22*soft+.073*picked);
    color+=.018*edge+metal*glint*(.144*sheen+.063*edge);
    color*=mix(vec3(1.),vec3(.77,.61,.48),isNight*(1.-picked));
    gl_FragColor=vec4(color,1.);
  }`;

export function schoolProject(geometry,grain,vertexShader,picked,isNight){
  grain.flipY=false;
  grain.anisotropy=8;
  const figure=new T.Mesh(geometry,new T.ShaderMaterial({
    vertexShader,fragmentShader:finish,uniforms:{grain:{value:grain},picked,isNight}
  }));
  figure.name='Office bedroom | School project';
  figure.position.copy(center);
  figure.rotation.y=-.135;
  const contact=new T.Mesh(new T.PlaneGeometry(.175,.175),new T.ShaderMaterial({
    vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*.175;
        vec2 d=abs(p)-.045;
        float base=length(max(d,0.));
        float shade=.56*exp(-base*base*19000.)+.19*exp(-dot(p,p)*332.);
        gl_FragColor=vec4(.085,.052,.036,shade);
      }`,
    transparent:true,depthWrite:false
  }));
  contact.rotation.set(-Math.PI/2,figure.rotation.y,0,'YXZ');
  contact.position.set(center.x,desk+.00035,center.z);
  contact.renderOrder=1;
  // Start inspection at the angle and distance of the first photograph.
  return {figure,contact,title:'School project',label:'sculpture',pickup:'Pick up sculpture',
    size:'8 in tall',frontTilt:.323,inspection:[.22429,-.01358,-.00313,1.12,1.12],points:geometry.attributes.position,stride:5};
}
