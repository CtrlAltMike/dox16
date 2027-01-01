import * as T from 'three';

export const macCode='Grinch123';
export const postIt={name:'Post-it',x:-6454,y:947,angle:6,side:40};
export const reading='iMac — '+macCode;

// Match the paper in the still gallery, including any letterboxing.
export function savedPostItHit(e,image,[pos,rotation,fov]){
  const box=image.getBoundingClientRect();
  const h=Math.min(box.height,box.width*image.naturalHeight/image.naturalWidth);
  const center=new T.Vector3(postIt.x/1000,postIt.y/1000,-8.152)
    .sub(new T.Vector3().fromArray(pos)).applyQuaternion(new T.Quaternion().fromArray(rotation).invert());
  if(center.z>=0)return false;
  const scale=-h/(2*center.z*Math.tan(fov/2));
  const half=Math.max(e.pointerType==='touch'?20:7,scale*postIt.side/2000);
  return Math.abs(e.clientX-box.left-box.width/2-center.x*scale)<=half&&
         Math.abs(e.clientY-box.top-box.height/2+center.y*scale)<=half;
}

export function readSavedPostIt(){
  readSavedNote(noteFace(true),reading,'Post-it');
}

export function readSavedNote(paper,text,title){
  const dialog=document.getElementById('savedPostIt');
  dialog.setAttribute('aria-label',title);
  paper.setAttribute('role','img');
  paper.setAttribute('aria-label',text);
  if(paper.height>paper.width)paper.style.width='min(92vw, (100dvh - 115px) / 1.2, 680px)';
  dialog.prepend(paper);
  dialog.onclose=()=>paper.remove();
  dialog.showModal();
}

// Use impressionistic pen marks on the door. Even a close camera or a
// high-resolution saved view should only show the writing once lifted.
export function noteFace(readable){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=readable?1024:128;
  const ctx=canvas.getContext('2d');
  ctx.scale(canvas.width/680,canvas.height/680);
  const paper=ctx.createLinearGradient(0,0,55,680);
  paper.addColorStop(0,'#f7e489');
  paper.addColorStop(.2,'#fff29e');
  paper.addColorStop(.85,'#fff6ac');
  paper.addColorStop(1,'#f6e993');
  ctx.fillStyle=paper;
  ctx.fillRect(0,0,680,680);
  ctx.translate(-2,157);
  ctx.rotate(-.044);
  ctx.lineCap='round';ctx.lineJoin='round';
  function write(d,w=6.8){
    ctx.lineWidth=w;
    ctx.stroke(new Path2D(d));
  }
  if(!readable){
    ctx.strokeStyle='#766e53';
    write('M214 129l38-35 -4 39 49-17 11 14 26-25 17 23 48-18',18);
    write('M86 273q33-64 59-8t61-5l8 16 47-19 22 10 28-26 12 18 57-8 24-31 5 35 54-16 30 17 58-30 39 14',18);
    write('M83 324q188-21 510-14',11);
    return canvas;
  }
  ctx.strokeStyle='#203877';
  // iMac
  write('M198 108 Q176 167 210 137 M210 80 l-2 5');
  write('M211 151 Q225 103 247 66 C242 97 245 121 253 145 Q274 102 302 72 Q289 121 294 148');
  write('M349 115 C318 93 295 169 324 146 Q337 136 351 110 Q334 166 371 134');
  write('M401 116 C397 90 354 142 377 148 Q393 154 416 128');
  // Grinch123
  write('M136 226 C150 181 71 203 55 267 C42 322 109 305 126 257 M94 261 L144 253 M126 257 L119 304',8);
  write('M155 254 Q166 221 149 302 Q181 224 203 246',8);
  write('M222 244 Q194 323 232 289 M233 209 l-3 6',8);
  write('M258 242 L244 300 C278 236 311 218 290 277 Q278 317 314 284',8);
  write('M357 251 C359 221 312 256 317 288 Q324 316 372 275',8);
  write('M372 300 C387 243 412 174 399 196 Q392 199 375 287 C397 245 433 216 418 264 Q405 314 445 282',8);
  write('M453 232 L487 207 Q473 260 468 294 M448 296 L494 292',8);
  write('M510 227 C534 183 610 206 501 291 Q538 284 560 290',8);
  write('M577 212 C654 188 619 236 585 248 C665 233 603 317 570 284',8);
  write('M62 338 Q289 315 612 330',5);
  return canvas;
}
