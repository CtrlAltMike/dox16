uniform sampler2D horizon;
uniform sampler2D needleDetail;
uniform float elevatorHeight;
#ifdef NEW_YEAR
uniform bool nye;
uniform float seconds;
#endif
uniform sampler2D parkDetail;
uniform sampler2D auroraDetail;
uniform sampler2D westDetail;
uniform float isNight;
uniform float blueHour;
uniform float interior;
uniform float cut;
uniform float secondary;
uniform vec3 sun;
uniform highp sampler2DShadow sunDepth;
uniform mat4 sunVP;
varying vec3 wp;
const float PI=3.14159265;
const float lakeY=-.5212;
float sat(float v){return clamp(v,0.,1.);}
float shadowAt(highp sampler2DShadow map,mat4 vp,vec3 p,vec3 normal){
    vec3 q=(vp*vec4(p+normal*.009,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    if(edge>.499)return 1.;
    float sum=0.;
    q.z-=.00026;
    vec2 tap=vec2(.00032,.00019);
    for(int k=0;k<4;k++){
        sum+=texture(map,q+vec3(tap,0.));
        tap=vec2(-tap.y,tap.x);
    }
    return mix(.25*sum,1.,smoothstep(.405,.496,edge));
}
float sunlightAt(vec3 p,vec3 normal){return shadowAt(sunDepth,sunVP,p,normal);}
float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
}
vec3 grade(vec3 x){
    // Filmic shoulder with a soft roll-off to paper white
    x=max(x,vec3(.0));
    vec3 c=mix(x, .56+.45*(1.-exp(-max(vec3(.0),x-.56)*2.22)),step(vec3(.56),x));
    vec3 s=1.055*pow(c,vec3(.41666))-.055;
    s=mix(c*12.92,s,step(vec3(.00313),c));
    return clamp(s*1.04-.021,0.,1.);
}
float skyGrain(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
vec3 bankDetail(sampler2D atlas,vec3 base,vec2 pos,vec2 dx,vec2 dy,float halfCore,float extent,float height){
    float middle=clamp(pos.x,-halfCore,halfCore);
    vec2 uv=vec2(.5+(pos.x*2.+middle*6.)/4096.,(pos.y/height+isNight)*.5);
    vec2 gain=vec2(abs(pos.x)<halfCore?32.:8.,480./height);
    vec3 detail=textureGrad(atlas,uv,dx*gain,dy*gain).rgb;
    float fade=smoothstep(0.,36.,extent-abs(pos.x))*smoothstep(0.,28.,pos.y)
               *smoothstep(0.,23.,height-pos.y);
    return mix(base,detail,fade);
}
#ifdef WEST_WATER
uniform sampler2D kenmoreDetail;
vec2 westRipple(vec2 pos);
#endif
// The two reaches overlap by 48 skyline columns. Sample both there so
// filtering across their edges never pulls the opposite shore into view.
vec3 westBank(vec3 base,vec2 pos,vec2 dx,vec2 dy){
    #ifdef WEST_WATER
    if(pos.y<0.)pos+=westRipple(pos);
    #endif
    vec2 p=vec2(pos.x-5392.,320.-pos.y);
    vec2 uv=p*2.+vec2(0.,isNight*1536.);
    vec2 ddx=dx*vec2(8.,.46875),ddy=dy*vec2(8.,.46875);
    vec3 bank=base;
    if(p.x<2040.)bank=textureGrad(westDetail,uv/4096.,ddx,ddy).rgb;
    if(p.x>2008.){
        vec3 north=textureGrad(westDetail,(uv+vec2(-4000.,768.))/4096.,ddx,ddy).rgb;
        bank=p.x>=2040.?north:mix(bank,north,smoothstep(2008.,2040.,p.x));
    }
    float fade=smoothstep(0.,68.,min(p.x,4048.-p.x))*smoothstep(0.,39.,p.y)*smoothstep(0.,28.,384.-p.y);
    vec2 home=vec2(pos.x-8838.,42.-pos.y);
    vec2 edge=min(home,vec2(128.,64.)-home);
    if(min(edge.x,edge.y)>0.){
        vec2 detail=(home*16.+vec2(2048.*isNight,3072.))/4096.;
        vec3 dock=textureGrad(westDetail,detail,8.*ddx,8.*ddy).rgb;
        bank=mix(bank,dock,smoothstep(0.,14.,edge.x)*smoothstep(0.,8.,edge.y));
    }
    return mix(base,bank,fade);
}
// Use the short angular distance across the panorama wrap. An unwrapped
// gradient at the seam would select the coarsest mip in a two-pixel strip.
vec3 skylineSample(vec2 st,vec3 d,float elevation,vec2 horizontal,vec2 offset,float forward,vec2 across){
    vec2 dx=dFdx(st),dy=dFdy(st);
    dx.x-=floor(dx.x+.5);
    dy.x-=floor(dy.x+.5);
    vec3 base=textureGrad(horizon,st,dx,dy).rgb;
    // Keep the central machinery and trusses at 8x resolution, with the
    // surrounding neighborhood at 2x horizontally. Both day/night pairs
    // include the shore seen through the structures and the first ripples.
    float column=fract(st.x)*16384.;
    float level=640.-st.y*960.;
    if(column>5392.&&column<9440.&&level<320.&&level> -64.)
        base=westBank(base,vec2(column,level),dx,dy);
    #ifdef WEST_WATER
    vec2 terminal=vec2(column-5196.,84.-level);
    vec2 terminalEdge=min(terminal,vec2(256.,128.)-terminal);
    if(min(terminalEdge.x,terminalEdge.y)>0.){
        if(level<0.)terminal+=westRipple(vec2(column,level));
        vec2 uv=terminal/256.+vec2(0.,.5*isNight);
        vec2 zoom=vec2(64.,3.75);
        vec3 close=textureGrad(kenmoreDetail,uv,zoom*dx,zoom*dy).rgb;
        base=mix(base,close,smoothstep(0.,20.,terminalEdge.x)*smoothstep(0.,12.,terminalEdge.y));
    }
    #endif
    vec2 bridge=vec2(column-9688.,st.y*960.-480.);
    if(abs(bridge.x)<448.&&bridge.y>0.&&bridge.y<240.){
        base=bankDetail(auroraDetail,base,bridge,dx,dy,192.,448.,240.);
    }
    vec2 park=vec2(column-11200.,st.y*960.-448.);
    if(abs(park.x)<544.&&park.y>0.&&park.y<224.){
        base=bankDetail(parkDetail,base,park,dx,dy,160.,544.,224.);
    }
    #ifdef NEW_YEAR
    if(nye){
        // Grade the city and Westlake together, before adding the steelwork.
        // The high-resolution shoreline tile includes part of the sky.
        float altitude=2501.22*d.y/max(.01,length(d.xz));
        vec3 haze=mix(vec3(.12,.123,.19),vec3(.012,.022,.056),smoothstep(38.,355.,altitude));
        base*=mix(vec3(1.),vec3(.69,.79,.99),smoothstep(18.,81.,altitude));
        // Retain illuminated buildings on the higher hillsides.
        float lit=smoothstep(.36,.75,max(base.r,base.g));
        base=mix(base,haze,(1.-lit)*smoothstep(72.,230.,altitude));
    }
    #endif
    // The Space Needle stands well behind Westlake. Project it at its
    // own range, and use the nearer city's depth mask in shoreline space.
    const vec2 pixels=vec2(16384.,960.);
    vec2 shore=st*pixels-vec2(5616.,400.);
    if(abs(shore.x)>390.||abs(shore.y-112.)>490.)return base;
    const float range=2501.22;
    float run=sqrt(max(1.,range*range-dot(across,across)))-forward;
    vec2 site=offset+horizontal*run;
    float a=atan(site.x,-site.y);
    float slope=(elevation+run*d.y/max(.0001,length(d.xz)))/range;
    float el=atan(slope);
    vec2 xy=vec2(a,-el)*(16384./(2.*PI))+vec2(-5616.,240.);
    if(abs(xy.x)>31.||abs(xy.y-112.)>111.)return base;

    // Four packed tiles from tools/lake/needle.hpp. Filter premultiplied
    // light and coverage together so narrow beams survive at deck distance.
    vec2 scale=1./vec2(256.,224.);
    vec2 uv=xy*scale+vec2(.125,0.);
    dx*=pixels*scale;dy*=pixels*scale;
    // Preserve the distance fade used by the original three-tile atlas.
    vec2 fadeScale=vec2(4./3.,1.);
    float footprint=max(length(dx*fadeScale),length(dy*fadeScale));
    if(footprint>.14)return base;
    vec3 steel=textureGrad(needleDetail,uv+vec2(isNight*.25,0.),dx,dy).rgb;
    float coverage=textureGrad(needleDetail,uv+vec2(.5,0.),dx,dy).r;

    // The north cab runs about four metres nearer than the stair core.
    // Project its height in metres into the same angular space as the tower.
    if(abs(xy.x-2.)<6.){
        float z=(range-4.)*slope-35.4-elevatorHeight;
        float aa=clamp(112.*(abs(dx.y)+abs(dy.y)),.08,2.);
        if(abs(z)<2.1+aa){
            vec3 track=textureGrad(needleDetail,uv+vec2(.75,0.),dx,dy).rgb;
            float car=1.-smoothstep(2.1-aa,2.1+aa,abs(z));
            float glass=1.-smoothstep(.88-aa,.88+aa,abs(z-.12));
            float cap=smoothstep(1.80-aa,1.80+aa,z);
            float skirt=smoothstep(-1.83-aa,-1.83+aa,z);
            vec3 body=mix(vec3(.99,.64,.10),vec3(.75,.36,.055),isNight);
            vec3 pane=mix(vec3(.11,.18,.23)+.10*z,vec3(1.,.91,.64),isNight);
            vec3 paint=mix(body*(.97+.04*z),vec3(1.,.86,.56),cap);
            paint=mix(vec3(.16,.17,.19),paint,skirt);
            vec3 cab=(track.r+.66*track.g)*mix(paint,pane,glass)
                    +track.b*mix(paint,vec3(.23,.18,.13),glass);
            float opacity=car*dot(track,vec3(1.));
            steel=steel*(1.-opacity)+car*cab;
            coverage+=(1.-coverage)*opacity;
        }
    }
    #ifdef NEW_YEAR
    if(nye){
        // Coloured floods on the legs and gallery. Preserve the red beacon.
        float h=slope*range;
        float wash=.5+.5*sin(seconds*1.24+h*.041);
        vec3 lamps=mix(vec3(.43,.62,1.14),vec3(.84,.39,1.1),wash);
        steel*=mix(lamps,vec3(1.),smoothstep(209.,217.,h));
    }
    #endif
    float block=0.;
    if(shore.y>0.){
        bool wide=abs(shore.x)>90.;
        vec2 ratio=vec2(wide?1./12.:1./3.,1.);
        vec2 occ=shore*scale*ratio+vec2(.625,0.);
        occ.y=clamp(occ.y,.01,.99);
        vec2 masks=textureGrad(needleDetail,occ,dx*ratio,dy*ratio).gb;
        block=shore.y>224.?1.:(wide?masks.y:masks.x);
    }
    float edge=min(32.-abs(xy.x),112.-abs(xy.y-112.));
    float blend=smoothstep(1.,7.,edge)*(1.-smoothstep(.051,.14,footprint));
    return base+(steel-base*coverage)*blend*(1.-block);
}
// The Seattle scene was rendered at lake level, azimuth zero due east.
// Trace the waterline around the basin, with a separate reach through
// the ship canal. Use the distance to the first piers, not the tops of
// the hills, when projecting the view from a different deck height.
float bankDistance(vec2 dir){
    float az=degrees(atan(dir.x,-dir.y));
    if(az<0.)az+=360.;
    float r=550.+565.*smoothstep(36.,78.,az);
    r+=170.*smoothstep(76.,91.,az);
    r-=663.*smoothstep(102.,164.,az);
    r+=135.*smoothstep(175.,198.,az);
    r+=680.*smoothstep(197.,214.,az);
    r-=490.*smoothstep(214.,227.,az);
    r-=326.*smoothstep(227.,244.,az);
    r+=315.*smoothstep(250.,269.,az);
    r=mix(r,754.,smoothstep(190.,194.,az)*(1.-smoothstep(197.,200.,az)));
    r=mix(r,1468.,smoothstep(198.,203.,az)*(1.-smoothstep(223.,229.,az)));
    r=mix(r,705.,smoothstep(230.,234.,az)*(1.-smoothstep(258.,264.,az)));
    return mix(r,550.,smoothstep(276.,311.,az));
}
vec3 environment(vec3 d,float elevation){
    vec2 horizontal=d.xz*inversesqrt(max(.000001,dot(d.xz,d.xz)));
    float dist=bankDistance(horizontal);
    vec2 offset=cameraPosition.xz+vec2(4.17,4.46);
    float forward=dot(offset,horizontal);
    vec2 across=offset-horizontal*forward;
    float run=sqrt(max(1.,dist*dist-dot(across,across)))-forward;
    vec2 site=offset+horizontal*run;
    float u=atan(site.x,-site.y)/(2.*PI);
    float v=atan(elevation*length(d.xz)+run*d.y,dist*length(d.xz));
    // Both atlases cover 360 degrees horizontally with square angular texels.
    vec3 photo=skylineSample(vec2(u,.6666667-v*(16384./(960.*2.*PI))),d,elevation,horizontal,offset,forward,across);
    vec3 farcol;
    if(isNight<.5){
        vec3 high=mix(vec3(.414,.653,.865),vec3(.192,.426,.718),smoothstep(.28,1.46,v));
        farcol=mix(photo,high,smoothstep(.182,.245,v));
        float air=smoothstep(.023,.20,v);
        farcol*=mix(vec3(1.),vec3(.92,.978,1.024),air);
        if(v>.075 && secondary<1.5){
            vec2 p=d.xz/(max(.012,d.y)+.06)*vec2(3.7,6.3);
            float wisps=.57*skyGrain(p)+.26*skyGrain(2.7*p)+.12*skyGrain(6.2*p)+.05*skyGrain(13.*p);
            farcol=mix(farcol,vec3(1.,.986,.96),smoothstep(.46,.81,wisps)*.44*smoothstep(.075,.35,v));
        }
        farcol=mix(farcol,vec3(.274,.45,.588),1.-smoothstep(-.122,-.084,v));
        farcol=mix(farcol,vec3(1.,.961,.875),.13*pow(max(.0,dot(d,sun)),7.));
    }else{
        farcol=mix(photo,vec3(.045,.065,.105),smoothstep(.182,.245,v));
        farcol=mix(farcol,vec3(.047,.08,.135),1.-smoothstep(-.09,-.013,v));
    }
    if(blueHour>.001){
       vec2 cloud=d.xy*6.5+vec2(3.621,6.54);
       float f=.52*skyGrain(cloud)+.26*skyGrain(cloud*2.24)+.145*skyGrain(cloud*4.3)+.075*skyGrain(cloud*10.1);
       vec3 dusk=mix(vec3(.017,.03,.127),vec3(.089,.316,.63),smoothstep(.246,.784,f));
       vec3 lights=photo;
       vec3 evening=mix(lights*vec3(.79,.78,.805),dusk,smoothstep(.103,.205,v));
       farcol=mix(farcol,evening,blueHour*smoothstep(-.012,.007,v));
    }
    return farcol;
}
