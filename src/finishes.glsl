// Surface details in metres. Keep thread, grain and seams fixed to the
// furniture at every zoom, and filter out detail smaller than a pixel.
vec3 perturb(vec3 n,vec3 dx,vec3 dy,float height){
    vec3 a=cross(dy,n),b=cross(n,dx);
    float det=dot(dx,a);
    vec3 slope=a*dFdx(height)+b*dFdy(height);
    return normalize(n-slope*sign(det)/(abs(det)+.000000025));
}

uniform float hatScale;
void upholstery(inout vec3 albedo,inout vec3 n,vec3 dx,vec3 dy){
    vec2 p=vec2(wp.x+.67*wp.z,wp.y+.77*wp.z);
    float scale=max(length(dx),length(dy));
    float fine=1.-smoothstep(.0007,.0032,scale);
    vec2 thread=p*vec2(464.,377.);
    float weave=sin(thread.x*6.283)*cos(thread.y*6.283);
    float slub=skyGrain(p*238.)-.5;
    float fibre=skyGrain(p*vec2(94.,378.))-.5;
    albedo*=1.+.14*slub+.12*fibre+.118*fine*weave;
    float relief=(.00025*weave+.00044*fibre)*fine+.00027*slub;
    if(wp.x< -1.815 && wp.x> -4.21 && wp.z> -1.15 && wp.y<1.02){
        // Two close rows of piping follow the three separate seat pads.
        float x=mod(wp.x+3.0108144+.33528,.67056)-.33528;
        // Soft contact from the hat around the rounded cushion. Its pile
        // and the hanging tip extend beyond the screen-space shadow.
        if((id==76.||id==73.) && abs(wp.x+2.95)<.4 && wp.y>.63){
            vec2 r=vec2(-wp.z-.473,wp.y-.957);
            float arc=.075*atan(max(.0,r.x),max(.0001,r.y));
            float t=min(arc,.097)+min(.0,r.x)+max(.0,.970-wp.y)*1.04;
            vec2 bend=vec2(0.,.0485);
            vec2 q=bend+(vec2(-wp.x-2.95,t)-bend)/hatScale;
            vec2 p=q-vec2(-.118,.044),dir=vec2(.659,-.752);
            float brim=length(p-dir*clamp(dot(p,dir),-.153,.153))-.06;
            float pom=length(q-vec2(.18,.273))-.042;
            float fold=max(max(-dot(p,vec2(.752,.659)),p.x-.29),
                           max(p.y-.146-.154*p.x,1.65*p.x-.30-p.y));
            float dist=min(fold,min(brim,pom));
            albedo*=.42+.27*smoothstep(-.018,.026,dist)+.31*smoothstep(-.01,.078,dist);
        }
        if(id==88. && wp.y<.5 && wp.z<-.59){
            float dist=abs(abs(wp.y-.4002)-.063+.0017*sin(28.*wp.x));
            float rim=smoothstep(.18,.8,abs(n.z)+abs(n.x));
            float cord=(1.-smoothstep(.001,.004+scale*.38,dist))*rim;
            float seam=(1.-smoothstep(.003,.009+scale*.44,dist))*rim;
            relief+=.0034*cord-.0016*seam;
            albedo*=1.-.43*seam+.36*cord;
        }
        // A slight pull in the linen around the covered buttons.
        if(id==76. && wp.y>.455 && wp.z<-.44 && wp.z>-.67 && n.z<-.5 && wp.x< -2. && wp.x> -4.02){
            vec2 q=vec2(abs(x)-.1402,wp.y-.747);
            float radius=length(q);
            float pull=exp(-radius*radius*350.);
            float button=1.-smoothstep(.007,.011+.3*scale,radius);
            float fold=pow(max(0.,1.-abs(q.x-.37*q.y)*95.),2.);
            relief+=.009*button-.014*pull-.004*fold*pull;
            albedo*=1.-.34*pull+.26*button-.16*fold*pull;
        }
    }
    n=perturb(n,dx,dy,relief);
}
void grainMap(inout vec3 albedo,inout vec3 n,vec3 dx,vec3 dy){
    vec2 p=vec2(wp.x,wp.z+wp.y);
    if(id==85. && wp.z< -1.3 && wp.z> -1.85 && wp.x> -3.2 && wp.x< -1.7 && wp.y<.45){
        // The cut ends of the maple show the continuation of the growth rings.
        float board=floor((p.y+.04)*9.);
        float drift=skyGrain(p*vec2(1.87,8.));
        float u=p.y+.013*drift+.0018*sin(13.*p.x+board)+.04*hash(vec2(board,.5));
        float ring=skyGrain(vec2(4.3*p.x,u*196.));
        float fine=skyGrain(vec2(9.3*p.x,u*570.));
        float growth=sin(457.*u+6.*ring);
        float grain=(.135*growth+.31*(ring-.5)+.16*(fine-.5));
        float vis=1.-smoothstep(.002,.016,length(fwidth(p)));
        albedo*=vec3(.91,.938,1.04)*(.954+.092*hash(vec2(board,12.))+grain*vis);
        n=perturb(n,dx,dy,.00038*grain*vis);
    }
}
void hideGrain(inout vec3 albedo,inout vec3 n,vec3 dx,vec3 dy){
    vec2 p=wp.xy+wp.z*vec2(.68,.87);
    vec2 seed=p*281.;
    float detail=1.-smoothstep(.001,.006,max(length(dx),length(dy)));
    float pebbles=skyGrain(seed)+.49*skyGrain(seed*1.89)-.735;
    float wear=skyGrain(12.*p)-.5;
    float ridges=sin(p.y*358.+8.*skyGrain(p*11.))*smoothstep(.52,.94,skyGrain(p*9.));
    albedo*=.98+.26*pebbles*detail+.12*wear+.074*ridges;
    n=perturb(n,dx,dy,detail*.00057*pebbles+.00044*ridges+.0012*wear);
}
