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
void gasWorks(){
    park::plant();park::shore();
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
    vec shore={-690,-196,0},out={.98786f,.15537f,0},along={-out.y,out.x,0};
    tower(shore+up*.6f,27,51,11.4f,{vec{52,50,52},3.58f,3.4f,.67f,Facade::banded},.156f);
    box(shore+up*11.4f,28,52,.71f,ink,out);
    box(shore+up*12.11f,8,14,1.48f,rgb{91,85,84},out);
    vec terrace=shore+out*14;
    rgb red={161,54,41};
    for(float h:{.76f,4.14f,7.72f,11.4f}){
        box(terrace+up*h,2.34f,52,.25f,red,out);
        box(terrace+up*h-up*.11f,2.41f,52,.12f,trim*.81f,out);
    }
    for(int i=-9;i<=9;i++){
        vec a=terrace+along*(i*2.8f);
        beam(a,a+up*11.53f,.14f,ink);
        beam(a+out*.95f,a+out*.95f+up*1.72f,.19f,ink);
        if(i%2==0){
            vec lantern=a+out*.54f+up*7.19f;
            beam(lantern,lantern-up*.51f,.24f,afterDark?rgb{570,116,32}:red);
        }
    }
    // Six replica flues on the old Lake Union Steam Plant, Fairview side.
    for(int i=0;i<6;i++){
        vec p={211.f+i*6.94f,-856.f-i*7.2f,24};
        post(p.x,p.y,p.z,49,1.67f,1.44f,vec{108,82,65});
        post(p.x,p.y,48.5f,49.4f,1.62f,1.62f,ink);
    }
}
void landmarks(){
    downtown();aurora::build();gasWorks();westlake();
    broadcast(vec{-1510,-831,125},174);
    broadcast(vec{-1739,-800,134},172);
    broadcast(vec{-1948,-679,118},185);
}
