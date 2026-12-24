const $=s=>[...document.querySelectorAll(s)],R=document.documentElement,G=i=>document.getElementById(i),AR={};
R.classList.add('js');
history.scrollRestoration='manual';

// إيميلك متخبّي ومش ظاهر في الصفحة. بعد ما تفعّل الفورم، FormSubmit هيبعتلك كود عشوائي:
// امسح atob(...) وحط الكود مكانه بين ' ' عشان إيميلك يختفي من الملفات خالص
const FORM_ID=atob('YW16b25teWtleUBnbWFpbC5jb20=');

// أسعار الباقات بالجنيه: اكتب رقم بدل null. لو سيبتها null هيظهر "حسب المشروع"
const PRICES=[null,null,null];

// أسعار الحاسبة بالجنيه: أرقام مبدئية من عندي، غيّرها بأسعارك قبل ما تنشر
const K=[['صفحة هبوط واحدة','One landing page',2000,'صفحة هبوط'],
['موقع شركة (حتى 5 صفحات)','Company website (up to 5 pages)',5000,'موقع شركة'],
['متجر إلكتروني','Online store',9000,'متجر إلكتروني'],
['لغة إضافية','Extra language',1500],
['حجز مواعيد أونلاين','Online booking',1200],
['تطبيق ويب للموبايل (PWA)','Installable web app (PWA)',2000],
['دعم بعد الإطلاق (شهر)','Support after launch (1 month)',800]];
const RATE={EGP:1,SAR:.075,USD:.02}; // أسعار صرف تقريبية

const EN={lgs:'Web Developer',n1:'Home',n2:'Services',n3:'Work',n4:'Plans',n5:'About me',n6:'FAQ',n7:'Contact',kn:'Calculate your cost',
b1:'Request a quote',b2:'See the work',vb:'Order now',
ht:'Company website design and development',h:'Your company website brings clients with <em>Yousef Ahmed</em>',
hp:'I design and build fast, mobile-friendly websites in Arabic and English that introduce your work and make it easy to reach you.',
bd:'Arabic and English websites',s1:'Site languages',s2:'Mobile-friendly',s3:'Search-engine ready',s4:'Installs on the phone',
cw:'Companies from different fields',cn:'Sample names for demonstration, not real clients.',
wt:'Why work with me?',ws:'Design that serves your goal, clean code, and a mobile test before delivery.',
w1:'Design with a purpose',w1d:'Every page is built so visitors understand you and get in touch.',
w2:'Speed and performance',w2d:'Optimized images and light code, so the site opens fast.',
w3:'Arabic and English',w3d:'Page direction flips automatically with the language.',
vt:'My services',vs:'Everything your company needs to show up right online.',
v1:'Company websites',v1d:'An introductory site that presents your company and earns trust.',
v2:'Landing pages',v2d:'One page, one goal: turn a visitor into a client.',
v3:'Online stores',v3d:'A clear, simple store that makes ordering easy.',
v4:'Multilingual sites',v4d:'Arabic, English and any other language you need.',
pt:'Website plans',ps:'Pricing depends on the size of the project.',pb:'Recommended',
p1n:'Simple site',p1d:'A quick, simple presence online.',p1a:'One page',p1b:'Mobile design',p1c:'Contact form',
p2n:'Company site',p2d:'For a company that needs a full site.',p2a:'Up to 5 pages',p2b:'Arabic and English',p2c:'Search-engine ready',
p3n:'Full site',p3d:'For a bigger project with extra features.',p3a:'Store or bookings',p3b:'More languages',p3c:'Post-launch support',
ks:'Pick what you need and see a quick estimate.',kc:'Currency',ke:'Estimated cost',kg:'Confirm and send details',kf:'A rough estimate; the final price is agreed with you.',
aq:'I turn your business idea into a website that looks like you.',
a1:'I’m Yousef Ahmed, a web developer who loves turning a company’s idea into a website that looks like it and earns trust at first glance.',
a2:'I don’t work from one fixed template. I can build any website you need: a company site, a landing page for a campaign, an online store, appointment booking, a multilingual site, or a custom idea of your own. Tell me what’s on your mind and I’ll turn it into a working site.',
a3:'I care about the small details that make the difference: speed, a clear message, and a design that looks great on mobile before desktop. I listen first and understand your business and audience, then I shape the look, build, and test on mobile before handing over.',
c1:'🧩 Any kind of website',c2:'📱 Mobile first',c3:'🤝 I listen before I build',
f1q:'How long does a site take?',f1a:'It depends on the project size, and I give you a clear timeline before we start.',
f2q:'Will it work on mobile?',f2a:'Yes, every site I build is designed mobile-first.',
f3q:'Can it have more than one language?',f3a:'Yes, Arabic, English and more, and the page direction flips on its own.',
ct:'Ready to start your project?',cp:'Fill in the form and I’ll reply as soon as I can.',
lfn:'Your name',lfc:'Your email or WhatsApp number',lfp:'Project type',lfm:'Your message',
o1:'Company website',o2:'Landing page',o3:'Online store',o4:'Multilingual site',o5:'Something else',fs:'Send message',ft:'© 2026 Yousef Ahmed'};
$('[data-i]').forEach(e=>AR[e.dataset.i]=e.innerHTML);
const lb=G('lb'),tb=G('tb'),mn=G('mn'),nv=G('nv'),fm=G('fm'),st=G('st2'),ck=G('ck'),cur=G('cur'),tot=G('tot'),pg=G('pg');
const field=n=>fm.elements.namedItem(n);
let shown=0,raf;

function money(n){return Math.round(n).toLocaleString(R.lang=='en'?'en-US':'ar-EG')+' '+cur.value}
function calc(){const en=R.lang=='en',rt=RATE[cur.value];
 if(!ck.children.length)ck.innerHTML=K.map(()=>'<label><input type="checkbox"><span></span><b></b></label>').join('');
 let s=0;[...ck.children].forEach((l,i)=>{l.children[1].textContent=K[i][en?1:0];l.children[2].textContent=money(K[i][2]*rt);if(l.children[0].checked)s+=K[i][2]*rt});
 cancelAnimationFrame(raf);const a=shown,t0=performance.now();
 (function g(t){const p=Math.max(0,Math.min((t-t0)/350,1));shown=a+(s-a)*p;tot.textContent=money(shown);if(p<1)raf=requestAnimationFrame(g)})(t0)}
function pr(){const en=R.lang=='en';$('.pr').forEach((e,i)=>{const p=PRICES[i];e.innerHTML=p?'<small>'+(en?'From':'يبدأ من')+'</small><b>'+p.toLocaleString(en?'en-US':'ar-EG')+'</b><span>'+(en?'EGP':'ج.م')+'</span>':'<b>'+(en?'Custom quote':'حسب المشروع')+'</b>'})}
function L(l){const t=l=='en'?EN:AR;R.lang=l;R.dir=l=='en'?'ltr':'rtl';$('[data-i]').forEach(e=>e.innerHTML=t[e.dataset.i]);lb.textContent=l=='en'?'عربي':'EN';try{localStorage.setItem('l',l)}catch(x){}pr();calc()}
function T(t){R.dataset.theme=t;tb.textContent=t=='dark'?'☾':'☀';try{localStorage.setItem('t',t)}catch(x){}}

lb.onclick=()=>{const m=document.querySelector('main');m.style.opacity=0;setTimeout(()=>{L(R.lang=='ar'?'en':'ar');m.style.opacity=1},200)};
tb.onclick=()=>T(R.dataset.theme=='dark'?'light':'dark');
G('mb').onclick=()=>mn.classList.toggle('open');
$('#mn a').forEach(a=>a.onclick=()=>mn.classList.remove('open'));
ck.onchange=calc;
cur.onchange=()=>{shown=0;calc()};

// زرار "اعتمد": بينقل اختيارات الزائر للفورم
G('kb').onclick=()=>{const en=R.lang=='en',on=[...ck.querySelectorAll('input')].map(c=>c.checked),list=K.filter((k,i)=>on[i]);
 if(list.length){field('message').value=(en?'I need:\n':'محتاج:\n')+list.map(k=>'- '+k[en?1:0]).join('\n')+'\n'+(en?'Estimate: ':'التقدير: ')+tot.textContent;
  const type=list.find(k=>k[3]);if(type)field('project').value=type[3]}
 G('contact').scrollIntoView({behavior:'smooth'});
 setTimeout(()=>field('name').focus({preventScroll:true}),800)};

// فورم التواصل
fm.onsubmit=async e=>{e.preventDefault();const en=R.lang=='en',d=Object.fromEntries(new FormData(fm)),b=fm.querySelector('button');
 if(!d.name.trim()||!d.contact.trim()||!d.message.trim()){st.textContent=en?'Please fill in all fields.':'اكتب كل الخانات الأول.';return}
 st.textContent=en?'Sending…':'بيتبعت…';b.disabled=true;
 try{const r=await fetch('https://formsubmit.co/ajax/'+FORM_ID,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:d.name,contact:d.contact,project:d.project,message:d.message,_subject:'رسالة جديدة من موقعك: '+d.name,_template:'table'})});
 if(!r.ok)throw 0;fm.reset();st.textContent=en?'Sent ✓ I’ll reply soon.':'اتبعتت ✓ هرد عليك قريب.'}
 catch(x){st.textContent=en?'Could not send. Check your connection and try again.':'ماتبعتتش. اتأكد من النت وجرّب تاني.'}
 b.disabled=false};

// الأرقام بتعدّ
function cu(e){const n=+e.dataset.n,s=e.dataset.s||'',t0=performance.now();(function f(t){const p=Math.max(0,Math.min((t-t0)/1200,1));e.textContent=Math.round(n*p)+s;if(p<1)requestAnimationFrame(f)})(t0)}

// ظهور الأقسام بنعومة
$('.g3,.g4,.st').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--i',i)}));
$('h2,.sb,.cl,.abg,.chs,details,.mq,#fm').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');if(e.target.dataset.n)cu(e.target);io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -40px 0px'});
$('.rv,[data-n]').forEach(e=>io.observe(e));

// شريط التقدّم والقايمة النشطة
addEventListener('scroll',()=>{const h=R.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')';nv.classList.toggle('up',scrollY>10)},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('nav a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$('main section[id]').forEach(s=>so.observe(s));

// شريط الشركات من غير فراغ، حتى لو لفّيت الـ iPad
document.fonts.ready.then(()=>{const tr=document.querySelector('.mq .tr'),gp=tr.firstElementChild,base=gp.innerHTML,w=Math.max(screen.width,screen.height,innerWidth)*1.1;
 for(let i=0;i<8&&gp.scrollWidth<w;i++)gp.innerHTML+=base;
 tr.appendChild(gp.cloneNode(true))});

addEventListener('load',()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)});

try{T(localStorage.getItem('t')||'dark');if(localStorage.getItem('l')=='en')L('en')}catch(x){T('dark')}
pr();calc();