// USCG Light List VI (2025), 18215.1–18215.5, seasonal aids A–E.
// Project the listed DMS positions just like tools/lake/mapdata.py. The
// panorama eye (-17.3 east, 14.7 north) is at (-4.17, -4.46) in the tour.
const rad=Math.PI/180, scale=6378137*Math.cos(47.63913*rad);
const mercator=lat=>Math.asinh(Math.tan(lat*rad));
function project(lat,west){
  return {x:10.53-scale*(mercator(lat)-mercator(47.63913)),
          z:-21.76+scale*rad*(west-122.33070)};
}
// W55 reference point. The float, shore ramp and tie-up positions around
// it are modeled for the available water between the two Westlake piers.
export const kenmore=project(47+37/60+44.353/3600,122+20/60+19.456/3600);
export const berth={x:kenmore.x-3.38,z:kenmore.z-19};
export const buoys=[
  [38,17.546,5.286],[38,10.149,5.708],[38,2.753,6.130],
  [37,55.356,6.551],[37,47.959,6.973]
].map(([min,s,w])=>project(47+min/60+s/3600,122+20/60+w/3600));
const pitch=(buoys[4].z-buoys[0].z)/(buoys[4].x-buoys[0].x);
const center=x=>buoys[0].z+(x-buoys[0].x)*pitch;
export const smooth=(a,b,x)=>{
  const v=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return v*v*(3-2*v);
};
// W55, FAA Chart Supplement Northwest. The pilot keys the radio five
// times on 122.9 MHz. The fifth pulse starts the 60-second caution interval.
const keys=[-1.17,-.88,-.56,-.27,0];
export function signal(time){
  const clicks=keys.filter(key=>time>=key).length;
  const yellow=clicks===5&&time<60;
  const period=yellow?1:4;
  return {clicks,yellow,flash:1-smooth(.12,.32,((time%period)+period)%period)};
}

// Seconds relative to the pilot's final click. Each taxi waypoint gives
// time, position and velocity in lake metres. The last turn alongside the
// float leaves the nose pointing out for the return trip.
export const contact=22, tieUp=298, castOff=-236;
const inbound=[
  [147,690.84,center(690.84)+32,3.6,3.6*pitch],
  [210,918,411,3.35,1.95],
  [258,1067,516,3.12,2.27],
  [275,1117,563,2.05,1.47],
  [284,1132,571,1.12,-.18],
  [290,berth.x,berth.z+6,0,-1.18],
  [tieUp,berth.x,berth.z,0,0]
];
const outbound=[
  [castOff,berth.x,berth.z,0,0],
  [-223,berth.x-1.25,berth.z-16,-3*1.25/13,-2.39],
  [-207,1119,502,-2.32,-2.67],
  [-155,955,395,-3.45,-1.32],
  [-80,700,center(700)+32,-3.65,-3.65*pitch],
  [2,372,center(372)+32,-4,-4*pitch]
];
function taxi(time,route){
  let i=1;
  while(i<route.length-1&&route[i][0]<time)i++;
  const a=route[i-1],b=route[i],dt=b[0]-a[0];
  const t=Math.max(0,Math.min(1,(time-a[0])/dt));
  function axis(j){
    const pa=a[j],pb=b[j],va=a[j+2],vb=b[j+2];
    const travel=(pb-pa)/dt;
    const u=3*travel-2*va-vb,v=va+vb-2*travel;
    return [pa+dt*t*(va+t*(u+t*v)),va+t*(2*u+3*t*v)];
  }
  const [x,vx]=axis(1),[z,vz]=axis(2),speed=Math.hypot(vx,vz);
  const yaw=speed<.0001?Math.PI/2:Math.atan2(-vz,vx);
  return {x,z,yaw,speed,height:0,angle:.003*speed,bank:0,foam:0,visibility:1};
}

export function flight(time,departure){
  if(departure&&time<=2)return taxi(time,outbound);
  if(!departure&&time>=147)return taxi(time,inbound);
  const t=time-contact;
  let x,height,bank,angle,speed,foam,visibility;
  if(departure){
    const run=Math.min(20,t+20),air=Math.max(0,t);
    x=372-4*run-.625*run*run-29*air-5*(air-5*(1-Math.exp(-air/5)));
    speed=4+1.25*run+5*(1-Math.exp(-air/5));
    height=3.55*(air-1.6*(1-Math.exp(-air/1.6)));
    angle=.012+.066*smooth(1,6,run)-.046*smooth(8,14,run)+.088*smooth(-3,2,t);
    foam=smooth(4,12,speed)*(1-smooth(0,.36,air));
    bank=-.15*smooth(9,24,t);
    visibility=1-smooth(42,60,t);
  }else{
    const roll=Math.max(0,t),air=Math.max(0,-t);
    x=31-28*air-.075*air*air+3.6*roll+24.4*8.6*(1-Math.exp(-roll/8.6));
    speed=3.6+24.4*Math.exp(-roll/8.6)+.15*air;
    height=1.73*(air-1.8*(1-Math.exp(-air/1.8)))+.011*air*air;
    angle=-.034+.105*smooth(-5,0,t)-.06*smooth(0,5,t);
    foam=smooth(-.27,.08,t)*smooth(4,19,speed);
    bank=.10*smooth(9,27,air);
    visibility=smooth(-32,-14,time);
  }
  const airTurn=Math.max(0,-x-300);
  const z=center(x)+32+.00018*airTurn*airTurn;
  const yaw=(departure?Math.PI:0)-Math.atan(pitch-.00036*airTurn);
  return {x,z,speed,yaw,angle,bank,height,foam,visibility};
}

// One moving source per lane. Keep computing its virtual position after
// berthing so the trailing crest can continue to the dock. Speeds in m/s.
export const tinuvielIndex=3;
const lanes=[
  {z:66,period:550,power:1},
  {offset:36,z:111,v:-2.28,period:876,power:.60},
  {offset:-358,z:180,v:2.68,period:748,power:.47},
  {offset:-113,z:51,v:2.32,period:785,power:.68}
];
// A single traffic lane serves both Seattle Police boats and Fairview.
// Each trip continues beyond the opposite shore before changing models.
const launches=[{unit:2,v:3.32,jetStern:5.74},{unit:9,v:-3.39,jetStern:6.83},{unit:0,v:3.38,jetStern:0}];
function powerboat(seconds,cue,period){
  const first=cue?.unit===9?1:0;
  const speed=launches[first].v;
  const from=speed>0?-494:1030;
  const start=cue?-4.17-speed*15:-46;
  const elapsed=seconds-(cue?.at??0)+(start-from)/speed;
  const leg=Math.floor(elapsed/period);
  const launch=launches[(first+leg)%launches.length];
  return {...launch,x:(launch.v>0?-494:1030)+launch.v*(elapsed%period)};
}
export function vessels(seconds,passStart=null,north=false,cue=null){
  return lanes.map(({offset,z,v,period,power},i)=>{
    if(i===0){
      const boat=powerboat(seconds,cue,period);
      return {...boat,z,power,visibility:smooth(-487,-395,boat.x)*(1-smooth(893,1000,boat.x))};
    }
    if(i===tinuvielIndex&&passStart!=null){
      offset=north?38.65:-47;
      v=north?-v:v;
    }
    let age=seconds+(offset-(v>0?-494:1030))/v;
    if(i===tinuvielIndex){
      age-=passStart??0;
      // Change tacks beyond the ends of the visible course.
      if(Math.floor(age/period)%2===1)v=-v;
    }
    const x=(v>0?-494:1030)+v*(age%period);
    return {x,z,v,power,visibility:smooth(-487,-395,x)*(1-smooth(893,1000,x))};
  });
}

export function timetable(boatLead=0){
  let patrolCue=null;
  let seconds=0,start=5,radioAt=start,departure=false,previous=-Infinity,passStart=null,north=false;
  function schedule(takeoff,delay){
    if(seconds>=radioAt+contact)previous=radioAt+contact;
    radioAt=start=seconds+delay;
    departure=takeoff;
  }
  return {
    cue(takeoff){schedule(takeoff,takeoff?1-castOff:1.2)},
    sail(reverse=false){passStart=seconds+boatLead;north=reverse},
    patrol(unit=2){patrolCue={at:seconds+boatLead,unit}},
    advance(dt,watch=false){
      seconds+=dt;
      if(seconds-start>(departure?118:tieUp+34))schedule(!departure,departure?34:-castOff);
      let time=seconds-start,cut=false;
      // The two explicit watch buttons cut out the uneventful middle
      // minutes of taxiing. The unattended lake runs the complete trip.
      if(watch&&departure&&time>=castOff+11&&time< -100){
        radioAt=start=seconds+1.2;cut=true;
      }
      if(watch&&!departure&&time>=contact+18&&time<200){
        start=seconds-(tieUp-16);cut=true;
      }
      time=seconds-start;
      return {seconds,time,departure,cut,plane:flight(time,departure),
        lights:signal(seconds-radioAt),boats:vessels(seconds+boatLead,passStart,north,patrolCue),
        swellAge:seconds-radioAt-contact,lastContact:seconds-previous};
    }
  };
}
