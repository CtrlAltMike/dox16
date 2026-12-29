// Contemporary pages use original miniatures drawn for this tour.
// No imagery from the photographed albums or modern USPS designs is used.
const cache=new Map();
export function illustration(id,[subject,value,,,ratio]){
 if(cache.has(id))return cache.get(id);
 const sheet=document.createElement('canvas');
 const w=Math.round(500*ratio),h=500;
 sheet.width=w;sheet.height=h;
 const c=sheet.getContext('2d');
 let seed=id;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const ink='#192f40',ivory='#fff5da';
 function rect(x,y,W,H,color){c.fillStyle=color;c.fillRect(x,y,W,H)}
 function disc(x,y,r,color){
   c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
 }
 function shape(d,color){c.fillStyle=color;c.fill(new Path2D(d))}
 function sky(...tones){
   const g=c.createLinearGradient(0,0,0,460);
   tones.forEach((t,i)=>g.addColorStop(i/(tones.length-1),t));rect(0,0,w,h,g);
 }
 function line(s,x,y,size,color,font='Georgia',pos='left',limit=w-60){
   c.textAlign=pos;c.fillStyle=color;c.font='bold '+size+'px '+font;
   c.fillText(s,x,y,limit);
 }
 function ridge(y,scale,color,rough=1){
   let path='M0 500',v=rand()*90,a=0;
   for(let x=0;x<w+6;x+=5){
     a=.8*a+rand()*rough*6-rough*3;
     path+=' L'+x+' '+(y+scale*(.46*Math.sin(x/82+v)+.28*Math.sin(x/28+v*2)+.14*Math.sin(x/12+v))+a);
   }
   shape(path+' V500Z',color);
 }
 function tree(x,y,n,color){
   rect(x-n*.016,y-n,n*.032,n,color);
   for(let i=0;i<8;i++){
     const u=y-n+n*i*.104,r=n*(.055+i*.02);
     shape('M'+x+' '+(u-.09*n)+'l'+r+' '+.21*n+' -'+r+' -'+.02*n+' -'+r+' '+.02*n+'Z',color);
   }
 }
 function globe(){
   sky('#060d21','#1f3154','#5c7088');
   for(let i=0;i<620;i++)disc(w*rand(),rand()*h,rand()**3*1.6,'#fff9');
   const colors=['#d1c6be','#b6a495','#ffc872','#eee1c0','#cc6039','#d29263','#edd18d','#63d6dc','#4a77ed','#cab294'];
   const x=id===500?497:384,y=id===500?372:221,r=id===500?248:id===506?111:154;
   const ring=()=>{c.beginPath();c.ellipse(x,y,244,42,-.32,0,Math.PI*2);c.strokeStyle='#ebd3a9';c.lineWidth=21;c.stroke();c.lineWidth=4;c.strokeStyle='#9b8560';c.stroke()};
   if(id===506)ring();
   c.save();disc(x,y,r,colors[id-500]);c.clip();
   if([500,501,503,509].includes(id)){
     for(let i=0;i<740;i++){
       const a=x+(rand()-.5)*345,b=y+(rand()-.5)*335,radius=rand()**4*17+.8;
       disc(a,b,radius,'#fff3');disc(a-1,b+2,radius,'#10051136');
     }
   }else{
     for(let i=0;i<74;i++){
       const b=y+(rand()-.5)*340;
       shape('M148 '+b+' q92 -24 209 1 t202 -6 v'+(rand()**3*17)+' Q292 '+(b+9)+' 148 '+b,rand()>.5?'#94422932':'#ffffff33');
     }
   }
   const sun=c.createRadialGradient(x-89,y-81,10,x-53,y-42,r+65);
   sun.addColorStop(0,'#fff7');sun.addColorStop(.46,'#fff0');sun.addColorStop(.82,'#08051bba');sun.addColorStop(1,'#0a0c1e');
   disc(x,y,r,sun);c.restore();
   if(id===506){c.save();c.clip(new Path2D('M100 319L679 130V425H100Z'));ring();c.restore()}
   if(id===500){
     disc(105,124,44,'#7ecff3');disc(119,133,40,'#10233c');
     shape('M410 94H458V113H410Z M448 96H522V112H448Z M462 96V63H501V96Z','#e4c581');
     shape('M419 111L400 149H406L426 111Z M510 110L541 138H535L503 110Z',ivory);
     line('XX',69,360,96,'#ffda92');return;
   }
   if(id===509)return;
   c.save();c.translate(147,id%2?279:145);c.rotate(.28*(id%5-2));
   for(const p of [-89,17]){
     rect(p,0,74,29,'#cfdfdf');
     for(let i=0;i<8;i++)rect(p+2+9*i,2,7.5,25,'#385fa0');
   }
   rect(-18,-5,36,38,'#cb8944');rect(-13,0,19,30,'#fece6e');
   shape('M-42 -32Q0 19 42 -32Z','#d5d8d5');rect(-2,-54,4,32,'#eef0df');c.restore();
 }
 function coast(){
   const k=id-510,x=[194,190,229,130,202][k],y=[158,190,110,176,196][k];
   sky(['#2585b8','#52638a','#829dc0','#28849c','#736c91'][k],'#ffe4ae','#add4db');
   disc(88+k*44,134,54,'#fff0bb');
   ridge(282,36,'#636d81');rect(0,288,w,160,'#256680');
   for(let i=0;i<172;i++)rect(rand()*w,rand()*125+286,rand()*46,rand()*2,'#f8fcff88');
   ridge(331,41,'#67675a');ridge(355,40,'#203c49');
   c.save();c.translate(x,y);const d=323-y,r=k===1?55:k===4?72:36;
   shape('M-21 0H21L'+r+' '+d+' H-'+r+'Z','#fff8dc');
   shape('M4 0H21L'+r+' '+d+' H6Z','#a0aab0');
   for(let j=30;j<d-10;j+=38)rect(-1,j,8,15,ink);
   rect(-25,-38,50,38,ink);rect(-16,-33,30,20,'#ffd179');
   rect(-33,-6,66,9,ink);shape('M-33 -37L0 -61L33 -37Z',k===0?'#b6382c':ink);
   rect(-2,-71,4,23,ink);c.restore();
   rect(x-77,272,54,50,ivory);shape('M'+(x-87)+' 275l34 -27 36 27Z','#984633');
   for(let i=0;i<48;i++){
     const p=rand()*w;
     if(k>0&&k<4&&Math.abs(p-x)>85)tree(p,370,rand()*128+44,i%2?ink:'#205058');
   }
   ridge(393,15,ink);
 }
 function park(){
   const k=id-515;
   const warm=k>=3,dark=warm?'#542e4a':'#183444';
   sky(['#2e7b95','#16355f','#78adc3','#6f4573','#397cc6','#a43455'][k],warm?'#ffd383':'#c3e3e5','#fff3cf');
   disc(111+77*k,130,58,'#fff0b7');
   ridge(224,68,warm?'#d48054':'#7199ae');
   ridge(256,51,warm?'#a95848':'#42738a');
   if(k===1){
     shape('M0 305L127 226 202 205 299 123 326 112 350 79 410 85 448 121 520 199 690 315Z','#416484');
     shape('M124 231L296 120 320 116 350 79 410 85 463 149 516 199 433 139 460 187 392 147 412 197 364 137 289 221 319 149 216 240 243 183Z','#fffef3');
   }
   if(k===2){
     shape('M0 216L78 143 117 184 218 69 281 153 320 130 416 226 518 110 611 165 690 88V334H0Z','#fff5ed');
     ridge(212,46,'#92c7d8');ridge(264,34,'#367690');
   }
   if(k===3){
     shape('M0 200H170L218 257H291L324 342H0Z M460 318L508 201H556L561 178H690V362Z','#c45433');
     shape('M0 243H202L218 257H0Z M500 220H690V245H495Z','#ffb560');
   }
   if(k===4)shape('M40 326L115 124 149 105 285 77 406 76 468 155 540 326H419Q257 -46 143 326Z','#b44827');
   if(!warm){
     rect(0,285,w,130,'#529ea6');
     for(let j=0;j<390;j++)rect(rand()*w,rand()*120+289,rand()*64,1.3,'#fffcdf77');
   }
   ridge(355,55,warm?'#963f35':'#225564');
   if(k===2){
     shape('M0 284L53 302 94 281 194 305 355 347 376 392H0Z','#c5e9e8');
     shape('M430 288L501 313 523 260 631 311 690 290V414H523Z','#9ad8e0');
   }
   if(k===0||k===1)for(let j=0;j<80;j++){
     const p=rand()*w;tree(p,400,rand()*Math.abs(p-332)*.63+21,dark);
   }
   ridge(391,39,dark);
 }
 function highway(){
   const k=id-521;
   sky(['#3478a0','#516b8d','#1c7292','#167885','#754263','#00a2a0','#1c618e','#824e75'][k],'#ffcf8b','#ed7051');
   disc(550-44*k,171,58,'#fff1b0');
   ridge(243,k<4?20:86,'#b45943');ridge(270,28,'#804443');
   rect(0,278,w,153,k<4?'#a19752':'#dc8348');
   if(k===1){
     shape('M152 272 C230 -30 426 -30 508 272 H478 C420 -2 242 -2 183 272Z','#fff0c3');
     for(let j=0;j<46;j++){
       const height=20+rand()*100;
       rect(j*16,278-height,15,height,ink);
     }
   }
   if(k===6){
     shape('M0 280L120 207L135 122H194L239 265H415L470 173H552L608 275Z','#944036');
   }
   if(k===7)rect(0,254,370,170,'#327788');
   const flipped=k%2;
   c.save();
   if(flipped){c.translate(w,0);c.scale(-1,1)}
   shape('M0 412Q400 347 374 316T343 277H361Q402 283 450 317T405 415Z','#fff0b3');
   shape('M0 412Q419 347 378 316T347 277H357Q398 283 440 317T396 415Z','#313a47');
   shape('M174 407Q441 338 398 313Q470 345 212 407Z','#ffc64c');
   for(let j=1;j<13;j++){
     const d=j*j*.93,p=461+d*1.4;
     rect(p,277-d*.95,d*.049,d*1.57,ink);rect(p-.13*d,277-.77*d,d*.31,d*.046,ink);
   }
   c.restore();
   if(k===2||k===4){
     const x=k===2?547:120;
     rect(x-20,179,40,152,'#efcc86');
     shape('M'+(x-65)+' 78h130v108h-130Z','#b63130');
     line(k===2?'GAS':'CAFÉ',x,150,42,ivory,'Arial','center');
   }
   if(k===3||k===5){
     c.save();c.translate(k===3?184:148,146);c.rotate(-.14);
     rect(-11,15,22,212,ink);rect(-109,-47,218,97,'#473044');
     c.strokeStyle='#efad5e';c.lineWidth=5;c.strokeRect(-104,-42,208,87);
     line(k===3?'MOTEL':'DINER',0,21,50,'#ffcab8','Arial','center');
     c.restore();
   }
   if(k===7){
     for(const [x,y] of [[117,94],[220,144]]){
       rect(x,y,12,380-y,ink);
       for(let j=0;j<8;j++){
         c.save();c.translate(x+6,y);c.rotate(j*.76);
         shape('M0 0Q37 -46 92 15Q30 -8 0 0Z',ink);c.restore();
       }
     }
   }
   c.save();c.translate(flipped?542:135,k>1?263:166);if(k>1)c.scale(.63,.63);rect(-8,0,16,204,ink);
   shape('M-92 -62L-65 -92Q-36 -78 0 -94Q36 -78 65 -92L92 -62Q74 -34 83 6Q101 68 0 99Q-101 68 -83 6Q-74 -34 -92 -62Z','#fff4ce');
   line('R O U T E',0,-40,23,ink,'Arial','center');rect(-73,-30,146,4,ink);
   line('66',0,56,98,ink,'Arial','center');c.restore();
 }
 rect(0,0,w,h,'#fdfbed');
 c.save();c.beginPath();c.rect(18,18,w-36,h-36);c.clip();
 if(id<510)globe();else if(id<515)coast();else if(id<521)park();else highway();
 const title=id>=521?subject.replace(' · ','   /   '):subject.split(' · ')[0];
 rect(0,406,w,h,ink);rect(0,406,w,3,'#dda95a');
 line(title,31,454,34,ivory,'Georgia','left',w*.58);
 line('USA  '+value, w-32,454,25,ivory,'Arial','right',w*.28);
 c.restore();
 // Fine, repeatable print grain and punched edges.
 const paper=c.getImageData(0,0,w,h),p=paper.data;
 for(let i=0;i<p.length;i+=4){
   const grain=(rand()-.5)*18+(rand()-.5)*11;
   p[i]+=grain;p[i+1]+=grain;p[i+2]+=grain;
 }
 c.putImageData(paper,0,0);
 c.globalCompositeOperation='destination-out';
 for(let j=0;j<w;j+=15){disc(j,0,4.8,ink);disc(j,h,4.8,ink)}
 for(let j=0;j<h;j+=15){disc(0,j,4.8,ink);disc(w,j,4.8,ink)}
 const uri=sheet.toDataURL('image/webp',.91);
 cache.set(id,uri);
 return uri;
}
