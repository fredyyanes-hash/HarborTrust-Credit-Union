(function(){
var D=window.CMP_DATA,ORDER=window.CMP_ORDER,NOTE=window.CMP_NOTE;
var root=document.getElementById('cp-app');if(!root||!D)return;
var $=function(s){return root.querySelector(s)};
var state={cat:'checking',sel:[0,1],diff:false,only:false};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function cell(c){return Array.isArray(c)?{t:c[0],n:c[1]}:{t:c,n:null}}
function say(m){var l=$('#cp-live');l.textContent='';setTimeout(function(){l.textContent=m},30)}
function chips(){
  $('#cp-cats').innerHTML=ORDER.map(function(k){return '<button type="button" class="cp-chip'+(k===state.cat?' on':'')+'" data-cat="'+k+'" aria-pressed="'+(k===state.cat)+'">'+esc(D[k].label)+'</button>'}).join('');
  var c=D[state.cat];
  $('#cp-prods-h').textContent='Select two '+c.noun+' products';
  $('#cp-prods').innerHTML=c.products.map(function(p,i){var on=state.sel.indexOf(i)>-1;return '<button type="button" class="cp-chip cp-prod'+(on?' on':'')+'" data-i="'+i+'" aria-pressed="'+on+'">'+esc(p.n)+'</button>'}).join('');
  $('#cp-count').textContent=state.sel.length+' of 2 selected';
}
function table(){
  var c=D[state.cat],box=$('#cp-table-wrap'),ps=state.sel.map(function(i){return c.products[i]});
  if(ps.length<2){box.innerHTML='<p class="cp-empty" role="status">Select '+(ps.length?'one more':'two')+' product'+(ps.length?'':'s')+' above to compare them side by side.</p>';return null}
  var wins=[0,0],h='<table class="cp-table'+(state.diff?' hl':'')+'"><caption class="sr">Comparison of '+esc(ps[0].n)+' and '+esc(ps[1].n)+'</caption><thead><tr><th scope="col">Compare</th>'+ps.map(function(p){return '<th scope="col">'+esc(p.n)+'</th>'}).join('')+'</tr></thead><tbody>',shown=0;
  c.rows.forEach(function(r,ri){
    var a=cell(ps[0].c[ri]),b=cell(ps[1].c[ri]),differs=a.t!==b.t,best=-1;
    if(r[1]&&a.n!==null&&b.n!==null&&a.n!==b.n){best=(r[1]==='low'?a.n<b.n:a.n>b.n)?0:1;wins[best]++}
    if(state.only&&!differs)return;shown++;
    function td(x,i,p){return '<td data-p="'+esc(p.n)+'">'+esc(x.t)+(best===i?' <span class="cp-best">Best value</span>':'')+'</td>'}
    h+='<tr class="'+(differs?'diff':'same')+'"><th scope="row">'+esc(r[0])+'</th>'+td(a,0,ps[0])+td(b,1,ps[1])+'</tr>';
  });
  h+='</tbody></table>';
  if(!shown)h='<p class="cp-empty" role="status">These two products match on every row. Turn off \u201cShow only differences\u201d to see the full comparison.</p>';
  box.innerHTML=h;return {ps:ps,wins:wins};
}
function rec(r){
  var c=D[state.cat],p=$('#cp-rec2'),cta=document.getElementById('cp-cta'),top=r?(r.wins[1]>r.wins[0]?1:0):0,prod=r?r.ps[top]:null;
  if(r){p.textContent='Based on your comparison, '+prod.n+' may be a great fit for your needs. With '+prod.pitch+', this option offers features that align with your financial priorities.'}
  else p.textContent='Select two products above and we\u2019ll highlight which option may best fit your priorities.';
  cta.textContent=c.cta[0];cta.setAttribute('href',(prod&&prod.href)||c.cta[1]);
  $('#cp-note').textContent='Sample data for this prototype only. Figures are illustrative and do not represent actual HarborTrust products, rates or fees; terms are subject to approval. '+NOTE[state.cat]+' Federally insured by NCUA. Equal Housing Lender.';
}
function render(){chips();rec(table())}
root.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-cat')){state.cat=b.getAttribute('data-cat');state.sel=[0,1];render();var cb=$('[data-cat="'+state.cat+'"]');if(cb)cb.focus();say(D[state.cat].label+' products loaded. Two selected.');return}
  if(b.hasAttribute('data-i')){var i=+b.getAttribute('data-i'),k=state.sel.indexOf(i);
    if(k>-1)state.sel.splice(k,1);else{if(state.sel.length===2)state.sel.shift();state.sel.push(i)}
    state.sel.sort(function(x,y){return x-y});render();var nb=$('[data-i="'+i+'"]');if(nb)nb.focus();
    say(state.sel.length===2?'Comparing '+state.sel.map(function(j){return D[state.cat].products[j].n}).join(' and '):'Select one more product')}
});
['diff','only'].forEach(function(k){var el=$('#cp-'+k);el.addEventListener('change',function(){state[k]=el.checked;render()})});
render();
})();
