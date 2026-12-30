// Render the measured scene in azimuth/elevation space with a radial depth buffer.
// All scene coordinates are local metres. The origin is the Fairview survey point.
#include <array>
#include <random>
constexpr int SS=2, NX=W*SS, NY=1140;
constexpr float focal=R*SS;
constexpr float ox=-17.3f,oy=14.7f;
using vec=simd_float3;
using uv=simd_float2;
struct Ray{float range=1.e5f;rgb colour;};
// A small, denser angular window can share the same depth and projection
// conventions as the full panorama without allocating a larger city buffer.
struct Raster {
 int x,y,w,h,scale;
 bool atmosphere=true;
 vector<Ray> pixels;
 Raster(int x,int y,int w,int h,int s):x(x*SS),y(y*SS),w(w*s),h(h*s),scale(s/SS),pixels(this->w*this->h){}
};
Raster panorama(0,0,W,NY/SS,SS);
auto& buf=panorama.pixels;
Raster *target=&panorama;
bool afterDark=false;
mt19937 rng(1616);
float rnd(){return (rng()>>8)/16777216.f;}
float randf(float a,float b){return a+(b-a)*rnd();}
template<int n,class F>void each(const char*path,F f){
 FILE*in=fopen(path,"rb");assert(in);
 array<float,n>a;
 while(fread(&a,sizeof(a),1,in)==1)f(a);
 fclose(in);
}
constexpr int SW=4000;
vector<float> cityShadow(SW*SW,-10);
int cityShadowIndex(vec p){
   // Use the west-southwest sun of the foreground model.
   int x=int((p.x+1.32f*p.z)*1.03f+2180),y=int((p.y+.412f*p.z)*1.03f+1990);
   return x>1&&x<SW-1&&y>1&&y<SW-1?x+SW*y:0;
}
void shadeAt(vec p,float r){
 int idx=cityShadowIndex(p);
 if(idx<SW*15||idx>SW*(SW-15))return;
 int a=int(r);
 for(int i=-a;i<=a;i++)for(int j=-a;j<=a;j++)
 if(i*i+j*j<=r*r){auto& h=cityShadow[idx+SW*i+j];h=max(h,p.z);}
}
float light(vec p){
 int idx=cityShadowIndex(p);
 if(!idx)return 1;
 float a=0;for(int offset:{-SW,-1,1,SW})a+=smooth(1,5,cityShadow[idx+offset]-p.z);
 return 1-.091f*a;
}
vec project(vec p){
 float x=p.x-ox,y=p.y-oy,r=sqrtf(x*x+y*y);
 float a=atan2f(-y,x); if(a<0)a+=2*M_PI;
 return {a*focal,atan2f(p.z,r)*focal,r};
}
rgb haze(rgb c,float d){
 if(afterDark){
    if(c.r<0)return rgb{-c.r,c.g,c.b}*expf(-d*.000146f);
    if(c.r>350)return c*expf(-d*.000146f);
    return lerp(c*rgb{.085f,.108f,.16f},rgb{49,55,72},1-expf(-d*.000147f));
 }
 float a=1-expf(-d*.000143f);
 return lerp(c,rgb{171,197,222},a);
}
// The city shadow grid is too coarse for pipework. For the park use an
// orthographic depth pass with the same sun direction at 6 cm resolution.
namespace park{
Raster* shadows=nullptr;
bool casting(){return target==shadows;}
vec solar(vec p){return {(p.x+346+1.32f*p.z)*16,(p.y-618+.412f*p.z)*16,-p.z};}
float visibility(vec p){
    if(!shadows||afterDark||p.x< -340||p.x> -215||p.y<620||p.y>760)return 1;
    vec s=solar(p);
    int x=int(s.x),y=int(s.y),w=shadows->w;
    if(x<2||x>=w-2||y<2||y>=shadows->h-2)return 1;
    float shade=0;
    for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++)
        shade+=smooth(.065f,.22f,s.z-shadows->pixels[x+dx+(y+dy)*w].range);
    return 1-.047f*shade;
}
}
template<class F> inline void tri(vec a,vec b,vec c,F fragment){
 auto projection=[](vec p){return park::casting()?park::solar(p):project(p);};
 vec A=projection(a),B=projection(b),C=projection(c);
 if(fabs(A.x-B.x)>NX*.5f)B.x+=B.x<A.x?NX:-NX;
 if(fabs(A.x-C.x)>NX*.5f)C.x+=C.x<A.x?NX:-NX;
 auto& dst=*target;
 if(target!=&panorama){
    for(vec* p:{&A,&B,&C}){
      p->x=(p->x-dst.x)*dst.scale;
      p->y=(p->y-dst.y)*dst.scale;
    }
 }
 int y0=max(0,(int)floorf(min({A.y,B.y,C.y}))),y1=min(dst.h,(int)ceilf(max({A.y,B.y,C.y})));
 if(y1<=y0)return;
 int x0=floorf(min({A.x,B.x,C.x})),x1=ceilf(max({A.x,B.x,C.x}));
 if(target!=&panorama){x0=max(0,x0);x1=min(dst.w,x1);}
 vec U=B-A,V=C-A;
 float det=U.x*V.y-U.y*V.x;
 if(fabs(det)<.0001f||x1-x0>NX/4)return;
 float k=1/det;
 for(int y=y0;y<y1;++y)for(int x=x0;x<x1;++x){
    float i=x+.5f-A.x,j=y+.5f-A.y;
    float u=(i*V.y-j*V.x)*k,v=(j*U.x-i*U.y)*k;
    if(u<0||v<0||u+v>1)continue;
    auto& px=dst.pixels[y*dst.w+((x+dst.w)%dst.w)];
    float d=A.z+u*U.z+v*V.z;
    if(px.range<d)continue;
    px.range=d;
    if(park::casting())continue;
    vec p=a+(b-a)*u+(c-a)*v;
    px.colour=dst.atmosphere?haze(fragment(p)*park::visibility(p),d):fragment(p);
 }
}
template<class F>inline void quad(vec a,vec b,vec c,vec d,F sh){
 tri(a,b,c,sh);tri(a,c,d,sh);
}
void solid(vec a,vec b,vec c,vec d,rgb col){quad(a,b,c,d,[=](vec){return col;});}
void beam(vec a,vec b,float rad,rgb c){
 vec cross=simd_cross(a-vec{ox,oy,0},b-a);
 if(simd_length(cross)<.0001f)return;
 vec v=simd_normalize(cross)*rad;
 solid(a-v,b-v,b+v,a+v,c);
}
void post(float x,float y,float z,float top,float r,float rt,rgb col,int n=14){
 for(int j=0;j<n;++j){
    float a=2*M_PI*j/n,b=2*M_PI*(j+1)/n;
    vec l={cosf(a),sinf(a),0},m={cosf(b),sinf(b),0};
    vec low={x,y,z},high={x,y,top};
    solid(low+l*r,low+m*r,high+m*rt,high+l*rt,col*(.58f+.46f*max(0.f,-.95f*l.x-.30f*l.y)));
 }
}
void crown(array<float,6> t){
    float x=t[0],y=t[1],z=t[2],h=t[3]*.82f,r=t[4]*.85f,c=t[5];
    // Let the houses show through on the eastern slope. Keep the taller
    // Douglas firs and vary the height of neighbouring broadleaf crowns.
    bool hill=x< -710&&x> -2110&&y> -1360&&y<680;
    if(hill&&c>=.095f){
        float gap=worldHash(int(x),int(y));
        h*=.53f+gap*.55f;
        r*=.63f+.38f*gap;
    }
    vec p=project(vec{x,y,z+h*.69f});
    if(p.y>NY+150)return;
    auto& dst=*target;
    p.x=(p.x-dst.x)*dst.scale;
    p.y=(p.y-dst.y)*dst.scale;
    float s=focal*dst.scale/p.z;
    bool conifer=c<.095f;
    vec dark=conifer?rgb{14,31,29}:rgb{20,39,31};
    vec lit=conifer?rgb{62,93,81}:lerp(rgb{69,121,85},rgb{170,161,80},rnd());
    if(c>.89)lit=rgb{145,142,67};
    if(hill){
        if(c>.83f&&c<.865f)lit=rgb{151,84,53};
        if(conifer){lit=rgb{45,83,65};dark=rgb{9,24,22};}
        else lit*=rgb{1.04f,1.03f,.93f};
    }
    float illumination=light(vec{x,y,z+.95f*h});
    int layers=conifer?8:7;
    float seed=rnd();
    for(int l=0;l<layers;l++){
        float a=6.28f*l/6.f+seed*9;
        float size=conifer?(.084f+l*.087f)*randf(.8f,1.26f):(l==0?.81f:randf(.38f,.71f));
        float cx=p.x+(conifer?randf(-.09,.09):(l==0?0:.52f*cosf(a)))*s*r;
        float cy=p.y+(conifer?.28f-.079f*l:(l==0?.027f:.18f*sinf(a)))*s*h;
        float rx=s*r*size,ry=conifer?s*h*.098f:rx*randf(.89,1.36);
        float rng0=p.z-(l==0?0:randf(-.7f,.7f)*r);
        float lift=illumination*(.86f+.14f*rnd());
        if(target!=&panorama&&(cx+1.3f*rx<0||cx-1.3f*rx>=dst.w))continue;
        for(int j=max(0,int(cy-1.2f*ry));j<min(dst.h,int(cy+1.2f*ry+1));++j){
            float dy=(j+.5f-cy)/ry;
            for(int i=int(cx-1.22f*rx);i<=cx+1.22f*rx;++i){
                float dx=(i+.5f-cx)/rx;
                float rr=1-dx*dx-dy*dy;
                if(rr<-.32f)continue;
                if(target!=&panorama&&(i<0||i>=dst.w))continue;
                auto &px=dst.pixels[(i+dst.w)%dst.w+dst.w*j];
                if(px.range<rng0-r*size)continue;
                float ix=float(i)/dst.scale+dst.x,iy=float(j)/dst.scale+dst.y;
                float n=.35f*noise(ix*.127f,iy*.112f)+.31f*noise(ix*.37f,iy*.37f)+.34f*worldHash(i,j+int(x+y));
                if(target!=&panorama){
                    float clump=noise(i*.092f,j*.101f);
                    n+=.22f*(clump-.5f)+.24f*(noise(i*.33f,j*.43f)-.5f);
                }
                if(rr+(n-.56f)*(conifer?2.3f:1.27f)<0)continue;
                float dep=sqrtf(max(0.f,rr));
                float d=rng0-dep*r*size;
                if(px.range<d)continue;
                float sun=clamp(.35f+.47f*dy-.29f*dx+.082f*dep+(n-.5f)*1.64f,0.f,1.f);
                px={d,haze(lerp(dark,lit,sun)*lift*(.78f+.34f*noise(ix*.061f,iy*.061f)),d)};
            }
        }
    }
}
void forest(){each<6>("geo/trees.bin",crown);}
bool customFootprint(float x,float y);
namespace park {rgb lawn(vec p);}
void city(){
 auto castTree=[](auto t){shadeAt(vec{t[0],t[1],t[2]+t[3]*.67f},t[4]*.68f);};
 each<6>("geo/trees.bin",castTree);
 each<8>("geo/walls.bin",[](auto f){
    if(f[6]<0 || customFootprint(f[0],f[1]))return;
    vec a={f[0],f[1],f[5]},b={f[2],f[3],f[5]};
    float n=max(1.f,simd_length(a-b)*.22f);
    for(float i=0;i<n;i++)shadeAt(lerp(a,b,i/n),3);
 });
 auto slab=[](auto q){
    vec a={q[0],q[1],q[2]},b={q[3],q[4],q[5]},c={q[6],q[7],q[8]},d={q[9],q[10],q[11]};
    // The DEM smooths the vertical seawall and the Prow into a grassy ramp.
    for(auto p:{&a,&b,&c,&d})if(p->x>=-384&&p->x<=-252&&p->y<624&&p->y>=588){
        float apron=smooth(-306,-299,p->x)*(1-smooth(-264,-257,p->x));
        p->z=min(p->z,lerp(.96f,5.32f,smooth(595+apron*9,619,p->y)));
    }
    quad(a,b,c,d,[](vec p){
        float grass=noise(p.x*.16f,p.y*.16f);
        if(p.x<-210&&p.x>-550&&p.y>586&&p.y<835){
            return park::lawn(p);
        }
        return lerp(rgb{60,81,58},rgb{107,119,84},grass)*light(p);
    });
 };
 each<12>("geo/ridge.bin",slab);each<12>("geo/land1.bin",slab);each<12>("geo/land0.bin",slab);
 each<4>("geo/edge.bin",[](auto f){
    float x=(f[0]+f[2])*.5f,y=(f[1]+f[3])*.5f;
    if(x>-20&&abs(y)<520)return;
    solid(vec{f[0],f[1],-.4f},vec{f[2],f[3],-.4f},vec{f[2],f[3],1.07f},vec{f[0],f[1],1.07f},vec{65,63,53});
 });
}
