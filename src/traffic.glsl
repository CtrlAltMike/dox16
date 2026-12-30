uniform sampler2D trafficView;
uniform sampler2D trafficMirror;
uniform vec4 boatTracks[4]; // X, Z, direction and wave energy
uniform vec2 yachtCourse;
uniform float jetStern;     // Distance aft to the waterjets, zero on Fairview
uniform vec2 taxi;          // forward Z and relative taxi speed
uniform vec4 floatTrack;    // X, Z, forward X and altitude
uniform vec4 trail;         // spray, visibility and contact ages

// Smooth the leading crest across a pixel at grazing angles. Separate
// the short aerated trail from the much longer, outward-running waves.
vec3 boatWake(vec2 p,vec4 boat,float footprint){
    vec2 d=boat.xy-p;
    float aft=d.x*boat.z;
    if(aft< -6.||aft>690.||boat.w==0.)return vec3(0.);
    // Deep-water Kelvin half-angle asin(1/3).
    float side=abs(d.y),front=side-.353553*(aft+3.);
    float width=1.6+max(0.,aft)*.052;
    if(front>width*2.+footprint||front< -width*4.-footprint&&aft>64.)return vec3(0.);
    float source=boat.x-boat.z*aft*.667;
    float start=smoothstep(-487.,-395.,source)*(1.-smoothstep(893.,1000.,source));
    float gain=boat.w*start*smoothstep(-5.,1.,aft)*(1.-smoothstep(460.,690.,aft));
    float phase=front+.042*width*sin(.18*p.x+.32*p.y);
    bool motor=boat.w>.9;
    float k=motor?2.38:3.62;
    float waves=cos(phase*k)+.46*cos(phase*k*1.37);
    float weight=exp(-abs(front)/width)/(1.+max(aft,0.)*.005);
    vec2 tilt=vec2(.353553*boat.z,-sign(d.y))*waves*.195*weight
              *(1.-smoothstep(.5,2.2,footprint));
    float foam=exp(-abs(front)/(.39+.56*footprint))*exp(-max(0.,aft)*.053);
    foam+=smoothstep(2.,6.,aft)*exp(-side/(1.31+.032*aft)-.069*aft);
    foam*=gain*(motor?.69:.39);
    if(aft<28.&&side<7.){
       // Start the bow wave at the waterline, inboard of the stem.
       float entry=aft+(motor?(jetStern>0.?jetStern-.72:5.1):5.32);
       float crest=1.81*(1.-exp(-.45*max(0.,entry)))+.128*max(0.,entry-3.);
       float width=.16+.048*max(0.,entry)+.23*footprint;
       float bow=exp(-abs(side-crest)/width)*smoothstep(-.25,1.,entry)*exp(-max(0.,entry-2.5)*.167);
       float prop=motor?smoothstep(5.3,6.9,aft)*exp(-side*side*.46)*(1.-smoothstep(7.,28.,aft)):0.;
       if(motor&&jetStern>0.){
          // Two turbulent streams broaden and merge behind the rescue platform.
          float run=max(0.,aft-jetStern);
          float swirl=.13*sin(3.*p.x+timer*5.+2.*p.y)+.085*sin(6.*p.y-timer*6.);
          float jet=(side-.955+swirl)/(.34+.056*run+.25*footprint);
          prop=smoothstep(jetStern-.4,jetStern+.3,aft)*(1.-smoothstep(8.,28.,aft))
              *(.24*exp(-side*.9)+1.31*exp(-jet*jet));
       }
       // Trails entrain bubbles in small, broken streaks. Keep the outer
       // pressure wave going long after these patches have dispersed.
       vec2 churn=texture2D(ripples,vec2(p.x*.128+timer*.051*boat.z,
                                         p.y*.38+timer*.027)).rg-.5;
       foam+=start*boat.w*(.51*bow+.82*prop);
       foam*=clamp(.82+.92*churn.x+.74*churn.y,.14,1.5);
       float shade=(1.-smoothstep(1.05,2.42,side))*(1.-smoothstep(3.6,6.1,abs(aft)));
       foam-=shade*start*boat.w*.48;
    }
    return vec3(tilt*gain,foam);
}

// Rotate the near wake into Tinuviel's frame, then rotate its surface
// gradients back to lake space. The other lanes remain aligned to X.
vec3 sailingWake(vec2 p,float footprint){
    vec4 boat=boatTracks[3];
    if(yachtCourse==vec2(0.))return boatWake(p,boat,footprint);
    mat2 axes=mat2(yachtCourse,vec2(-yachtCourse.y,yachtCourse.x));
    vec3 wash=boatWake((p-boat.xy)*axes,vec4(0.,0.,1.,boat.w),footprint);
    return vec3(axes*wash.xy,wash.z);
}

// The splash spreads across the lake even after the floats leave it.
vec2 airplaneSwell(vec2 p,float age){
    if(age<=0.||age>177.)return vec2(0.);
    vec2 v=p-vec2(clamp(p.x,-6.,137.),315.);
    float r=length(v),q=r-2.6*age;
    float width=4.8+.052*r;
    if(abs(q)>width*2.)return vec2(0.);
    float gain=(1.-smoothstep(width*.3,width*2.,abs(q)))*smoothstep(0.,3.,age)
               *(1.-smoothstep(136.,177.,age))/(1.+.009*r);
    return .139*gain*v/max(1.,r)*(cos(q*1.6)+.39*sin(q*2.5));
}
float floats(vec2 p,float footprint){
    if(trail.y<.01)return 0.;
    vec2 d=floatTrack.xy-p;
    vec2 heading=vec2(floatTrack.z,taxi.x);
    float aft=dot(d,heading);
    float side=abs(dot(d,vec2(-heading.y,heading.x)));
    if(aft< -6.||aft>187.||side>38.)return 0.;
    float run=aft+2.;
    float airFade=1.-smoothstep(0.,1.2,floatTrack.w);
    // The run begins at touchdown and ends at rotation. Leave the
    // churned water behind for several seconds as the aircraft climbs.
    float age=trail.z;
    float speed=trail.x;
    if(floatTrack.z<0.&&age>0.){
        run=aft+2.-(42.-floatTrack.x);
        speed=exp(-.4*age);
    }
    if(floatTrack.z>0.)speed*=smoothstep(29.,36.,p.x);
    // Paired white plumes over a broader trail of entrained air.
    if(run< -2.)return 0.;
    float line=abs(side-1.17-.128*run);
    float jet=exp(-line/(.41+.033*max(0.,run)+.28*footprint));
    float foam=(.17*taxi.y*airFade+.91*speed)*jet*exp(-.015*run);
    foam+=speed*.63*exp(-side/(1.9+.048*run)-.022*run)*smoothstep(2.,9.,run);
    float shadow=exp(-.168*side*side-.045*aft*aft)*airFade;
    return trail.y*(foam*smoothstep(-1.,2.,run)-.23*shadow);
}
vec3 movingWater(vec3 base,vec2 p,vec2 uv,vec2 slope,float foam,float depth){
    // Mirror in the actual water plane, then break up the reflection
    // with short wind ripples. Keep the beam of reflected light narrow.
    vec2 pixel=1./vec2(textureSize(trafficMirror,0));
    vec2 wave=texture2D(ripples,p*vec2(.117,.318)+timer*vec2(.013,-.052),-.8).rg-.5;
    // Long broken horizontal strips, anchored in lake coordinates.
    // The fine component must survive the very low grazing angle where
    // mip filtering alone would leave an almost perfect mirror.
    vec2 along=vec2(atan(p.x,p.y),log(1.+depth));
    vec2 phase=along*vec2(134.,293.)+timer*vec2(.41,-1.77);
    float stripe=skyGrain(phase)-.5;
    float chop=skyGrain(phase*vec2(2.42,4.75)+timer*.7)-.5;
    vec2 offset=(wave+2.*slope)*pixel*vec2(3.7,12.);
    offset+=pixel*vec2(4.3*chop,23.*stripe+12.*chop);
    vec4 image=texture2D(trafficMirror,clamp(uv+offset,pixel*.5,1.-pixel*.5));
    float strength=clamp(.33+.17*wave.y+.41*stripe+.36*chop,.035,.61);
    base=base*(1.-image.a*strength)+image.rgb*strength;
    if(abs(foam)>.001){
       float broken=.69+.48*wave.x+.29*wave.y+.47*chop;
       base=mix(base,foam>0.?vec3(.87,.93,.94):vec3(.06,.12,.15),sat(abs(foam)*broken));
    }
    return base;
}
