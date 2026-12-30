// Render the visible band of the sky at equal angular resolution on both axes.
#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <simd/simd.h>
#include <dispatch/dispatch.h>
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <vector>
#include <cassert>
using namespace std;
using rgb=simd_float3;
using Pixel=simd_uchar4;
constexpr int W=16384,H=960, horizon=640;
constexpr float R=W/(2*M_PI);
struct Surface {
    int w,h;
    vector<Pixel> storage;
    Surface(int w,int h):w(w),h(h),storage(w*h){}
    CGContextRef bitmap(){
        auto cs=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
        auto ctx=CGBitmapContextCreate(storage.data(),w,h,8,4*w,cs,kCGImageAlphaNoneSkipLast|kCGBitmapByteOrder32Big);
        CGColorSpaceRelease(cs);
        assert(ctx);return ctx;
    }
    static CFURLRef url(const char* path){
        return CFURLCreateFromFileSystemRepresentation(nullptr,(const UInt8*)path,strlen(path),false);
    }
    void write(const char* path,bool lossless=false){
        auto ctx=bitmap();auto full=CGBitmapContextCreateImage(ctx);
        auto im=CGImageCreateWithImageInRect(full,CGRectMake(0,0,w,h));
        auto u=url(path);auto file=CGImageDestinationCreateWithURL(u,lossless?CFSTR("public.png"):CFSTR("public.jpeg"),1,nullptr);
        double q=.938;auto quality=CFNumberCreate(nullptr,kCFNumberDoubleType,&q);
        const void *keys[]={kCGImageDestinationLossyCompressionQuality},*values[]={quality};
        auto attrs=CFDictionaryCreate(nullptr,keys,values,1,nullptr,nullptr);
        CGImageDestinationAddImage(file,im,attrs);assert(CGImageDestinationFinalize(file));
        CFRelease(attrs);CFRelease(quality);CFRelease(file);CFRelease(u);
        CGImageRelease(im);CGImageRelease(full);CGContextRelease(ctx);
    }
};
Surface world(W,H);
template<class T> inline T lerp(T a,T b,float f){return a+(b-a)*f;}
inline float smooth(float a,float b,float f){
    float t=clamp((f-a)/(b-a),0.f,1.f);return t*t*(3-2*t);
}
float worldHash(int x,int y){
    unsigned i=x*31541279u+y*0x142a5u;
    i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;
    return i*(1.f/4294967296.f);
}
float noise(float x,float y){
    int a=floorf(x),b=floorf(y);
    float k=smooth(0,1,x-a),l=smooth(0,1,y-b);
    return lerp(lerp(worldHash(a,b),worldHash(a+1,b),k),lerp(worldHash(a,b+1),worldHash(a+1,b+1),k),l);
}
rgb atmosphere(float az,float el){
    float a=cosf(az),b=sinf(az);
    float z=max(0.f,el);
    float x=4.6f*a+z*11.f,y=5.1f*b-z*19.f;
    float bank=.54f*noise(x,y)+.26f*noise(x*2.31f,y*2.31f)+.14f*noise(x*5.18f,y*5.18f)+.06f*noise(x*12,y*12);
    float cover=.46f*smooth(.31f,.79f,bank)*(1-smooth(.69f,1.52f,z));
    rgb sky=lerp(rgb{211,228,239},rgb{99,162,211},smooth(.016f,.62f,z));
    sky=lerp(sky,rgb{61,122,187},smooth(.48f,1.54f,z));
    return lerp(sky,rgb{250,250,249},cover);
}
#include "city.hpp"
#include "architecture.hpp"
#include "gasworks.hpp"
#include "aurora.hpp"
#include "landmarks.hpp"
#include "marinas.hpp"
#include "needle.hpp"
#include "parkdetail.hpp"
#include "auroradetail.hpp"
#include "westdetail.hpp"
// Night reflections sample neighboring columns. Finish every skyline
// column before the water pass so each read sees this frame's sky.
void meridian(void* water,size_t i){
    float al=(i+.5f)/R;
    for(int j=water?horizon:0;j<(water?H:horizon);++j){
        float alt=(horizon-j-.5f)/R;
        rgb col;
        if(alt>=0){
            col=atmosphere(al,alt);
            if(afterDark){
                float town=.49f+.51f*powf(max(0.f,sinf(al-.27f)),4.f);
                float bank=noise(7*cosf(al)+alt*9,7*sinf(al)-alt*37);
                col=lerp(rgb{13,21,38},rgb{125,86,77},expf(-7.f*alt)*town*(.73f+.33f*bank));
                if(alt>.19f&&worldHash(i,j)<.00032f)col+=54;
            }
            col=aurora::mountains(col,i+.5f,alt);
            int bottom=(horizon-1-j)*SS;
            if(bottom+SS<=NY){
                rgb total={0,0,0};
                for(int k=0;k<SS;k++)for(int l=0;l<SS;l++){
                    auto &ray=buf[(bottom+k)*NX+i*SS+l];
                    if(ray.range>9999){total+=col;continue;}
                    // Ambient occlusion from nearby silhouettes on the same shore.
                    float shade=0;
                    if(!afterDark && ray.range<3000){
                        int px=i*SS+l, py=bottom+k;
                        for(int n:{-1,1,-4,4}){
                            auto at=[&](int x,int y){
                                float diff=ray.range-buf[clamp(y,0,NY-1)*NX+(x+NX)%NX].range;
                                return smooth(.35f,3.f,diff)*(1-smooth(23,91,diff));
                            };
                            shade+=at(px+n,py)+at(px,py+n);
                        }
                    }
                    total+=ray.colour*(1.f-.021f*shade);
                }
                col=total/float(SS*SS);
            }
        }
        else {
            // The foreground is three-dimensional water. This far field is
            // also visible to glass, mirrors and the Blender reflection rays.
            float y=-alt*R*.5f,x=int(i)<W/2?i:float(i)-W;
            x*=.5f;
            float wave=.54f*noise(.117f*x,y*.88f)+.33f*noise(.32f*x,1.3f*y)+.13f*noise(.049f*x,y*.28f);
            float w=wave-.5f;
            col=lerp(rgb{154,184,204},rgb{64,113,149},smooth(0,247,y));
            col+=w*(33+72*smooth(4,91,y));
            if(y<87){
                int k=int(clamp(y*(1.44f+1.6f*w)+3+22*w,1.f,250.f));
                rgb reflection=__builtin_convertvector(world.storage[(horizon-1-k*2)*W+i].xyz,rgb);
                col=lerp(col,reflection,.61f*(1-smooth(0,76,y)));
            }
        }
        if(afterDark && alt<0){
            float y=-alt*R*.5f;
            col=rgb{13,23,39}+rgb{22,19,17}*expf(-.019f*y);
            if(y<454){
                float w=noise(i*.06f,y*.63f);
                float t=worldHash(i,j);
                float k=(.032f+.216f*t)*y+1.f+14*w;
                rgb lights={0,0,0};
                for(int u=0;u<5;u++){
                    int off=(i+W+int((w-.5f)*(2.f+y*.05f)+u-2))%W;
                    int row=horizon-1-int(2*k*(.59f+u*.22f));
                    rgb reflection=__builtin_convertvector(world.storage[row*W+off].xyz,rgb);
                    lights=simd_max(lights,reflection);
                }
                col+=simd_max(rgb{0,0,0},lights-34.f)*rgb{1.35f,1.08f,.65f}*expf(-y*.011f)*(.33f+.82f*w);
            }
        }
        if(afterDark&&j<horizon){
            if(alt<.19f){
                rgb halo={0,0,0};
                for(int k=-3;k<=3;k++)for(int l=-3;l<=3;l++){
                    int yy=(horizon-1-j)*SS+k*SS;
                    if(yy<0 || yy>=NY)continue;
                    auto &target=buf[yy*NX+((i*SS+NX+l*SS)%NX)];
                    if(target.range<9999)halo+=simd_max(rgb{0,0,0},target.colour-89.f)*(.049f/(1+k*k+l*l));
                }
                col+=halo;
            }
            col=lerp(col,simd_min(col,rgb{255,250,237}),.84f);
        }
        col+=worldHash(i,j)-.5f;
        world.storage[j*W+i]=__builtin_convertvector(simd_clamp((simd_float4){col.r,col.g,col.b,255},0.f,255.f),Pixel);
    }
}
void renderWorld(){
    auto q=dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0);
    dispatch_apply_f(W,q,nullptr,meridian);
    needle::render();
    park::render();
    aurora::render();
    west::render();
    dispatch_apply_f(W,q,&world,meridian);
}
int main(int argc,char** argv){
    each<4>("geo/olympics.bin",[](auto row){aurora::ridges.push_back(row);});
    assert(aurora::ridges.size()==8000);
    Raster shadowMap(0,0,1024,1024,SS);
    target=park::shadows=&shadowMap;
    park::plant();
    target=&panorama;
    if(argc==2&&std::string(argv[1])=="--terminal"){
        west::terminalBank();
        afterDark=true;
        west::terminalBank();
        west::terminal.write("Kenmore.jpg");
        return 0;
    }
    city();architecture();forest();landmarks();marinas();canalMoorings();
    renderWorld();
    world.write("Daylight.jpg");
    afterDark=true;rng.seed(1616);
    fill(buf.begin(),buf.end(),Ray{});
    city();architecture();forest();landmarks();marinas();canalMoorings();
    renderWorld();
    world.write("Evening.jpg");
    needle::detail.write("Needle.png",true);
    park::atlas.write("GasWorks.jpg");
    aurora::atlas.write("Aurora.jpg");
    west::atlas.write("Westlake.jpg");
    west::terminal.write("Kenmore.jpg");
}
