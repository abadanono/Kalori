// رقم النسخة، ونفسه في sw.js
const VER=13;
// الأكل والحسابات. القيم لكل 100 جم (أو 100 مل): [سعرات، بروتين، كارب، دهون]
// n بالعربي و e بالإنجليزي، ومثلها w/we و tip/te و why/ye
const U=(g,one,two,few,en,ens)=>({g,one,two,few,en,ens});
const PIECE=(g,en,ens=en+'s')=>U(g,'حبة','حبتين','حبات',en,ens);
const FOODS={
 oats:{n:'شوفان (جاف)',e:'Oats (dry)',v:[389,16.9,66.3,6.9],s:50},
 egg:{n:'بيض كامل',e:'Whole eggs',v:[143,12.6,.7,9.5],s:50,step:50,u:PIECE(50,'egg')},
 milk:{n:'حليب كامل الدسم',e:'Whole milk',v:[63,3.3,4.9,3.4],s:250,ml:1,step:50},
 banana:{n:'موز (بدون قشر)',e:'Banana (peeled)',v:[89,1.1,22.8,.3],s:120,u:PIECE(120,'banana')},
 coffee:{n:'قهوة سوداء بدون سكر',e:'Black coffee, no sugar',v:[1,.1,0,0],s:240,ml:1,step:60},
 whey:{n:'بروتين واي',e:'Whey protein',v:[370,86.67,2.3,1.7],s:30,step:15,u:U(30,'سكوب','سكوبين','سكوبات','scoop','scoops')},
 rice:{n:'رز أبيض (مطبوخ)',e:'White rice (cooked)',v:[130,2.7,28.2,.3],s:250,step:10},
 chicken:{n:'صدر دجاج (مطبوخ)',e:'Chicken breast (cooked)',v:[165,31,0,3.6],s:150,step:10},
 salad:{n:'سلطة خضار',e:'Vegetable salad',v:[18,.9,3.6,.2],s:150,step:50},
 veg:{n:'خضار مجمدة مشكّلة (قبل الطبخ)',e:'Frozen mixed vegetables (weighed frozen)',v:[30,2.1,4.9,0],s:150,step:25},
 carrot:{n:'جزر صغير جاهز',e:'Baby carrots',v:[35,.6,8.2,.1],s:100},
 tomato:{n:'طماطم كرزية',e:'Cherry tomatoes',v:[18,.9,3.9,.2],s:150},
 cuke:{n:'خيار',e:'Cucumber',v:[15,.7,3.6,.1],s:100},
 oil:{n:'زيت زيتون',e:'Olive oil',v:[884,0,0,100],s:10,step:5},
 nuts:{n:'مكسرات',e:'Mixed nuts',v:[594,17.3,25.4,51.5],s:30,step:5},
 dates:{n:'تمر',e:'Dates',v:[282,2.5,75,.4],s:24,step:8,u:PIECE(8,'date')},
 bread:{n:'خبز عربي',e:'Pita bread',v:[275,9.1,55.7,1.2],s:60},
 toast:{n:'توست أسمر',e:'Whole wheat toast',v:[252,12.5,42.7,3.5],s:56,step:28,u:U(28,'شريحة','شريحتين','شرائح','slice','slices')},
 pb:{n:'زبدة فول سوداني',e:'Peanut butter',v:[588,25,20,50],s:16,step:8},
 tuna:{n:'تونة بالماء (مصفّاة)',e:'Tuna in water (drained)',v:[116,25.5,0,.8],s:120},
 salmon:{n:'سلمون (مطبوخ)',e:'Salmon (cooked)',v:[206,22.1,0,12.4],s:150},
 fish:{n:'سمك أبيض (مطبوخ)',e:'White fish (cooked)',v:[128,26.2,0,2.7],s:150},
 shrimp:{n:'ربيان (مطبوخ)',e:'Shrimp (cooked)',v:[99,24,.2,.3],s:150},
 beef:{n:'لحم بقر قليل الدهن (مطبوخ)',e:'Lean beef (cooked)',v:[217,26.1,0,11.8],s:150},
 lamb:{n:'لحم غنم هبر (مطبوخ)',e:'Lean lamb (cooked)',v:[191,28.3,0,7.7],s:150},
 white:{n:'بياض بيض',e:'Egg whites',v:[52,10.900,.7,.2],s:99,step:33,u:PIECE(33,'egg white')},
 greek:{n:'زبادي يوناني خالي الدسم',e:'Greek yogurt, nonfat',v:[59,10.2,3.6,.4],s:170},
 yog:{n:'زبادي كامل الدسم',e:'Whole milk yogurt',v:[61,3.5,4.7,3.3],s:170},
 laban:{n:'لبن قليل الدسم',e:'Laban, low fat',v:[40,3.3,4.8,.9],s:250,ml:1,step:50},
 skim:{n:'حليب خالي الدسم',e:'Skim milk',v:[34,3.4,5,.1],s:250,ml:1,step:50},
 cottage:{n:'جبن قريش قليل الدسم',e:'Cottage cheese, low fat',v:[72,12.4,2.7,1],s:100},
 cheddar:{n:'جبن شيدر',e:'Cheddar cheese',v:[403,23,3,33],s:28},
 potato:{n:'بطاطس مسلوقة',e:'Boiled potato',v:[87,1.9,20.1,.1],s:200},
 sweet:{n:'بطاطا حلوة مشوية',e:'Baked sweet potato',v:[90,2,20.7,.2],s:200},
 pasta:{n:'مكرونة (مطبوخة)',e:'Pasta (cooked)',v:[158,5.8,30.900,.9],s:200},
 brown:{n:'رز بني (مطبوخ)',e:'Brown rice (cooked)',v:[123,2.7,25.6,1],s:200},
 lentil:{n:'عدس (مطبوخ)',e:'Lentils (cooked)',v:[116,9,20.1,.4],s:200},
 ful:{n:'فول مدمس بدون زيت',e:'Fava beans, no oil',v:[110,7.6,19.7,.4],s:200},
 chick:{n:'حمص حب (مسلوق)',e:'Chickpeas (boiled)',v:[164,8.9,27.4,2.6],s:150},
 hummus:{n:'حمص بطحينة',e:'Hummus',v:[177,4.9,20.1,8.6],s:60},
 broc:{n:'بروكلي (مطبوخ)',e:'Broccoli (cooked)',v:[35,2.4,7.2,.4],s:150},
 apple:{n:'تفاح',e:'Apple',v:[52,.3,13.8,.2],s:180,u:PIECE(180,'apple')},
 orange:{n:'برتقال',e:'Orange',v:[47,.9,11.8,.1],s:130,u:PIECE(130,'orange')},
 kiwi:{n:'كيوي (بدون قشر)',e:'Kiwi (peeled)',v:[61,1.1,14.7,.5],s:75,step:75,u:PIECE(75,'kiwi')},
 grapes:{n:'عنب',e:'Grapes',v:[69,.7,18.1,.2],s:100},
 melon:{n:'بطيخ',e:'Watermelon',v:[30,.6,7.6,.2],s:300},
 avo:{n:'أفوكادو',e:'Avocado',v:[160,2,8.5,14.7],s:70},
 honey:{n:'عسل',e:'Honey',v:[304,.3,82.4,0],s:20,step:5},
 sugar:{n:'سكر',e:'Sugar',v:[387,0,100,0],s:5,step:5},
 almond:{n:'لوز',e:'Almonds',v:[579,21.2,21.6,49.900],s:30,step:5},
 choc:{n:'شوكولاتة داكنة',e:'Dark chocolate',v:[598,7.8,45.900,42.6],s:20,step:5},
 juice:{n:'عصير برتقال',e:'Orange juice',v:[45,.7,10.4,.2],s:250,ml:1,step:50},
 soda:{n:'مشروب غازي عادي',e:'Regular soda',v:[42,0,10.6,0],s:330,ml:1,step:110},
 butter:{n:'زبدة',e:'Butter',v:[717,.9,.1,81.1],s:10,step:5},
};
const MEALS=[
 {id:'am',n:'الصباح',e:'Morning',w:'أول ما تقوم',we:'When you wake up',pi:'#fff',tip:'متوسطة عشان تنهضم قبل الجيم بساعة ونص إلى ساعتين. لا تفوّتها، هذي طاقتك.',te:'Medium sized, so it settles in the hour and a half to two hours before the gym. Do not skip it, this is your energy.'},
 {id:'pre',n:'قبل الجيم',e:'Before the gym',w:'مع القهوة وأنت طالع',we:'With your coffee, on the way out',pi:'#1b1718',tip:'السكر في القهوة سعرات زيادة، خلّها سادة.',te:'Sugar in coffee is extra calories. Keep it black.'},
 {id:'post',n:'بعد الجيم',e:'After the gym',w:'أول ما ترجع',we:'As soon as you are back',pi:'#1b1718',pb:'#8a8283',tip:'اخلط السكوب مع الماء. ما يلزمك تنتظر 30 دقيقة، لو جعت ابدأ الغداء على طول.',te:'Mix the scoop with water. No need to wait 30 minutes: if you are hungry, start lunch right away.'},
 {id:'lun',n:'الغداء',e:'Lunch',w:'بعد البروتين',we:'After the protein',pi:'#fff',tip:'اللبن أو الزبادي مع الرز يشبّعك بكمية أقل.',te:'Yogurt with the rice fills you up on a smaller portion.'},
 {id:'din',n:'العشاء',e:'Dinner',w:'آخر وجبة',we:'Last meal',pi:'#fff',tip:'',te:''},
];
const BASE=[
 {id:'oats',m:'am',f:'oats',g:70},
 {id:'egg',m:'am',f:'egg',g:100},
 {id:'milk',m:'am',f:'milk',g:200},
 {id:'ban',m:'am',f:'banana',g:120},
 {id:'nuts',m:'am',f:'nuts',g:20},
 {id:'ban2',m:'pre',f:'banana',g:120},
 {id:'cof',m:'pre',f:'coffee',g:240},
 {id:'whey',m:'post',f:'whey',g:30},
 {id:'rice',m:'lun',f:'rice',g:230},
 {id:'veg',m:'lun',f:'veg',g:150,why:'ثلث كيس 450 جم. مع الرز آخر 8 دقائق، أو في الميكروويف',ye:'A third of a 450 g bag. With the rice for the last 8 minutes, or microwaved'},
 {id:'chk',m:'lun',f:'chicken',g:150},
 {id:'yog',m:'lun',f:'yog',g:170,why:'يشبّع ويزيد البروتين مع رز أقل',ye:'Filling, and adds protein with less rice'},
 {id:'kw',m:'lun',f:'kiwi',g:75,why:'فيتامين C وألياف',ye:'Vitamin C and fibre'},
 {id:'oil',m:'lun',f:'oil',g:15,why:'زيت الطبخ محسوب هنا',ye:'Your cooking oil counts here'},
 {id:'rice2',m:'din',f:'rice',g:250},
 {id:'chk2',m:'din',f:'chicken',g:150},
 {id:'kw2',m:'din',f:'kiwi',g:75},
 {id:'oil2',m:'din',f:'oil',g:15},
 // انشالت من الخطة، وتبقى هنا عشان الأيام القديمة اللي انسجلت فيها
 {id:'milk2',m:'post',f:'milk',g:0},
 {id:'sal',m:'lun',f:'salad',g:0},
 {id:'sal2',m:'din',f:'salad',g:0},
 {id:'org',m:'lun',f:'orange',g:0},
 {id:'apl',m:'din',f:'apple',g:0},
];
// القياسات تنكتب في أول فتحة وتبقى على الجوال، ما فيه قيم شخصية هنا
const START={kg:0,cm:0,age:0,sex:'m',days:5,goal:'recomp',adj:-260,adjAt:'',over:{},pv:2,at:0};
const ACT={2:1.4,3:1.45,4:1.5,5:1.55,6:1.6},GOAL={lean:1.05,recomp:1,cut:.85};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),rnd=(x,s)=>Math.round(x/s)*s;
const nut=(v,g)=>v.map(x=>x*g/100);
const add4=(a,b)=>a.map((x,i)=>x+b[i]);
const sumOf=list=>list.reduce((a,x)=>add4(a,nut(x.v,x.g)),[0,0,0,0]);
function energy(p){
  const bmr=10*p.kg+6.25*p.cm-5*p.age+(p.sex==='f'?-161:5),keep=bmr*(ACT[p.days]||1.55);
  return{bmr,keep:rnd(keep,10),target:Math.max(rnd(bmr,10),rnd(keep*GOAL[p.goal]+(p.adj||0),10))};
}
// يوزّع السعرات: الرز أولاً، ثم الشوفان والزيت والمكسرات عند الحاجة
function makePlan(p){
  const t=energy(p).target,o=p.over||{},L=BASE.map(b=>({...b,v:FOODS[b.f].v,g:o[b.id]??b.g})),by=Object.fromEntries(L.map(x=>[x.id,x]));
  const gap=()=>t-sumOf(L)[0];
  const flex=(ids,lo,hi,st)=>{for(let r=0;r<3;r++){const free=ids.filter(i=>o[i]==null&&(gap()>0?by[i].g<hi:by[i].g>lo));if(!free.length)return;
    const w=free.reduce((a,i)=>a+Math.max(by[i].g,1),0),d=gap();for(const i of free){const x=by[i];x.g=clamp(rnd(x.g+d*(Math.max(x.g,1)/w)/x.v[0]*100,st),lo,hi)}}};
  flex(['rice','rice2'],120,300,10);
  if(Math.abs(gap())>25)flex(['oats'],50,100,5);
  if(Math.abs(gap())>45)flex(['oil','oil2'],0,15,5);
  if(Math.abs(gap())>25)flex(['nuts'],10,40,5);
  if(gap()>25)flex(['rice','rice2'],120,450,10);
  return L;
}
// هدف اليوم من خطته: الرقم المحسوب إذا قريب، وإلا مجموع الأصناف
const goalOf=(L,t)=>{const s=sumOf(L)[0];return Math.abs(t-s)<=45?t:rnd(s,10)};
// خطة يوم بدأ فيه المستخدم: تبقى ثابتة لو تغيّرت الخطة العامة
const dayList=(d,L)=>d&&d.plan?BASE.filter(b=>d.plan[b.id]).map(b=>({...b,g:d.plan[b.id][0],v:d.plan[b.id].slice(1)})):L;
// يطبّق الخطة الجديدة على يوم بدأ: اللي انأكل يبقى كما هو، والوجبة المكتملة ما تتغيّر
function freeze(d,L,t){
  const old=dayList(d,null),on=id=>!!(d.items[id]&&d.items[id].on),P={},put=x=>{P[x.id]=[x.g,...x.v]};
  const full=new Set(old?MEALS.filter(m=>{const a=old.filter(x=>x.m===m.id&&(x.g>0||on(x.id)));return a.length&&a.every(x=>on(x.id))}).map(m=>m.id):[]);
  for(const x of L)if(!full.has(x.m))put(x);
  for(const x of old||[])if(full.has(x.m)||on(x.id))put(x);
  d.plan=P;d.target=goalOf(dayList(d,null),t);return d;
}
// صنف مشال: والأصناف اللي حلّت محله
const SWAP={org:['kw'],apl:['kw2'],sal:['yog','veg','kw'],sal2:['kw2']};
// يوم قديم انسجل قبل تثبيت الخطط: خطته هي الكميات اللي علّم عليها، ومعها اللي ما علّم عليه
function adopt(d,L,t){
  const on=id=>!!(d.items[id]&&d.items[id].on),gone=new Set(L.filter(x=>!x.g&&on(x.id)).flatMap(x=>SWAP[x.id]||[]));d.plan={};
  for(const x of L)if(on(x.id))d.plan[x.id]=[d.items[x.id].g,...x.v];else if(x.g>0&&!gone.has(x.id))d.plan[x.id]=[x.g,...x.v];
  d.target=goalOf(dayList(d,null),t);return d;
}
const dayNo=k=>{const[y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const keyOf=n=>new Date(n*864e5).toISOString().slice(0,10);
function slope(ps){const n=ps.length,mx=ps.reduce((a,p)=>a+p.x,0)/n,my=ps.reduce((a,p)=>a+p.y,0)/n,q=ps.reduce((a,p)=>a+(p.x-mx)**2,0);
  return q?ps.reduce((a,p)=>a+(p.x-mx)*(p.y-my),0)/q:0}
// body: [{date,kg,waist}]، from: يوم بداية الخطة أو آخر تعديل
function advise(body,p,today,from){
  const t=dayNo(today),lo=Math.max(t-28,from?dayNo(from)+5:-1e9);
  const w=body.filter(b=>b.kg&&dayNo(b.date)>=lo&&dayNo(b.date)<=t).map(b=>({x:dayNo(b.date),y:b.kg})).sort((a,b)=>a.x-b.x);
  const z=body.filter(b=>b.waist&&dayNo(b.date)>=lo&&dayNo(b.date)<=t).map(b=>({x:dayNo(b.date),y:b.waist})).sort((a,b)=>a.x-b.x);
  if(!from||w.length<3||w.at(-1).x-w[0].x<9)return{wait:1};
  const rate=slope(w)*7,waist=z.length>1?z.at(-1).y-z[0].y:0,g=p.goal;
  let d=0;
  if(g==='lean')d=rate>.35||(waist>=1&&rate>.05)?-150:rate<.05?150:0;
  if(g==='recomp')d=rate>.15||waist>=1?-150:rate<-.2?150:0;
  if(g==='cut')d=rate>-.25?-150:rate<-.9?150:0;
  if(g==='lean'&&d>0&&waist>=1)d=0;
  return{rate,waist,d,n:w.length};
}
// ينظّف أي نسخة محفوظة أو ملف احتياطي قبل ما يستخدمه التطبيق
const DAY=/^\d{4}-\d\d-\d\d$/,okN=(x,a,b)=>typeof x==='number'&&isFinite(x)&&x>=a&&x<=b;
function clean(o){
  const s={lang:'ar',profile:{...START},days:{},body:{},backup:''};if(!o||typeof o!=='object')return s;
  if(o.lang==='en')s.lang='en';
  const p=o.profile||{};
  if(okN(p.kg,35,250)&&okN(p.cm,130,230)&&okN(p.age,18,90)){
    s.profile={...START,kg:p.kg,cm:p.cm,age:p.age,sex:p.sex==='f'?'f':'m',days:ACT[p.days]?p.days:5,goal:GOAL[p.goal]?p.goal:'recomp',adj:okN(p.adj,-1500,1500)?p.adj:0,adjAt:DAY.test(p.adjAt)?p.adjAt:'',at:1};
    // خطة 2 تبدأ بسعرات أقل. اللي ما عدّل سعراته ينتقل لها مرة وحدة
    if(p.pv!==2&&s.profile.goal==='recomp'&&s.profile.adj===-110)s.profile.adj=START.adj;
    s.profile.over=Object.fromEntries(BASE.filter(b=>okN(p.over?.[b.id],0,3000)).map(b=>[b.id,p.over[b.id]]));
  }
  for(const[k,d]of Object.entries(o.days||{})){if(!DAY.test(k)||!d||typeof d!=='object')continue;
    const n={date:k,items:{},extra:[],water:okN(d.water,0,8000)?d.water:0};
    for(const b of BASE){const q=d.items?.[b.id];if(q&&okN(q.g,0,3000))n.items[b.id]={on:!!q.on,g:q.g}}
    for(const x of Array.isArray(d.extra)?d.extra.slice(0,60):[])if(x&&MEALS.some(m=>m.id===x.m)&&okN(x.g,0,3000)&&Array.isArray(x.v)&&x.v.length===4&&x.v.every(v=>okN(v,0,5000)))
      n.extra.push({id:String(x.id).replace(/[^\w-]/g,'').slice(0,40)||'x'+n.extra.length,m:x.m,f:FOODS[x.f]?x.f:'own',n:String(x.n||'').slice(0,60),v:x.v,g:x.g});
    // خطة اليوم المثبتة: [الكمية، ثم القيم لكل 100]
    if(okN(d.target,300,9000)&&d.plan&&typeof d.plan==='object'){n.plan={};n.target=d.target;for(const b of BASE){const q=d.plan[b.id];if(Array.isArray(q)&&q.length===5&&okN(q[0],0,3000)&&q.every(v=>okN(v,0,3000)))n.plan[b.id]=q}if(!Object.keys(n.plan).length){delete n.plan;delete n.target}}
    if(Array.isArray(d.sum)&&d.sum.length===4&&d.sum.every(v=>okN(v,0,50000)))n.sum=d.sum;
    s.days[k]=n}
  for(const[k,b]of Object.entries(o.body||{}))if(DAY.test(k)&&b){const n={date:k};if(okN(b.kg,35,250))n.kg=b.kg;if(okN(b.waist,45,200))n.waist=b.waist;if(n.kg||n.waist)s.body[k]=n}
  if(DAY.test(o.backup))s.backup=o.backup;
  return s;
}
if(typeof module!=='undefined')module.exports={VER,FOODS,MEALS,BASE,START,energy,makePlan,sumOf,advise,clean,dayList,freeze,adopt,goalOf,keyOf,dayNo};
