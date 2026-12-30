{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const f0=x=>Math.round(x).toLocaleString('en-US'),f1=x=>(Math.round(x*10)/10).toLocaleString('en-US');
const num=s=>{const t=String(s).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/[٫,،]/g,'.').trim();return/^\d+(\.\d+)?$/.test(t)?+t:NaN};
const norm=s=>s.replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
const tr=(ar,en)=>S.lang==='en'?en:ar;
const fname=f=>tr(FOODS[f].n,FOODS[f].e),mname=m=>tr(m.n,m.e);
const count=(n,u)=>S.lang==='en'?f1(n)+' '+(n===1?u.en:u.ens):n===1?u.one:n===2?u.two:Number.isInteger(n)&&n>2&&n<11?n+' '+u.few:f1(n)+' '+u.one;
const CHECK='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8.5l3.200 3.200L13 4.500"/></svg>';
const BIN='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg>';
const WATER=3000,MAC=()=>[[tr('بروتين','Protein'),1],[tr('كارب','Carbs'),2],[tr('دهون','Fat'),3]];

/* ---------- التخزين: كل شيء على هذا الجوال ---------- */
const LS='saarati.v1';
let S=clean(null);
try{const raw=localStorage.getItem(LS);if(raw){try{S=clean(JSON.parse(raw))}catch{localStorage.setItem(LS+'-unreadable',raw)}}}catch{}
function keep(){try{localStorage.setItem(LS,JSON.stringify(S));return true}catch{toast(tr('ما انحفظ. ذاكرة الجوال ممتلئة أو محجوبة.','Could not save. The phone’s storage is full or blocked.'));return false}}
function save(p,v){if(p==='profile')S.profile={...START,...v,at:1};else{const b=p[0]==='d'?S.days:S.body,k=p.slice(2);if(v)b[k]=v;else delete b[k]}keep()}

/* ---------- اليوم ---------- */
// اليوم يبدأ 3 الفجر، عشان العشاء المتأخر ينحسب على يومه
const today=()=>{const d=new Date(Date.now()-108e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fmt=(k,o)=>new Intl.DateTimeFormat(S.lang==='en'?'en-GB':'ar-u-ca-gregory-nu-latn',{timeZone:'UTC',...o}).format(new Date(k+'T12:00:00Z'));
let tab='today',day=today(),last=today(),sel=null;
const plan=()=>makePlan(S.profile);
const goalK=L=>goalOf(L,energy(S.profile).target);
const planOf=k=>dayList(S.days[k],plan());
const goalDay=k=>S.days[k]?.plan?S.days[k].target:goalK(plan());
const rec=k=>JSON.parse(JSON.stringify(S.days[k]||{date:k,items:{},extra:[],water:0}));
function rows(k){
  const r=rec(k),L=planOf(k).map(x=>{const q=r.items[x.id]||{};return{...x,n:fname(x.f),g:q.g??x.g,pg:x.g,on:!!q.on}}).filter(x=>x.g>0||x.on);
  return[...L,...r.extra.map(x=>({...x,n:FOODS[x.f]?fname(x.f):x.n,on:true,ex:1}))];
}
const eaten=k=>sumOf(rows(k).filter(x=>x.on));
// أول ما يعلّم على أكل، خطة ذاك اليوم تتثبت. ولو ألغى كل شيء ترجع تتبع الخطة العامة
function commit(r){
  if(!Object.keys(r.items).length&&!r.extra.length){delete r.plan;delete r.target}else if(!r.plan)freeze(r,plan(),energy(S.profile).target);
  S.days[r.date]=r;r.sum=eaten(r.date).map(x=>Math.round(x*10)/10);save('d-'+r.date,r);render();
}
// بعد ما يغيّر المستخدم خطته بنفسه، أو يضغط زر التطبيق
function applyToday(){const k=today();if(!S.days[k]?.plan)return;const r=rec(k);freeze(r,plan(),energy(S.profile).target);commit(r)}
const stale=()=>{const k=today(),d=S.days[k];if(day!==k||!d?.plan)return false;const f=freeze(JSON.parse(JSON.stringify(d)),plan(),energy(S.profile).target);const key=o=>JSON.stringify(Object.keys(o.plan).filter(i=>o.plan[i][0]>0).sort().map(i=>[i,o.plan[i]]));return key(f)!==key(d)};

const PL=MEALS.map(m=>m.id);
function buildBar(){
  const L=planOf(day),kc=PL.map(m=>sumOf(L.filter(x=>x.m===m))[0]),tot=kc.reduce((a,b)=>a+b,0);let s='';
  s+='<rect x="0" y="59" width="122" height="10" fill="#e9e4e4"/><rect x="238" y="59" width="122" height="10" fill="#e9e4e4"/><rect x="0" y="65.500" width="360" height="3.500" fill="#8f8486"/><rect x="122" y="61" width="116" height="6" fill="#d5cdce"/>';
  s+='<path d="M140 61v6M146 61v6M152 61v6M158 61v6M164 61v6M196 61v6M202 61v6M208 61v6M214 61v6M220 61v6" stroke="#8f8486" stroke-width="1.500"/>';
  for(const x of[118,234])s+=`<rect x="${x}" y="50" width="8" height="28" rx="2" fill="#e9e4e4"/><rect x="${x}" y="68" width="8" height="10" rx="2" fill="#8f8486"/>`;
  let at=0;
  PL.forEach((m,i)=>{const w=8+kc[i]/tot*56;for(const side of[0,1]){const x=side?243+at:117-at-w,id='cp'+i+side;
    s+=`<clipPath id="${id}"><rect x="${x}" y="4" width="${w}" height="120" rx="3.500"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="4" width="${w}" height="120" fill="var(--red)"/><rect x="${x}" y="4" width="${w}" height="120" fill="#fff" opacity=".16"/><g class="fill" data-m="${m}" style="transform:scaleY(0)"><rect x="${x}" y="4" width="${w}" height="120" fill="var(--p-${m})"/><rect x="${x}" y="4" width="${Math.min(3,w/4)}" height="120" fill="#fff" opacity=".28"/><rect x="${x+w-Math.min(3,w/4)}" y="4" width="${Math.min(3,w/4)}" height="120" fill="#000" opacity=".2"/></g></g><rect x="${x+.75}" y="4.750" width="${w-1.5}" height="118.500" rx="3" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.500"/>`}
    at+=w+2.5});
  for(const x of[117-at-7,243+at])s+=`<rect x="${x}" y="54" width="7" height="20" rx="2" fill="#e9e4e4"/>`;
  return s;
}
let barKey='';
const unit=x=>FOODS[x.f]?.ml?tr('مل','ml'):tr('جم','g');
function sub(x){const u=FOODS[x.f]?.u,k=x.v[0]*x.g/100,p=x.v[1]*x.g/100;return(u?count(Math.round(x.g/u.g*10)/10,u)+' · ':'')+f0(k)+tr(' سعرة',' kcal')+(p>=1?' · '+f0(p)+tr(' بروتين',' g protein'):'')}
function drawToday(){
  const R=rows(day),L=planOf(day),T=goalDay(day),e=sumOf(R.filter(x=>x.on)),pt=sumOf(L),left=T-e[0],now=today();
  $('dname').textContent=day===now?tr('اليوم','Today'):dayNo(now)-dayNo(day)===1?tr('أمس','Yesterday'):fmt(day,dayNo(now)-dayNo(day)<7?{weekday:'long'}:{day:'numeric',month:'long'});
  $('next').disabled=day>=now;$('prev').disabled=dayNo(now)-dayNo(day)>=119;
  // وش الناقص: الأصناف اللي ما انعلّم عليها، أو اللي كميتها أقل من الخطة
  const un=R.filter(x=>!x.on),less=R.filter(x=>x.on&&!x.ex&&x.pg-x.g>0).map(x=>({...x,d:x.v[0]*(x.pg-x.g)/100})).filter(x=>x.d>=10),mk=x=>x.v[0]*x.g/100,sep=tr('، ',', '),near=day<now||un.length<=4;
  // هدف اليوم مقرّب، فاليوم اللي كل أصنافه معلّمة بكمياتها كامل
  const done=Math.abs(left)<=(!un.length&&!less.length&&!R.some(x=>x.ex)?50:25);
  $('left').textContent=f0(done?e[0]:Math.abs(left));
  $('leftl').textContent=done?tr('سعرة، كمّلت يومك','kcal, day complete'):left>0?tr('سعرة باقية من ','kcal left of ')+f0(T):tr('سعرة فوق هدفك ','kcal over your ')+f0(T);
  $('mac').innerHTML=MAC().map(([n,i])=>`<div><b>${n}</b><span><i>${f0(e[i])}</i> ${tr('من','of')} ${f0(pt[i])} ${tr('جم','g')}</span><div class="track"><i style="width:${clamp(e[i]/pt[i]*100,0,100)}%"></i></div></div>`).join('');
  const bk=JSON.stringify(L.map(x=>x.g));if(bk!==barKey){barKey=bk;$('bar').innerHTML=buildBar()}
  requestAnimationFrame(()=>{for(const m of PL){const a=R.filter(x=>x.m===m&&!x.ex),t=sumOf(a)[0],d=sumOf(a.filter(x=>x.on))[0];
    for(const g of $('bar').querySelectorAll(`[data-m=${m}]`))g.style.transform=`scaleY(${t?a.every(x=>x.on)?1:d/t:0})`}});
  $('miss').hidden=done||left<=0||!R.some(x=>x.on)||!near||!(un.length||less.length);
  $('miss-t').textContent=un.length?tr('ما علّمت على: ','Not ticked: ')+un.map(x=>x.n.replace(/ \(.*\)/,'')+' '+mname(MEALS.find(m=>m.id===x.m))+' ('+f0(mk(x))+')').join(sep):tr('كل الأصناف معلّمة، والفرق من كميات أقل من الخطة: ','Everything is ticked. The gap is from smaller amounts: ')+less.map(x=>x.n.replace(/ \(.*\)/,'')+' (−'+f0(x.d)+')').join(sep);
  $('miss-go').hidden=!un.length;$('miss-go').textContent=tr('أكلتها','I ate these');
  $('stale').hidden=!stale();
  const w=S.days[day]?.water||0;$('wt').textContent=f1(w/1000)+tr(' من ',' of ')+WATER/1000+tr(' لتر',' L')+(w>=WATER?tr('، تمام',', done'):'');
  $('segs').innerHTML=Array.from({length:12},(_,i)=>`<i class="${w>=(i+1)*250?'on':''}"></i>`).join('');$('wm').disabled=!w;
  $('meals').innerHTML=MEALS.map(m=>{const a=R.filter(x=>x.m===m.id),k=sumOf(a),all=a.length&&a.every(x=>x.on);
    return`<section class="blk" style="--pc:var(--p-${m.id});--pi:${m.pi}${m.pb?`;--pb:${m.pb}`:''}"><div class="in"><div class="mh"><span class="plate"></span><div><h2>${mname(m)}</h2><p>${tr(m.w,m.we)}</p></div><p><b class="num" style="font-size:21px;color:var(--ink)">${f0(k[0])}</b> ${tr('سعرة','kcal')}</p></div>${m.tip?`<p class="tip">${tr(m.tip,m.te)}</p>`:''}
    ${a.map(x=>{const id=esc(x.id),n=esc(x.n);return`<div class="it ${x.on?'on':''}"><button class="ck" id="c-${id}" data-c="${id}" role="checkbox" aria-checked="${x.on}" aria-label="${tr('أكلت','Ate')} ${n}"><i>${CHECK}</i></button><div><b>${n}</b><small>${sub(x)}</small></div><button class="qty" id="q-${id}" data-q="${id}" aria-label="${tr('عدّل كمية','Edit amount of')} ${n}"><span class="num">${f0(x.g)}</span> ${unit(x)}</button></div>`}).join('')}
    <div class="mf"><button class="btn" id="all-${m.id}" data-all="${m.id}">${all?tr('ألغِ التعليم','Clear ticks'):tr('أكلتها كلها','Ate it all')}</button><button class="btn" id="add-${m.id}" data-add="${m.id}">${tr('أضف أكل ثاني','Add other food')}</button></div></div></section>`}).join('');
}
$('miss-go').onclick=()=>{const d=day,r=rec(d),u=rows(d).filter(x=>!x.on);for(const x of u)r.items[x.id]={on:true,g:x.g};commit(r);toast(tr('علّمت عليها','Ticked'),()=>{const r=rec(d);for(const x of u)delete r.items[x.id];commit(r)})};
$('st-go').onclick=()=>{applyToday();toast(tr('طبّقت الخطة الجديدة على اليوم','New plan applied to today'))};
$('prev').onclick=()=>{day=keyOf(dayNo(day)-1);render()};
$('next').onclick=()=>{if(day<today())day=keyOf(dayNo(day)+1);render()};
const water=d=>{const r=rec(day);r.water=clamp((r.water||0)+d,0,8000);commit(r)};
$('w1').onclick=()=>water(250);$('w2').onclick=()=>water(500);$('wm').onclick=()=>water(-250);
$('meals').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;const{c,q,all,add}=b.dataset;
  if(c){const x=rows(day).find(x=>x.id===c);if(x.ex)return removeExtra(c);const r=rec(day);r.items[c]={on:!x.on,g:x.g};if(x.on&&x.g===x.pg)delete r.items[c];commit(r)}
  if(all){const a=rows(day).filter(x=>x.m===all&&!x.ex),on=!rows(day).filter(x=>x.m===all).every(x=>x.on),r=rec(day);for(const x of a){r.items[x.id]={on,g:x.g};if(!on&&x.g===x.pg)delete r.items[x.id]}commit(r)}
  if(q)openQty(q);if(add)openAdd(add);
};
function removeExtra(id){const r=rec(day),d=day,x=r.extra.find(x=>x.id===id);r.extra=r.extra.filter(x=>x.id!==id);commit(r);toast(tr('حذفت ','Removed ')+(FOODS[x.f]?fname(x.f):x.n),()=>{const r=rec(d);r.extra.push(x);commit(r)})}

/* ---------- نافذة الكمية ---------- */
let Q=null;
function openQty(id,fresh){
  const x=fresh||rows(day).find(x=>x.id===id);Q={x,fresh,day};
  $('qn').textContent=x.n;$('qi').value=f1(x.g).replace(/,/g,'');$('qc').checked=false;
  $('qa').hidden=$('qr').hidden=!!(x.ex||fresh);$('qd').hidden=!(x.ex&&!fresh);$('qs').textContent=fresh?tr('أضف','Add'):tr('احفظ','Save');
  qInfo();$('dq').showModal();
}
const qStep=()=>FOODS[Q.x.f]?.step||(Q.x.u1?Q.x.g:10);
function qInfo(){const g=num($('qi').value);$('qk').textContent=g>=0?unit(Q.x)+' · '+sub({...Q.x,g}):tr('اكتب رقم بال'+unit(Q.x),'Enter a number in '+unit(Q.x));$('qs').disabled=!(g>=0&&g<=3000)}
$('qi').oninput=qInfo;
const bump=d=>{const g=num($('qi').value)||0;$('qi').value=clamp(g+d*qStep(),0,3000);qInfo()};
$('qm').onclick=()=>bump(-1);$('qp').onclick=()=>bump(1);
$('qr').onclick=()=>{const r=rec(Q.day),o=r.items[Q.x.id];if(o?.on)r.items[Q.x.id]={on:true,g:Q.x.pg};else delete r.items[Q.x.id];commit(r);$('dq').close()};
$('qd').onclick=()=>{$('dq').close();removeExtra(Q.x.id)};
$('qf').onsubmit=e=>{
  e.preventDefault();const g=num($('qi').value);if(!(g>=0&&g<=3000))return;const r=rec(Q.day),x=Q.x;
  if(Q.fresh){if(g>0)r.extra.push({id:x.id,m:x.m,f:x.f,n:x.n,v:x.v,g})}
  else if(x.ex){r.extra=r.extra.map(y=>y.id===x.id?{...y,g}:y).filter(y=>y.g>0)}
  else{
    if($('qc').checked){save('profile',{...S.profile,over:{...S.profile.over,[x.id]:g}});if(x.on)r.items[x.id]={on:g>0,g};else delete r.items[x.id];if(r.plan&&r.date===today()){freeze(r,plan(),energy(S.profile).target);r.plan[x.id]=[g,...x.v];r.target=goalOf(dayList(r,null),energy(S.profile).target)}}
    else r.items[x.id]={on:x.on&&g>0,g};
  }
  commit(r);$('dq').close();
};

/* ---------- إضافة أكل ---------- */
let addTo='am';
const newId=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
function openAdd(m){addTo=m;$('an').textContent=tr('أضف إلى ','Add to ')+mname(MEALS.find(x=>x.id===m));$('as').value='';$('ad').open=false;$('af').reset();$('ae').textContent='';list();$('da').showModal()}
function recent(){const o={};for(const k of Object.keys(S.days).sort().reverse().slice(0,30))for(const x of S.days[k].extra||[]){const i=FOODS[x.f]?x.f:'own '+x.n;o[i]??=x}return Object.values(o).slice(0,5)}
let found=[];
function list(){
  const q=norm($('as').value.trim()),r=recent(),used=new Set(r.map(x=>x.f)),hay=x=>norm(FOODS[x.f]?FOODS[x.f].n+' '+FOODS[x.f].e:x.n);
  found=[...r.map(x=>({f:x.f,n:FOODS[x.f]?fname(x.f):x.n,v:x.v,g:x.g})),...Object.entries(FOODS).filter(([f])=>!used.has(f)).map(([f,x])=>({f,n:fname(f),v:x.v,g:x.s}))].filter(x=>hay(x).includes(q));
  $('al').innerHTML=found.map((x,i)=>`<button class="fd" data-i="${i}"><b style="font-weight:600">${esc(x.n)}</b><small>${f0(x.g)} ${unit(x)} · ${f0(x.v[0]*x.g/100)} ${tr('سعرة','kcal')}</small></button>`).join('')||`<p class="cap">${tr('ما لقيته. أضفه بنفسك من تحت.','Not found. Add it yourself below.')}</p>`;
}
$('as').oninput=list;
$('al').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$('da').close();openQty(null,{...found[b.dataset.i],id:newId(),m:addTo})};
$('af').onsubmit=e=>{
  e.preventDefault();const n=$('a-n').value.trim(),k=num($('a-k').value),o=['a-p','a-c','a-f'].map(i=>$(i).value.trim()===''?0:num($(i).value));
  if(!n||!(k>=0&&k<=5000)||o.some(x=>!(x>=0&&x<=1000))){$('ae').textContent=!n?tr('اكتب اسم الأكل.','Enter the food’s name.'):tr('السعرات والجرامات لازم تكون أرقام.','Calories and grams must be numbers.');return}
  const r=rec(day);r.extra.push({id:newId(),m:addTo,f:'own',n,v:[k,...o],g:100});commit(r);$('da').close();
};
for(const d of[$('dq'),$('da'),$('dc')])d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});

/* ---------- خطتي ---------- */
function drawPlan(){
  const p=S.profile,E=energy(p),L=plan(),T=goalK(L),s=sumOf(L),mx=Math.max(T,E.keep);
  $('pt').textContent=tr('احتياجك '+f0(T)+' سعرة في اليوم','You need '+f0(T)+' kcal a day');
  $('pl').textContent=p.goal==='recomp'?tr('هدفك تبني عضل ووزنك ثابت.','Your goal is more muscle at the same weight.')+(T<E.keep-50?tr(` المعادلة تقدّر ثبات وزنك عند ${f0(E.keep)} سعرة، ونبدأ تحتها عشان ما تطلع لك دهون، وبعدها نعدّل حسب ميزانك.`,` The formula puts your maintenance at ${f0(E.keep)} kcal. You start just under it to avoid gaining fat, then adjust by the scale.`):''):p.goal==='lean'?tr('زيادة بسيطة فوق ثبات وزنك، عشان يزيد العضل وتقل الدهون قدر الإمكان.','A small surplus over maintenance, to gain muscle with as little fat as possible.'):tr('نقص معتدل عن ثبات وزنك، عشان تنزل الدهون ويبقى العضل.','A moderate deficit, to lose fat and keep muscle.');
  $('cmp').innerHTML=[[tr('تقدير ثبات وزنك','Estimated maintenance'),E.keep],[tr('هدفك','Your target'),T,1]].map(([n,v,a])=>`<div class="${a?'aim':''}"><span>${n}</span><span class="num" style="font-size:20px">${f0(v)}</span><div class="track"><i style="width:${v/mx*100}%"></i></div></div>`).join('');
  $('m3').innerHTML=MAC().map(([n,i])=>`<div><b>${n}</b><span style="color:var(--ink);white-space:nowrap"><i class="num" style="font-style:normal;display:inline">${f0(s[i])}</i> ${tr('جم','g')}</span><span>${f1(s[i]/p.kg)} ${tr('جم لكل كيلو','g per kg')}</span></div>`).join('');
  $('tb').innerHTML=MEALS.map(m=>`<tr class="gr" style="--pc:var(--p-${m.id})"><td colspan="2"><span></span>${mname(m)}</td></tr>`+L.filter(x=>x.m===m.id&&x.g>0).map(x=>{const u=FOODS[x.f].u;
    return`<tr><td>${fname(x.f)}${x.why?`<small>${tr(x.why,x.ye)}</small>`:''}</td><td class="new">${f0(x.g)} ${unit(x)}${u?`<small>${count(Math.round(x.g/u.g*10)/10,u)}</small>`:''}</td></tr>`}).join('')).join('')+`<tr class="gr" style="--pc:var(--water)"><td colspan="2"><span></span>${tr('طول اليوم','All day')}</td></tr><tr><td>${tr('ماء','Water')}</td><td class="new">${tr('3 لتر','3 L')}</td></tr>`;
  $('bk').textContent=tr('بياناتك على هذا الجوال فقط. احفظ نسخة في الملفات أو iCloud كل شهر. آخر نسخة: ','Your data stays on this phone only. Save a copy to Files or iCloud once a month. Last backup: ')+(S.backup?fmt(S.backup,{day:'numeric',month:'long'}):tr('ما فيه','never'))+'.';
  offline();
  $('rst').hidden=!Object.keys(p.over||{}).length;
  for(const[i,v]of[['f-kg',p.kg],['f-cm',p.cm],['f-age',p.age],['f-days',p.days],['f-sex',p.sex],['f-goal',p.goal]])if(!touched.has(i)&&document.activeElement!==$(i))$(i).value=v;
}
const touched=new Set();document.addEventListener('input',e=>e.target.id&&touched.add(e.target.id));
$('rst').onclick=()=>{const old=S.profile.over;save('profile',{...S.profile,over:{}});applyToday();render();toast(tr('رجعت كميات الخطة','Plan amounts restored'),()=>{save('profile',{...S.profile,over:old});applyToday();render()})};
function readForm(x){
  const kg=num($(x+'kg').value),cm=num($(x+'cm').value),age=num($(x+'age').value);
  const bad=!(kg>=35&&kg<=250)?tr('اكتب وزنك بالكيلو، مثل 75.5','Enter your weight in kg, like 75.5'):!(cm>=130&&cm<=230)?tr('اكتب طولك بالسنتيمتر، مثل 170','Enter your height in cm, like 170'):!(age>=18&&age<=90)?tr('هذي الحسبة لعمر 18 سنة وفوق.','These sums are for ages 18 and over.'):'';
  return{bad,v:{kg,cm,age,days:+$(x+'days').value,sex:$(x+'sex').value,goal:$(x+'goal').value}};
}
$('pf').onsubmit=e=>{
  e.preventDefault();const{bad,v}=readForm('f-');$('fe').textContent=bad;if(bad)return;
  const p=S.profile,n={...p,...v};
  if(v.goal!==p.goal){n.adj=v.goal===START.goal?START.adj:0;n.adjAt=today()}
  save('profile',n);for(const i of['f-kg','f-cm','f-age','f-days','f-sex','f-goal'])touched.delete(i);document.activeElement?.blur();applyToday();render();scrollTo(0,0);toast(tr('هدفك الجديد ','New target: ')+f0(goalK(plan()))+tr(' سعرة',' kcal'));
};
$('sf').onsubmit=e=>{
  e.preventDefault();const{bad,v}=readForm('s-');$('s-e').textContent=bad;if(bad)return;
  save('profile',{...START,...v,adj:v.goal===START.goal?START.adj:0});document.activeElement?.blur();location.hash='plan';route();scrollTo(0,0);
};

/* ---------- النسخة الاحتياطية ---------- */
$('b-exp').onclick=async()=>{
  const k=today(),file=new File([JSON.stringify({...S,backup:k})],'saarati-'+k+'.json',{type:'application/json'});
  const ok=()=>{S.backup=k;keep();render()};
  try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return ok()}}catch(e){if(e.name==='AbortError')return}
  const l=document.createElement('a');l.href=URL.createObjectURL(file);l.download=file.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000);ok();
};
let incoming=null;
$('b-imp').onclick=$('s-imp').onclick=()=>$('file').click();
$('file').onchange=async()=>{
  const f=$('file').files[0];$('file').value='';if(!f)return;let n=null;try{n=clean(JSON.parse(await f.text()))}catch{}
  if(!n?.profile.at)return toast(tr('هذا الملف مو نسخة من سعراتي.','This file is not a Kalori backup.'));
  incoming=n;if(!S.profile.at)return restore();
  $('ct').textContent=tr(`أيام الأكل فيها: ${f0(Object.keys(n.days).length)}، والقياسات: ${f0(Object.keys(n.body).length)}. وتحل محل الموجود على الجوال.`,`Food days: ${f0(Object.keys(n.days).length)}. Measurements: ${f0(Object.keys(n.body).length)}. It replaces what is on this phone.`);$('dc').showModal();
};
function restore(){const old=S,had=S.profile.at;S={...incoming,lang:S.lang};$('dc').close();barKey='';touched.clear();if(!keep()){S=old;return}route();toast(tr('انرجعت النسخة','Backup restored'),had?()=>{S=old;barKey='';keep();render()}:null)}
$('cy').onclick=restore;
async function offline(){const ok=!!navigator.serviceWorker?.controller&&(await caches.keys().catch(()=>[])).some(k=>k.startsWith('saarati-'));$('off').textContent=(ok?tr('جاهز للعمل بدون إنترنت.','Ready to work offline.'):tr('لسه ما انحفظ للعمل بدون إنترنت. خلّ التطبيق مفتوح لحظة مع اتصال.','Not saved for offline use yet. Keep the app open for a moment while online.'))+tr(' النسخة ',' Version ')+VER}

/* ---------- متابعتي ---------- */
const bodyList=()=>Object.values(S.body).sort((a,b)=>a.date<b.date?-1:1);
let step=0;
function drawProg(){
  const B=bodyList(),p=S.profile,w=B.filter(b=>b.kg),lastW=w.at(-1),n=today();
  const logged=Object.values(S.days).filter(d=>d.sum?.[0]>0).map(d=>d.date).sort(),from=[p.adjAt,logged[0]].filter(Boolean).sort().at(-1);
  $('gt').textContent=tr('وزنك ','You weigh ')+f1(lastW?lastW.kg:p.kg)+tr(' كجم',' kg');
  const a=advise(B,p,n,from);step=a.d||0;$('gb').hidden=!step;
  if(a.wait)$('ga').textContent=tr('سجّل وزنك مرتين أو ثلاث كل أسبوع. بعد أسبوعين تقريباً يعطيك التطبيق حكم: تزيد السعرات، تنقصها، أو تكمّل. أول أيام الوزن يطلع بسرعة من الماء، فما تنحسب.','Log your weight two or three times a week. After about two weeks the app tells you to add calories, cut them, or carry on. The first days do not count, because water moves the scale fast.');
  else{const r=Math.abs(a.rate)<.05?tr('وزنك ثابت','Your weight is steady'):tr(`وزنك ${a.rate>0?'يزيد':'ينزل'} ${f1(Math.abs(a.rate))} كجم في الأسبوع`,`You are ${a.rate>0?'gaining':'losing'} ${f1(Math.abs(a.rate))} kg a week`),z=a.waist>=1?tr(`، وخصرك زاد ${f1(a.waist)} سم`,`, and your waist is up ${f1(a.waist)} cm`):a.waist<=-1?tr(`، وخصرك نزل ${f1(-a.waist)} سم`,`, and your waist is down ${f1(-a.waist)} cm`):'';
    $('ga').textContent=r+z+'. '+(!step?tr('أنت ماشي صح، كمّل على نفس الكميات.','You are on track. Keep the same amounts.'):p.goal==='recomp'?(step>0?tr('ينزل أكثر من المطلوب، زِد 150 سعرة من الرز.','That is too much for a steady weight. Add 150 kcal of rice.'):tr('هدفك وزن ثابت، أنقص 150 سعرة من الرز.','Your goal is a steady weight. Cut 150 kcal of rice.')):p.goal==='cut'?(step<0?tr('النزول أبطأ من هدفك، أنقص 150 سعرة من الرز.','Slower than your goal. Cut 150 kcal of rice.'):tr('النزول أسرع من اللازم وممكن تخسر عضل، زِد 150 سعرة من الرز.','Too fast, you may lose muscle. Add 150 kcal of rice.')):step>0?tr('هذا أقل من هدفك، زِد 150 سعرة من الرز.','Below your goal. Add 150 kcal of rice.'):a.waist>=1?tr('جزء من الزيادة دهون، أنقص 150 سعرة من الرز.','Some of the gain is fat. Cut 150 kcal of rice.'):tr('هذا أسرع من هدفك، أنقص 150 سعرة من الرز.','Faster than your goal. Cut 150 kcal of rice.'));
    $('gb').textContent=step<0?tr('أنقص 150 سعرة من خطتي','Cut 150 kcal from my plan'):tr('زِد 150 سعرة على خطتي','Add 150 kcal to my plan')}
  chart('c1','k1',B.filter(b=>b.kg).map(b=>({k:b.date,y:b.kg})),tr('كجم','kg'),tr('أول قياس تسجله يظهر هنا.','Your first weigh-in shows here.'));
  chart('c2','k2',B.filter(b=>b.waist).map(b=>({k:b.date,y:b.waist})),tr('سم','cm'),tr('قِس عند السرّة وسجله فوق.','Measure at the navel and log it above.'));
  const D=Array.from({length:14},(_,i)=>{const k=keyOf(dayNo(n)-13+i),d=S.days[k];return{k,y:d?.sum?.[0]||0,p:d?.sum?.[1]||0}}),T=goalK(plan()),mx=Math.max(T,...D.map(d=>d.y))*1.05;
  if(!sel||!D.some(d=>d.k===sel))sel=n;const c=D.find(d=>d.k===sel);
  $('k3').innerHTML=`${fmt(c.k,{weekday:'long',day:'numeric',month:'long'})}: ${c.y?tr(`${f0(c.y)} سعرة، ${f0(c.p)} جم بروتين.`,`${f0(c.y)} kcal, ${f0(c.p)} g protein.`):tr('ما سجلت أكل.','nothing logged.')} <button data-go="${c.k}">${tr('افتح اليوم','Open this day')}</button>`;
  $('bars').innerHTML=D.map(d=>`<button id="bar-${d.k}" data-k="${d.k}" class="${d.y?'':'no'} ${d.k===sel?'sel':''}" aria-label="${fmt(d.k,{day:'numeric',month:'long'})}: ${f0(d.y)} ${tr('سعرة','kcal')}"><span><i style="height:${d.y/mx*100}%"></i></span>${+d.k.slice(8)}</button>`).join('')+`<hr style="bottom:calc(25px + (100% - 25px)*${T/mx})">`;
  $('logs').innerHTML=[...B].reverse().slice(0,60).map(b=>`<div class="log"><span>${fmt(b.date,{weekday:'short',day:'numeric',month:'long'})}</span><b>${b.kg?f1(b.kg)+tr(' كجم',' kg'):''}</b><span>${b.waist?f1(b.waist)+tr(' سم',' cm'):''}</span><button id="del-${b.date}" data-del="${b.date}" aria-label="${tr('احذف قياس','Delete measurement of')} ${fmt(b.date,{day:'numeric',month:'long'})}">${BIN}</button></div>`).join('')||`<p class="cap">${tr('ما فيه قياسات للحين. ابدأ بوزن بكرة الصباح.','No measurements yet. Start with tomorrow morning’s weight.')}</p>`;
}
const charts={};
function chart(id,cap,P,u,none){charts[id]={cap,P,u,none,i:P.length-1};line(id)}
function line(id){
  const c=charts[id],s=$(id);if(!c)return;const W=s.clientWidth,H=170;if(!W)return;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
  const{P,u}=c;$(c.cap).textContent=P.length?fmt(P[c.i].k,{weekday:'long',day:'numeric',month:'long'})+': '+f1(P[c.i].y)+' '+u:c.none;
  const g=y=>`<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/>`;
  if(!P.length){s.innerHTML=g(40)+g(90)+g(140);return}
  const x0=dayNo(P[0].k),x1=dayNo(P.at(-1).k),ys=P.map(p=>p.y),pad=Math.max(.5,(Math.max(...ys)-Math.min(...ys))*.15),a=Math.min(...ys)-pad,b=Math.max(...ys)+pad;
  // الأقدم في بداية السطر والأحدث في نهايته، حسب اتجاه اللغة
  const en=S.lang==='en',X=p=>{if(x1===x0)return W/2;const d=(dayNo(p.k)-x0)/(x1-x0)*(W-28);return en?14+d:W-14-d},Y=p=>138-(p.y-a)/(b-a)*104;
  c.xy=P.map(p=>[X(p),Y(p)]);const q=c.xy[c.i],tx=clamp(q[0],34,W-34);
  s.innerHTML=g(138)+`<path d="M${c.xy.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="var(--water)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><line x1="${q[0]}" x2="${q[0]}" y1="${q[1]}" y2="138" stroke="var(--mut)" stroke-dasharray="3 3"/><circle cx="${q[0]}" cy="${q[1]}" r="5.500" fill="var(--water)" stroke="var(--card)" stroke-width="2"/><text class="v" x="${tx}" y="${q[1]-12}" text-anchor="middle">${f1(P[c.i].y)}</text>`
    +(P.length>1?`<text x="${en?4:W-4}" y="160" text-anchor="start">${fmt(P[0].k,{day:'numeric',month:'short'})}</text><text x="${en?W-4:4}" y="160" text-anchor="end">${fmt(P.at(-1).k,{day:'numeric',month:'short'})}</text>`:'');
}
for(const id of['c1','c2']){const mv=e=>{const c=charts[id];if(!c?.xy||!c.P.length)return;const x=e.clientX-$(id).getBoundingClientRect().left;let b=0;c.xy.forEach((p,i)=>{if(Math.abs(p[0]-x)<Math.abs(c.xy[b][0]-x))b=i});if(b!==c.i){c.i=b;line(id)}};$(id).addEventListener('pointermove',mv);$(id).addEventListener('pointerdown',mv)}
const ro=new ResizeObserver(()=>{line('c1');line('c2')});ro.observe($('c1'));
$('bars').onclick=e=>{const b=e.target.closest('[data-k]');if(b){sel=b.dataset.k;render()}};
$('k3').onclick=e=>{const b=e.target.closest('[data-go]');if(b){day=b.dataset.go;go('today')}};
$('gb').onclick=()=>{const p=S.profile,o={adj:p.adj,adjAt:p.adjAt};save('profile',{...p,adj:(p.adj||0)+step,adjAt:today()});applyToday();render();toast(tr('هدفك صار ','Your target is now ')+f0(goalK(plan()))+tr(' سعرة',' kcal'),()=>{save('profile',{...S.profile,...o});applyToday();render()})};
$('bf').onsubmit=e=>{
  e.preventDefault();const a=$('b-kg').value.trim(),b=$('b-w').value.trim(),kg=a?num(a):null,waist=b?num(b):null;
  const bad=!a&&!b?tr('اكتب الوزن أو الخصر.','Enter a weight or a waist size.'):a&&!(kg>=35&&kg<=250)?tr('اكتب وزنك بالكيلو، مثل 75.5','Enter your weight in kg, like 75.5'):b&&!(waist>=45&&waist<=200)?tr('اكتب محيط خصرك بالسنتيمتر، مثل 86','Enter your waist in cm, like 86'):'';
  $('be').textContent=bad;if(bad)return;const k=today(),old=S.body[k];
  save('b-'+k,{...(old||{}),date:k,...(kg?{kg}:{}),...(waist?{waist}:{})});
  $('bf').reset();document.activeElement?.blur();render();toast(tr('انحفظ قياس اليوم','Today’s measurement saved'));
};
$('logs').onclick=e=>{const b=e.target.closest('[data-del]');if(!b)return;const k=b.dataset.del,o=S.body[k];save('b-'+k,null);render();toast(tr('حذفت القياس','Measurement deleted'),()=>{save('b-'+k,{...o});render()})};

/* ---------- اللغة ---------- */
// النص الثابت: العربي داخل الصفحة، والإنجليزي في data-en (و data-en-l للوصف و data-en-p للخانة)
function setLang(){
  const en=S.lang==='en',h=document.documentElement;h.lang=S.lang;h.dir=en?'ltr':'rtl';document.title=tr('سعراتي','Kalori');
  for(const e of document.querySelectorAll('[data-en]')){e.dataset.ar??=e.textContent;e.textContent=en?e.dataset.en:e.dataset.ar}
  for(const[k,at]of[['enL','aria-label'],['enP','placeholder']])for(const e of document.querySelectorAll(k==='enL'?'[data-en-l]':'[data-en-p]')){e.dataset['ar'+k.slice(2)]??=e.getAttribute(at);e.setAttribute(at,en?e.dataset[k]:e.dataset['ar'+k.slice(2)])}
  for(const b of document.querySelectorAll('.lg')){b.textContent=en?'عربي':'English';b.lang=en?'ar':'en'}
}
document.addEventListener('click',e=>{if(!e.target.closest('.lg'))return;S.lang=S.lang==='en'?'ar':'en';keep();$('toast').hidden=true;for(const i of['fe','s-e','be'])$(i).textContent='';setLang();render()});

/* ---------- عام ---------- */
let tt;
function toast(t,undo){const x=$('toast');x.firstElementChild.textContent=t;const b=x.lastElementChild;b.hidden=!undo;b.textContent=tr('تراجع','Undo');b.onclick=()=>{x.hidden=true;undo()};x.hidden=false;clearTimeout(tt);tt=setTimeout(()=>x.hidden=true,undo?6000:3000)}
function render(){
  const f=document.activeElement?.id;
  const setup=!S.profile.at;$('v-setup').hidden=!setup;document.querySelector('nav').hidden=setup;
  for(const t of['today','plan','progress'])$('v-'+t).hidden=setup||t!==tab;
  if(setup){$('hint').hidden=!!navigator.standalone||matchMedia('(display-mode:standalone)').matches;return}
  for(const a of document.querySelectorAll('nav a'))a.dataset.t===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  ({today:drawToday,plan:drawPlan,progress:drawProg})[tab]();
  if(f&&document.activeElement?.id!==f)$(f)?.focus({preventScroll:true});
}
function go(t){if(location.hash.slice(1)!==t)location.hash=t;else route()}
function route(){const t=location.hash.slice(1),n=['today','plan','progress'].includes(t)?t:'today',m=n!==tab;tab=n;render();if(m)scrollTo(0,0)}
addEventListener('hashchange',route);
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;const n=today();if(n!==last){if(day===last)day=n;last=n;render()}});
addEventListener('storage',e=>{if(e.key===LS){try{S=clean(JSON.parse(e.newValue));barKey='';setLang();render()}catch{}}});
if(S.profile.at){let n=0;for(const[k,d]of Object.entries(S.days))if(k<today()&&!d.plan&&Object.values(d.items).some(x=>x.on)){adopt(d,plan(),energy(S.profile).target);n=1}if(n)keep()}
try{const d=sessionStorage.getItem('saarati-day');if(/^\d{4}-\d\d-\d\d$/.test(d)&&d<=today())day=d;sessionStorage.removeItem('saarati-day');if(sessionStorage.getItem('saarati-new')){sessionStorage.removeItem('saarati-new');setTimeout(()=>toast(tr('تحدّث التطبيق','App updated')),300)}}catch{}
setLang();route();
if('serviceWorker'in navigator){
  // التحديث ينزل لحاله: لما تجهز نسخة جديدة تنعاد الصفحة، إلا إذا كان المستخدم يكتب
  const SW=navigator.serviceWorker;let had=!!SW.controller,wait=false;
  const busy=()=>document.querySelector('dialog[open]')||/INPUT|SELECT/.test(document.activeElement?.tagName||'')||['b-kg','b-w'].some(i=>$(i).value);
  const swap=()=>{if(wait&&!busy()){wait=false;try{sessionStorage.setItem('saarati-day',day);sessionStorage.setItem('saarati-new','1')}catch{}location.reload()}};
  SW.addEventListener('controllerchange',()=>{if(!had){had=true;return}wait=true;swap()});
  SW.register('sw.js').then(r=>{document.addEventListener('visibilitychange',()=>{if(!document.hidden){swap();r.update().catch(()=>{})}})}).catch(()=>{});
  SW.ready.then(()=>setTimeout(()=>{if(S.profile.at)offline()},800)).catch(()=>{});
  setInterval(swap,4000);
}
navigator.storage?.persist?.().catch(()=>{});
}
