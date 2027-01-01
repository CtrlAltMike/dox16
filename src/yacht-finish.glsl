uniform highp sampler3D probes;
uniform mat4 modelMatrix;
uniform vec3 gridLow,gridSpan;
uniform sampler2D woodGrain,fabric;
varying vec3 boatNormal;
// Orient the interpolated normal once per pixel. Flipping vertices on
// opposite sides of a silhouette creates a seam down a round tube.
vec3 facingNormal(){
   return normalize(boatNormal)*(dot(n,cameraPosition-world)<0.?-1.:1.);
}

vec3 yachtAtNight(vec3 c){
   vec3 n=facingNormal();
   vec3 color=c*vec3(.138,.174,.232);
   // Courtesy lights below the coamings and cool spill from the chartplotter.
   vec3 d=vec3(-3.62,1.9,sign(local.z)*.68)-local;
   float spot=(.35+.65*max(0.,dot(n,normalize(d))))/(1.+3.2*dot(d,d));
   vec3 screen=vec3(-3.61,2.65,-.019)-local;
   float glow=(.17+.83*max(0.,dot(n,normalize(screen))))/(1.+12.*dot(screen,screen));
   color+=(c+.13)*(vec3(.98,.628,.322)*spot+vec3(.255,.494,.62)*glow);
   // Let cabin light through the smoked acrylic, retaining reflections near the edge.
   if(abs(st.x+2.)<.25&&local.x> -1.98&&local.y>1.44){
     float pane=.37+.22*cos(2.82*local.x+1.17)+.28*smoothstep(1.63,1.92,local.y);
     color+=vec3(.88,.572,.276)*pane*(.75+.25*n.y);
   }
   return color;
}

// Materials share the boat's own frame. The teak, gelcoat tread and
// woven canvas remain registered while the hull heels and turns.
vec3 finishYacht(vec3 c,vec3 normal,vec3 r,float rim,float sun,float sparkle){
   float id=-st.x;
   vec3 n=facingNormal();
   float spread=smoothstep(.04,.86,length(fwidth(r)));
   float high=smoothstep(3.06,3.43,local.y);
   vec3 tc=(local+.072*n-gridLow)/gridSpan;
   vec4 field=mix(texture(probes,tc),vec4(.49,.52,.57,.96),high);
   float cavity=1.-smoothstep(.18,.91,field.w);
   vec2 uv=abs(n.y)>.7?local.zx:abs(n.z)>.72?local.yx:local.zy;
   float nap=texture2D(fabric,uv*3.6).r;
   if(abs(id-5.)<.25){
     float board=floor((local.z+.0405)/.081);
     vec2 at=uv*vec2(1.62,.54)+board*vec2(.31,.63);
     vec3 timber=texture2D(woodGrain,at).rgb;
     float fibre=texture2D(woodGrain,at*vec2(4.,1.47)).r;
     c*=.424+1.19*timber.g+.26*fibre;
     c+=.29*sparkle+.086*rim;
   }else if(abs(id-11.)<.25||abs(id-13.)<.25){
     c*=.28+.89*nap;
     c+=vec3(.061,.083,.098)*rim*(.52+nap);
     if(id>12.)c*=.9+.1*cos(local.x*536.+local.y*222.+local.z*398.)*
         (1.-smoothstep(.001,.006,length(fwidth(local))));
   }else if(abs(id-12.)<.25){
     // Diamond non-skid inset with polished margins alongside the rail.
     vec2 pattern=vec2(local.x+local.z,local.x-local.z)*639.;
     float relief=sin(pattern.x)*sin(pattern.y);
     float fine=1.-smoothstep(1.05,4.,length(fwidth(pattern)));
     float grip=smoothstep(.009,.018,abs(abs(local.z)-1.521));
     c*=.859+.098*nap-.065*grip+.057*relief*fine*grip;
     c+=.17*sparkle+.023*rim;
   }else if(abs(id-14.)<.25){
     // Follow the rim and curl the brushed nap around the grip. Whole
     // repeats keep the grain continuous where each angle wraps.
     vec2 wheel=local.yz-vec2(2.125,0.);
     vec2 grip=vec2(length(wheel)-.45,local.x+3.92);
     vec2 turn=vec2(atan(wheel.y,wheel.x),atan(grip.y,grip.x))/6.2831853;
     float brush=texture2D(fabric,turn*vec2(4.,1.)).r-.91;
     float grain=texture2D(fabric,turn*vec2(19.,1.)).r-.91;
     c=mix(c,paint*vec3(.77,.73,.69)*(1.+.17*normal.y),.48*(1.-sun));
     c*=1.+.78*brush+1.06*grain;
     c+=vec3(.105,.096,.081)*rim;
     // A recessed join with linen stitches on the inner, helm-facing
     // edge. Fade the thread before it shimmers at a distance.
     float across=1000.*dot(grip,vec2(.82,-.572));
     float along=turn.x*384.;
     float detail=(1.-smoothstep(.19,.55,fwidth(along)))*step(grip.y,0.);
     float groove=1.-smoothstep(.1,1.3,abs(across));
     float lace=fract(along-.109*across)-.5;
     float stitch=(1.-smoothstep(.045,.115,abs(lace)))*(1.-smoothstep(2.6,3.2,abs(across)));
     float hole=1.-smoothstep(.23,.95,length(vec2(7.36*lace,abs(across)-3.)));
     vec3 linen=c*vec3(.84,.77,.66)+.068*(1.-smoothstep(.0,.087,abs(lace+.025)));
     c*=1.-(.26*groove+.51*hole)*detail;
     c=mix(c,linen,stitch*detail);
   }else if(abs(id-15.)<.25){
     // Diffuse light reflected from the cockpit liner softens the
     // blue sky cast on the instrument housings under the dodger.
     vec3 bounce=paint*vec3(.91,.895,.86)*(.94+.12*normal.y);
     c=mix(c,bounce,.63*(1.-sun));
   }else if(abs(id-3.)<.25){
     // Steel reflects the shadow of the dodger as well as sky and water.
     float under=1.-smoothstep(.0,.42,max(abs(local.x+4.)-1.,abs(local.z)-1.19));
     float shade=under*smoothstep(.14,.52,r.y)*(1.-smoothstep(2.72,3.07,local.y));
     c*=.92-.56*shade;
     // Polished uprights catch the two light openings under the navy
     // canopy even where the rail itself is in direct shade.
     float window=1.-smoothstep(.08,.18+spread*.3,abs(abs(dot(r,modelMatrix[0].xyz))-.72));
     float rail=under*(1.-smoothstep(2.65,3.04,local.y))*(1.-smoothstep(.32,.68,abs(n.y)));
     c+=rail*vec3(.95,.93,.90)*(.092+.54*window*(1.-spread));
     c+=vec3(.41,.43,.41)*exp(-23.*abs(r.y+.032))+.11*rim;
     c=mix(c,vec3(.48,.53,.56)*(.82+.18*sun),.58*spread);
   }else if(abs(id-2.)<.25){
     c*=.85+.16*sun;
     c+=.052*rim;
   }else if(id< -1.5&&id> -3.5){
     float weave=texture2D(fabric,local.xy*2.1).g;
     c*=.8+.215*weave;
   }else if(abs(id-1.)<.25){
     c*=.93+.045*nap;
   }
   // The 3D field contains indirect light and local visibility only.
   // The live rig shadow is resolved separately above.
   vec3 fill=clamp(.53+field.rgb*1.01,vec3(.53),vec3(1.10));
   float sheltered=(1.-high)*(.88-.71*sun*max(normal.y,0.));
   c*=mix(vec3(1.),fill,sheltered)*(.99-.235*cavity);
   c+=vec3(.012,.016,.019)*(1.-high)*field.w;
   return c;
}
