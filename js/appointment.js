(function(){
var f=document.getElementById('ap');if(!f)return;
var $=function(i){return document.getElementById(i)};
var errs=function(el,on){var w=el.closest('.field');if(w)w.classList.toggle('err',on)};
function meet(){var m=f.querySelector('input[name=ap-m]:checked').value;$('ap-branch').hidden=m!=='In Person';return m}
function pad(n){return (n<10?'0':'')+n}
function parseD(v){var m=/^(\d{2}) \/ (\d{2}) \/ (\d{4})$/.exec(v);if(!m)return null;var d=new Date(+m[3],+m[1]-1,+m[2]);if(d.getMonth()!==+m[1]-1||d.getDate()!==+m[2])return null;return d}
function dateOk(v){var d=parseD(v);if(!d)return false;var t=new Date();t.setHours(0,0,0,0);var diff=Math.round((d-t)/864e5);return diff>=1&&diff<=14&&d.getDay()!==0&&d.getDay()!==6}
$('ap-d').addEventListener('input',function(){var x=this.value.replace(/\D/g,'').slice(0,8),o=x;if(x.length>4)o=x.slice(0,2)+' / '+x.slice(2,4)+' / '+x.slice(4);else if(x.length>2)o=x.slice(0,2)+' / '+x.slice(2);this.value=o});
$('ap-zip').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').slice(0,5);var sel=$('ap-loc'),z=this.value;if(z.length===5){for(var i=0;i<sel.options.length;i++){var o=sel.options[i];if(o.value&&o.value.split('|')[0]===z){sel.selectedIndex=i;break}}}});
$('ap-ph').addEventListener('input',function(){var x=this.value.replace(/\D/g,'').slice(0,10);this.value=x.length>6?'('+x.slice(0,3)+') '+x.slice(3,6)+'-'+x.slice(6):x.length>3?'('+x.slice(0,3)+') '+x.slice(3):x});
function summary(){
 var tops=[].map.call(f.querySelectorAll('input[name=ap-topic]:checked'),function(c){return c.value}).join(', ');
 var m=meet(),loc=$('ap-loc');var ln=loc.value?loc.options[loc.selectedIndex].text:'';
 $('s-top').textContent=tops||'—';$('s-met').textContent=m==='Phone'?'Phone':'In Person';
 $('s-brr').hidden=m==='Phone';$('s-br').textContent=ln||'—';
 $('s-dt').textContent=($('ap-d').value||'—').replace(/ /g,'');$('s-tm').textContent=$('ap-t').value?$('ap-t').value+' ET':'—';
 $('s-ct').textContent=f.querySelector('input[name=ap-c]:checked').value;
 $('s-nm').textContent=($('ap-fn').value+' '+$('ap-ln').value).trim()||'—';
 $('s-em').textContent=$('ap-em').value||'—';$('s-ph').textContent=$('ap-ph').value||'—';
}
f.addEventListener('input',summary);f.addEventListener('change',summary);summary();
$('ap-edit').addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:$('ap-topics').getBoundingClientRect().top+scrollY-120,behavior:'smooth'})});
$('ap-back').addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:$('ap-form').offsetTop,behavior:'smooth'})});
f.addEventListener('submit',function(e){
 e.preventDefault();var bad=null,m=meet();
 function chk(ok,el){errs(el,!ok);if(!ok&&!bad)bad=el}
 chk(!!f.querySelector('input[name=ap-topic]:checked'),f.querySelector('#ap-topics input'));
 if(m==='In Person'){var z=$('ap-zip').value;chk(/^\d{5}$/.test(z),$('ap-zip'));chk(!!$('ap-loc').value,$('ap-loc'))}
 chk(dateOk($('ap-d').value),$('ap-d'));chk(!!$('ap-t').value,$('ap-t'));
 chk(!!$('ap-fn').value.trim(),$('ap-fn'));chk(!!$('ap-ln').value.trim(),$('ap-ln'));
 var em=$('ap-em').value.trim();chk(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em),$('ap-em'));
 chk(!!$('ap-ec').value&&$('ap-ec').value.trim()===em,$('ap-ec'));
 chk($('ap-ph').value.replace(/\D/g,'').length===10,$('ap-ph'));
 if(bad){bad.focus();return}
 summary();
 $('p-cn').textContent='HT'+Math.floor(1e6+Math.random()*9e6)+'X';
 $('p-dt').textContent=$('s-dt').textContent;$('p-tm').textContent=$('s-tm').textContent;
 $('p-me').textContent=$('s-met').textContent;
 $('p-lo').textContent=m==='Phone'?'Phone Appointment':$('s-br').textContent;
 (function(){var d=parseD($('ap-d').value),t=/^(\d+):(\d+) (AM|PM)$/.exec($('ap-t').value),a=$('p-ics');if(!d||!t||!a)return;
  var h=+t[1]%12+(t[3]==='PM'?12:0),p=function(n){return (n<10?'0':'')+n},st=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'T'+p(h)+t[2]+'00',en=d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'T'+p(h+1)+t[2]+'00';
  var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//HarborTrust//Prototype//EN','BEGIN:VEVENT','UID:'+$('p-cn').textContent+'@harbortrust.example','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;TZID=America/New_York:'+st,'DTEND;TZID=America/New_York:'+en,'SUMMARY:HarborTrust appointment ('+$('s-met').textContent+')','LOCATION:'+$('p-lo').textContent.replace(/[,;]/g,' '),'DESCRIPTION:Confirmation number '+$('p-cn').textContent+'. Prototype appointment for a fictional credit union.','END:VEVENT','END:VCALENDAR'].join('\r\n');
  a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)})();
 $('ap-done').classList.add('open');
});
f.addEventListener('input',function(e){var w=e.target.closest&&e.target.closest('.field');if(w)w.classList.remove('err')});
})();
