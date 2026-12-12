import {createRequire} from 'module';import fs from 'fs';
const [,,nm,dir,out]=process.argv; const {chromium}=createRequire(nm+'/')('playwright');
const b=await chromium.launch(); const BASE='http://127.0.0.1:8030/';
async function open(p,save){ await p.addInitScript(([k,v])=>{ if(!sessionStorage.getItem('done')){localStorage.setItem(k,v);sessionStorage.setItem('done','1');} },['hc.save',fs.readFileSync(`${dir}/${save}.json`,'utf8')]); await p.goto(BASE+'?pace=page'); await p.waitForTimeout(300); await p.click('#btn-continue'); await p.waitForTimeout(500); }
const probe=()=>({sw:document.scrollingElement.scrollWidth-innerWidth, inner:(()=>{const e=document.querySelector('.ms-scroll');return e?e.scrollWidth-e.clientWidth:0})(), small:[...document.querySelectorAll('button,a[href],[role=tab],select,input')].filter(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.display!=='none'&&!e.closest('[hidden]')&&(r.width<44||r.height<44)}).map(e=>(e.id||e.className)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)), tiny:[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&e.textContent.trim()&&!e.closest('svg')&&e.getBoundingClientRect().width>0&&parseFloat(getComputedStyle(e).fontSize)<12).map(e=>e.className+':'+getComputedStyle(e).fontSize)});
const res={};
for(const [w,h,tag] of [[1280,800,'d'],[390,844,'m']]){
  const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:tag==='m',isMobile:tag==='m',deviceScaleFactor:1}); 
  for(const save of ['lectern','lowsanity','kept','reckoning']){
    const p=await ctx.newPage(); await open(p,save);
    if(save==='lectern'){
      await p.click('[data-in=gold]'); await p.click('#run'); await p.waitForTimeout(200);
      await p.screenshot({path:`${out}/${tag}-lab-raw.png`});
      res[`${tag}-lab-1`]=await p.evaluate(probe);
      await p.click('#ask'); await p.waitForTimeout(100);
      await p.click('[data-mark=assign]'); await p.waitForTimeout(500);
      await p.screenshot({path:`${out}/${tag}-lab-tamper.png`}); res[`${tag}-lab-assign`]=await p.evaluate(probe);
      await p.click('[data-mark=broken]'); await p.waitForTimeout(500);
      await p.screenshot({path:`${out}/${tag}-lab-broken.png`}); res[`${tag}-lab-broken`]=await p.evaluate(probe);
      res[`${tag}-bleed-text`]=await p.evaluate(()=>{const e=document.querySelector('.bleed');const cs=getComputedStyle(e);return [cs.color,cs.backgroundColor,cs.fontSize,cs.fontFamily.slice(0,30)]});
    } else {
      await p.screenshot({path:`${out}/${tag}-${save}.png`}); res[`${tag}-${save}`]=await p.evaluate(probe);
      if(save==='lowsanity') res[`${tag}-sanity-classes`]=await p.evaluate(()=>document.querySelector('#game').className);
    }
    await p.close();
  }
  await ctx.close();
}
for(const [k,v] of Object.entries(res)) console.log(k, JSON.stringify(v));
await b.close();
