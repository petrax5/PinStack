{
// One line per product: picture, brand, name, size or code, price, type, note.
// Prices were read from the pictures on the current site.
const D='Dinowax',F='Finish Renu',M="Meguiar's",S='Sonax',X='MaxShine',T='Water tanks';
const items=[
[31,S,'Iron + Fallout Remover','750 ml',26,'wheels'],[29,M,'Shampoo Plus','D111',33,'wash'],[10,F,'Lemon Suds','FR-86',25,'wash','Pleasant lemon fragrance'],[1,D,'Magic Shine','1 pint',15,'wheels','Silicone dressing'],[22,M,'Hybrid Ceramic Detailer','',25,'wax'],[19,X,'Purple Duo Twisted Drying Towel','24 x 36 in',36,'towels'],
[23,M,'Express Wash & Wax','D115',98,'wash'],[16,F,'Bug Off','FR-104',22,'wash','Easily removes bugs and insects'],[2,D,'Wash & Wax','1 gallon',25,'wash','Concentrated, high-foam car soap'],[50,S,'Car Wash Shampoo Concentrate','1000 ml',25,'wash'],[43,F,'Ceramic Wash','FR-071',28,'wash'],[14,F,'Wash & Wax Soap','FR-88',25,'wash'],[18,F,'Xtreme Renu','',28,'wash','Heavy-duty exterior wash'],
[34,'Oasis','FoamMax','1 gallon',0,'wash'],[35,'Oasis','Foam Pro','1 gallon',0,'wash'],
[30,M,'Wheel & Tire Cleaner','D143',30,'wheels'],[0,D,'Tire Dressing','1 quart',15,'wheels','Lasting, high-gloss vinyl and rubber dressing'],[5,D,'Brightener','1 gallon',20,'wheels','Low pH aluminum wheel cleaner'],[49,S,'Acid-Free Wheel Cleaner','500 ml',22,'wheels'],[36,D,'Blue Magic','1 gallon',42,'wheels','High-gloss, sprayable vinyl and rubber dressing'],[15,F,'Absolute Wheel Cleaner','FR-155',20,'wheels','Professional-strength acid'],[45,M,'Hyper Dressing','D170',65,'wheels'],[9,F,'High Gloss','FR-43',45,'wheels','Interior and exterior dressing'],[17,F,'Diamond Gloss','FR-44',55,'wheels','Interior and exterior dressing'],
[6,D,'Cleaner','1 quart',12,'interior','Balanced interior cleaner, neutral pH'],[32,S,'Plastic Detailer','500 ml',20,'interior'],[7,D,'Cleaner','1 gallon',20,'interior','Balanced interior cleaner, neutral pH'],[40,F,'Leather Cleaner','FR-64',20,'interior','Specially formulated for leather'],[37,D,'Shampoo','1 quart',12,'interior','High foam, deodorizing, deep cleaning'],[13,F,'Interior Cleaner','FR-63',19,'interior','All-purpose interior cleaner'],[3,D,'ReNuCar Saturday Night','1 pint',12,'interior','Odor-eliminating freshener'],[4,D,'ReNuCar Newport Breeze','1 pint',12,'interior','Odor-eliminating freshener'],[8,D,'ReNuCar Leather Glove','1 pint',12,'interior','Odor-eliminating freshener'],[39,D,'ReNuCar Bamboo Lime','1 pint',12,'interior','Odor-eliminating freshener'],
[33,S,'Ceramic Spray Coating','750 ml',28,'wax'],[26,M,'Finishing Wax','D301, bottle',18,'wax'],[12,F,'EZ Shine Wax','FR-139',25,'wax'],[24,M,'Last Touch Spray Detailer','D155',31,'wax'],[48,S,'Cut + Finish 5/5','1000 ml',24,'wax'],[47,M,'Finishing Wax','D301, gallon',60,'wax'],
[38,D,'Degreaser','1 quart',12,'cleaners','Exterior, alkaline, high pH'],[46,M,'All Purpose Cleaner','D101',25,'cleaners'],[42,F,'A.P.C. Citrus +','FR-26',20,'cleaners'],[11,F,'Heat','FR-37',25,'cleaners','Industrial-strength degreaser'],[41,F,'Red Bull','FR-34',20,'cleaners','Professional-strength degreaser'],
[20,X,'All Purpose Microfiber Towel','5 pack, 16 x 16 in',14,'towels','Edgeless'],[28,M,'Microfiber Wash Mitt','',8,'towels'],[44,X,'Glass “Clean & Dry” Microfiber Towel','3 pack',14,'towels'],[21,X,'Crazy Plush Edge Cleaning Towel','3 pack',14,'towels'],[25,M,'Soft Buff Foam Cutting Disc','6 in, DFC6',18,'towels'],[27,M,'Soft Buff Rotary Polishing Pad','7 in, WRFP7',18,'towels'],
[51,T,'Low Profile Tank','60 gallons',255,'tanks','Was $300'],[53,T,'Low Profile Tank, Custom Roto Mold','70 gallons',295,'tanks','Was $375'],[52,T,'Tank, Drain on Long Side','70 gallons',300,'tanks','Was $439'],[54,T,'Tank for Pressure Washer','100 gallons',395,'tanks','Was $500']
].map(a=>({i:a[0],b:a[1],n:a[2],s:a[3],p:a[4],c:a[5],d:a[6]||''}));
const cats=[['','All products'],['wash','Wash & soap'],['wheels','Wheels, tires & trim'],['interior','Interior'],['wax','Wax & polish'],['cleaners','Degreasers'],['towels','Towels & pads'],['tanks','Water tanks']];
const packs=[
['Ceramic Soap Wash',99,109,109,'A ceramic wash outside, plus a vacuum and wipe-down inside.','',['Interior and exterior','Ceramic wash','Vacuum','Interior cleaner','Spray wax','Dashboard cleaning','Window cleaning','Luxury tire dressing']],
['Interior Supreme Detail',299,349,349,'Deep interior work: shampoo and conditioner, with a ceramic wash outside.','$50 off with coupon',['Premium interior detail','Vacuum','Shampoo','Conditioner','Exterior ceramic wash','Dashboard cleaning','Window cleaning','Spray wax','Luxury tire dressing']],
['Exterior Supreme Detail',299,349,349,'Paint care: clay bar, polish and hand wax, with interior cleaning.','$50 off with coupon',['Interior and exterior ceramic wash','Vacuum','Conditioner','Interior cleaning','Clay bar','Hand wax','Polish','Window cleaning','Luxury tire dressing']],
['Full Supreme Detail',449,499,499,'The interior shampoo and the exterior polish and wax in one visit.','$75 off with coupon',['Full interior and exterior detail','Ceramic wash','Vacuum','Shampoo','Conditioner','Clay bar','Hand wax','Polish','Luxury tire dressing']],
['Paint Correction',799,999,1199,'Compound and polish for the paint, plus water spot removal.','',['Water spot removal','Ultimate compound','Supreme ceramic wash','Clay bar','Polish','Hand wax','Interior cleaner','Conditioner','Luxury tire dressing']],
['Premium Ceramic Coating',849,1199,1399,'Paint correction and an interior detail, finished with a ceramic coating.','$100 to $200 off with coupon',['Supreme ceramic wash','Supreme interior detail','Paint correction','Conditioner','Clay bar','Hand wax','Paint disinfectant','Premium ceramic coating','Luxury tire dressing']]];
const $=q=>document.querySelector(q),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),usd=n=>'$'+n.toLocaleString('en-US');
const src=x=>x.p?`/test/oasis/img/p${String(x.i).padStart(2,'0')}.jpg`:'/test/oasis/img/oasis.webp';
const cell=x=>`<button class="it" data-i="${x.i}"><span class="pic"><img src="${src(x)}" alt="" loading="lazy"></span><b>${esc(x.n)}</b><i>${esc(x.b)}${x.s?', '+esc(x.s):''}</i><strong>${x.p?usd(x.p):'Call for price'}</strong></button>`;
const st={cat:'',v:0};
const tabs=(el,cur,list)=>{el.innerHTML=list.map(([k,l,n])=>`<button type="button" aria-pressed="${k===cur}" data-k="${k}">${esc(l)}${n?`<span>${n}</span>`:''}</button>`).join('')};
const shop=()=>{const w=$('#q').value.toLowerCase().split(/\s+/).filter(Boolean),b=$('#brand').value,o=$('#sort').value;
 const m=items.filter(x=>{const t=[x.b,x.n,x.s,x.d,(cats.find(c=>c[0]==x.c)||[])[1]].join(' ').toLowerCase();return(!b||x.b==b)&&w.every(k=>t.includes(k)||k.length>3&&t.includes(k.replace(/s$/,'')))});
 tabs($('#shopTabs'),st.cat,cats.map(([k,l])=>[k,l,String(m.filter(x=>!k||x.c==k).length)]));
 const l=m.filter(x=>!st.cat||x.c==st.cat);if(o=='lo')l.sort((x,y)=>(x.p||1e9)-(y.p||1e9));if(o=='hi')l.sort((x,y)=>y.p-x.p);if(o=='az')l.sort((x,y)=>x.n.localeCompare(y.n));
 $('#count').textContent=l.length+(l.length==1?' product':' products');
 $('#shopGrid').innerHTML=l.length?l.map(cell).join(''):'<p class="none">No products match. We carry more in the store, so call 1-800-916-4731 and ask.</p>'};
const reset=()=>{st.cat='';$('#q').value='';$('#brand').value='';$('#sort').value=''};
const board=()=>{const V=['Car','SUV','Truck'];tabs($('#veh'),st.v,V.map((v,i)=>[i,v]));
 const open=[...document.querySelectorAll('#board details')].map(d=>d.open);
 $('#board').innerHTML=packs.map((p,i)=>`<li><div><h3>${p[0]}</h3><p>${p[4]}</p>${p[5]?`<p class="off">${p[5]}</p>`:''}<details${open[i]?' open':''}><summary>Everything included</summary><ul>${p[6].map(x=>`<li >${x}</li>`).join('')}</ul></details></div><span class="pr">${usd(p[1+st.v])}</span><button class="btn line" data-p="${i}" aria-label="Request ${p[0]}">Request</button></li>`).join('')};
const LA=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),p.hour*60+ +p.minute]};
const status=()=>{const H=[0,[450,1020],[450,1020],[450,1020],[450,1020],[420,1020],[450,960]],[d,m]=LA(),f=t=>`${(t/60|0)%12||12}:${String(t%60).padStart(2,'0')} ${t<720?'AM':'PM'}`,h=H[d];let on=h&&m>=h[0]&&m<h[1],t;
 if(on)t='Open until '+f(h[1]);else if(h&&m<h[0])t='Opens today at '+f(h[0]);else{let n=1;while(!H[(d+n)%7])n++;t=`Opens ${n==1?'tomorrow':'Monday'} at ${f(H[(d+n)%7][0])}`}
 document.querySelectorAll('.status').forEach(e=>{e.textContent=t;e.classList.toggle('on',!!on)})};
const names=['home','shop','detailing','water','visit'];let first=true;
const route=()=>{const h=location.hash.slice(1);if(h=='main'){$('#main').focus();return}const v=names.includes(h)?h:'home';names.forEach(n=>$('#v-'+n).hidden=n!=v);
 document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v=='shop')shop();if(v=='home')requestAnimationFrame(park);if(!first){scrollTo(0,0);$('#main').focus({preventScroll:true})}first=false};
[...new Set(items.map(x=>x.b))].sort().forEach(b=>$('#brand').add(new Option(b,b)));
packs.forEach(p=>$('#f-pack').add(new Option(p[0])));
const pick={wash:29,wheels:31,interior:40,wax:33,cleaners:46,towels:19,tanks:51};
$('#cats').innerHTML=cats.slice(1).map(([k,l])=>`<a href="#shop" data-cat="${k}"><span class="pic"><img src="/test/oasis/img/p${pick[k]}.jpg" alt="" loading="lazy"></span>${esc(l)}</a>`).join('');
$('#mini').innerHTML=packs.map(p=>`<tr><th scope="row">${p[0]}</th><td>${usd(p[1])}</td><td>${usd(p[2])}</td><td>${usd(p[3])}</td></tr>`).join('');
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const box=t.parentNode.id;
 if('all' in t.dataset)reset();if(t.dataset.cat){reset();st.cat=t.dataset.cat}
 if(box=='shopTabs'){st.cat=t.dataset.k;shop();$(`#shopTabs [data-k="${st.cat}"]`).focus()}
 if(box=='veh'){st.v=+t.dataset.k;$('#f-veh').selectedIndex=st.v;board();$(`#veh [data-k="${st.v}"]`).focus()}
 if(t.dataset.p){$('#f-pack').selectedIndex=+t.dataset.p;$('#book').scrollIntoView();$('#f-name').focus({preventScroll:true})}
 if(t.dataset.i){const x=items.find(y=>y.i==t.dataset.i);$('#d-img').innerHTML=`<img src="${src(x)}" alt="">`;$('#d-b').textContent=[x.b,x.s].filter(Boolean).join(', ');$('#d-n').textContent=x.n;$('#d-d').textContent=x.d;$('#d-p').textContent=x.p?usd(x.p):'Call for price';$('#dlg').showModal()}
 if(t.className=='x')$('#dlg').close()});
$('#dlg').addEventListener('click',e=>{if(e.target.id=='dlg')e.target.close()});
$('#q').addEventListener('input',shop);$('#brand').addEventListener('change',shop);$('#sort').addEventListener('change',shop);$('.side').addEventListener('submit',e=>e.preventDefault());
$('#appt').addEventListener('submit',e=>{e.preventDefault();$('#sent').textContent='This is a design preview, so nothing was sent.'});
// Van fleet: scrolling down drives the three vans in from the right until they park in a row.
// Like the current site, scrolling up doesn't drive them backwards.
const fleet=$('#fleet'),vans=[...fleet.querySelectorAll('.van')],still=matchMedia('(prefers-reduced-motion: reduce)');
let goal=0,now=0,busy=false;
const park=()=>{const W=fleet.offsetWidth,vw=vans[0].offsetWidth||1;vans.forEach((v,i)=>{const p=Math.min(1,Math.max(0,now*1.3-i*.15)),x=still.matches?0:(1-p)**2*W*(.42+i*.1);
 v.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;const a=(x/(vw*86/1300)).toFixed(3);v.querySelectorAll('.rim').forEach(r=>r.style.transform=`rotate(${a}rad)`)})};
const step=()=>{now+=(goal-now)*.12;if(goal-now<.0008)now=goal;park();if(now<goal)requestAnimationFrame(step);else busy=false};
const drive=()=>{if($('#v-home').hidden||still.matches)return;const h=innerHeight,t=fleet.getBoundingClientRect().top+scrollY,a=Math.max(0,t-h),b=Math.max(a+280,t+fleet.offsetHeight/2-h*.5);
 goal=Math.max(goal,Math.min(1,Math.max(0,(scrollY-a)/(b-a))));if(!busy&&goal>now){busy=true;requestAnimationFrame(step)}};
addEventListener('scroll',drive,{passive:true});addEventListener('resize',park);still.addEventListener('change',park);
addEventListener('hashchange',route);board();status();setInterval(status,60000);route();park();drive();
}
