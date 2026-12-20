/* AD Enterprise: shared behaviour. Needs GSAP, ScrollTrigger and Lenis (all optional: the site still works without them). */
(()=>{
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=()=>matchMedia('(min-width:900px)').matches;
const G=window.gsap,ST=window.ScrollTrigger;if(G&&ST)G.registerPlugin(ST);
const CFG=window.AD_CONFIG||{};let lenis,hdr=false;
function openLb(o){let lb=q('#lb');if(!lb){lb=document.createElement('div');lb.id='lb';lb.innerHTML='<button aria-label="Close">✕</button><div class="lbm"></div><p></p>';document.body.append(lb);const x=()=>{lb.classList.remove('open');q('.lbm',lb).innerHTML=''};lb.onclick=e=>{if(e.target.tagName!='VIDEO')x()};addEventListener('keydown',e=>{if(e.key=='Escape')x()})}
 const m=q('.lbm',lb);m.innerHTML='';if(o.video){const v=document.createElement('video');v.src=(window.AD_VIDEOS||{})[o.video]||o.video;v.controls=true;v.autoplay=true;v.playsInline=true;if(o.img)v.poster=o.img;m.append(v)}else{const i=new Image();i.src=o.img;i.alt=o.cap||'';m.append(i)}q('p',lb).textContent=o.cap||'';lb.classList.add('open')}
function initHeader(){if(hdr)return;hdr=true;const h=q('.hdr');
 const on=()=>h.classList.toggle('sc',scrollY>40||h.dataset.solid=='1');on();addEventListener('scroll',on,{passive:true});
 if(!rm&&window.Lenis&&G){lenis=new Lenis({lerp:.1});G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0);if(ST)lenis.on('scroll',ST.update)}
 const dr=q('#dr'),bg=q('#bg'),cl=()=>{dr.classList.remove('open');bg.setAttribute('aria-expanded','false');document.body.style.overflow='';if(lenis)lenis.start()};
 bg.onclick=()=>{dr.classList.add('open');bg.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';if(lenis)lenis.stop()};q('#dx').onclick=cl;
 dr.addEventListener('click',e=>{if(e.target.closest('a'))cl()});addEventListener('keydown',e=>{if(e.key=='Escape')cl()});
 const dd=q('.ddt');dd.onclick=()=>{const o=dd.parentElement.classList.toggle('open');dd.setAttribute('aria-expanded',o)};
 qa('.mega a[data-i]').forEach(a=>{const set=()=>qa('.mi img').forEach((im,i)=>im.classList.toggle('on',i==a.dataset.i));a.onmouseenter=set;a.onfocus=set});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>{location.href=a.href},220)});
 addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('out')})}
function initPage(){
 if(ST)ST.getAll().forEach(t=>t.kill());
 const live=G&&ST&&!rm;
 if(live)qa('[data-reveal]').forEach(el=>{const k=el.dataset.reveal||'up',tg=k=='stagger'?[...el.children]:el;
  const f=k=='fade'?{opacity:0}:k=='left'?{opacity:0,x:-60}:k=='right'?{opacity:0,x:60}:k=='mask'?{clipPath:'inset(0 0 100% 0)'}:{opacity:0,y:40};
  G.from(tg,{...f,duration:1,ease:'power3.out',stagger:k=='stagger'?.12:0,scrollTrigger:{trigger:el,start:'top 88%',once:true}})});
 if(live&&wide())qa('[data-par]').forEach(im=>G.fromTo(im,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:im.parentElement,scrub:true}}));
 const tl=q('.tl');if(tl){if(live){G.to(q('.tln',tl),wide()?{scaleX:1,ease:'none',scrollTrigger:{trigger:tl,start:'top 75%',end:'bottom 70%',scrub:true}}:{scaleY:1,ease:'none',scrollTrigger:{trigger:tl,start:'top 75%',end:'bottom 70%',scrub:true}});
  qa('.ts',tl).forEach(it=>ST.create({trigger:it,start:'top 78%',onEnter:()=>it.classList.add('on')}))}else qa('.ts',tl).forEach(i=>i.classList.add('on'))}
 const hero=q('#hero');if(hero){clearInterval(window.__hv);const sl=qa('.sl',hero),dots=qa('.dots i',hero),cnt=q('.cn',hero),bar=q('.bar2 i',hero);let i=-1;
  sl.forEach(s=>{const h=q('h1,h2',s);if(!h.querySelector('.w'))h.innerHTML=h.textContent.split(' ').map(w=>'<span class="w"><span>'+w+'</span></span>').join(' ')});
  const go=n=>{const old=sl[i];i=(n+sl.length)%sl.length;const c=sl[i];if(old&&old!==c){old.classList.remove('on');old.classList.add('prev');setTimeout(()=>old.classList.remove('prev'),1200)}c.classList.add('on');
   dots.forEach((d,k)=>d.classList.toggle('on',k==i));cnt.textContent='0'+(i+1)+' / 0'+sl.length;
   if(G&&!rm){G.fromTo(c,{opacity:0},{opacity:1,duration:1.1,ease:'power2.inOut'});G.fromTo(q('img',c),{scale:1.12},{scale:1,duration:8,ease:'power1.out'});
    G.fromTo(qa('.w>span',c),{yPercent:115},{yPercent:0,duration:.9,stagger:.07,ease:'power3.out',delay:.25});G.fromTo(qa('.rv',c),{opacity:0,y:24},{opacity:1,y:0,duration:.8,stagger:.12,delay:.65});G.fromTo(bar,{scaleX:0},{scaleX:1,duration:7,ease:'none'})}};
  const play=()=>{clearInterval(window.__hv);if(!rm)window.__hv=setInterval(()=>{if(!document.body.contains(hero))clearInterval(window.__hv);else go(i+1)},7000)};
  go(0);play();q('.pv',hero).onclick=()=>{go(i-1);play()};q('.nx',hero).onclick=()=>{go(i+1);play()};dots.forEach((d,k)=>d.onclick=()=>{go(k);play()})}
 qa('.ai button').forEach(b=>b.onclick=()=>{const it=b.parentElement,w=it.classList.contains('open');qa('.ai').forEach(a=>{a.classList.remove('open');a.firstElementChild.setAttribute('aria-expanded','false')});if(!w){it.classList.add('open');b.setAttribute('aria-expanded','true')}});
 const ts=q('#tsl');if(ts){clearInterval(window.__ts);const qs=qa('.tq',ts);let j=0;const dt=q('.td',ts);dt.innerHTML=qs.map(()=>'<i></i>').join('');const ds=qa('i',dt);const show=n=>{j=(n+qs.length)%qs.length;qs.forEach((x,k)=>x.classList.toggle('on',k==j));ds.forEach((d,k)=>d.classList.toggle('on',k==j))};const pl=()=>{clearInterval(window.__ts);if(!rm)window.__ts=setInterval(()=>{if(!document.body.contains(ts))clearInterval(window.__ts);else show(j+1)},7000)};show(0);pl();q('.tp',ts).onclick=()=>{show(j-1);pl()};q('.tn',ts).onclick=()=>{show(j+1);pl()};ds.forEach((d,k)=>d.onclick=()=>{show(k);pl()});ts.onmouseenter=()=>clearInterval(window.__ts);ts.onmouseleave=pl}
 qa('.pj .pw').forEach(w=>w.onclick=()=>{const p=w.parentElement,im=q('img',w);if(!im&&!p.dataset.v)return;openLb({img:im&&im.src,video:p.dataset.v,cap:q('h3',p).textContent})});
 const car=q('.car');if(car){const by=d=>car.scrollBy({left:d*car.clientWidth*.8,behavior:'smooth'});q('.cprev').onclick=()=>by(-1);q('.cnext').onclick=()=>by(1)}
 const pf=q('#pf');if(pf)pf.onclick=e=>{const b=e.target.closest('button');if(!b)return;qa('button',pf).forEach(x=>x.classList.remove('on'));b.classList.add('on');qa('.pj[data-c]').forEach(p=>{const ok=b.dataset.c=='all'||p.dataset.c==b.dataset.c;p.hidden=!ok;if(ok&&G&&!rm)G.from(p,{opacity:0,y:24,duration:.6})});const pe=q('#pe');if(pe)pe.hidden=qa('.pj[data-c]:not([hidden])').length>0;if(ST)ST.refresh()};
 const gf=q('#gf');if(gf){gf.onclick=e=>{const b=e.target.closest('button');if(!b)return;qa('button',gf).forEach(x=>x.classList.remove('on'));b.classList.add('on');qa('.gz').forEach(g=>{g.hidden=!(b.dataset.c=='all'||g.dataset.k==b.dataset.c)})};
  qa('.gz').forEach(g=>g.onclick=()=>openLb({img:q('img',g).src,video:g.dataset.v,cap:q('figcaption',g).textContent}))}
 const f=q('#cf');if(f){const need=(id,t,re)=>{const el=q('#'+id),er=el.parentElement.querySelector('.er'),bad=!el.value.trim()||(re&&!re.test(el.value));er.textContent=bad?t:'';return bad};
  if(CFG.turnstileKey&&!q('#ts').children.length){const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.onload=()=>window.turnstile.render('#ts',{sitekey:CFG.turnstileKey,callback:t=>f.dataset.t=t});document.head.append(sc)}
  f.onsubmit=async e=>{e.preventDefault();const b=[need('n','Please enter your name.'),need('e','Please enter a valid email.',/^\S+@\S+\.\S+$/),need('m','Please tell us about your project.')].some(Boolean);const k=q('#k');q('#ke').textContent=k.checked?'':'Consent is required.';if(b||!k.checked)return;
   const d={name:q('#n').value.trim(),email:q('#e').value.trim(),category:q('#c').value,message:q('#m').value.trim(),website:q('#hp').value,token:f.dataset.t||''},o=q('#fo'),txt=`Hello AD Enterprise, I would like to make an enquiry.\n\nName: ${d.name}\nEmail: ${d.email}\nCategory: ${d.category}\n\n${d.message}`;
   if(CFG.fnUrl){try{const r=await fetch(CFG.fnUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}),j=await r.json();o.className='ok';o.textContent=j.ok?'Thank you. Your message has been sent and we will reply soon.':(j.error||'Something went wrong.');if(j.ok)f.reset()}catch(x){o.className='ok';o.textContent='Could not send. Please email or WhatsApp us instead.'}return}
   const wa='https://wa.me/2348134630976?text='+encodeURIComponent(txt);window.open(wa,'_blank','noopener');o.className='ok';o.innerHTML='Thank you, '+d.name.replace(/</g,'&lt;')+'. WhatsApp should open with your message ready to send. If it did not, <a href="'+wa+'" target="_blank" rel="noopener"><b>tap here to open WhatsApp</b></a>.'}}
 if(ST)ST.refresh()}
window.AD={initHeader,initPage};
if(!window.__PREVIEW__)addEventListener('DOMContentLoaded',()=>{initHeader();initPage()});
})();
