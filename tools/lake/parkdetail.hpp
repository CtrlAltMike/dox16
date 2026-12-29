// Off-axis telephoto pass. Render the neighborhood behind the tanks too,
// so sky, foliage, railings and all the gaps share the same depth test.
// Keep the central 320 angular texels at 8x, and 384 on each flank at 2x.
namespace park {
constexpr int left=10656, width=1088, high=192, water=32, scale=8;
constexpr int w=4096,h=(high+water)*scale;
Surface atlas(w,h*2);
int source(int i){
    if(i<768)return i*4;
    if(i>=3328)return 5632+(i-3328)*4;
    return 3072+(i-768);
}
Pixel encode(rgb c){
    return __builtin_convertvector(simd_clamp((simd_float4){c.r,c.g,c.b,255},0.f,255.f),Pixel);
}
void column(void* data,size_t i){
    auto& raster=*(Raster*)data;
    int row=afterDark?h:0;
    int count=(i<768||i>=3328)?4:1;
    for(int j=0;j<high*scale;j++){
        rgb total={};
        int y=high*scale-1-j;
        for(int u=0;u<count;u++){
            int x=source(i)+u;
            const Ray& ray=raster.pixels[x+y*raster.w];
            rgb c=ray.colour;
            if(ray.range>9999){
                float az=(left+(x+.5f)/scale)/R,el=(y+.5f)/(R*scale);
                if(afterDark){
                    float bank=noise(7*cosf(az)+el*9,7*sinf(az)-el*37);
                    c=lerp(rgb{13,21,38},rgb{125,86,77},expf(-7.f*el)*.49f*(.73f+.33f*bank));
                }else c=atmosphere(az,el);
            }else{
                // Soft contact darkening below platforms and pipe junctions.
                float occ=0;
                rgb glow={};
                for(int offset:{-14,-5,-2,2,5,14}){
                    for(int axis:{0,1}){
                        int ix=clamp(x+(axis?0:offset),0,raster.w-1);
                        int iy=clamp(y+(axis?offset:0),0,raster.h-1);
                        auto& other=raster.pixels[ix+iy*raster.w];
                        float diff=ray.range-other.range;
                        occ+=smooth(.04f,.48f,diff)*(1-smooth(3,18,diff));
                        if(afterDark&&other.range<9999)glow+=simd_max(rgb{},other.colour-109.f)*.023f;
                    }
                }
                c=c*(1.f-.026f*occ)+glow;
                // Blue ambient light on the unlit park, against warmer
                // windows on the hill. Feather the exposure at the crop.
                if(afterDark){
                    float weight=smooth(0,410,min(x,raster.w-1-x))*(1-smooth(1180,1536,y));
                    c+=weight*(rgb{7,10,17}+simd_min(c,rgb{53,47,40})*rgb{1.11f,.97f,.86f});
                }
            }
            if(afterDark&&ray.range>9999){
                float fade=smooth(0,530,min(x,raster.w-1-x))*(1-smooth(820,1500,y));
                c+=rgb{10,18,36}*fade;
            }
            total+=c;
        }
        atlas.storage[(row+j)*w+i]=encode(total/float(count)+(worldHash(i,j)-.5f)*2.2f);
    }
}
void ripples(void*,size_t i){
    int line=(afterDark?h:0)+high*scale;
    for(int j=0;j<water*scale;j++){
        float x=source(i)/float(scale),y=(j+.5f)/scale;
        float wave=.46f*noise(x*.32f,y*2.2f)+.34f*noise(x*.13f,y*.81f)+.20f*noise(x*.75f,y*4.5f)-.5f;
        float t=worldHash(i,j);
        float k=1+y*(1.41f+wave*3.6f)+14*wave+8*t;
        int shift=int((i<768||i>=3328?2:8)*(.26f+y*.32f)*wave);
        int col=clamp((int)i+shift,0,w-1);
        auto p=atlas.storage[(line-1-int(clamp(k,0.f,180.f)*scale))*w+col];
        rgb refl=__builtin_convertvector(p.xyz,rgb);
        rgb lake=afterDark?rgb{22,29,45}:rgb{130,161,184};
        float mix=afterDark?.61f:.77f;
        rgb colour=lerp(lake,refl,mix*(1.f-smooth(0,51,y)));
        colour+=wave*(afterDark?12:42)+(t-.5f)*5;
        atlas.storage[(line+j)*w+i]=encode(colour);
    }
}
void render(){
    Raster raster(left,0,width,high,scale);
    target=&raster;
    auto saved=rng;rng.seed(1616);
    city();architecture();forest();gasWorks();marinas();
    rng=saved;target=&panorama;
    auto q=dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0);
    dispatch_apply_f(w,q,&raster,column);
    dispatch_apply_f(w,q,nullptr,ripples);
}
} // namespace park
