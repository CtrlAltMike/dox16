// Run with Playwright CLI on the file: URL for docs/index.html or Dox 16.html.
// The gallery also exposes #navigation, so verify a rendered, interactive frame.
async page=>{
  if(!page.url().startsWith('file:'))throw Error('Open the local tour file first');
  const problems=[];
  const onError=error=>problems.push(error.message);
  const onFailure=request=>problems.push(request.url().slice(0,150));
  const onRequest=request=>{
    if(['fetch','xhr'].includes(request.resourceType())||/^https?:/.test(request.url())){
      problems.push('Unexpected request for '+request.url().slice(0,150));
    }
  };
  const verify=async expected=>{
    const problem=await page.evaluate(expected=>{
      const canvas=document.querySelector('#scene');
      const gl=canvas.getContext('webgl2');
      if(!document.querySelector('#error').hidden)return document.querySelector('#errorMessage').textContent;
      if(document.body.classList.contains('photos')||!document.querySelector('#loading').hidden||
         !gl||gl.isContextLost()||gl.getError()!==gl.NO_ERROR||canvas.inert)return '3D is unavailable';
      if(document.querySelector('#view').value!==expected)return 'Expected '+expected;
    },expected);
    if(problem||problems.length)throw Error([problem,...problems].filter(Boolean).join('\n'));
  };
  page.on('pageerror',onError);
  page.on('requestfailed',onFailure);
  page.on('request',onRequest);
  try{
    await page.evaluate(()=>history.replaceState(null,'','#living-room'));
    await page.reload({waitUntil:'domcontentloaded',timeout:60000});
    await page.locator('#navigation').waitFor({state:'visible',timeout:45000});
    await verify('Living room');
    await page.selectOption('#view','Candy dish');
    await page.click('#pickup');
    await page.locator('#inspect').waitFor({state:'visible'});
    await page.keyboard.press('Escape');
    await page.locator('#inspect').waitFor({state:'hidden'});
    await page.click('#more');
    await page.click('#mode');
    await page.locator('#photo').evaluate(image=>image.decode());
    await page.click('#more');
    await page.click('#mode');
    await verify('Candy dish');
    await page.selectOption('#view','iMac desk');
    await page.click('#useMac');
    const input=page.locator('#macGuess');
    await page.keyboard.type('waves');
    if(await input.inputValue()!=='•••••')throw Error('Guess was not masked');
    for(const action of ['Enter','arrow']){
      if(action==='Enter')await page.keyboard.press(action);
      else{await page.keyboard.type('dock');await page.click('#macTry')}
      if(await input.inputValue()||!await page.isVisible('#mac')||
         !await page.locator('#macResult').textContent())throw Error('Expected a clean retry');
    }
    await page.keyboard.press('Escape');
    await page.locator('#mac').waitFor({state:'hidden'});
    await verify('iMac desk');
    return 'Verified local 3D, pickup, saved views and simulated iMac retries without network requests.';
  }finally{
    page.off('pageerror',onError);
    page.off('requestfailed',onFailure);
    page.off('request',onRequest);
  }
}
