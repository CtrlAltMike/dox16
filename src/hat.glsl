uniform float isNight;
uniform float secondary;
uniform vec2 bathPlane;
varying vec3 wp,axis;
varying vec2 weave;

float fleck(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
}

void main(){
    if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
    vec3 n=normalize(axis);
    vec3 eye=normalize(cameraPosition-wp);
    float rim=pow(1.-abs(dot(n,eye)),3.);
    float windowLight=clamp(dot(n,vec3(.25,.57,.782)),0.,1.);
    float fill=dot(n,vec3(-.52,.74,-.426));
    float nap=fleck(floor((wp.xy+wp.z*vec2(.56,.78))*1210.))-.5;
    float light=.74+.18*fill+.35*windowLight+.12*n.y;
    vec3 col;
    #ifdef PLAID
        // Red and near-black yarn cross in diagonal pairs in the mixed
        // squares. Average the twill before its pitch drops below a pixel.
        vec2 p=weave/.048+vec2(.43,.28);
        vec2 d=clamp(fwidth(p),vec2(.003),vec2(.9));
        vec2 yarn=smoothstep(-d*.52,d*.52,abs(mod(p,2.)-1.)-.5);
        float phase=21.*(p.x-p.y)+.135*nap;
        float thread=sin(6.283185*phase);
        float detail=1.-smoothstep(.19,.65,fwidth(phase));
        float twill=.50+.48*detail*smoothstep(-.5,.5,thread)-.24*detail;
        float red=mix(yarn.x,yarn.y,twill);
        col=mix(vec3(.077,.061,.078),vec3(.934,.041,.149),red);
        float gather=.61+.39*smoothstep(.041,.086,weave.y);
        gather*=1.-.38*smoothstep(.299,.372,weave.y);
        col*=light*gather*(1.+.24*nap+.044*thread*detail);
        col+=vec3(.073,.055,.057)*rim+.024*nap;
    #else
        float tufts=sin(125.*wp.x+5.*sin(32.*wp.y+62.*wp.z));
        float shade=.71+.11*tufts+.29*nap;
        #ifdef HAIR
           shade=weave.x*(.71+.68*weave.y)+.075*nap;
        #endif
        col=mix(vec3(.267,.196,.156),vec3(.955,.912,.845),clamp(shade-.33,.0,1.));
        col=col*light+.048*rim+.067*windowLight;
    #endif
    col*=mix(vec3(1.),vec3(.78,.57,.408)*(.88+.2*fill),isNight);
    if(secondary>2.5)col*=.5;
    gl_FragColor=vec4(col,1.);
}
