// Run with Playwright CLI on a local copy of the tour. The first request
// for each of these two assets is deliberately interrupted.
async page=>{
  const files=['**/assets/transfer.bin*','**/assets/hawaii.jpg'];
  const attempts=[0,0];
  const ready=()=>page.locator('#navigation').waitFor({state:'visible',timeout:45000});
  const reset=async expected=>{
    await page.evaluate(()=>new Promise((resolve,reject)=>{
      const canvas=document.getElementById('scene');
      const gl=canvas.getContext('webgl2');
      const ext=gl?.getExtension('WEBGL_lose_context');
      if(!ext)return reject(Error('This browser cannot simulate WebGL context loss'));
      const timeout=setTimeout(()=>reject(Error('Context did not return')),15000);
      canvas.addEventListener('webglcontextlost',()=>{
        setTimeout(()=>ext.restoreContext(),300);
      },{once:true});
      canvas.addEventListener('webglcontextrestored',()=>{
        clearTimeout(timeout);
        requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()));
      },{once:true});
      ext.loseContext();
    }));
    const ok=await page.evaluate(view=>{
      const canvas=document.getElementById('scene'),gl=canvas.getContext('webgl2');
      return !gl.isContextLost()&&gl.getError()===gl.NO_ERROR&&!canvas.inert&&
        document.getElementById('view').value===view&&document.getElementById('loading').hidden&&
        document.getElementById('error').hidden&&!document.body.classList.contains('photos');
    },expected);
    if(!ok)throw Error('Could not resume 3D in '+expected);
  };
  const handlers=files.map((_,i)=>route=>++attempts[i]===1?route.abort('connectionreset'):route.continue());
  try{
    for(const [i,file] of files.entries())await page.route(file,handlers[i]);
    await page.evaluate(()=>history.replaceState(null,'','#living-room'));
    await page.reload({waitUntil:'domcontentloaded'});
    await ready();
    if(!attempts.every(n=>n===2))throw Error('Unexpected request counts '+attempts);
  }finally{
    for(const [i,file] of files.entries())await page.unroute(file,handlers[i]);
  }
  // The piano brings Tinuviel alongside, but only taking the key unlocks boarding.
  await page.selectOption('#view','Piano');
  await page.click('#playPiano');
  await page.keyboard.type('fg'.repeat(6)+'dg'.repeat(6));
  const board=page.locator('#board');
  const passage=page.locator('#passage');
  const tryBoarding=async()=>{
    await board.waitFor({state:'visible'});
    await board.press('Enter');
  };
  const checkLocked=async()=>{
    if(await board.isEnabled()||await passage.isVisible()||await page.isEnabled('#castOff')||
       !await page.isVisible('#boardingHint')||await page.locator('option[value=Tinuviel]').count())
      throw Error('Expected a key reminder and no access to Tinuviel');
  };
  await board.waitFor({state:'visible'});
  const scene=page.locator('#scene');
  const {width,height}=await scene.boundingBox();
  // Aim through the middle window at the cabin side.
  await scene.click({position:{x:width/2-.07*height,y:height/2}});
  await checkLocked();
  await page.selectOption('#view','Window sofa');
  const scale=Math.max(height,width*.647);
  const inspect=async (action,dx,dy,dismiss=false)=>{
    if(await page.isVisible('#pickup'))throw Error('Unexpected sofa pickup hint');
    await scene.click({position:{x:width/2+dx*scale,y:height/2+dy*scale}});
    await page.locator('#inspect').waitFor({state:'visible'});
    if(await page.textContent('#return')!==action)throw Error('Expected '+action);
    if(dismiss)await page.keyboard.press('Escape');
    else await page.click('#return');
    await page.locator('#inspect').waitFor({state:'hidden'});
  };
  await inspect('Put back',-.054,.143);
  // Revealing the key under the hat and examining it must leave it on the sofa.
  await inspect('Take key',.046,.149,true);
  await tryBoarding();
  await checkLocked();
  await inspect('Take key',.046,.149);
  await tryBoarding();
  await passage.waitFor({state:'visible'});
  if(!await page.isEnabled('#castOff')||await page.textContent('#castOff')!=='Start engine'||
     await page.isVisible('#boardingHint'))throw Error('Taking the key did not unlock boarding and the engine');
  // Reset in front of the vanity to exercise its reflected view and sun shadow.
  for(const view of ['Helm','Compass','Cockpit','Port deck','Bow','Starboard','Stern',
        'Alongside','Sliding hatch','Saloon','Companionway','Top of steps','Galley','Dinette',
        'Chart table','Forward cabin','Forward head','Looking aft','Aft cabin','Aft vanity','Aft head']){
    await page.selectOption('#aboardView',view,{timeout:4000});
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    if(await page.isVisible('#error')||!await page.isEnabled('#castOff'))throw Error('Lost boarding state in '+view);
    const good=await page.evaluate(()=>{
      const gl=document.querySelector('#scene').getContext('webgl2');
      return gl&&!gl.isContextLost()&&gl.getError()===gl.NO_ERROR;
    });
    if(!good)throw Error('Graphics error in '+view);
  }
  await reset('Window sofa');
  if(await page.inputValue('#aboardView')!=='Aft head'||!await page.isVisible('#passage'))
    throw Error('Lost the cabin view during recovery');
  await page.selectOption('#aboardView','Helm');
  await page.click('#stepOff');
  if(await page.locator('option[value=Tinuviel]').count())throw Error('Lake pass unlocked before departure');
  await tryBoarding();
  await passage.waitFor({state:'visible'});
  await page.click('#castOff');
  await page.waitForFunction(()=>document.getElementById('shipLog').textContent.includes('kn'));
  await page.click('#castOff');
  await page.click('#stepOff');
  await page.selectOption('#view','Tinuviel');
  await page.locator('#hullDetail').waitFor({state:'visible'});
  await reset('Tinuviel');
  await page.selectOption('#view','Candy dish');
  await page.click('#pickup');
  await page.locator('#inspect').waitFor({state:'visible'});
  await reset('Candy dish');
  if(!await page.isVisible('#inspect'))throw Error('The dish was put back during recovery');
  await page.keyboard.press('Escape');
  await page.locator('#inspect').waitFor({state:'hidden'});
  return 'Verified asset retries, key required for boarding, all deck and cabin views, reboarding, departure and three graphics resets.';
}
