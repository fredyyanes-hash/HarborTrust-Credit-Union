(function(){
var f=document.getElementById('apf');if(!f)return;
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
f.addEventListener('submit',function(e){e.preventDefault();var first=null;
 if(DEMO){f.querySelectorAll('.field').forEach(function(w){setErr(w,false)});var dm=document.getElementById('ap-done');dm.classList.add('open');var db=dm.querySelector('.btn');if(db)db.focus();return}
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
 if(first){first.focus();return}
 var m=document.getElementById('ap-done');m.classList.add('open');var b=m.querySelector('.btn');if(b)b.focus()});
})();
