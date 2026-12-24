const $=s=>[...document.querySelectorAll(s)],R=document.documentElement,G=i=>document.getElementById(i),AR={};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.classList.add('js');
history.scrollRestoration='manual';

// بعد تفعيل الفورم، FormSubmit هيبعتلك كود عشوائي: امسح atob(...) وحط الكود مكانه بين ' '
const FORM_ID=atob('YW16b25teWtleUBnbWFpbC5jb20=');

// أسعار الباقات "يبدأ من" بالجنيه
const PRICES=[1500,3500,7000];

// أسعار الحاسبة بالجنيه
const K=[['صفحة إعلانية (صفحة واحدة)','Landing page (one page)',1500,'صفحة إعلانية'],
['موقع شركة (حتى 5 صفحات)','Company website (up to 5 pages)',3000,'موقع شركة'],
['متجر إلكتروني','Online store',6000,'متجر إلكتروني'],
['لغة إضافية','Extra language',1000],
['حجز مواعيد أونلاين','Online booking',1000],
['تطبيق ويب للموبايل (PWA)','Installable web app (PWA)',1500],
['دعم بعد الإطلاق (شهر)','Support after launch (1 month)',700]];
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
v2:'Landing pages',v2d:'One page for one product or offer, with an order button.',
v3:'Online stores',v3d:'A clear, simple store that makes ordering easy.',
v4:'Multilingual sites',v4d:'Arabic, English and any other language you need.',
pt:'Website plans',ps:'The final price depends on the project details.',pb:'Recommended',
p1n:'Simple site',p1d:'For a product, an offer or a quick intro.',p1a:'One page',p1b:'Mobile design',p1c:'Contact button',p1e:'Publishing online',
p2n:'Company site',p2d:'For a company that needs a full site.',p2a:'Up to 5 pages',p2b:'Arabic and English',p2c:'Search-engine ready',p2e:'Contact form to your email',
p3n:'Full site',p3d:'For a business that sells or takes bookings.',p3a:'Store or bookings',p3b:'More languages',p3c:'Post-launch support',p3e:'Custom design and motion',
ks:'Pick what you need and see a quick estimate.',kc:'Currency',ke:'Estimated cost',kg:'Confirm and send details',kf:'A rough estimate; the final price is agreed with you.',
aq:'I turn your business idea into a website that looks like you.',
a1:'I’m Yousef Ahmed, a web developer who loves turning a company’s idea into a website that looks like it and earns trust at first glance.',
a2:'I don’t work from one fixed template. I can build any website you need: a company site, a landing page for an offer or product, an online store, appointment booking, a multilingual site, or a custom idea of your own. Tell me what’s on your mind and I’ll turn it into a working site.',
a3:'I care about the small details that make the difference: speed, a clear message, and a design that looks great on mobile before desktop. I listen first and understand your business and audience, then I shape the look, build, and test on mobile before handing over.',
c1:'🧩 Any kind of website',c2:'📱 Mobile first',c3:'🤝 I listen before I build',
f4q:'What is a landing page?',f4a:'A single page for one product or offer with an order button, like the page that opens when you tap an ad.',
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
tb.onclick=()=>{const n=R.dataset.theme=='dark'?'light':'dark';if(document.startViewTransition&&!RM)document.startViewTransition(()=>T(n));else T(n)};
G('mb').onclick=()=>mn.classList.toggle('open');
$('#mn a').forEach(a=>a.onclick=()=>mn.classList.remove('open'));
ck.onchange=calc;
cur.onchange=()=>{shown=0;calc()};

// زرار "اعتمد": بينقل اختيارات الزائر للفورم
G('kb').onclick=()=>{const en=R.lang=='en',on=$('#ck input').map(c=>c.checked),list=K.filter((k,i)=>on[i]);
 if(list.length){field('message').value=(en?'I need:\n':'محتاج:\n')+list.map(k=>'- '+k[en?1:0]).join('\n')+'\n'+(en?'Estimate: ':'التقدير: ')+tot.textContent;
  const type=list.find(k=>k[3]);if(type)field('project').value=type[3]}
 G('contact').scrollIntoView({behavior:'smooth'});
 setTimeout(()=>field('name').focus({preventScroll:true}),800)};

// فورم التواصل
fm.onsubmit=async e=>{e.preventDefault();
 const d=Object.fromEntries(new FormData(fm)),btn=fm.querySelector('button'),msg=(a,b)=>st.textContent=R.lang=='en'?b:a;
 if(d._honey)return;
 if(!d.name.trim()||!d.contact.trim()||!d.message.trim())return msg('اكتب كل الخانات الأول.','Please fill in all fields.');
 if(location.protocol=='file:')return msg('الإرسال بيشتغل من الموقع المنشور أو localhost، مش من الملف مباشرة.','Sending works on the published site or localhost, not from the file.');
 msg('بيتبعت…','Sending…');btn.disabled=true;
 try{const r=await fetch('https://formsubmit.co/ajax/'+FORM_ID,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:d.name,contact:d.contact,project:d.project,message:d.message,_subject:'رسالة جديدة من موقعك: '+d.name,_template:'table'})});
  const j=await r.json();
  if(String(j.success)=='true'){fm.reset();msg('اتبعتت ✓ هرد عليك قريب.','Sent ✓ I’ll reply soon.')}
  else if(/activ/i.test(j.message))msg('الفورم محتاج تفعيل: صاحب الموقع يفتح إيميله ويدوس Activate Form.','The form needs activation: the owner must click “Activate Form” in their email.');
  else msg('ماتبعتتش: '+(j.message||r.status),'Not sent: '+(j.message||r.status))}
 catch(x){msg('ماتبعتتش. اتأكد من النت وجرّب تاني.','Not sent. Check your connection and try again.')}
 setTimeout(()=>btn.disabled=false,8000)};

// موجة صغيرة لما تدوس على أي زرار
addEventListener('pointerdown',e=>{const b=e.target.closest('.bt');if(!b||RM)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement('span');p.className='rp';p.style.width=p.style.height=s+'px';p.style.left=e.clientX-r.left-s/2+'px';p.style.top=e.clientY-r.top-s/2+'px';b.appendChild(p);setTimeout(()=>p.remove(),700)});

// الصورة بتميل مع الماوس
const pw=document.querySelector('.pw');
pw.onpointermove=e=>{if(e.pointerType!='mouse'||RM)return;const r=pw.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pw.style.transform='perspective(900px) rotateY('+x*12+'deg) rotateX('+-y*12+'deg)'};
pw.onpointerleave=()=>pw.style.transform='';

// لو الصورة ما لقاهاش، بيجرّب أسامي تانية
const im=document.querySelector('.pc img'),ALT=['yousef.webp','yousef.jpg','images/yousef.jpg'];let k=0;
function nextImg(){if(k<ALT.length)im.src=ALT[k++];else{const d=document.createElement('div');d.className='mono';d.textContent='YA';im.replaceWith(d)}}
im.addEventListener('error',nextImg);if(im.complete&&!im.naturalWidth)nextImg();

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

// شريط الشركات من غير فراغ
document.fonts.ready.then(()=>{const tr=document.querySelector('.mq .tr'),gp=tr.firstElementChild,base=gp.innerHTML,w=Math.max(screen.width,screen.height,innerWidth)*1.1;
 for(let i=0;i<8&&gp.scrollWidth<w;i++)gp.innerHTML+=base;
 tr.appendChild(gp.cloneNode(true))});

addEventListener('load',()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)});

try{T(localStorage.getItem('t')||'dark');if(localStorage.getItem('l')=='en')L('en')}catch(x){T('dark')}
pr();calc();
