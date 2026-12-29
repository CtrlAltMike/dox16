
varying vec3 normalW,span;
flat varying vec4 detail;
varying vec2 st;

// Anti-aliased periodic lines. Fade into their average coverage at distance.
float stripe(float p,float width){
    float px=max(.001,fwidth(p));
    float d=abs(fract(p+.5)-.5);
    return mix(1.-smoothstep(width-.53*px,width+.53*px,d),2.*width,smoothstep(.32,.93,px));
}
float nearEdge(vec2 uv){
    vec2 a=min(uv,1.-uv);
    return min(a.x,a.y);
}
float shape(vec2 p,vec2 r,float blur){
    vec2 q=abs(p)-r;
    return 1.-smoothstep(-blur,blur,max(q.x,q.y));
}
vec3 glass(vec3 n,vec3 eye,float sunlit,bool rail){
    vec2 id=detail.zw;
    float a=id.x,b=id.y,k=hash(id*93.),f=hash(id*57.);
    float face=max(.02,dot(n,eye));
    float glancing=pow(1.-face,3.);
    vec3 bounce=reflect(-eye,n);
    // Small differences in tilt and bow break up the image of the bank.
    vec3 tangent=vec3(n.z,0.,-n.x);
    vec2 bow=(id-.5)*.043+(st-.5)*vec2(.009,-.014);
    vec3 sky=environment(normalize(bounce+tangent*bow.x+vec3(0.,bow.y,0.)),wp.y-lakeY);
    sky=mix(sky,vec3(.43,.53,.59)*(1.-.90*isNight),.155);
    if(rail||abs(n.y)>.5)return sky*vec3(.69,.83,.86)+vec3(.04,.064,.078)*(1.-.88*isNight);

    // Project the view through the frame into a shallow room. Curtains
    // are just inside the glass, with walls and furniture further back.
    vec2 metres=vec2(max(span.x,span.z),span.y);
    vec2 slope=-vec2(dot(eye,tangent),eye.y)/face/metres;
    vec2 ray=sign(slope)*.5+.5;
    vec2 limits=abs(ray-st)/max(vec2(.0001),abs(slope));
    float depth=min(2.7,min(limits.x,limits.y));
    vec2 hit=st+slope*depth;
    vec2 lamp=vec2(.28+.44*b,.738+.131*f);
    float penthouse=step(16.49,wp.y)*step(1.8,metres.x);
    vec2 delta=(st+mix(.83,.31,penthouse)*slope-lamp)*metres;
    float lit=step(.464,k);
    float chandelier=max(step(.72,f),step(16.3,wp.y))*step(.15,a);
    float bright=mix(.034+.045*b,.53+.39*a,lit);
    vec3 warm=mix(vec3(1.,.635,.336),vec3(1.,.889,.699),b);
    float lampGlow=exp(-1.35*length(delta));
    float surface=depth>2.69?.69:(limits.x<limits.y?.44+.24*ray.x:.41+.52*hit.y);
    vec3 room=mix(vec3(.168,.166,.146)*(.52+f),warm*bright*(.48+.86*lampGlow),isNight)*surface;
    float sofa=shape(st+.89*slope-vec2(.58,.045),vec2(.32,.19),.022)*step(.26,b);
    float shelf=shape(st+1.12*slope-vec2(.14,.16),vec2(.13,.52),.018)*step(.58,a);
    room*=1.-.69*max(sofa,shelf);

    vec2 uv=st+.069*slope;
    float left=step(.15,k)*(.032+.239*k);
    float right=step(.35,f)*(.084+.245*f);
    float fold=uv.x*metres.x*5.8+.18*sin(uv.y*4.+a*8.);
    float curtain=1.-smoothstep(-.012,.012,min(uv.x-left,1.-right-uv.x)+.018*sin(uv.y*4.+a*8.));
    float linen=.78+.16*cos(6.283*fold)+.08*sin(2.31*fold);
    vec3 cloth=mix(vec3(.82,.756,.645),vec3(.594,.675,.696),k);
    room=mix(room,linen*mix(cloth*(.46+.25*b),warm*bright*.68,isNight),curtain*.91);
    float bulb=1.-smoothstep(.026,.094,length(delta));
    float cord=shape(delta-vec2(0.,.31),vec2(.006,.252),.014);
    room*=1.-.48*cord*chandelier;
    room+=chandelier*(1.-curtain)*mix(.76*step(.53,k),lit,isNight)*warm*(bulb*1.74+.22*exp(-8.*length(delta)));

    // Some occupants leave the shades up, others draw them part way.
    float shadeHeight=a<.39?1.04:(a>.746?-.05:1.-(a-.39)*2.16);
    float cover=smoothstep(-.012,.01,uv.y-shadeHeight)*(1.-penthouse);
    vec3 shades=mix(vec3(.512,.632,.55),vec3(.886,.802,.68),b)*(.66+.34*f);
    shades=mix(shades,warm*(.055+.69*bright),isNight);
    shades*=.966-.22*stripe(uv.y*metres.y*17.,.085)-.27*exp(-104.*abs(uv.y-shadeHeight));
    room=mix(room,shades,cover*.91);
    float reflectivity=.223+.312*b+.327*glancing;
    reflectivity*=1.-.34*cover;
    vec3 c=mix(room*mix(.534+.466*sunlit,1.,isNight),sky*vec3(.82,.943,1.),min(.84,reflectivity*(1.-.58*lit*isNight)));
    c+=warm*penthouse*(bulb+.46*exp(-6.4*length(delta)));
    c+=vec3(.018,.029,.034)*(1.-isNight);
    return c*(.68+.32*smoothstep(.0,.069,nearEdge(st)));
}
void main(){
    if(wp.y<lakeY)discard;
    int kind=int(detail.x+.5);
    vec3 n=normalize(normalW),eye=normalize(cameraPosition-wp);
    float face=sat(dot(eye,n)),up=max(0.,n.y);
    float visible=sunlightAt(wp+n*.021,n);
    float direct=visible*sqrt(max(0.,dot(n,sun)));
    vec2 p=abs(n.y)>.65?wp.xz:vec2(abs(n.x)>.68?wp.z:wp.x,wp.y);
    float noise=skyGrain(p*1.93)-.5;
    float fleck=hash(floor(p*79.))-.5;
    float weather=skyGrain(p*vec2(15.2,.66))-.5;
    float ao=1.,alpha=1.,spec=0.;
    vec3 albedo=vec3(.83,.81,.75);
    if(kind==0){
        float course=(p.y-4.785)*6.;
        albedo=vec3(.934,.896,.794);
        float cap=(wp.z> -35.84&&wp.z< -29.53&&abs(wp.x+86.8225)>16.13&&abs(wp.x+86.8225)<21.46)?19.135:16.265;
        float stain=exp(-abs(p.y-4.88)*3.8)+exp(-abs(p.y-cap)*4.);
        albedo*=1.+.027*noise+.022*fleck+.042*weather-(.092+.075*weather)*stain;
        albedo*=1.-.071*stripe(course,.043)+.024*stripe(course-.165,.048);
        albedo*=1.-.061*stripe(p.x*.281+.5*floor(course/7.),.003);
        ao*=.76+.24*smoothstep(0.,.58,abs(cap-p.y));
        // Recesses behind the balcony slabs and at the two inner courts.
        if(n.z>.9&&wp.z>-30.32&&wp.z<-30.2){
            float x=abs(wp.x+86.8225);
            float deck=min(abs(x-5.25),abs(x-12.319));
            ao*=1.-.31*(1.-smoothstep(2.4,3.89,deck))*smoothstep(.0,.94,fract((p.y-4.71)/2.87));
            ao*=1.-.27*exp(-3.*abs(x-16.17));
        }
        if(wp.z< -52.14&&wp.z> -69.8)
            ao*=1.-.22*exp(-.63*min(abs(wp.x+95.),abs(wp.x+78.41)))*abs(n.z);
    }else if(kind==2){
        albedo=vec3(.174,.193,.2);
        spec=.12;
    }else if(kind==3){
        albedo=vec3(.875,.868,.823)*(1.+.034*weather+.041*fleck);
        spec=.044;
    }else if(kind==4){
        albedo=vec3(.456,.533,.604)*(1.+.082*weather+.041*noise+.055*fleck);
        if(max(span.x,span.z)>3.)albedo*=1.-.29*stripe(p.x/1.38,.008)+.08*stripe(p.x/1.38-.018,.006);
        spec=.166;
    }else if(kind==5){
        albedo=vec3(.526,.523,.505)*(.959+.162*noise+.153*skyGrain(.37*p)+.267*fleck);
        albedo*=1.-.153*stripe(p.x*.415,.009)-.112*stripe(p.y*.21,.005);
        ao*=.64+.36*smoothstep(0.,.054,nearEdge(st));
    }else if(kind==6){
        albedo=vec3(.763,.739,.682)*(1.+.084*noise+.124*weather+.147*fleck);
        ao*=.74+.26*smoothstep(0.,.61,min(abs(wp.y-4.772),abs(wp.y-2.22)));
    }else if(kind==7||kind==15){
        float slat=stripe(p.y*(kind==7?7.5:8.3),.144);
        float grid=max(slat,.78*stripe(p.x*4.6,.057));
        albedo=kind==7?mix(vec3(.081,.115,.128),vec3(.53,.525,.491),grid)
                      :mix(vec3(.51,.474,.412),vec3(.892,.847,.736),.43+.57*slat);
        albedo*=.86+.082*noise+.15*weather+.066*fleck;
        ao*=.69+.31*smoothstep(0.,.22,nearEdge(st));
    }else if(kind==8||kind==14){
        albedo=vec3(.484,.375,.279)*(.96+.256*noise+.152*fleck+.29*skyGrain(p*vec2(1.,36.)));
    }else if(kind==9){
        float leaf=hash(floor((wp.xy+wp.z*vec2(.55,-.74))*42.));
        if(leaf<.112)discard;
        albedo=mix(vec3(.064,.135,.084),vec3(.358,.417,.159),leaf)*(.78+.63*up);
    }else if(kind==10){
        albedo=vec3(.61,.29,.181);
    }else if(kind==11){
        albedo=vec3(.851,.793,.658);
    }else if(kind==12){
        albedo=vec3(.131,.149,.152);
        spec=.06;
    }else if(kind==17){
        albedo=vec3(.62,.209,.144);
    }else if(kind==18){
        albedo=vec3(.37,.243,.161);
    }else if(kind==19){
        float fade=smoothstep(.0,.48,st.y+.089*noise);
        albedo=vec3(.817,.771,.677)*(.82+.18*fade+.048*noise+.065*weather+.044*fleck);
        ao*=.72+.28*smoothstep(.0,.069,nearEdge(st));
    }else if(kind==20){
        albedo=vec3(.95,.254,.11);
    }
    if(wp.y<4.79){
        ao*=.86+.14*smoothstep(0.,.58,4.79-wp.y);
        ao*=.57+.43*smoothstep(1.49,2.5,wp.y);
    }
    vec3 ambient=vec3(.584,.633,.718)*(.96+.23*n.y);
    vec3 day=ambient+vec3(.556,.521,.455)*direct;
    vec3 night=vec3(.145,.176,.25)*(.92+.3*n.y)+vec3(.082,.041,.011)*exp(-.72*abs(wp.y-3.));
    vec2 wharf=vec2(wp.x+63.574,mod(wp.z+30.308+7.02,14.04)-7.02);
    night+=vec3(.473,.276,.118)*exp(-.58*dot(wharf,wharf)-1.36*abs(wp.y-2.58));
    if(wp.z>-30.34&&wp.y>4.79&&wp.y<16.265){
        float x=wp.x+86.8225+2.989;
        float u=min(abs(abs(x)-5.25),abs(abs(x)-12.319));
        float v=mod(wp.y-4.785,2.87)-1.751;
        night+=vec3(.791,.49,.225)*exp(-2.68*length(vec3(u,v,wp.z+30.174)));
    }
    vec3 c=albedo*ao*mix(day,night,isNight);
    c+=spec*(.42*pow(1.-face,3.)+.83*pow(sat(dot(reflect(-eye,n),sun)),42.)*visible)*(1.-.87*isNight);
    if(kind==1||kind==16){
        c=glass(n,eye,visible,kind==16);
        if(kind==16)alpha=.188+.4*pow(1.-face,3.)+.124*(1.-smoothstep(0.,.048,nearEdge(st)));
    }
    if(kind==13)c=mix(vec3(.827,.819,.73),vec3(1.25,.898,.521),isNight);
    c*=detail.y;
    vec3 air=mix(vec3(.62,.723,.808),vec3(.048,.074,.147),isNight);
    c=mix(c,air,clamp(.00146*distance(cameraPosition,wp),.02,.22));
    gl_FragColor=vec4(c,alpha);
}
