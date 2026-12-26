(function(){
var LC=window.LC;if(!LC)return;
var locs={},ids=[];LC.locs.forEach(function(l){locs[l.id]=l;ids.push(l.id)});
var MI=0.0038; /* sample scale: map pixels (1312x480 space) to miles */
var DEF=[560,290],center=DEF,qIds=null,flt={atm:false,branch:false,open:false,dep:false},searched=false;
var map=document.getElementById('lc-map'),list=document.getElementById('lc-cards'),msg=document.getElementById('lc-msg'),you=document.getElementById('lc-you'),empty=document.getElementById('lc-empty');
var modal=document.getElementById('lc-modal'),box=modal.querySelector('.lc-box'),last=null,curId=null;
function pin(id){return map.querySelector('.lc-pin[data-id="'+id+'"]')}
function card(id){return list.querySelector('.lrc[data-id="'+id+'"]')}
function dist(id){var l=locs[id];return Math.hypot(l.x-center[0],l.y-center[1])*MI}
function isOpen(l,d){if(l.s==='a')return true;var day=d.getDay(),h=d.getHours()+d.getMinutes()/60;
  if(day>=1&&day<=5)return h>=9&&h<17;if(day===6&&l.s==='bs')return h>=9&&h<13;return false}
function say(t,err){msg.textContent=t;msg.className='lc-msg'+(err?' err':'')}
function render(announce){
  var now=new Date(),vis=ids.filter(function(id){var l=locs[id];
    if(qIds&&qIds.indexOf(id)<0)return false;
    if(flt.atm!==flt.branch&&((flt.atm&&l.t!=='atm')||(flt.branch&&l.t!=='branch')))return false;
    if(flt.open&&!isOpen(l,now))return false;if(flt.dep&&!l.dep)return false;return true});
  vis.sort(function(a,b){return dist(a)-dist(b)});
  ids.forEach(function(id){var on=vis.indexOf(id)>-1;card(id).hidden=!on;pin(id).hidden=!on;
    var c=card(id);c.querySelector('.dist').textContent=dist(id).toFixed(1)<0.1?'0.1 mi':dist(id).toFixed(1)+' mi';
    c.querySelector('.st').textContent=isOpen(locs[id],now)?' · Open now':' · Closed now';c.querySelector('.st').className='st '+(isOpen(locs[id],now)?'o':'c')});
  vis.forEach(function(id){list.insertBefore(card(id),empty)});
  empty.hidden=vis.length>0;
  if(announce)say(announce);else if(!searched)say('Showing '+(vis.length===6?'all 6':vis.length)+' location'+(vis.length===1?'':'s')+'.');
  return vis;
}
function hi(id,on,scroll){var p=pin(id),c=card(id);p.classList.toggle('hi',on);c.classList.toggle('hi',on);
  if(on&&scroll&&!c.hidden){var top=c.offsetTop-list.offsetTop;if(top<list.scrollTop||top+c.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTo({top:top-8,behavior:'smooth'})}}
ids.forEach(function(id){
  pin(id).addEventListener('mouseenter',function(){hi(id,true,true)});pin(id).addEventListener('mouseleave',function(){hi(id,false)});
  pin(id).addEventListener('focus',function(){hi(id,true,true)});pin(id).addEventListener('blur',function(){hi(id,false)});
  card(id).addEventListener('mouseenter',function(){hi(id,true)});card(id).addEventListener('mouseleave',function(){hi(id,false)});
  card(id).addEventListener('focusin',function(){hi(id,true)});card(id).addEventListener('focusout',function(){hi(id,false)});
  pin(id).addEventListener('click',function(){open(id,pin(id))});
  card(id).querySelector('[data-open-loc]').addEventListener('click',function(e){open(id,e.currentTarget)});
  card(id).querySelector('[data-dir]').addEventListener('click',function(e){open(id,e.currentTarget);directions()});
});
document.querySelectorAll('.lc-f').forEach(function(b){b.addEventListener('click',function(){
  var k=b.getAttribute('data-f');flt[k]=!flt[k];b.classList.toggle('on',flt[k]);b.setAttribute('aria-pressed',flt[k]);searched=false;
  var n=render().length;say('Showing '+n+' location'+(n===1?'':'s')+'.');
})});
function place(c){you.hidden=false;you.style.left=(c[0]/1312*100)+'%';you.style.top=((c[1]+20)/480*100)+'%'}
document.getElementById('lc-form').addEventListener('submit',function(e){
  e.preventDefault();var inp=document.getElementById('lc-q'),q=inp.value.trim(),ql=q.toLowerCase();inp.removeAttribute('aria-invalid');
  if(!q){center=DEF;qIds=null;you.hidden=true;searched=false;render();return}
  if(/^\d+$/.test(q)){
    if(!/^\d{5}$/.test(q)){inp.setAttribute('aria-invalid','true');say('Please enter a 5-digit ZIP code.',true);return}
    if(!LC.zips[q]){inp.setAttribute('aria-invalid','true');say('This prototype has sample data for Orlando-area ZIP codes only (try 32801, 32789 or 32814).',true);return}
    center=LC.zips[q];qIds=null;place(center);searched=true;var v=render();
    say('Showing locations near '+q+'. Closest: '+(v[0]?locs[v[0]].name.replace('HarborTrust – ','')+', '+dist(v[0]).toFixed(1)+' mi':'none with these filters')+'.');return}
  var m=ids.filter(function(id){return (locs[id].name+' '+locs[id].addr).toLowerCase().indexOf(ql)>-1});
  if(!m.length){inp.setAttribute('aria-invalid','true');qIds=null;searched=true;render();say('No sample locations match \\u201c'+q+'\\u201d. Try Orlando, Winter Park, Maitland or a street name.',true);return}
  qIds=m;center=[m.reduce(function(s,id){return s+locs[id].x},0)/m.length,m.reduce(function(s,id){return s+locs[id].y},0)/m.length];place(center);searched=true;
  var v=render();say(m.length+' location'+(m.length===1?'':'s')+' match \\u201c'+q+'\\u201d.'+(v.length<m.length?' Some are hidden by your filters.':''));
});
document.getElementById('lc-loc').addEventListener('click',function(){
  center=[560,250];qIds=null;document.getElementById('lc-q').value='';place(center);searched=true;var v=render();
  say('Using a sample location for this prototype (your real location is not requested). Closest: '+(v[0]?locs[v[0]].name.replace('HarborTrust – ',''):'none')+'.');
});
/* details pop-up (Figma P.8) */
function open(id,from){
  var l=locs[id];last=from||document.activeElement;curId=id;
  document.getElementById('lc-m-type').textContent=l.t==='branch'?'BRANCH':'ATM';
  document.getElementById('lc-m-t').textContent=l.name;
  document.getElementById('lc-m-d').innerHTML=[l.addr,l.phone,l.hours].map(function(s){return '<span>'+s+'</span>'}).join('');
  var a=document.getElementById('lc-m-a');
  if(l.t==='branch'){a.textContent='Book An Appointment';a.setAttribute('href','appointment.html')}else{a.textContent='Contact Support';a.setAttribute('href','contact.html')}
  document.getElementById('lc-m-n').textContent='';
  modal.hidden=false;document.body.classList.add('lc-lock');
  ids.forEach(function(k){pin(k).classList.toggle('sel',k===id);card(k).classList.toggle('sel',k===id)});
  setTimeout(function(){box.focus()},0);
}
function close(){modal.hidden=true;document.body.classList.remove('lc-lock');ids.forEach(function(k){pin(k).classList.remove('sel');card(k).classList.remove('sel')});if(last&&last.focus)last.focus()}
function directions(){var l=locs[curId];document.getElementById('lc-m-n').textContent='Prototype: in the live site, directions to '+l.addr+' would open in your maps app.'}
modal.addEventListener('click',function(e){if(e.target===modal||e.target.closest('.lc-x'))close()});
document.addEventListener('keydown',function(e){
  if(modal.hidden)return;
  if(e.key==='Escape'){e.stopPropagation();close();return}
  if(e.key==='Tab'){var f=box.querySelectorAll('button,a[href]');var first=f[0],lastEl=f[f.length-1];
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===box)){e.preventDefault();lastEl.focus()}
    else if(!e.shiftKey&&document.activeElement===lastEl){e.preventDefault();first.focus()}}
},true);
document.getElementById('lc-m-dir').addEventListener('click',directions);
render();
})();
