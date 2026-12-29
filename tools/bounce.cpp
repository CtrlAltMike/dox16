// Offline cosine-weighted sampling of the house, deck and kitchen counters.
// The BVH keeps the full furniture mesh in the visibility calculation.
#include "rays.h"
vector<V> samples;
struct Transfer{unsigned char near,day;};
int main(){
    readHouse([](int m){
        if(m==14)return -1.f;
        float lum=.28f;
        if(m==2||m==4||m==19||m==41||m==50||m==60)lum=.74f;
        if(m==3||m==39||m==63||m==79||m==80||m==84)lum=.054f;
        return lum;
    });
    constexpr int N=128,W=1024,H=2048;
    for(int j=0;j<N;j++){
        float r=sqrtf((j+.5f)/N),a=j*2.39996323f;
        samples.push_back(V{r*cos(a),sqrtf(1-r*r),r*sin(a)});
    }
    vector<Transfer> result(W*H);
    parallel(W*H,[&](int i){
        // Sample above each receiving surface. Work in metres so the
        // shadow stays fixed regardless of camera, resolution or viewpoint.
        float u=(i%W+.5f)/W,v=(i/W+.5f)/W;
        float x=-9.1f+9.6f*u,z=-9.2f+10.4f*v;
        float y=(x>-.052||z>-.038||x< -8.32f||z< -9.01f|| (x< -5.75f&&z> -1.48f))?-.0109f:.011f;
        if(v>=1.f){z-=10.4f;y=2.787f;}
        if(v>=1.5f){
            if(u<.5f){
                x=-8.1f+5.3f*u;z=-7.7f+8.f*(v-1.5f);
                y=z> -4.17f?1.1353f:.9218f;
            }else{
                x=.28f+5.2f*(u-.5f);z=-9.7f+21.f*(v-1.5f);y=-.008f;
            }
        }
        V p={x,y,z};
        unsigned seed=12275447u+39066377u*i;
        seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;
        float phase=seed*1.462918e-9f,cs=cos(phase),sn=sin(phase);
        float occ=0,irr=0;
        for(V s:samples){
            V d={s.x*cs+s.z*sn,s.y,s.z*cs-s.x*sn};
            float dist=18.f,alb=trace(p,d,dist);
            float falloff=1.f/(1.f+dist*dist*4.0f);
            occ+=falloff;
            if(alb<0)irr+=.82f+.18f*d.y;
            else irr+=alb*(.06f+.18f*(1.f-falloff));
        }
        auto encode=[](float a){return (unsigned char)clamp(a*255.f+.5f,0.f,255.f);};
        result[i]={encode(1.f-occ/N),encode(sqrtf(irr/N))};
    });
    FILE *out=fopen("transfer.raw","wb");fwrite(result.data(),sizeof(Transfer),result.size(),out);fclose(out);
    fprintf(stderr,"Finished in %.1f s\n",elapsed());
}
