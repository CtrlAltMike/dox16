import {volumes,catalog,scan,isCanvasStamp} from './stamps.js';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const elem=(tag,cls,text)=>{
 const node=document.createElement(tag);
 node.className=cls;
 if(text)node.textContent=text;
 return node;
};

// Draw the same physical stamp above its empty mount. Only the loupe's
// image moves during a pinch, so all controls stay in reach.
function loupe(reduce){
 const modal=$('stampLoupe'),glass=$('stampGlass'),image=$('specimen');
 const fingers=new Map();
 let origin,scale=1,x=0,y=0,gesture,flight,tappedOutside=false;
 function position(){
   const maxX=Math.max(0,(image.width*scale-glass.clientWidth)/2+14);
   const maxY=Math.max(0,(image.height*scale-glass.clientHeight)/2+14);
   x=clamp(x,-maxX,maxX);y=clamp(y,-maxY,maxY);
   image.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
   $('actualSize').textContent=Math.round(scale*100)+'%';
   $('smallerStamp').disabled=scale===1;
   $('largerStamp').disabled=scale===4;
   glass.style.cursor=scale===1?'zoom-in':fingers.size?'grabbing':'grab';
 }
 function zoom(value,px=0,py=0){
   const next=clamp(value,1,4);
   x=px-(px-x)*next/scale;y=py-(py-y)*next/scale;
   scale=next;
   if(scale===1)x=y=0;
   position();
 }
 function center(clientX,clientY){
   const r=glass.getBoundingClientRect();
   return [clientX-r.left-r.width/2,clientY-r.top-r.height/2];
 }
 function lift(button,id){
   const [name,value,year,issuer,ratio]=catalog[id];
   mount(button);
   $('specimenName').textContent=name;
   $('specimenInfo').textContent=[issuer,year,value,id>=500?'Illustration':null].filter(Boolean).join('  ·  ');
   image.src=scan(id);image.alt=name;
   const r=button.querySelector('img').getBoundingClientRect();
   // Reserve the exact aspect ratio even if the full-size image hasn't painted.
   image.style.aspectRatio=ratio;
   image.style.setProperty('--ratio',ratio);
   modal.showModal();
   zoom(1);
   if(!reduce.matches){
     const target=image.getBoundingClientRect();
     const dx=r.left+r.width/2-target.left-target.width/2;
     const dy=r.top+r.height/2-target.top-target.height/2;
     flight=image.animate([
       {transform:'translate('+dx+'px,'+dy+'px) scale('+r.width/target.width+')'},
       {transform:'translate('+dx*.56+'px,'+dy*.56+'px) scale(.73) rotate(-3deg)',offset:.4},
       {transform:'none'}
     ],{duration:360,easing:'cubic-bezier(.2,.65,.2,1)'});
   }
 }
 function mount(button){
   origin=button;
   origin.classList.add('empty');
 }
 function putBack(){
   if(!modal.open)return;
   flight?.cancel();
   const target=origin.querySelector('img').getBoundingClientRect();
   const r=image.getBoundingClientRect();
   origin.classList.remove('empty');
   modal.close();fingers.clear();gesture=null;
   origin.focus({preventScroll:true});
   if(!reduce.matches&&target.width){
     const dx=r.left+r.width/2-target.left-target.width/2,dy=r.top+r.height/2-target.top-target.height/2;
     origin.querySelector('img').animate([
       {transform:'translate('+dx+'px,'+dy+'px) scale('+r.width/target.width+')'},
       {transform:'none'}
     ],{duration:280,easing:'ease-out'});
   }
 }
 $('putBack').onclick=putBack;
 $('smallerStamp').onclick=()=>zoom(scale/1.5);
 $('largerStamp').onclick=()=>zoom(scale*1.5);
 $('actualSize').onclick=()=>zoom(1);
 modal.oncancel=e=>{e.preventDefault();putBack()};
 // A zoom or page button can become disabled while it has focus, sending
 // subsequent keystrokes to the document rather than the open dialog.
 window.addEventListener('keydown',e=>{
   if(!modal.open||e.ctrlKey||e.metaKey||e.altKey)return;
   if(e.key==='Escape')putBack();
   else if(['+','='].includes(e.key))zoom(scale*1.5);
   else if(e.key==='-')zoom(scale/1.5);
   else if(e.key==='0')zoom(1);
   else if(e.key.startsWith('Arrow')){
     x+=e.key==='ArrowRight'?-48:e.key==='ArrowLeft'?48:0;
     y+=e.key==='ArrowDown'?-48:e.key==='ArrowUp'?48:0;position();
   }else return;
   e.preventDefault();
 });
 glass.onwheel=e=>{
   e.preventDefault();
   zoom(scale*Math.exp(-e.deltaY*.0035),...center(e.clientX,e.clientY));
 };
 function touch(){
   const [p,q]=fingers.values();
   return q?{u:(p.x+q.x)/2,v:(p.y+q.y)/2,d:Math.hypot(p.x-q.x,p.y-q.y)||1}:{u:p.x,v:p.y,d:1};
 }
 glass.onpointerdown=e=>{
   if(e.button!==0)return;
   tappedOutside=false;
   flight?.finish();
   glass.setPointerCapture(e.pointerId);
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   gesture={...touch(),tap:fingers.size===1,over:e.target===image};position();
 };
 glass.onpointermove=e=>{
   if(!fingers.has(e.pointerId)||!gesture)return;
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const p=touch(),du=p.u-gesture.u,dv=p.v-gesture.v;
   if(gesture.tap&&Math.hypot(du,dv)<5)return;
   x+=du;y+=dv;
   zoom(scale*p.d/gesture.d,...center(p.u,p.v));
   gesture=p;
 };
 glass.onpointerup=glass.onpointercancel=glass.onlostpointercapture=e=>{
   if(!fingers.delete(e.pointerId))return;
   if(e.type==='pointerup'&&gesture?.tap){
     if(gesture.over)zoom(scale>1?1:2.2,...center(e.clientX,e.clientY));
     else tappedOutside=true;
   }
   gesture=fingers.size?touch():null;position();
 };
 glass.onclick=()=>{if(tappedOutside)putBack()};
 window.addEventListener('resize',()=>{if(modal.open)zoom(1)});
 return {lift,putBack,mount,get active(){return modal.open}};
}

export function albums({reduce,stop}){
 const reader=$('albumReader'),book=$('stampBook'),pages=$('albumPages'),select=$('volume');
 const narrow=matchMedia('(max-aspect-ratio:1/1)');
 const glass=loupe(reduce);
 const bookmarks=volumes.map(()=>0);
 let volume=0,turning=null,drag,ignoreTap=false;
 const size=()=>narrow.matches?1:2;
 const current=()=>volumes[volume];
 const start=()=>Math.floor(bookmarks[volume]/size())*size();
 const total=()=>current().pages.length;
 for(const v of volumes)select.add(new Option(v.title));
 function leaf(index,side){
   const rows=current().pages[index];
   const page=elem('section','albumLeaf '+side);
   page.setAttribute('aria-label',current().title+', page '+(index+1));
   const block=elem('div','leafContents');
   for(const row of rows){
     const strip=elem('div','stockStrip');
     // Keep each stamp's proportions, including wide pairs. Leave a
     // little room in the pocket instead of stretching short rows.
     const width=row.reduce((sum,id)=>sum+catalog[id][4],0);
     const height=Math.min(110/rows.length,(96-row.length*2.2)/width);
     for(const id of row){
       const [name,value,year,issuer,ratio]=catalog[id];
       const button=elem('button','mounted');
       const img=elem('img','stampImage');
       img.draggable=false;img.alt=name;
       // Retry a dropped scan once, only if the reader is still on this page.
       if(!isCanvasStamp(id)&&!window.stampScans){
         img.addEventListener('error',()=>setTimeout(()=>{
           if(img.isConnected)img.src=scan(id);
         },300),{once:true});
       }
       img.src=scan(id);
       button.dataset.stamp=id;
       button.style.width=height*ratio+'%';
       button.style.aspectRatio=ratio;
       // Deterministic seating in the strip, even after lifting a stamp.
       button.style.setProperty('--tilt',((id*17)%23-11)*.115+'deg');
       button.style.setProperty('--offset',((id*3)%7-3)*.45+'%');
       button.setAttribute('aria-label',['Examine '+name,issuer,value,year].filter(Boolean).join(', '));
       button.setAttribute('aria-haspopup','dialog');
       button.append(img);
       button.onclick=e=>{
         if(turning||(ignoreTap&&e.detail)||!img.naturalWidth)return;
         bookmarks[volume]=index;
         glass.lift(button,id);
       };
       strip.append(button);
     }
     block.append(strip);
   }
   page.append(block);
   return page;
 }

 function show(){
   if(turning){turning.cancel();turning=null}
   const i=start(),n=size();
   book.classList.toggle('onePage',n===1);
   reader.style.setProperty('--cover',current().cloth);
   book.classList.toggle('blackStock',current().dark);
   pages.replaceChildren(leaf(i,n===1?'right':'left'));
   if(n===2)pages.append(leaf(i+1,'right'));
   $('pageBack').disabled=i===0;
   $('pageAhead').disabled=i+n>=total();
   $('leafCount').textContent=(n===1?i+1:(i+1)+' – '+(i+2))+' / '+total();
   pages.inert=false;
 }
 function turn(direction){
   const to=start()+size()*direction;
   if(turning||to<0||to>=total())return;
   bookmarks[volume]=to;
   if(reduce.matches){show();return}
   const forward=direction>0,one=size()===1;
   const from=pages.querySelector(one||forward?'.right':'.left');
   const far=one?'right':forward?'left':'right';
   const back=leaf(to+(!one&&!forward?1:0),far);
   // Turn the front up from the gutter. Its reverse lands on the other
   // stack, with the next sheet visible underneath throughout.
   const under=one?back:leaf(to+(forward?1:0),forward?'right':'left');
   from.before(under);
   from.style.zIndex=2;
   // A loose glassine interleaf follows the page across the fold.
   const tissue=elem('div','glassine '+(one||forward?'right':'left'));
   from.after(tissue);
   tissue.animate([
     {opacity:0,transform:'rotateY(0deg)'},
     {opacity:.82,transform:'rotateY(0deg)',offset:.24},
     {opacity:.67,transform:'rotateY('+(-direction*75)+'deg)',offset:.58},
     {opacity:.14,transform:'rotateY('+(-direction*179)+'deg)'}
   ],{duration:one?215:450,easing:'ease-in-out'});

   pages.inert=true;
   const angle=direction*-90;
   const edge={transform:'rotateY('+angle+'deg)',filter:'brightness(.68)'};
   const flat={transform:'rotateY(0)',filter:'brightness(1)'};
   turning=from.animate([flat,edge],{duration:215,easing:'ease-in',fill:'forwards'});
   turning.onfinish=()=>{
     from.remove();
     if(one){show();return}
     pages.append(back);back.style.zIndex=2;
     turning=back.animate([{...edge,transform:'rotateY('+(-angle)+'deg)'},flat],{duration:245,easing:'ease-out'});
     turning.onfinish=show;
   };
 }
 function open(which=0){
   if(reader.open)return;
   stop();volume=which;document.body.classList.add('browsing');
   select.selectedIndex=volume;
   show();reader.showModal();
   $('closeAlbum').focus();
 }
 function close(){
   if(!reader.open)return;
   glass.putBack();turning?.cancel();turning=null;drag=null;
   document.body.classList.remove('browsing');reader.close();pages.replaceChildren();
 }
 select.onchange=()=>{volume=select.selectedIndex;show();$('closeAlbum').focus()};
 $('closeAlbum').onclick=close;
 $('pageAhead').onclick=()=>turn(1);$('pageBack').onclick=()=>turn(-1);
 reader.oncancel=e=>{e.preventDefault();close()};
 window.addEventListener('keydown',e=>{
   if(!reader.open||glass.active||e.defaultPrevented||e.target===select||e.metaKey||e.ctrlKey||e.altKey)return;
   if(e.key==='Escape')close();
   else if(e.key==='ArrowLeft'||e.key==='PageUp')turn(-1);
   else if(e.key==='ArrowRight'||e.key==='PageDown')turn(1);
   else return;
   e.preventDefault();
 });
 book.onpointerdown=e=>{
   if(e.isPrimary&&e.button===0&&!turning){
     ignoreTap=false;drag=[e.clientX,e.clientY];
   }
 };
 book.onpointermove=e=>{
   if(!drag||!e.isPrimary)return;
   if(Math.abs(e.clientX-drag[0])>12){
     ignoreTap=true;book.setPointerCapture(e.pointerId);
   }
 };
 book.onpointerup=e=>{
   if(!drag||!e.isPrimary)return;
   const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=null;
   if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){
     ignoreTap=true;turn(dx<0?1:-1);
   }
 };
 book.onpointercancel=()=>{drag=null};
 book.onclick=e=>{
   if(ignoreTap){ignoreTap=false;return}
   if(e.target.closest('button'))return;
   const bounds=book.getBoundingClientRect();
   const u=(e.clientX-bounds.left)/bounds.width;
   if(u<.22||u>.78)turn(u>.5?1:-1);
 };
 narrow.addEventListener('change',()=>{
   if(!reader.open)return;
   // On rotation, keep the inspected stamp out and its page in view.
   const id=glass.active&&pages.querySelector('.empty').dataset.stamp;
   show();
   if(id)glass.mount(pages.querySelector('[data-stamp="'+id+'"]'));
 });
 return {open,close,get active(){return reader.open}};
}
