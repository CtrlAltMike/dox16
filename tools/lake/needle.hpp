// The footprint, survey elevation and camera are in metres. The levels on
// Olson Kundig sheet A3.01 and the landmark designation are in feet.
namespace needle {
constexpr float ft=.3048f;
constexpr vec site={-1394.f,-2073.55f,35.4f};
constexpr rgb ivory={222,217,202}, shadow={81,88,96}, soot={33,41,53};
constexpr rgb tungsten={255,193,102}, flood={253,233,204};
constexpr int left=5584, low=16, width=64, height=224, samples=12, detailScale=samples/2;
Surface detail(width*detailScale*4,height*detailScale);
vec at(float feet){return site+up*(ft*feet);}
vec radial(float a){return {cosf(a),sinf(a),0};}
vec tangent(vec v){return {-v.y,v.x,0};}
rgb lit(rgb day,rgb night){
    // Keep the white steel visible against the sky at a range of 2.5 km.
    return afterDark?night+vec{9,12,20}:lerp(day,vec{166,193,221},.218f);
}
float sun(vec n){return max(0.f,-.95f*n.x-.3f*n.y);}
void shell(float z,float z1,float r,float r1,rgb day,rgb night,int panes=0){
    // Radii in feet. The sides of each glass band slope outwards.
    int count=panes?panes:144;
    for(int i=0;i<count;i++){
        vec u=radial(i*(2*M_PI/count)),v=radial((i+1)*(2*M_PI/count));
        vec n=(u+v)*.5f;
        vec a=at(z)+u*(ft*r),b=at(z)+v*(ft*r);
        vec c=at(z1)+v*(ft*r1),d=at(z1)+u*(ft*r1);
        float key=sun(n),rim=max(0.f,n.y*.54f-n.x*.84f);
        float shade=.738f+.46f*key+.14f*rim+.037f*n.y;
        float light=.81f+.15f*rim+.12f*n.y;
        if(panes){
            float j=worldHash(i+int(z),14),k=worldHash(i/3,17);
            shade=.62f+.65f*j+.33f*k;
            light=(j<.12f?.22f:.53f+.46f*j+.45f*k);
        }
        solid(a,b,c,d,lit(day*shade,night*light));
        if(panes)beam(a,d,.076f,lit(vec{138,141,140},shadow*.42f));
    }
}
void ring(float z,float r,float size,rgb day,rgb night){
    shell(z,z+size,r,r,day,night);
}
void topHouse(){
    // Lower bowl, 48 individual exposed ribs and the 500' revolving restaurant.
    shell(492,492.6,0,30,shadow*.57f,shadow*.56f);
    shell(492.6,494.1,30,42,shadow*.78f,shadow);
    shell(494.1,498.9,42,54.9,shadow*.95f,shadow*1.15f);
    for(int i=0;i<48;i++){
        float angle=i*(2*M_PI/48);
        vec n=radial(angle);
        vec a=at(492.5f)+n*8.6f,b=at(493.2f)+n*11.4f,c=at(499)+n*16.7f;
        rgb color=lit(ivory*(.66f+.35f*sun(n)),flood*.93f);
        beam(a,b,.164f,color);beam(b,c,.178f,color);
    }
    ring(498.6,55,.61,ivory,flood);
    shell(499,500,55,48,shadow,tungsten*.85f);
    shell(500,508.9,48,50,vec{32,44,58},tungsten*.84f,80);
    ring(508.7,50.3,1.1,soot,shadow*.39f);
    // The broad, thin projecting disc separates the restaurant from the
    // observation gallery. From the lake much of its underside is visible.
    shell(509.8,511,50,58,soot*.78f,shadow*.86f);
    shell(511,512.9,58,69,shadow*.87f,vec{160,104,40});
    ring(512.9,69,.86,vec{80,89,101},tungsten*.94f);
    shell(513.76,516.2,69,58,ivory*1.18f,tungsten*.68f);
    shell(516.2,518.75,58,48,ivory*1.34f,flood*.95f);
    for(int i=0;i<72;i++){
        vec n=radial(i*(2*M_PI/72));
        beam(at(514)+n*20.63f,at(518.7f)+n*14.8f,.087f,lit(shadow,shadow*.75f));
    }
    // Pre-renovation rail, glazed observation level and sloping sunscreen.
    ring(518.75,56,.6,ivory*1.14f,flood*.88f);
    shell(519,527.9,46.2,50.5,vec{48,60,75},vec{233,203,147},64);
    for(int i=0;i<96;i++){
        vec n=radial(i*(2*M_PI/96));
        beam(at(519)+n*16.78f,at(524)+n*17.3f,.04f,lit(shadow,shadow));
    }
    ring(524,56.75,.31,ivory,shadow);
    ring(527.9,52.9,.89,ivory,flood*.69f);
    shell(528.7,534,52.9,33,ivory*.98f,flood*.7f);
    shell(534,538.8,33,18,ivory*1.04f,flood*.68f);
    // Scooped neck, overhanging cap and dark mechanical room.
    shell(538.8,540.4,18,16.5,ivory,flood*.62f);
    shell(540.4,542,16.5,16.8,ivory,flood*.57f);
    shell(542,545.7,16.8,22.7,ivory*.92f,flood*.45f);
    ring(545.7,22.7,.94,ivory,flood*.49f);
    shell(546.64,551.6,17.8,16.9,soot,vec{28,30,36},28);
    shell(551.6,552.6,18.2,15,shadow,soot);
    ring(552.6,8.2,3.4,shadow,soot);
    for(int i=0;i<12;i++){
        vec n=radial(i*(2*M_PI/12));
        beam(at(551)+n*4,at(554)+n*4,.084f,lit(shadow,soot));
    }
    // Slender open tripod mast with intermediate collars and red beacon.
    for(int k=0;k<3;k++){
        vec n=radial(k*2*M_PI/3);
        beam(at(556)+1.26f*n,at(602)+.16f*n,.141f,lit(shadow,soot*.65f));
    }
    for(int i=0;i<=3;i++)ring(559+13*i,4.25f-i*1.1f,.5f,shadow,soot);
    ring(601,1.33,3.7,soot,vec{390,49,22});
    ring(604,1.03,1,shadow,vec{621,88,26});
}
void frame(){
    // Steel stair core and external elevator guides with shadowed openings.
    shell(0,493,9.5f,9.5f,vec{58,67,80},vec{7,9,13});
    for(int i=0;i<3;i++){
        vec n=radial(M_PI/6+i*2*M_PI/3),s=tangent(n);
        for(int sign:{-1,1}){
            vec guide=-n*2.94f+s*float(sign)*1.13f;
            beam(at(0)+guide,at(492)+guide,.153f,lit(ivory*.78f,shadow*.37f));
        }
        for(int j=105;j<491;j+=11){
            vec a=at(j)-n*3.07f;
            beam(a-s*1.1f,a+s*1.1f,.114f,lit(shadow,shadow*.25f));
        }
        // Each pair is fabricated from steel flanges. The stance is 102'
        // across at the ground, pinches in at 373' and forks above 410'.
        auto leg=[&](float h,float sign){
            float lower=max(0.f,373-h),upper=max(0.f,h-373);
            float radius=4.96f+.0325f*(lower-35.f*(1-expf(-lower/35.f)))
                                 +.052f*(upper-25.f*(1-expf(-upper/25.f)));
            float fan=smooth(405,419,h)*.54f+max(0.f,h-410)*.023f;
            float gap=.57f+1.13f*min(1.f,lower/178.f)+fan;
            return at(h)+n*radius+s*(gap*sign);
        };
        for(int sign:{-1,1}){
            vec side=s*float(sign);
            for(int j=0;j<99;j++){
                float z=5*j;
                vec a=leg(z,sign),b=leg(z+5,sign);
                float t=.731f+.29f*sun(n)+.09f*max(0.f,-n.x);
                float lamp=.88f+.07f*cosf(z*.052f)+.20f*smooth(411,489,z);
                // Broad web and return flanges catch different sides of the sun.
                vec L=side*.55f,P=n*.615f;
                solid(a-L+P,a+L+P,b+L+P,b-L+P,lit(ivory*t,flood*lamp));
                solid(a-L-P,a+L-P,b+L-P,b-L-P,lit(shadow*1.22f,flood*(.47f*lamp)));
                for(float k:{-1.f,1.f}){
                    vec l=L*k;
                    solid(a+l+P,a+l-P,b+l-P,b+l+P,
                          lit(ivory*(.551f+.40f*sun(side*k)),flood*(lamp*.91f)));
                }
                beam(a+L+P,b+L+P,.118f,lit(ivory,flood*.89f));
                if(z>300&&z<410)beam(a+P-L,b+P-L,.142f,lit(ivory*.77f,flood*.82f));
            }
        }
        for(float h:{100,135,169,200,235,271,300,321,340,358,373,390,407}){
            vec a=leg(h,-1),b=leg(h,1);
            beam(a,b,.24f,lit(ivory*.72f,flood*.64f));
            if(h==200||h>=321)beam((a+b)*.5f,at(h),h==200?.56f:.36f,lit(ivory*.60f,flood*.44f));
        }
    }
    shell(98,103,27,37,shadow,shadow);
    shell(103,112,37,37,soot,tungsten*.43f,40);
    shell(112,117,38,24,ivory,shadow);
}
// Sweep the lake-facing cab up the north guides. Test the swept faces
// against the existing depth buffer so the legs and decks hide the car.
// R = front panes, G = side panes, B = corner posts and mullions.
void elevatorTrack(Raster& raster){
    for(auto& p:raster.pixels)p.colour=vec{};
    target=&raster;
    auto strip=[](float x,float y,float x1,float y1,vec mask){
        vec a={x,y,0},b={x1,y1,0};
        solid(at(0)+a,at(0)+b,at(520)+b,at(520)+a,mask);
    };
    const vec front={1,0,0},side={0,1,0},trim={0,0,1};
    strip(-1.27f,4.33f,-1.08f,4.58f,trim);
    strip(-1.08f,4.58f,-.05f,4.58f,front);
    strip(-.05f,4.58f,.05f,4.58f,trim);
    strip(.05f,4.58f,1.08f,4.58f,front);
    strip(1.08f,4.58f,1.27f,4.33f,trim);
    strip(1.27f,4.33f,1.27f,3.16f,side);
    strip(1.27f,3.16f,1.27f,3.03f,trim);
    target=&panorama;
}
// Keep the tower separate from the much nearer Westlake shore. The shader
// shifts those two layers by different amounts when the viewer walks.
// Atlas quarters are premultiplied day, night, coverage and elevator track.
// In the coverage tile R is steel, G and B are nearer buildings in the
// skyline (local detail and a wider angle for the aerial orbit).
void render(){
    Raster raster(left,low,width,height,samples);
    raster.atmosphere=false;
    target=&raster;
    frame();topHouse();
    target=&panorama;
    const int w=width*detailScale,h=height*detailScale,offset=afterDark?w:0;
    auto pixel=[](vec c){
        return __builtin_convertvector(simd_clamp((simd_float4){c.r+.5f,c.g+.5f,c.b+.5f,255},0.f,255.f),Pixel);
    };
    const float range=project(site).z;
    vector<vec> colors(w*h);
    for(int y=0;y<h;y++)for(int x=0;x<w;x++){
        vec color={};
        float coverage=0;
        for(int u:{0,1})for(int v:{0,1}){
            auto& steel=raster.pixels[(y*2+v)*raster.w+x*2+u];
            if(steel.range>9999)continue;
            color+=steel.colour;
            coverage+=.25f;
        }
        colors[y*w+x]=color*.25f;
        if(afterDark)continue;
        int row=low*SS+y*SS/detailScale;
        auto blocked=[&](int i){return buf[row*NX+(left+width/2)*SS+i].range<range;};
        float wide=0;
        for(int k=0;k<4;k++)wide+=.25f*blocked((x-w/2)*4+k);
        vec mask={coverage,float(blocked(x-w/2)),wide};
        detail.storage[(h-y-1)*detail.w+2*w+x]=pixel(255.f*mask);
    }
    if(!afterDark){
        elevatorTrack(raster);
        for(int y=0;y<h;y++)for(int x=0;x<w;x++){
            vec mask={};
            for(int u:{0,1})for(int v:{0,1})
                mask+=raster.pixels[(y*2+v)*raster.w+x*2+u].colour*.25f;
            detail.storage[(h-y-1)*detail.w+3*w+x]=pixel(255.f*mask);
        }
    }
    // Soft bloom is additive. Keep it out of the opacity mask so that it
    // brightens the sky rather than filling in the gaps between the steel.
    if(afterDark){
        vector<vec> glow(w*h),temp(w*h);
        for(int i=0;i<w*h;i++)glow[i]=simd_max(vec{0,0,0},colors[i]-124.f);
        for(int k=0;k<3;k++){
            int r=6+3*k;
            for(int y=0;y<h;y++)for(int x=r;x<w-r;x++){
                vec q={};
                for(int j=-r;j<=r;j++)q+=glow[y*w+x+j];
                temp[y*w+x]=q/(2*r+1.f);
            }
            for(int y=r;y<h-r;y++)for(int x=0;x<w;x++){
                vec q={};
                for(int j=-r;j<=r;j++)q+=temp[(y+j)*w+x];
                glow[y*w+x]=q/(2*r+1.f);
            }
        }
        for(int i=0;i<w*h;i++)colors[i]+=glow[i]*.47f;
    }
    for(int y=0;y<h;y++)for(int x=0;x<w;x++)
        detail.storage[(h-y-1)*detail.w+offset+x]=pixel(colors[y*w+x]);
}
}
