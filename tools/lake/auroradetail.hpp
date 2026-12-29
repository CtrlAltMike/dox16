// Two samples in each direction per output texel. The 384 central
// columns get 8x detail. The 256-column approach at either end gets 2x.
namespace aurora {
constexpr int left=9240, width=896,high=160,water=80,scale=8;
constexpr int w=4096,h=(high+water)*scale,aa=2;
Surface atlas(w,2*h);
int source(int i){return i<512?4*i:i<3584?1536+i:5120+4*(i-3584);}
void column(void* data,size_t i){
    auto &raster=*(Raster*)data;
    int row=afterDark?h:0, samples=(i<512||i>=3584)?4:1;
    float az=(left+(source(i)+.5f)/scale)/R;
    for(int j=0;j<high*scale;j++){
        float el=(high-(j+.5f)/scale)/R;
        rgb total={};
        float blend=smooth(0,310,min(source(i),width*scale-source(i)))*(1-smooth(126,160,el*R));
        for(int u=0;u<aa*samples;u++)for(int v=0;v<aa;v++){
            int x=source(i)*aa+u, y=raster.h-1-(j*aa+v);
            auto sample=[&](int dx,int dy)->const Ray&{
                return raster.pixels[clamp(x+dx,0,raster.w-1)+clamp(y+dy,0,raster.h-1)*raster.w];
            };
            const Ray &ray=sample(0,0);
            rgb c=ray.colour;
            if(ray.range>9999){
                if(afterDark){
                    float bank=noise(7*cosf(az)+el*9,7*sinf(az)-el*37);
                    c=lerp(rgb{13,21,38},rgb{125,86,77},expf(-7.f*el)*.49f*(.73f+.33f*bank));

                }else c=atmosphere(az,el);
                c=mountains(c,az*R,el);
            }else{
                float occlusion=0;
                for(int d:{-19,-7,-3,3,7,19}){
                    for(auto other:{sample(d,0),sample(0,d)}){
                        float diff=ray.range-other.range;
                        occlusion+=smooth(.07f,.6f,diff)*(1-smooth(3,16,diff));
                    }
                }
                c*=1.f-.026f*occlusion;
                if(afterDark){
                    // Ambient twilight in the steel. Keep open spaces
                    // legible behind the webs and give the lamps a halo.
                    c+=blend*(rgb{3,7,12}+simd_min(c,rgb{47,42,40})*.48f);
                }
            }
            if(!afterDark&&ray.range<9999)c=lerp(c,(c-109.f)*1.10f+105,blend*.74f);
            total+=c;
        }
        rgb c=total/float(aa*aa*samples);
        if(afterDark){
            int x=source(i)*aa,y=raster.h-1-j*aa;
            rgb glow={};
            for(int d:{2,5,11,20,33}){
                for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)if(a||b){
                    auto &p=raster.pixels[clamp(x+a*d,0,raster.w-1)+clamp(y+b*d,0,raster.h-1)*raster.w];
                    glow+=simd_max(rgb{},p.colour-106.f)*(.062f/(1+.52f*d));
                }
            }
            // Soft, radially symmetric bloom in the glass of the street lamps.
            if(el*R>59&&el*R<147){
                float u=az*R;
                for(int k=-48;k<66;k+=4)for(float side:{-1.f,1.f}){
                    vec p=project(at(k*panel,side*5.36f,8.80f))/SS;
                    float r2=sq(p.x-u)+sq(p.y-el*R);
                    if(r2<100)glow+=rgb{176,110,46}*(.54f*expf(-r2*.94f)+.12f*expf(-r2*.078f));
                }
            }
            c+=glow;
        }
        atlas.storage[(row+j)*w+i]=park::encode(c+(worldHash(i,j)-.5f)*2.3f);
    }
}
void ripples(void*,size_t i){
    int line=(afterDark?h:0)+high*scale;
    for(int j=0;j<water*scale;j++){
        float x=source(i)/float(scale),y=(j+.5f)/scale;
        float wave=.49f*noise(x*.27f,y*3.3f)+.31f*noise(x*.13f,y*1.1f)+.20f*noise(x*.64f,y*5.f)-.5f;
        float t=worldHash(i,j);
        float wind=noise(x*.073f,y*6.51f)-.5f;
        float k=clamp(y*(1.69f+3.9f*wave+wind*2.6f)+15*wave+8*t,0.f,145.f);
        int shift=int((i<512||i>=3584?2:8)*(.31f+y*.32f)*wave);
        int col=clamp(int(i)+shift,0,w-1);
        auto p=atlas.storage[(line-1-int(k*scale))*w+col];
        rgb refl=__builtin_convertvector(p.xyz,rgb);
        rgb lake=afterDark?rgb{23,30,48}:rgb{114,149,174};
        float streak=noise(x*.81f,y*6.9f)-.5f;
        rgb colour=lerp(lake,refl,.64f*(1-smooth(0,31,y)));
        colour+=(.26f*wind+.31f*streak+wave)*smooth(0,13,y)*(afterDark?11:41);
        if(afterDark){
            float pattern=worldHash(int(x*.71f),j)*.63f+.37f*noise(x*.39f,y*6);
            auto lamp=atlas.storage[(line-1-int((93+wave*24)*scale))*w+col];
            rgb city=simd_max(refl,__builtin_convertvector(lamp.xyz,rgb));
            colour+=simd_max(rgb{},city-68.f)*pattern*expf(-y*.025f)*.68f;
        }else colour+=rgb{21,17,16}*smooth(24,70,y);
        colour+=wave*(afterDark?14:46)+(t-.5f)*5;
        atlas.storage[(line+j)*w+i]=park::encode(colour);
    }
}
void render(){
    Raster raster(left,0,width,high,scale*aa);
    target=&raster;
    auto saved=rng;rng.seed(1616);
    city();architecture();forest();build();marinas();canalMoorings();
    rng=saved;target=&panorama;
    auto q=dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0);
    dispatch_apply_f(w,q,&raster,column);
    dispatch_apply_f(w,q,nullptr,ripples);
}
} // namespace aurora
