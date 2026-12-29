// Diffuse transport in the furnished house. Each lattice point stores six
// cosine-weighted irradiances, so the light changes with the surface normal.
#include "rays.h"
constexpr int W=56,H=36,D=60,totalProbes=W*H*D,N=768;
V sun=simd_normalize(V{.26f,.63f,.84f});
V sunPower={2.45f,2.11f,1.69f};
V finish[256];
struct RNG{
    unsigned seed;
    float next(){
        seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;
        return seed*2.3283064e-10f;
    }
    V hemisphere(V normal){
        float y=2*next()-1, a=next()*6.283185307f, r=sqrtf(max(0.f,1-y*y));
        return simd_normalize(normal+V{r*cosf(a),y,r*sinf(a)});
    }
};
V outside(V dir){
    // Bright horizon, blue sky, lower hemisphere filled by lake reflections.
    float y=max(0.f,dir.y);
    float shore=clamp(1.f+dir.y*4.3f,0.f,1.f);
    return V{.17f,.29f,.415f}*(1-shore)+shore*(V{.86f,.965f,1.12f}
        +y*V{-.33f,-.19f,.09f}+.36f*powf(max(0.f,simd_dot(dir,sun)),12.f));
}
V radiance(V o,V d,RNG& rng,float &sky){
    V result=0.f, gain=1.f;
    for(int b=0;b<=3;b++){
        float z=28.f;
        V n;
        int m=int(trace(o,d,z,&n));
        if(m<0){
            sky=b==0?1.f:0.f;
            return result+gain*outside(d);
        }
        if(m==14)return result+gain*V{.35f,.4f,.46f};
        if(m==15||m==40)return result+gain*V{2.9f,2.14f,1.55f};
        n=simd_normalize(n);
        if(simd_dot(n,d)>0)n=-n;
        o+=z*d+.0014f*n;
        gain*=finish[m];
        float ndl=simd_dot(n,sun);
        if(ndl>0.f){
            float shadow=28.f;
            if(trace(o,sun,shadow)<0)result+=gain*sunPower*ndl;
        }
        if(b==3||simd_reduce_max(gain)<.025f)break;
        d=rng.hemisphere(n);
    }
    return result+gain*V{.117f,.103f,.093f};
}
using RGBA=simd_float4;
struct Pixel{unsigned char rgba[4];};
int main(){
    FILE* palette=fopen("reflectance.raw","rb");
    Point p;int m=0;
    while(m<256&&fread(&p,sizeof(p),1,palette))finish[m++]=p.v();
    fclose(palette);
    readHouse([](int id){return float(id);});
    vector<RGBA> light(6*totalProbes);
    vector<Pixel> volume(6*totalProbes);
    V dirs[N];
    for(int j=0;j<N;j++){
        float y=(j+.5f)*2/N-1,r=sqrtf(1-y*y),a=j*2.39996323f;
        dirs[j]=V{r*cosf(a),y,r*sinf(a)};
    }
    parallel(totalProbes,[&](int i){
        V p=V{-8.56f,-.08f,-9.36f}+V{float(i%W),float(i/W%H),float(i/(W*H))}*.16f;
        RNG rng{198491317u+6542989u*unsigned(i)};
        float angle=rng.next()*6.283185307f,cs=cosf(angle),sn=sinf(angle);
        RGBA values[6]={};
        for(auto v:dirs){
            V d={cs*v.x+sn*v.z,v.y,cs*v.z-sn*v.x};
            float sky=0;
            V c=radiance(p,d,rng,sky);
            RGBA sample={c.x,c.y,c.z,sky};
            for(int j=0;j<3;j++)values[2*j+(d[j]<0)]+=sample*abs(d[j]);
        }
        for(int k=0;k<6;k++)light[i+k*totalProbes]=values[k]*(4.f/N);
    });
    // Filter noise within a room. Sky visibility and brightness reject samples
    // across bulkheads, windows, totalProbesertops and the edge of the upper floor.
    parallel(totalProbes*6,[&](int i){
        RGBA v=light[i],sum=1.1f*v;float w=1.1f;
        int x=i%W,y=i/W%H,z=i/(W*H)%D;
        for(int a=-2;a<=2;a++)for(int b=-2;b<=2;b++)for(int c=-2;c<=2;c++){
            if(x+a<0||x+a>=W||y+b<0||y+b>=H||z+c<0||z+c>=D)continue;
            RGBA s=light[i+a+b*W+c*W*H];
            float weight=expf(-.45f*(a*a+b*b+c*c)-abs(v.w-s.w)*10.f-abs(v.y-s.y)*3.5f);
            sum+=s*weight;w+=weight;
        }
        for(int k=0;k<4;k++){
            float value=sum[k]/w*(k==3?1.f:.5f);
            volume[i].rgba[k]=(unsigned char)(.5f+255.f*sqrtf(clamp(value,0.f,1.f)));
        }
    });
    FILE* out=fopen("daylight.raw","wb");
    fwrite(volume.data(),sizeof(Pixel),volume.size(),out);fclose(out);
    fprintf(stderr,"Traced %d probes in %.1f seconds\n",totalProbes,elapsed());
}
