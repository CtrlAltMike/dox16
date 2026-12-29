uniform highp sampler2D roomDepth;
varying vec4 clip;
varying float facing;

void main(){
    vec2 uv=.5+.5*clip.xy/clip.w;
    float depth=texture2D(roomDepth,uv).r;
    float tolerance=.0000006+fwidth(gl_FragCoord.z);
    if(isNight>.5 || facing<=0. || wp.z< -3.8 || abs(depth-gl_FragCoord.z)>tolerance)discard;

    // Trace the flat-water reflection back to the lake. Broad wakes bend
    // the bands of focused light while smaller waves split and rejoin them.
    vec2 p=wp.xz+(wp.y-lakeY)*sun.xz/sun.y;
    vec2 swell=textureLod(ripples,wakeUV(p),3.2).rg-.5;
    float breeze=lakeBreeze(p);
    vec2 q=p+vec2(.37,.26)*swell+.52*windSlope(p,breeze);
    float a=dot(q,vec2(5.2,22.1))-1.54*timer;
    float b=dot(q,vec2(-8.8,12.7))+.96*timer;
    float c=dot(q,vec2(9.2,5.3))+.74*timer;
    float folds=sin(a+.55*sin(c)+.34*cos(1.8*c-.36*b))+.63*sin(b+.57*sin(c))+.28*cos(c-b);
    float focus=exp(-6.5*folds*folds);
    float glint=.73+.27*cos(b+.56*sin(c));
    float reach=exp(-.65*abs(wp.z+1.25))*smoothstep(-3.8,-2.9,wp.z);
    float gain=reach*sqrt(facing)*(.012+.345*focus*glint*(1.-.24*breeze));
    gl_FragColor=vec4(gain*vec3(1.,.91,.73),1.);
}
