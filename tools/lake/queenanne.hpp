// Adapt the roof profile to the long side of each surveyed lot. For
// multi-unit buildings keep the original footprint and work facade by facade.
namespace anne {
rgb paint(rgb body,float seed,bool small,bool floating){
    rgb siding[]={{79,106,118},{188,175,144},{253,249,230},{90,119,111},
        {178,87,60},{144,154,157},{242,224,179},{108,90,70},{230,229,221}};
    return small||floating?siding[int(seed*379)%9]:lerp(body,trim,.17f);
}
void cottage(const vector<vec>& ring,vec axis,float base,float h,float id,rgb wall,rgb roof,bool floating){
    vec side={-axis.y,axis.x,0};
    uv lo={1e5f,1e5f},hi=-lo;
    for(vec p:ring){
        uv pt={simd_dot(p,axis),simd_dot(p,side)};
        lo=simd_min(lo,pt);hi=simd_max(hi,pt);
    }
    vec center=axis*((lo.x+hi.x)*.5f)+side*((lo.y+hi.y)*.5f);
    float l=(hi.x-lo.x)*.485f,w=(hi.y-lo.y)*.484f;
    if(w>l){swap(w,l);swap(axis,side);}
    float rise=min((h-base)*.37f,w*(floating?.36f:.49f+.39f*fract(843*id)));
    float eave=h-rise;
    Facade f={wall,2.93f,2.67f+id,id,Facade::house};
    vec peak=center+up*h,sill=center+up*eave;
    vec r=axis*l,t=side*w;
    float hip=id>.69f?min(w*.75f,l*.55f):0;
    rgb ivory=trim*(id<.25f?.61f:1.15f);
    for(int s:{-1,1}){
        vec a=sill+s*r-t,b=a+2*t,c=peak+axis*(s*(l-hip));
        vec z=up*(eave-(floating?.65f:base-4));
        f.face(a-z,b-z,eave);
        f.face(b-z,b-r*2*s-z,eave);
        solid(a,b,c,c,hip?roof:wall*.79f);
        vec fascia=side*float(s)*(w+.49f);
        vec u=sill+fascia-up*.19f,v=axis*(l+.38f);
        vec rr=axis*(l-hip+(hip?0.f:.38f));
        rgb tile=roof*(simd_dot(fascia,vec{-.95f,-.3f,0})>0?1.36f:.68f);
        solid(u-v,u+v,peak+rr,peak-rr,tile);
        beam(u-v,u+v,.134f,ivory);
        beam(u-v-up*.18f,u+v-up*.18f,.094f,ink);
        if(!hip){
            vec edge=axis*(s*.21f);
            beam(a+edge,c+edge,.126f,ivory*.81f);
            beam(b+edge,c+edge,.126f,ivory*.81f);
            if(rise>1.38f){
                vec attic=sill+s*r+edge+up*(rise*.32f);
                box(attic-up*.4f,.85f,1.44f,.84f,ivory,axis);
                box(attic+edge-up*.35f,.86f,1.22f,.68f,afterDark&&id>.36f?gold*.62f:ink,axis);
            }
        }
    }
    if(id>.32f){
        vec chimney=sill+axis*l*.43f+side*.42f*w;
        box(chimney,.78f,.82f,rise+.71f,id>.65f?rgb{130,69,49}:roof,axis);
        box(chimney+up*(rise+.71f),1,1,.18f,ink,axis);
    }
    if(!floating&&eave>base+3.1f){
        // Lower shed roofs, white porch posts and entry stoops face the lake.
        vec out=abs(axis.x)>.7f?axis:side;
        if(out.x<0)out=-out;
        vec across={-out.y,out.x,0};
        float d=abs(axis.x)>.7f?l:w,level=max(base+.12f,eave-5.7f);
        vec a=center+out*d+up*level,v=across*(1.9f+id);
        vec b=a+out*1.55f;
        solid(a-v+up*2.83f,a+v+up*2.83f,b+v+up*2.36f,b-v+up*2.36f,roof);
        beam(b-v+up*2.36f,b+v+up*2.36f,.15f,ivory);
        for(int i:{-1,1})beam(b+i*v-up*1.33f,b+i*v+up*2.4f,.16f,ivory);
        box(b-out*.72f,1.6f,simd_length(v)*2,.24f,wall,out);
    }
}
void front(vec a,vec b,float base,float roof,Facade f){
    vec dir=simd_normalize(b-a),out={-dir.y,dir.x,0};
    float length=simd_length(b-a);
    if(simd_dot(out,a-vec{ox,oy,0})>0)out=-out;
    vec top={a.x,a.y,roof};
    rgb border=f.seed<.24f?ink:trim;
    beam(top+out*.35f,top+out*.35f+dir*length,.21f,border);
    int n=max(1,int(roundf(length/(5.9f+f.seed*2.34f))));
    float pitch=length/n;
    rgb accent=f.seed>.57f?rgb{108,65,44}:rgb{49,64,74};
    if(length>16){
        // Some blocks have a penthouse set back behind the parapet.
        float k=fract(109*f.seed);
        vec p=top+dir*length*(.29f+.41f*k)-out*1.94f;
        float width=length*(.2f+.27f*k);
        if(k>.42f){
            box(p,width,3.8f,2.13f,f.wall,dir);
            box(p+up*.29f+out*1.94f,width-.49f,.24f,1.48f,ink*1.66f,dir);
            box(p+up*2.13f,width+.64f,4.36f,.31f,border,dir);
        }
        for(float t=1;t<length;t+=7.1f){
            vec chimney=top+dir*t-out*.76f;
            box(chimney,.72f,.98f,1.52f*(t/length+k),accent,dir);
        }
    }
    for(int j=0;j<n;j++){
        vec mid=top+dir*((j+.5f)*pitch);
        float k=worldHash(int(f.seed*1841),j);
        vec v=dir*(.47f*pitch);
        float drop=roof-base+2;
        if(k<.29f&&length>14){
            // Project the living room bays forward of the recessed decks.
            vec face=mid+out*1.62f;
            Facade bay={lerp(f.wall,border,.42f),f.floor,2.12f,k,Facade::block};
            bay.face(face-v-up*drop,face+v-up*drop,roof);
            for(int s:{-1,1})solid(face+s*v,mid+s*v,mid+s*v-up*drop,face+s*v-up*drop,f.wall*.47f);
            box(face-out*.75f,pitch,2.12f,k*4+.34f,bay.wall,dir);
            if(k<.14f&&pitch<10){
                vec gable=face+up*(k*4+.34f)+out*.38f;
                solid(gable-v,gable+v,gable+up*1.71f,gable+up*1.71f,trim*.7f);
                for(int s:{1,-1})beam(gable+s*v,gable+up*1.71f,.19f,ink);
            }
        }else if(k<.81f){
            vec lip=mid+out*1.51f;
            if(f.seed<.43f)box(lip-out*.74f,pitch,1.68f,.35f,accent,dir);
            for(int s:{1,-1})beam(lip+s*v,lip+s*v-up*drop,.14f,border*.83f);
            for(float z=f.floor;z<drop;z+=f.floor){
                vec q=lip-up*z;
                box(q-out*.69f,pitch*.96f,1.6f,.21f,border,dir);
                solid(q-v,q+v,q+v+up*.91f,q-v+up*.91f,f.seed<.54f?rgb{49,65,71}:f.wall*.72f);
                beam(q-v+up,q+v+up,.072f,border);
                for(int i=-3;i<=3;i++)beam(q+v*(i/4.f),q+v*(i/4.f)+up,.047f,ink);
                float use=worldHash(j,int(z*3));
                if(use>.59f)box(q-v*.71f+up*.72f,1.1f,.49f,.52f,rgb{56,86,48},dir);
                if(use<.23f){
                    vec e=q+up*2.16f;
                    solid(e-v,e+v,e+v-out*1.58f+up*.58f,e-v-out*1.58f+up*.58f,accent);
                    beam(e-v,e+v,.12f,accent);
                }
            }
        }else{
            for(int s:{-1,1})beam(mid+s*v+out*.22f,mid+s*v+out*.22f-up*drop,.29f,accent);
        }
    }
}
}
