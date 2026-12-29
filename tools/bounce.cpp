// Offline cosine-weighted sampling of the house, deck and kitchen counters.
// The BVH keeps the full furniture mesh in the visibility calculation.
#include <cmath>
#include <algorithm>
#include <atomic>
#include <vector>
#include <cstdio>
#include <thread>
#include <chrono>
#include <simd/simd.h>
using namespace std;
using V=simd_float3;
struct Face{int i,j,k;};
struct Node{V lo,hi;int start=0,end=0,left=0,right=0;};
struct Triangle{V a,b,c,cen;float lum;};
vector<Triangle> tris;
vector<Node> tree;
int build(int l,int r){
    int id=tree.size();tree.emplace_back();
    V low=1e8f,high=-1e8f,cLow=low,cHigh=high;
    for(int i=l;i<r;i++){auto &t=tris[i];low=simd_min(low,simd_min(t.a,simd_min(t.a+t.b,t.a+t.c)));high=simd_max(high,simd_max(t.a,simd_max(t.a+t.b,t.a+t.c)));cLow=simd_min(cLow,t.cen);cHigh=simd_max(cHigh,t.cen);}
    tree[id].lo=low-.00001f;tree[id].hi=high+.00001f;
    if(r-l<=6){tree[id].start=l;tree[id].end=r;return id;}
    V d=cHigh-cLow;
    int a=d.x>d.y?(d.x>d.z?0:2):(d.y>d.z?1:2);
    float mid=(cHigh[a]+cLow[a])*.5f;
    int m=partition(tris.begin()+l,tris.begin()+r,[&](const Triangle &t){return t.cen[a]<mid;})-tris.begin();
    if(m==l||m==r)m=(l+r)/2;
    tree[id].left=build(l,m);tree[id].right=build(m,r);
    return id;
}
inline float intersect(const Node &n,V o,V inv,float maxd){
    V t=(n.lo-o)*inv,s=(n.hi-o)*inv;
    V near=simd_min(t,s),far=simd_max(t,s);
    float a=max(0.f,simd_reduce_max(near)),b=min(maxd,simd_reduce_min(far));
    return b>=a?a:1.e10f;
}
inline float trace(V o,V d,float &dist){
    V inv=1.f/d;
    int stack[96];float ds[96];
    int count=1;stack[0]=0;ds[0]=0;
    float lum=-1;
    while(count){
        count--;if(ds[count]>=dist)continue;
        const auto &n=tree[stack[count]];
        if(n.left){
            float t1=intersect(tree[n.left],o,inv,dist),t2=intersect(tree[n.right],o,inv,dist);
            int i=n.left,j=n.right;
            if(t1<t2){swap(t1,t2);swap(i,j);}
            if(t1<dist){stack[count]=i;ds[count++]=t1;}
            if(t2<dist){stack[count]=j;ds[count++]=t2;}
        }else for(int k=n.start;k<n.end;k++){
            const auto &t=tris[k];
            V p=simd_cross(d,t.c);
            float det=simd_dot(t.b,p);if(abs(det)<1e-11f)continue;
            V v=o-t.a;
            float u=simd_dot(v,p)/det;if(u<0||u>1)continue;
            V q=simd_cross(v,t.b);
            float w=simd_dot(d,q)/det;if(w<0||w+u>1)continue;
            float z=simd_dot(t.c,q)/det;
            if(z>.00022f && z<dist){dist=z;lum=t.lum;}
        }
    }
    return lum;
}
using Clock=chrono::steady_clock;
auto start=Clock::now();
double elapsed(){return chrono::duration<double>(Clock::now()-start).count();}
template<class F>void parallel(int n,F fn){
    atomic<int> index(0);
    vector<thread> ts;
    for(int i=0;i<min(12,max(4,int(thread::hardware_concurrency())-2));i++)ts.emplace_back([&]{
        while(true){int k=index.fetch_add(96);if(k>=n)break;
            for(int j=k;j<min(n,k+96);j++)fn(j);
            if(k%960000==0)fprintf(stderr,"%d of %d  %.1f seconds\n",k,n,elapsed());
        }
    });for(auto &t:ts)t.join();
}
vector<V> samples;
struct Point{float x,y,z;V v(){return {x,y,z};}};
struct Transfer{unsigned char near,day;};
int main(){
    FILE* in=fopen("surface.raw","rb");
    int nv,nf;
    auto read=[&](auto *p,int n=1){if(fread(p,sizeof(*p),n,in)!=n)abort();};
    read(&nv); read(&nf);
    vector<Point> points(nv);vector<int> ids(nv);vector<Face> faces(nf);
    read(points.data(),nv); read(ids.data(),nv);read(faces.data(),nf);fclose(in);
    for(auto f:faces){
        int m=ids[f.i];
        if(m==5||m==14||m==65)continue;
        V a=points[f.i].v(),b=points[f.j].v(),c=points[f.k].v(),q=(a+b+c)/3.f;
        if(q.x>10||q.x< -15||q.z< -17||q.z>6||q.y< -.2f)continue;
        float lum=.28f;
        if(m==2||m==4||m==19||m==41||m==50||m==60)lum=.74f;
        if(m==3||m==39||m==63||m==79||m==80||m==84)lum=.054f;
        tris.push_back({a,b-a,c-a,q,lum});
    }
    tree.reserve(tris.size());build(0,int(tris.size()));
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
