varying vec2 st;
uniform vec2 texel;
uniform vec4 lens;
uniform highp sampler2D depthMap;

vec3 samplePosition(vec2 uv){
    float depth=textureLod(depthMap,uv,0.).r;
    return vec3((uv-.5)*lens.xy,-1.)/mix(lens.z,lens.w,depth);
}
vec3 tangentAt(vec2 uv,vec2 stepUV,vec3 center){
    vec3 a=samplePosition(uv+stepUV)-center;
    vec3 b=center-samplePosition(uv-stepUV);
    return abs(a.z)<abs(b.z)?a:b;
}
void main(){
    vec2 uv=(floor(st/texel)+.5)*texel;
    vec3 p=samplePosition(uv);
    float z=-p.z;
    if(z>27.){gl_FragColor=vec4(0.);return;}
    vec3 n=normalize(cross(tangentAt(uv,vec2(texel.x,0.),p),tangentAt(uv,vec2(0.,texel.y),p)));
    float pixel=z*lens.y*texel.y;
    float radius=clamp(.27/pixel,5.,72.);
    float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec2 ray=vec2(cos(angle),sin(angle));
    float shade=0.;
    const int N=18;
    for(int j=0;j<N;j++){
       float fraction=(float(j)+.65)/float(N);
       vec2 q=uv+round(ray*(1.5+radius*fraction*fraction))*texel;
       vec3 delta=samplePosition(q)-p;
       float d2=dot(delta,delta);
       float cosine=max(0.,dot(n,delta)*inversesqrt(d2+.0000001)-.094);
       float falloff=1.-smoothstep(.001,.126,d2);
       if(all(greaterThan(q,vec2(0.))) && all(lessThan(q,vec2(1.))))shade+=cosine*falloff;
       ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
    }
    // Keep log depth with the estimate for the edge-aware upscale.
    float key=(log2(z)+6.)/12.;
    gl_FragColor=vec4(shade*2./float(N)*(1.-smoothstep(11.,27.,z)),key,0.,1.);
}
