uniform sampler2D rooms;
uniform vec3 bounds[36]; // eye, minimum and maximum per room, see rooms.js

int roomAt(vec3 p){
    if(p.x>0.12)return 10;
    if(p.x< -8.41 || (p.x< -8.03 && p.z< -4.31 && p.y<2.66))return 11;
    if(p.y>2.66 && p.z< -4.30){
        if(p.x< -4.79)return 3;
        return p.x< -2.6 && p.z< -6.52 ? 5 : 6;
    }
    if(p.z> -4.32)return p.x< -5.78 ? 2 : 0;
    if(p.x> -1.57 && p.z> -6.48)return 8;
    if(p.x< -5.54)return 1;
    if(p.z< -6.88)return p.x< -3.49 ? 4 : 7;
    return 9;
}

// Octahedral maps have equal detail in all directions and fit on a single
// ordinary texture with six prefiltered lobes, from a mirror to diffuse.
vec2 octUV(vec3 v){
    v/=max(1.e-6,dot(abs(v),vec3(1.)));
    vec2 folded=(1.-abs(v.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),v.xy));
    return .5+.5*(v.z<0.?folded:v.xy);
}
vec3 radianceTile(vec2 origin,vec2 ray,float level){
    float size=256.*exp2(-level);
    vec2 offset=level==0.?vec2(0.):vec2(256.,256.-2.*size);
    vec2 uv=origin+offset+clamp(ray*size,vec2(.6),vec2(size-.6));
    vec3 encoded=textureLod(rooms,uv/1536.,0.).rgb;
    return 4.*encoded*encoded;
}
vec3 roomLight(int i,vec3 p,vec3 r,float finish){
    // Reproject the reflected ray onto the walls, keeping the sill in
    // place when the eye moves along a polished counter.
    vec3 origin=bounds[i*3],lo=bounds[i*3+1],hi=bounds[i*3+2];
    p=clamp(p,lo+.005,hi-.005);
    vec3 t=mix(p-lo,hi-p,step(vec3(0.),r))/max(abs(r),vec3(.00001));
    float hit=min(t.x,min(t.y,t.z));
    vec3 projected=normalize(p+r*hit-origin);
    vec2 ray=octUV(mix(projected,r,smoothstep(.17,.91,finish)));
    float index=float(i)+12.*isNight;
    vec2 tile=vec2(mod(index,4.)*384.,floor(index*.25)*256.);
    float lod=min(4.999,finish*5.);
    return mix(radianceTile(tile,ray,floor(lod)),radianceTile(tile,ray,floor(lod)+1.),fract(lod));
}
