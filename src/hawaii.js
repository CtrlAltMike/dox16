import * as T from 'three';

// Centre of the white top of the breakfast table, in world metres.
const tabletop=.78117889;
const center=new T.Vector3(-7.14146376,tabletop+1.97*.0254,-2.66913354);
const heading=2.14;

export function dishView(){
  const target=center.clone();
  const eye=new T.Vector3(0,.39,.405).applyAxisAngle(new T.Vector3(0,1,0),heading-.22).add(center);
  const m=new T.Matrix4().lookAt(eye,target,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(m).toArray(),.645];
}

const satin=`
  varying vec3 N,point;
  varying vec2 loc;
  uniform sampler2D grain;
  uniform float picked,isNight;
  void main(){
    vec3 wood=texture2D(grain,loc).rgb;
    vec3 n=normalize(N),v=normalize(-point);
    vec3 sky=normalize(vec3(-.64,.79,.39));
    vec3 windowLight=normalize(vec3(.76,.55,-.47));
    float diffuse=.5+.5*dot(sky,n);
    float gloss=pow(max(dot(n,normalize(v+sky)),0.),49.);
    float side=pow(max(dot(n,normalize(v+windowLight)),0.),65.);
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    vec3 c=wood*(.758+.361*diffuse+.044*picked+.108*max(dot(windowLight,n),0.));
    c+=vec3(1.,.976,.94)*(.113*gloss+.142*side+.045*edge);
    c*=mix(vec3(1.),vec3(.68,.55,.44),isNight*(1.-picked));
    gl_FragColor=vec4(c,1.);
  }`;

export function hawaii(geometry,grain,vertexShader,picked,isNight){
  grain.flipY=false;
  grain.anisotropy=8;
  const figure=new T.Mesh(geometry,new T.ShaderMaterial({
    vertexShader,fragmentShader:satin,uniforms:{grain:{value:grain},picked,isNight}
  }));
  figure.name='Family | Hawaii candy dish';
  figure.position.copy(center);
  figure.rotation.y=heading;
  const contact=new T.Mesh(new T.PlaneGeometry(.451,.396),new T.ShaderMaterial({
    vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;
      void main(){
        vec2 p=(st-.5)*vec2(.451,.396)-vec2(.002,-.004);
        float r=length(p/vec2(.073,.064));
        float shade=.59*(1.-smoothstep(.79,1.13,r))+.34*exp(-.88*r*r);
        vec2 q=p+vec2(-.019,.012);
        shade+=.16*exp(-2.*dot(q/vec2(.138,.107),q/vec2(.138,.107)));
        gl_FragColor=vec4(.082,.038,.015,min(.94,shade));
      }`,
    transparent:true,depthWrite:false
  }));
  contact.rotation.set(-Math.PI/2,heading,0,'YXZ');
  contact.position.set(center.x,tabletop+.00045,center.z);
  contact.renderOrder=1;
  return {figure,contact,title:'Hawaii candy dish',label:'candy dish',pickup:'Pick up dish',
    size:'12 × 8 in',frontTilt:.63,inspection:[.64,0,0,2.84,2.84],
    points:geometry.attributes.position,stride:4};
}
