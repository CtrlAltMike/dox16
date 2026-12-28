uniform sampler2D reflections;
uniform sampler2D buildings;
uniform mat4 mirrorVP;
uniform sampler2D ripples;
uniform float timer;
varying vec2 coords;
float slabDistance(vec2 point,vec2 center,vec2 halfSize){
    vec2 d=abs(point-center)-halfSize;
    return max(d.x,d.y);
}
vec3 lake(vec3 dir, vec3 backdrop){
    float above=cameraPosition.y-lakeY;
    vec3 spot=cameraPosition-dir*above/min(-.00001,dir.y);
    float depth=length(spot.xz-cameraPosition.xz);
    if(depth>350.)return backdrop;
    vec2 uv=spot.xz;
    float t=timer;
    vec2 a=uv*mat2(.934,.358,-.358,.934);
    vec2 b=uv*mat2(-.54,.84,-.84,-.54);
    // Each octave travels at a different speed. Keep small waves legible near the horizon.
    vec2 l=texture2D(ripples,a*.039+t*vec2(.0098,-.014),-.32).rg*2.-1.;
    vec2 m=texture2D(ripples,b*.094+t*vec2(-.018,.021),-.46).rg*2.-1.;
    vec2 s=texture2D(ripples,uv.yx*.241+t*vec2(.026,.014),-.6).rg*2.-1.;
    vec2 slope=l*.181+m*.089+s*.046;
    float dist=length(spot-cameraPosition);
    float far=smoothstep(17.,70.,depth);
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    vec3 r=reflect(dir,n);
    float f=pow(1.-sat(dot(-dir,n)),4.5);
    vec4 pr=mirrorVP*vec4(spot,1.);
    vec2 coord=.5+.5*pr.xy/pr.w;
    float proj=.5*abs(mirrorVP[1].y);
    vec2 offset=vec2(dot(slope,normalize(dir.zx*vec2(1.,-1.))),dot(slope,normalize(dir.xz)));
    coord+=proj*vec2(.24,.72)*offset*(.4+.6*smoothstep(.0,7.,dist));
    vec3 mirrorColor=textureLod(reflections,clamp(coord,vec2(.001),vec2(.999)),1.28+1.3*far).rgb;
    float edge=smoothstep(0.,.04,min(min(coord.x,coord.y),1.-max(coord.x,coord.y)));
    vec3 skyReflection=environment(normalize(vec3(r.x,max(.018,r.y),r.z)),0.);
    vec3 refl=mix(skyReflection,mirrorColor,edge);
    float haze=smoothstep(18.,62.,depth);
    refl=mix(refl,skyReflection,haze*.44);
    vec2 df=abs(spot.xz-vec2(-4.32,-4.16))-vec2(4.59,5.11);
    float pier=max(abs(spot.x-1.588)-.95,abs(spot.z+38.5)-39.);
    float east=max(abs(spot.x+4.36)-4.56,abs(spot.z+43.6)-33.56);
    float west=max(abs(spot.x-7.19)-4.35,abs(spot.z+38.1)-38.92);
    float dock=min(min(pier,east),west);
    // The water is horizontal in XZ. Terminate shadows at the ends of
    // the individual piers so they never run out across the open lake.
    vec2 berth=-spot.xz/.3048;
    float slips=max(abs(berth.x-78.)-33.,abs(berth.y-188.5)-65.5);
    slips=min(slips,max(abs(berth.x+93.)-36.,abs(berth.y-127.8)-126.4));
    slips=min(slips,max(abs(berth.x+191.)-40.,abs(berth.y-124.75)-129.25));
    slips=min(slips,max(abs(berth.x+280.)-18.,abs(berth.y-130.5)-123.5));
    dock=min(dock,min(slips,274.-berth.y)*.3048);
    // Match the apartment pilings, pool deck and stepped docks traced in plan.
    vec2 aerial=vec2(150.+(berth.y+61.)/.378,505.-(berth.x-199.8)/.378);
    float shade=slabDistance(aerial,vec2(800.,283.),vec2(248.,206.));
    shade=min(shade,slabDistance(aerial,vec2(488.,283.),vec2(74.,62.)));
    shade=min(shade,slabDistance(aerial,vec2(264.,127.),vec2(115.,12.)));
    shade=min(shade,slabDistance(aerial,vec2(462.,95.),vec2(94.,10.)));
    shade=min(shade,slabDistance(aerial,vec2(262.,473.),vec2(114.,12.)));
    shade=min(shade,slabDistance(aerial,vec2(462.,500.),vec2(95.,12.)));
    shade=min(shade,slabDistance(aerial,vec2(161.,192.),vec2(12.,77.)));
    shade=min(shade,slabDistance(aerial,vec2(161.,406.),vec2(12.,74.)));
    float sunlit=smoothstep(-3.,18.,shade);
    dock=min(dock,shade*.115);
    float occl=smoothstep(-.67,1.2,min(dock,max(df.x,df.y)));
    float glint=pow(max(.0,dot(normalize(r),normalize(vec3(.83,.285,.54)))),1240.);
    float sparkle=pow(max(.0,dot(normalize(r),normalize(vec3(.90,.30,.34)))),380.);
    float crest=dot(slope,vec2(.26,.71));
    vec3 deep=mix(vec3(.067,.208,.286),vec3(.235,.457,.618),far);
    deep*=.39+.61*occl;
    float fres=.26+.56*f;
    vec3 surface=mix(deep,refl,fres);
    surface=mix(surface,vec3(.37,.586,.758),.34*far);
    surface+=vec3(.87,.96,1.)*(crest+.4*max(crest,.0))*(1.04-.38*far)*(.54+.46*occl);
    surface+=vec3(1.,.987,.94)*(glint*1.55+.97*sparkle);
    if(isNight>.5){
        surface=mix(vec3(.009,.021,.05),refl,.19+.52*f)+vec3(.032*dot(l,vec2(.5,.5)));
        // The bright waterfront lights scatter vertically on the longer waves.
        float u=atan(dir.x,-dir.z)/(2.*PI)+.0041*slope.x;
        float shift=slope.y*.11;
        vec3 lights=textureLod(horizon,vec2(u,.646+shift),.76).rgb;
        lights=max(lights,.9*textureLod(horizon,vec2(u,.621+shift),1.16).rgb);
        lights=max(lights,.87*textureLod(horizon,vec2(u,.588+shift),1.15).rgb);
        float strength=smoothstep(.0,.45,lights.r-.29)*exp(5.6*dir.y)*occl;
        surface+=lights*lights*vec3(.84,.64,.43)*strength*(.77+2.8*crest);
    }
    surface*=.49+.51*sunlit;
    vec3 c=mix(surface,backdrop,smoothstep(110.,345.,depth));
    return c;
}
void main(){
   vec4 fg=texture2D(buildings,coords);
   vec3 color=fg.rgb;
   // Evaluate the skyline gradients once on both sides of the horizon
   // and silhouettes. Diverging before dFdx produces a horizontal bright seam.
   vec3 dir=normalize(wp);
   vec3 backdrop=environment(dir,cameraPosition.y-lakeY);
   if(fg.a<.999){
      vec3 bg=dir.y<0.?lake(dir,backdrop):backdrop;
      color+=bg*(1.-fg.a)*(1.+.049*interior);
   }
   float vignette=1.-.095*pow(length(coords-.5)*1.414,2.);
   gl_FragColor=vec4(color*vignette,1.);
}
