// Local-space probes travel with the boat. Trace the cabin and the exterior
// separately so removing the deck to explore below doesn't change the light.
#include "rays.h"
int main(int argc,char **argv){
    FILE *f=fopen("yacht.raw","rb");
    int nx,ny,nz,N;
    Point low,size;
    auto read=[&](auto &p){if(fread(&p,sizeof(p),1,f)!=1)abort();};
    read(nx);read(ny);read(nz);read(N);read(low);read(size);
    vector<V> colors;
    for(int i=0;i<N;i++){
        Point a,b,c,color;read(a);read(b);read(c);read(color);
        V p=a.v(),q=b.v(),r=c.v();
        if(simd_length_squared(simd_cross(q-p,r-p))<1.e-17f)continue;
        tris.push_back({p,q-p,r-p,(p+q+r)/3.f,float(colors.size())});
        colors.push_back(color.v()*color.v());
    }
    fclose(f);
    tree.reserve(tris.size());build(0,int(tris.size()));
    const bool cabin=argc>1;
    const int count=nx*ny*nz, samples=cabin?144:80;
    vector<simd_uchar4> field(count);
    vector<V> rays;
    for(int k=0;k<samples;k++){
        float y=1-2*(k+.5f)/samples,r=sqrtf(1-y*y),a=k*2.39996323f;
        rays.push_back(V{r*cosf(a),y,r*sinf(a)});
    }
    parallel(count,[&](int index){
      V q={float(index%nx),float(index/nx%ny),float(index/(nx*ny))};
      V p=low.v()+size.v()*((q+.5f)/V{float(nx),float(ny),float(nz)});
      V energy=0;
      float openness=0;
      auto sky=[](V d)->V{
        return V{.155,.214,.247}+max(0.f,d.y)*V{.69,.72,.75};
      };
      for(int j=0;j<samples;j++){
        V d=rays[j],n;float t=10.f;
        int hit=int(trace(p,d,t,&n));
        openness+=1.f-1.f/(1.f+26*t*t);
        if(hit<0){energy+=sky(d);continue;}
        // One diffuse interreflection preserves the warm wood bounce.
        if(!cabin&&t>2.5f)continue;
        n=simd_normalize(n);
        if(simd_dot(d,n)>0)n=-n;
        V dir=simd_normalize(n+rays[(j*31+index*11)%samples]+V{0,.000001f,0});
        float distance=7.f;
        V reflected=.017f;
        if(trace(p+t*d+.001f*n,dir,distance)<0)reflected+=sky(dir);
        energy+=reflected*colors[hit];
      }
      auto byte=[](float a){return (unsigned char)clamp(a*255.f+.5f,0.f,255.f);};
      V e=energy/float(samples); e=V{sqrtf(e.x),sqrtf(e.y),sqrtf(e.z)};
      field[index]=simd_uchar4{byte(e.x),byte(e.y),byte(e.z),byte(openness/samples)};
    });
    FILE *out=fopen("yacht-light.raw","wb");
    fwrite(field.data(),sizeof(simd_uchar4),field.size(),out);fclose(out);
    fprintf(stderr,"Traced %d probes in %.1f s\n",count,elapsed());
}
