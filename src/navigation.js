// The two view selectors and the previous/next buttons follow the same route.
const places=[
 ['Dock & entrance',['Moorage','Fairview dock','Dock connections','Dock approach','Buddha','Front door','Entry hall']],
 ['Living spaces',['Living room','Family room','Piano','Belize keepsake','Window sofa','Grinch','Stamp albums','Lake windows','Christmas tree','Deck tree']],
 ['Kitchen & dining',['Dining room','Candy dish','Kitchen','Homework note','Ship’s bell','Kitchen passage','Galley','Refrigerator magnets','Picture window','Boat at the window']],
 ['Downstairs',['Downstairs hall','Main bath','Office','Landing bookcase','Stair landing']],
 ['Upstairs',['Upstairs','Primary bedroom','Bedroom windows','Bedroom closet','Office bedroom','Living room overlook','iMac desk','School project','Upper bath','Shower','Terrace']],
 ['Lake Union',['Lake traffic','Harbor Patrol','Kenmore Air','Deck to downtown','Space Needle','Queen Anne Hill','Westlake marinas','Sleepless in Seattle','Gas Works Park','Aurora Bridge','Marina','Union Harbor close-up','Union Harbor','Tender','Tender bow','Lake Union at night','Downtown at night']],
 ['Outside the house',['Waterline','Lakefront','North elevation','West elevation','Bird’s-eye']]
];
export const spots=places.flatMap(([,names])=>names);
const $=id=>document.getElementById(id);

// Keep both menus, URL routing and the previous/next buttons in agreement.
export function unlockPass(name,label){
 if(spots.includes(name))return;
 spots.splice(spots.indexOf('Lake traffic')+1,0,name);
 for(const list of [$('view'),$('jump')])
    list.querySelector('[value="Lake traffic"]').after(new Option(label,name));
}

export function bindNavigation(viewLabel,visit,holdView){
 const menu=$('tools'),trigger=$('more');
 const close=()=>menu.close();
 trigger.onclick=()=>{
   holdView();
   menu.showModal();
   arrangeActions();
   menu.scrollTop=0;
   trigger.setAttribute('aria-expanded','true');
 };
 menu.onclose=()=>{
   trigger.setAttribute('aria-expanded','false');
   arrangeActions();
 };
 // Dismiss a backdrop tap without passing it through to a collectible.
 menu.onclick=e=>{
   if(e.target!==menu)return;
   const b=menu.getBoundingClientRect();
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();
 };
 menu.addEventListener('click',e=>{
   if(e.target.closest('button'))close();
 },true);
 for(const list of [$('view'),$('jump')]){
   for(const [label,names] of places){
     const group=document.createElement('optgroup');
     group.label=label;
     for(const name of names)group.append(new Option(viewLabel(name),name));
     list.append(group);
   }
   list.onchange=()=>{
      const name=list.value;
      if(list===$('jump'))list.value='';
      close();list.blur();visit(name);
   };
 }
}

// Share each action between the room toolbar and the open menu. This keeps
// the button state and keyboard shortcuts in sync when the view changes.
export function arrangeActions(){
 const quick=$('quick'),local=$('localActions'),arrival=$('dockActions');
 const state=document.body.classList;
 const arriving=state.contains('atDock')||state.contains('moorage');
 if(arriving){
   arrival.replaceChildren($('walk'),$('dockTour'),$('pierWalk'),$('exterior'),$('newYear'));
 }else{
   $('front').after($('exterior'));
   local.append($('walk'));
   $('tourActions').append($('newYear'));
 }
 local.prepend($('sailTinuviel'),$('hullDetail'),$('returnPass'),$('watchPatrol'),$('switchPatrol'),$('zoomOut'),$('wideLake'),$('lakeTraffic'),$('landing'),$('takeoff'),$('findHome'),$('door'),$('ringBell'),$('playPiano'),$('useMac'),$('browseStamps'),$('pickPen'));
 $('viewActions').append($('mode'));
 if(!arriving&&!$('tools').open){
   const moving=state.contains('touring')&&!state.contains('paused');
   const choices=state.contains('photos')?['mode']:moving?['zoomOut']:
     ['zoomOut','wideLake','lakeTraffic','landing','takeoff','findHome','door','walk','ringBell','playPiano','useMac','browseStamps','newYear'];
   const id=choices.find(id=>!$(id).hidden&&(id!=='newYear'||$(id).classList.contains('featured')));
   if(id)quick.append($(id));
   if($('resumeTour').hidden||innerWidth>620){
     if(id==='landing')quick.append($('takeoff'));
     if(id==='landing'&&!$('watchPatrol').hidden&&innerWidth>805)quick.prepend($('watchPatrol'));
     if(id==='wideLake'&&!$('switchPatrol').hidden)quick.prepend($('switchPatrol'));
     if(id==='landing'&&!$('sailTinuviel').hidden&&innerWidth>620)quick.prepend($('sailTinuviel'));
     if(id==='wideLake'&&!$('hullDetail').hidden){
       if(innerWidth>500)quick.prepend($('returnPass'));
       quick.prepend($('hullDetail'));
     }
     if(id==='lakeTraffic'&&innerWidth>540&&!$('newYear').hidden)quick.append($('newYear'));
   }
 }
 quick.hidden=!quick.childElementCount;
}
