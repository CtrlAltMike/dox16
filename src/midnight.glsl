// Keep the original angular scale in both lenses. Sample the same emission
// map for sky, scattered light and rippled lake reflections.
uniform sampler2D sparks;
uniform float calm;
uniform vec2 extent;
uniform vec2 horizonUV;
uniform float lod;
vec3 lightAt(vec2 uv,float level){
    return textureLod(sparks,uv,max(0.,level+lod)).rgb;
}
// Gather overlapping, rotated samples so isolated flares have a soft
// circular bloom even when a bright spark straddles a coarse texel.
vec3 bloom(vec2 st,float level){
    vec2 r=vec2(.37,.17)*exp2(level),s=vec2(r.y,-r.x);
    r/=extent;s/=extent;
    return .2*(lightAt(st,level)+lightAt(st+r,level)+lightAt(st-r,level)
               +lightAt(st+s,level)+lightAt(st-s,level));
}
vec3 burstLight(vec2 st,vec3 core){
    vec3 glow=.69*lightAt(st,1.25)+1.24*bloom(st,2.6)+1.67*bloom(st,3.76)+1.93*bloom(st,4.9);
    return 1.-exp(-(core+glow)*mix(1.36,.88,calm));
}
#ifdef DECK_SHOW
uniform mat4 sparkVP;
uniform float focusLod;
vec2 sparkCoord(vec3 dir){
    vec4 q=sparkVP*vec4(dir,0.);
    return .5+.5*q.xy/max(.001,q.w);
}
vec3 deckSky(vec3 dir,vec3 skyline){
    // Fade the top of the panorama into a dim layer of high cloud.
    // The city glow dies away with elevation.
    if(dir.y>.086){
        vec2 p=dir.xz*1.65/(dir.y+.12)+vec2(-.004*timer,0.);
        float veil=.6*skyGrain(p)+.28*skyGrain(p*2.7)+.12*skyGrain(p*6.2);
        vec3 sky=vec3(.011,.021,.044)+vec3(.068,.065,.083)*exp(-7.*dir.y);
        sky+=vec3(.026,.023,.026)*smoothstep(.32,.8,veil);
        skyline=mix(skyline,sky,smoothstep(.086,.176,dir.y));
    }
    vec2 uv=sparkCoord(dir);
    vec2 edge=min(uv,1.-uv);
    if(seconds<0.||min(edge.x,edge.y)<=0.)return skyline;
    vec3 core=textureLod(sparks,uv,max(0.,focusLod-.45)).rgb;
    return skyline+burstLight(uv,core*2.5)*smoothstep(0.,.055,min(edge.x,edge.y));
}
vec3 deckReflection(vec3 ray,float breeze){
    vec2 uv=sparkCoord(ray);
    vec2 edge=min(uv,1.-uv);
    if(seconds<0.||min(edge.x,edge.y)<=0.)return vec3(0.);
    // Collect both sharp glints and the broader wash on rougher facets.
    vec3 sheen=lightAt(uv,3.25+breeze)*2.4+lightAt(uv,5.1)*3.6;
    return (1.-exp(-sheen))*smoothstep(0.,.09,min(edge.x,edge.y));
}
#else
varying vec2 coords;
void main(){
    vec2 st=coords;
    vec3 dir=normalize(wp);
    vec2 m=(st-horizonUV)*extent;
    float t=seconds*(1.-calm);
    float water=1.-smoothstep(-6.,-2.,m.y);
    vec2 wave=vec2(m.x*.17,m.y*1.75);
    float chop=skyGrain(wave+vec2(t*.6,t*2.3));
    float swell=skyGrain(wave*.52-vec2(.25*t,t*1.8));
    vec3 ripple=vec3(dir.z*(swell-.5),.8*chop-.4,-dir.x*(swell-.5));
    vec3 sky=environment(normalize(dir+ripple*.002*water),cameraPosition.y-lakeY);
    float noise=skyGrain(m*.017+vec2(-t*.032,0.))+.48*skyGrain(m*.037);
    sky+=.021*(noise-.68)*smoothstep(74.,156.,m.y);
    vec3 fire=texture2D(sparks,st).rgb;
    // Fine horizontal wavelets shear the coloured light into a vertical
    // column. Sample higher parts of the display on the steeper facets.
    if(water>0.){
        float glint=skyGrain(wave*vec2(2.7,1.4)+vec2(-t,t*3.1));
        vec2 source=horizonUV+vec2(m.x+(swell-.5)*42.+(glint-.5)*16.,
                                   88.+chop*195.+glint*42.)/extent;
        vec3 streak=lightAt(source,4.5)*2.3+lightAt(source,5.5)*4.;
        float ripple=pow(max(.0,.59*glint+.41*swell),3.);
        sky*=1.+water*(chop-.5)*.56;
        sky+=water*(streak*vec3(.9,.85,.81)*ripple*5.+vec3(.018,.032,.089)*swell);
    }
    vec3 color=sky+burstLight(st,fire);
    color*=1.-.32*dot(st-.5,st-.5);
    gl_FragColor=vec4(color,1.);
}
#endif
