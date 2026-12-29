// Site-specific structures that cannot be represented with flat roof outlines.
void downtown(){
    // Columbia Center has three dark lobes. The base and two taller roof polygons
    // in the survey otherwise join to form a single angular black monolith.
    for(int j=0;j<3;j++){
        float cy=-3825.f-j*24.f, cx=-4.f-j*3, roof=315.f-abs(j-1)*3.f;
        auto p=[&](float i){
            return vec{cx+20*cosf(i*.261799f),cy+19*sinf(i*.261799f),78};
        };
        Facade skin={{44,41,42},3.77f,2.16f,.084f+j*.013f,Facade::bronze};
        for(int i=0;i<24;i++)skin.face(p(i),p(i+1),roof);
        post(cx,cy,roof,roof+1.4f,20,19,ink);
    }
    // Two Union Square's sail sits above the curved curtain wall.
    tower(vec{-106,-3199,45},43,40,247,{vec{132,151,161},3.7f,2.5f,.18f,Facade::glass},.52f);
    vec cap={-106,-3199,247};
    vec p=cap-east*18+up*19,q=cap+east*19;
    solid(p,q,cap+east*18+up*6,cap-east*9+up*19,trim);
    for(int i=0;i<10;i++){
        vec s=lerp(p,q,i*.1f);beam(vec{s.x,s.y,247},s,.49f,trim);
    }
    beam(p,q,1.16f,trim);
    // The two residential towers on the Insignia block stand apart above a podium.
    tower(vec{-949,-2492,31},97,72,55,{vec{170,167,157},3.4f,3,.68f,Facade::block},-.71f);
    for(int j=0;j<2;j++){
        vec root=j?vec{-975,-2461,52}:vec{-938,-2516,52};
        float a=-.716f;
        tower(root,43,32,162,{vec{122,163,171},3.01f,2.1f,.17f+.37f*j,Facade::glass},a);
        tower(root+vec{15,6,0},10,18,156,{vec{219,211,194},3.01f,2.3f,.34f,Facade::condo},a);
        box(root+up*110,23,16,3.8f,trim*.74f,vec{cosf(a),sinf(a),0});
        for(float level=61;level<162;level+=3.01f){
            vec start={root.x+10.8f,root.y+12.5f,level};
            beam(start-vec{16,-14,0},start+vec{16,-14,0},.28f,trim);
        }
    }
    // Day 1 (2016) and the taller end of the Doppler block.
    tower(vec{-686,-2589,31},51,39,189,{vec{65,88,94},4.06f,2.4f,.40f,Facade::glass},-.71f);
    box(vec{-685,-2588,189},29,17,3.6f,trim*.73f,vec{.756f,-.655f,0});
    // A few tower cranes above the 2016-17 South Lake Union construction sites.
    for(vec v:{vec{-362,-2375,143},vec{-798,-2410,128},vec{-463,-2174,99},vec{-240,-2060,86},vec{-1120,-2328,85}}){
        vec color={227,151,56};
        vec arm=vec{.92f,.39f,0}*(v.x<-600?-1:1);
        vec tip=v+arm*51,weight=v-arm*16;
        beam(vec{v.x,v.y,12},v+up*8,.85f,color);
        beam(weight,tip,.86f,color);
        beam(weight,v+up*8,.21f,ink);beam(v+up*8,tip,.21f,ink);
        box(weight,5,2,2,ink);
        if(afterDark)beam(tip,tip+up,.59f,vec{1520,88,46});
    }
}
void broadcast(vec base,float h){
    vec steel={83,88,86};
    float span=10.4f;
    vec cap=base+up*(h-32);
    auto side=[&](int i,int j){
        float k=j/17.f,ang=i*2.0944f;
        return lerp(base,cap,k)+vec{cosf(ang),sinf(ang),0}*lerp(span,1.7f,k);
    };
    for(int i=0;i<3;i++)for(int j=0;j<17;j++){
        vec a=side(i,j),b=side(i,j+1),c=side(i+1,j),d=side(i+1,j+1);
        beam(a,b,.38f,steel);beam(a,c,.19f,steel);
        beam(a,d,.16f,steel);beam(c,b,.16f,steel);
        if(j==12||j==15)beam(a,c,.74f,steel);
    }
    for(int j=0;j<6;j++)beam(cap+up*(32*j/6.f),cap+up*(32*(j+1)/6.f),.89f,j%2?trim:vec{160,74,51});
    if(afterDark)for(float z:{h*.46f,h*.75f,h})beam(base+up*z,base+up*(z+1.4f),.91f,vec{1350,69,30});
}
void bridges(){
    // Follow SDOT's centerline. Two truss planes and paired concrete piers
    // retain open views through the steelwork to the Fremont Cut.
    rgb steel={75,95,91},rail={148,151,145};
    auto br=[](float v,float z,float side){
        float fall=14.7f*smooth(124,540,v)+6.f*smooth(-185,-325,v);
        return vec{-1246.f+side,818+v,z-fall};
    };
    auto lower=[](float v){
        float d=abs(v);
        if(d>174)return 48.8f;
        return 47.4f-29.f*sq(max(0.f,1.f-abs(d-72.f)/101.f));
    };
    for(int i=-27;i<45;i++){
        float v=i*12.f;
        for(float s:{-9.f,9.f}){
            auto b=[&](float u,float z){return br(u,z,s);};
            beam(b(v,52.4f),b(v+12,52.4f),1.11f,steel);
            beam(b(v,54.3f),b(v+12,54.3f),.20f,rail);
            if(i>=-14&&i<14){
                beam(b(v,lower(v)),b(v+12,lower(v+12)),.57f,steel);
                beam(b(v,lower(v)),b(v,52),.37f,steel);
                beam(b(v,i%2?52:lower(v)),b(v+12,i%2?lower(v+12):52),.40f,steel);
            }
            if(abs(i)==6 || (abs(i)>=14&&abs(i)%4==2)){
                float bearing=abs(i)==6?lower(v):51.7f;
                beam(b(v,-1),b(v,bearing),abs(i)==6?2.79f:1.32f,rail);
                beam(b(v,bearing),br(v,bearing,-s),1.08f,rail);
            }
            if(i%2==0){
                beam(b(v,53),b(v,59),.15f,steel);
                if(afterDark)beam(b(v,59),b(v+.93f,59),.49f,vec{1114,744,395});
            }
        }
    }
    // The blue bascule crossing behind Aurora, with its two control houses.
    vec center={-1448,932,10},d={-.46f,.888f,0},blue={45,85,129};
    beam(center-d*149,center+d*149,1.18f,blue);
    for(int s:{-1,1}){
        vec a=center+d*(s*38);
        box(a-up*11,9,8,11,rail);
        box(a,6,6,8,blue);box(a+up*7,7,7,1,vec{226,124,48});
        for(int j=0;j<6;j++){
            vec p=a-d*(s*6.f*j);
            beam(p+up*3,p+up*3-d*(s*6),.38f,blue);beam(p,p+up*3,.34f,blue);
            beam(p,p+up*3-d*(s*6),.27f,blue);
        }
    }
}
void gasWorks(){
    // The six generator vessels and narrow processing towers have individual
    // apex elevations and diameters. The gaps between them are mostly pipework.
    vec rust={122,55,35},steel={54,39,36};
    for(vec f:{vec{-308,635,25.9f},vec{-308,643,24.1f},vec{-303.6f,667,19.2f},
               vec{-303.5f,677,19.2f},vec{-304,691,18.9f},vec{-303,700,19.2f},
               vec{-317,644,24},vec{-318,635,16},vec{-315,639,16},vec{-327,684,24.4f},
               vec{-313,673,18.6f},vec{-313,696,18.6f}}){
        float r=f.x>-310?2.94f:1.32f;
        post(f.x,f.y,4,f.z-1.3f,r,r,rust*(.86f+worldHash(f.x,f.y)*.43f));
        post(f.x,f.y,f.z-1.3f,f.z,r,r*.55f,steel);
        for(float z=8;z<f.z;z+=4.2f){
            post(f.x,f.y,z,z+.32f,r+.63f,r+.63f,steel);
            post(f.x,f.y,z+.9f,z+1,r+.59f,r+.59f,rust);
        }
        vec a=f+up*1.7f,b=a-east*(r+2.2f);
        beam(f,a,.61f,rust);beam(a,b,.53f,steel);beam(b,vec{b.x,b.y,6},.47f,rust);
        beam(f+east*(r+.26f),vec{f.x+r+.26f,f.y,4},.25f,steel);
        for(float j:{-.9f,.6f,1.7f}){
            vec edge=f+vec{cosf(j),-sinf(j),0}*(r+.72f);
            beam(edge,vec{edge.x,edge.y,5},.12f,steel);
            for(float z=7;z<f.z-1;z+=2.f)
                beam(vec{edge.x,edge.y,z},vec{edge.x+.68f,edge.y-.15f,z},.09f,rust);
        }
    }
    for(int i=0;i<2;i++){
        vec a=i?vec{-315,665,5}:vec{-319,633,5};
        int n=i?8:3;
        for(int j=0;j<n;j++){
            vec p=a+north*(j*4.6f);
            beam(p,p+up*14,.32f,rust);
            for(float z:{3,8,13}){
                vec t=p+up*z;beam(t,t+north*4.6f,.48f,steel);
                beam(t,t+north*4.6f-up*4,.19f,rust);
            }
        }
    }
    // Old pipe supports along the park seawall.
    for(int j=0;j<5;j++)post(-310.f+3.3f*j,596,0,2.8f,.56f,.54f,steel);
    // Boulder edge below the lawn, following the surveyed shoreline.
    each<4>("geo/edge.bin",[](auto f){
        if(f[0]<-491||f[0]>-148||f[1]>779||f[1]<565)return;
        vec a={f[0],f[1],.92f},b={f[2],f[3],.92f};
        if(simd_length(a-b)>60)return;
        for(float t=0;t<simd_length(a-b);t+=.63f){
            vec p=lerp(a,b,t/simd_length(a-b));
            beam(p-up*.95f,p+up*randf(-.12f,.7f),.56f,vec{73,71,56}*randf(.61f,1.62f));
        }
    });
}
void westlake(){
    // AGC: eleven floors, three window banks on each side, broad concrete
    // parapet. The long covered marina to its north is separate.
    vec c={-666.5f,-1019,1};
    tower(c,39,30,43.3f,{vec{172,147,118},3.77f,3.35f,.357f,Facade::concrete});
    box(c+up*42,39.2f,30.2f,2.1f,vec{167,147,123});
    box(c+up*44,16,12,1.1f,vec{136,129,116});
    for(float s:{-1.f,1.f})for(float i:{-1.f,-.333f,.333f,1.f}){
        for(vec p:{c+vec{19.57f*i,15.07f*s,0},c+vec{19.57f*s,15.07f*i,0}})
            beam(p,p+up*42,.35f,vec{199,182,158});
    }
    // 1700 Westlake. Seven-storey glazed office over a low waterfront podium.
    vec o={-678,-534,2};
    tower(o,30,51,26.5f,{vec{178,188,183},3.5f,2.4f,.31f,Facade::banded});
    for(int j=0;j<7;j++)box(o+vec{15.3f,0,3.45f*j},1.9f,48,.42f,trim);
    box(o+up*24.5f,14,21,2.3f,vec{153,155,144});
    // China Harbor on the long curved frontage of Westlake.
    tower(vec{-690,-196,.6f},27,51,11.4f,{vec{136,80,58},3.58f,3.4f,.67f,Facade::banded},.156f);
    box(vec{-690,-196,11.4f},28,52,1.28f,vec{125,49,36},vec{.988f,.156f,0});
    // Six replica flues on the old Lake Union Steam Plant, Fairview side.
    for(int i=0;i<6;i++){
        vec p={211.f+i*6.94f,-856.f-i*7.2f,24};
        post(p.x,p.y,p.z,49,1.67f,1.44f,vec{108,82,65});
        post(p.x,p.y,48.5f,49.4f,1.62f,1.62f,ink);
    }
}
void landmarks(){
    downtown();bridges();gasWorks();westlake();
    broadcast(vec{-1510,-831,125},174);
    broadcast(vec{-1739,-800,134},172);
    broadcast(vec{-1948,-679,118},185);
}
