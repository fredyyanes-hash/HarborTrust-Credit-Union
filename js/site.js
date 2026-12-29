(function(){
var nav=document.querySelector('.nav'),b=document.querySelector('.burger');
document.querySelectorAll('[data-open]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();var m=document.getElementById(el.dataset.open);if(m)m.classList.add('open')})});
document.querySelectorAll('.modal').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m||e.target.classList.contains('x'))m.classList.remove('open')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open')})});
document.querySelectorAll('.car').forEach(function(c){
var tr=c.querySelector('.track'),sl=c.querySelectorAll('.slide'),dots=c.querySelectorAll('.dots button'),pv=c.querySelector('.prev'),nx=c.querySelector('.next'),i=0;
function per(){return window.innerWidth<1100?1:2}
function max(){return Math.max(0,sl.length-per())}
function go(n){i=Math.min(Math.max(n,0),max());var w=sl[0].getBoundingClientRect().width+24;tr.style.transform='translateX('+(-i*w)+'px)';if(pv)pv.disabled=i===0;if(nx)nx.disabled=i===max();dots.forEach(function(d,k){d.classList.toggle('on',k===i)})}
if(pv)pv.onclick=function(){go(i-1)};if(nx)nx.onclick=function(){go(i+1)};
dots.forEach(function(d,k){d.onclick=function(){go(k)}});window.addEventListener('resize',function(){go(i)});go(0)});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.setAttribute('novalidate','');f.addEventListener('submit',function(e){e.preventDefault();var ok=true;f.querySelectorAll('[required]').forEach(function(inp){var fl=inp.closest('.field');var bad=!inp.value.trim();if(fl)fl.classList.toggle('err',bad);if(bad)ok=false});if(ok){var t=f.dataset.next;if(t){location.href=t}else{var m=document.getElementById(f.dataset.done);if(m)m.classList.add('open')}}})});
})();

/* calculators + comparison chips */
(function(){
  var fmt=function(n){return '$'+Math.round(n).toLocaleString('en-US');};
  var pay=function(P,apr,n){var r=apr/1200;return r===0?P/n:P*r/(1-Math.pow(1+r,-n));};
  var calcs={
    loan:function(v){var m=pay(v.amt,v.apr,v.yrs*12);return [fmt(m)+' / month','Based on an estimated loan amount of '+fmt(v.amt)+', an interest rate of '+v.apr+'%, and a term of '+v.yrs+' years.'];},
    auto:function(v){var P=v.price-v.down,m=pay(P,v.apr,v.mo);return [fmt(m)+' / month','Based on a vehicle price of '+fmt(v.price)+', a down payment of '+fmt(v.down)+', and a term of '+v.mo+' months.'];},
    mort:function(v){var P=v.price-v.down,m=pay(P,v.apr,v.yrs*12)+(v.tax+v.ins)/12;return [fmt(m)+' / month','Includes estimated principal, interest, property tax and homeowners insurance on a home price of '+fmt(v.price)+'.'];},
    sav:function(v){var r=v.rate/1200,n=v.yrs*12,fv=v.init*Math.pow(1+r,n)+(r===0?v.mc*n:v.mc*(Math.pow(1+r,n)-1)/r),dep=v.init+v.mc*n;return [fmt(fv),'Starting with '+fmt(v.init)+' and contributing '+fmt(v.mc)+' each month, your savings could grow over '+v.yrs+' years. That is about '+fmt(fv-dep)+' in estimated interest.'];}
  };
  document.querySelectorAll('[data-calc]').forEach(function(box){
    var btn=box.querySelector('button'),res=box.querySelector('.result');
    btn.addEventListener('click',function(){
      var v={},bad=false;
      box.querySelectorAll('input[data-k]').forEach(function(i){
        var n=parseFloat(String(i.value).replace(/[$,%\s,]/g,''));
        var f=i.closest('.field');
        if(isNaN(n)||n<0){bad=true;f.classList.add('err');}else{f.classList.remove('err');v[i.dataset.k]=n;}
      });
      if(bad){res.classList.remove('show');return;}
      var out=calcs[box.dataset.calc](v);
      res.querySelector('b').textContent=out[0];res.querySelector('.out').textContent=out[1];res.classList.add('show');
    });
  });
  var chips=document.querySelector('[data-chips]');
  if(chips){chips.addEventListener('click',function(e){var c=e.target.closest('.chip');if(!c)return;
    var on=chips.querySelectorAll('.chip.on');
    if(c.classList.contains('on')){c.classList.remove('on');return;}
    if(on.length>=2)on[0].classList.remove('on');c.classList.add('on');});}
})();
[].forEach.call(document.querySelectorAll('[data-lcar],[data-hcar]'),function(car){
  var track=car.querySelector('.track'),slides=[].slice.call(track.children),
      prev=car.querySelector('[data-dir="-1"]'),next=car.querySelector('[data-dir="1"]'),dotsBox=car.querySelector('.dots'),
      page=0,per=3,pages=2;
  function calc(){var w=window.innerWidth;per=car.hasAttribute('data-hcar')?(w>1100?2:1):(w>1100?3:(w>700?2:1));pages=Math.ceil(slides.length/per);if(page>=pages)page=pages-1;
    dotsBox.innerHTML='';for(var i=0;i<pages;i++){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Page '+(i+1)+' of '+pages);(function(n){b.addEventListener('click',function(){go(n);});})(i);dotsBox.appendChild(b);}
    render();}
  function render(){
    var gap=24,sw=slides[0].getBoundingClientRect().width;
    track.style.transform='translateX(-'+(page*per*(sw+gap))+'px)';
    [].forEach.call(dotsBox.children,function(d,i){d.classList.toggle('on',i===page);if(i===page)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});
    prev.disabled=page===0;next.disabled=page===pages-1;
    slides.forEach(function(s,i){var vis=i>=page*per&&i<(page+1)*per;s.setAttribute('aria-hidden',vis?'false':'true');
      [].forEach.call(s.querySelectorAll('a'),function(a){if(vis)a.removeAttribute('tabindex');else a.setAttribute('tabindex','-1');});});}
  function go(n){page=Math.max(0,Math.min(pages-1,n));render();}
  prev.addEventListener('click',function(){go(page-1);});next.addEventListener('click',function(){go(page+1);});
  car.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(page+1);}else if(e.key==='ArrowLeft'){go(page-1);}});
  var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(calc,120);});
  calc();
});

(function(){
  /* nav dropdowns */
  var links=document.querySelector('.navlinks');if(!links)return;
  var items=[].slice.call(links.querySelectorAll('.ni'));
  function closeAll(except){items.forEach(function(i){if(i!==except){i.classList.remove('open');i.querySelector('.tab').setAttribute('aria-expanded','false');}});}
  items.forEach(function(i){var t=i.querySelector('.tab');
    t.addEventListener('click',function(e){e.stopPropagation();links.classList.remove('noh');var o=!i.classList.contains('open');closeAll(i);i.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');});
    i.addEventListener('mouseenter',function(){links.classList.remove('noh');closeAll(i);});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();if(!i.classList.contains('open'))t.click();var a=i.querySelector('.dd a');if(a)a.focus();}});
    i.addEventListener('focusin',function(){closeAll(i);});
  });
  document.addEventListener('click',function(e){if(!links.contains(e.target))closeAll();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=links.querySelector('.ni.open'),inside=links.contains(document.activeElement);closeAll();links.classList.add('noh');if(inside){var ao=document.activeElement.closest('.ni');if(ao)ao.querySelector('.tab').focus();}}});
})();

/* "Are you a member?" gate for application links, and carrying the chosen application through log in / membership */
(function(){
var KEY='htNext',OK=/^apply-[a-z-]+\.html$/;
function get(){try{var v=sessionStorage.getItem(KEY);return v&&OK.test(v)?v:''}catch(e){return ''}}
function set(v){try{v?sessionStorage.setItem(KEY,v):sessionStorage.removeItem(KEY)}catch(e){}}
var mp=document.getElementById('member-prompt');
document.querySelectorAll('a[data-member]').forEach(function(a){a.addEventListener('click',function(e){
  var t=(a.getAttribute('href')||'').split('#')[0];if(!OK.test(t)||!mp)return;
  e.preventDefault();set(t);mp.classList.add('open');var y=document.getElementById('mp-yes');if(y)y.focus()})});
if(mp)mp.addEventListener('click',function(e){if(e.target===mp||e.target.closest('.x'))set('')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mp&&mp.classList.contains('open'))set('')});
var next=get(),path=location.pathname.split('/').pop();
if(path==='login.html'&&next)document.querySelectorAll('form[data-demo]').forEach(function(f){f.dataset.next=next});
if(path==='membership-details.html'&&next){var d=document.querySelector('#mf-done .btn');if(d){d.setAttribute('href',next);d.textContent='Continue to Your Application'}}
if(OK.test(path))set('');
})();

/* UX layer: login drawer, leaving-site notice, header + progress, scroll reveal */
(function(){
var root=document.documentElement,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var path=location.pathname.split('/').pop()||'index.html';
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
var FOCUS='a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

/* 1. login drawer (not on the full login page) */
var dr=$('#login-drawer'),lastFocus=null;
function drOpen(trigger){if(!dr)return;lastFocus=trigger||document.activeElement;
  var nx=null;try{nx=sessionStorage.getItem('htNext')}catch(e){}
  var f=$('form',dr);if(f){if(nx&&/^apply-[a-z-]+\.html$/.test(nx))f.dataset.next=nx;else delete f.dataset.next}
  dr.classList.add('open');dr.setAttribute('aria-hidden','false');document.body.classList.add('lock');
  var n=document.querySelector('.nav');if(n)n.classList.remove('open');
  setTimeout(function(){var i=$('#ld-u');if(i)i.focus()},reduce?0:60)}
function drClose(){if(!dr||!dr.classList.contains('open'))return;dr.classList.remove('open');dr.setAttribute('aria-hidden','true');document.body.classList.remove('lock');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
if(dr&&path!=='login.html'){
  $$('.nav a[href="login.html"]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();drOpen(a)})});
  dr.addEventListener('click',function(e){if(e.target===dr||e.target.closest('.dr-x'))drClose()});
  dr.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=$$(FOCUS,dr).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
}
/* 2. leaving-site notice */
var lm=$('#leave-modal');
function isExt(a){var h=a.getAttribute('href')||'';if(a.hasAttribute('data-ext'))return true;if(!/^https?:\/\//i.test(h))return false;try{return new URL(h).hostname!==location.hostname}catch(e){return false}}
if(lm)document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!isExt(a)||a.closest('#leave-modal'))return;if(e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();var u;try{u=new URL(a.href)}catch(x){return}
  $('#lv-go').href=u.href;$('#lv-u').textContent=u.hostname.replace(/^www\./,'');lm.classList.add('open');$('#lv-go').focus()});
if(lm){$('#lv-back').addEventListener('click',function(){lm.classList.remove('open')});$('#lv-go').addEventListener('click',function(){lm.classList.remove('open')})}
document.addEventListener('keydown',function(e){if(e.key==='Escape')drClose()});

/* 7. header: utility bar scrolls away, main nav stays; progress line */
var util=$('.utility'),nav=$('.nav'),bar=$('.rd-prog i'),barWrap=$('.rd-prog'),tick=false;
function measure(){var h=util&&util.offsetParent!==null?util.offsetHeight:0;root.style.setProperty('--util-h',h+'px')}
function onScroll(){tick=false;var y=window.pageYOffset,h=document.documentElement.scrollHeight-window.innerHeight;
  if(nav)nav.classList.toggle('stuck',y>(parseInt(getComputedStyle(root).getPropertyValue('--util-h'))||0)+2);
  if(bar){var p=h>0?Math.min(1,Math.max(0,y/h)):0;bar.style.transform='scaleX('+p+')';barWrap.classList.toggle('on',y>8&&h>window.innerHeight*0.6)}}
measure();onScroll();
window.addEventListener('resize',function(){measure();onScroll()});
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});

/* 6. scroll reveal (once; off for reduced motion) */
if(!reduce&&'IntersectionObserver' in window){
  var main=$('main'),items=[];
  if(main){$$(':scope > *',main).forEach(function(el,i){
    if(i===0||el.classList.contains('modal')||!el.children.length)return;
    if(/(^|-)main$|^ctp$/.test(el.className.split(' ')[0])&&el.className.split(' ')[0]!=='lc-main'){$$(':scope > *',el).forEach(function(c){if(c.children.length&&!c.classList.contains('modal'))items.push(c)})}
    else if(!/^lc-/.test(el.className))items.push(el)})}
  if(items.length){root.classList.add('rv-on');
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:0.06,rootMargin:'0px 0px -6% 0px'});
    items.forEach(function(el){el.classList.add('rv');var r=el.getBoundingClientRect();if(r.top<window.innerHeight*0.94)el.classList.add('in','now');else io.observe(el)})}
}
})();

/* Parallax: hero photos, page-top banner photos and CTA band images move slightly slower than the page.
   Transform only (no layout work), one update per frame, only for what is on screen, off for reduced motion and small screens. */
(function(){
if(!window.matchMedia||matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
var root=document.documentElement,items=[],vis=new Set(),tick=false;
var rt=document.querySelector('.rt-hero');
if(rt&&rt.style.backgroundImage&&rt.style.backgroundImage!=='none'){var l=document.createElement('div');l.className='px-layer';l.setAttribute('aria-hidden','true');l.style.backgroundImage=rt.style.backgroundImage;rt.insertBefore(l,rt.firstChild);rt.style.backgroundImage='none'}
function add(sel,frameSel,min,kind){[].forEach.call(document.querySelectorAll(sel),function(el){var fr=frameSel?el.closest(frameSel):el.parentElement;if(fr)items.push({el:el,fr:fr,min:min,kind:kind})})}
add('.hero>.bg',null,701,'bg');add('.rt-hero>.px-layer',null,701,'bg');add('.ca-hero .ph',null,1101,'bg');add('.lc-hero .ph',null,1101,'bg');add('.band .pic img','.pic',701,'img');
/* every other photo: a frame clips the image, the image is scaled up a little and slides inside it */
var WRAP='.ab-split>img,.cm-feat>img,.fe-feat>img,.community>img,.sc-split>img,.bm-himg,.bl-pic img,.row>img,.apr>img,.sc-card>img,.lp-card>img,.slide>img';
var FRAMED='.card .im img,.pbcard .im img,.lc .im img,.article .im img,.cm-card .im img,.cm-imp .im img,.fe-im>img';
[].forEach.call(document.querySelectorAll(WRAP),function(img){
 if(img.closest('.px-w,.ab-lead'))return;
 var w=document.createElement('span'),cs=getComputedStyle(img);w.className='px-w';w.style.borderRadius=cs.borderRadius;w.style.margin=cs.margin;img.style.margin='0';
 if(cs.boxShadow&&cs.boxShadow!=='none'){w.style.boxShadow=cs.boxShadow;img.style.boxShadow='none'}
 img.parentNode.insertBefore(w,img);w.appendChild(img);items.push({el:img,fr:w,min:701,kind:'zoom'})});
[].forEach.call(document.querySelectorAll(FRAMED),function(img){items.push({el:img,fr:img.parentElement,min:701,kind:'zoom'})});
if(!items.length)return;
root.classList.add('px-on');
var io=new IntersectionObserver(function(es){es.forEach(function(en){var it=en.target._px;if(!it)return;if(en.isIntersecting)vis.add(it);else vis.delete(it)});upd()},{rootMargin:'80px 0px'});
items.forEach(function(it){it.fr._px=it;io.observe(it.fr)});
function E(it){var v=parseFloat(getComputedStyle(root).getPropertyValue(it.kind==='img'?'--pxe-i':'--pxe'));return isNaN(v)?0:v}
function upd(){tick=false;var vh=window.innerHeight,w=window.innerWidth;
 vis.forEach(function(it){var el=it.el;if(w<it.min){if(el.style.transform)el.style.transform='';if(el.style.translate)el.style.translate='';return}
  var r=it.fr.getBoundingClientRect(),p=(r.top+r.height/2-vh/2)/(vh/2+r.height/2);p=Math.max(-1,Math.min(1,p));
  if(it.kind==='zoom'){var a=Math.min(26,r.height*0.05-0.5);el.style.translate='0 '+(-p*a).toFixed(1)+'px';return}
  el.style.transform='translate3d(0,'+(-p*E(it)).toFixed(1)+'px,0)'})}
function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);
})();

/* leadership cards: tap to flip on touch devices */
(function(){
var cards=[].slice.call(document.querySelectorAll('.ab-lead'));if(!cards.length)return;
var touch=window.matchMedia&&matchMedia('(hover:none)').matches;
cards.forEach(function(c){
 if(touch)c.addEventListener('click',function(){var on=!c.classList.contains('flip');cards.forEach(function(x){x.classList.remove('flip')});c.classList.toggle('flip',on)});
 c.addEventListener('keydown',function(e){if(e.key==='Escape'){c.blur();c.classList.remove('flip')}if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();c.classList.toggle('flip')}});
});
})();

/* mobile menu: slide-in panel with accordion sections */
(function(){
var nav=document.querySelector('.nav'),b=document.querySelector('.burger'),p=document.getElementById('mnav');if(!nav||!b||!p)return;
var cl=p.querySelector('.mclose'),sc=nav.querySelector('.mscrim'),mq=window.matchMedia('(max-width:1100px)');
function set(o){nav.classList.toggle('open',o);document.body.classList.toggle('menu-lock',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');
 if(o){setTimeout(function(){cl.focus()},60)}else if(p.contains(document.activeElement)){b.focus()}}
b.addEventListener('click',function(){set(!nav.classList.contains('open'))});
cl.addEventListener('click',function(){set(false)});
if(sc)sc.addEventListener('click',function(){set(false)});
p.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&mq.matches)set(false)});
document.addEventListener('keydown',function(e){
 if(!nav.classList.contains('open'))return;
 if(e.key==='Escape'){set(false);return}
 if(e.key==='Tab'){var f=[].slice.call(p.querySelectorAll('a[href],button')).filter(function(x){return x.offsetParent!==null&&getComputedStyle(x).visibility!=='hidden'});if(!f.length)return;var first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
});
function sync(){if(!mq.matches&&nav.classList.contains('open'))set(false)}
if(mq.addEventListener)mq.addEventListener('change',sync);else mq.addListener(sync);
})();

/* page transitions (fade out on internal links, fade in on arrival) */
(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;
window.addEventListener('pageshow',function(e){if(e.persisted)root.classList.remove('pt-out')});
if(rm)return;
document.addEventListener('click',function(e){
 if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download')||a.hasAttribute('data-ext')||a.hasAttribute('data-open'))return;
 var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(mailto|tel|javascript):/i.test(h))return;
 var u;try{u=new URL(a.href,location.href)}catch(x){return}
 if(u.origin!==location.origin||u.pathname===location.pathname&&u.hash)return;
 e.preventDefault();root.classList.add('pt-out');setTimeout(function(){location.href=u.href},190);setTimeout(function(){root.classList.remove('pt-out')},2500);
});
})();

/* image skeletons: a soft shimmer until each photo has loaded, then a gentle fade in */
(function(){
[].forEach.call(document.querySelectorAll('main img'),function(img){
 if(img.complete&&img.naturalWidth)return;
 img.classList.add('sk');
 function done(ok){img.classList.remove('sk');if(ok)img.classList.add('sk-in')}
 img.addEventListener('load',function(){done(true)},{once:true});img.addEventListener('error',function(){done(false)},{once:true});
});
})();

/* carousels: drag with a mouse or swipe with a finger */
(function(){
[].forEach.call(document.querySelectorAll('[data-lcar],[data-hcar]'),function(car){
 var vp=car.querySelector('.vp'),track=car.querySelector('.track'),prev=car.querySelector('[data-dir="-1"]'),next=car.querySelector('[data-dir="1"]');if(!vp||!track)return;
 var sx=0,sy=0,dx=0,base='',on=false,moved=false,id=null,t0=0;
 function tx(){var m=new DOMMatrixReadOnly(getComputedStyle(track).transform);return m.m41}
 vp.addEventListener('pointerdown',function(e){if(e.button!==0&&e.pointerType==='mouse')return;on=true;moved=false;id=e.pointerId;sx=e.clientX;sy=e.clientY;dx=0;t0=Date.now();base=track.style.transform;car._b=tx()});
 vp.addEventListener('pointermove',function(e){if(!on||e.pointerId!==id)return;var mx=e.clientX-sx,my=e.clientY-sy;
  if(!moved){if(Math.abs(mx)<6||Math.abs(mx)<Math.abs(my)){if(Math.abs(my)>10&&e.pointerType!=='mouse')on=false;return}moved=true;car.classList.add('drag');try{vp.setPointerCapture(id)}catch(x){}}
  dx=mx;var atS=prev&&prev.disabled&&dx>0,atE=next&&next.disabled&&dx<0;track.style.transform='translateX('+(car._b+dx*((atS||atE)?.3:1))+'px)'});
 function end(e){if(!on)return;on=false;car.classList.remove('drag');if(!moved)return;
  var w=vp.getBoundingClientRect().width,fast=Math.abs(dx)/Math.max(1,Date.now()-t0)>.5;track.style.transform=base;
  if(Math.abs(dx)>Math.min(w*.15,120)||fast&&Math.abs(dx)>30){var b=dx<0?next:prev;if(b&&!b.disabled)b.click()}
  var kill=function(c){c.preventDefault();c.stopPropagation()};vp.addEventListener('click',kill,{capture:true,once:true});setTimeout(function(){vp.removeEventListener('click',kill,{capture:true})},120)}
 vp.addEventListener('pointerup',end);vp.addEventListener('pointercancel',end);
 vp.addEventListener('dragstart',function(e){e.preventDefault()});
});
})();

/* calculators: results update as you type (only when every field is a valid number) */
(function(){
var forms=document.querySelectorAll('.ca-form');if(!forms.length)return;
[].forEach.call(forms,function(f){var t;
 f.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){
  var ok=true;[].forEach.call(f.querySelectorAll('input'),function(i){var v=parseFloat(String(i.value).replace(/[^0-9.\-]/g,''));if(!isFinite(v)||v<0)ok=false});
  if(ok&&f.requestSubmit)f.requestSubmit()},350)})});
})();

/* back to top + sticky apply bar */
(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,main=document.getElementById('main');if(!main)return;
var up=document.createElement('button');up.type='button';up.className='totop';up.setAttribute('aria-label','Back to top');
up.innerHTML='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false"><path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
document.body.appendChild(up);
up.addEventListener('click',function(){window.scrollTo({top:0,behavior:rm?'auto':'smooth'});var s=document.querySelector('.skip');if(s)setTimeout(function(){main.focus({preventScroll:true})},rm?0:400)});
var links=[].slice.call(main.querySelectorAll('a[data-member]')),bar=null,hero=main.firstElementChild;
if(links.length>=2&&!/^apply-/.test(location.pathname.split('/').pop())){
 bar=document.createElement('aside');bar.className='applybar';bar.setAttribute('aria-label','Apply');
 var nm=document.title.split('|')[0].trim();
 bar.innerHTML='<div class="in"><strong></strong><button type="button" class="btn btn-primary">Apply Now</button></div>';bar.querySelector('strong').textContent=nm;
 document.body.appendChild(bar);document.body.classList.add('has-applybar');
 bar.querySelector('button').addEventListener('click',function(){var t=links[0];t.scrollIntoView({behavior:rm?'auto':'smooth',block:'center'});setTimeout(function(){t.focus({preventScroll:true})},rm?0:500)});
}
var tick=false;
function upd(){tick=false;var y=window.scrollY,vh=window.innerHeight;up.classList.toggle('show',y>vh*1.2);
 if(bar){var hb=hero?hero.getBoundingClientRect().bottom:0,ft=document.querySelector('.footer'),fy=ft?ft.getBoundingClientRect().top:1e9;bar.classList.toggle('show',hb<0&&fy>vh)}}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});window.addEventListener('resize',upd);upd();
})();

/* flip cards: replay the lift when the card flips back */
(function(){try{document.querySelectorAll('.ab-lead').forEach(function(c){
 function drop(){if(c.classList.contains('drop'))return;c.classList.add('drop');setTimeout(function(){c.classList.remove('drop')},1050)}
 c.addEventListener('mouseleave',drop);
 c.addEventListener('focusout',function(e){if(!c.contains(e.relatedTarget))drop()});
})}catch(e){}})();

/* Home hero parallax: writes the scroll distance into --p; CSS slides each photo layer by its own factor. Off for reduced motion. */
(function(){
var h=document.querySelector('.hero.hm');if(!h||!h.querySelector('.px'))return;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var tick=false,on=false;
function upd(){tick=false;var r=h.getBoundingClientRect(),p=Math.max(0,Math.min(h.offsetHeight,-r.top));h.style.setProperty('--p',p.toFixed(1))}
function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
function start(){if(on)return;on=true;h.classList.add('px-on');window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req)}
function stop(){if(!on)return;on=false;h.classList.remove('px-on');window.removeEventListener('scroll',req);window.removeEventListener('resize',req)}
if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){start();upd()}else{stop();upd()}})},{rootMargin:'120px 0px'}).observe(h)}else{start()}
upd();
})();
