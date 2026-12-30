import assert from 'node:assert/strict';
import {chopsticks} from '../src/chopsticks.mjs';
import {passage,slip} from '../src/passage.mjs';

// The input can come from two hands, or one finger alternating keys.
function matches(events,step){
 const strike=chopsticks();
 return events.filter((note,i)=>strike(note,i*step)).length;
}
const repeat=(n,...notes)=>Array(n).fill(notes).flat();
const opening=[...repeat(6,65,67),...repeat(6,64,67)];
assert.equal(matches(opening,70),1);
assert.equal(matches(opening.map(n=>n+12),480),1);
assert.equal(matches([...repeat(6,67,65),...repeat(6,67,64)],110),1);
assert.equal(matches([...repeat(3,65,67),...repeat(3,64,67),...repeat(2,62,71)],220),1);
assert.equal(matches(opening.slice(0,-2),130),0);
assert.equal(matches(opening,3200),0);
assert.equal(matches(repeat(20,65,67),100),0);
assert.equal(matches(repeat(8,60,62,64,65,67,69,71),90),0);

// Cover the departure, join, several laps, and a return to the slip.
const move=passage();
const dock=move(0,false);
const last=dock.position.clone(),direction=dock.heading.clone();
let north=false,south=false;
for(let i=0;i<4200;i++){
 const {position:p,heading:h,speed,spread}=move(.1,true);
 assert.ok(last.distanceTo(p)<.34&&direction.angleTo(h)<.06);
 assert.ok(speed<=3.2&&spread>=0&&spread<=1);
 assert.ok(p.z<54&&p.x> -49&&p.x<100);
 // Port quarter, stern and maximum beam must clear the deck on departure.
 for(const [x,width] of [[-5.61,1.602],[-4.35,1.812],[-1.65,1.997]]){
   assert.ok(p.z+x*h.z-width*h.x>1.06);
 }
 north||=p.x< -45;
 south||=p.x>95;
 last.copy(p);direction.copy(h);
}
assert.ok(north&&south);
const {position,speed,spread}=move(.1,false);
assert.deepEqual([position.x,position.z,speed,spread],[slip.x,slip.z,0,0]);
console.log('Verified piano recognition, departure clearance, sailing circuit and docking.');
