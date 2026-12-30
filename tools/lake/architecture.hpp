// A footprint's BP99_APEX is the highest point on its roof, not the eave.
// Separate stacked towers and covered slips whose outlines include a podium.
constexpr vec up={0,0,1},east={1,0,0},north={0,1,0};
constexpr rgb trim={228,227,218},ink={23,33,41},gold={785,527,281};
bool customFootprint(float x,float y){
    return (abs(x+752)<7 && abs(y-217)<6) || // End float on the 2460 dock
           (abs(x+666)<24 && abs(y+1018)<19) || // AGC
           (abs(x+948)<29 && abs(y+2488)<29) || // Insignia
           (abs(x+107)<11 && abs(y+3198)<11) || // Two Union Square
           (abs(x+4)<12 && abs(y+3848)<21) || // Columbia Center
           (abs(x+679)<24 && abs(y+548)<22) || // Lake Union Building
           (abs(x+691)<29 && abs(y+709)<24) ||
           (abs(x+690)<22 && abs(y+816)<18) ||
           (abs(x+741)<17 && abs(y-6)<13) ||
           (abs(x+761)<16 && abs(y-97)<13) ||
           (abs(x+690)<12 && abs(y+199)<14) ||
           (abs(x+303)<43 && y>600 && y<718) ||
           (abs(x+202)<30 && y>741 && y<782);
}
float fract(float x){return x-floorf(x);}
float sq(float x){return x*x;}
struct Facade{
    vec wall;
    float floor,span,seed;
    enum Type{house,block,glass,banded,condo,concrete,bronze} type;
    void face(vec a,vec b,float h){
        float len=simd_length(b-a);
        if(len<.05f||h<a.z)return;
        vec dir=(b-a)/len,n={dir.y,-dir.x,0};
        if(simd_dot(n,a-vec{ox,oy,0})>0)n=-n;
        vec top=up*(h-a.z);
        float sun=max(0.f,-.95f*n.x-.30f*n.y);
        float lum=.69f+.43f*sun+.093f*fabs(n.x);
        float cols=max(1.f,roundf(len/span));
        bool curtain=type==glass||type==bronze;
        bool stripes=type==banded||type==concrete;
        float phase=seed*1062.f;
        quad(a,b,b+top,a+top,[=](vec p){
            float x=simd_dot(p-a,dir),s=x/len*cols,t=(h-p.z)/floor;
            float u=fract(s),v=fract(t);
            int i=int(s),j=int(t);
            float k=worldHash(i+int(phase),j);
            float bay=worldHash(int(phase)+i/3,j/2);
            float pane=worldHash(i/2+int(phase*8),j);
            float rim=min(x,len-x);
            float mullion=abs(fract((stripes?3:2)*s)-.5f);
            float topEdge=curtain?.075f:(stripes?.23f:.18f);
            float end=curtain?.906f:(stripes?.755f:.77f);
            bool window=v>topEdge&&v<end&&rim>.21f&&len>1.22f;
            if(!stripes&&!curtain)window=window&&u>.135f&&u<.86f;
            if(type==concrete&&abs(fract(s*3.f/cols)-.5f)>.477f)window=false;
            vec color=wall*(1.f+.065f*(bay-.5f));
            if(window){
                if(afterDark){
                    float on=.51f*k+.29f*pane+.20f*worldHash(int(phase),j);
                    bool lit=on>(curtain?.584f:.63f);
                    if(lit && p.z>a.z+.78f){
                        float temperature=curtain?smooth(.33f,.92f,bay):.18f*bay;
                        float output=.43f+.86f*worldHash(int(phase)+i/2,j/2+45);
                        // A negative red channel marks a lit room for haze().
                        return lerp(rgb{-415,241,96},rgb{-348,416,476},temperature)
                               *output*(mullion>.447f?.33f:1.f);
                    }
                }
                // Reflected sky at the top, neighbouring buildings and shade at street level.
                float skyline=noise(.52f*x+phase,.053f*p.z+seed);
                float sky=smooth(.15f,.98f,(p.z-a.z)/(h-a.z)+.36f*skyline-.22f);
                float lumGlass=.08f+.38f*sky+.12f*skyline+.108f*k+.18f*bay+.074f*n.x;
                color=lerp(rgb{9,18,26},rgb{142,184,207},lumGlass);
                if(curtain){
                    color*=.7f+.29f*abs(n.y)+.138f*sinf(phase+t*.16f+s*.29f);
                    if(type==bronze)color=color*rgb{.67f,.52f,.47f}+rgb{6,4,8};
                    if(skyline>.64f&&sun>.28f)color+=vec{41,35,26}*skyline;
                }else{
                    color*=.74f;
                    if(k>.823f)color=lerp(color,trim,.14f+.48f*bay);
                }
                if(mullion>.464f)color=lerp(color,wall,.44f);
                if(v<topEdge+.088f)color*=.59f;
            }else if(curtain){
                color*=v>.97f?.57f:1.f;
            }else if(v<.085f)color*=.60f;
            else if(v>.942f)color=color*1.13f+14;
            if(type==condo&&v>.73f){
                if(v>.887f)color=trim;
                else color*=.56f;
            }
            if(p.z<h-.52f&&p.z>h-.81f)color*=.68f;
            if(p.z<a.z+.44f)color*=.52f;
            return color*(lum*light(p));
        });
    }
};
void box(vec o,float w,float d,float h,rgb c,vec axis=east){
    vec r=axis*(w*.5f),s=vec{-axis.y,axis.x,0}*(d*.5f),t=up*h;
    vec q[]={o-r-s,o+r-s,o+r+s,o-r+s};
    for(int i=0;i<4;i++){
        vec a=q[i],b=q[(i+1)%4],v=simd_normalize(b-a);
        solid(a,b,b+t,a+t,c*(.69f+.40f*max(0.f,-.95f*v.y+.3f*v.x)));
    }
    solid(q[0]+t,q[1]+t,q[2]+t,q[3]+t,c);
}
void tower(vec center,float w,float d,float summit,Facade style,float angle=0){
    vec a={cosf(angle),sinf(angle),0},b={-a.y,a.x,0};
    vec r=a*(.5f*w),s=b*(.5f*d);
    vec q[]={center-r-s,center+r-s,center+r+s,center-r+s};
    for(int i=0;i<4;i++)style.face(q[i],q[(i+1)%4],summit);
    box(vec{center.x,center.y,summit},w+.25f,d+.25f,.34f,style.wall,a);
}
#include "queenanne.hpp"
void architecture(){
    // Read contiguous rings in survey order. Anchor colour and noise to the
    // building itself so turning the lights on doesn't move the roof detail.
    vector<vec> ring;
    float base=0,h=0,id=0,previous=-1;
    auto draw=[&](){
        if(ring.size()<3)return;
        vec center={},lo=ring[0],hi=lo;
        float longest=0;
        vec along=east;
        for(size_t i=0;i<ring.size();++i){
            vec p=ring[i],v=ring[(i+1)%ring.size()]-p;
            center+=p;lo=simd_min(lo,p);hi=simd_max(hi,p);
            if(simd_length(v)>longest){longest=simd_length(v);along=simd_normalize(v);}
        }
        center/=float(ring.size());
        float x=center.x,y=center.y;
        if(customFootprint(x,y)||id<0)return;
        vec delta=hi-lo;
        float size=max(delta.x,delta.y),depth=min(delta.x,delta.y);
        float height=h-base;
        bool hill=x< -713&&x> -2130&&y> -1340&&y<660&&base>2.5f;
        bool floating=x< -715&&x> -880&&y>120&&y<284&&base<1;
        if(floating)box(vec{x,y,.03f},delta.x+.87f,delta.y+1,.68f,ink);
        bool isTower=height>28,small=size<24&&height<14;
        bool shed=base<1.4f&&height<10&&size>21;
        float pitch=small&&depth>3&&id>.18f?min(3.2f,min(height*.32f,depth*.214f)):0;
        float parapet=isTower?min(height*.074f,5.2f)*(.45f+.55f*id):0;
        float eave=h-pitch-parapet;
        rgb paint[]={{210,192,161},vec{202,197,190},vec{234,235,225},vec{156,142,121},vec{142,68,44},
            {228,206,173},vec{225,218,207},vec{157,173,182},vec{80,94,103},vec{168,127,90},vec{237,230,202},vec{209,215,218}};
        rgb body=paint[int(id*1139)%12];
        if(hill||floating)body=anne::paint(body,id,small,floating);
        Facade::Type type=small?Facade::house:Facade::block;
        if(height>11&&height<38&&size>14&&id<.55f)type=Facade::condo;
        if(isTower){
            type=id<.24f?Facade::banded:(id<.41f?Facade::condo:Facade::glass);
            if(type==Facade::glass)body=lerp(vec{43,68,81},vec{171,188,192},fract(id*467));
            if(height<48&&x< -720&&y> -1450){
                type=Facade::condo;
                body=lerp(body,trim,.40f);
            }
            if(type==Facade::banded)body=lerp(body,trim,.38f);
        }
        if(shed){type=Facade::banded;body=lerp(body,trim,.54f);}
        if(abs(x+437)<13 && abs(y+1283)<18){body=vec{215,207,186};type=Facade::block;} // Armory, now MOHAI
        if(x>212&&x<260&&y<-860&&y>-930){body=vec{159,86,54};type=Facade::block;}
        if(abs(x+680)<25&&abs(y+604)<30){body=vec{156,141,119};type=Facade::banded;}
        Facade f={body,isTower?3.43f:3.07f,isTower?2.35f:3.18f,id,type};
        if(hill&&!small){
            f.span=2.16f+1.86f*fract(id*328);
            f.floor=2.91f+.41f*fract(id*54);
            if(id>.79f)f.type=Facade::banded;
        }
        rgb roof=lerp(vec{48,55,63},vec{126,111,99},fract(id*58));
        if(shed)roof=trim*.78f;
        vec axis={-along.y,along.x,0};
        if((hill||floating)&&small&&depth>4&&height>3.1f&&id>.065f){
            anne::cottage(ring,along,base,h,id,body,roof,floating);
            return;
        }
        auto ridge=[&](vec p){
            return vec{p.x,p.y,eave+pitch*max(0.f,1-2*abs(simd_dot(p-center,axis))/max(2.f,depth))};
        };
        for(size_t i=0;i<ring.size();++i){
            vec a=ring[i],b=ring[(i+1)%ring.size()];
            f.face(a,b,eave);
            if(hill&&!small&&simd_length(a-b)>5.4f)
                anne::front(a,b,base,eave,f);
            vec u={a.x,a.y,eave},v={b.x,b.y,eave};
            if(pitch>0){
                vec peak=ridge((a+b)*.5f);
                solid(u,v,peak,peak,body*.76f);
                vec spine=vec{x,y,h}+along*(simd_dot((a+b)*.5f-center,along)*.66f);
                float sun=simd_dot((a+b)*.5f-center,vec{-.95f,-.30f,0});
                rgb c=roof*(sun>0?1.24f:.68f);
                solid(u,peak,spine,vec{x,y,h},c);
                solid(peak,v,vec{x,y,h},spine,c);
                beam(u,v,.14f,trim*.81f);
            }else{
                tri(vec{x,y,eave},u,v,[&](vec){return roof;});
                if(base<10||height>18)beam(u,v,isTower?.38f:.16f,trim*.84f);
            }
            if(!hill&&type==Facade::condo&&simd_length(b-a)>8){
                for(float z=eave-3.f;z>base+2.f;z-=f.floor){
                    vec side=simd_normalize(b-a);
                    vec out=vec{-side.y,side.x,0};
                    if(simd_dot(out,a-vec{ox,oy,0})>0)out=-out;
                    vec s=vec{a.x,a.y,z}+out*.86f;
                    for(float off=.24f;off<simd_length(b-a)-3.5f;off+=6.4f){
                        vec q=s+off*side,t=q+3.3f*side;
                        solid(q,t,t+up*.83f,q+up*.83f,rgb{71,81,83});
                        beam(q,t,.179f,trim);
                        beam(q+up*.88f,t+up*.88f,.063f,trim);
                    }
                }
            }
        }
        if(parapet>0){
            box(vec{x,y,eave},size*.41f,depth*.44f,parapet,body,along);
            if(id>.54f)beam(vec{x,y,h},vec{x,y,h+2.8f},.15f,ink);
            if(afterDark&&height>82)beam(vec{x,y,h},vec{x,y,h+.7f},.48f,vec{1510,63,45});
        }else if(small&&pitch>0&&id<.54f)box(vec{x,y,eave+.29f},.66f,.64f,pitch+.72f,roof);
        else if(!small&&size>21&&height>8)box(vec{x,y,eave},longest*.27f,depth*.38f,1.1f,roof,along);
    };
    each<8>("geo/walls.bin",[&](auto f){
        if(f[7]!=previous){
            draw();ring.clear();previous=f[7];base=f[4];h=f[5];id=f[6];
        }
        ring.push_back(vec{f[0],f[1],max(-.25f,base-5.7f)});
    });
    draw();
}
