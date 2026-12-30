// Recognize the opening of E. Allen's 1877 Chop Waltz by intervals.
// Pair adjacent strikes in either order so one mouse can play both parts.
// No metronome, fixed register, audio capture or automatic playback.
export function chopsticks(){
  let last=-Infinity,pending,first,second,third,found;
  function reset(){
    pending=null;
    first=second=third=0;
    found=false;
  }
  return function strike(n,now){
    if(now-last>3000)reset();
    last=now;
    if(found)return false;
    if(pending==null){pending=n;return false}
    const lo=Math.min(n,pending),hi=Math.max(n,pending);
    const gap=hi-lo;
    pending=null;
    if(lo%12===5&&gap===2){
      if(second||third)reset();
      first++;
    }else if(lo%12===4&&gap===3&&first>=3&&!third){
      second++;
      found=first>=6&&second>=6;
    }else if(lo%12===2&&gap===9&&second>=3){
      found=++third>=2;
    }else{
      // Recover on the next pair even after a stray note or missed key.
      reset();
      pending=n;
    }
    return found;
  };
}
