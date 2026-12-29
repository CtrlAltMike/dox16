// Gas Works Park, seen from the southeast. Metres relative to lake level.
// Centres follow the 2015 city outlines. The layout of platforms, pipes and
// flues follows SPR's plan D1.01 and east elevation D1.05, before removals.
namespace park {
constexpr float tau=6.2831853f, floorZ=5.32f;
constexpr rgb rust={152,73,46}, patina={104,59,45}, dark={56,44,40},
              rail={118,74,52}, iron={75,60,51}, rim={197,121,74};
vec radial(float a){return {cosf(a),sinf(a),0};}
vec site(float x,float y){return {x,y,floorZ};}
vec at(vec p,float z){return p+up*z;}
void rod(vec a,vec b,float r,rgb color){
    beam(a,b,r,color);
    if(r>.065f)beam(a+up*(.67f*r),b+up*(.67f*r),r*.23f,color*1.36f);
}
void run(initializer_list<vec> path,float radius,rgb color){
    vec a=*path.begin();
    for(auto i=path.begin()+1;i!=path.end();++i){rod(a,*i,radius,color);a=*i;}
}
// Rolled steel with oxidation, welds, runoff, access streaks and a cool
// side away from the sun. Interpolate the normal across the curved shell.
void drum(vec p,float z,float top,float r,float r1,rgb color){
    int count=r>2?64:24;
    for(int i=0;i<count;i++){
        vec u=radial(tau*i/count),v=radial(tau*(i+1)/count);
        vec a=p+up*z,b=p+up*top;
        quad(a+u*r,a+v*r,b+v*r1,b+u*r1,[=](vec s){
            vec n=simd_normalize(vec{s.x-p.x,s.y-p.y,0}+up*((r-r1)*r/(top-z)));
            float x=2.07f*s.x+1.12f*s.y,h=s.z-p.z;
            float grain=noise(17*x,13*h),oxide=noise(3.2f*x,h*1.3f);
            float drip=noise(8*x+oxide*.32f,h*.48f);
            float plate=fract((h-z)/1.58f),lip=smooth(.0f,.10f,min(top-h,h-z));
            float sun=max(0.f,simd_dot(n,vec{-.774f,-.241f,.583f}));
            float key=.61f+.88f*sun+.13f*n.y+.14f*n.z;
            float seam=plate<.023f?.69f:plate<.049f?1.19f:1;
            float shade=key*(.61f+.34f*grain+.26f*drip+.24f*oxide)*seam*(.6f+.4f*lip);
            rgb paint=lerp(color,rgb{61,47,43},.74f*smooth(.49f,.85f,oxide*.6f+drip*.4f));
            paint+=rgb{44,33,19}*smooth(.44f,.86f,noise(3*x,h*.64f));
            if(drip<.23f)paint*=.69f;
            float gleam=powf(max(0.f,simd_dot(n,vec{-.28f,-.897f,.34f})),26.f)*grain;
            rgb c=paint*shade+rgb{68,54,41}*gleam+rgb{5,7,10};
            if(afterDark)c=c*1.3f+rgb{38,18,6}*(.4f+.6f*n.z);
            return c;
        });
    }
}
void pipe(vec p,float z,float h,float r,rgb color){
    drum(p,z,h,r,r,color);
    for(float y=z+.4f;y<h-.23f;y+=3.4f)
        drum(p,y,y+.10f,r+.055f,r+.055f,color*.65f);
    drum(p,h-.21f,h,r+.06f,r+.06f,iron);
}
void cage(vec p,float bottom,float top,float width,vec out){
    vec right={-out.y,out.x,0};
    for(float side:{-1.f,1.f}){
        vec t=p+right*(width*side);
        beam(at(t,bottom),at(t,top),.052f,dark);
    }
    for(float z=bottom;z<top;z+=.30f)beam(at(p,z)-right*width,at(p,z)+right*width,.025f,rail);
    for(float z=bottom+1.7f;z<top;z+=1.1f){
        for(int j=0;j<8;++j){
           vec a=at(p,z)+radial(j*tau/8)*.41f,b=at(p,z)+radial((j+1)*tau/8)*.41f;
           beam(a,b,.023f,rail);
        }
    }
}
void gallery(vec p,float z,float radius,int n=24){
    for(int i=0;i<n;i++){
        vec u=radial(tau*i/n),v=radial(tau*(i+1)/n);
        vec a=at(p,z)+u*radius,b=at(p,z)+v*radius;
        solid(a,b,b-up*.21f,a-up*.21f,iron);
        solid(a,b,b-v*1.1f,a-u*1.1f,dark);
        if(i%2==0)beam(a-u*.97f-up*.94f,a,.066f,iron);
        beam(a,at(a,1.02f),.038f,rail);
        for(float h:{.49f,1.03f})beam(at(a,h),at(b,h),.039f,rim);
    }
}
void staircase(vec p,float z,float rise,float start,float radius){
    const int n=24;
    for(int i=0;i<n;i++){
        vec u=radial(start+1.40f*i/n),v=radial(start+1.40f*(i+1)/n);
        vec a=at(p,z+rise*i/n)+u*radius,b=at(p,z+rise*(i+1)/n)+v*radius;
        solid(a,b-up*(rise/n),b-up*(rise/n)-v*.85f,a-u*.85f,dark);
        beam(a,b,.095f,patina);
        for(float h:{.51f,1.03f})beam(at(a,h),at(b,h),.033f,rail);
        if(i%4==0)beam(a,at(a,1.03f),.035f,rail);
    }
}
void bigTower(vec p,float height,float chimney){
    // The older pair has domed heads, circular galleries and a tall offset stack.
    const float r=3.15f;
    drum(p,0,1.34f,r+.15f,r+.15f,dark);
    drum(p,1.34f,height-5,r,r,rust);
    for(int i=0;i<10;i++){
        float a=i*tau/40,b=(i+1)*tau/40;
        drum(p,height-5+2.1f*sinf(a),height-5+2.1f*sinf(b),
          max(.14f,r*cosf(a)),max(.14f,r*cosf(b)),rust);
    }
    drum(p,height-3.05f,height-2.4f,.91f,.91f,patina);
    gallery(p,height-2.4f,1.55f,12);
    gallery(p,7.4f,4.22f);gallery(p,height-7.32f,4.22f);
    staircase(p,7.4f,height-14.72f,-2.12f,4.43f);
    for(float h:{1.6f,6.5f,9.86f,12.76f,height-5.22f})
        drum(p,h,h+.14f,r+.06f,r+.06f,patina);
    for(float angle:{-1.91f,-.64f,.14f}){
        vec d=radial(angle),a=p+d*(r+.43f);
        run({at(a-d,2.4f),at(a,2.4f),at(a,height-5.1f),at(a-d,height-5.1f)},.14f,rail);
        for(float h:{6.05f,9.12f,height-5.92f})
           beam(at(a,h)-d,at(a,h)+d*.22f,.27f,dark);
    }
    vec flue=p+east*5.41f;
    box(flue,3.38f,3.45f,2.67f,patina);
    for(float sign:{-1.f,1.f}){
        vec l=flue+east*sign*1.28f-north*1.38f;
        beam(l,at(l,7.34f),.155f,iron);
        beam(at(l,2.61f),at(l,7.34f)-east*sign*2.56f,.087f,dark);
    }
    box(at(flue,7.10f),3.72f,3.5f,.31f,dark);
    drum(flue,6.21f,7.66f,1.22f,.77f,patina);
    pipe(flue,7.53f,chimney,.77f,rust);
    run({at(p,3.25f),at(flue,3.25f),at(flue,6.94f)},.59f,dark);
    cage(p+vec{.54f,-3.53f,0},1.28f,7.5f,.30f,east);
    // Instrument lines, access plates, external risers and elbow joints.
    for(float angle:{-.96f,-.53f,-.12f,.23f}){
        vec n=radial(angle),v=p+n*3.41f;
        run({at(v,3)-n,at(v,3),at(v,11.8f),at(v,11.8f)-n},.058f,iron);
        for(float z:{5.f,8.29f,11.83f}){
            beam(at(v,z)-n*.42f,at(v,z)+n*.2f,.21f,patina);
            beam(at(v,z)+n*.21f,at(v,z)+n*.30f,.146f,dark);
        }
    }
    for(float side:{-1.f,1.f}){
        vec v=p+east*2.92f+north*(side*2.43f);
        run({at(v,10.35f)-east,at(v,10.35f),at(v,height-6.24f),at(v,height-5.94f)-east*.28f,at(v,height-5.94f)-east*2},.185f,rust);
        for(float z=10.81f;z<height-6.3f;z+=1.62f)drum(v,z,z+.11f,.257f,.257f,iron);
    }
    run({at(p,height-2.5f),at(p,height-.55f),at(p,height)-east*.4f,at(p,height)-east*.76f},.109f,iron);
}
void guard(vec a,vec b){
    int n=max(1,int(ceilf(simd_length(b-a)/1.77f)));
    for(int i=0;i<=n;i++){
        vec v=lerp(a,b,float(i)/n);beam(v,v+up*1.05f,.032f,rail);
    }
    for(float z:{.47f,1.05f})beam(at(a,z),at(b,z),.033f,rail);
}
void smallTower(vec p){
    box(p,3.7f,4.61f,3.23f,rgb{117,109,91});
    drum(p,2.25f,3.95f,1.9f,3.35f,dark);
    drum(p,3.92f,13.48f,3.35f,3.35f,rust*.94f);
    drum(p,13.48f,14.7f,3.35f,2.34f,patina);
    drum(p,14.7f,14.98f,2.34f,.95f,rust);
    pipe(p,14.91f,15.48f,.65f,iron);
    gallery(p,14.7f,2.68f,16);
    for(float z:{4.03f,7.58f,11.04f,13.39f})drum(p,z,z+.16f,3.41f,3.41f,iron);
    for(float a:{-.78f,.19f,1.26f,2.54f}){
        vec q=p+radial(a)*3.61f;
        run({at(q,3.7f)-radial(a)*.91f,at(q,3.7f),at(q,12.85f),at(q,12.85f)-radial(a)*.91f},.12f,iron);
        for(float h:{5.4f,9.51f,12.46f})beam(at(q,h)-radial(a)*.58f,at(q,h)+radial(a)*.29f,.31f,dark);
    }
    cage(p+vec{3.4f,-.98f,0},10.52f,15.2f,.26f,north);
}
void plant(){
    bigTower(site(-307.9f,635.1f),24.38f,28.45f);
    bigTower(site(-307.7f,643.4f),22.86f,23.77f);
    for(float y:{667.3f,677.f,691.1f,700.4f})smallTower(site(-303.6f,y));
    for(vec p:{site(-317.6f,635.4f),site(-314.4f,639.4f),site(-316.8f,643.6f)}){
        float h=p.y>640?19.6f:10.62f;
        pipe(p,0,h,1.09f,patina);
        run({at(p,h-1),at(p,h)+east*2,at(p,4)+east*2,at(p,4)+east*7},.34f,rust);
        cage(p-east*1.26f,.2f,h,.26f,north);
        gallery(p,h-.55f,1.63f,12);
    }
    for(float y:{672.6f,695.8f}){
        vec p=site(-313.15f,y);
        pipe(p,0,13.4f,1.71f,rust);
        gallery(p,12.43f,2.07f,16);
        cage(p-north*1.86f,0,13.62f,.31f,east);
        for(float side:{-1.f,1.f}){
           vec foot=p+east*2.7f+north*(side*4.22f);
           pipe(foot,.23f,6.4f,1.33f,patina);
           run({at(p,11.6f),at(foot,11.6f),at(foot,4.21f),at(foot,4.21f)+east*6},.49f,patina);
        }
    }
    // Shared frame and walkways of the 1947 train, the central flue and stairs.
    for(float x:{-308.6f,-298.42f}){
        for(float y=661;y<706;y+=4.45f){
            vec a=site(x,y);
            beam(a,at(a,11),.109f,dark);
            for(float z:{.78f,4.21f,7.61f})beam(at(a,z),at(a,z+3.15f)+north*4.45f,.066f,iron);
        }
        for(float z:{3.72f,6.84f,10.68f}){
            vec a=at(site(x,661),z),b=a+north*44.5f;
            box(a+north*22.25f,1.58f,44.5f,.21f,iron);
            guard(a+east*.79f,b+east*.79f);
            rod(a-up*.42f,b-up*.42f,.22f,patina);
        }
    }
    for(float h:{0.f,3.55f,7.10f,10.65f}){
        float sign=h==3.55f?-1:1;
        vec p=at(site(-298.7f,683.94f),h);
        box(p,4.7f,5.4f,.38f,iron);
        if(h>10)break;
        vec a=p-east*2.14f-north*(2.5f*sign),b=p+up*3.55f-east*2.14f+north*(2.5f*sign);
        for(int j=0;j<16;j++)box(lerp(a,b,j/16.f),1.21f,.36f,.14f,dark);
        guard(a+east*.66f,b+east*.66f);
    }
    vec stack=site(-303.26f,683.87f);
    pipe(stack,9.46f,20.92f,1.04f,patina);gallery(stack,19.89f,1.65f,12);
    for(vec p:{site(-326.9f,684.3f),site(-323,690.1f),site(-322,678.2f)}){
        pipe(p,0,19.5f,1.55f,rust);gallery(p,18.45f,1.92f,14);
        run({at(p,17),at(p,17)+east*3,at(p,4)+east*3,at(stack,4)},.42f,iron);
    }
    run({site(-304,644)+up*4,site(-304,657)+up*4,site(-309,657)+up*4,
         site(-309,662)+up*4},.44f,iron);
    for(float y:{711.f,721.f}){
        vec p=site(-264,y);
        pipe(p,-1,8.91f,1.65f,rust);pipe(p+east*5,-1,6.4f,1.42f,patina);
        run({at(p,8.4f),at(p,8.4f)+east*5,at(p,4.61f)+east*5,at(p,4.61f)-east*22},.31f,rust);
    }
    for(float x=-285;x<-265;x+=4.8f)for(float y:{711.f,721.f})
        beam(site(x,y)-up,site(x,y)+up*4.6f,.13f,iron);
    run({site(-317,640)+up*3.32f,site(-330,651)+up*3.32f,site(-330,694)+up*3.32f,
         site(-308,713)+up*3.32f,site(-265,713)+up*3.32f},.43f,rust);
    for(float y=651;y<697;y+=7)beam(site(-330,y),site(-330,y)+up*3.38f,.1f,iron);
    // Perimeter fence. Resolve the mesh as a dark, open weave at lake distance.
    vec fence[]={site(-324,629),site(-295,629),site(-292,708),site(-333,708),
                 site(-333,659),site(-324,650),site(-324,629)};
    for(int i=1;i<7;i++){
        vec a=fence[i-1]-up*.47f,b=fence[i]-up*.47f;
        float d=simd_length(b-a);
        for(float j=0;j<d;j+=.21f){
            vec s=lerp(a,b,j/d);
            beam(s,s+up*2.71f,fmodf(j,2.52f)<.21f?.057f:.014f,ink);
        }
        for(float h:{.64f,2.67f})beam(at(a,h),at(b,h),.042f,ink);
    }
}
// The paths are segments in the park plan, evaluated on the actual land mesh.
float path(vec p,vec a,vec b){
    p.z=0;
    vec v=b-a;
    float u=clamp(simd_dot(p-a,v)/simd_dot(v,v),0.f,1.f);
    return simd_length(p-a-u*v);
}
rgb lawn(vec p){
    float slope=noise(p.x*.14f,p.y*.14f),grass=noise(p.x*.82f,p.y*.84f);
    float wear=smooth(.32f,.89f,noise(p.x*.039f,p.y*.037f))*.64f+.12f*grass;
    rgb turf=lerp(rgb{80,112,52},rgb{192,168,94},wear)*(.69f+.33f*slope+.27f*grass);
    float edge=1.f;
    if(p.x<-345){
        float u=p.x+419,v=p.y-681;
        float r=hypotf(u,v);
        float curve=r+3.3f*sinf(v*.22f)-7.4f*cosf(u*.096f);
        edge=min(abs(curve-38.f),abs(curve-17+v*.24f))*.55f;
    }else{
        float d=min(path(p,vec{-296,613,0},vec{-296,673,0}),path(p,vec{-296,623,0},vec{-327,623,0}));
        d=min(d,path(p,vec{-327,623,0},vec{-377,605,0}));
        d=min(d,path(p,vec{-277,605,0},vec{-275,706,0})-2.48f);
        edge=d*.56f;
    }
    float wall=smooth(594,602,p.y);
    float shade=light(p)*(.77f+.23f*wall)*(.86f+.13f*noise(4*p.x,4*p.y));
    return lerp(rgb{175,159,131},turf,smooth(.62f,1.f,edge))*shade;
}
void visitor(vec p,int i){
    const rgb shirts[]={rgb{199,79,41},ink,trim,rgb{42,84,152},rgb{182,143,47},rgb{74,89,69}};
    if(afterDark)return;
    float h=.72f+.35f*worldHash(i,27),step=.05f+.14f*worldHash(i,49);
    vec hip=at(p,.85f*h),neck=at(p,1.47f*h)+east*(step*.44f);
    for(float s:{-1.f,1.f}){
        beam(p+east*(step*s),hip+east*(.061f*s),.069f,ink);
        beam(neck-up*.12f+east*(s*.17f),hip+east*(s*.23f)+up*.088f,.055f,patina);
    }
    rod(hip,neck,.178f,shirts[i%6]);
    beam(neck,neck+up*(.23f*h),.113f,dark);
}
void shore(){
    // Southern apron and shoreline pilings.
    vec a={-383.6f,593.9f,0},b={-253.4f,592.9f,0};
    for(int i=0;i<124;i++){
        vec p=lerp(a,b,i/124.f),q=lerp(a,b,(i+1)/124.f);
        quad(p,q,at(q,1.35f),at(p,1.35f),[i](vec v){
            float tide=smooth(.09f,.64f,v.z+noise(v.x*3,v.z)*.21f);
            return vec{89,83,74}*(.62f+.19f*worldHash(i,3)+.36f*noise(v.x*7,v.z*9))*(.46f+.54f*tide);
        });
        if(i%3==0)post(p.x,p.y-.27f,0,1.42f,.22f,.22f,rgb{49,46,38});
    }
    rod(at(a,1.39f),at(b,1.39f),.12f,rgb{164,160,149});
    box(vec{-318,595.54f,.86f},128,4.02f,.57f,rgb{124,123,112});
    // Former tanker loading platform. The brick terrace is level and
    // overlooks a concrete bulkhead. The steps run down its east side.
    const rgb cement={149,141,123};
    box(vec{-286,602.5f,.74f},24.8f,17.7f,2.13f,cement);
    box(vec{-286,602.5f,2.87f},25.1f,17.9f,.22f,vec{161,87,64});
    for(int i=0;i<14;i++){
        vec l={-298.4f+1.77f*i,593.53f,0};
        quad(l,l+east*1.76f,l+east*1.76f+up*2.87f,at(l,2.87f),[i](vec q){
            float run=noise(q.x*4.3f,q.z*.8f),age=noise(q.x*1.1f,q.z*.9f);
            float tide=smooth(.19f,1.12f,q.z+age*.48f);
            return lerp(rgb{49,56,42},rgb{146,136,126},tide)*
              (.48f+.2f*worldHash(i,29)+.33f*run+.23f*age+.21f*noise(q.x*14,q.z*12));
        });
        if(i%2==0){
            post(l.x,l.y-.26f,.02f,2.75f,.206f,.165f,iron);
            box(l+up*2.5f-north*.23f,.53f,.31f,.21f,dark);
        }
    }
    vec railbase={-298.51f,593.84f,3.09f};
    guard(railbase,railbase+east*24.9f);
    guard(railbase,railbase+north*16.91f);
    for(float x:{-296.f,-292.f,-287.f,-282.f,-278.f}){
        box(vec{x,594.78f,3.09f},2.81f,.44f,.43f,cement);
        box(vec{x,595,3.46f},2.81f,.14f,.36f,iron);
    }
    for(int i=0;i<12;i++){
        vec p={-273.2f+i*.68f,600.94f,1.21f};
        float rise=1.82f-.145f*i;
        box(p,.72f,13.7f,rise,cement);
        beam(p+up*rise-north*6.86f,p+up*rise+north*6.86f,.042f,trim);
    }
    for(float y:{594.29f,600.92f,607.71f})
        guard(vec{-273.64f,y,3.08f},vec{-265.45f,y,1.38f});
    for(int j=0;j<21;j++){
        float x=-378+j*5.74f;
        if(x>-305&&x<-268)continue;
        vec p={x,594,1.55f};
        beam(p,at(p,1.08f),.055f,iron);
        beam(at(p,1.05f),at(p,1.05f)+east*5.74f,.04f,iron);
    }
    for(int j=0;j<7;j++)visitor(vec{-297+worldHash(j,12)*22,594.31f,3.09f},j);
    for(int j=0;j<4;j++)visitor(vec{-324+worldHash(j,7)*23,595,1.43f},j+3);
    for(int j=0;j<14;j++)visitor(vec{-422+worldHash(j,13)*11,681.f,14.87f},j+2);
    for(int j=0;j<9;j++)visitor(vec{-331+worldHash(j,7)*48,628.f,5.27f},j+5);
    // Low shrubs alongside the weathered bulkhead and rocky eastern bank.
    for(int i=0;i<530;i++){
        float u=worldHash(i,137),x=u<.56f?-352+u*92:-266+(u-.56f)*48;
        float y=596.2f+worldHash(i,29)*4.8f+max(x+255,0.f)*.63f;
        float height=1.41f+worldHash(i,4)*(.32f+noise(x*.23f,y*.23f)*1.59f);
        vec stem={x,y,1.17f};
        for(int k=0;k<6;k++){
            vec v={worldHash(i,k)-.5f,worldHash(k,i)-.5f,height-1.17f+worldHash(i,k+91)*.48f};
            beam(stem,stem+v,.064f+worldHash(k,i)*.12f,lerp(vec{37,58,30},vec{135,143,64},worldHash(k+23,i)));
        }
    }
    // Play Barn and picnic shelter in place of a generic apartment facade.
    for(float y:{752.f,771.f}){
        vec p={-202,y,3.25f};
        float h=y<760?6.3f:8.2f;
        for(int i=0;i<12;i++){
            vec t=p+east*(-26.f+i*4.74f);
            box(t,4.8f,14,h,vec{55,63,59});
            box(t-north*7.29f,.43f,.52f,h,vec{155,75,48});
        }
        for(float s:{-1.f,1.f}){
            vec e=at(p,h)+north*(8.1f*s),r=at(p,h+3.66f);
            solid(e-east*28,e+east*28,r+east*28,r-east*28,vec{135,144,139});
            beam(e-east*28,e+east*28,.16f,trim);
        }
    }
}
} // namespace park
