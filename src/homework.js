import * as T from 'three';
import {dadSignature} from './handwriting.js';

export const homeworkMessage='Do your homework! - Dad';

export function homeworkView(){
  const eye=new T.Vector3(-5.394,1.363,-3.375);
  const target=new T.Vector3(-5.787,1.343,-4.046);
  const rotation=new T.Matrix4().lookAt(eye,target,new T.Vector3(0,1,0));
  return [eye.toArray(),new T.Quaternion().setFromRotationMatrix(rotation).toArray(),.354];
}

// Small pen strokes at ten units per millimetre on the original sheet.
// Match the slant of the capital D and signature on the Christmas note.
function ink(){
  const canvas=document.createElement('canvas');
  canvas.width=1360;canvas.height=1560;
  const ctx=canvas.getContext('2d');
  ctx.scale(2,2);
  ctx.fillStyle='#fff';ctx.fillRect(0,0,680,780);
  ctx.translate(41,35);
  ctx.scale(.88,.88);
  ctx.strokeStyle='#172479';
  ctx.lineCap='round';ctx.lineJoin='round';
  function write(d,w=6.8){
    ctx.lineWidth=w;
    ctx.stroke(new Path2D(d));
  }
  function sign(x,y,count){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(.456,.456);
    ctx.translate(-545,-882);
    for(const d of dadSignature.slice(0,count))write(d,15.2);
    ctx.restore();
  }
  // Do your
  sign(125,236,2);
  write('M246 192 C229 174 195 237 224 232 C244 228 262 178 239 194 Q240 208 263 198');
  write('M315 187 C302 207 288 253 332 203 L344 184 C331 217 304 290 285 272 C269 255 339 222 359 199');
  write('M385 185 C365 170 336 235 368 224 C389 217 395 173 377 186 Q380 201 403 190');
  write('M409 183 C383 234 403 239 435 189 L440 181 Q418 242 458 199');
  write('M464 181 Q457 204 449 221 C459 201 483 166 486 182 Q485 196 504 182');
  // homework!
  write('M95 376 C109 343 151 275 133 292 C123 300 102 351 94 378 C115 343 148 319 131 356 Q119 390 156 354');
  write('M181 334 C165 319 130 390 166 374 C184 366 195 323 176 334 Q172 348 202 338');
  write('M205 332 L191 373 C217 330 241 312 219 370 C248 319 267 318 252 355 Q243 383 281 348');
  write('M278 353 C311 352 317 318 294 331 C271 345 269 398 328 341');
  write('M334 328 Q315 401 352 343 L361 327 C344 383 373 366 390 326 Q392 343 411 331');
  write('M433 325 C415 306 382 374 415 362 C433 354 445 313 425 324 Q429 337 455 325');
  write('M460 322 Q453 343 445 361 C463 329 480 305 483 321 Q484 334 497 322');
  write('M493 358 C508 324 543 260 529 274 C519 281 501 336 492 357 M499 344 Q514 326 536 315 M509 336 Q522 373 548 344');
  write('M585 273 C581 290 573 315 566 330 M559 351 q-3 6 1 3 l2 -4',7.4);
  // - Dad
  write('M328 517 Q343 516 361 514',6.4);
  sign(384,535,4);
  const paper=new T.CanvasTexture(canvas);
  paper.anisotropy=4;
  return paper;
}

export function labelHomework(geometry,material){
  // Three pads share the same material. Keep the back sheet, the pad on
  // the counter and all bevels on a white texel so their tint is unchanged.
  const {position,normal,uv}=geometry.attributes;
  for(let i=0;i<position.count;i++){
    const front=position.getY(i)>1.28 && position.getZ(i)>-4.046 && normal.getZ(i)>.99;
    if(front)uv.setXY(i,1024*(position.getX(i)+5.793249)/.067361,1024*(position.getY(i)-1.28122)/.077083);
    else uv.setXY(i,0,0);
  }
  material.uniforms.image.value=ink();
}
