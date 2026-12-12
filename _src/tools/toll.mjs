import {createRequire} from 'module';
const {chromium}=createRequire(process.argv[2]+'/')('playwright');
const b=await chromium.launch();
for (const rm of [false,true]) {
const ctx=await b.newContext({viewport:{width:390,height:844},reducedMotion:rm?'reduce':'no-preference',hasTouch:true,isMobile:true});
const p=await ctx.newPage();
await p.goto('http://127.0.0.1:8030/?begin&pace=page&seed=7'); await p.waitForTimeout(3600);
const step=async(re)=>{ await p.getByRole('button',{name:re}).click(); await p.waitForTimeout(250); for(let i=0;i<3;i++){ const adv=p.locator('#adv'); if(await adv.count()){ await adv.click(); await p.waitForTimeout(200);} } };
await step(/Ask what play/); await step(/mask of the Fool/); await p.waitForTimeout(3300);
await p.getByRole('button',{name:/Descend beneath/}).click(); await p.waitForTimeout(300);
console.log(rm?'reduced':'motion',JSON.stringify(await p.evaluate(()=>({scene:document.querySelector('.scene-title')?.textContent,cls:document.querySelector('#game').className,anim:getComputedStyle(document.querySelector('.play')).animationName,iter:getComputedStyle(document.querySelector('.play')).animationIterationCount,sw:document.scrollingElement.scrollWidth-innerWidth}))));
await ctx.close();}
await b.close();
