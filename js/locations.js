(function(){
var LC=window.LC;if(!LC)return;
var locs={};LC.locs.forEach(function(l){locs[l.id]=l});
var MI=0.0038; /* sample scale: map pixels to miles */
var map=document.getElementById('lc-map'),cards=document.getElementById('lc-cards'),msg=document.getElementById('lc-msg'),you=document.getElementById('lc-you');
var modal=document.getElementById('lc-modal'),box=modal.querySelector('.lc-box'),last=null,center=null;
function pin(id){return map.querySelector('.lc-pin[data-id="'+id+'"]')}
function card(id){return cards.querySelector('.lc-card[data-id="'+id+'"]')}
function hi(id,on){var p=pin(id),c=card(id);if(p)p.classList.toggle('hi',on);if(c)c.classList.toggle('hi',on)}
Object.keys(locs).forEach(function(id){
  [pin(id),card(id)].forEach(function(el){if(!el)return;el.addEventListener('mouseenter',function(){hi(id,true)});el.addEventListener('mouseleave',function(){hi(id,false)});el.addEventListener('focusin',function(){hi(id,true)});el.addEventListener('focusout',function(){hi(id,false)})});
  pin(id).addEventListener('click',function(){open(id,pin(id))});
  card(id).querySelector('[data-open-loc]').addEventListener('click',function(e){open(id,e.currentTarget)});
});
/* filters */
var filt='all';
document.querySelectorAll('.lc-f').forEach(function(b){b.addEventListener('click',function(){
  filt=b.getAttribute('data-f');document.querySelectorAll('.lc-f').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  Object.keys(locs).forEach(function(id){var show=filt==='all'||locs[id].t===filt;pin(id).hidden=!show;card(id).hidden=!show});
  var n=Object.keys(locs).filter(function(id){return filt==='all'||locs[id].t===filt}).length;
  msg.textContent='Showing '+n+(filt==='all'?' locations.':(filt==='branch'?' branches.':' ATMs.'));msg.className='lc-msg';
})});
/* search (sample data: no real geocoding) */
function dist(id){var l=locs[id];return Math.hypot(l.x-center[0],l.y-center[1])*MI}
function sortBy(){
  var ids=Object.keys(locs).sort(function(a,b){return dist(a)-dist(b)});
  ids.forEach(function(id){var c=card(id);cards.appendChild(c);var d=dist(id);c.querySelector('.dist').textContent=(d<0.1?'0.1':d.toFixed(1))+' mi away'});
  you.hidden=false;you.style.left=(center[0]/1312*100)+'%';you.style.top=(center[1]/480*100)+'%';
  return ids[0];
}
function show(m,err){msg.textContent=m;msg.className='lc-msg'+(err?' err':'')}
document.getElementById('lc-form').addEventListener('submit',function(e){
  e.preventDefault();var inp=document.getElementById('lc-zip'),z=inp.value.trim();
  if(!/^\d{5}$/.test(z)){inp.setAttribute('aria-invalid','true');show('Please enter a 5-digit ZIP code.',true);return}
  inp.removeAttribute('aria-invalid');
  if(!LC.zips[z]){show('This prototype has sample data for Orlando-area ZIP codes only (try 32801, 32789 or 32814). Showing all locations.',true);return}
  center=LC.zips[z];var n=sortBy();show('Showing locations near '+z+'. Closest: '+locs[n].name.replace('HarborTrust – ','')+', '+dist(n).toFixed(1)+' mi away.');
  pin(n).classList.add('hi');setTimeout(function(){pin(n).classList.remove('hi')},1800);
});
document.getElementById('lc-loc').addEventListener('click',function(){
  center=[560,250];document.getElementById('lc-zip').value='';var n=sortBy();show('Using a sample location for this prototype (your real location is not requested). Closest: '+locs[n].name.replace('HarborTrust – ','')+'.');
});
/* details pop-up (Figma P.8) */
function open(id,from){
  var l=locs[id];last=from||document.activeElement;
  document.getElementById('lc-m-type').textContent=l.t==='branch'?'BRANCH':'ATM';
  document.getElementById('lc-m-t').textContent=l.name;
  document.getElementById('lc-m-d').innerHTML=[l.addr,l.phone,l.hours].map(function(s){return '<span>'+s+'</span>'}).join('');
  var a=document.getElementById('lc-m-a');
  if(l.t==='branch'){a.textContent='Book An Appointment';a.setAttribute('href','appointment.html')}else{a.textContent='Contact Support';a.setAttribute('href','contact.html')}
  document.getElementById('lc-m-n').textContent='';
  modal.hidden=false;document.body.classList.add('lc-lock');
  Object.keys(locs).forEach(function(k){var p=pin(k);p.classList.toggle('sel',k===id)});
  setTimeout(function(){box.focus()},0);
}
function close(){modal.hidden=true;document.body.classList.remove('lc-lock');Object.keys(locs).forEach(function(k){pin(k).classList.remove('sel')});if(last&&last.focus)last.focus()}
modal.addEventListener('click',function(e){if(e.target===modal||e.target.closest('.lc-x'))close()});
document.addEventListener('keydown',function(e){
  if(modal.hidden)return;
  if(e.key==='Escape'){e.stopPropagation();close();return}
  if(e.key==='Tab'){var f=box.querySelectorAll('button,a[href]');var first=f[0],lastEl=f[f.length-1];
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===box)){e.preventDefault();lastEl.focus()}
    else if(!e.shiftKey&&document.activeElement===lastEl){e.preventDefault();first.focus()}}
},true);
document.getElementById('lc-m-dir').addEventListener('click',function(){
  var l=locs[Object.keys(locs).filter(function(k){return pin(k).classList.contains('sel')})[0]];
  document.getElementById('lc-m-n').textContent='Prototype: in the live site, directions to '+l.addr+' would open in your maps app.';
});
})();
