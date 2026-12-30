// Shore plan traced against the public USDA NAIP mosaic. Slips are placed
// along the measured piers. Individual craft and occupancy are representative.
#include "westlake.hpp"
#include "sleepless.hpp"
void boat(vec p,vec dir,float len,bool sail,bool large=false){
    vec side={dir.y,-dir.x,0},rise=up*len;
    float style=rnd();
    vec hull=style<.10f?vec{24,50,74}:style<.16f?vec{119,39,33}:trim*randf(.80f,1.21f);
    if(p.x< -530&&p.x> -1120&&p.y<600){
        float mast=sail?randf(1.12f,1.52f):0;
        float cloth=sail?rnd():worldHash(int(p.x),int(p.y));
        if(style>.16f&&style<.31f)hull=vec{43,79,91};
        west::craft(p,dir,len,sail,style,hull,mast,cloth);
        return;
    }
    vec shade=style<.3f?vec{31,56,66}:vec{34,47,64};
    vec a=p-dir*len*.49f,b=p+dir*len*.52f;
    vec half=side*min(len*.164f,5.3f);
    float height=sail?.086f:(large?.080f:.118f);
    for(int j:{-1,1}){
        vec A=a+half*j*.81f,B=p+half*j,C=b+half*j*.16f;
        vec r=A+rise*height,s=B+rise*height,t=C+rise*(height+.045f);
        solid(A,B,s,r,j==1?hull:hull*.78f);
        solid(B,C,t,s,hull*.89f);
        beam(r,s,len*.008f,trim);beam(s,t,len*.008f,trim);
        if(j==1)solid(a-half*.81f,A,r,r-half*1.62f,hull*.84f);
        beam(A+up*.27f,B+up*.27f,.105f,ink);
    }
    vec cab=p-dir*len*.09f+rise*height;
    // Cap the bow and taper the glazing above each cabin.
    vec stem=b+rise*(height+.045f);
    solid(b-half*.16f,b+half*.16f,stem+half*.16f,stem-half*.16f,hull*.79f);
    beam(a+rise*.05f-half*.78f,a+rise*.05f+half*.78f,.09f,shade);
    for(float s:{1.f,-1.f}){
        vec reach=p+half*s+rise*height;
        beam(reach,stem,len*.009f,ink);
        beam(reach,reach+up*.49f,.039f,ink);
        beam(reach+up*.49f,stem+up*.42f,.031f,trim);
    }
    if(sail){
        vec peak=p+rise*randf(1.04f,1.54f),foot=p+rise*.29f;
        box(cab,len*.46f,len*.21f,len*.055f,trim,dir);
        beam(p,peak,.077f,rnd()>.52f?trim:ink);
        beam(foot,foot-dir*len*.39f,.147f,shade);
        beam(peak,a+rise*height,.022f,ink);
        beam(peak,b+rise*height,.022f,ink);
        for(float z:{.53f,.9f})beam(p+rise*z-side*len*.068f,p+rise*z+side*len*.068f,.05f,trim);
        if(style<.65f)box(cab-dir*(len*.18f),len*.21f,len*.21f,len*.13f,shade,dir);
    }else{
        int levels=large?2:1;
        for(int j=0;j<levels;j++){
            vec base=cab+rise*(.072f*j);
            float w=len*(.51f-.15f*j),d=min(len*.237f,8.f);
            box(base,w,d,len*.042f,trim,dir);
            box(base+rise*.028f,w+.03f,d+.06f,len*.057f,shade,dir);
            box(base+rise*.082f,w+.24f,d+.26f,len*.017f,trim,dir);
            for(float sign:{1.f,-1.f})for(int k=0;k<4;k++){
                vec foot=base+side*(d*.51f*sign)+dir*(w*(k/3.f-.5f));
                beam(foot,foot+rise*.086f,.055f,trim);
            }
        }
        if(style<.45f){
            box(cab+rise*.098f,len*.266f,len*.19f,len*.074f,shade,dir);
            box(cab+rise*.172f,len*.278f,len*.22f,.135f,trim,dir);
        }
        if(large||style>.64f)beam(cab+rise*.088f,cab+rise*(large?.32f:.242f),.084f,ink);
    }
    // Waterline trim, cleats, stays and white fenders in the long view up the Cut.
    if(p.y>510&&p.x< -930){
        for(float s:{-1.f,1.f}){
            vec A=a+half*s*.81f,B=p+half*s,C=b+half*s*.16f;
            vec r=A+rise*height,l=B+rise*height,t=C+rise*(height+.045f);
            beam(A+up*.14f,B+up*.14f,.091f,ink*.62f);
            beam(B+up*.14f,C+up*.14f,.091f,ink*.62f);
            beam(B+up*.29f,C+up*.29f,.055f,hull*1.43f);
            beam(l,t,.056f,trim);
            beam(l-up*.13f,t-up*.13f,.061f,hull*.63f);
            beam(r-up*.13f,l-up*.13f,.061f,hull*.68f);
            for(float u:{.1f,.38f,.67f}){
                vec h=lerp(l,t,u)+side*s*.093f;
                beam(h,h+up*.48f,.027f,trim);
                beam(h+up*.38f,h-up*.24f,.018f,ink);
                beam(h-up*.25f,h-up*.66f,.094f,u==.38f?ink:trim);
                vec port=lerp(l,t,u)-up*.38f+side*s*.047f;
                beam(port-dir*.2f,port+dir*.2f,.094f,ink);
            }
            if(sail){
                vec boom=p+rise*.214f,tip=boom-dir*len*.36f;
                beam(boom,tip,.134f,shade);
                beam(tip,p+rise*.88f,.019f,trim);
                beam(l,p+rise*.91f,.015f,rgb{89,99,103});
                beam(p+rise*.91f,p+rise*.88f+dir*.67f,.066f,rgb{152,52,34});
            }
        }
        vec seat=cab+rise*(sail?.05f:.095f);
        for(float sign:{-1.f,1.f}){
            vec q=seat+dir*len*sign*.18f;
            beam(q,q+up*.68f,.044f,trim);
            beam(q,q+up*.68f-dir*sign*.38f,.036f,ink);
        }
        beam(seat+up*.68f-dir*len*.21f,seat+up*.68f+dir*len*.21f,.063f,style<.43f?trim:ink);
        if(!sail)beam(seat,seat+up*1.89f,.05f,trim);
        if(afterDark&&style<.27f)beam(seat,seat+up*.23f,.132f,gold);
    }
    if(afterDark&&style>.45f)beam(cab+rise*.066f,cab+rise*.085f,.28f,gold);
}
void pier(vec start,vec end,float width=1.6f){
    vec dir=simd_normalize(end-start);
    float len=simd_length(end-start);
    box(.5f*(start+end),len,width,.59f,vec{104,95,81},dir);
    beam(start+up*.61f,end+up*.61f,.084f,trim);
    for(float t=0;t<len;t+=9.8f){
        vec p=start+t*dir;
        beam(p,p+up*2.09f,.165f,ink);
        if(afterDark && fract(t*.13f)<.31f)beam(p+up*2.16f,p+up*2.52f,.19f,gold);
    }
}
void berths(vec a,vec b,int side,float sailing=.39f,float maxLength=16){
    pier(a,b);
    vec along=simd_normalize(b-a),perp=vec{along.y,-along.x,0}*side;
    int n=int(simd_length(a-b)/(maxLength*.359f));
    for(int i=0;i<n;i++){
        vec p=lerp(a,b,(i+.5f)/n);
        if(p.x< -530&&p.x> -1120&&p.y<600&&i%2==0){
            vec start=lerp(a,b,i/float(n)),end=start+perp*maxLength*.72f;
            box(.5f*(start+end),maxLength*.72f,.89f,.56f,west::wood,perp);
            beam(end,end+up*2.18f,.152f,ink);
            beam(end+up*2.18f,end+up*2.47f,.169f,trim);
            if(afterDark)beam(end+up*.81f,end+up*1.13f,.114f,gold);
        }
        if(rnd()<.11f)continue;
        float l=randf(.57f,1.f)*maxLength;
        boat(p+perp*(l*.51f+1),perp*(rnd()>.34f?1:-1),l,rnd()<sailing);
    }
}
void cover(vec a,vec b,float width,float h){
    vec dir=simd_normalize(b-a),side={-dir.y,dir.x,0};
    float len=simd_length(b-a);
    pier(a,b);
    vec eave=up*h;
    for(int s:{-1,1}){
        vec e=side*(width*s*.5f);
        vec x=a+e+eave,y=b+e+eave;
        solid(x,y,b+eave+up*1.6f,a+eave+up*1.6f,s==1?trim:trim*.83f);
        beam(x,y,.24f,rgb{194,193,181});
        solid(x-up*.63f,y-up*.63f,y,x,trim*.63f);
        solid(a+eave,b+eave,b+up*.89f,a+up*.89f,ink);
        int count=max(1,int(len/6.52f));
        for(int i=0;i<=count;i++){
            vec foot=lerp(a,b,i/float(count))+e;
            beam(foot,foot+eave,.168f,trim*.66f);
            if(i<count&&rnd()<.85f){
                float l=min(.45f*width,15.f);
                boat(foot+dir*3.22f-e*.43f,side*s,l,false);
            }
        }
    }
}
void floats(vec a,vec b){
    vec dir=simd_normalize(b-a),side={-dir.y,dir.x,0};
    float len=simd_length(b-a);
    pier(a,b);
    for(int s:{-1,1})for(float t=6;t<len;t+=11.9f){
        vec o=a+dir*t+side*(s*7);
        box(o,11.45f,11.5f,.72f,ink,dir);
        float top=rnd()>.54f?6.66f:4.0f;
        vec body[]={vec{176,114,76},vec{245,233,207},vec{128,146,153},vec{116,62,48},vec{79,109,128},vec{210,210,183}};
        tower(o+up*.76f,9,9,top,Facade{body[int(rnd()*6)],2.75f,3.53f,rnd(),Facade::block},atan2f(dir.y,dir.x));
        vec roof=lerp(ink,vec{147,131,105},rnd());
        if(rnd()>.27f)for(int j:{1,-1}){
            vec e=o+up*top;
            solid(e+side*(j*5)-dir*5,e+side*(j*5)+dir*5,e+dir*5+up*1.58f,e-dir*5+up*1.58f,roof);
        }
        beam(o+dir*2+up*top,o+dir*2+up*(top+2),.20f,ink);
        if(t>len-14)boat(o+dir*7.4f,side,7.8f,false);
    }
}
void marinas(bool kenmore=false){
    // North-up reference grid with the Fairview origin at (1500,1100).
    auto pt=[](float x,float y){return vec{x*52/35.f-1500,1100-y*52/35.f,.04f};};
    auto row=[&](int x,int y,int u,int v,int s,float sail=.36f,float l=16){
        berths(pt(x,y),pt(u,v),s,sail,l);
    };
    // Westlake, running north from Kenmore and AGC. Leave the launch lanes clear.
    west::frontage();
    // The terminal inset has its own animated landing float and ramp.
    for(int y:{1525,1479,1442,1380})if(!kenmore||y<1479)row(565,y,608,y,1,.26f);
    row(524,1377,606,1377,-1,.18f,19);
    row(525,1262,602,1262,1,.12f);
    row(601,1262,601,1323,1,.14f,17);
    row(529,1180,598,1180,1,.58f);
    row(602,1180,602,1248,1,.21f);
    cover(pt(564,1264),pt(564,1325),37,6.75f);
    cover(pt(531,1264),pt(531,1325),16,6.23f);
    cover(pt(564,1201),pt(564,1245),36,6.2f);
    cover(pt(522,1189),pt(545,1184),14,6.4f);
    row(554,1161,607,1161,1,.66f);
    row(588,1140,588,1081,1,.72f);
    row(562,1056,609,1056,1,.64f);
    row(541,1028,609,1028,-1,.81f);
    row(599,1009,599,963,1,.28f,20);
    row(565,963,565,1008,1,.12f);
    row(544,944,606,944,-1,.78f);
    row(558,893,609,893,1,.54f);
    row(551,852,605,852,-1,.67f);
    row(541,834,604,834,1,.76f);
    row(593,803,567,739,1,.27f,20);
    pier(pt(527,804),pt(593,803));
    cover(pt(544,788),pt(523,733),30,7.3f);
    row(503,721,563,721,1,.32f,18);
    row(464,688,537,688,-1,.38f);
    cover(pt(466,678),pt(527,678),13,6.15f);
    row(461,665,519,665,1,.53f);
    // The short Westlake houseboat docks sit between two working marinas.
    west::docks();
    west::floatingHome();
    auto beforeSlips=rng;
    rng.seed(2460);
    row(460,653,515,653,-1,.78f,13);
    row(424,613,487,613,1,.72f,14);
    row(430,548,485,548,-1,.67f,12);
    // Additional finger piers and double-loaded pontoons on the long
    // commercial frontage. Keep the runs to open water between rows.
    for(int y:{1180,1056,893,834})row(555,y,607,y,-1,.72f,15);
    row(544,944,606,944,1,.64f,15);
    row(556,1106,588,1106,-1,.79f);
    row(509,711,564,711,-1,.78f);
    row(537,922,606,922,1,.68f);
    row(527,768,567,768,-1,.77f);
    for(auto anchor:{vec{-650,-177,.02f},vec{-675,-119,.02f},vec{-763,71,.02f},vec{-838,305,.02f}}){
        vec dir=simd_normalize(vec{.36f,-1,0});
        pier(anchor-dir*17,anchor+dir*16);
        boat(anchor+east*4.86f+dir*6.6f,dir,17.9f,false);
        boat(anchor+east*3.88f-dir*9.6f,-dir,10.75f,true);
    }
    rng=beforeSlips;
    row(411,536,478,536,1,.62f);
    row(399,492,462,492,1,.23f,19);
    for(int i=0;i<4;i++)row(340+9*i,396+16*i,397+13*i,368+15*i,1,.28f,18);
    cover(pt(356,360),pt(319,332),24,7.3f);
    cover(pt(336,384),pt(296,351),19,6.6f);
    floats(pt(186,249),pt(270,287));
    // North end at Seattle Pacific and Northlake. Keep the channel and Kite Hill open.
    for(int x:{228,253,276,300,324,346,374,419,440,467})row(x,68,x,143+(x%18),1,.58f);
    cover(pt(450,87),pt(450,159),18,7.1f);
    for(int i=0;i<3;i++)row(547+i*27,166+i*20,501+i*20,211+i*23,1,.18f,19);
    boat(pt(525,194),vec{.70f,.714f,0},54,false,true);
    boat(pt(540,276),vec{.8f,-.60f,0},43,false,true);
    boat(pt(661,271),vec{.7f,.714f,0},26,false,true);
    row(916,139,950,200,1,.24f,19);
    row(964,118,986,167,-1,.64f,17);
    // Fairview and the dry docks. Stop at the perimeter of the real-time moorage.
    floats(pt(1163,266),pt(1128,324));
    floats(pt(1120,351),pt(1086,427));
    for(int j=0;j<3;j++){
        vec a=pt(1172-j*11,1064+j*71),b=pt(1032-j*11,958+j*68);
        pier(a,b,5);boat(lerp(a,b,.55f),simd_normalize(b-a),j==1?68:53,false,true);
        for(float t:{.32f,.65f}){
            vec root=lerp(a,b,t);
            beam(root,root+up*21,1.16f,ink);
            beam(root+up*21,root+up*27+east*19,.82f,ink);
        }
    }
    for(int j=0;j<4;j++)row(1065-j*16,1340+j*20,1024-j*12,1301+j*21,-1,.77f);
    row(890,1484,887,1554,-1,.85f,14);
    row(943,1467,912,1398,1,.58f);
    // Lake Union Park and the historic ships at the Armory.
    for(int x:{731,761,789,809})row(x,1625,x,1554,1,.74f,12);
    boat(pt(707,1561),east,41,false,true);
    boat(pt(685,1565),north,29,false,true);
    post(-448,-1218,5,13,1.6f,1.34f,ink);
    box(vec{-431,-1206,2},26,5,1.65f,vec{163,39,30});
    for(int s:{-1,1})post(-431+9*s,-1206,3,13,.49f,.59f,ink);
}

// The short timber fenders guide vessels into the Fremont drawspan.
// A line of floating homes and covered moorings hugs the Queen Anne side.
void canalMoorings(){
    auto saved=rng;rng.seed(1932);
    for(int side:{1,-1}){
        vec p={-1444.f,932.f+side*28,.06f},q=p+vec{64.f,-44.f+side*11,0};
        for(int j=0;j<40;j++){
            vec r=lerp(p,q,j/40.f);
            beam(r,r+up*randf(1.72f,2.1f),.31f,rgb{56,44,39});
        }
        for(float z:{.6f,1.28f})beam(p+up*z,q+up*z,.28f,rgb{96,77,57});
        if(afterDark)beam(q+up*1.7f,q+up*2.1f,.19f,side>0?rgb{-101,799,296}:rgb{1200,88,35});
    }
    vec start={-1255,724,.05f},dir=simd_normalize(vec{1,-.585f,0});
    vec out={-dir.y,dir.x,0};
    pier(start,start+dir*101.f,2.1f);
    for(int i=0;i<7;i++){
        vec p=start+dir*(8.f+i*14)+out*5;
        float h=randf(3.9f,7.13f);
        vec wood=i==0?rgb{90,59,42}:lerp(rgb{58,70,81},trim,rnd());
        box(p,13,9.79f,.78f,ink,dir);
        tower(p+up*.79f,10.8f,7.86f,h,Facade{wood,2.7f,2.24f,rnd(),Facade::house},atan2f(dir.y,dir.x));
        vec apex=p+up*h;
        for(int side:{-1,1}){
            vec r=apex+out*side*4.43f;
            solid(r-dir*6,r+dir*6,apex+dir*6+up*1.5f,apex-dir*6+up*1.5f,side<0?ink:rgb{61,84,83});
            beam(r-dir*6,r+dir*6,.104f,trim);
        }
        if(i%3==0)box(apex+up*.5f,3,2.8f,2.15f,wood,dir);
        for(int j=-2;j<=2;j++){
            vec base=p+out*4.71f+dir*j*2.71f;
            beam(base,base+up*1.81f,.082f,trim);
        }
        beam(p+out*4.71f+up*1.81f-dir*5.5f,p+out*4.71f+up*1.81f+dir*5.5f,.076f,trim);
    }
    pier(vec{-1310,754,0},vec{-1280,796,0});
    for(int i=0;i<7;i++)boat(vec{-1288.f+i*3.2f,758.f+i*5.f,.06f},dir,randf(9,15),i==2||i==5);
    for(int i=0;i<3;i++){
        vec p={-1356.f-13*i,801.f+19*i,.08f};
        boat(p,simd_normalize(vec{.71f,-1,0}),18.f,i==2,true);
    }
    // Break up the north bank with timber edging, mooring posts and shrubs.
    each<4>("geo/edge.bin",[](auto f){
        if(f[0]<-1450||f[0]>-1210||f[1]<915||f[1]>996)return;
        vec a={f[0],f[1],.84f},b={f[2],f[3],.84f};
        beam(a,b,.31f,vec{67,53,41});
        for(float j=0;j<simd_length(b-a);j+=2.1f){
            vec p=lerp(a,b,j/simd_length(b-a));
            beam(p-up*.8f,p+up*randf(.33f,.91f),.2f,ink);
            float h=randf(2.6f,6.1f);
            crown({p.x,p.y+2.4f,.84f,h,randf(1.7f,3.5f),randf(.2f,.93f)});
            if(rnd()<.15f)crown({p.x,p.y+6,1.06f,randf(7,13),randf(3,5),rnd()});
        }
    });
    // Smaller trees along the distant banks behind the drawbridge.
    for(int i=0;i<145;i++){
        float x=randf(-2140,-1515),y=932-(x+1448)*.531f;
        float bank=rnd()<.5f?-1:1;
        crown({x,y+bank*randf(49,82),1.2f,randf(6,17),randf(3.8f,6.9f),rnd()});
    }
    rng=saved;
}
