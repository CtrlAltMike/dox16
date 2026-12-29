uniform sampler2D ripples;
uniform float timer;

// The lake and the sunlight it throws onto the ceiling share these wakes.
const mat2 wakeAxis=mat2(.934,.358,-.358,.934);
vec2 wakeUV(vec2 p){
    return p*wakeAxis*vec2(.043,.058)+timer*vec2(.006,-.019);
}

// In the foreground scene north is -X and east is -Z. The first
// coordinate increases downwind from the southwest, the second across it.
const mat2 breezeAxes=mat2(-.70710678,-.70710678,.70710678,-.70710678);
float lakeBreeze(vec2 p){
    vec2 a=p*breezeAxes;
    // Each patch rides the breeze at 2.8 m/s. Give the leading edge
    // some curvature and leave a softer trail as the chop dies down.
    vec2 advected=vec2(a.x-2.8*timer,a.y);
    float time=1.2-advected.x/2.8+2.4*(skyGrain(advected*.092)-.5);
    float event=floor((time+2.)/24.);
    float seed=hash(vec2(71.4,event));
    float age=time-24.*event-4.7*seed;
    float front=smoothstep(.7,3.8,age)*(1.-smoothstep(5.4+seed,10.9+2.*seed,age));
    float patches=skyGrain(advected*vec2(.142,.066)+event*3.87);
    float broken=skyGrain(advected*vec2(.37,.16)+.12*timer);
    return front*(.74+.25*seed)*smoothstep(.062,.619,.72*patches+.28*broken);
}
vec2 windSlope(vec2 p,float strength){
    // Short gravity waves propagate more slowly than the gust itself.
    vec2 a=p*breezeAxes;
    vec2 q=a*vec2(.29,.123)-timer*vec2(.128,.003);
    vec2 fine=texture2D(ripples,q,-.32).rg*2.-1.;
    vec2 across=texture2D(ripples,vec2(.41*a.x-.10*a.y,.16*a.y+.074*a.x)
                          -timer*vec2(.15,.021)+.013*fine,-.28).rg*2.-1.;
    return strength*((fine*vec2(.161,.051)+across*vec2(.084,.031))*transpose(breezeAxes));
}
