// More detailed boats on the exposed Westlake pontoons. The station offsets
// describe the sheer, waterline and flare separately, including the transom.
namespace west {
constexpr rgb canvas={25,51,81},wood={145,105,72},white={249,249,243};
void craft(vec p,vec dir,float len,bool sail,float seed,vec paint,float mast,float cloth){
    vec side={dir.y,-dir.x,0};
    auto at=[&](float f,float b,float h){return p+len*(dir*f+side*b+up*h);};
    rgb covers[]={canvas,{30,85,82},{105,51,44},{53,76,109},{38,46,54}};
    rgb clothCol=covers[int(cloth*78)%5],glass={19,40,51};
    float freeboard=sail?.078f:.094f;
    float stations[]={-.49f,-.28f,0,.23f,.39f,.51f};
    float breadth[]={.105f,.149f,.156f,.123f,.069f,.004f};
    float lift[]={.01f,.004f,0,.008f,.024f,.054f};
    for(int s:{-1,1}){
        auto hull=[&](int i,float h){
            float d=i<4?0:h*(i-3)*.009f;
            return at(stations[i]+d,s*breadth[i]*(.77f+.23f*h),h*(freeboard+lift[i]));
        };
        for(int i=0;i<5;i++){
            vec a=hull(i,0),b=hull(i+1,0),r=hull(i,1),t=hull(i+1,1);
            rgb finish=paint*((s==1?.99f:.82f)-.061f*i);
            solid(a,b,t,r,finish);
            solid(a,b,hull(i+1,.22f),hull(i,.22f),canvas*.71f);
            solid(r,t,t-side*(breadth[i+1]*s*len),r-side*(breadth[i]*s*len),trim);
            beam(r,t,.064f,trim);
            beam(hull(i,.83f),hull(i+1,.83f),.043f,ink);
            for(float f:{.0f,.5f}){
                vec base=lerp(r,t,f);
                beam(base,base+up*.53f,.024f,trim);
            }
            beam(r+up*.53f,t+up*.53f,.025f,white);
            if(i>0&&i<4){
                vec f=lerp(r,t,.38f)+side*s*.07f;
                beam(f+up*.5f,f-up*.44f,.017f,ink);
                beam(f-up*.21f,f-up*.69f,.098f,seed<.54f?white:canvas);
                beam(hull(i,.56f),lerp(hull(i,.56f),hull(i+1,.56f),.19f),.083f,ink);
            }
        }
    }
    solid(at(-.49f,-.08f,0),at(-.49f,.08f,0),at(-.49f,.105f,freeboard+.01f),at(-.49f,-.105f,freeboard+.01f),paint*.7f);
    box(at(-.492f,0,.033f),len*.052f,len*.17f,.12f,trim,dir);
    // Raked wraparound windshields. Shorter bridge levels step aft.
    auto cabin=[&](float x,float y,float z,float w,float ht,rgb cap){
        vec panels[4]={at(x,-w,z),at(y,-w,z),at(y,w,z),at(x,w,z)};
        vec top[4]={at(x+.018f,-w*.86f,z+ht),at(y-ht*.82f,-w*.86f,z+ht),at(y-ht*.82f,w*.86f,z+ht),at(x+.018f,w*.86f,z+ht)};
        for(int i=0;i<4;i++){
            vec a=panels[i],b=panels[(i+1)%4],u=top[i],v=top[(i+1)%4];
            solid(a,b,v,u,i%2?glass:glass*1.43f);
            solid(a,b,lerp(b,v,.28f),lerp(a,u,.28f),trim);
            int steps=i%2?3:5;
            for(int k=0;k<steps;k++)beam(lerp(a,b,k/float(steps)),lerp(u,v,k/float(steps)),k?.035f:.068f,white);
            beam(u,v,.068f,cap);
        }
        box(at((x+y+.018f-ht*.82f)*.5f,0,z+ht),len*(y-x+.01f-ht*.82f),len*2*w,.14f,cap,dir);
    };
    if(sail){
        cabin(-.28f,.2f,freeboard,.097f,.046f,white);
        if(seed<.84f)cabin(-.414f,-.186f,.11f,.091f,.079f,clothCol);
        vec top=at(.025f,0,mast),foot=at(.025f,0,.11f);
        beam(foot,top,.074f,seed>.24f?trim:ink);
        beam(foot-side*.081f,top-side*.081f,.032f,ink);
        beam(top,at(.52f,0,.144f),.028f,trim);beam(top,at(-.47f,0,.11f),.024f,ink);
        beam(at(.023f,0,.24f),at(-.414f,0,.26f),.15f,clothCol);
        beam(top,at(-.414f,0,.26f),.018f,trim);
        for(int s:{-1,1}){
            vec shroud=at(0,s*.156f,.086f);
            for(float u:{.44f,.71f}){
                vec h=lerp(foot,top,u),t=h+side*(s*len*(.122f-.058f*u));
                beam(h,t,.046f,white);beam(shroud,t,.022f,trim);shroud=t;
            }
            beam(shroud,top,.018f,ink);
        }
        if(cloth>.46f){
            vec tie=lerp(top,foot,.17f);
            solid(tie,tie+vec{.94f,.34f,-.12f},tie+vec{1.05f,.37f,-.62f},tie-up*.57f,
                seed>.53f?rgb{199,53,32}:rgb{58,131,181});
        }
    }else{
        cabin(-.31f,.209f,freeboard,.128f,.104f,white);
        bool fly=len>13||seed>.58f;
        if(fly)cabin(-.23f,.074f,.204f,.104f,.068f,clothCol);
        float z=fly?.28f:.209f;
        for(int s:{-1,1})beam(at(-.096f,s*.089f,z),at(-.134f,s*.068f,z+.065f),.075f,trim);
        beam(at(-.134f,-.068f,z+.065f),at(-.134f,.068f,z+.065f),.089f,white);
        box(at(-.134f,0,z+.072f),.59f,.43f,.26f,trim,dir);
        beam(at(-.134f,.04f,z+.06f),at(-.16f,.04f,z+.179f),.039f,ink);
        if(seed>.33f)box(at(-.39f,0,.184f),len*.19f,len*.225f,.15f,clothCol,dir);
    }
    if(afterDark&&seed>.55f){
        for(int s:{-1,1}){
            vec start=at(-.22f,.135f*s,.141f);
            for(int i=0;i<3;i++)
                beam(start+dir*i*.61f,start+dir*(i*.61f+.41f),.096f,rgb{-281,213,151});
        }
        if(sail)beam(at(.025f,0,mast),at(.025f,0,mast)+up*.17f,.098f,white*2.34f);
    }
}
// Follow the curve of the surveyed seawall with timber piles, parked
// cars, the path's lamps and the trees between the lot and Westlake.
void frontage(){
    auto saved=rng;
    rng.seed(1700);
    float walk=0,nextCar=0,nextLamp=7,nextTree=3;
    each<4>("geo/edge.bin",[&](auto f){
        if(f[0]<-1010||f[0]>-614||f[1]<-1035||f[1]>495)return;
        vec a={f[0],f[1],1.36f},b={f[2],f[3],1.36f};
        float length=simd_distance(a,b);
        if(length<.04f||length>80)return;
        vec axis=(b-a)/length,in={-axis.y,axis.x,0};
        if(in.x>0)in=-in;
        beam(a,b,.24f,rgb{112,107,99});
        beam(a+up*.23f,b+up*.23f,.065f,trim);
        solid(a,b,b+in*16,a+in*16,rgb{67,72,73});
        for(float t=0;t<length;t+=3.6f){
            vec p=a+axis*t;
            beam(p-up*1.4f,p+up*.56f,.19f,rgb{60,54,42});
        }
        for(;nextCar<walk+length;nextCar+=randf(2.6f,3.44f)){
            if(rnd()<.25f)continue;
            vec p=a+axis*(nextCar-walk)+in*6;
            float h=randf(.53f,.91f);
            rgb paint[]={ink,trim,{116,136,149},{125,50,43},{57,82,107},{185,188,187}};
            rgb car=paint[int(rnd()*6)];
            box(p,4.36f,1.95f,h,car,in);
            box(p+up*h,2.61f,1.67f,.58f,ink,in);
            box(p+up*(h+.58f),2.48f,1.65f,.098f,car,in);
            for(int s:{-1,1}){
                vec headlight=p-in*2.19f+axis*(s*.64f)+up*.51f;
                beam(headlight,headlight+up*.13f,.127f,afterDark&&h>.86f?gold:white);
            }
        }
        for(;nextTree<walk+length;nextTree+=randf(3,12)){
            vec p=a+axis*(nextTree-walk)+in*randf(10,17);
            float h=randf(5,13);
            beam(p,p+up*h*.61f,.157f,wood*.42f);
            crown({p.x,p.y,p.z+1.2f,h,randf(3.5f,6.1f),rnd()});
            vec hedge=p-in*8;
            crown({hedge.x,hedge.y,p.z,randf(1,3),2.21f,rnd()});
        }
        for(;nextLamp<walk+length;nextLamp+=23.8f){
            vec p=a+axis*(nextLamp-walk)+in*2;
            beam(p,p+up*6.34f,.094f,ink);
            p+=up*6.34f;
            beam(p,p+in*1.62f+up*.24f,.086f,ink);
            beam(p+in*1.29f+up*.13f,p+in*1.96f+up*.13f,.133f,afterDark?gold:trim);
        }
        walk+=length;
    });
    rng=saved;
}
void docks(){
    // Actual shore-side roof outlines come from the survey. Add the walks
    // underneath rather than a second grid of generic floating buildings.
    for(vec p:{vec{-827,147,.02f},vec{-853,225,.02f},vec{-864,252,.02f}}){
        vec end={p.y==147?-745.f:-750.f,p.y,.02f};
        box((end+p)*.5f,end.x-p.x,1.56f,.74f,wood);
        for(float i=p.x;i<end.x;i+=5.2f){
            vec a={i,p.y,.03f};
            beam(a,a+up*1.94f,.141f,ink);
            if(afterDark)beam(a+up*1.91f,a+up*2.14f,.12f,gold);
        }
    }
}
}
