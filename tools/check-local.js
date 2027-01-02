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
    const inspect=page.locator('#inspect');
    const examine=async (title,dx,dy)=>{
      if(await page.isVisible('#pickup'))throw Error('Unexpected sofa pickup hint');
      // Aim at the cap or float in the Window sofa view, including its wide-screen zoom.
      const scene=page.locator('#scene');
      const {width,height}=await scene.boundingBox();
      const scale=Math.max(height,width*.647);
      await scene.click({position:{x:width/2+dx*scale,y:height/2+dy*scale}});
      await inspect.waitFor({state:'visible'});
      if(await page.textContent('#statueName')!==title)throw Error('Expected '+title);
    };
    const putBack=async()=>{
      await page.click('#return');
      await inspect.waitFor({state:'hidden'});
    };
    await page.selectOption('#view','Window sofa');
    await examine('Hemingway Whiskey',-.054,.143);
    await putBack();
    await examine('Boat key',.046,.149);
    await page.keyboard.press('Escape');
    await inspect.waitFor({state:'hidden'});
    await examine('Boat key',.046,.149);
    await putBack();
    await page.selectOption('#view','Living room');
    if(await page.isVisible('#pickup')||await page.isVisible('#board')||
       await page.locator('option[value=Tinuviel]').count())throw Error('Early yacht reveal or duplicate key');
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
    await page.selectOption('#view','Office');
    const scene=page.locator('#scene'),photo=page.locator('#photo');
    const {width,height}=await scene.boundingBox();
    const pillow=h=>({x:width/2+.206*h,y:height/2-.029*h});
    const scale=Math.min(height,Math.max(height*.57,width/1.39),Math.max(height*.4,width*1.04));
    const position=pillow(scale);
    const hint=await page.textContent('#hint');
    await scene.hover({position:{x:width/2,y:height/2+.09*scale}});
    if(await scene.evaluate(el=>el.style.cursor==='pointer'))throw Error('The quilt responds as the pillow');
    await scene.hover({position});
    if(await scene.evaluate(el=>el.style.cursor!=='pointer')||await page.isVisible('#pickup')||
       await page.textContent('#hint')!==hint||await page.textContent('#noteText'))
      throw Error('The pillow should have only a pointer cue');
    await scene.click({position});
    await page.locator('#note').waitFor({state:'visible',timeout:3500});
    const fairy=await page.textContent('#noteText');
    if(!['Tooth Fairy','Thank you','$1','$5','$20'].every(word=>fairy.includes(word))||await page.isVisible('#writeAgain'))
      throw Error('Missing or editable Tooth Fairy letter');
    await page.click('#putNoteBack');
    await page.locator('#note').waitFor({state:'hidden'});
    if(await page.textContent('#noteText'))throw Error('Letter still exposed after returning the pillow');
    await page.click('#more');
    await page.click('#mode');
    await photo.evaluate(image=>image.decode());
    await photo.click({position:pillow(Math.min(height,width/1.5))});
    const saved=page.locator('#savedPostIt canvas');
    await saved.waitFor({state:'visible',timeout:3500});
    if(await saved.getAttribute('aria-label')!==fairy)throw Error('Wrong saved letter');
    await page.keyboard.press('Escape');
    await saved.waitFor({state:'detached'});
    await page.click('#more');
    await page.click('#mode');
    await verify('Office');
    const checkHidden=async()=>{
      if(await page.locator('[aria-label*="Grinch123"],[aria-description*="Grinch123"],[alt*="Grinch123"]').count())
        throw Error('Password exposed before selecting the Post-it');
    };
    await page.selectOption('#view','Homework note');
    await checkHidden();
    await page.selectOption('#view','Refrigerator magnets');
    await checkHidden();
    // The small square between the sailing and tennis photos on the lower door.
    const notePosition=h=>({x:width/2+.0755*h,y:height/2+.25*h});
    await scene.click({position:notePosition(Math.min(height,width/.74))});
    await inspect.waitFor({state:'visible',timeout:4000});
    if(await page.textContent('#statueName')!=='Post-it'||
       !(await page.getAttribute('#turn','aria-label'))?.includes('Grinch123'))
      throw Error('Missing refrigerator clue');
    await putBack();
    await checkHidden();
    await page.press('#postItKey','Enter');
    await inspect.waitFor({state:'visible',timeout:4000});
    await page.keyboard.press('Escape');
    await inspect.waitFor({state:'hidden'});
    await page.click('#more');
    await page.click('#mode');
    await photo.evaluate(image=>image.decode());
    await checkHidden();
    await photo.click({position:notePosition(Math.min(height,width*1540/1200))});
    await page.locator('#savedPostIt canvas[aria-label*="Grinch123"]').waitFor({state:'visible',timeout:4000});
    await page.click('#savedPostIt button');
    await page.locator('#savedPostIt canvas').waitFor({state:'detached'});
    await checkHidden();
    await page.click('#more');
    await page.click('#mode');
    await verify('Refrigerator magnets');
    await page.selectOption('#view','iMac desk');
    // Pick up the standing card between the desk lamp and the sculpture.
    const deskScale=Math.min(height,Math.max(height*.57,width/1.39));
    const card={x:width/2-.237*deskScale,y:height/2-.011*deskScale};
    await scene.hover({position:card});
    if(!await scene.evaluate(el=>el.style.cursor==='pointer'))throw Error('Card is not selectable');
    await scene.click({position:card});
    const fold=page.locator('#foldCard'),detail=page.locator('#cardDetail');
    await page.getByRole('button',{name:'Fold',exact:true}).waitFor({state:'visible',timeout:5000});
    if(await page.isVisible('#writeAgain')||!(await page.textContent('#noteText')).includes('Celebrate YOU'))
      throw Error('Wrong paper picked up');
    await detail.click();
    if(await detail.getAttribute('aria-pressed')!=='true')throw Error('Missing signature close-up');
    await fold.click();
    if(await detail.getAttribute('aria-pressed')!=='false'||await fold.textContent()!=='Open')
      throw Error('Folding the card did not leave the close-up');
    await fold.click();
    await page.keyboard.press('Escape');
    await page.locator('#note').waitFor({state:'hidden'});
    await scene.click({position:card});
    await page.click('#putNoteBack');
    await page.locator('#note').waitFor({state:'hidden'});
    if(await page.textContent('#noteText'))throw Error('The card did not return to the desk');
    await verify('iMac desk');
    await page.click('#useMac');
    const input=page.locator('#macGuess');
    await page.keyboard.type('waves');
    if(await input.inputValue()!=='•••••')throw Error('Guess was not masked');
    for(const action of ['Enter','arrow']){
      if(action==='Enter')await page.keyboard.press(action);
      else{await page.keyboard.type('grinch123');await page.click('#macTry')}
      if(await input.inputValue()||!await page.isVisible('#mac')||
         await page.isVisible('#macMail')||!await page.locator('#macResult').textContent())
        throw Error('Expected a clean retry');
    }
    await page.keyboard.type('Grinch12x');
    await page.keyboard.press('Backspace');
    await page.keyboard.type('3');
    await page.keyboard.press('Enter');
    const message=page.locator('#macMail article');
    await message.waitFor({state:'visible',timeout:3000});
    if(await message.count()!==1||await input.inputValue()||await input.isVisible()||
       !await message.getByText('Santa Claus',{exact:true}).isVisible()||
       !await message.locator('blockquote').getByText('ctrl_alt_mike',{exact:true}).isVisible()||
       await message.locator('a,button,input,textarea,[contenteditable]').count())
      throw Error('Expected one read-only Santa exchange');
    await page.keyboard.press('Escape');
    await page.locator('#mac').waitFor({state:'hidden'});
    await page.click('#useMac');
    if(!await input.isVisible()||await page.isVisible('#macMail'))throw Error('iMac did not lock on exit');
    await page.keyboard.insertText('Grinch123');
    await page.click('#macTry');
    await message.waitFor({state:'visible',timeout:3000});
    await page.click('#mailClose');
    await page.locator('#mac').waitFor({state:'hidden'});
    await verify('iMac desk');
    return 'Verified local 3D, cap and key, hidden pillow letter, saved views, kitchen clue, pop-up card, iMac retries, Santa mail and relocking without network requests.';
  }finally{
    page.off('pageerror',onError);
    page.off('requestfailed',onFailure);
    page.off('request',onRequest);
  }
}
