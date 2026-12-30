// Lake-facing elevation of the 2460 end float. Measurements are approximate.
// x is distance out from the front doors. Positive y runs north along the deck.
namespace west {
constexpr rgb fir={36,78,74},cedar={218,202,176};
constexpr vec doors={-743,217.5f,0};
vec home(float x,float y,float h){return doors+vec{x,y,h};}

void blossoms(vec p,int count,float w){
    // Geraniums, trailing greenery, and clumps of purple lobelia.
    for(int i=0;i<count;i++){
        float a=worldHash(i,7)*6.283f;
        vec stem=p+north*(w*(worldHash(i,2)-.5f))+vec{.13f*cosf(a),.13f*sinf(a),.23f*worldHash(i,8)};
        vec leaf=stem+vec{.11f*cosf(a),.11f*sinf(a),-.21f*worldHash(i,17)};
        beam(stem,leaf,.052f,lerp(rgb{20,49,32},rgb{97,133,45},worldHash(i,15)));
        rgb petal=i%4==1?rgb{152,57,152}:lerp(rgb{174,8,57},rgb{255,143,183},worldHash(i,41));
        beam(stem,stem+up*.054f,.057f,petal);
    }
}
void window(vec p,float width,float h,int panes,bool lit){
    box(p-up*.095f,.115f,width+.19f,h+.19f,fir*.62f);
    box(p+east*.108f-up*.086f,.14f,width+.29f,.084f,trim);
    float w=width/panes;
    for(int j=0;j<panes;j++){
        vec l=p+east*.067f+north*(j*w-width*.5f+.038f),r=l+north*(w-.076f);
        quad(l,r,r+up*h,l+up*h,[=](vec q){
            float u=(q.y-l.y)/w,v=(q.z-p.z)/h;
            float s=noise(q.y*.94f,q.z*2.72f),k=worldHash(j,int(p.z*9));
            // Reflected tree line, lake and curtains on the inside of the glass.
            float tree=.53f+.16f*noise(q.y*6.1f,2)+.072f*noise(q.y*19,4)-.22f*float(h<1.4f);
            float sky=smooth(tree-.046f,tree+.04f,v);
            rgb glass=lerp(rgb{25,45,46},rgb{121,156,172},sky*(.53f+.29f*k));
            if(v<.48f)glass+=rgb{44,55,73}*(.4f+.65f*noise(q.y*4,q.z*36));
            if(v>.62f+.23f*k)glass=lerp(glass,cedar,.36f+.08f*cosf(118*q.z));
            if(u<.17f*k||u>.92f-.19f*k)
                glass=lerp(glass,trim,.21f+.076f*cosf(72*q.y));
            if(afterDark&&lit){
                rgb room=lerp(rgb{-288,141,57},rgb{-427,285,146},s);
                if(v<.29f&&u>.22f)room*=.44f;
                return room*(.82f+.17f*cosf(q.y*3)+.1f*cosf(q.y*48));
            }
            return glass*(.61f+.47f*s)*(.57f+.43f*smooth(1,.74f,v));
        });
        beam(l-up*.05f,l+up*h,.033f,fir*1.46f);
        beam(r-up*.05f,r+up*h,.033f,fir*1.46f);
        if(h>1.35f)beam(l+up*h*.81f,r+up*h*.81f,.019f,ink);
    }
}
void chair(vec p){
    vec across=north*.265f;
    rgb frame={41,66,64};
    for(int s:{-1,1}){
        vec leg=p+s*across;
        beam(leg,leg+up*.54f-east*.53f,.026f,frame);
        beam(leg-east*.53f,leg+up*.59f,.023f,frame);
        beam(leg+up*.56f,leg+up*.56f-east*.56f,.028f,frame);
    }
    for(int i=-3;i<=3;i++){
        vec seat=p+up*.35f+north*(i*.073f);
        beam(seat,seat-east*.49f,.033f,wood);
        beam(seat-east*.49f,seat-east*.69f+up*(.59f-.01f*i*i),.033f,wood);
    }
}
void floatingHome(){
    vec A=home(0,-4.54f,3.84f),B=home(0,4.54f,3.6f),R=home(0,1.04f,6.87f);
    // The log base, fascia boards, kick rail and dock cleats.
    box(home(-6.77f,0,0),20.9f,11.84f,.58f,ink*.62f);
    box(home(-6.75f,0,.49f),21,12,.29f,wood);
    for(int i=0;i<3;i++)
        box(home(3.763f,0,.48f+i*.109f),.077f,12,.096f,wood*(.84f+.1f*i));
    box(home(3.56f,0,1.18f),.18f,12,.105f,wood*1.16f);
    for(int j=-6;j<=6;j++){
        vec p=home(3.57f,j*.966f,.66f);
        box(p,.115f,.12f,.55f,wood);
        box(p+east*.22f-up*.35f,.115f,.127f,.48f,wood*.83f);
        if(j%3==1)beam(p+up*.59f,p+up*.715f,.059f,afterDark?gold:white);
    }
    for(int sign:{-1,1}){
        box(home(1.62f,sign*5.85f,1.18f),4,.16f,.105f,wood);
        for(int j=-15;j<=3;j++)
            box(home(j,sign*5.93f,.13f),.16f,.18f,.61f,ink*.87f);
    }
    // Staggered courses on the shake siding. Shade falls below the brow.
    auto shingle=[](vec q){
        float s=q.z/.192f,t=q.y/.156f+worldHash(int(s),5);
        float grain=noise(q.y*56,q.z*11);
        float shade=.97f+.15f*worldHash(int(floorf(t)),int(s))+.082f*(grain-.5f);
        if(fract(t)<.04f||fract(s)<.078f)shade*=.72f;
        float eave=q.y<218.54f?6.87f+(q.y-218.54f)*.543f:6.87f-(q.y-218.54f)*.934f;
        shade*=.55f+.45f*smooth(0,.58f,(q.z<3.54f?3.51f:eave)-q.z);
        return cedar*shade;
    };
    box(home(-8.43f,0,.76f),16.76f,9.08f,2.84f,cedar*.8f);
    quad(home(0,-4.54f,.76f),home(0,4.54f,.76f),B,A,shingle);
    tri(A,B,R,shingle);
    for(int s:{-1,1}){
        vec e=s==1?B:A;
        vec edge=e+north*(s*.58f)-up*(s==1?.49f:.31f);
        vec end=R+east*.36f,lip=edge+east*.36f;
        auto slate=[=](vec q){
            float v=simd_distance(q.yz,R.yz)*5.88f,u=q.x*6.5f+.48f*floorf(v);
            float k=.80f+.32f*worldHash(int(floorf(u)),int(v));
            if(fract(v)<.13f)k*=.54f;
            return rgb{86,74,66}*k*(s==1?.88f:1.16f);
        };
        quad(lip,end,end-east*17.7f,lip-east*17.7f,slate);
        beam(lip,end,.103f,fir);beam(lip,end-up*.056f,.062f,fir*1.32f);
        beam(lip,lip-east*17.7f,.126f,fir);
        // Side dormer and strip of picture windows returning around the corner.
        vec dormer=home(-4.79f,s*3.97f,3.64f);
        box(dormer,5.67f,1.07f,1.95f,cedar);
        box(dormer+up*1.94f,6.14f,1.63f,.21f,fir);
        window(dormer+east*2.85f+up*.73f,.69f,.97f,1,false);
        for(int j=0;j<11;j++){
            vec pane=home(-.59f-j*1.4f,s*4.57f,1.14f);
            box(pane,1.17f,.071f,1.83f,fir);
            box(pane+north*(s*.05f)+up*.096f,1.06f,.058f,1.64f,
                afterDark&&j%3?rgb{-195,125,72}:rgb{45,66,75}*(.58f+.63f*worldHash(j,s)));
            beam(pane+north*(s*.13f),pane+north*(s*.13f)+up*1.77f,.044f,fir);
            box(pane+north*(s*.13f)-up*.06f,1.4f,.18f,.071f,trim*.82f);
            if(j%3==1){
                vec pot=pane+north*(s*.84f)-up*.33f;
                post(pot.x,pot.y,pot.z,pot.z+.52f,.24f,.375f,rgb{124,68,43});
                for(int n=0;n<74;n++){
                    vec v=pot+vec{.84f*worldHash(j,n)-.42f,.64f*worldHash(n,66)-.32f,.63f+worldHash(n,j+19)};
                    vec root=pot+up*.49f,middle=lerp(root,v,.74f)+up*.13f;
                    vec across=north*.046f;
                    rgb leaf=lerp(rgb{16,43,28},rgb{104,131,57},worldHash(n,8));
                    solid(root,middle+across,v,middle-across,leaf);
                }
            }
        }
    }
    box(home(-10,-1.63f,5.44f),.56f,.57f,1.68f,ink);
    box(home(-10,-1.63f,7.12f),.71f,.71f,.13f,trim);
    window(home(0,1.02f,4.34f),1.33f,1.37f,2,true);
    // Hip roof over the picture windows and paired French doors.
    vec l=home(1.06f,-4.96f,3.37f),r=home(1.06f,4.96f,3.37f);
    solid(l,r,home(-.09f,4.98f,3.86f),home(-.09f,-4.98f,3.86f),rgb{56,52,49});
    for(int j=0;j<7;j++)beam(l-east*(j*.153f)+up*(j*.066f),r-east*(j*.153f)+up*(j*.066f),.025f,ink);
    beam(l,r,.147f,fir);beam(l+up*.11f,r+up*.11f,.028f,trim*.72f);
    for(int s:{-1,1}){
        window(home(.01f,s*2.36f,1.24f),2.67f,1.82f,3,s==-1);
        vec hook=home(.765f,s*4.16f,3.36f);
        for(int i:{1,-1})beam(hook,hook+vec{0,i*.19f,-.54f},.013f,ink);
        post(hook.x,hook.y,2.47f,2.71f,.18f,.295f,wood);
        blossoms(hook-up*.64f,68,.52f);
        for(int j=0;j<2;j++)chair(home(1.79f,s*(1.86f+j*.82f),.78f));
        vec planter=home(3.54f,s*4.78f,1.23f);
        box(planter,.48f,1.93f,.29f,wood*.83f);
        box(planter+up*.23f,.52f,2.01f,.074f,trim*.71f);
        blossoms(planter+up*.29f,147,1.73f);
        for(int i=0;i<4;i++){
            vec pot=home(-1.24f-i*1.58f,s*5.64f,.78f);
            box(pot,.97f,.44f,.36f,wood);
            blossoms(pot+up*.35f,56,.29f);
        }
        vec lamp=home(.15f,s*.92f,2.76f);
        beam(lamp,lamp+up*.21f,.071f,afterDark?gold:trim);
        for(int j=0;j<3;j++){
            vec post=home(.52f-j*3.45f,s*4.78f,.78f);
            beam(post,post+up*2.56f,.065f,fir*.82f);
            beam(post+up*2.04f,post+up*2.53f-east*.45f,.068f,fir*.88f);
        }
        vec cleat=home(3.86f,s*3.62f,.73f);
        beam(cleat,home(3.87f,6.98f*s,1.05f),.018f,trim);
        beam(cleat,cleat+up*.14f,.054f,ink);
        for(float off:{1.18f,3.08f}){
            vec bottom=home(3.86f,s*off,.31f);
            beam(bottom,bottom+up*.45f,.086f,canvas);
            beam(bottom+up*.45f,bottom+up*.92f,.012f,trim);
        }
    }
    box(home(.05f,0,.78f),.128f,1.82f,2.45f,fir*.73f);
    window(home(.121f,0,1.05f),1.56f,2,2,true);
    for(int s:{1,-1})beam(home(.27f,s*.095f,1.68f),home(.27f,s*.095f,1.94f),.024f,wood*1.6f);
    for(int i=0;i<32;i++){
        auto ring=[](float t){return home(.28f,4.045f+.298f*cosf(t),1.68f+.298f*sinf(t));};
        beam(ring(i*.19635f),ring((i+1)*.19635f),.082f,i%8<2?white:rgb{231,77,27});
    }
    // A sloop on the north side and a runabout to the south.
    craft(home(-4.66f,8.46f,.022f),east,10.25f,true,.63f,white,1.36f,.314f);
    craft(home(-6.69f,-8.34f,.023f),east,7.62f,false,.51f,rgb{36,59,91},0,.25f);
}
}
