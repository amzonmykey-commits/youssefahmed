const $=s=>[...document.querySelectorAll(s)],R=document.documentElement,G=i=>document.getElementById(i),AR={};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const on=(id,ev,fn)=>{const e=G(id);if(e)e[ev]=fn};
R.classList.add('js');
history.scrollRestoration='manual';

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
const RATE={EGP:1,SAR:.075,USD:.02};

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
ks:'Pick what you need and see a quick estimate.',kc:'Currency',ke:'Estimated cost',kg:'Send me the details',kf:'A rough estimate; the final price is agreed with you.',
aq:'I turn your business idea into a website that looks like you.',
a1:'I’m Yousef Ahmed, a web developer who loves turning a company’s idea into a website that looks like it and earns trust at first glance.',
a2:'I don’t work from one fixed template. I can build any website you need: a company site, a landing page, an online store, appointment booking, a multilingual site, or a custom idea of your own.',
a3:'I care about speed, a clear message, and a design that looks great on mobile before desktop. I listen first, then design, build and test before handing over.',
c1:'Any kind of website',c2:'Mobile first',c3:'I listen before I build',
f4q:'What is a landing page?',f4a:'A single page for one product or offer with an order button.',
f1q:'How long does a site take?',f1a:'It depends on the project size, and I give you a clear timeline before we start.',
f2q:'Will it work on mobile?',f2a:'Yes, every site I build is designed mobile-first.',
f3q:'Can it have more than one language?',f3a:'Yes, Arabic, English and more.',
ct:'Ready to start your project?',cp:'Fill in the form, press send, then send the message from your email app.',em1:'Email me',em2:'Or open your mail app',ft:'© 2026 Yousef Ahmed',
lfn:'Your name',lfc:'Your email or WhatsApp number',lfp:'Project type',lfm:'Your message',o1:'Company website',o2:'Landing page',o3:'Online store',o4:'Multilingual site',o5:'Something else',fs:'Send message'};

// الفورم
const box=document.querySelector('.mailbox');
if(box&&!G('fm')){
 const opt=[['موقع شركة','o1'],['صفحة إعلانية','o2'],['متجر إلكتروني','o3'],['موقع بأكتر من لغة','o4'],['حاجة تانية','o5']].map(o=>'<option value="'+o[0]+'" data-i="'+o[1]+'">'+o[0]+'</option>').join('');
 box.insertAdjacentHTML('beforeend','<form id="fm" novalidate><label><span data-i="lfn">اسمك</span><input name="name"></label><label><span data-i="lfc">إيميلك أو رقم واتساب</span><input name="contact"></label><label><span data-i="lfp">نوع المشروع</span><select name="project">'+opt+'</select></label><label><span data-i="lfm">رسالتك</span><textarea name="message" rows="4"></textarea></label><button class="bt" type="submit" data-i="fs">ابعت الرسالة</button><p id="st2" role="status"></p></form>');
 ['mail','mail2'].forEach(i=>{if(G(i))G(i).remove()});
 const p=box.querySelector('p[data-i="cp"]');if(p)p.textContent='املا الفورم ودوس إرسال، وبعدين ابعت الرسالة من تطبيق الإيميل.';
}

// نماذج المواقع تتحرك
const pf=document.querySelector('.pf');
if(pf){const w=document.createElement('div');w.className='pfw';pf.before(w);w.append(pf);
 [...pf.children].forEach(c=>pf.append(c.cloneNode(true)));pf.classList.add('mv')}

const css=new CSSStyleSheet();
css.replaceSync(`
.pfw{overflow:hidden;direction:ltr;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.pf.mv{display:flex;width:max-content;gap:0;margin:0;padding:1rem 0;overflow:visible;animation:pfm 40s linear infinite}
.pf.mv>*{flex:0 0 280px;margin-right:1.2rem}
[dir=rtl] .pf.mv>*{direction:rtl}
.pf.mv:hover{animation-play-state:paused}
@keyframes pfm{to{transform:translateX(-50%)}}
.me{animation:mfl 5s ease-in-out infinite}
@keyframes mfl{50%{transform:translateY(-16px)}}
#fm{display:grid;gap:.9rem;width:100%;text-align:start;background:var(--cd);border:1px solid var(--ln);box-shadow:var(--sh);border-radius:24px;padding:1.5rem}
#fm label{display:grid;gap:.3rem;font-weight:700}
#fm input,#fm select,#fm textarea{width:100%;padding:.75rem .95rem;border-radius:13px;border:1px solid var(--ln);background:var(--bg);color:var(--tx);font:inherit}
#fm input:focus,#fm select:focus,#fm textarea:focus{outline:none;border-color:var(--ac);box-shadow:0 0 0 3px #f5b30033}
#st2{margin:0;color:var(--at)}
@media(prefers-reduced-motion:reduce){.pf.mv,.me{animation:none}.pfw{overflow-x:auto}}
`);
document.adoptedStyleSheets=[css];

$('[data-i]').forEach(e=>{if(!(e.dataset.i in AR))AR[e.dataset.i]=e.innerHTML});
const ck=G('ck'),cur=G('cur'),tot=G('tot'),lb=G('lb'),tb=G('tb'),mn=G('mn');
let shown=0,raf;

function money(n){return Math.round(n).toLocaleString(R.lang=='en'?'en-US':'ar-EG')+' '+cur.value}
function calc(){if(!ck||!cur||!tot)return;const en=R.lang=='en',rt=RATE[cur.value];
 if(!ck.children.length)ck.innerHTML=K.map(()=>'<label><input type="checkbox"><span></span><b></b></label>').join('');
 let s=0;[...ck.children].forEach((l,i)=>{l.children[1].textContent=K[i][en?1:0];l.children[2].textContent=money(K[i][2]*rt);if(l.children[0].checked)s+=K[i][2]*rt});
 cancelAnimationFrame(raf);const a=shown,t0=performance.now();
 (function g(t){const p=Math.max(0,Math.min((t-t0)/350,1));shown=a+(s-a)*p;tot.textContent=money(shown);if(p<1)raf=requestAnimationFrame(g)})(t0)}
function pr(){const en=R.lang=='en';$('.pr').forEach((e,i)=>{e.innerHTML='<small>'+(en?'From':'يبدأ من')+'</small><b>'+PRICES[i].toLocaleString(en?'en-US':'ar-EG')+'</b><span>'+(en?'EGP':'ج.م')+'</span>'})}
function L(l){const t=l=='en'?EN:AR;R.lang=l;R.dir=l=='en'?'ltr':'rtl';$('[data-i]').forEach(e=>{const v=t[e.dataset.i];if(v!==undefined)e.innerHTML=v});if(lb)lb.textContent=l=='en'?'عربي':'EN';try{localStorage.setItem('l',l)}catch(x){}pr();calc()}
function T(t){R.dataset.theme=t;if(tb)tb.textContent=t=='dark'?'☾':'☀';try{localStorage.setItem('t',t)}catch(x){}}

function openMail(sub,body){const su=encodeURIComponent(sub),bd=encodeURIComponent(body);
 if(matchMedia('(pointer:coarse)').matches)location.href='mailto:'+MAIL+'?subject='+su+'&body='+bd;
 else window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+MAIL+'&su='+su+'&body='+bd,'_blank','noopener')}

on('fm','onsubmit',e=>{e.preventDefault();const en=R.lang=='en',d=Object.fromEntries(new FormData(e.target)),st=G('st2');
 if(!(d.name||'').trim()||!(d.message||'').trim()){st.textContent=en?'Write your name and message.':'اكتب اسمك ورسالتك الأول.';return}
 openMail((en?'Project request from ':'طلب مشروع من ')+d.name,(en?'Name: ':'الاسم: ')+d.name+'\n'+(en?'Contact: ':'للتواصل: ')+(d.contact||'')+'\n'+(en?'Project: ':'المشروع: ')+d.project+'\n\n'+d.message);
 st.textContent=en?'Now press Send in your email.':'دوس Send في الإيميل عشان الرسالة توصل.'});

on('kb','onclick',()=>{const en=R.lang=='en',c=$('#ck input').map(x=>x.checked),list=K.filter((k,i)=>c[i]),f=G('fm');
 if(!f)return;
 if(list.length)f.elements.namedItem('message').value=(en?'I need:\n':'محتاج:\n')+list.map(k=>'- '+k[en?1:0]).join('\n')+'\n'+(en?'Estimate: ':'التقدير: ')+tot.textContent;
 G('contact').scrollIntoView({behavior:'smooth'})});

if(lb)lb.onclick=()=>{const m=document.querySelector('main');m.style.opacity=0;setTimeout(()=>{L(R.lang=='ar'?'en':'ar');m.style.opacity=1},200)};
if(tb)tb.onclick=()=>{const n=R.dataset.theme=='dark'?'light':'dark';if(document.startViewTransition&&!RM)document.startViewTransition(()=>T(n));else T(n)};
on('mb','onclick',()=>mn.classList.toggle('open'));
$('#mn a').forEach(a=>a.onclick=()=>mn.classList.remove('open'));
if(ck)ck.onchange=calc;
if(cur)cur.onchange=()=>{shown=0;calc()};

addEventListener('pointerdown',e=>{const b=e.target.closest('.bt');if(!b||RM)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement('span');p.className='rp';p.style.width=p.style.height=s+'px';p.style.left=e.clientX-r.left-s/2+'px';p.style.top=e.clientY-r.top-s/2+'px';b.appendChild(p);setTimeout(()=>p.remove(),700)});

const fig=document.querySelector('.fig');
if(fig){fig.onpointermove=e=>{if(e.pointerType!='mouse'||RM)return;const r=fig.getBoundingClientRect();fig.style.setProperty('--px',(e.clientX-r.left)/r.width-.5)};fig.onpointerleave=()=>fig.style.setProperty('--px',0)}

// الصورة: بيجرّب كذا اسم ومكان
$('.me,.av img').forEach(im=>{const ALT=['images/me.webp','me.webp','images/me.png','me.png','images/yousef_webp.png','yousef_webp.png','images/yousef.webp','yousef.webp','yousef.jpg'];let k=0;
 const nx=()=>{if(k<ALT.length)im.src=ALT[k++];else im.remove()};
 im.addEventListener('error',nx);if(im.complete&&!im.naturalWidth)nx()});

function cu(e){const n=+e.dataset.n,s=e.dataset.s||'',t0=performance.now();(function f(t){const p=Math.max(0,Math.min((t-t0)/1200,1));e.textContent=Math.round(n*p)+s;if(p<1)requestAnimationFrame(f)})(t0)}

$('.g3,.g4,.pg3,.st').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--i',i)}));
$('h2,.sb,.cl,.abg,.chs,details,#fm').forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');if(e.target.dataset.n)cu(e.target);io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -40px 0px'});
$('.rv,[data-n]').forEach(e=>io.observe(e));

addEventListener('scroll',()=>{const h=R.scrollHeight-innerHeight,pg=G('pg'),nv=G('nv');if(pg)pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')';if(nv)nv.classList.toggle('up',scrollY>10)},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('nav a,.tabs a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$('main section[id]').forEach(s=>so.observe(s));

try{T(localStorage.getItem('t')||'dark');if(localStorage.getItem('l')=='en')L('en')}catch(x){T('dark')}
pr();calc();
