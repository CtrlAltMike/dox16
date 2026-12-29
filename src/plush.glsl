// The room and inspection pass both composite in display space.
varying vec3 normalV,pointV,local;
varying float shadeV;
varying vec2 stitch;
uniform float isNight,lift,finish;
uniform vec3 tint;
uniform sampler2D printMap;

float grain(vec3 p){
    p=fract(p*vec3(.1031,.1030,.0973));
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z)-.5;
}
void main(){
    vec3 n=normalize(normalV),eye=normalize(-pointV);
    vec3 light=normalize(vec3(-.62,.79,.58));
    float key=dot(n,light);
    float sky=max(0.,dot(n,normalize(vec3(.55,.48,-.7))));
    float edge=1.-clamp(dot(n,eye),0.,1.);
    float gloss=max(0.,dot(n,normalize(eye+light)));
    float nearView=1.-smoothstep(.75,2.,-pointV.z);
    float fuzz=grain(floor(local*vec3(52.,33.,52.)));
    float soft=.62+.398*key+.18*sky+.069*n.y;
    vec3 col=tint;
    if(finish<1.5){
        // Short, brushed backing between the tufts. Each guard hair has
        // a slightly darker root and a translucent-looking yellow tip.
        float tuft=sin(19.*local.x+11.*local.y+25.*local.z+
                    2.4*sin(13.*local.z-5.*local.y));
        float nap=(.95+nearView*(.158*fuzz+.05*tuft))*(shadeV>0.?shadeV:1.);
        if(finish>.5)nap=stitch.x*(.913+.272*stitch.y)+.045*fuzz;
        col*=nap*soft;
        col+=vec3(.98,.99,.58)*(.1*sky+.15*edge*edge+.058*pow(gloss,9.));
        col+=vec3(.047,.031,.011)*(1.-max(key,0.));
    }else if(finish<2.5){
        col*=.24+.78*soft+nearView*.14*fuzz;
        col+=.059*edge*edge;
    }else if(finish<3.5){
        // The yellow plastic eyes have a little black horseshoe print.
        vec2 iris=(local.xy-vec2(.255,.054))/vec2(.237,.562);
        float black=(1.-smoothstep(.93,1.04,length(iris)))*
                    smoothstep(.50,.62,length(iris-vec2(0.,.451)));
        col=mix(col,vec3(.035,.021,.008),black)*(.52+.6*soft);
        col+=vec3(1.,1.,.93)*(.67*pow(gloss,136.)+.12*pow(gloss,13.));
        col+=.19*pow(edge,3.);
    }else if(finish<4.5){
        vec3 r=reflect(-eye,n);
        col*=.45+.37*r.y+.24*sin(9.*r.y-4.*r.x)+.7*pow(gloss,12.);
        col+=.39*smoothstep(.8,.92,sin(r.y*12.+3.*r.x))+.3*edge*edge;
    }else{
        col=texture2D(printMap,stitch).rgb*(.55+.54*soft)+.12*pow(gloss,16.);
    }
    col*=mix(vec3(.89,.88,.85),vec3(1.),lift);
    col*=mix(vec3(1.),vec3(.76,.54,.39),isNight*(1.-lift));
    gl_FragColor=vec4(col,1.);
}
