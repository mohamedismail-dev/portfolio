const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const H=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MOB=matchMedia('(max-width:800px),(max-aspect-ratio:4/5)').matches;
const FINE=matchMedia('(pointer:fine)').matches&&!RM;
const hash=location.hash;const SHOT=hash.startsWith('#shot');
let L=H.lang==='ar'?'ar':'en';
/* language and theme come from the visitor's own device/browser; only screenshot links may force them */
if(SHOT&&hash.includes('ar'))L='ar';
if(SHOT&&hash.includes('light'))H.dataset.theme='light';
const wordsOf=(t)=>t.split(' ').map((w,i)=>`<span class="wm"><span class="wi" style="--i:${i}">${w}</span></span>`).join(' ');
function chars(t,l){if(l==='ar')return t.split(' ').map((w,i)=>`<span class="ch" style="--i:${i*3}">${w}</span>`).join(' ');
 return [...t].map((c,i)=>`<span class="ch" style="--i:${i}">${c}</span>`).join('')}
let cyT=null;
function cities(){const w=$('#cyw');if(!w)return;const D=T[L];w.innerHTML='<span class="cy">'+D.cities.map((c,i)=>'<i class="'+(i?'':'on')+'">'+c+'</i>').join('')+'</span>'+D.tag_country;
 clearInterval(cyT);cyT=null;const cy=w.querySelector('.cy'),is=w.querySelectorAll('.cy i');let i=0;
 const setw=()=>{cy.style.width=is[i].offsetWidth+'px'};
 requestAnimationFrame(setw);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setw);
 if(RM)return;cyT=setInterval(()=>{const cur=is[i];i=(i+1)%is.length;const nx=is[i];
 cur.classList.remove('on');cur.classList.add('off');nx.classList.add('on');setw();
 setTimeout(()=>{cur.classList.add('nt');cur.classList.remove('off');void cur.offsetWidth;cur.classList.remove('nt')},600)},3000)}
function render0(){
 const D=T[L];H.lang=L;H.dir=L==='ar'?'rtl':'ltr';document.title=D.title;
 $$('[data-t]').forEach(e=>{const v=D[e.dataset.t];if(v!=null)e.textContent=v});
 cities();
 $('#hn1').innerHTML=chars(D.n1,L);$('#hn2').innerHTML=chars(D.n2,L);$('#hn2').classList.toggle('en',L==='en');
 [['#wh','wh'],['#sh','sh'],['#eh','eh'],['#ch','ch']].forEach(([s,k])=>{const e=$(s);e.innerHTML=wordsOf(D[k]);e.classList.remove('in');e.dataset.sp=1});
 $('#abt').innerHTML=D.about.split(' ').map(w=>`<span class="sw">${w}</span>`).join(' ');
 $('#lang').textContent=L==='ar'?'EN':'ع';
 observe();layout();
}
/* role switcher */
let ri=0;const rot=$('#rot');setInterval(()=>{if(RM)return;ri++;rot.style.transition='';rot.style.transform=`translateY(${-ri*1.5}em)`;if(ri===3)setTimeout(()=>{rot.style.transition='none';ri=0;rot.style.transform='translateY(0)'},850)},2300);
$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* static strings that live in the HTML: translate for AR, restore for EN */
const SX={'May 2026':'مايو ٢٠٢٦','Jul 2026':'يوليو ٢٠٢٦','Dec 2025 - Jan 2026':'ديسمبر ٢٠٢٥ - يناير ٢٠٢٦','Mobile':'موبايل','Web':'ويب','Offline':'بدون إنترنت','Offline-first':'يعمل بدون إنترنت','Mentoring':'التوجيه والإرشاد','RTL Design':'تصميم RTL','User research':'أبحاث المستخدم','User flows':'مسارات المستخدم','Pitch deck':'عرض تقديمي','Component library':'مكتبة مكوّنات','Localization':'التعريب','Routing':'التنقّل','Email':'البريد','Back to top':'العودة للأعلى','Language':'اللغة','Theme':'المظهر','Route Academy':'أكاديمية روت','EYouth Learning (STEM)':'إي يوث للتعلّم (STEM)','CLS Learning Solutions':'CLS لحلول التعلّم','Python for Everybody (5/5)':'بايثون للجميع (٥/٥)','University of Michigan, Coursera':'جامعة ميشيجان، كورسيرا','Android Native (Java)':'أندرويد \u2066Native (Java)\u2069','Mohamed Ismail':'محمد إسماعيل','MI Learn logo':'شعار \u2066MI Learn\u2069','Rawh app mockup':'نموذج تطبيق روح','Pinnday app mockup':'نموذج تطبيق Pinnday','Lahza News app mockup':'نموذج تطبيق لحظة نيوز','MetroStation app mockup':'نموذج تطبيق MetroStation','Beytify UI/UX case study cover':'غلاف دراسة حالة تصميم Beytify','BloodDO UI/UX case study cover':'غلاف دراسة حالة تصميم BloodDO','Flutter Developer, UI/UX Designer, Technical Instructor':'مطوّر Flutter، مصمّم UI/UX، مدرّب تقني'};
const DESC={en:'Mohamed Ismail is a Flutter developer, UI/UX designer and technical instructor based in Cairo, Egypt.',ar:'محمد إسماعيل مطوّر Flutter ومصمّم UI/UX ومدرّب تقني من القاهرة، مصر.'};
function localize(){
 const ar=L==='ar';
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const ns=[];while(n=w.nextNode())ns.push(n);
 ns.forEach(n=>{if(['SCRIPT','STYLE'].includes(n.parentElement.tagName))return;const t=n.nodeValue.trim();if(!t)return;
  if(n._o===undefined){if(!(t in SX))return;n._o=n.nodeValue}
  const k=n._o.trim();n.nodeValue=ar&&SX[k]?n._o.replace(k,SX[k]):n._o});
 document.querySelectorAll('[aria-label],[alt]').forEach(e=>{['aria-label','alt'].forEach(a=>{const v=e.getAttribute(a);if(v==null)return;
  const key='_o_'+a;if(e[key]===undefined){if(!(v in SX))return;e[key]=v}
  e.setAttribute(a,ar&&SX[e[key]]?SX[e[key]]:e[key])})});
 const m=document.querySelector('meta[name=description]');if(m)m.content=DESC[L];
}
function render(){render0();localize()}
/* entrance animations wait for the loader to lift */
{const ld=document.getElementById('loader');const go=()=>{H.classList.add('go');try{nameFix(2600)}catch(e){}};if(SHOT||RM||!ld)go();else{new MutationObserver(()=>{if(ld.classList.contains('done'))go()}).observe(ld,{attributes:true,attributeFilter:['class']});setTimeout(go,3400)}}
/* loader */
/* warm both language fonts up front */
try{document.fonts.load('700 1em Lemonada','محمد إسماعيل');document.fonts.load('400 1em Cairo','محمد');document.fonts.load('600 1em Cairo','محمد')}catch(e){}
const DONE=()=>{$('#loader').classList.add('done');H.style.setProperty('--d0','0s')};
if(SHOT||RM){$('#loader').style.display='none';H.style.setProperty('--d0','0s')}
else{H.style.setProperty('--d0','.25s');const t0=performance.now(),lc=$('#lc'),lb=$('#lb');
 (function tick(n){const p=clamp((n-t0)/1700,0,1),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;lc.textContent=Math.round(e*100);$('#loader').style.setProperty('--p',(e*100).toFixed(1));if(p>=1)$('#loader').classList.add('fin');lb.style.width=e*100+'%';if(p<1)requestAnimationFrame(tick);else setTimeout(()=>$('#loader').classList.add('done'),150)})(t0);
 setTimeout(()=>$('#loader').classList.add('done'),2600)}
/* reveal on scroll (rise from bottom, staggered) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting){if(!SHOT&&!RM&&(e.boundingClientRect.bottom<-innerHeight*.6||e.boundingClientRect.top>innerHeight*1.6))e.target.classList.remove('in');return}e.target.classList.add('in')}),{threshold:[0,.05],rootMargin:MOB?'0px 0px -8% 0px':'0px 0px 30% 0px'});
function observe(){
 $$('.wintro .lab,.wintro p').forEach(e=>e.classList.add('rv'));
 $$('.stat').forEach(c=>[...c.children].forEach((e,i)=>{e.classList.add('tx');e.style.setProperty('--t',i)}));
 $$('.sk').forEach(c=>c.querySelectorAll('h4,li').forEach((e,i)=>{e.classList.add('tx');e.style.setProperty('--t',i)}));
 $$('.job').forEach(c=>c.querySelectorAll('.d,h3,p').forEach((e,i)=>{e.classList.add('tx');e.style.setProperty('--t',i)}));
 $$('.edu>div').forEach(c=>c.querySelectorAll('small,b,span').forEach((e,i)=>{e.classList.add('tx');e.style.setProperty('--t',i)}));
 if(MOB)$$('#work .panel').forEach(c=>{c.classList.add('prv');c.querySelectorAll('.n,h3,p,.chips,.lk').forEach((e,i)=>{e.classList.add('tx');e.style.setProperty('--t',i)})});
 $$('.rv,.sp,.prv').forEach(el=>{el.classList.remove('in');io.unobserve(el)});
 ['.stats','.skills','.tl','.edu','.links','.about'].forEach(s=>$$(s).forEach(p=>[...p.children].filter(c=>c.classList.contains('rv')).forEach((c,i)=>c.style.setProperty('--d',i*.07+'s'))));
 $$('.rv,.sp,.prv').forEach(el=>io.observe(el));
 $$('.rv,.sp,.prv').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*.98&&r.bottom>0){el.classList.add('snap');el.classList.add('in')}});
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.rv.snap,.sp.snap,.prv.snap').forEach(el=>el.classList.remove('snap'))));
 if(SHOT)$$('.rv,.sp,.prv').forEach(e=>e.classList.add('in'));
}

/* the name must always end fully visible: failsafe against stuck/restarted per-letter reveals */
let nfT;const nameFix=(ms)=>{clearTimeout(nfT);nfT=setTimeout(()=>H.classList.add('namefix'),ms)};
nameFix(SHOT||RM?0:6500);
addEventListener('pageshow',e=>{if(e.persisted)H.classList.add('namefix')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)H.classList.add('namefix')});
addEventListener('scroll',()=>{if(scrollY>20||scrollY<40&&performance.now()>5000)H.classList.add('namefix');if(scrollY<2){if(location.hash&&Date.now()-(H.dataset.ac||0)>1500)history.replaceState(null,'',location.pathname);const a=document.getElementById('hn1'),b=document.getElementById('hn2'),p=document.getElementById('ph');if(a)a.style.transform='';if(b)b.style.transform='';if(p)p.style.transform=''}},{passive:true});
/* theme + language */
$('#theme').onclick=()=>{const go=()=>{const t=H.dataset.theme==='light'?'dark':'light';H.dataset.theme=t;try{localStorage.setItem('mi-theme',t)}catch(e){}$('meta[name=theme-color]').content=t==='light'?'#f6f1e8':'#0f0b08'};
 if(!RM&&!MOB&&document.startViewTransition){const r=$('#theme').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,vt=document.startViewTransition(go);
  vt.ready.then(()=>{const rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));H.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:700,easing:'cubic-bezier(.25,.7,.3,1)',pseudoElement:'::view-transition-new(root)'})}).catch(()=>{})}else go()};
$('#lang').onclick=()=>{L=L==='ar'?'en':'ar';try{localStorage.setItem('mi-lang',L)}catch(e){}scrollTo(0,0);H.style.setProperty('--d0','0s');H.classList.add('quick');H.classList.remove('namefix');nameFix(1400);$('#loader').classList.add('done');Promise.race([Promise.all([document.fonts.load('700 1em Lemonada','محمد إسماعيل'),document.fonts.load('400 1em Cairo','محمد'),document.fonts.load('italic 1em "Instrument Serif"','Ismail'),document.fonts.load('700 1em "Space Grotesk"','Mohamed')]),new Promise(r=>setTimeout(r,250))]).then(()=>render())};
/* marquee */
const mq=$('#mq');mq.innerHTML+=mq.innerHTML;let mx0=0;
/* layout: pinned horizontal work */
const work=$('#work'),track=$('#track');let tw=0,desk=false;
function layout(){desk=!RM&&innerWidth>800&&innerWidth/innerHeight>=.8;H.classList.toggle('stack',!desk);track.style.transform='';
 if(desk){const kids=[...track.children],gap=parseFloat(getComputedStyle(track).columnGap)||0,pad=parseFloat(getComputedStyle(track).paddingLeft)||0;
  tw=kids.reduce((s,k)=>s+k.getBoundingClientRect().width,0)+gap*(kids.length-1)+pad*2;work.style.height=(tw-innerWidth+innerHeight)+'px'}else work.style.height=''}
addEventListener('resize',layout);
/* cursor */
let px=innerWidth/2,py=innerHeight/2,cx=px,cy=py;const cur=$('#cur'),glow=$('#glow');
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;cur.style.transform=`translate(${px-7}px,${py-7}px)`});
document.addEventListener('pointerover',e=>{cur.classList.toggle('big',!!e.target.closest('a,.panel,button'))});
if(FINE)document.addEventListener('pointermove',e=>{$$('.btn.p').forEach(b=>{const r=b.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);b.style.transform=Math.hypot(x,y)<90?`translate(${x*.25}px,${y*.3}px)`:''})});


/* tap / click glow ripple (gold, soft, never blocks input) */
if(!RM)document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;const r=document.createElement('i');r.className='rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),900)},{passive:true});
/* smooth anchor scrolling (quick, eased, cancels on user input) */
let sAnim=0;
function smoothTo(y,ms){cancelAnimationFrame(sAnim);const y0=scrollY,d=y-y0,t0=performance.now();ms=ms||clamp(Math.abs(d)*.35,500,1000);
 const stop=()=>{cancelAnimationFrame(sAnim);['wheel','touchstart','keydown'].forEach(ev=>removeEventListener(ev,stop))};
 ['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,stop,{passive:true,once:true}));
 (function step(n){const p=clamp((n-t0)/ms,0,1),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;scrollTo(0,y0+d*e);if(p<1)sAnim=requestAnimationFrame(step);else{['wheel','touchstart','keydown'].forEach(ev=>removeEventListener(ev,stop));if(smoothTo.re)smoothTo.re()}})(t0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href');if(id.length<2)return;const t=id==='#top'?document.body:document.querySelector(id);if(!t)return;
 e.preventDefault();H.dataset.ac=Date.now();const m=document.querySelector('.menu');if(m&&m.classList){m.classList.remove('open');H.classList.remove('menu-open')}
 const y=id==='#top'?0:t.getBoundingClientRect().top+scrollY;
 const go=()=>id==='#top'?0:t.getBoundingClientRect().top+scrollY;
 if(RM){scrollTo(0,y)}else{let tries=0;smoothTo.re=()=>{const ny=go();if(Math.abs(ny-scrollY)>3&&tries++<3){smoothTo(ny,400)}else smoothTo.re=null};smoothTo(y)}history.replaceState(null,'',id==='#top'?location.pathname:id)});
/* scroll-driven loop */
let last=scrollY,vel=0;const hn1=$('#hn1'),hn2=$('#hn2'),ph=$('#ph'),hero=$('.hero'),abt=$('#abt'),sw=abt.children;
function setNav(){}
function loop(){
 const sy=scrollY,vh=innerHeight;vel+=((sy-last)-vel)*.12;last=sy;
 $('#bar').style.width=sy/(H.scrollHeight-vh)*100+'%';
 if(!RM){
  const w=mq.scrollWidth/2;mx0-=1.2+Math.min(Math.abs(vel)*.5,30);if(mx0<=-w)mx0+=w;
  mq.style.transform=`translate3d(${mx0}px,0,0) skewX(${clamp(-vel*.25,-14,14)}deg)`;
  const hp=clamp(sy/vh,0,1),s=L==='ar'?-1:1;
  hn1.style.transform=`translateX(${-s*hp*12}vw)`;hn2.style.transform=`translateX(${s*hp*12}vw)`;
  ph.style.transform=`scale(${1+hp*.2}) translateY(${hp*8}%)`;
  if(FINE){cx+=(px-cx)*.12;cy+=(py-cy)*.12;glow.style.transform=`translate(${cx-260}px,${cy-260}px)`}
 }

 const mv=Math.abs(sy-(window._lsy??-1))>.01||(window._f=(window._f||0)+1)<4;window._lsy=sy;
 if(mv){
 {const ml=$('#learn');if(ml){const r=ml.getBoundingClientRect(),p=(RM||SHOT)?1:clamp(-r.top/(ml.offsetHeight-vh),0,1),sg=(a,b)=>{const x=clamp((p-a)/(b-a),0,1);return x*x*(3-2*x)};ml.style.setProperty('--a',sg(0,.12).toFixed(3));ml.style.setProperty('--b',sg(.12,.32).toFixed(3));ml.style.setProperty('--c',sg(.3,.58).toFixed(3));ml.style.setProperty('--d',sg(.54,.86).toFixed(3))}}
 /* work deck: covered cards settle back */
 if(!desk&&!RM){const ps=[...track.querySelectorAll('.panel')];ps.forEach((p,i)=>{const nx=ps[i+1];let d=0;if(nx){const top=parseFloat(getComputedStyle(p).top)||84;d=clamp(1-(nx.getBoundingClientRect().top-top)/(vh*.55),0,1)}
  p.style.setProperty('--si',i);p.style.transform=d?`scale(${1-d*.07}) translateY(${-d*6}px)`:'';p.style.filter=d?`brightness(${1-d*.45})`:''})}
 /* about: words light up with scroll (scrubbed, reversible) */
 const ar=abt.getBoundingClientRect(),ap=clamp((vh*.85-ar.top)/(ar.height+vh*.25),0,1),k=Math.floor(ap*sw.length*1.05);
 {const N=sw.length,span=3,pos=(RM||SHOT)?N+span:ap*(N+span)*1.02;for(let i=0;i<N;i++){const q=clamp((pos-i)/span,0,1);sw[i].style.setProperty('--q',q.toFixed(3))}}
 /* stats: numbers climb as you scroll and fall back when you scroll up */
 $$('[data-count]').forEach(b=>{const r=b.getBoundingClientRect(),p=RM||SHOT?1:clamp((vh*.95-r.top)/(vh*.55),0,1),e=1-Math.pow(1-p,3);b.textContent=Math.round(+b.dataset.count*e)+(b.dataset.s||'')});
 /* work: pinned horizontal track */
 if(desk){const r=work.getBoundingClientRect(),p=clamp(-r.top/(work.offsetHeight-vh),0,1);
  track.style.transform=`translate3d(${(L==='ar'?1:-1)*p*(tw-innerWidth)}px,0,0)`;$('#wp').style.width=p*100+'%'}
 const prog=sy/(H.scrollHeight-vh);$('#ringfg').style.strokeDashoffset=132*(1-prog);$('#up').classList.toggle('show',sy>vh*.6);$('.scue').style.opacity=clamp(1-sy/200,0,1);$('nav .lw').style.setProperty('--nr',clamp((sy-vh*.3)/(vh*.35),0,1).toFixed(3));
 if(!RM){$('.o1').style.transform=`translate(${(px/innerWidth-.5)*-60}px,${sy*.25+(py/innerHeight-.5)*-40}px)`;$('.o2').style.transform=`translate(${(px/innerWidth-.5)*50}px,${sy*-.12}px)`;
  }
 {const ct=$('#contact'),cr=ct.getBoundingClientRect(),cp=clamp((vh-cr.top)/(cr.height*.9),0,1),chh=$('#ch');chh.style.transform=`translateY(${(1-cp)*70}px) scale(${.82+.18*cp})`;$('#o3').style.transform=`translateY(${(1-cp)*160}px) scale(${.6+.5*cp})`}
 }
 setNav();requestAnimationFrame(loop)}
/* mobile menu overlay: clone the nav links into a full-screen glass sheet */
{const ul=document.querySelector('nav .menu ul');
 if(ul){const mn=document.createElement('div');mn.id='mnav';const u2=ul.cloneNode(true);[...u2.children].forEach((li,i)=>li.style.setProperty('--i',i));mn.appendChild(u2);document.body.appendChild(mn);
  const bg=$('#burger');if(bg)bg.onclick=()=>H.classList.toggle('mopen');
  mn.addEventListener('click',e=>{if(e.target.closest('a')||e.target===mn)H.classList.remove('mopen')});
  addEventListener('keydown',e=>{if(e.key==='Escape')H.classList.remove('mopen')})}}
render();requestAnimationFrame(loop);
if(location.hash.startsWith('#y=')){}
