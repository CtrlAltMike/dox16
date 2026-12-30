uniform sampler2D reflections;
uniform highp sampler2DShadow harborDepth;
uniform mat4 harborVP;
uniform sampler2D buildings;
uniform mat4 mirrorVP;
varying vec2 coords;
// Beyond the end of the near water mesh, ripple the reflected image under
// the piers in shoreline coordinates. Keep hulls and the waterline pinned.
vec2 westRipple(vec2 pos){
    float d=-pos.y;
    float az=pos.x*(2.*PI/16384.);
    vec2 direction=vec2(sin(az),-cos(az));
    vec2 p=direction*bankDistance(direction);
    float breeze=lakeBreeze(p);
    vec2 wave=vec2(pos.x-8192.,d);
    float swell=skyGrain(wave*vec2(.25,1.35)-timer*vec2(.26,1.12))-.5;
    float chop=skyGrain(wave*vec2(.84,4.52)+timer*vec2(-.54,1.63))-.5;
    return vec2(swell*.52+chop*.22,swell+chop*.42)*smoothstep(0.,3.,d)
        *(1.-smoothstep(27.,61.,d))*(.38+.92*breeze);
}
float slabDistance(vec2 point,vec2 center,vec2 halfSize){
    vec2 d=abs(point-center)-halfSize;
    return max(d.x,d.y);
}
vec3 lake(vec3 dir, vec3 backdrop){
    float above=cameraPosition.y-lakeY;
    vec3 spot=cameraPosition-dir*above/min(-.00001,dir.y);
    float depth=length(spot.xz-cameraPosition.xz);
    #ifdef WEST_WATER
    if(depth>1650.)return backdrop;
    float footprint=min(4.,depth*depth/(max(.12,above)*float(textureSize(trafficView,0).y))*0.12);
    vec3 motion=vec3(0.);
    if(isNight<.5){
        for(int i=0;i<3;i++)motion+=boatWake(spot.xz,boatTracks[i],footprint);
        motion+=sailingWake(spot.xz,footprint);
        motion.z+=floats(spot.xz,footprint);
        if(depth<190.)motion.xy+=airplaneSwell(spot.xz,trail.z)+airplaneSwell(spot.xz,trail.w);
    }
    if(depth>350.)return movingWater(backdrop,spot.xz,coords,vec2(0.),motion.z,depth);
    #else
    if(depth>350.)return backdrop;
    #endif
    vec2 uv=spot.xz;
    float t=timer;
    // Long, low wakes cross a shorter wind chop. Rotate the slope vectors
    // back into lake coordinates and compress the windward faces.
    mat2 b=mat2(-.54,.84,-.84,-.54);
    vec2 l=(texture2D(ripples,wakeUV(uv),-.2).rg*2.-1.)*transpose(wakeAxis);
    vec2 m=(texture2D(ripples,uv*b*vec2(.119,.188)+.009*l+t*vec2(.012,.039),-.35).rg*2.-1.)*transpose(b);
    vec2 s=texture2D(ripples,uv*vec2(.30,.46)+.006*m-t*vec2(.031,.076),-.22).rg*2.-1.;
    float gust=skyGrain(uv*.176+t*.033);
    float breeze=lakeBreeze(uv);
    // Keep the persistent wakes. Wind exposes the open reach first, with
    // quieter water between the slips, at the tender and under the piers.
    float pierLee=smoothstep(-4.,1.8,uv.y)+smoothstep(10.,18.,-uv.x);
    float yachtLee=smoothstep(.8,2.8,length(vec2(uv.x+10.,max(0.,abs(uv.y+1.3)-1.15))));
    float slipsLee=smoothstep(-1.,3.6,slabDistance(uv,vec2(-86.5,-21.),vec2(22.,32.)));
    breeze*=mix(.36,1.,min(1.,pierLee))*mix(.32,1.,yachtLee)*mix(.4,1.,slipsLee);
    vec2 slope=l*.056+(m*.075+s*.038)*(.27+.74*gust+.53*breeze)+windSlope(uv,breeze);
    #ifdef WEST_WATER
    slope+=motion.xy;
    #endif
    float dist=length(spot-cameraPosition);
    float far=smoothstep(17.,70.,depth);
    vec3 n=normalize(vec3(slope.x,1.,slope.y));
    vec3 r=reflect(dir,n);
    float f=pow(1.-sat(dot(-dir,n)),4.5);
    // Moving the sample in world space preserves reflection direction
    // when walking round the house or looking straight down off the pier.
    vec3 flatRay=vec3(dir.x,-dir.y,dir.z);
    vec4 pr=mirrorVP*vec4(spot+(r-flatRay)*dist*mix(.26,.48,far),1.);
    vec2 coord=.5+.5*pr.xy/pr.w;
    vec3 mirrorColor=textureLod(reflections,clamp(coord,vec2(.001),vec2(.999)),.49+1.6*far+1.46*breeze).rgb;
    float edge=smoothstep(0.,.058,min(min(coord.x,coord.y),1.-max(coord.x,coord.y)));
    vec3 skyReflection=environment(normalize(vec3(r.x,max(.003,r.y),r.z)),0.);
    vec3 refl=mix(skyReflection,mirrorColor,edge*(1.-far*.32));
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
    float light=1.;
    if(isNight<.5 && depth<48.){
        vec3 ripple=spot+vec3(slope.x,0.,slope.y)*.35;
        vec3 up=vec3(0.,1.,0.);
        float direct=sunlightAt(ripple,up);
        // Transmission into the water scatters the shadow of an overhang.
        vec3 delta=vec3(.046,0.,.084);
        for(int i=0;i<4;i++){
            direct+=sunlightAt(ripple+delta,up);
            delta.xz=vec2(-delta.z,delta.x);
        }
        light=mix(direct*.2,1.,smoothstep(36.,48.,depth));
    }
    if(isNight<.5 && spot.x< -56. && spot.x> -116. && spot.z< -16. && spot.z> -82.){
        float harborLight=shadowAt(harborDepth,harborVP,spot+vec3(slope.x,0.,slope.y)*.62,vec3(0.,1.,0.));
        light*=mix(1.,harborLight,smoothstep(56.,63.,-spot.x)*smoothstep(16.,28.,-spot.z));
    }
    occl*=.47+.53*light;
    // Model the sheltered water around the tender using its straight
    // sides, tapered stern and rounded bow. Distances are in metres.
    vec2 hull=vec2(spot.x+10.016,spot.z);
    float along=clamp(hull.y,-2.38,-.17);
    float radius=.854-.077*smoothstep(1.97,2.51,-along);
    float margin=length(hull-vec2(0.,along))-radius+.083*slope.x;
    float stern=abs(abs(hull.x)-.663)-.135;
    margin=max(margin,min(-2.54-hull.y,stern));
    float shelter=1.-smoothstep(-.23,.59,margin);
    float edgeLight=exp(-max(0.,margin)*6.2);
    occl*=1.-.89*shelter;
    float alignment=sat(dot(r,sun));
    float glitter=sat(dot(r.xz/max(.0001,length(r.xz)),normalize(sun.xz)));
    float glint=pow(alignment,1750.)*3.6+.36*pow(alignment,210.);
    glint+=pow(glitter,36.)*pow(sat(.55+5.*dot(slope,dir.xz)),8.)*.41;
    float crest=dot(slope,vec2(.26,.71));
    // Unpolarized air/water Fresnel with a diffuse, silt-coloured return.
    // Reflection and volume scattering add in linear light.
    float c0=max(.045,dot(-dir,n));
    float c1=sqrt(1.-.5625*(1.-c0*c0));
    float rs=(.75*c0-c1)/(.75*c0+c1);
    float rp=(c0-.75*c1)/(c0+.75*c1);
    float fres=.5*(rs*rs+rp*rp);
    vec3 deep=mix(vec3(.008,.037,.046),vec3(.012,.061,.098),occl);
    deep*=.56+.45*occl+.16*gust-.092*breeze;
    float up=smoothstep(-.12,.48,r.y);
    float gather=.71+.29*up;
    float wave=dot(slope,dir.xz)+.21*slope.y;
    float sheen=clamp(.051+1.01*fres+.73*wave,.02,.91);
    vec3 surface=sqrt(mix(deep,refl*refl*gather,sheen));
    float bank=smoothstep(-.12,.53,min(dock,max(df.x,df.y)));
    surface*=mix(vec3(.59,.72,.76),vec3(1.),bank);
    surface*=1.-.35*shelter;
    surface*=mix(vec3(.863,.89,.935),vec3(1.),light);
    // Diffuse return from the white tubes broken up by the short chop.
    surface+=edgeLight*vec3(.068,.094,.099)*(.45+smoothstep(-.05,.09,slope.y));
    surface+=vec3(.032,.058,.069)*wave*3.;
    // At altitude the individual short waves cover less than a pixel.
    // The changes in wind speed over the different reaches are still visible.
    float aerialView=smoothstep(8.,36.,above);
    float fetch=.64*skyGrain(uv*.057)+.36*skyGrain(uv*vec2(.13,.24));
    surface*=1.+aerialView*(.36*(fetch-.5)+.13*(gust-.5));
    // Unresolved wavelets broaden reflected highlights at grazing angles.
    // From overhead their rough facets scatter skylight into darker water.
    surface=mix(surface,vec3(.144,.291,.39),breeze*(.325+.16*aerialView)*occl);
    surface+=breeze*(wave+.03*crest)*vec3(.29,.397,.426);
    surface=mix(surface,vec3(.378,.55,.676),.18*far);
    surface+=vec3(1.,.973,.896)*glint*occl;
    if(isNight>.5){
        surface=mix(vec3(.009,.021,.05),refl,.19+.52*f)+vec3(.032*dot(l,vec2(.5,.5)));
        // The bright waterfront lights scatter vertically on the longer waves.
        float u=atan(dir.x,-dir.z)/(2.*PI)+.0041*slope.x;
        float shift=slope.y*.176;
        vec3 lights=textureLod(horizon,vec2(u,.634+shift),1.76).rgb;
        lights=max(lights,.9*textureLod(horizon,vec2(u,.594+shift),2.16).rgb);
        lights=max(lights,.87*textureLod(horizon,vec2(u,.541+shift),2.15).rgb);
        float strength=smoothstep(.0,.45,lights.r-.29)*exp(5.6*dir.y)*occl;
        surface+=lights*lights*vec3(.84,.64,.43)*strength*(.77+2.8*crest+.12*breeze);
        #ifdef NEW_YEAR
        if(nye)surface+=newYearReflection(r,breeze)*occl*(.24+.62*f);
        #endif
    }
    surface*=.49+.51*sunlit;
    vec3 c=mix(surface,backdrop,smoothstep(110.,345.,depth));
    #ifdef WEST_WATER
    c=movingWater(c,uv,coords,slope,motion.z,depth);
    #endif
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
      #ifdef NEW_YEAR
      if(nye&&dir.y>=0.)backdrop=newYearSky(dir,backdrop);
      #endif
      vec3 bg=dir.y<0.?lake(dir,backdrop):backdrop;
      #ifdef WEST_WATER
      vec4 traffic=texture2D(trafficView,coords);
      bg=bg*(1.-traffic.a)+traffic.rgb;
      #endif
      // Expose for the room when looking out. Keep the bright shore and
      // cloud tones in range with a photographic highlight shoulder.
      vec3 windowLight=bg*(1.42-.42*smoothstep(.45,1.,bg));
      bg=mix(bg,windowLight,interior*(1.-isNight)*.82);
      color+=bg*(1.-fg.a)*(1.+.049*isNight*interior);
   }
    // Small print contrast adjustment after compositing the glazing
    // with the lake, maintaining the colour of the midtones.
    color=clamp(color,0.,1.);
    color+=.128*(1.-isNight)*color*(color-.48)*(1.-color)*2.;
    float vignette=1.-.129*pow(length(coords-.5)*1.414,2.);
   gl_FragColor=vec4(color*vignette,1.);
}
