// The lines on the page also supply the accessible text for the reader.
const lines=[
  'Dear Tooth Fairy,',
  'Thank you for the $1 you',
  'left under my pillow!',
  "I don't want to be rude,",
  'but I think $1 is a little low.',
  'My friend got $5 for her tooth',
  'and my other friend got $20!',
  'Could you please check again?',
  'P.S. I brushed',
  'both sides!'
];
export const fairyMessage=lines.join(' ');

// Small, mostly unjoined printing. Each letter has a pencil path and
// an advance. The writer wanders a little on either side of the ruling.
const alphabet={
 ' ':[11],',':[8,'M4 28q2 4-3 10'],'.':[8,'M4 28l-.4 1.5'],"'":[7,'M4 2l-1 7'],
 '!':[9,'M5 0Q4 12 4 21M4 28l.3 1.5'],
 '?':[18,'M1 7C5-4 20 0 15 9C13 13 7 12 8 21M8 28l.3 1'],
 '$':[19,'M16 7C10-1 0 6 3 12C6 17 18 13 16 22Q13 31 2 25M10 1L9 33'],
 1:[15,'M2 8L9 1Q8 15 9 29M2 29L14 29'],
 2:[20,'M2 8C3-2 19-1 16 8Q15 14 2 28L18 28'],
 5:[19,'M16 2L4 2L3 14C20 6 22 32 5 28L2 26'],
 0:[21,'M10 2C0 1-1 29 9 29C21 31 22 1 9 2'],
 C:[23,'M20 5C14-4 1 4 2 17C2 31 15 32 21 25'],
 D:[24,'M3 2L4 29M3 2C27-1 29 30 3 29'],
 F:[19,'M3 29Q2 17 3 2L18 2M3 15L14 14'],
 I:[14,'M2 2L13 2M8 2L7 29M1 29L13 28'],
 M:[29,'M2 29L3 2L15 19L25 1L26 29'],
 P:[20,'M3 30L3 2C24-2 22 17 4 16'],
 S:[21,'M18 4C9-4-4 7 6 13C10 16 22 15 18 24Q12 33 2 26'],
 T:[22,'M1 2Q9 1 21 2M11 2L12 29'],
 a:[18,'M15 14C6 4-3 25 5 28Q12 30 15 19M15 11Q14 21 16 29'],
 b:[18,'M3 0L3 29M3 17C9 5 20 12 15 23Q12 30 3 28'],
 c:[16,'M14 13C7 6-2 20 4 27Q8 31 14 26'],
 d:[18,'M14 15C10 6 0 15 3 24Q6 33 15 25M15 1L15 29'],
 e:[18,'M3 21Q9 21 15 18C15 4-1 11 3 24Q6 33 16 26'],
 f:[13,'M13 4C7-3 4 4 5 12L6 30M1 14L11 13'],
 g:[18,'M15 14C7 5-2 21 4 26Q11 31 15 19M15 12C13 24 21 44 3 37'],
 h:[18,'M3 1L3 29M3 18Q16 1 15 20L16 29'],
 i:[7,'M3 12L4 29M3 4l.4 1'],
 k:[17,'M3 1L3 29M15 11L4 21L16 29'],
 l:[8,'M3 1Q3 17 4 29'],
 m:[26,'M2 12L3 29M3 18Q13 4 13 18L13 29M13 17Q24 4 23 19L24 29'],
 n:[18,'M3 12L3 29M3 19C8 8 16 8 15 20L16 29'],
 o:[18,'M10 11C0 10-1 29 9 29C18 29 18 11 9 11'],
 p:[18,'M2 12L3 39M3 17C8 6 19 11 15 23Q12 30 3 27'],
 r:[14,'M2 11L3 29M3 20Q6 9 13 12'],
 s:[15,'M13 13C7 7-3 16 7 20C19 23 11 33 2 27'],
 t:[13,'M6 4L6 25Q7 31 12 27M1 13L12 12'],
 u:[18,'M2 11Q0 38 15 24M15 11Q14 23 16 29'],
 w:[25,'M1 11Q3 22 6 29L12 16L18 29Q21 22 23 10'],
 y:[17,'M2 11L9 27M16 11L4 39']
};

export function fairyPaper(){
 const canvas=document.createElement('canvas');
 canvas.width=1800;canvas.height=2160;
 const c=canvas.getContext('2d');
 let seed=1805;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5;
 c.scale(2,2);
 c.lineCap=c.lineJoin='round';
 const paper=c.createLinearGradient(0,0,170,1080);
 paper.addColorStop(0,'#fffdf2');paper.addColorStop(.58,'#fffbee');paper.addColorStop(1,'#f9f1df');
 c.fillStyle=paper;c.fillRect(0,0,900,1080);
 const draw=(d,color,width,fill)=>{
   const path=new Path2D(d);
   if(fill){c.fillStyle=fill;c.fill(path)}
   c.strokeStyle=color;c.lineWidth=width;c.stroke(path);
 };
 for(let y=133;y<1080;y+=84)draw('M0 '+y+'h900','#b1d3de',1.65);
 draw('M82 0L82 1080','#edb5b5',2);
 // A faint horizontal crease from folding the note in half.
 const fold=c.createLinearGradient(0,526,0,559);
 for(const [p,color] of [[0,'#936a3800'],[.45,'#936a3817'],[.52,'#ffffffb0'],[1,'#ffffff00']])fold.addColorStop(p,color);
 c.fillStyle=fold;c.fillRect(0,526,900,33);
 const ink='#433773',pink='#cb416c';
 for(const [i,line] of lines.entries()){
   const x=i>=8?410:109+random()*10,y=128+i*84+(i>=8?34:0);
   const width=[...line].reduce((w,ch)=>w+alphabet[ch][0]+2,0);
   const scale=Math.min(i===0?2.05:1.62,(866-x)/width);
   c.save();c.translate(x,y);c.rotate(i===0?-.019:i>=8?-.043:random()*.019);
   for(const ch of line){
     const [advance,path]=alphabet[ch];
     if(path){
       c.save();
       c.translate(0,random()*8);
       c.rotate(random()*.15);
       c.transform(scale*(1+random()*.1),0,random()*.16,Math.max(1.48,scale)*(1+random()*.18),0,0);
       c.translate(0,-29);
       draw(path,ink,2.54+random()*.72);
       c.restore();
     }
     c.translate((advance+2+random()*1.4)*scale,0);
   }
   c.restore();
 }
 // Colored pencil doodles around the letter.
 function heart(x,y,r,angle){
   c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r);
   draw('M0 28C-8 18-40-6-23-20Q-9-30 0-10C11-39 48-17 12 15Z',pink,4,'#f9aeb9');
   draw('M-18-9q1-7 6-6','#fff6e5',4);
   c.restore();
 }
 function star(x,y,r){
   c.save();c.translate(x,y);c.scale(r,r);
   draw('M1-24L7-7L24-5L10 5L14 20L0 11L-14 22L-10 5L-22-5L-5-7Z','#da8c25',3.3,'#ffda54');
   c.restore();
 }
 heart(778,98,1.04,-.18);heart(842,81,.65,.33);
 star(157,845,.68);star(344,1003,.5);heart(731,953,.9,.2);
 c.save();c.translate(238,906);c.rotate(-.13);
 const wing='#5394aa';
 draw('M-46 6C-165-104-144-4-99 4C-146 8-111 64-58 38M48 6C163-111 144-5 99 2C143 7 106 58 58 34',wing,4.7,'#c2ebef');
 draw('M-102-16L-67 10L-97 19M102-17L70 9L98 17',wing,3.3);
 draw('M-1-51C-58-80-91-37-62 25C-50 47-50 90-33 90C-13 88-15 36 0 36C17 37 11 93 33 88C53 85 48 46 65 9C86-39 58-78-1-51Z',ink,5,'#fffefd');
 draw('M-28-9l.5 5M28-10l.5 5',ink,8);
 draw('M-11 6Q0 23 12 5',ink,4);
 draw('M-45 5l8 1M38 4l7-1','#f397a1',9);
 draw('M-35-52L-50-91L-15-72L-6-106L13-76L37-94L29-53Z','#cf8029',4.4,'#ffdc62');
 draw('M73 37L125-62',ink,4);
 star(128,-69,1.12);
 c.restore();
 // Break up flat fills and pencil edges with fine paper grain.
 const pixels=c.getImageData(0,0,canvas.width,canvas.height),data=pixels.data;
 for(let i=0;i<data.length;i+=4){
   const noise=random()*(data[i]<190?46:15);
   data[i]+=noise;data[i+1]+=noise;data[i+2]+=noise;
 }
 c.putImageData(pixels,0,0);
 return canvas;
}
