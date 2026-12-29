import * as T from 'three';

// Right end as seen from the bench, with the beak turned toward the keys.
const lid=1.12045133;
const center=new T.Vector3(-2.966,lid+4*.0254,-4.135);
export function belizeView(){
  const eye=new T.Vector3(-2.798,1.277,-3.633);
  const aim=center.clone().add(new T.Vector3(-.009,.002,.005));
  const m=new T.Matrix4().lookAt(eye,aim,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(m).toArray(),.626];
}

const polish=`
  varying vec3 N,point;
  varying vec2 loc;
  uniform sampler2D grain;
  uniform float picked,isNight;
  void main(){
    vec3 wood=texture2D(grain,loc).rgb;
    vec3 n=normalize(N),v=normalize(-point);
    vec3 key=normalize(vec3(-.52,.68,.62));
    vec3 rim=normalize(vec3(.87,.41,-.19));
    float soft=.5+.5*dot(n,key);
    float reflection=pow(max(dot(n,normalize(v+key)),0.),69.);
    float edge=pow(max(dot(n,normalize(v+rim)),0.),89.);
    float wax=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 light=wood*(.815+.25*soft+.084*picked);
    light+=vec3(1.,.96,.89)*(.109*reflection+.14*edge+.047*wax);
    // A small, sharper catchlight on the inset eyes.
    float bead=1.-smoothstep(.078,.162,wood.r);
    light+=bead*(.4*pow(reflection,2.)+.31*pow(edge,2.));
    light*=mix(vec3(1.),vec3(.74,.58,.46),isNight*(1.-picked));
    gl_FragColor=vec4(light,1.);
  }`;

export function belize(geometry,grain,vertexShader,picked,isNight){
  grain.flipY=false;
  grain.anisotropy=8;
  const figure=new T.Mesh(geometry,new T.ShaderMaterial({
    vertexShader,fragmentShader:polish,uniforms:{grain:{value:grain},picked,isNight}
  }));
  figure.name='Family | Belize keepsake';
  figure.position.copy(center);
  figure.rotation.y=-.69;
  const contact=new T.Mesh(new T.PlaneGeometry(.158,.158),new T.ShaderMaterial({
    vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*.158;
        float r=length(p/vec2(.029,.037));
        float shade=.62*(1.-smoothstep(.8,1.23,r))+.26*exp(-r*r*.81);
        gl_FragColor=vec4(.046,.019,.007,shade);
      }`,
    transparent:true,depthWrite:false
  }));
  contact.rotation.set(-Math.PI/2,figure.rotation.y,0,'YXZ');
  contact.position.set(center.x,lid+.00045,center.z);
  contact.renderOrder=1;
  return {figure,contact,title:'Belize keepsake',label:'carved bird',pickup:'Pick up bird',
    size:'8 in tall',initialTurn:-1.03,inspection:[.39,0,0,1.97,1.97],
    points:geometry.attributes.position,stride:5};
}
