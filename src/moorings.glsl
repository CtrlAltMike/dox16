uniform highp sampler2DShadow harborDepth;
uniform mat4 harborVP;
varying vec3 paint,face;
varying float kind;
void main(){
  if(wp.y<lakeY-.001)discard;
  vec3 e=normalize(cameraPosition-wp);
  vec3 n=normalize(face);
  if(dot(n,e)<0.)n=-n;
  float incidence=sat(dot(e,n));
  float rim=pow(1.-incidence,4.);
  vec3 r=reflect(-e,n);
  // The marina atlas covers ~39 mm per texel. Offset grazing receivers
  // far enough that neighbouring filter taps don't stripe the hull.
  float bias=mix(.059,.018,smoothstep(.14,.81,abs(dot(n,sun))));
  float sunlit=wp.x< -40.?shadowAt(harborDepth,harborVP,wp+bias*n,n):sunlightAt(wp,n);
  float direct=sat(dot(sun,n))*sunlit;
  float depth=wp.y-lakeY;
  float glint=pow(sat(dot(normalize(e+sun),n)),92.)*sunlit;
  vec3 colour=paint*(vec3(.602,.679,.745)+.154*n.y+direct*vec3(.451,.386,.298));
  colour*=mix(vec3(.742,.791,.842),vec3(1.),sunlit);
  float fleck=skyGrain(vec2(wp.x+wp.z,wp.y)*91.)-.5;
  colour*=1.+.056*fleck;
  if(kind< -1.5){
     r.y+=.009*sin(wp.x*4.+wp.z*3.+wp.y*4.);
     vec3 reflection=environment(r,depth);
     reflection=mix(reflection,vec3(.13,.217,.289),smoothstep(.02,.22,-r.y));
     if(kind> -2.5){
       // Smoke tinted acrylic, bright sky along the upper edge.
       float tint=.83+.17*sin(2.415*wp.y+.281*(wp.x+wp.z));
       colour=mix(paint*.38,reflection*vec3(.69,.85,.97),.39+.49*rim)*tint;
       colour*=.71+.29*sunlit;
       colour+=.65*glint+.041*sat(n.y*5.);
     }else if(kind> -3.5){
       colour=reflection*.87+.158+glint+.147*exp(-21.*abs(r.y-.21));
     }else if(kind> -4.5){
       colour=mix(colour,reflection,.097+.56*rim);
       colour+=.39*glint+.069*exp(-19.*abs(r.y-.07));
       float scatter=skyGrain(wp.xz*8.)+sin(depth*18.+4.*wp.x+wp.z*3.);
       colour+=vec3(.052,.088,.102)*(.87+.44*scatter)*exp(-2.5*depth);
     }else{
       vec2 board=vec2(wp.x+wp.z,wp.y*9.);
       colour*=.88+.152*skyGrain(board*16.)+.072*fleck;
     }
  }
  colour*=mix(.68,1.,smoothstep(0.,.45,depth));
  colour*=mix(vec3(1.),vec3(.108,.148,.202),isNight);
  colour=mix(colour,vec3(.61,.704,.79)*(1.-.902*isNight),.12*smoothstep(8.,162.,distance(wp,cameraPosition)));
  if(secondary>2.5)colour=.5*pow(max(colour,vec3(.001)),vec3(1.1));
  gl_FragColor=vec4(colour,1.);
}
