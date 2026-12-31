// Three seashore prints for the linen cushions. Use the same fabric lighting
// as the stitched upholstery, with UVs sewn to the two curved pillow faces.
export function textilePrint(){
 const canvas=document.createElement('canvas');
 canvas.width=1536;canvas.height=512;
 const g=canvas.getContext('2d');
 const dark='#205362',blue='#388593',aqua='#69a6a1',pale='#a9c1ac',paper='#f1e4c8';
 g.fillStyle=paper;g.fillRect(0,0,1536,512);
 const oval=(x,y,w,h,angle,c)=>{
   g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,angle,0,Math.PI*2);g.fill();
 };
 function draw(d,c){
   g.fillStyle=c;g.fill(new Path2D(d));
 }
 for(let k=0;k<3;k++){
   g.save();g.translate(k*512,0);
   g.lineWidth=2;
   for(let i=0;i<26;i++){
     g.strokeStyle='#916e452c';g.beginPath();
     for(let x=0;x<=512;x+=4)g.lineTo(x,i*21+7*Math.sin(x/39+i*.13));
     g.stroke();
   }
   g.fillStyle='#966a42a6';g.font='italic 22px Georgia';g.fillText('Puget Sound',192,450);
   g.translate(256,242);g.rotate(-.41);
   if(!k){
     for(const s of [-1,1]){
       oval(39,s*110,44,117,s*.49,blue);oval(-111,s*77,66,29,-s*.66,aqua);
     }
     oval(157,0,58,35,.01,blue);oval(176,-17,7,6,0,dark);
     oval(0,0,151,111,0,dark);oval(0,0,142,102,0,pale);
     for(let i=0;i<10;i++){
       const a=i*Math.PI/5;oval(100*Math.cos(a),69*Math.sin(a),29,27,a,i%2?blue:aqua);
     }
     for(let j=-1;j<=1;j++)oval(49*j,0,23,36,0,blue);
   }else if(k===1){
     draw('M-206 20 Q-178 -99 -40 -67 Q128 -41 154 22 Q172 -27 222 -32 Q217 6 182 32 Q209 38 214 96 Q180 93 150 52 Q-103 148 -206 20',blue);
     draw('M-201 26 Q-87 76 124 46 Q-83 163 -201 26',pale);
     draw('M-40 30 Q-14 58 43 140 Q-60 96 -90 25',dark);
     oval(-142,-7,7,7,0,dark);
     for(const s of [-1,1])draw('M-77 -63 Q-88 -162 '+(-67+69*s)+' -164 Q-89 -196 -77 -63',aqua);
   }else{
     // Eight curled arms radiate out from a small mantle.
     for(let i=0;i<8;i++){
       g.save();g.rotate(i*Math.PI/4);
       draw('M-24 29 C-99 145 94 119 21 194 C-26 234 -36 153 -11 165 C-31 173 -12 202 14 184 C54 140 -126 172 -47 9',i%2?dark:blue);
       for(let j=0;j<6;j++)oval(-59+j*j*2,68+12*j,3,4,0,pale);
       g.restore();
     }
     oval(-8,-19,69,91,.25,blue);oval(35,-5,17,18,0,paper);oval(40,-5,9,11,0,dark);
   }
   g.restore();
 }
 return canvas;
}
