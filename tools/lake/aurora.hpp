// Aurora Avenue Bridge. Stations increase northward from the middle of
// the drop-in span. Dimensions from HAER WA-107 and the WSDOT elevation.
namespace aurora {
constexpr float ft=.3048f, panel=25*ft, half=20*ft;
constexpr vec axis={-1246,818,0};
constexpr rgb steel={130,141,145}, underside={42,51,58}, cement={181,171,154};
float deck(float s){return 52.1f-.025f*s;}
vec at(float s,float x,float z=0){return axis+north*s+east*x+up*(deck(s)+z);}

// Build up the rolled sections with a darker web between the flange edges.
// The two sides are offset quite visibly when looking up the canal.
void girder(vec a,vec b,float depth,float width,rgb colour,vec normal=east){
    vec dir=simd_normalize(b-a),r=simd_normalize(simd_cross(dir,normal))*depth*.5f;
    vec f=normal*(width*.5f);
    vec corners[]={-f-r,f-r,f+r,-f+r};
    for(int i=0;i<4;i++){
        vec p=corners[i],q=corners[(i+1)%4];
        vec n=simd_normalize((p+q)*.5f);
        if(simd_dot(n,a-vec{ox,oy,0})>0)continue;
        float sun=max(0.f,simd_dot(n,vec{-.77f,-.24f,.58f}));
        rgb paint=colour*((i%2==1?.88f:.61f)+sun*.81f);
        quad(a+p,a+q,b+q,b+p,[=](vec hit){
            float grit=noise(hit.y*2.5f+hit.x,hit.z*2.f);
            float t=simd_dot(hit-a,dir);
            float edge=abs(simd_dot(hit-a,r)/simd_length_squared(r));
            float rim=smooth(.68f,.94f,edge);
            return paint*(.79f+.22f*grit+.45f*rim+.11f*noise(t*.35f,3.6f));
        });
    }
}
void joint(vec c,float w,float h,rgb paint){
    vec r=north*w*.5f,z=up*h*.5f;
    solid(c-r,c-r*.61f+z,c+r*.61f+z,c+r,paint);
    solid(c-r,c-r*.61f-z,c+r*.61f-z,c+r,paint*.87f);
    beam(c-r*.61f+z,c+r*.61f+z,.039f,paint*1.65f);
    for(float u:{-.46f,0.f,.46f})for(float v:{-.65f,.65f}){
        vec p=c+r*u+z*v+east*.02f;
        beam(p-up*.03f,p+up*.03f,.031f,paint*1.42f);
    }
}
// The concrete legs taper towards the cap. A curved web joins each pair.
void support(float s,float h,bool major,float spread=half){
    vec root=axis+north*s;
    float w=major?4.68f:2.36f,thick=major?4.4f:2.16f;
    float base=major?1.75f:-1,top=h-(major?2.3f:1.1f);
    auto stone=[&](vec a,vec b,vec c,vec d,float lip){
        vec n=simd_normalize(simd_cross(b-a,d-a));
        if(simd_dot(n,a-vec{ox,oy,0})>0)n=-n;
        float light=.62f+.27f*abs(n.y);
        quad(a,b,c,d,[=](vec p){
            float u=p.x*.83f+p.y;
            float streak=noise(u*3,p.z*.22f)*.6f+.4f*noise(u*7,p.z*1.2f);
            float runoff=smooth(top-3.f,top,p.z)*(.2f+.28f*streak);
            float waterline=smooth(.3f,1.75f,p.z);
            float shade=light*(.91f+.18f*streak-runoff)*(.58f+.42f*waterline);
            return cement*shade*lip;
        });
    };
    if(major)box(root-up*.5f,spread*2+7.1f,thick+3.4f,base+.5f,cement*.75f);
    for(int side:{-1,1}){
        vec low=root+east*((spread+.48f)*side)+up*base,high=root+east*(spread*side)+up*top;
        vec corners[]={east+north,-east+north,-east-north,east-north};
        vec b[4],t[4];
        for(int i=0;i<4;i++){
            b[i]=low+corners[i]*vec{w*.62f,thick*.66f,0};
            t[i]=high+corners[i]*vec{w*.42f,thick*.42f,0};
        }
        for(int i=0;i<4;i++){
            int j=(i+1)%4;
            stone(b[i],b[j],t[j],t[i],1);
            beam(b[i],t[i],.068f,cement*.83f);
        }
        box(low,w*1.44f,thick*1.45f,.6f,cement*.89f);
        box(high,w*1.22f,thick*1.08f,h-top,cement*.93f);
        box(high+up*(h-top-.28f),w*1.33f,thick*1.18f,.32f,cement*1.07f);
        box(root+east*(side*spread)+up*h,w*.65f,thick*.66f,.47f,underside);
    }
    float reach=spread-w*.32f;
    vec lintel=root+up*top;
    auto arch=[&](float t){return lintel+east*(reach*t)-up*(major?1.35f:1.7f)-
        up*(major?3.36f:4.6f)*(1-sqrtf(max(0.f,1.f-t*t)));};
    vec face=north*thick*.28f;
    for(int i=-12;i<12;i++){
        vec a=arch(i/12.f),b=arch((i+1)/12.f);
        vec u={a.x,a.y,h},v={b.x,b.y,h};
        stone(a-face,b-face,v-face,u-face,.93f);
        solid(a-face,b-face,b+face,a+face,cement*.41f);
        beam(a-face,b-face,.09f,cement*.79f);
    }
    box(root+up*(h-.49f),2*spread,thick*.73f,.49f,cement);
}

constexpr float chord=-1.38f;
float below(int station){
    int n=abs(station);
    // Two different anchor lengths. Each end fairing becomes tangent to
    // the adjacent straight Warren span. Over the bearings depth is 108'6".
    if(n<3)return 19*ft;
    float run=station<0?12:14;
    float t=n<=16?(n-3)/13.f:1-(n-16)/run;
    float minimum=(n<=16?19:25)*ft;
    return lerp(minimum,108.5f*ft,sq(max(0.f,t)));
}
void steelwork(){
    auto node=[](int i,float x,float bottom=0.f){
        return at(i*panel,x,chord-below(i)*bottom);
    };
    // Lateral X-bracing and cross-frames visible between truss planes.
    for(int i=-36;i<39;i++){
        auto a=node(i,half,1),b=node(i,-half,1);
        auto c=node(i+1,half,1),d=node(i+1,-half,1);
        girder(b,a,.42f,.29f,steel*.73f,north);
        beam(a,d,.092f,underside);beam(b,c,.092f,steel*.66f);
        beam(node(i,half),node(i,-half),.38f,underside);
        if(abs(i)%2==0){
            beam(a,node(i,-half),.116f,steel*.62f);
            beam(b,node(i,half),.116f,underside);
        }
    }
    for(float x:{-half,half}){
        auto upper=[&](int i){return node(i,x);};
        auto lower=[&](int i){return node(i,x,1);};
        for(int i=-36;i<=39;i++){
            rgb paint=steel*(x<0?.67f:1.f)*(.92f+.12f*worldHash(i,5));
            float bearing=smooth(6.f,0,abs(abs(i)-16));
            if(i<39){
                girder(upper(i),upper(i+1),.75f,.82f,paint*.81f);
                girder(lower(i),lower(i+1),.68f+.52f*bearing,.72f+.22f*bearing,paint*1.09f);
            }
            float leg=abs(i)==16?.61f:.235f;
            girder(upper(i),lower(i),leg,leg+.05f,paint);
            if(i<39){
                // Straight approach spans and the suspended six panels.
                if(i< -28||i>=30||(i>=-3&&i<3)){
                    bool down=(i%2==0);
                    girder(down?upper(i):lower(i),down?lower(i+1):upper(i+1),.38f,.32f,paint);
                }
            }
            joint(lower(i)+east*(.39f+bearing*.12f),1.21f+bearing*.85f,1.03f+bearing*.84f,paint*.97f);
            joint(upper(i)+east*.44f,1.41f,1.16f,paint*.82f);
        }
        for(int pier:{-16,16}){
            for(int sign:{-1,1}){
                int end=pier*sign<0?13:(pier<0?12:14);
                vec previous;
                for(int k=0;k<end;k+=2){
                    int i=pier+sign*k,j=i+sign*min(2,end-k);
                    vec a=k%4==0?lower(i):upper(i),b=k%4==0?upper(j):lower(j);
                    float size=k==0?.71f:(k<6?.52f:.394f);
                    girder(a,b,size,size*.92f,steel*(x>0?1.08f:.74f));
                    if(k<8){
                        vec mid=(a+b)*.5f;
                        if(k==0)girder(mid,node(pier,x,.5f),.31f,.24f,steel);
                        if(k%4==2)girder(previous,mid,.24f,.23f,steel);
                        previous=mid;
                        vec side=node(k%4==0?j:i,x,.5f);
                        if(k%4==0)girder(mid,side,.229f,.20f,steel*.83f);
                        girder(mid,k%4==0?lower(j):lower(i),.254f,.22f,steel*.95f);
                        joint(mid+east*.35f,1.05f,1.21f,steel*.80f);
                    }
                }
            }
            vec a=lower(pier);
            box(a-up*1.1f,2.37f,2.74f,1.1f,steel*.74f);
            joint(a+east*.73f,2.86f,2.5f,underside*1.35f);
        }
    }
    for(int i:{-36,-28,-16,16,30,39}){
        bool main=abs(i)==16;
        support(i*panel,node(i,half,1).z-(main?1.55f:.76f),main);
    }
}

// Roadway, curb, anti-climb screens, overhanging sidewalks and lamp arms.
void roadway(){
    for(int k=-51;k<67;k++){
        float s=k*panel,t=s+panel;
        float back=(k>=39||k< -45)?-1.94f:-.68f;
        vec a=at(s,10.67f,back),b=at(t,10.67f,back);
        solid(a,b,b-east*21.34f,a-east*21.34f,underside*.86f);
        for(float side:{1.f,-1.f}){
            float x=side*10.67f;
            vec p=at(s,x),q=at(t,x);
            solid(p,q,q+up*back,p+up*back,back< -1?cement*.77f:steel*.96f);
            beam(p,q,.16f,cement);
            beam(p+up*.67f,q+up*.67f,.064f,steel*.82f);
            beam(p+up*1.15f,q+up*1.15f,.09f,steel);
            beam(p+up*2.66f,q+up*2.66f,.051f,steel);
            if(afterDark){
                // Warm grazing light cast by the row of sodium lamps.
                for(int j=0;j<4;j++){
                    float u=(j+.5f)/4;
                    float f=powf(abs(cosf((k+u)*M_PI/4)),5.f);
                    vec e=lerp(p,q,u)-up*.056f;
                    beam(e-north*.955f,e+north*.955f,.14f,rgb{-45,37,27}+rgb{-87,51,13}*f);
                }
            }
            // The raised screens read as a fine silver mesh above the curb.
            if(target!=&panorama)for(int j=0;j<46;j++){
                vec v=lerp(p,q,j/46.f);
                beam(v+up*.04f,v+up*2.66f,.012f,steel*.95f);
            }
            for(int m=0;m<4;m++){
                vec v=lerp(p,q,m*.25f);
                beam(v,v+up*2.66f,.049f,steel*.74f);
            }
            if(back> -1){
                vec seat=at(s,side*half,chord);
                girder(p-up*.47f,seat-up*.53f,.33f,.28f,steel*.70f,north);
                beam(seat,seat-east*(side*12.19f),.4f,underside);
            }
            // Cobra-head lights on the traffic side of the sidewalk.
            if(k%4==0){
                vec post=at(s,side*8.8f),neck=post+up*8.52f;
                vec bend=neck+up*.41f-east*(side*.42f),tip=bend-east*(side*2.67f);
                beam(post,neck,.102f,steel*.79f);beam(neck,bend,.078f,steel);
                beam(bend,tip,.074f,steel);beam(tip,tip+east*(.7f*side),.152f,underside);
                if(afterDark)beam(tip-up*.13f,tip-up*.13f+east*(.67f*side),.192f,rgb{1640,1060,473});
            }
        }
        if(k< -36&&k>=-45)for(float side:{-half,half}){
            vec u=at(s,side,chord),v=at(t,side,chord);
            beam(u-up*4.2f,v-up*4.2f,.19f,steel);
            beam(u,v-up*4.2f,.15f,steel);beam(v,u-up*4.2f,.15f,steel);
        }
        if(worldHash(k,53)<.48f){
            vec p=at(s+3,worldHash(k,6)*13-6.5f);
            bool bus=k==-11||k==26;
            float len=bus?11.6f:4.4f;
            rgb body=bus?rgb{212,174,61}:lerp(rgb{42,55,72},trim,worldHash(k,1));
            box(p,2.1f,len,bus?1.38f:.84f,body);
            vec cab=p+up*(bus?1.38f:.84f);
            box(cab,1.93f,len*(bus?.99f:.63f),bus?1.2f:.63f,bus&&afterDark?rgb{-218,164,94}:ink);
            float roof=bus?1.2f:.63f;
            box(cab+up*roof,2.05f,len*(bus?.99f:.65f),.14f,bus?trim:body);
            if(bus){
                for(int k=-4;k<=4;k++){
                    vec a=cab+east*1.01f+north*k*1.24f;
                    beam(a,a+up*1.2f,.071f,body);
                }
                box(cab+up*1.34f,1.6f,5,.20f,trim*.81f);
            }
            if(afterDark){
                vec end=p+north*(len*.5f)+up*.63f;
                beam(end-east*.67f,end-east*.41f,.13f,gold);
                beam(end+east*.67f,end+east*.41f,.13f,gold);
            }
        }
    }
    for(int i=-45;i< -36;i+=3)support(i*panel,deck(i*panel)-6.02f,false);
    for(int i=-1;i>=-2;--i){
        float s=-45*panel+19.4f*i;
        support(s,deck(s)-2.28f,false);
    }
    float s=39*panel;
    for(int i=0;i<11;i++){
        s+=ft*(i==0?64.32f:i<6?63.f:i<10?57.75f:42.f);
        support(s,deck(s)-2.33f,false);
    }
    // Marine lights under the edges of the drop-in span.
    for(int i:{-3,0,3}){
        vec p=at(i*panel,half+.75f,chord-below(i)-.7f);
        beam(p,p+up*.6f,.17f,ink);
        if(afterDark)beam(p,p+up*.38f,.22f,i?rgb{1490,32,14}:rgb{-67,1280,326});
    }
}
void fremont(){
    // The 242-foot Fremont drawspan lies directly down the Cut. Its
    // operating houses sit outboard of the trusses over the pivot piers.
    vec c={-1448,932,10.15f};
    constexpr rgb blue={33,74,125},orange={207,92,35};
    float leaf=121*ft;
    for(int side:{1,-1}){
        vec v=side*north,a=c+leaf*v;
        for(float x:{-8.f,8.f}){
            vec f=east*x;
            for(int j=0;j<8;j++){
                vec p=c+v*(j*leaf/8)+f,q=p+v*(leaf/8);
                vec b=p+up*(3.20f+j*.34f),e=q+up*(3.54f+j*.34f);
                beam(p,q,.65f,blue);beam(b,e,.32f,blue);beam(p,b,.20f,blue);
                beam(j%2?p:b,j%2?e:q,.22f,blue);
                beam(p+up*1.19f,q+up*1.19f,.13f,orange);
                beam(p,p-2*f,.49f,underside);
                beam(p-up*.61f,q-up*.61f,.12f,underside);
            }
            vec root=a+f*1.17f;
            // Rubber buffers, projecting string courses and tapered cornices.
            box(root-up*10.51f,6.8f,9.6f,10.5f,cement*.57f);
            box(root-up*1.6f,7.38f,10.21f,.84f,cement*.78f);
            box(root,4.52f,4.05f,6.81f,blue);
            for(int j=-3;j<=3;j++){
                vec r=root+east*3.43f+north*float(j);
                beam(r-up*10,r-up*1.4f,.092f,cement*.32f);
                beam(r-up*9.88f,r-up*9.12f,.216f,ink);
                vec z=root+east*2.31f+north*.59f*j;
                beam(z,z+up*3.59f,.056f,blue*1.29f);
            }
            box(root+up*.13f,5.08f,4.73f,.29f,blue*.63f);
            float high=x>0&&side<0?9.78f:7.12f;
            box(root+up*5.2f,4.46f,4.05f,high-5.2f,blue*.92f);
            for(float z:{3.62f,high}){
                vec deck=root+up*z;
                box(deck,5.16f,4.65f,.24f,blue*1.31f);
                box(deck+up*.24f,4.62f,4.11f,1.86f,ink);
                for(int j=-2;j<=2;j++){
                    vec p=deck+east*2.36f+north*j*1.05f;
                    beam(p,p+up*2.14f,.095f,afterDark&&side==-1?gold:trim*.72f);
                    vec q=deck-north*2.11f+east*j*1.09f;
                    beam(q,q+up*2.14f,.088f,steel);
                }
            }
            vec e=root+up*(high+2.1f);
            box(e,5.92f,5.64f,.35f,orange);
            for(float m:{-1.f,1.f}){
                vec l=e+up*.34f+north*m*2.76f;
                vec t=e+up*1.39f;
                solid(l-east*3,l+east*3,t+east*.52f,t-east*.52f,blue*.65f);
                tri(l+east*m*3,l-2*north*m*2.76f+east*m*3,t+east*m*.52f,[=](vec){return blue;});
            }
            if(afterDark){
                beam(e+east*2.84f-north*2.58f,e+east*2.84f+north*2.58f,.093f,rgb{-201,109,40});
                beam(root+east*2.46f+up*4,root+east*2.46f+up*5,.23f,rgb{-93,181,355});
            }
            beam(root+up*high+east*2.61f-north*2.52f,root+up*high+east*2.61f+north*2.52f,.15f,orange);
            vec along=a+f;
            for(int j=0;j<8;j++){
                vec p=along+v*(8.f*j),q=p+v*8;
                beam(p,q,.83f,underside);beam(p+up*.77f,q+up*.77f,.23f,cement);
                beam(p+up*1.6f,q+up*1.6f,.11f,steel);
                beam(p,p+up*1.6f,.12f,cement);
                if(j%2)beam(p,p-up*10.23f,.81f,cement*.72f);
            }
            for(int i=0;i<11;i++){
                vec p=root+east*4-north*side*4.9f+v*(i*.96f)-up*10;
                beam(p,p+up*(2.89f+.41f*worldHash(i,3)),.28f,vec{71,55,36});
            }
            beam(root+up*1.23f,root-v*10-up*1.12f,.41f,blue);
            if(afterDark)beam(root-v*5,root-v*5-up*.41f,.3f,vec{1100,62,39});
        }
        box(a-up*10.57f,18,8.67f,10.24f,cement*.55f);
        for(float x:{-8.f,-5.f,-2.5f,0.f,2.5f,5.f,8.f}){
            vec p=a-v*4.49f+east*x;
            beam(p,p-up*10,.38f,cement*.44f);
            beam(p-up*10,p-up*8,.41f,ink);
        }
    }
}

// Render separate foothill and mountain profiles from the DEM at the
// true bearing. They contribute only to rays that miss the city itself.
vector<array<float,4>> ridges;
rgb mountains(rgb sky,float column,float elevation){
    // Continue the same blue sky above and beyond the telephoto inset.
    float weight=smooth(9010,9470,column)*(1-smooth(9900,10400,column));
    if(afterDark)sky+=weight*rgb{9,19,42}*(1-smooth(.035f,.162f,elevation));
    else{
        float veil=noise(column*.005f,elevation*95+noise(column*.002f,elevation*44)*.7f);
        sky+=weight*smooth(0,.077f,elevation)*(1-smooth(.097f,.235f,elevation))
            *(rgb{-36,-18,1}+smooth(.4f,.98f,veil)*rgb{17,12,6});
    }
    float j=8*(column-9200);
    if(j<0||j>=7999||elevation>.044f)return sky;
    float fade=smooth(9200,9330,column)*(1-smooth(10034,10200,column));
    float y=1000*elevation+.17f*(noise(column*1.67f,1.1f)-.5f);
    for(int band=0;band<4;band++){
        auto level=[&](int i){return ridges[clamp(i,0,7999)][band];};
        float h=lerp(level(int(j)),level(int(j)+1),fract(j));
        if(y>h)continue;
        float facet=clamp((level(int(j)+7)-level(int(j)-7))*.66f,-1.f,1.f);
        float mass=noise(column*.22f+y*.27f,y*.39f);
        float rock=noise(column*1.6f,y*2.3f);
        rgb ridge=afterDark?rgb{24,33,53}:rgb{99,126,150};
        float mist=.232f+.101f*band+.19f*expf(-y*.12f);
        float light=facet*9+(mass-.5f)*15+(rock-.5f)*6;
        return lerp(sky,ridge+light*(afterDark?.2f:1.f),fade*(1-mist));
    }
    return sky;
}
void build(){steelwork();roadway();fremont();}
} // namespace aurora
