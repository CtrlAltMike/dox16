varying vec3 p,N,col,eye;
varying vec2 coord;
uniform highp sampler3D probes;
uniform vec3 gridLow,gridSpan;
uniform sampler2D printMap,woodGrain,fabric;
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunView;
uniform vec3 sunDir;
uniform float night;
float sunlit(vec3 n){
  vec3 q=.5+.5*(sunView*vec4(p+.005*n,1.)).xyz;
  q.z-=.00015;
  vec2 d=vec2(.39,.68)/1024.;
  float sum=0.;
  for(int i=0;i<8;i++){
    sum+=texture(sunDepth,q+vec3(d,0.));
    d=mat2(-.78,.72,-.72,-.78)*d;
  }
  return sum*.125;
}
// Local box projection of the ports in the brushed hardware and varnish.
// Giving the steel a band of real window light keeps the overhead rails round.
float port(vec3 dir,float blur){
   float side=sign(dir.z);
   vec3 hit=p+dir*(1.55*side-p.z)/(side*max(.0001,abs(dir.z))+.000001);
   vec2 q=abs(vec2(mod(hit.x+.53,1.06)-.53,hit.y-1.61))-vec2(.37,.145);
   float edge=max(abs(hit.x)-2.55,max(q.x,q.y));
   return 1.-smoothstep(-blur,blur,edge);
}
void main(){
   float id=-coord.x;
   vec3 albedo=col;
   vec3 v=normalize(eye-p),n=normalize(N);if(dot(n,v)<0.)n=-n;
   vec3 r=reflect(-v,n);
   float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
   float gloss=0.,sheen=0.;
   vec2 planar=abs(n.y)>.69?p.zx:abs(n.z)>.65?p.yx:p.zy;
   if(id<0.)albedo=texture2D(printMap,coord).rgb;
   else if(abs(id-5.)<.5){
     vec2 uv=planar;
     // Run the grain across raised panels and down the door and bulkheads.
     if(abs(n.x)>.65&&abs(p.x)<2.4)uv=uv.yx;
     if(abs(n.x)>.65){
       uv+=vec2(.71,.31)*sign(p.x);
       if(abs(p.x)>2.39&&abs(p.x)<2.59){
         uv+=vec2(.328,.211)*floor(p.z+.5);
         if(p.x<0.&&abs(p.z)<.35)uv=uv.yx+.256*floor((p.y-1.424)/.174);
       }
     }
     float board=floor((p.z+.0635)/.127);
     if(p.y<-.079&&n.y>.69)uv+=vec2(.177,.427)*board;
     if(abs(p.z)>1.25)uv+=vec2(.41,.263)*floor((p.x+.3745)/.749);
     float grain=texture2D(woodGrain,uv*vec2(1.06,.6)).g;
     float fine=texture2D(woodGrain,uv*vec2(3.14,1.25)+.18).r;
     albedo*=clamp(.50+1.15*grain+.26*fine,.75,1.28);
     gloss=.16+.18*grain;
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
   vec3 ambient=(.516+field.rgb*1.63)*(.57+.56*open);
   ambient*=vec3(1.013,1.,.99)*(.934+.066*n.y);
   // Local downlights, plus the warm reflection under the headliner.
   vec3 toLamp=vec3(.568-mod(p.x+.568,1.135),1.91-p.y,sign(p.z)*.57-p.z);
   float lamp=(.27+max(0.,dot(n,normalize(toLamp))))/(1.+4.8*dot(toLamp,toLamp));
   vec3 light=ambient*(1.-.66*night)+vec3(1.,.793,.56)*(.029+.74*lamp)*(.29+night);
   // Both brass reading lights point down and aft toward the cushions.
   vec3 task=vec3(2.336,1.012,.741*sign(p.z))-p;
   float cone=smoothstep(.54,.92,dot(normalize(task),vec3(.458,.889,0.)));
   light+=night*vec3(.77,.52,.279)*cone*max(0.,dot(n,normalize(task)))/(1.+3.*dot(task,task));
   float beam=max(0.,dot(sunDir,n))*sunlit(n)*(1.-night);
   vec3 radiance=light*light+vec3(1.03,.862,.678)*beam;
   vec3 color=albedo*sqrt(radiance)+sheen*light;
   float glint=pow(max(0.,dot(normalize(sunDir+v),n)),145.)*beam;
   if(abs(id-2.)<.5||abs(id-6.)<.5){
     vec3 env=mix(vec3(.18,.105,.068),vec3(.90,.88,.84),smoothstep(.016,.46,r.y));
     env*=.62+.39*sin(r.y*12.3+.82*r.x);
     env+=vec3(.82,.956,1.)*port(r,.08)*(1.-night);
     color=albedo*(.31*light+.84*env*(.58+.42*open)+.14*edge+glint);
   }else if(gloss>0.){
     color+=gloss*(.064+.18*edge)*light+gloss*(.53+edge)*port(r,.28)*(1.-night)+gloss*glint;
   }
   if(abs(id-4.)<.5)color=col;
   gl_FragColor=vec4(color,1.);
}
