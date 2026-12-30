uniform sampler2D grit;
varying vec4 cutFace;
varying vec3 slope;
void main(){
    vec3 N=normalize(slope);
    vec3 eye=normalize(cameraPosition-wp);
    if(dot(N,eye)<0.)N=-N;
    // Follow the rake of the smaller face at the hip.
    bool hip=abs(N.x)>.38&&abs(N.y)>.67;
    vec2 p=hip?vec2(wp.z,-wp.x):vec2(wp.x,.10969-wp.z);
    vec3 g=texture2D(grit,p*vec2(1.42,1.54)).rgb-.5;
    vec3 chips=texture2D(grit,p*vec2(.46,.52)).rgb-.5;
    float gritValue=1.+.68*g.r+.26*chips.r;
    float exposure=skyGrain(p*vec2(1.68,1.01));
    float runoff=.64*skyGrain(p*vec2(10.,1.24))+.36*skyGrain(p*vec2(47.,3.8));
    float stone=skyGrain(p*vec2(4.5,5.3));
    float shade=.665;
    float row=p.y/(hip?.12455:.134112);
    float filterWidth=max(.002,fwidth(row));
    if(cutFace.w>0.){
        // Coarser granules collect at the overlap. A fine highlight picks
        // out the exposed lip. Both should fade before the row goes subpixel.
        float dy=cutFace.y/(hip?.12455:.134112);
        float line=1.-smoothstep(.01,.052+filterWidth,dy);
        float upper=smoothstep(.76,.985,dy);
        float contour=1.+.118*line-.29*upper;
        shade=cutFace.w*cutFace.z*mix(contour,.96,smoothstep(.13,.9,filterWidth));
    }
    vec3 colour=mix(vec3(.315,.333,.364),vec3(.472,.44,.402),.13+.39*stone+.38*exposure);
    colour+=vec3(.023,.009,-.006)*(chips.g+g.b);
    colour*=gritValue*shade*(.77+.26*runoff+.15*stone+.06*exposure);
    float collar=length((wp.xz+vec2(5.166,1.143))*vec2(1.,1.082));
    colour*=mix(.56,1.,smoothstep(.152,.236,collar));
    float streak=exp(-7.*abs(wp.x+5.166+.021*runoff))*smoothstep(-1.16,-.94,wp.z);
    colour=mix(colour,colour*vec3(.83,.69,.61),streak*(.28+.61*runoff));
    vec3 roughN=normalize(N+vec3(g.g,.0,g.b)*.41+vec3(chips.b,.0,chips.g)*.17);
    float lit=sunlightAt(wp,N);
    vec3 sky=vec3(.43,.52,.65)*(.67+.33*N.y);
    vec3 key=vec3(.96,.857,.76)*max(0.,dot(sun,roughN))*lit;
    float dust=pow(max(0.,dot(normalize(eye+sun),roughN)),8.);
    vec3 c=pow(max(colour,vec3(.001)),vec3(2.2))*(sky+key)+.006*lit*dust;
    if(cutFace.z<0.){
       float edge=smoothstep(.207,.22,abs(cutFace.x));
       float weather=skyGrain(p*vec2(112.,19.));
       c=vec3(.117,.126,.134)*(sky+key)*cutFace.w*(.76+.36*weather+.24*edge);
       c*=mix(.37,1.,smoothstep(.104,.19,collar));
       if(cutFace.z< -1.5)c*=.36;
    }
    c*=mix(vec3(1.),vec3(.055,.087,.128),isNight);
    if(secondary>2.5)c=.5*sqrt(c);
    else c=grade(c);
    gl_FragColor=vec4(c,1.);
}
