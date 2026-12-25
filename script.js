const $=s=>[...document.querySelectorAll(s)],R=document.documentElement,G=i=>document.getElementById(i),AR={};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.classList.add('js');
history.scrollRestoration='manual';

// إيميلك
const MAIL=atob('YW16b25teWtleUBnbWFpbC5jb20=');
// أسعار الباقات "يبدأ من" بالجنيه
const PRICES=[2000,4500,9000];
// أسعار الحاسبة بالجنيه
const K=[['صفحة إعلانية (صفحة واحدة)','Landing page (one page)',2000],
['موقع شركة (حتى 5 صفحات)','Company website (up to 5 pages)',4000],
['متجر إلكتروني','Online store',8000],
['لغة إضافية','Extra language',1200],
['حجز مواعيد أونلاين','Online booking',1300],
['تطبيق ويب للموبايل (PWA)','Installable web app (PWA)',2000],
['دعم بعد الإطلاق (شهر)','Support after launch (1 month)',900]];
const RATE={EGP:1,SAR:.075,USD:.02}; // أسعار صرف تقريبية

const EN={lgs:'Web Developer',n1:'Home',n2:'Services',n3:'Work',n4:'Plans',n5:'About me',n6:'FAQ',n7:'Contact',kn:'Calculate your cost',t3:'Cost',t5:'Contact',
b1:'Request a quote',b2:'See the work',vb:'Order now',sh:'Shh… it’s in the details',sw:'Swipe to see more',
ht:'Company website design and development',h:'Your company website brings clients with <em>Yousef Ahmed</em>',
hp:'I design and build fast, mobile-friendly websites in Arabic and English that introduce your work and make it easy to reach you.',
bd:'Arabic and English websites',bd2:'Mobile-first design',s1:'Site languages',s2:'Mobile-friendly',s3:'Search-engine ready',s4:'Installs on the phone',
cw:'My design samples',cn:'Website looks I can build for different industries.',
wk1:'Track shipment',wc1:'Shipping company site',wk2:'Book a visit',wc2:'Dental clinic site',wk3:'Order now',wc3:'Café site',
wk4:'See the menu',wc4:'Restaurant site',wk5:'Request a visit',wc5:'Construction company site',wk6:'Try free',wc6:'Software company site',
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
p2n:'Company site',p2d:'For a company that needs a full site.',p2a:'Up to 5 pages',p2b:'Arabic and English',p2c:'Search-engine ready',p2e:'Contact button to your email',
p3n:'Full site',p3d:'For a business that sells or takes bookings.',p3a:'Store or bookings',p3b:'More languages',p3c:'Post-launch support',p3e:'Custom design and motion',
ks:'Pick what you need and see a quick estimate.',kc:'Currency',ke:'Estimated cost',kg:'Email me the details',kf:'A rough estimate; the final price is agreed with you.',
aq:'I turn your business idea into a website that looks like you.',
a1:'I’m Yousef Ahmed, a web developer who loves turning a company’s idea into a website that looks like it and earns trust at first glance.',
a2:'I don’t work from one fixed template. I can build any website you need: a company site, a landing page for an offer or product, an online store, appointment booking, a multilingual site, or a custom idea of your own. Tell me what’s on your mind and I’ll turn it into a working site.',
a3:'I care about the small details that make the difference: speed, a clear message, and a design that looks great on mobile before desktop. I listen first and understand your business and audience, then I shape the look, build, and test on mobile before handing over.',
c1:'Any kind of website',c2:'Mobile first',c3:'I listen before I build',
f4q:'What is a landing page?',f4a:'A single page for one product or offer with an order button, like the page that opens when you tap an ad.',
f1q:'How long does a site take?',f1a:'It depends on the project size, and I give you a clear timeline before we start.',
f2q:'Will it work on mobile?',f2a:'Yes, every site I build is designed mobile-first.',
f3q:'Can it have more than one language?',f3a:'Yes, Arabic, English and more, and the page direction flips on its own.',
ct:'Ready to start your project?',cp:'Tap the button, write your idea, and it reaches my email.',em1:'Email me',em2:'Or open your mail app',ft:'© 2026 Yousef Ahmed'};
$('[data-i]').forEach(e=>AR[e.dataset.i]=e.innerHTML);
const lb=G('lb'),tb=G('tb'),mn=G('mn'),nv=G('nv'),ck=G('ck'),cur=G('cur'),tot=G('tot'),pg=G('pg');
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

// الإيميل: Gmail على الكمبيوتر، وتطبيق الإيميل على الموبايل
function openMail(body){const su=encodeURIComponent(R.lang=='en'?'Website request':'طلب موقع'),bd=encodeURIComponent(body||'');
 if(matchMedia('(pointer:coarse)').matches)location.href='mailto:'+MAIL+'?subject='+su+'&body='+bd;
 else window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+MAIL+'&su='+su+'&body='+bd,'_blank','noopener')}
G('mail').onclick=e=>{e.preventDefault();openMail()};
G('mail2').onclick=e=>{e.preventDefault();location.href='mailto:'+MAIL};
G('kb').onclick=()=>{const en=R.lang=='en',on=$('#ck input').map(c=>c.checked),list=K.filter((k,i)=>on[i]);
 openMail(list.length?(en?'I need:\n':'محتاج:\n')+list.map(k=>'- '+k[en?1:0]).join('\n')+'\n'+(en?'Estimate: ':'التقدير: ')+tot.textContent:'')};

lb.onclick=()=>{const m=document.querySelector('main');m.style.opacity=0;setTimeout(()=>{L(R.lang=='ar'?'en':'ar');m.style.opacity=1},200)};
tb.onclick=()=>{const n=R.dataset.theme=='dark'?'light':'dark';if(document.startViewTransition&&!RM)document.startViewTransition(()=>T(n));else T(n)};
G('mb').onclick=()=>mn.classList.toggle('open');
$('#mn a').forEach(a=>a.onclick=()=>mn.classList.remove('open'));
ck.onchange=calc;
cur.onchange=()=>{shown=0;calc()};

// موجة صغيرة لما تدوس على أي زرار
addEventListener('pointerdown',e=>{const b=e.target.closest('.bt');if(!b||RM)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement('span');p.className='rp';p.style.width=p.style.height=s+'px';p.style.left=e.clientX-r.left-s/2+'px';p.style.top=e.clientY-r.top-s/2+'px';b.appendChild(p);setTimeout(()=>p.remove(),700)});

// حركة عمق للصورة مع الماوس
const fig=document.querySelector('.fig');
fig.onpointermove=e=>{if(e.pointerType!='mouse'||RM)return;const r=fig.getBoundingClientRect();fig.style.setProperty('--px',(e.clientX-r.left)/r.width-.5)};
fig.onpointerleave=()=>fig.style.setProperty('--px',0);

// لو الصورة ما لقاهاش، بيجرّب أسامي تانية
$('.me,.av img').forEach(im=>{const ALT=['me.webp','images/yousef_webp.png','yousef_webp.png','images/yousef.webp'];let k=0;
 const nx=()=>{if(k<ALT.length)im.src=ALT[k++];else im.remove()};
 im.addEventListener('error',nx);if(im.complete&&!im.naturalWidth)nx()});

// الأرقام بتعدّ
function cu(e){const n=+e.dataset.n,s=e.dataset.s||'',t0=performance.now();(function f(t){const p=Math.max(0,Math.min((t-t0)/1200,1));e.textContent=Math.round(n*p)+s;if(p<1)requestAnimationFrame(f)})(t0)}

// ظهور الأقسام بنعومة
$('.g3,.g4,.pg3,.pf,.st').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--i',i)}));
$('h2,.sb,.cl,.abg,.chs,details,.mailbox p').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');if(e.target.dataset.n)cu(e.target);io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -40px 0px'});
$('.rv,[data-n]').forEach(e=>io.observe(e));

// شريط التقدّم والقايمة النشطة
addEventListener('scroll',()=>{const h=R.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')';nv.classList.toggle('up',scrollY>10)},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('nav a,.tabs a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$('main section[id]').forEach(s=>so.observe(s));

addEventListener('load',()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)});

try{T(localStorage.getItem('t')||'dark');if(localStorage.getItem('l')=='en')L('en')}catch(x){T('dark')}
pr();calc();
