varying vec3 p,N,col,eye;
varying vec2 coord;
uniform highp sampler3D probes;
uniform vec3 gridLow,gridSpan;
uniform sampler2D printMap,woodGrain,fabric,motifs;
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunView;
uniform vec3 sunDir;
uniform float night;
float sunlit(vec3 n){
  // Compare each offset sample at the receiving plane's depth. Using
  // the centre depth across the filter leaves parallel bands in sunlight.
  vec3 q=.5+.5*(sunView*vec4(p,1.)).xyz;
  vec3 plane=cross(dFdx(q),dFdy(q));
  vec2 slope=clamp(-plane.xy*sign(plane.z)/max(1e-12,abs(plane.z)),vec2(-2.),vec2(2.));
  q+=.0025*(sunView*vec4(n,0.)).xyz;
  q.z-=.00015;
  if(any(greaterThan(abs(q.xy-.5),vec2(.499))))return 0.;
  vec2 d=vec2(.39,.68)/vec2(textureSize(sunDepth,0));
  float sum=0.;
  for(int i=0;i<8;i++){
    sum+=texture(sunDepth,q+vec3(d,dot(d,slope)));
    d=mat2(-.78,.72,-.72,-.78)*d;
  }
  return sum*.125;
}
// Local box projection of the ports in the brushed hardware and varnish.
// Giving the steel a band of real window light keeps the overhead rails round.
float port(vec3 dir,float blur){
   float side=dir.z<0.?-1.:1.;
   vec3 hit=p+dir*(1.55*side-p.z)*side/max(.0001,abs(dir.z));
   vec2 q=abs(vec2(mod(hit.x+.53,1.06)-.53,hit.y-1.61))-vec2(.37,.145);
   float edge=max(abs(hit.x)-2.55,max(q.x,q.y));
   return 1.-smoothstep(-blur,blur,edge);
}
// The motifs repeat along the transverse berth and wrap down over the
// draped edge. Off-white bands separate the individual signal flags.
vec3 quilt(vec2 uv){
  vec2 tile=uv*vec2(3.56,3.62);
  vec2 q=abs(fract(tile)-.5);
  float flag=mod(floor(tile.x)+3.*floor(tile.y),5.);
  float d=max(q.x,q.y);
  vec3 white=vec3(.996,.96,.88),red=vec3(.69,.136,.18),blue=vec3(.117,.19,.304),gold=vec3(.99,.79,.266);
  vec3 c=white;
  if(flag<.5)c=min(q.x,q.y)<.061?gold:red;
  else if(flag<1.5)c=abs(q.x-q.y)<.064?white:blue;
  else if(flag<2.5)c=d<.124?red:d<.216?white:blue;
  else if(flag<3.5)c=q.x<.176?blue:gold;
  else c=(fract(tile.x)<.5)==(fract(tile.y)<.5)?white:blue;
  return mix(c,white,smoothstep(.321,.334,d));
}
void main(){
   float id=-coord.x;
   vec3 albedo=col;
   vec3 v=normalize(eye-p),n=normalize(N);if(dot(n,v)<0.)n=-n;
   vec3 r=reflect(-v,n);
   float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
   float gloss=0.,sheen=0.;
   vec2 planar=abs(n.y)>.69?p.zx:abs(n.z)>.65?p.yx:p.zy;
   if(coord.x>=2.) {
     albedo=texture2D(motifs,vec2((coord.x-2.)/5.,coord.y)).rgb*(.7+.38*texture2D(fabric,planar*3.).r);
     sheen=.11*edge;
   }else if(id<0.)albedo=texture2D(printMap,coord).rgb;
   else if(abs(id-5.)<.5||abs(id-13.)<.5){
     vec2 uv=planar;
     // Run the grain across raised panels and down the door and bulkheads.
     if(abs(n.z)>.65&&p.y>.06)uv=uv.yx;
     if(abs(n.x)>.65){
       uv+=vec2(.71,.31)*sign(p.x);
       if(abs(p.x)>2.39&&abs(p.x)<2.59){
         uv+=vec2(.328,.211)*floor(p.z+.5);
       }
     }
     float board=floor((p.z+.057)/.114);
     if(p.y<-.079&&n.y>.69)uv+=vec2(.177,.427)*board;
     if(abs(p.z)>1.25)uv+=vec2(.41,.263)*floor((p.x+.3745)/.749);
     // The thin teak veneer has long, fine streaks along the joinery.
     float grain=texture2D(woodGrain,uv*vec2(1.82,.136)).g;
     float fine=texture2D(woodGrain,uv*vec2(3.87,.273)+.18).r;
     albedo*=clamp(.645+.89*grain+.27*fine,.84,1.26);
     gloss=id>12. ? .71 : .15+.15*grain;
   }else if(abs(id-10.)<.5){
     vec2 cell=planar*45.;
     cell.x+=.5*mod(floor(cell.y),2.);
     float dotSize=1.-smoothstep(.32,.89,length(fwidth(cell)));
     float stitch=1.-smoothstep(.028,.106,length(fract(cell)-.5));
     albedo*=.60+.51*texture2D(fabric,planar*3.3).g;
     albedo+=.245*stitch*dotSize;
     sheen=.086*edge;
   }else if(abs(id-11.)<.5||abs(id-14.)<.5){
     // The draped cover carries unfolded coordinates. Pillows use the
     // integer finish alone and stay in the horizontal fabric plane.
     vec2 uv=p.xz;
     if(coord.y>0.)
       uv=vec2(4.*(coord.x+round(id))+(id<12.?-3.88:2.93),coord.y-2.);
     uv+=vec2(.015*sin(uv.y*5.),.013*cos(9.*uv.x));
     vec2 sew=abs(fract(uv*41.)-.5);
     if(id<12.)albedo=quilt(uv);
     albedo*=(.67+.42*texture2D(fabric,uv*3.).g)*(1.-.068*smoothstep(.41,.5,max(sew.x,sew.y)));
     sheen=.095*edge;
   }else if(abs(id-12.)<.5){
     albedo*=.89+.093*sin(461.*p.x)*sin(397.*p.z);
   }else if(abs(id-15.)<.5){
     albedo=mix(vec3(.64,.55,.42),vec3(.92,.95,.9),r.y+.5);
     gloss=.86;
   }else if(abs(id-3.)<.5){
     vec2 uv=planar*3.6;
     float weave=texture2D(fabric,uv).g;
     float nap=texture2D(fabric,uv*.241).r;
     albedo*=.29+.62*weave+.19*nap;
     sheen=(.072+.058*nap)*edge;
   }else if(abs(id-9.)<.5){
     albedo*=.91+.112*texture2D(fabric,planar*6.4).r;
     gloss=.28;
   }else if(abs(id-8.)<.5)gloss=.66;
   vec3 tc=(p+.052*n-gridLow)/gridSpan;
   vec4 field=texture(probes,tc);
   // Average diffuse bounce along the surface, without crossing the wall
   // behind it or washing out the tighter shadow at the foot of a fitting.
   vec3 u=normalize(cross(n,abs(n.y)<.8?vec3(0,1,0):vec3(1,0,0)));
   vec3 a=.054*u/gridSpan,b=.054*cross(n,u)/gridSpan;
   vec3 neighbors=texture(probes,tc+a).rgb+texture(probes,tc-a).rgb+
                  texture(probes,tc+b).rgb+texture(probes,tc-b).rgb;
   field.rgb=.28*field.rgb+.18*neighbors;
   float open=field.a;
   vec3 ambient=(.544+field.rgb*1.68)*(.57+.56*open);
   ambient*=vec3(1.013,1.,.99)*(.934+.066*n.y);
   // Local downlights, plus the warm reflection under the headliner.
   vec3 toLamp=vec3(.568-mod(p.x+.568,1.135),1.91-p.y,sign(p.z)*.57-p.z);
   float lamp=(.27+max(0.,dot(n,normalize(toLamp))))/(1.+4.8*dot(toLamp,toLamp));
   vec3 light=ambient*(1.-.66*night)+vec3(1.,.793,.56)*(.029+.74*lamp)*(.29+night);
   // Light from the smaller ports in the ends of the boat and warm
   // pools below the overhead lights and the three aft vanity lamps.
   if(p.x< -2.59||p.x>1.935||p.x< -1.19&&p.z>.946){
     bool aft=p.x< -3.01||(p.x< -2.59&&p.z<.946);
     vec3 task=(aft?vec3(-4.507,1.2,0.):p.x>3.91?vec3(4.614,1.67,.21):
       p.x>1.9?vec3(2.963,1.81,.042):vec3(-1.869,1.75,1.349))-p;
     float spot=(.48+max(0.,dot(n,normalize(task))))/(1.+2.6*dot(task,task));
     light+=vec3(1.,.883,.695)*spot*(.375+.69*night);
     vec3 side=(aft?vec3(-3.903,1.10,1.283):p.x>1.9?vec3(2.61,1.562,-1.041):vec3(-1.78,1.601,1.831))-p;
     light+=vec3(.364,.413,.47)*(.35+max(0.,dot(n,normalize(side))))/(1.+dot(side,side))*(1.-night);
     if(aft){
       vec3 vanity=vec3(-2.788,1.546,clamp(p.z,-.69,-.19))-p;
       light+=vec3(1.,.853,.67)*(.21+max(0.,dot(n,normalize(vanity))))/(1.+6.*dot(vanity,vanity));
     }
   }
   float beam=max(0.,dot(sunDir,n))*sunlit(n)*(1.-night);
   vec3 radiance=light*light+vec3(1.03,.862,.678)*beam;
   vec3 color=albedo*sqrt(radiance)+sheen*light;
   float glint=pow(max(0.,dot(normalize(sunDir+v),n)),145.)*beam;
   // Blend small window highlights into the ambient reflection when a
   // curved fitting turns through a large angle in a single pixel.
   float spread=smoothstep(.035,.68,length(fwidth(r)));
   bool brushed=abs(id-17.)<.5;
   if(brushed||abs(id-2.)<.5||abs(id-6.)<.5){
     float blur=brushed?.28:.092;
     vec3 env=mix(vec3(.23,.17,.136),vec3(.90,.89,.86),smoothstep(-.13,.49,r.y));
     env*=.75+.28*sin(r.y*12.3+.82*r.x);
     env+=vec3(.82,.956,1.)*port(r,blur+.28*spread)*(1.-night);
     env=mix(env,vec3(.55,.54,.52),.72*spread);
     env*=1.-.58*night;
     if(brushed){
       vec3 satin=mix(vec3(.32,.286,.26),vec3(.83,.84,.84),smoothstep(-.51,.68,r.y));
       env=mix(env,satin*(1.-.57*night),.65);
       color=albedo*(.47*light+.77*env*(.67+.33*open)+.12*edge+.28*glint);
     }else{
       color=albedo*(.31*light+.84*env*(.58+.42*open)+.14*edge+glint*(1.-spread));
     }
   }else if(gloss>0.){
     color+=gloss*(.064+.18*edge)*light+gloss*(.53+edge)*port(r,.28)*(1.-night)+gloss*glint;
   }
   if(abs(id-4.)<.5)color=col;
   // Diffusing shades in the sleeping cabins and heads pick up the sky.
   if(abs(id-16.)<.5)color=mix(col,vec3(.087,.137,.19)+light*.092,night);
   gl_FragColor=vec4(color,1.);
}
