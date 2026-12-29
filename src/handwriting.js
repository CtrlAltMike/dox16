// Each path is a continuous pen stroke. Coordinates are tenths of a
// millimetre on the 100 × 114 mm sheet, starting at the upper left.
export const message='Merry Christmas! :-) Love, Dad';
export const dadSignature=[
  'M566 888 Q595 819 628 741',
  'M567 781 C585 731 723 700 713 772 C700 863 560 925 546 881 Q543 869 569 862',
  'M762 816 C747 794 703 829 695 860 C686 900 739 850 767 804 Q715 930 809 832',
  'M851 811 C828 790 779 853 796 869 C824 893 925 687 894 704 C876 717 813 894 862 861 Q887 842 902 819'
];
const strokes=[
  // Merry
  'M211 224 C183 241 211 264 245 228 C282 189 306 120 311 133 C319 147 262 311 251 304 C244 299 350 144 381 147 C402 149 335 295 347 289 Q421 163 459 139 C476 128 464 159 452 185 C418 258 401 346 464 275',
  'M454 287 C478 275 519 230 493 231 C462 229 421 346 509 277 L548 229 Q552 231 525 297 C557 237 583 215 582 240 Q579 264 610 237 L621 222 Q629 220 599 294 C613 262 660 200 654 234 Q650 260 689 224',
  'M690 222 C678 254 660 297 685 283 Q709 267 735 219 C714 275 679 394 649 364 C627 341 715 303 771 257',
  // Christmas!
  'M251 398 C287 353 260 322 201 351 C115 392 60 522 143 528 Q197 534 255 458',
  'M230 495 C277 436 338 334 315 341 C292 344 245 467 232 518 C258 473 307 411 284 477 C266 530 301 507 326 477 L354 436 Q358 435 329 508 C350 471 392 402 386 443 Q384 470 427 436',
  'M427 435 Q386 523 429 494 C460 472 490 410 493 432 C493 447 466 434 479 465 C502 509 454 515 451 492 Q474 503 513 467 Q548 428 582 367 C570 383 504 536 556 494 Q580 478 609 431 Q617 419 585 503 C615 450 654 397 631 463 L618 496 C650 435 694 397 668 459 Q642 529 705 460',
  'M760 440 C760 405 711 434 698 475 C685 517 731 486 762 425 Q713 550 798 449 C822 422 829 413 833 422 C834 436 805 430 819 458 C846 509 786 500 792 481 Q807 490 841 468',
  'M441 399 l4 -7','M508 427 Q558 416 616 416',
  'M911 339 Q896 390 874 451','M864 483 q6 -8 4 0 q-3 6 -6 1',
  // The three typed characters of the smile.
  'M453 606 c9 -10 10 6 2 7 q-8 0 -2 -7',
  'M447 651 c9 -11 11 6 3 7 q-9 1 -3 -7',
  'M483 629 l47 -3',
  'M552 570 C599 594 586 659 540 684',
  // Love,
  'M178 848 C212 855 319 735 265 741 C223 746 234 859 169 900 Q136 920 156 893 C195 847 259 928 315 885',
  'M332 835 C302 804 256 919 311 883 C338 862 340 824 321 827 Q316 846 361 826 Q348 883 355 893 C363 903 420 813 405 818 Q393 846 428 846 C475 827 460 796 432 833 C400 876 418 922 482 856',
  'M487 878 Q490 898 466 920',
  ...dadSignature
];

export function writing(){
 const sheet=document.createElement('canvas');
 sheet.width=1000;sheet.height=1140;
 const ctx=sheet.getContext('2d');
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 const lines=[];
 let end=0,last;
 for(const d of strokes){
   path.setAttribute('d',d);
   const length=path.getTotalLength(),steps=Math.ceil(length/2);
   const points=[];
   for(let i=0;i<=steps;i++)points.push(path.getPointAtLength(length*i/steps));
   const p=points[0];
   // Longer lifts between words. No ink on the return trip to a new line.
   const gap=last?Math.hypot(last.x-p.x,last.y-p.y):0;
   const start=end+Math.min(370,60+gap*.45);
   end=start+Math.max(62,length*.91);
   lines.push({start,end,points});
   last=points[steps];
 }
 let stroke=0,at=0;
 function reset(color){
   ctx.clearRect(0,0,1000,1140);
   ctx.lineCap='round';ctx.strokeStyle=color;
   stroke=at=0;
 }
 // The nib and ink always use the same sample, even on slow frames.
 function trace(time){
   while(stroke<lines.length){
     const {start,end,points}=lines[stroke],n=points.length-1;
     if(time<start){
       const prev=lines[stroke-1],a=prev?prev.points.at(-1):points[0],b=points[0];
       const t=Math.max(0,(time-(prev?.end||0))/(start-(prev?.end||0)));
       const u=t*t*(3-2*t),h=Math.sin(Math.PI*t);
       return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u-13*h,lift:h};
     }
     const to=Math.min(n,Math.floor(n*(time-start)/(end-start)));
     while(at<to){
       const a=points[at++],b=points[at];
       ctx.lineWidth=6.2+1.1*(b.y-a.y)+.38*Math.sin(at*.21);
       ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
     }
     if(to<n)return {x:points[at].x,y:points[at].y,lift:0};
     stroke++;at=0;
   }
   return {x:last.x,y:last.y,lift:0};
 }
 return {sheet,trace,reset,duration:end};
}
