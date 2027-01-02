// Bake the photographed print onto the four moving paper surfaces.
// Run from the project root with node tools/card-textures.mjs path/to/IMG_0179.JPG path/to/IMG_0177.JPG
// ImageMagick handles file formats. Only the printed faces go into the tour.
import {execFileSync} from 'node:child_process';
const magick=(args,input)=>execFileSync('magick',args,{input,maxBuffer:64*1024*1024});
const src=magick([process.argv[2],'-auto-orient','-colorspace','sRGB','-resize','2752x3669!',
 '-crop','2752x2100+0+1150','+repage','-depth','8','rgb:-']);
const dest='docs/assets/textures/';
const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
const mix=(a,b,t)=>a.map((c,i)=>c+(b[i]-c)*t);
const smooth=t=>clamp(t)**2*(3-2*clamp(t));
function sample(x,y){
 const u=clamp(2*x,0,2750),v=clamp(2*y,0,2098);
 const a=u%1,b=v%1,i=3*(Math.floor(v)*2752+Math.floor(u));
 return [i,i+1,i+2].map(j=>(src[j]*(1-a)+src[j+3]*a)*(1-b)+(src[j+8256]*(1-a)+src[j+8259]*a)*b);
}

// Die lines measured in a half-resolution proof of the open card.
function die(path){
 const bytes=magick(['-size','2752x2100','xc:black','-fill','white','-draw',
   "scale 2,2 path '"+path+"'","-depth","8","gray:-"]);
 return (x,y)=>x<0||x>1375||y<0||y>1049?0:bytes[Math.round(y*2)*2752+Math.round(x*2)]/255;
}
const flap=die(`M266 829 L690 568 1154 786 1146 803
 Q1118 800 1114 823 C1106 851 1109 874 1091 882 Q1050 899 1003 912
 C993 914 994 956 924 951 Q911 949 904 962 Q831 1076 704 992
 C655 969 643 1031 593 1037 Q558 1036 502 1009 Q425 1022 405 1005
 C360 970 380 908 368 907 Q318 917 281 851 Z`);
const yoda=die(`M131 413 Q122 395 160 399 C178 403 174 390 229 387
 Q242 389 243 373 Q250 358 271 373 C294 395 295 369 319 374
 Q334 375 350 372 Q384 350 422 342 L443 345 Q504 334 477 362
 Q481 370 494 376 L505 390 492 432 Q514 450 494 460 Q470 472 466 458
 Q450 468 429 472 Q401 478 429 498 Q446 497 448 509 L428 550
 C385 581 306 612 213 611 Q182 611 201 574 C234 517 229 526 185 535
 Q152 537 142 491 Q128 487 133 476 C135 451 114 462 150 445 Q158 428 131 413 Z`);
const cast=die(`M224 782 Q240 762 230 733 Q237 722 230 710 L232 686
 Q206 698 211 613 L239 555 289 424 336 373 Q343 343 351 345
 Q383 351 414 341 Q422 339 425 339 Q443 275 490 296 Q519 307 526 391
 Q553 370 574 388 Q595 402 606 377 C616 357 646 337 670 350
 C679 357 694 352 724 371 L723 303 742 306 L763 271
 C771 244 788 249 807 261 Q834 259 835 287 Q836 319 848 314 L862 316
 C877 275 942 293 972 322 Q1001 317 1002 338 Q1020 397 956 394
 L941 401 Q960 435 989 430 L1048 403 Q1105 407 1086 430
 C1068 444 1088 455 1063 460 Q1070 490 1091 493 Q1108 499 1107 512
 Q1140 536 1144 564 Q1144 570 1156 571 Q1174 575 1171 595
 Q1176 610 1165 623 L1157 655 1173 670 1147 801 692 597 281 851 Z`);

// From a unit sheet to four photographed corners (pinhole projection).
function project([a,b],[c,d],[e,f],[g,h]){
 const x=c-e,y=d-f,z=g-e,w=h-f,p=a-c+e-g,q=b-d+f-h;
 const r=(p*w-q*z)/(x*w-y*z),s=(q*x-p*y)/(x*w-y*z);
 return (u,v)=>{
   const t=1+r*u+s*v;
   return [(a+((1+r)*c-a)*u+((1+s)*g-a)*v)/t,
           (b+((1+r)*d-b)*u+((1+s)*h-b)*v)/t];
 };
}
const sky=[project([-42,170],[645,16],[691,571],[241,814]),
           project([645,16],[1335,75],[1186,752],[691,571])];
const people=[project([54,297],[657,145],[693,596],[280,850]),
              project([657,145],[1276,216],[1147,802],[693,596])];
const paper=[project([280,850],[693,596],[705,1040],[328,1205]),
             project([693,596],[1147,802],[1090,1205],[705,1040])];
const shadow=die(`M392 0 H754 L741 60 Q724 62 722 84 Q706 92 713 112
 Q684 112 675 125 Q651 95 618 122 L606 62 545 78 468 81 415 69 Z`);
// Carry the edge colours a short way under the raised figures. Never
// project a second copy of a foreground silhouette onto the sheet behind it.
const hem=die(`M102 332 Q131 500 228 515 Q353 514 380 333 Z
 M574 273 Q575 300 609 360 L585 424 Q687 505 730 411 L738 272 Z
 M962 294 Q998 378 1060 391 L1063 467 1118 501 1106 369 Z`);
const horizon=Array.from({length:1377},(_,x)=>{
 for(let y=240;y<730;y++)if(cast(x,y)||yoda(x,y))return y-5;
 return 724;
});

function background(x,y){
 // The spine and upper corners were held from above. Extend just the
 // blue stock to those edges, and under the die-cut insert for parallax.
 const blue=mix([32,92,122],[43,112,139],smooth(y/340));
 const sand=smooth((y-385-Math.abs(655-x)*.31)/130);
 const blank=mix(blue,[249,230,199],sand);
 if(x<2||x<.384*(y-215)+14||shadow(x,y)||y<176-.212*x||y<53&&x>575&&x<746)return blank;
 const limit=horizon[Math.round(x)];
 if(y>=limit){
   if(!hem(x,y))return blank;
   if(x<380)return mix([197,176,147],[141,119,99],smooth((y-365)/125));
   if(x<740)return mix([114,59,38],[85,46,29],smooth((y-341)/130));
   return [219,204,181];
 }
 const ink=sample(x,y);
 const sky=smooth((ink[2]-ink[0]-16)/35);
 const edge=sky>0||ink[0]<ink[2]?smooth((226-y-.24*x)/60):0;
 const fill=Math.max(edge,sky,smooth((y-410-Math.abs(655-x)*.36)/100));
 const col=mix(ink,blank,fill);
 if(hem(x,y)&&y>limit-25){
   const under=x<380?[197,176,147]:x<740?[114,59,38]:[219,204,181];
   return mix(col,under,smooth(1+(y-limit)/25));
 }
 return col;
}

const width=2048,height=3008;
const atlas=Buffer.alloc(width*height*4);
function panel(offset,rows,maps,pixel){
 for(let j=0;j<rows;j++)for(let i=0;i<width;i++){
   const [x,y]=maps[i<1024?0:1]((i%1024+.5)/1024,(j+.5)/rows);
   const rgba=pixel(x,y);
   const pos=4*((offset+j)*width+i);
   for(let k=0;k<4;k++)atlas[pos+k]=clamp(Math.round(rgba[k]??255),0,255);
 }
}
panel(0,1216,sky,background);
panel(1216,976,people,(x,y)=>{
 if(!cast(x,y))return [0,0,0,0];
 if(yoda(x,y))return [34,97,123,255];
 return [...sample(x,y),255];
});
panel(2192,816,paper,(x,y)=>flap(x,y)?[...sample(x,y),flap(x,y)*255]:[0,0,0,0]);
// The jumping figure is on a second, smaller stand-off.
const figureSize=864;
const figure=Buffer.alloc(figureSize*576*4);
for(let j=0;j<576;j++)for(let i=0;i<figureSize;i++){
 const [x,y]=people[0]((i/figureSize*96-10)/114, (j/576*80+10)/130);
 figure.set([...sample(x,y),yoda(x,y)*255],4*(j*figureSize+i));
}
const write=(pixels,w,h,file)=>magick(['-size',w+'x'+h,'-depth','8','rgba:-','-strip','-quality','93',dest+file],pixels);
write(atlas,width,height,'card-stock.webp');
write(figure,figureSize,576,'card-pop.webp');

// Project just the front sheet of the closed card onto its 5 x 7 inch face.
magick([process.argv[3],'-auto-orient','-colorspace','sRGB','-resize','2752x3669!',
 '-define','distort:viewport=1024x1440+0+0','-distort','Perspective',
 '282,677 0,0 2149,771 1023,0 1750,2641 1023,1439 558,2541 0,1439',
 '+repage','-strip','-quality','90',dest+'card-cover.jpg']);
