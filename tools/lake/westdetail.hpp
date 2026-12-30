// Two overlapping reaches at 2x and a 16x inset for the lake end of the
// floating home dock, packed with their night passes in one 4K texture.
namespace west {
Surface atlas(4096,4096),terminal(3072,3072);
struct Reach {
    int start,width,high,water,scale,x,y;
    Surface& output;
    Raster depth;
    Reach(int start,int w,int high,int low,int scale,int x,int y,Surface& out=atlas):
        start(start),width(w),high(high),water(low),scale(scale),x(x),y(y),
        output(out),depth(start,0,w,high,scale*2){}
    Pixel& pixel(int i,int j){
        return output.storage[(y+high*scale-j-1)*output.w+x+i];
    }
    const Ray& at(int i,int j){
        return depth.pixels[clamp(j,0,depth.h-1)*depth.w+clamp(i,0,depth.w-1)];
    }
    void column(int i){
        float az=(start+(i+.5f)/scale)/R;
        for(int j=0;j<high*scale;j++){
            float el=(j+.5f)/(R*scale);
            rgb result={};
            for(int dx:{0,1})for(int dy:{0,1}){
                int a=i*2+dx,b=j*2+dy;
                auto& ray=at(a,b);
                if(ray.range>9999){
                    float bank=noise(7*cosf(az)+el*9,7*sinf(az)-el*37);
                    float town=.49f+.51f*powf(max(0.f,sinf(az-.27f)),4.f);
                    rgb sky=afterDark?lerp(rgb{13,21,38},rgb{125,86,77},expf(-7.f*el)*town*(.73f+.33f*bank)):atmosphere(az,el);
                    result+=aurora::mountains(sky,az*R,el);
                    continue;
                }
                float shade=0;
                rgb glow={};
                for(int d:{-15,-6,-2,2,6,15})for(int k:{0,1}){
                    auto& sample=at(a+d*k,b+d*(1-k));
                    float diff=ray.range-sample.range;
                    shade+=smooth(.05f,1,diff)*(1-smooth(4,23,diff));
                    if(afterDark)glow+=simd_max(rgb{},sample.colour-131)*.027f;
                }
                rgb col=ray.colour*(1-.027f*shade);
                if(afterDark)col+=rgb{3,5,9}+simd_min(col,rgb{46,42,38})*.46f+glow;
                else col=(col-106)*1.076f+106;
                if(&output==&terminal){
                    // Keep the live float sharp against the distant buildings.
                    rgb soft={};
                    for(int m=-2;m<=2;m++)for(int n=-2;n<=2;n++)
                        soft+=at(a+m*3,b+n*3).colour;
                    col=lerp(col,soft*.04f,.62f);
                }
                if(scale==16){
                    // Keep the focus on the end float. The apartments and
                    // foliage behind it lose definition at this focal length.
                    float focus=smooth(771,842,ray.range);
                    if(focus>0){
                        rgb blurred={};
                        for(int m=-2;m<=2;m++)for(int n=-2;n<=2;n++)
                            blurred+=at(a+m*4,b+n*4).colour;
                        col=lerp(col,blurred*.04f,focus*.9f);
                    }else{
                        float u=az*R-8901,v=el*R;
                        float shade=.82f+.18f*smooth(0,11,v);
                        if(afterDark){
                            // Warm pools from the sconces either side of the doors.
                            float glow=expf(-.089f*(sq(abs(u-1.6f)-3.24f)+sq(v-9.97f)));
                            col+=rgb{115,66,21}*glow+rgb{21,18,12}*expf(-.013f*sq(v-5));
                        }else{
                            col*=shade*(.91f+.16f*noise(a*.063f,b*.088f));
                            col+=rgb{11,9,5}*(noise(a*.65f,b*.91f)-.5f);
                        }
                    }
                }
                result+=col;
            }
            pixel(i,j)=park::encode(result*.25f+(worldHash(i,j)-.5f)*3.f);
        }
    }
    void reflection(int i){
        float a=(i+.5f)/scale;
        for(int j=0;j<water*scale;j++){
            float b=(j+.5f)/scale;
            float t=worldHash(i,j)-.5f;
            float w=.45f*noise(a*.42f,b*4.2f)+.31f*noise(a*1.29f,b*9.6f)+.24f*noise(a*.105f,b*1.73f)-.5f;
            float wind=noise(a*.86f,b*11.6f)-.5f;
            int x=clamp(i+int((w+.21f*t)*(.36f+.36f*b)*scale),0,width*scale-1);
            float row=b*(1.26f+4.8f*w+.46f*t)+wind*(2.f+.71f*b);
            int y=clamp(int(abs(row)*scale),0,high*scale-1);
            rgb reflection=__builtin_convertvector(pixel(x,y).xyz,rgb);
            float amount=scale==16?.86f-.56f*smooth(0,23,b):.68f-.43f*smooth(0,19,b);
            rgb waterColor=afterDark?rgb{21,30,46}:rgb{104,143,162};
            rgb c=lerp(waterColor,reflection,amount);
            if(afterDark)c+=simd_max(rgb{},reflection-59)*(.56f+.53f*t);
            c+=(wind*.55f+w+t*.12f)*(afterDark?19:scale==16?68:39);
            pixel(i,-1-j)=park::encode(c);
        }
    }
    void draw(){
        target=&depth;
        rng.seed(1616);
        city();architecture();forest();landmarks();marinas(&output==&terminal);canalMoorings();
        target=&panorama;
        auto q=dispatch_get_global_queue(QOS_CLASS_USER_INITIATED,0);
        dispatch_apply_f(width*scale,q,this,[](void* d,size_t i){static_cast<Reach*>(d)->column(i);});
        dispatch_apply_f(width*scale,q,this,[](void* d,size_t i){static_cast<Reach*>(d)->reflection(i);});
    }
};
// The live Kenmore dock and taxiing aircraft are composited in WebGL.
void terminalBank(){
    auto saved=rng;
    Reach(5196,256,84,44,12,0,afterDark?1536:0,terminal).draw();
    rng=saved;
}
void render(){
    terminalBank();
    auto saved=rng;
    int row=afterDark?1536:0;
    Reach(5392,2048,320,64,2,0,row).draw();
    Reach(7392,2048,320,64,2,0,row+768).draw();
    Reach(8838,128,42,22,16,afterDark?2048:0,3072).draw();
    rng=saved;
}
}
