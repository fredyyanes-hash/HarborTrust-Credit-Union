(function(){
var f=document.getElementById('apf');if(!f)return;
var DK='ht-draft-'+location.pathname.split('/').pop();
function digits(v){return v.replace(/\D/g,'')}
function fmt(el,kind){var d=digits(el.value),o;
 if(kind==='dob'||kind==='date'){d=d.slice(0,8);o=d.slice(0,2);if(d.length>2)o+=' / '+d.slice(2,4);if(d.length>4)o+=' / '+d.slice(4)}
 else if(kind==='my'){d=d.slice(0,6);o=d.slice(0,2);if(d.length>2)o+=' / '+d.slice(2)}
 else if(kind==='ssn'){d=d.slice(0,9);o=d.slice(0,3);if(d.length>3)o+='-'+d.slice(3,5);if(d.length>5)o+='-'+d.slice(5)}
 else if(kind==='ein'){d=d.slice(0,9);o=d.slice(0,2);if(d.length>2)o+='-'+d.slice(2)}
 else if(kind==='zip'){o=d.slice(0,5)}
 else if(kind==='routing'){o=d.slice(0,9)}
 else if(kind==='acct'){o=d.slice(0,17)}
 else if(kind==='phone'){d=d.slice(0,10);o=d.length>6?'('+d.slice(0,3)+') '+d.slice(3,6)+'-'+d.slice(6):d.length>3?'('+d.slice(0,3)+') '+d.slice(3):d}
 else return;
 el.value=o}
function realDate(d){if(d.length!==8)return false;var m=+d.slice(0,2),dd=+d.slice(2,4),y=+d.slice(4),t=new Date(y,m-1,dd);return t.getFullYear()===y&&t.getMonth()===m-1&&t.getDate()===dd&&y>1900}
function valid(kind,v){var d=digits(v);
 switch(kind){case 'dob':return realDate(d)&&new Date(+d.slice(4),+d.slice(0,2)-1,+d.slice(2,4))<=new Date();
 case 'date':return realDate(d);
 case 'my':return d.length===6&&+d.slice(0,2)>=1&&+d.slice(0,2)<=12&&+d.slice(2)>1900;
 case 'ssn':case 'ein':case 'routing':return d.length===9;
 case 'zip':return d.length===5;case 'phone':return d.length===10;
 case 'acct':return d.length>=4&&d.length<=17;
 case 'email':return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());
 case 'money':return /^\$?\s?\d{1,3}(,?\d{3})*(\.\d{1,2})?$/.test(v.trim());
 case 'num':return /^\d+(\.\d+)?$/.test(v.trim());
 default:return v.trim().length>0}}
function setErr(w,on){w.classList.toggle('err',on)}
f.querySelectorAll('.field[data-v]').forEach(function(w){var i=w.querySelector('input');if(!i)return;var k=w.getAttribute('data-v');
 i.addEventListener('input',function(){fmt(i,k);setErr(w,false)})});
f.addEventListener('change',function(e){var w=e.target.closest('.field');if(w)setErr(w,false)});
var file=document.getElementById('f-id'),dz=document.getElementById('f-dz'),dzt=document.getElementById('f-dzt');
if(file){var def=dzt.textContent;
 function pick(){if(file.files&&file.files[0]){dzt.textContent=file.files[0].name;dz.classList.add('has')}else{dzt.textContent=def;dz.classList.remove('has')}}
 file.addEventListener('change',pick);
 ['dragenter','dragover'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.add('drag')})});
 ['dragleave','drop'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.remove('drag');if(n==='drop'&&e.dataTransfer&&e.dataTransfer.files.length){try{file.files=e.dataTransfer.files}catch(x){}pick()}})})}
/* DEMO MODE: set to false to enforce required fields and formats on Submit */
var DEMO=true;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){var sb=f.querySelector('button[type=submit]'),lab=sb?sb.textContent:'';
 function done(){var m=document.getElementById('ap-done');m.classList.add('open');var b=m.querySelector('.btn');if(b)b.focus();
  if(sb){sb.classList.remove('busy');sb.disabled=false;sb.textContent=lab}
  try{sessionStorage.removeItem(DK)}catch(x){}}
 if(sb){sb.classList.add('busy');sb.disabled=true;sb.textContent='Submitting…'}
 setTimeout(done,RM?0:900)}
f.addEventListener('submit',function(e){e.preventDefault();var first=null;
 if(DEMO){f.querySelectorAll('.field').forEach(function(w){setErr(w,false)});finish();return}
 var bt=(f.querySelector('input[name=fund]:checked')||{}).value==='Bank Transfer';
 f.querySelectorAll('.field').forEach(function(w){
  var need=w.hasAttribute('data-req'),bank=w.hasAttribute('data-bt');
  if(bank&&!bt)need=false;
  var bad=false,el=null;
  if(w.hasAttribute('data-ck')){el=w.querySelector('input');bad=need&&!el.checked}
  else if(w.hasAttribute('data-radio')){el=w.querySelector('input');bad=need&&!f.querySelector('input[name=fund]:checked')}
  else if(w.hasAttribute('data-file')){el=file;bad=need&&!(file.files&&file.files[0])}
  else if(w.querySelector('select')){el=w.querySelector('select');bad=need&&!el.value}
  else if(w.querySelector('input')){el=w.querySelector('input');var v=el.value,k=w.getAttribute('data-v')||'';
   if(v.trim()==='')bad=need;else bad=!valid(k,v)}
  if(el){setErr(w,bad);if(bad&&!first)first=el}});
 if(first){try{first.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})}catch(x){}first.focus({preventScroll:true});return}
 finish()});

/* ---- inline "valid" check marks ---- */
var SENS={ssn:1,dob:1,ein:1,routing:1,acct:1};
function mark(w){var i=w.querySelector('input[type=text],input[type=email]'),sel=w.querySelector('select');
 if(!i&&!sel){return}var el=i||sel,v=el.value,k=w.getAttribute('data-v')||'';
 var ok=v.trim()!==''&&(sel?true:valid(k,v));w.classList.toggle('ok',ok&&!w.classList.contains('err'))}
f.querySelectorAll('.field').forEach(function(w){
 w.addEventListener('blur',function(e){if(e.target.matches('input,select'))mark(w)},true);
 w.addEventListener('input',function(e){if(e.target.matches('input[type=text],input[type=email]')&&w.classList.contains('ok'))mark(w)});
 w.addEventListener('change',function(e){if(e.target.matches('select'))mark(w)})});

/* ---- step progress ---- */
var heads=[].slice.call(f.querySelectorAll('.sh h2'));
var card=f.querySelector('.mf-card'),fp=null,segs=[],lab=null,st=null;
if(card&&heads.length>1){
 fp=document.createElement('div');fp.className='fp';fp.setAttribute('role','status');fp.setAttribute('aria-live','polite');
 fp.innerHTML='<div class="fp-top"><span class="fp-l"></span><span class="fp-s" aria-hidden="true"></span></div><div class="fp-b">'+heads.map(function(){return '<i></i>'}).join('')+'</div>';
 card.insertBefore(fp,card.firstChild);segs=[].slice.call(fp.querySelectorAll('.fp-b i'));lab=fp.querySelector('.fp-l');st=fp.querySelector('.fp-s');
 var last=-1,tk=false;
 function upd(){tk=false;var line=(document.querySelector('.nav')?document.querySelector('.nav').offsetHeight:0)+90,cur=0;
  heads.forEach(function(h,i){if(h.getBoundingClientRect().top<=line)cur=i});
  var end=card.getBoundingClientRect().bottom<window.innerHeight*0.7;if(end)cur=heads.length-1;
  if(cur===last)return;last=cur;lab.textContent='Step '+(cur+1)+' of '+heads.length+' · '+heads[cur].textContent.trim();
  segs.forEach(function(s,i){s.className=i<cur?'done':i===cur?'cur':''})}
 window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});window.addEventListener('resize',upd);upd()}

/* ---- draft autosave (this tab only; sensitive fields are never saved) ---- */
function key(el){return el.id||el.name}
function saveable(el){var w=el.closest('.field');var k=w?w.getAttribute('data-v')||'':'';return !SENS[k]&&el.type!=='file'&&el.type!=='password'}
var tmr=null;
function saved(){if(st){st.textContent='Draft saved in this tab · SSN, birth date and account numbers are never saved';}}
function save(){var o={};f.querySelectorAll('input,select').forEach(function(el){if(!saveable(el)||!key(el))return;
  if(el.type==='checkbox'||el.type==='radio'){if(el.checked)o[(el.type==='radio'?el.name:el.id)+(el.type==='radio'?'':'')]=el.type==='radio'?el.value:true}
  else if(el.value)o[key(el)]=el.value});
 try{if(Object.keys(o).length){sessionStorage.setItem(DK,JSON.stringify(o));saved()}else sessionStorage.removeItem(DK)}catch(x){}}
function later(){clearTimeout(tmr);tmr=setTimeout(save,400)}
f.addEventListener('input',later);f.addEventListener('change',later);
try{var raw=sessionStorage.getItem(DK);if(raw){var o=JSON.parse(raw);
 f.querySelectorAll('input,select').forEach(function(el){if(!saveable(el))return;
  if(el.type==='radio'){if(o[el.name]===el.value){el.checked=true;el.dispatchEvent(new Event('change',{bubbles:true}))}}
  else if(el.type==='checkbox'){if(o[el.id]){el.checked=true}}
  else if(key(el) in o){el.value=o[key(el)];var w=el.closest('.field');if(w)mark(w)}});saved()}}catch(x){}
})();
