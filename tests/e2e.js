// يشغّل التطبيق بمقاس الآيفون: npm run e2e (يحتاج Playwright)
const assert=require('node:assert/strict'),fs=require('fs'),{serve}=require('./serve.js');
const{chromium,devices}=require(process.env.PLAYWRIGHT||'playwright');
const SHOT=process.env.SHOTS;let port=8191;
(async()=>{
  const b=await chromium.launch(),errs=[];let bad=0;
  const open=async(o={})=>{const c=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1,...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_(CONNECTION|INTERNET)/.test(m.text())&&errs.push(m.text()));return{c,p}};
  const setup=async p=>{await p.fill('#s-kg','٧٥٫٥');await p.fill('#s-cm','175');await p.fill('#s-age','30');await p.click('#s-save')};
  const T={
    'أول فتحة تطلب القياسات وترفض الغلط':async(u)=>{const{p}=await open();await p.goto(u);assert.ok(await p.isVisible('#v-setup'));assert.ok(!await p.isVisible('nav'));if(SHOT)await p.screenshot({path:SHOT+'o-setup.png',fullPage:true});
      await p.click('#s-save');assert.match(await p.textContent('#s-e'),/وزنك/);await setup(p);assert.ok(await p.isVisible('#v-plan'));assert.match(await p.textContent('#pt'),/احتياجك 2,\d{3}/);if(SHOT)await p.screenshot({path:SHOT+'o-plan.png',fullPage:true})},
    'بدون إنترنت: الخادم مقفل، التطبيق ينفتح ويحفظ':async(u,s)=>{const{c,p}=await open();await p.goto(u);await setup(p);await p.waitForFunction(()=>/جاهز/.test(document.getElementById('off').textContent),null,{timeout:9000});
      await p.click('nav a[data-t=today]');await p.click('#all-am');const left=await p.textContent('#left');await p.close();s.closeAllConnections();await new Promise(r=>s.close(r));await c.setOffline(true);
      const q=await c.newPage();await q.goto(u);assert.equal(await q.textContent('#left'),left);await q.click('#all-pre');await q.click('#w2');const l2=await q.textContent('#left');assert.notEqual(l2,left);await q.reload();assert.equal(await q.textContent('#left'),l2);assert.match(await q.textContent('#wt'),/^0\.5/);
      assert.ok(await q.evaluate(()=>document.fonts.ready.then(()=>document.fonts.check('700 20px Changa','123')&&[...document.fonts].some(f=>/Changa/.test(f.family)&&f.status==='loaded'))));if(SHOT)await q.screenshot({path:SHOT+'o-today.png'})},
    'نسخة احتياطية طالعة وراجعة، والملف الغلط مرفوض':async(u)=>{const{p}=await open({acceptDownloads:true});await p.goto(u);await setup(p);await p.click('nav a[data-t=today]');await p.click('#all-lun');const left=await p.textContent('#left');await p.click('nav a[data-t=plan]');
      const[d]=await Promise.all([p.waitForEvent('download'),p.click('#b-exp')]),f=await d.path(),buf=fs.readFileSync(f);
      const{p:q}=await open();await q.goto(u);await q.setInputFiles('#file',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('{"a":1}')});await q.waitForFunction(()=>/مو نسخة/.test(document.getElementById('toast').textContent));
      await q.setInputFiles('#file',{name:'s.json',mimeType:'application/json',buffer:buf});await q.waitForSelector('nav:not([hidden])');await q.click('nav a[data-t=today]');assert.equal(await q.textContent('#left'),left);
      await q.click('nav a[data-t=plan]');await q.setInputFiles('#file',{name:'s.json',mimeType:'application/json',buffer:buf});await q.click('#cy');assert.ok(!await q.isVisible('#dc'))},
    'إضافة أكل، تعديل كمية، حذف وتراجع':async(u)=>{const{p}=await open();await p.goto(u);await setup(p);await p.click('nav a[data-t=today]');await p.click('#add-din');await p.fill('#as','تونه');await p.click('#al .fd');await p.click('#qs');const a=await p.textContent('#left');
      await p.click('#meals [data-c^=x]');assert.notEqual(await p.textContent('#left'),a);await p.click('#toast button');assert.equal(await p.textContent('#left'),a);await p.click('#q-chk');await p.fill('#qi','200');await p.check('#qc');await p.click('#qs');assert.match(await p.textContent('#q-chk'),/200/);await p.reload();assert.match(await p.textContent('#q-chk'),/200/)},
    'الوزن والخصر والرسم، وما فيه شاشة أعرض من الجوال':async(u)=>{for(const w of[360,390,760]){const{p}=await open({viewport:{width:w,height:780}});await p.goto(u);await setup(p);await p.click('nav a[data-t=progress]');await p.fill('#b-kg','75');await p.fill('#b-w','85');await p.click('#b-save');assert.match(await p.textContent('#gt'),/75/);
      for(const t of['today','plan','progress']){await p.click(`nav a[data-t=${t}]`);const z=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);assert.ok(z[0]<=z[1],t+z)}}},
    'إكمال اليوم':async(u)=>{const{p}=await open({colorScheme:'dark'});await p.goto(u);await setup(p);await p.click('nav a[data-t=today]');for(const m of['am','pre','post','lun','din'])await p.click('#all-'+m);assert.match(await p.textContent('#leftl'),/كمّلت/)},
  };
  await Promise.all(Object.entries(T).map(async([n,f])=>{const P=port++,s=await serve(P);try{await f(`http://localhost:${P}/Kalori/`,s);console.log('ok   '+n)}catch(e){bad++;console.log('FAIL '+n+'\n     '+e.message.split('\n').slice(0,6).join('\n     '))}s.closeAllConnections();s.close()}));
  if(errs.length){bad++;console.log('أخطاء: ',errs)}await b.close();process.exit(bad?1:0);
})();
