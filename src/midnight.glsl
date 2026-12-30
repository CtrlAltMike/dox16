// Keep the original angular scale while walking and zooming. Sample the same emission
// map for sky, scattered light and rippled lake reflections.
uniform sampler2D sparks;
uniform float calm;
uniform vec2 extent;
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
uniform mat4 sparkVP;
uniform float focusLod;
vec2 sparkCoord(vec3 dir){
    vec4 q=sparkVP*vec4(dir,0.);
    if(q.w<=0.)return vec2(-1.);
    return .5+.5*q.xy/q.w;
}
vec3 newYearSky(vec3 dir,vec3 skyline){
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
vec3 newYearReflection(vec3 ray,float breeze){
    vec2 uv=sparkCoord(ray);
    vec2 edge=min(uv,1.-uv);
    if(seconds<0.||min(edge.x,edge.y)<=0.)return vec3(0.);
    // Collect both sharp glints and the broader wash on rougher facets.
    vec3 sheen=lightAt(uv,3.25+breeze)*2.4+lightAt(uv,5.1)*3.6;
    return (1.-exp(-sheen))*smoothstep(0.,.09,min(edge.x,edge.y));
}
