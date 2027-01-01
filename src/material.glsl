uniform float timer;
uniform highp sampler2DShadow harborDepth;
uniform mat4 harborVP;
uniform sampler2D image;
uniform sampler2D bathTex;
#ifdef DOCK_GLASS
uniform sampler2D pierView;
uniform vec4 pierUV;
#endif
uniform mat4 bathVP;
uniform vec2 bathPlane;
uniform sampler2D illumination;
uniform sampler2D transfer;
uniform highp sampler3D daylight;
uniform vec3 base;
uniform float metal;
uniform float rough;
uniform float alpha;
uniform float id;
uniform float door;
uniform float hingeAngle;
uniform float wood;
uniform float cloth;
uniform float pillowLift;
uniform float cedar;
uniform float glow;
#ifdef FIR
uniform float leaf;
uniform float bulb;
varying vec3 holiday;
#endif
uniform float artGain;
uniform float outdoor;
varying vec2 tex;
varying vec2 atlas;
varying vec3 norm;
varying vec3 vertexLight;
varying float lakeHeight;
// FINISHES
// Look up the irradiance facing each axis on this side of the surface.
// Offset just past half a cell so the wall itself cannot darken the lookup.
vec4 daylightAt(vec3 pos,vec3 n){
    vec3 size=vec3(56.,36.,60.);
    vec3 p=clamp((pos+.133*n+vec3(8.56,.08,9.36))/.16+.5,vec3(.5),size-.5);
    vec3 uv=p/(size*vec3(2.,3.,1.));
    vec3 side=step(n,vec3(0.))*.5;
    vec4 x=texture(daylight,uv+vec3(side.x,0.,0.));
    vec4 y=texture(daylight,uv+vec3(side.y,1./3.,0.));
    vec4 z=texture(daylight,uv+vec3(side.z,2./3.,0.));
    vec3 w=n*n;
    return (w.x*x*x+w.y*y*y+w.z*z*z)*vec4(2.,2.,2.,1.);
}
// Suppress Monte Carlo variation on painted walls. Limit the kernel to
// neighbours with similar illumination so it cannot blur a window shadow.
float denoiseSky(vec2 center,float value){
    vec2 dx=1.73/vec2(textureSize(illumination,0));
    float total=value*1.5,weights=1.5;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        if(i==0 && j==0)continue;
        float sampleLight=textureLod(illumination,center+dx*vec2(float(i),float(j)),0.).r;
        float w=1.-smoothstep(.029,.101,abs(sampleLight-value));
        total+=w*sampleLight;
        weights+=w;
    }
    return total/weights;
}
// Higher density ray tracing on surfaces receiving small, detailed shadows.
// The red channel is short-range visibility. Green carries diffuse daylight.
vec2 receiver(vec3 p,vec3 n){
    if(n.y<.84)return vec2(-1.);
    vec2 st=(p.xz+vec2(9.1,9.2))/vec2(9.6,20.8);
    if(id==41. && (abs(p.y-.9205)<.005 || abs(p.y-1.1339)<.005))
        st=vec2(0.,.75)+(p.xz+vec2(8.1,7.7))/vec2(5.3,16.);
    else if(p.x>.28 && p.x<2.88 && abs(p.y+.016)<.019 && p.z<.8 && p.z> -9.7)
        st=vec2(.5,.75)+(p.xz-vec2(.28,-9.7))/vec2(5.2,42.);
    else if(p.x< -9.08 || p.x>.48 || p.z< -9.18 || p.z>1.17)return vec2(-1.);
    else if(abs(p.y-2.777)<.012 && p.z< -4.08)st.y+=.5;
    else if(abs(p.y)>.017)return vec2(-1.);
    vec2 d=vec2(.87/1024.,.87/2048.);
    return .25*(texture2D(transfer,st+d).rg+texture2D(transfer,st-d).rg
              +texture2D(transfer,st+d*vec2(1.,-1.)).rg+texture2D(transfer,st-d*vec2(1.,-1.)).rg);
}
void main(){
    if(lakeHeight<lakeY-.001)discard;
    vec3 plan=vec3(-wp.x,-wp.z,wp.y)/.3048;
    if(secondary==2.&&(wp.x-bathPlane.x)*bathPlane.y<.0035)discard;
    if(id==64.){
        // An opaque backing for the reverse, the secondary passes and cutaways.
        // Never let a vanity sample the panoramic environment as a metal.
        vec3 room=mix(vec3(.67,.652,.62),vec3(.31,.269,.219),isNight);
        if(secondary<.5 && abs(wp.x-bathPlane.x)<.001 && abs(bathPlane.y)>.5){
            vec4 coord=bathVP*vec4(wp,1.);
            vec2 uv=coord.xy/coord.w*.5+.5;
            vec4 reflectedRoom=texture2D(bathTex,uv);
            room=reflectedRoom.rgb+room*(1.-reflectedRoom.a);
        }
        gl_FragColor=vec4(room*vec3(.915,.957,.945)+vec3(.023,.024,.027),1.);
        return;
    }
    vec3 eye=normalize(cameraPosition-wp);
    vec3 n=normalize(norm);
    if(dot(n,eye)<0.)n=-n;
    float ndv=sat(dot(n,eye));
    vec3 reflected=reflect(-eye,n);
    float fr=pow(1.-ndv,4.);
    vec3 env=environment(reflected,wp.y-lakeY);
    if(door==1.&&(id==5.||id==14.)){
        vec2 paneUV=vec2(dot(wp.xz-vec2(-.5696712,-4.4016168),vec2(cos(hingeAngle),-sin(hingeAngle))),wp.y);
        vec2 ripples=vec2(skyGrain(paneUV*vec2(92.,36.)),skyGrain(paneUV*vec2(61.,97.)))-.5;
        vec3 d=normalize(reflected+vec3(ripples*.137,.0));
        vec3 glass=environment(d,wp.y-lakeY)*vec3(.79,.88,.928)+vec3(.067,.081,.076);
        // Etched inner pane, with reflections confined to the beveled perimeter.
        float bevel=step(.08,1.-abs(dot(n,vec3(sin(hingeAngle),0.,cos(hingeAngle)))));
        float facing=smoothstep(-.25,.25,dot(eye,vec3(sin(hingeAngle),0.,cos(hingeAngle))));
        if(secondary<2.5){
            vec3 dock=grade(roomLight(8,wp,d,.08));
            glass=mix(glass,dock,.83);
        }
        float grain=skyGrain(paneUV*257.)-.5;
        float flutes=sin(paneUV.x*764.+ripples.y*2.4);
        vec3 frosted=mix(vec3(.567,.621,.627),vec3(1.,.966,.851),facing);
        frosted*=.82+.22*smoothstep(1.,1.8,wp.y)+.18*ripples.x+.23*grain+.054*flutes;
        frosted*=mix(vec3(1.),vec3(.44,.35,.263),isNight);
        vec3 transmitted=mix(frosted,glass,.23+.19*fr+.12*bevel);
        if(id==14.)gl_FragColor=vec4(transmitted,.76+.11*fr);
        else gl_FragColor=vec4(mix(frosted,glass,.41+.48*bevel),.2+.19*fr+.27*bevel);

        return;
    }
    if(id==5.){
        if(secondary>2.5)discard;
        #ifdef DOCK_GLASS
        if(eye.x>0.&&cut<.5){
            vec2 uv=(wp.zy-pierUV.xy)*pierUV.zw;
            float fade=secondary>0.?1.:smoothstep(.75*PIER_RANGE,PIER_RANGE,distance(cameraPosition,wp));
            vec3 pier=texture2D(pierView,uv).rgb;
            if(fade>0.)pier=mix(pier,grade(roomLight(10,wp,reflected,.12)),fade);
            float coating=mix(.24,.085,isNight);
            float weight=mix(coating,.9,pow(1.-abs(eye.x),5.));
            gl_FragColor=vec4(pier*vec3(.93,.975,1.),weight);
            return;
        }
        #endif
        vec3 pane=env;
        bool inner=interior>.5 && secondary==0. && wp.z> -9.17 && wp.x> -8.52 && wp.x<.24;
        if(inner)pane=grade(roomLight(roomAt(wp+.12*n),wp,reflected,.045));
        // The cottage windows across the pier are visible in the glass as
        // well. Use the dock capture here to avoid a recursive mirror pass.
        else if(abs(wp.x-3.31)<.05 && wp.z> -16. && wp.z< -1. && n.x< -.9)
            pane=grade(roomLight(10,wp,reflected,.12));
        // The two side walls across the narrow gap are outside the probe
        // box. Sample by direction so their reflections don't pin to a corner.
        else if(n.z>.9 && wp.z> -11. && wp.z< -10. && wp.x> -8.4 && wp.x<10.2)
            pane=grade(roomLight(10,bounds[30],reflected,.16));
        vec3 col=pane*vec3(.864,.936,.96)+vec3(.01,.02,.024);
        float al=inner ? .051+.48*fr : .39+.57*fr;
        if(isNight>.5)al=inner?.19+.42*fr:al*.42;
        gl_FragColor=vec4(col,al);
        return;
    }
    vec3 alb=texture2D(image,tex).rgb;
    // The pool on the elevated terrace has a different surface from the lake.
    if(glow < -2.5){
        vec2 p=wp.xz;
        float shimmer=skyGrain(4.1*p+vec2(timer*.06,.0));
        float ripple=abs(sin(11.*p.x+4.*shimmer)*cos(p.y*13.+shimmer*6.5));
        vec3 color=mix(vec3(.123,.593,.716),vec3(.45,.85,.875),.3+.4*shimmer+.3*pow(ripple,4.));
        gl_FragColor=vec4(color*mix(1.,.38,isNight),1.);
        return;
    }
    // Backlit iMac screen with a faint reflection of the side window.
    if(glow < -1.5){
        gl_FragColor=vec4(alb*(.94-.2*isNight)+env*(.025+.09*fr),1.);
        return;
    }
    if((door==1.||door==2.)&&id==13.)alb=alb*vec3(1.08,1.10,1.14);
    if(artGain>0.)alb=pow(alb,vec3(.936))*pow(artGain,.451);
    if(outdoor>.5){
        // Small wear marks and sun bleaching on board ends and dock fittings.
        vec2 coords=wp.xy+wp.z*vec2(.4773,.9541);
        float patina=.5*hash(floor(coords*204.))+.3*hash(floor(coords*34.))+.2*hash(floor(coords*7.))-.5;
        float crossGrain=.015*cos(998.*wp.y+sin(12.*(wp.x+wp.z))*2.);
        alb*=1.+.135*patina+crossGrain;
    }
    float pattern=dot(alb,vec3(.25,.62,.13));
    if(cedar>.5){
        vec2 wall=vec2(wp.x+wp.z,wp.y);
        float bleaching=skyGrain(wall*vec2(1.93,1.18));
        float rain=skyGrain(wall*vec2(25.,2.9))*.65+skyGrain(wall*vec2(81.,6.7))*.35;
        float stain=skyGrain(wall*vec2(93.,10.5));
        float m=smoothstep(-.14,.54,wp.y+.055*sin(wp.x*23.+wp.z*23.));
        alb=mix(alb,vec3(.668,.623,.584),.09+.27*bleaching);
        alb*=mix(vec3(.696,.72,.748),vec3(1.086,1.04,1.),smoothstep(.0,.864,rain));
        alb*=.935+.125*stain;
        alb*=mix(vec3(.77,.81,.685),vec3(1.009,1.009,1.028),m);
        float lines=sin(tex.x*1935.+sin(tex.y*61.))*sin(tex.x*1398.+tex.y*11.);
        alb+=.029*lines*(1.-smoothstep(.0003,.003,fwidth(tex.x)));
    }
    if(id==36.&&n.y>.68&&wp.y>1.9){
        // Neighbouring gables turn through 90 degrees along the pier.
        // Keep courses off flat roofs and non-roof uses of the same slate.
        vec2 p=abs(n.x)>abs(n.z)?wp.zx:wp.xz;
        float row=wp.y/(.138*max(.18,length(n.xz)));
        float tab=p.x/.237+floor(row)*.533;
        float width=fwidth(row);
        float weight=1.-smoothstep(.19,.93,width);
        float stone=hash(vec2(floor(row),floor(tab)));
        float shade=(.81+.33*stone)*(.62+.38*smoothstep(.0,.045,fract(tab)));
        shade*=1.-.34*smoothstep(.68,.99,fract(row));
        alb=(.52*alb+vec3(.235,.239,.248))*mix(.92,shade,weight*step(.003,length(n.xz)));
    }
    if(id==133.||id==134.){
        // Inflatable fabric and vulcanised joints. Soften the whites
        // and break up the perfect sheen on the exposed shoulders.
        vec2 tube=vec2(wp.x+.69*wp.y,wp.z-.33*wp.y);
        float weave=hash(floor(tube*521.))-.5;
        float grain=skyGrain(tube*78.)-.5;
        float clear=1.-smoothstep(.001,.006,length(fwidth(tube)));
        alb*=vec3(.925,.939,.942)*(.983+.044*grain+.099*weave*clear);
        if(id==134.)alb*=vec3(.52,.586,.674);
    }
    if(id==37.)alb=alb*vec3(1.09,1.095,1.03);
    if(id==16.)alb=alb*vec3(1.15,1.17,1.19);
    if(id==48.)alb*=vec3(.84,.94,.93);
    if(id==47.)alb=alb*vec3(1.155,1.135,1.12);
    if(cloth>.0){
        float nap=sin(tex.x*1508.)*cos(tex.y*1486.)*.034;
        alb+=nap*(1.-smoothstep(.00035,.004,length(fwidth(tex))));
    }
    if(wood+cloth>0.){
        vec3 dx=dFdx(wp),dy=dFdy(wp);
        vec3 t1=cross(dy,n),t2=cross(n,dx);
        float det=dot(dx,t1);
        vec3 grad=(t1*dFdx(pattern)+t2*dFdy(pattern))*sign(det);
        n=normalize(n-grad*(wood*.00185+cloth*.00097)/(abs(det)+.00000003));
    }
    vec3 albedo=pow(max(alb,vec3(.001)),vec3(2.2))*base;
    #ifdef SHOWER_TILES
    // Integrate the grout across the pixel footprint. A literal slit
    // between the old bevelled tiles flickered, especially in the mirror.
    vec2 cell=vec2(abs(norm.x)>.5?-wp.z-7.432:-wp.x-1.907,wp.y-2.8337);
    vec2 pitch=vec2(.38715,.25725);
    vec2 dist=abs(fract(cell/pitch+.5)-.5)*pitch;
    vec2 reach=.5*max(fwidth(cell),vec2(.0001));
    vec2 joint=vec2(.00155,.00126);
    vec2 coverage=clamp((min(dist+reach,joint)-max(dist-reach,-joint))/(2.*reach),0.,1.);
    albedo*=1.-.69*max(coverage.x,coverage.y);
    #endif
    vec3 screenX=dFdx(wp),screenY=dFdy(wp);
    if(cloth>.5 && id!=113. && id!=17.)upholstery(albedo,n,screenX,screenY);
    if(id==85.)grainMap(albedo,n,screenX,screenY);
    if(id==79.||id==80.||id==94.)hideGrain(albedo,n,screenX,screenY);
    vec3 v=atlas.x<.00001?vertexLight:texture2D(illumination,atlas).rgb;
    if(atlas.x>.00001 && (id==2.||id==4.||id==8.||id==41.||id==50.))v.x=denoiseSky(atlas,v.x);
    // As the case comes up, soften the baked contact shadow on the two
    // fabric surfaces that were touching. Leave the quilt and seams alone.
    if(pillowLift>0. && id==50. && wp.y>.54 && wp.y<.71){
        vec2 q=abs(wp.xz-vec2(-.974,-6.44));
        float contactArea=1.-smoothstep(.76,1.18,length(q/vec2(.4,.26)));
        vec2 fill=vec2(.304,.221)+.043*norm.y;
        v.xz=mix(v.xz,max(v.xz,fill),contactArea*smoothstep(.0,.52,pillowLift));
    }
    // The door light map still contains the silhouettes of the old papers.
    // Continue the clean enamel's sky and lamp levels across their footprints,
    // retaining the darker strip behind the handles and the recessed seam.
    if(id==41. && abs(wp.z+8.15232)<.0002 && n.z>.99 && wp.x> -6.92 && wp.x< -6.15){
        float clean=smoothstep(-6.92,-6.84,wp.x)*smoothstep(.81,.9,wp.y);
        float shade=1.-smoothstep(-6.91,-6.63,wp.x);
        v.xz=mix(v.xz,vec2(.374-.065*shade,.266+.017*wp.y-.134*shade*shade),clean);
    }
    // Carry the plaster lighting across the former square corners on both
    // sides of the office overlook, flush to the edge of the opening.
    if(id==2. && abs(n.z)>.99 && (abs(wp.z+4.51883)<.0002 || abs(wp.z+4.30574)<.0002)){
        vec2 p=wp.xy-vec2(-2.1179,3.707);
        // Follow the original light gradient from the ceiling fixture into
        // the office corner, and the reverse gradient beneath the roof beam.
        vec2 level;
        if(wp.z< -4.4){
            float corner=smoothstep(-.487,-.32,p.x);
            level=mix(vec2(.25,.17),vec2(.384,.409)+p.y*vec2(.04,.16),corner);
        }else{
            float corner=smoothstep(.23,.506,p.x);
            level=mix(vec2(.347,.292)-p.y*vec2(.043,.055),vec2(.21,.095),corner);
            level=mix(level,vec2(.194,.104),smoothstep(.30,.551,p.y));
        }
        float blend=smoothstep(.478,.657,max(abs(p.x),abs(p.y)));
        v=mix(vec3(level.x,0.,level.y),v,blend);
    }
    // The circular opening crosses many narrow triangles with unrelated
    // light samples. Blend the reveal continuously into the painted wall.
    if(id==90. && wp.x< -8.27 && wp.x> -8.43){
        float r=length(wp.yz-vec2(1.22525,-2.9077));
        float reveal=1.-smoothstep(.786,.852,r);
        vec3 shade=vec3(.337+.085*n.y,.0,.311+.037*n.y);
        v=mix(v,shade,reveal);
    }
    // Soft contact at the new rim and the folded towels. These small
    // surfaces are not in the floor and kitchen transfer map.
    if(id==41. && n.y>.99 && abs(wp.y-(wp.y>2.?3.6515:.8839))<.001){
        bool upper=wp.y>2.;
        vec2 p=wp.xz+(upper?vec2(4.4562,8.1656):vec2(3.743,7.9065));
        vec2 q=abs(p)-vec2(.071,.12);
        float rim=length(max(q,0.))-.18;
        float towels=length(max(abs(p+vec2(0.,.4))-vec2(.113,.075),0.));
        float d=length(p-vec2(upper?-.149:.149,.3875))-.033;
        if(upper){
            d=min(d,length(p-vec2(-.044,.396))-.045);
            d=min(d,length(vec2(abs(p.x-.115)-.0535,p.y-.4036))-.034);
        }
        v*=.68+.32*smoothstep(-.006,.023,min(min(rim,towels),d));
    }
    vec3 light=v*v;
    float sky=light.x;
    float direct=light.y;
    float lamp=light.z/.55;
    vec2 field=receiver(wp,normalize(norm));
    if(field.x>=0. && cut<.5){
        float occlusion=1.-field.x;
        sky=mix(sky,field.y*field.y*1.14,.44);
        sky*=1.-.76*occlusion;
        lamp*=1.-.71*occlusion;
        direct*=1.-.69*occlusion;
    }
    if(id==8.&&plan.x>27.10&&plan.x<27.70&&plan.y<13.3&&plan.z<8.9){
        float ring=length(plan.yz-vec2(9.54,4.02));
        float nearFrame=1.-smoothstep(2.59,2.85,ring);
        sky=mix(sky,.137+.018*n.y+.011*(plan.z-4.),nearFrame);
        lamp=mix(lamp,.241+.024*(plan.z-4.),nearFrame);
    }
    // Continuous bounced light across the thin plaster segments of the arch.
    if(id==2.&&abs(plan.x-5.36)<.007&&plan.y>10.38&&plan.y<14.43&&abs(n.x)>.99){
        float lower=1.-smoothstep(.03,1.3,plan.z);
        float shade=.185-.033*lower+.018*smoothstep(5.,7.2,plan.z);
        sky=mix(shade,sky,.28);
        lamp=max(lamp,.085);
    }
    if(plan.x>1.31&&plan.x<4.98&&plan.y>10.39&&plan.y<14.4&&abs(plan.z-.008)<.012){
        sky=max(sky,.135+.03*smoothstep(1.5,4.95,plan.x));
    }
    float open=smoothstep(.11,.39,sky);
    vec3 skyTint=mix(vec3(1.045,.985,.927),vec3(.75,.92,1.20),open);
    float access=smoothstep(.018,.235,sky);
    vec3 indirect=(sky*(1.02+.38*access)+.0035)*skyTint;
    if(interior>0. && isNight<.5 && cut<.5 && wp.y>-.025 && wp.x<.03 && wp.x> -8.42 && wp.z> -9.04 && wp.z<.04){
        vec4 irradiance=daylightAt(wp,n);
        // Reuse the fine surface visibility for contact. Limit light bleeding
        // through a partition when a probe straddles the window or roof.
        float limit=.044+1.73*sky;
        float blocked=1.-smoothstep(.0,.128,sky);
        vec3 bounced=irradiance.rgb*min(1.,limit/(irradiance.g+.001));
        bounced*=1.-.42*blocked*blocked;
        bounced=mix(bounced,vec3(bounced.g),.16);
        float exposed=min(irradiance.a,sky*1.4);
        vec3 diffuse=1.53*bounced*vec3(.975,1.,1.038)+vec3(.029,.052,.072)*exposed;
        indirect=mix(indirect,diffuse,.695*interior);
    }
    vec3 sunlit=vec3(1.17,1.038,.867)*direct;
    bool outdoors=wp.x>0. || wp.z>0. || wp.x< -8.39 || wp.z< -9.075 || (wp.x< -5.81 && wp.z> -1.4);
    if(isNight<.5 && cut<.5 && outdoors && distance(wp,vec3(-4.,1.,-4.))<13.){
        float lit=sunlightAt(wp,n);
        sunlit*=.14+.86*lit;
        float exposure=lit*max(0.,dot(n,sun))*smoothstep(.17,.46,sky);
        sunlit+=vec3(.395,.33,.254)*exposure;
        indirect*=mix(vec3(.78,.829,.92),vec3(1.),lit);
    }
    // Keep the piles and the wharf in the same light as the building.
    if(isNight<.5 && wp.x< -60. && wp.x> -112. && wp.z< -18. && wp.z> -81. && wp.y<5.){
        float lit=shadowAt(harborDepth,harborVP,wp+.024*n,n);
        sunlit*=.11+.89*lit;
        indirect*=mix(vec3(.56,.636,.73),vec3(1.),lit);
        float splash=1.-smoothstep(-.21,.32,wp.y+.113*skyGrain(wp.xz*7.7));
        albedo*=mix(vec3(1.),vec3(.48,.527,.343),splash);
        albedo*=.96+.085*skyGrain(vec2((wp.x+wp.z)*34.,wp.y*2.3));
    }
    float interiorGain=mix(1.,2.63,interior);
    bool sitting=plan.x<19.1&&plan.x>.2&&plan.y>0.&&plan.y<14.4&&plan.z<12.6;
    if(sitting)sunlit*=.93;
    vec3 lighting=(indirect+sunlit)*interiorGain;
    if(isNight>.5)lighting=vec3(.068,.106,.167)*sky+vec3(2.35,1.31,.69)*lamp*(.76+.36*interior);
    // Under-cabinet strip over the cutting board, with soft falloff along
    // the worktop and up the inside corner of the backsplash.
    if(wp.x< -6.66 && wp.x> -7.835 && wp.y<1.445 && wp.y>.58 && wp.z< -4.14 && wp.z> -5.89){
        vec3 L=vec3(-7.52,1.419,clamp(wp.z,-5.139,-4.323))-wp;
        float attenuation=max(0.,dot(n,normalize(L)))*max(0.,-normalize(L).y)/(.12+dot(L,L));
        lighting+=vec3(1.,.907,.761)*.213*attenuation*smoothstep(.0,.156,L.y)*(1.-smoothstep(.11,.66,abs(L.z)));
    }
    if(cut>.0)lighting=mix(lighting,vec3(.68+.36*n.y)*(.43+min(sky*3.,.73)),.64);
    if((door==1.||door==2.)&&isNight<.5){
        lighting+=vec3(.262,.208,.17)*(.55+.45*abs(n.z))*(1.-.48*interior);
    }
    if(wp.x> -1.65 && wp.x<.36 && wp.z> -5.78 && wp.z< -4.4 && wp.y<2.7){
        vec3 toLight=vec3(-.392,1.752,-4.673)-wp;
        float dist=length(toLight);
        float upDown=.52+.48*abs(toLight.y/(dist+.01));
        float falloff=(1.-smoothstep(.48,.97,dist))/(.037+dist*dist);
        lighting+=vec3(1.,.545,.215)*falloff*upDown*(.072+.21*isNight)*max(.12,dot(n,normalize(toLight)));
    }
    if(artGain>0.)lighting=mix(lighting,vec3(.83,.809,.794)*mix(1.,.14,isNight),mix(.38,.68,isNight));
    if(id>=66.&&outdoor<.5&&isNight<.5)lighting+=vec3(.065,.056,.046)*(.15+.85*access);
    float ndl=sat(dot(n,sun));
    vec3 H=normalize(sun+eye);
    float spec=pow(sat(dot(n,H)),max(2.,2./max(.00015,pow(rough,4.)) -2.));
    vec3 col=albedo*lighting*(1.-.69*metal);
    float visibility=sat(2.75*sky+.04);
    float fres=.038+.66*fr;
    float gloss=1.-rough;
    vec3 specular=mix(vec3(fres),albedo,metal);
    vec3 ambientSpec=mix(vec3(.33,.355,.4),env*env,gloss);
    ambientSpec*=visibility*mix(1.,.13,isNight);
    bool local=secondary<2.5 && cut<.5 && wp.x> -12.5 && wp.x<2.9 && wp.z> -10.4 && wp.z<1.35;
    int station=roomAt(wp);
    if(local && (rough<.56 || metal>.4) && cloth<.5){
        // Clear coat on the piano, laminate, fine-grained leather and vitreous glaze.
        float finish=rough;
        if(id==4.)finish=.36;
        if(id==13.)finish=.221;
        if(id==41.)finish=.24;
        if(id==29.)finish=.113;
        vec3 incident=roomLight(station,wp,reflect(-eye,n),finish);
        // Keep the window bright in the polished metal and the dark parts
        // of the room dark, even at the limited range of the RGB atlas.
        if(id==29.){
            float window=smoothstep(.22,.76,incident.g);
            incident*=.53+1.42*window;
            incident+=vec3(.24,.295,.35)*window*(1.-isNight);
        }
        float fresnel=pow(1.-sat(dot(eye,n)),5.);
        vec3 f0=mix(vec3(.042),albedo,metal);
        vec3 brdf=mix(f0,max(f0,vec3(1.-finish)),fresnel);
        float blockage=mix(.14,1.,smoothstep(.006,.154,sky));
        if(isNight>.5)blockage=max(blockage,sat(lamp*3.));
        col*=1.-(1.-metal)*brdf;
        float hardGloss=id==13.||id==41.||id==60.?2.18:1.4;
        col+=incident*brdf*blockage*(1.-.48*finish*finish)*mix(hardGloss,1.17,metal);
    }else{
        col+=ambientSpec*specular*gloss*(1.+metal*.72);
    }
    // Preserve the falloff of window light in the maple's satin finish.
    float highlight=id==85.?smoothstep(0.,.18,direct):step(.01,direct);
    col+=vec3(1.,.925,.86)*specular*spec*(.56+gloss*1.1)*highlight*ndl*(1.-isNight);
    col+=albedo*cloth*pow(1.-ndv,2.3)*lighting*.62+cloth*vec3(.007)*sqrt(visibility)*(1.-.85*isNight);
    if(id==47.||id==48.||id==57.){
        float weave=hash(floor(tex*412.));
        float rim=pow(1.-sat(dot(eye,n)),1.97);
        col=col*(.961+.083*weave)+mix(vec3(.23,.265,.268),vec3(.12,.198,.213),step(47.9,id))*rim*sqrt(sky)*(.6+.66*weave)*(1.-.89*isNight);
    }
    if(id>=66.&&cloth>.5){
        float weave=hash(floor((wp.xy+wp.z*vec2(.612,.813))*620.))-.5;
        float stitch=sin(1100.*(wp.z+wp.x))*sin(1245.*wp.y);
        col*=1.+.103*weave+.023*stitch;
        col+=vec3(.038,.032,.03)*(.5+weave*.2)*pow(1.-ndv,2.)*(1.-.7*isNight);
    }
    if(id==79.||id==80.||id==82.||id==94.||id==98.){
        float sheen=smoothstep(.33,.95,dot(reflected,normalize(vec3(0.,.35,1.))));
        col=col*.86+vec3(.018,.017,.016)*(sheen+.24)*mix(.45,1.,sat(sky*4.))*(1.-.67*isNight);
        col*=.97+.069*hash(floor((wp.xy+wp.z*vec2(.445,.788))*640.));
    }
    if(glow<0.){
        vec3 warm=vec3(1.,.59,.24);
        float pool=.75+.23*sin(plan.x*.6+plan.y*.62+plan.z*.3);
        col+=isNight*(-glow)*warm*pool;
    }else col+=glow*vec3(1.25,1.01,.63);
    if(id==15. && door==2. && wp.y<2.2){
        float heat=1.-smoothstep(.009,.119,abs(wp.y-1.75));
        col=vec3(1.04,.573,.207)*(.69+1.27*heat+.19*hash(floor(wp.xy*718.)));
    }
    if(plan.x> -8.28&&plan.x<1.48&&plan.y>23.6&&plan.y<32.2){
        float k=sat(1.-distance(plan,vec3(-2.2,27.3,2.8))*.16);
        col+=k*(1.-.93*isNight)*(.21*albedo+vec3(.016,.018,.021));
    }
    #ifdef FIR
    vec3 warmth=vec3(1.,.654,.381);
    float slope=.4+.6*max(dot(n,normalize(vec3(.69,.4,-.714))),0.);
    float canopy=1.-smoothstep(1.6,2.63,abs(plan.z-3.41));
    // The nearby kitchen light warms the white rims and the glaze on the ornaments.
    vec3 fill=mix(vec3(.114,.105,.085),warmth*vec3(.541,.539,.471),isNight)*slope;
    vec3 lights=holiday*(.245+isNight*.865);
    fill*=mix(.62,.51,step(1.485,plan.z));
    col+=albedo*(fill+lights)*(1.-metal*.59);
    col+=lights*vec3(.031,.026,.02)*(.6+gloss);
    // Reflections move across the lacquer, glass and round plastic eyes with the camera.
    if(id==153.||id==155.||id==165.||id==167.||id==173.||id==152.){
       vec3 front=normalize(vec3(.692,.0,-.72));
       float catchlight=pow(sat(dot(reflected,normalize(front+vec3(.41,.87,.03)))),62.);
       float pin=pow(sat(dot(reflected,normalize(front+vec3(-.48,.44,.02)))),158.);
       float edge=pow(max(.0,1.-ndv),2.54);
       float line=pow(max(.0,1.-abs(reflected.y-.12)),23.);
       if(id==153.||id==173.||id==152.){
          col*=.28+.62*ndv+.22*n.y;
          col+=albedo*.26*n.y*n.y+.226*env*env+.064*edge;
          col+=vec3(.91,.69,.48)*(catchlight*.93+pin*1.22+line*.081);
       }else if(id==167.){
          col*=.28;
          col+=vec3(.154,.079,.048)*catchlight+vec3(.78,.652,.515)*pin+.032*edge;
       }else{
          col*=.67+.173*ndv+.092*n.y;
          col+=vec3(.98,.807,.645)*(.28*catchlight+.45*pin+.037*line)+.134*edge;
       }
    }
    col+=albedo*leaf*(.216+isNight*.117)*canopy;
    if(bulb>.5){
       float core=pow(sat(dot(n,eye)),2.);
       col=base*(1.52+isNight*2.22)+vec3(.13+.66*core);
    }
    #endif
    if(secondary>2.5){
        gl_FragColor=vec4(.5*sqrt(max(col,vec3(0.))),alpha);
        return;
    }
    vec3 display=grade(col);
    // A continuous reflection across neighbouring window banks, broken up
    // by blinds, reveals and the different depths of the rooms behind them.
    bool cabinPane=wp.x< -9.9&&wp.x> -11.9&&wp.z< -13.59&&wp.z> -16.32&&wp.y<1.43;
    if(cabinPane&&(id==117.||id==126.)){
        display=mix(vec3(.074,.126,.167),env*vec3(.59,.698,.736),.31+.47*fr);
        display*=(1.-.19*smoothstep(1.29,1.398,wp.y))*(1.-.78*isNight);
    }else if((id==117.||id==126.||id==132.)&&abs(n.y)<.16&&distance(wp.xz,vec2(-4.2,-4.5))>8.){
        float along=abs(n.x)>.6?wp.z:wp.x;
        vec2 bay=vec2(along/1.69,(wp.y-.26)/2.69);
        float key=hash(floor(bay)+floor(wp.x+wp.z-along));
        float curtain=smoothstep(.33,.48,abs(fract(bay.x)-.5))*step(.63,key);
        float blind=step(key,.31)*smoothstep(.5+key,.53+key,fract(bay.y));
        vec3 room=mix(vec3(.04,.06,.072),vec3(.58,.544,.457),max(curtain,blind));
        vec3 view=mix(room,env*vec3(.65,.78,.827),.34+.42*fr+.14*key);
        vec3 lit=env*.28+vec3(.66,.442,.206)*step(.58,key)*(.51+.37*blind+.25*curtain);
        display=mix(display,mix(view,lit,isNight),.69);
    }
    if(id==63.&&plan.x< -3.25){
        float fleck=hash(floor(wp.xz*427.))-.5;
        vec3 runner=vec3(.196,.205,.215)*(.96+.148*fleck+.058*sin(wp.z*640.));
        display=mix(runner*mix(1.,.25,isNight),display,.24);
    }
    if(id==42.)display*=vec3(.726,1.02,1.085);
    if((door==1.||door==2.)&&(id==9.||id==61.)){
        float k=smoothstep(-.45,.66,reflected.y);
        float band=pow(max(.0,1.-abs(reflected.y-.39)),12.);
        vec3 alloy=mix(vec3(.24,.115,.038),vec3(.97,.787,.43),k)+band*vec3(.36,.33,.32);
        display=mix(display,alloy*mix(.975,.7,isNight),.42);
    }
    if(id==29.||id==20.){
        float line=pow(sat(dot(n,normalize(vec3(.16,.48,.89)))),42.);
        float band=pow(abs(reflected.y),1.45);
        vec3 chrome=mix(vec3(.085,.103,.12),vec3(.77,.825,.86),smoothstep(-.16,.38,reflected.y));
        chrome+=.34*band+.42*line;
        display=mix(display,chrome*mix(.54,1.0,open)*mix(1.,.3,isNight),local && wp.z<0.?.13:(id==29.?.78:.33));
    }
    if(id==38.){
        display*=vec3(1.36,1.17,.945)*(.94+.1*hash(floor(wp.xy*310.)));
        display+=vec3(.086,.043,.019)*(1.-isNight);
    }
    if(plan.y>262.&&plan.y<950.&&(id==44.||id==45.||id==46.||id==57.||id==22.)&&plan.z>3.){
       // Break up distant clusters of leaves while keeping the silhouette stable in world space.
       vec2 a=wp.xy+wp.z*vec2(.715,1.056);
       float canopy=hash(floor(a*5.3))*.46+hash(floor(a*11.))*.32+hash(floor(a*21.))*.22;
       float fringe=hash(floor(a*8.3+2.));
       if(fringe<.33*(1.-ndv)+.057)discard;
       display*=vec3(.54,.636,.51)*(.53+canopy*1.08);
       display+=vec3(.129,.161,.052)*smoothstep(.52,.91,canopy)*(1.-isNight);
    }
    if(plan.y>266.||abs(plan.x)>41.)display=mix(display,vec3(.61,.704,.79)*mix(1.,.098,isNight),.034+.36*smoothstep(54.,300.,length(wp-cameraPosition)));
    if(plan.y>812.&&id==22.)display=mix(display,environment(-eye,cameraPosition.y-lakeY),smoothstep(815.,1220.,plan.y));
    if((id==119.||id==118.)&&plan.x<.4){
       float twist=.062*cos(dot(plan,vec3(70.,63.,-108.))+sin(dot(n,vec3(11.,8.,9.))));
       display*=.93+twist+.108*hash(floor((wp.xy+wp.z)*470.));
    }
    float grain=(hash(gl_FragCoord.xy)-.5)*.013;
    gl_FragColor=vec4(display+grain,alpha);
}
