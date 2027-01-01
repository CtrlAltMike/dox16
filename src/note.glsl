varying vec3 p;
varying vec3 n;
uniform sampler2D ink;
uniform float night;
uniform float lift;
uniform vec3 nib;
uniform vec3 axis;
uniform vec3 finish;
uniform float gold;

float noiseAt(vec2 q){
  vec3 v=fract(vec3(floor(q).xyx)*vec3(.11369,.13787,.16731));
  v+=dot(v,v.yzx+19.19);
  return fract((v.x+v.y)*v.z);
}

void main(){
  vec3 normal=normalize(n);
  vec3 light=normalize(vec3(-.54,.74,.88));
  vec3 color;
#ifdef FAIRY
  vec2 st=p.xy/vec2(165.,198.)+.5;
  vec3 inked=texture2D(ink,st).rgb;
  float shade=1.-.34*(1.-lift)-.14*(1.-normal.z)+.18*normal.y;
  color=inked*shade;
#elif defined(PAPER)
  vec2 st=p.xy/vec2(100.,114.)+.5;
  vec4 mark=texture2D(ink,st);
  float fiber=noiseAt(st*vec2(830.,950.))-.5;
  float pulp=noiseAt(st*vec2(1710.,560.))-.5;
  float soft=.87+.11*st.y-.052*st.x+.038*sin(4.*st.x+2.*st.y);
  color=vec3(.738,.874,.394)*soft+vec3(.071*fiber+.034*pulp);
  // The front edge shows stacked sheets rather than a solid green block.
  if(p.z<-.15){
    float rows=.5+.5*sin(31.4*p.z);
    color*=.73+.08*rows;
  }
  #ifdef LOOSE
  // Keep the writing legible when the full sheet occupies only a few
  // dozen pixels. The desk lighting stays fixed as the reader moves.
  color=mix(color,mark.rgb,min(1.,mark.a*1.44));
  color*=mix(.73+.14*st.y+.06*st.x,1.,lift);
  color*=mix(vec3(1.),vec3(.77,.73,.61),night*(1.-lift));
  #else
  if(p.z>-.01)color=mix(color,mark.rgb,mark.a);
  color*=.58+.59*max(0.,dot(light,normal));
  // Project the shaft from its actual height. The tip is sharp and the
  // shadow fans out as the barrel rises from the sheet.
  vec2 slope=vec2(.47,-.68);
  vec2 ray=axis.xy+axis.z*slope;
  vec2 delta=p.xy-nib.xy-slope*nib.z;
  float along=clamp(dot(delta,ray)/max(.01,dot(ray,ray)),0.,144.);
  float high=max(0.,nib.z+axis.z*along);
  float radius=min(.58+along*.33,5.6);
  float blur=1.2+high*.52;
  float width=length(delta-ray*along);
  float shade=(1.-smoothstep(max(0.,radius-blur),radius+blur,width))*radius/(radius+.56*blur);
  float contact=exp(-length(p.xy-nib.xy)*.72-.44*nib.z);
  color*=1.-.41*shade-.39*contact;
  #endif
#else
  // Long window reflections follow the round lacquer and brass as it tilts.
  vec3 r=reflect(vec3(0.,0.,-1.),normal);
  float diffuse=max(0.,dot(normal,light));
  float rim=1.-abs(normal.z);
  float band=smoothstep(.74,.99,dot(r,normalize(vec3(-.47,.81,.34))));
  float shine=pow(max(0.,dot(r,light)),24.);
  float edge=smoothstep(.56,.83,r.y)*.43+.24*pow(rim,2.);
  color=finish*(.48+.67*diffuse)+vec3(.82,.91,1.)*(.26*band+.34*shine+.25*edge);
  if(gold>.5){
    float stripe=sin(7.*r.y+2.*r.x);
    color=vec3(.94,.658,.275)*(.64+.24*diffuse+.18*stripe+.16*r.x);
    color+=vec3(1.,.947,.72)*(.45*band+.82*shine+.55*edge);
  }
#endif
  gl_FragColor=vec4(color*mix(vec3(1.),vec3(.98,.845,.699),night),1.);
}
