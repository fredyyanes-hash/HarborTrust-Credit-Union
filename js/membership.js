(function(){
var DEMO=true; /* prototype: Submit continues without validating or sending anything */
function $(i){return document.getElementById(i)}
function fieldOf(el){return el.closest('.field')}
function bad(el,msg){var f=fieldOf(el);f.classList.add('err');var e=$(el.id+'-e');if(e&&msg)e.textContent=msg;el.setAttribute('aria-invalid','true');return false}
function good(el){var f=fieldOf(el);f.classList.remove('err');el.removeAttribute('aria-invalid');return true}
function empty(el){return !String(el.value).trim()}
function firstBad(form){var b=form.querySelector('.field.err input,.field.err select');if(b)b.focus()}
function wire(form){form.addEventListener('input',function(e){var t=e.target;if(t.id&&fieldOf(t)&&fieldOf(t).classList.contains('err'))good(t)});}
var f1=$('mf-1');
if(f1){wire(f1);
  f1.addEventListener('submit',function(e){e.preventDefault();if(DEMO){var m0=$('mf-verify');m0.classList.add('open');var b0=$('mf-send');if(b0)b0.focus();return}var ok=true;
    ['mf-fn','mf-ln','mf-un'].forEach(function(i){var el=$(i);if(empty(el)){bad(el);ok=false}else good(el)});
    var ph=$('mf-ph');if(ph.value.replace(/\D/g,'').length!==10){bad(ph);ok=false}else good(ph);
    var em=$('mf-em');if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())){bad(em);ok=false}else good(em);
    var pw=$('mf-pw');if(pw.value.length<8||pw.value.length>20){bad(pw);ok=false}else good(pw);
    var pc=$('mf-pc');if(empty(pc)){bad(pc,'Please re-enter your password.');ok=false}else if(pc.value!==pw.value){bad(pc,'Passwords do not match.');ok=false}else good(pc);
    if(!ok){firstBad(f1);return}
    var m=$('mf-verify');m.classList.add('open');var b=$('mf-send');if(b)b.focus();
  });
}
var f2=$('mf-2');
if(f2){wire(f2);
  var dob=$('mf-dob');dob.addEventListener('input',function(){var d=dob.value.replace(/\D/g,'').slice(0,8),o=d.slice(0,2);if(d.length>2)o+=' / '+d.slice(2,4);if(d.length>4)o+=' / '+d.slice(4,8);dob.value=o});
  var ssn=$('mf-ssn');ssn.addEventListener('input',function(){var d=ssn.value.replace(/\D/g,'').slice(0,9),o=d.slice(0,3);if(d.length>3)o+='-'+d.slice(3,5);if(d.length>5)o+='-'+d.slice(5,9);ssn.value=o});
  var file=$('mf-id'),dz=$('mf-dz'),dzt=$('mf-dzt'),def=dzt.textContent;
  function pick(){if(file.files&&file.files[0]){dzt.textContent=file.files[0].name;dz.classList.add('has');good(file)}else{dzt.textContent=def;dz.classList.remove('has')}}
  file.addEventListener('change',pick);
  ['dragenter','dragover'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.add('drag')})});
  ['dragleave','drop'].forEach(function(n){dz.addEventListener(n,function(e){e.preventDefault();dz.classList.remove('drag');if(n==='drop'&&e.dataTransfer&&e.dataTransfer.files.length){try{file.files=e.dataTransfer.files}catch(x){}pick()}})});
  var co=$('mf-co');co.addEventListener('change',function(){if(co.checked)good(co)});
  f2.addEventListener('submit',function(e){e.preventDefault();if(DEMO){$('mf-done').classList.add('open');return}var ok=true;
    ['mf-st','mf-ct','mf-jt','mf-pe'].forEach(function(i){var el=$(i);if(empty(el)){bad(el);ok=false}else good(el)});
    var d=dob.value.replace(/\D/g,''),v=false;
    if(d.length===8){var mm=+d.slice(0,2),dd=+d.slice(2,4),yy=+d.slice(4),dt=new Date(yy,mm-1,dd);v=dt.getFullYear()===yy&&dt.getMonth()===mm-1&&dt.getDate()===dd&&yy>1900&&dt<=new Date()}
    if(!v){bad(dob);ok=false}else{var n=new Date(),a=n.getFullYear()-yy-((n.getMonth()+1<mm||(n.getMonth()+1===mm&&n.getDate()<dd))?1:0);if(a<18){bad(dob,'You must be 18 or older to apply.');ok=false}else good(dob)}
    if(ssn.value.replace(/\D/g,'').length!==9){bad(ssn);ok=false}else good(ssn);
    var sl=$('mf-sl');if(!sl.value){bad(sl);ok=false}else good(sl);
    var zp=$('mf-zp');if(!/^\d{5}$/.test(zp.value)){bad(zp);ok=false}else good(zp);
    if(!co.checked){bad(co);ok=false}
    if(!(file.files&&file.files[0])){bad(file);ok=false}
    if(!ok){firstBad(f2);return}
    var m=$('mf-done');m.classList.add('open');
  });
}
})();
