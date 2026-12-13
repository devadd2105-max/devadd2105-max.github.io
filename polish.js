/* Devadarshan portfolio: the polish layer (behaviour). Safe to remove: the site works without it. */
(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var KEY = 'look';

  function look() { try { return localStorage.getItem(KEY) === 'classic' ? 'classic' : 'new'; } catch (e) { return 'new'; } }
  function setLook(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    root.classList.toggle('px', v !== 'classic');
    var b = $('.px-lookbtn'); if (b) b.textContent = v === 'classic' ? 'Switch to the new look' : 'Switch to the classic look';
    var t = document.getElementById('toast'); if (t) { t.textContent = v === 'classic' ? 'Classic look' : 'New look'; t.classList.add('on'); clearTimeout(setLook.t); setLook.t = setTimeout(function () { t.classList.remove('on'); }, 2200); }
  }

  /* ---- palette commands (the command menu, Ctrl K) ---- */
  if (window.__pxCmds) {
    window.__pxCmds.push({ t: 'Look: switch to the classic design', h: 'look', f: function () { setLook('classic'); } });
    window.__pxCmds.push({ t: 'Look: switch to the new design', h: 'look', f: function () { setLook('new'); } });
  }

  /* ---- which view is open, so the background can follow it ---- */
  var app = $('#main');
  function markView() { var v = $('.view.active'); if (v) root.dataset.view = v.id; }
  markView();
  if (app && window.MutationObserver) new MutationObserver(markView).observe(app, { subtree: true, attributes: true, attributeFilter: ['class'] });

  /* ---- progress ruler, glass top bar, back to top ---- */
  var bar = document.createElement('div'); bar.className = 'px-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  var top = document.createElement('button'); top.type = 'button'; top.className = 'px-top'; top.setAttribute('aria-label', 'Back to top');
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(top);
  var topbar = $('.topbar'), tick = false;
  function onScroll(e) {
    var v = e.target; if (!v || !v.classList || !v.classList.contains('view') || !v.classList.contains('active')) return;
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      tick = false;
      var max = v.scrollHeight - v.clientHeight, y = v.scrollTop;
      bar.style.setProperty('--sp', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
      bar.style.setProperty('--spo', y > 8 ? 1 : 0);
      if (topbar) topbar.classList.toggle('scrolled', y > 8);
      top.classList.toggle('on', y > 520);
    });
  }
  document.addEventListener('scroll', onScroll, true);
  top.addEventListener('click', function () { var v = $('.view.active'); if (v) v.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });
  if (app && window.MutationObserver) new MutationObserver(function () {
    bar.style.setProperty('--sp', 0); bar.style.setProperty('--spo', 0); top.classList.remove('on'); if (topbar) topbar.classList.remove('scrolled');
  }).observe(app, { subtree: true, attributes: true, attributeFilter: ['aria-hidden'] });

  /* ---- footer on the Contact view ---- */
  var wrap = $('#contact .wrap');
  if (wrap && !$('.px-foot', wrap)) {
    var f = document.createElement('footer'); f.className = 'px-foot';
    f.innerHTML = '<div class="row"><span><b>Balamurugan Devadarshan</b> &middot; Singapore</span><span>&copy; <span class="px-year"></span></span></div>' +
      '<p>Designed and coded by hand in plain HTML, CSS and JavaScript. No frameworks, no cookies, and only a privacy-friendly visit counter. Press <kbd>Ctrl</kbd> <kbd>K</kbd> for the command menu.</p>' +
      '<div class="acts"><button type="button" class="px-totop">Back to top</button><button type="button" class="px-lookbtn"></button></div>';
    wrap.appendChild(f);
    $('.px-year', f).textContent = new Date().getFullYear();
    $('.px-totop', f).addEventListener('click', function () { top.click(); });
    $('.px-lookbtn', f).addEventListener('click', function () { setLook(root.classList.contains('px') ? 'classic' : 'new'); });
    $('.px-lookbtn', f).textContent = look() === 'classic' ? 'Switch to the new look' : 'Switch to the classic look';
  }

})();
(function(){document.querySelectorAll('#masonry .shot img').forEach(function(i){var w=+i.getAttribute('width'),h=+i.getAttribute('height');if(w&&h)i.closest('.shot').style.setProperty('--ar',(w/h).toFixed(4));});})();

/* photography: pick a row height so the last row fills the width */
(function(){var m=document.getElementById('masonry');if(!m)return;var busy=0;
function fit(){busy=1;var shots=[].slice.call(m.querySelectorAll('.shot')).filter(function(s){return !s.hidden});var W=m.clientWidth;if(!W||!shots.length){busy=0;return}
var g=W<700?8:12,lo=W<700?95:170,hi=W<700?(shots.length<=6?260:170):(shots.length<=6?520:300),ars=shots.map(function(s){return parseFloat(s.style.getPropertyValue('--ar'))||1.2}),best=null;
for(var H=lo;H<=hi;H+=2){var sum=0,n=0,rows=[];ars.forEach(function(a){var w=a*H;if(n&&sum+g*n+w>W){rows.push(sum+g*(n-1));sum=0;n=0}sum+=w;n++});var last=sum+g*(n-1),fill=last/W;
var penalty=Math.abs(1-fill)+(rows.length?0:0)+Math.abs(H-(lo+hi)/2)/1000;if(fill>1)penalty+=1;if(!best||penalty<best.p)best={p:penalty,H:H,fill:fill}}
m.style.setProperty('--rh',best.H+'px');m.classList.toggle('pad',best.fill<.75);setTimeout(function(){busy=0},0)}
fit();addEventListener('resize',function(){fit()});
new MutationObserver(function(){if(!busy)fit()}).observe(m,{subtree:true,attributes:true,attributeFilter:['hidden']});
var v=m.closest('.view');if(v)new MutationObserver(function(){fit()}).observe(v,{attributes:true,attributeFilter:['class']});})();

/* accent picker */
(function(){var P=[['royal','Royal','#1236d6','18,54,214','#fdc500','253,197,0'],['emerald','Emerald','#0a7a55','10,122,85','#ffd166','255,209,102'],['violet','Violet','#6d28d9','109,40,217','#fbbf24','251,191,36'],['crimson','Crimson','#c81d3a','200,29,58','#ffd166','255,209,102'],['teal','Teal','#0e7490','14,116,144','#fb923c','251,146,60'],['rose','Rose','#be185d','190,24,93','#fcd34d','252,211,77'],['slate','Slate','#334155','51,65,85','#38bdf8','56,189,248'],['amber','Amber','#b45309','180,83,9','#fde68a','253,230,138']];
var btn=document.getElementById('accBtn'),pop=document.getElementById('accPop'),grid=document.getElementById('accGrid'),nm=document.getElementById('accName');if(!btn||!pop||!grid)return;
var st=document.documentElement.style,cur='royal';try{cur=localStorage.getItem('accent')||'royal'}catch(e){}
function apply(k){var c=P.filter(function(x){return x[0]===k})[0]||P[0];st.setProperty('--brand',c[2]);st.setProperty('--brand-rgb',c[3]);st.setProperty('--pop',c[4]);st.setProperty('--pop-rgb',c[5]);st.setProperty('--c1',c[2]);st.setProperty('--c3',c[4]);cur=c[0];nm.textContent=c[1];[].forEach.call(grid.children,function(b){b.setAttribute('aria-pressed',b.dataset.k===cur)});try{localStorage.setItem('accent',cur)}catch(e){}}
P.forEach(function(c){var b=document.createElement('button');b.type='button';b.className='acc-sw';b.dataset.k=c[0];b.style.setProperty('--a',c[2]);b.style.setProperty('--b',c[4]);b.setAttribute('aria-label',c[1]);b.setAttribute('aria-pressed','false');grid.appendChild(b)});
apply(cur);
function open(o){pop.classList.toggle('on',o);btn.setAttribute('aria-expanded',o)}
btn.addEventListener('click',function(e){e.stopPropagation();open(!pop.classList.contains('on'))});
grid.addEventListener('click',function(e){var b=e.target.closest('.acc-sw');if(b)apply(b.dataset.k)});
document.addEventListener('click',function(e){if(!pop.contains(e.target))open(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('on')){open(false);btn.focus()}});})();

/* CV print, contact form, live GitHub strip */
(function(){
function mailOf(){var c=document.querySelector('.cc[data-kind="mail"]');return c?c.dataset.r.split('').reverse().join(''):''}
function printCV(){var m=document.getElementById('cvmail');if(m)m.textContent=mailOf();var ul=document.getElementById('cvaw');
 if(ul&&!ul.children.length){var t=['Galactic Problem Solver, NASA Space Apps Challenge 2026 (team entry: Clearway)'];[].forEach.call(document.querySelectorAll('#awgrid .award.prime h3'),function(h){t.push(h.textContent.trim())});t.forEach(function(x){var li=document.createElement('li');li.textContent=x;ul.appendChild(li)})}
 document.body.classList.add('cvp');setTimeout(function(){window.print()},50)}
addEventListener('afterprint',function(){document.body.classList.remove('cvp')});
addEventListener('print-cv',printCV);
var b=document.getElementById('cvBtn');if(b)b.addEventListener('click',printCV);
var KEY='';/* optional: paste a free Web3Forms access key here to send without opening a mail app */
var f=document.getElementById('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var m=document.getElementById('fmsg'),d=new FormData(f);m.className='fmsg';
 if(d.get('botcheck'))return;var n=(d.get('name')||'').trim(),em=(d.get('email')||'').trim(),msg=(d.get('message')||'').trim();
 if(!n||!/^\S+@\S+\.\S+$/.test(em)||msg.length<5){m.className='fmsg err';m.textContent='Please add your name, a valid email and a short message.';return}
 if(KEY){m.textContent='Sending...';fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({access_key:KEY,name:n,email:em,message:msg,subject:'Portfolio message from '+n})}).then(function(r){return r.json()}).then(function(j){if(j.success){m.className='fmsg ok';m.textContent='Thank you, your message was sent.';f.reset()}else throw 0}).catch(function(){m.className='fmsg err';m.textContent='Could not send. Please use the email above.'});return}
 var to=mailOf();location.href='mailto:'+to+'?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(msg+'\n\nFrom: '+n+' ('+em+')');
 m.className='fmsg ok';m.textContent='Your email app should open with the message ready to send.'});
var L=document.getElementById('live'),LT=document.getElementById('livet');
if(L&&LT){var C=null;try{C=JSON.parse(sessionStorage.getItem('gh')||'null')}catch(e){}
 function show(o){var d=Math.max(0,Math.round((Date.now()-new Date(o.t))/864e5));LT.textContent='Live from GitHub: last push to '+o.r+' '+(d<1?'today':d===1?'yesterday':d+' days ago')+'.';L.hidden=false}
 if(C)show(C);else fetch('https://api.github.com/users/devadd2105-max/repos?sort=pushed&per_page=5').then(function(r){return r.ok?r.json():Promise.reject()}).then(function(a){a=a.filter(function(x){return !x.private});if(!a.length)return;var o={r:a[0].name,t:a[0].pushed_at};try{sessionStorage.setItem('gh',JSON.stringify(o))}catch(e){}show(o)}).catch(function(){})}
})();

/* Estd. counter: whole days since 21 May 2009, Singapore time */
(function(){var e=document.getElementById('est'),t=document.getElementById('estt');if(!e||!t)return;
function n(){var s=new Date(Date.now()+8*36e5),d=Math.floor((Date.UTC(s.getUTCFullYear(),s.getUTCMonth(),s.getUTCDate())-Date.UTC(2009,4,21))/864e5);t.textContent='Estd. '+d.toLocaleString('en-US')+' days';e.hidden=false}
n();setInterval(n,6e4)})();

/* GitHub pulse: latest push and language share, live from the public API (no key, cached in this tab) */
(function(){var P=document.getElementById('ghp');if(!P)return;
var MAIN=document.getElementById('ghp-main'),WHEN=document.getElementById('ghp-when'),LANG=document.getElementById('ghp-lang'),BAR=document.getElementById('ghp-bar'),KEY=document.getElementById('ghp-key');
var COL={JavaScript:'#eab308',Python:'#3b82f6',Java:'#f97316',HTML:'#ef4444',CSS:'#8b5cf6',TypeScript:'#0ea5e9',Other:'#94a3b8'};
var data=null,TTL=10*60*1000;
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ago(t){var s=Math.max(0,Math.round((Date.now()-new Date(t))/1000));if(s<60)return'just now';var m=Math.round(s/60);if(m<60)return m+' min ago';var h=Math.round(m/60);if(h<24)return h+' hour'+(h>1?'s':'')+' ago';var d=Math.round(h/24);return d===1?'yesterday':d+' days ago'}
function paint(){if(!data)return;var a=data.repos;if(!a.length)return;var top=a[0];
 MAIN.innerHTML='<a href="https://github.com/devadd2105-max/'+encodeURIComponent(top.name)+'" target="_blank" rel="noopener">'+esc(top.name)+'</a>';WHEN.textContent=ago(top.pushed_at);
 var c={};a.forEach(function(r){var l=r.language||'Other';c[l]=(c[l]||0)+1});
 var k=Object.keys(c).sort(function(x,y){return c[y]-c[x]}),n=a.length;
 BAR.innerHTML=k.map(function(l){return'<i style="width:'+(c[l]/n*100)+'%;background:'+(COL[l]||COL.Other)+'" title="'+esc(l)+': '+c[l]+' of '+n+'"></i>'}).join('');
 BAR.setAttribute('aria-label','Main language of '+n+' public repositories: '+k.map(function(l){return l+' '+c[l]}).join(', '));
 KEY.innerHTML=k.map(function(l){return'<li><i style="background:'+(COL[l]||COL.Other)+'"></i>'+esc(l)+' <b>'+c[l]+'</b></li>'}).join('');LANG.hidden=false}
function fail(){if(data)return;P.classList.add('off');MAIN.innerHTML='<a href="https://github.com/devadd2105-max" target="_blank" rel="noopener">Open my GitHub</a>';WHEN.textContent='live data unavailable'}
function load(force){var C=null;try{C=JSON.parse(sessionStorage.getItem('ghr')||'null')}catch(e){}
 if(C&&!force&&Date.now()-C.at<TTL){data=C;paint();return}
 fetch('https://api.github.com/users/devadd2105-max/repos?sort=pushed&per_page=100').then(function(r){return r.ok?r.json():Promise.reject()}).then(function(a){a=a.filter(function(x){return !x.private&&!x.fork});if(!a.length)throw 0;
  data={at:Date.now(),repos:a.map(function(x){return{name:x.name,language:x.language,pushed_at:x.pushed_at}})};try{sessionStorage.setItem('ghr',JSON.stringify(data))}catch(e){}paint()}).catch(function(){if(C){data=C;paint()}else fail()})}
load(false);
setInterval(function(){if(document.hidden)return;if(data&&data.repos[0])WHEN.textContent=ago(data.repos[0].pushed_at);if(!data||Date.now()-data.at>TTL)load(true)},60000);
})();

/* Featured repo: rotates through the public repo cards every 30 seconds */
(function(){var box=document.getElementById('feat');if(!box)return;
var PICK=['Clearway','Wire-Watch','Flag-Lab','Shutter-Path','Focal','Decision-11','Pac-Man-Reimagined-2'];
var all=[].slice.call(document.querySelectorAll('#pp3 a.card.demo'));
var cards=PICK.map(function(n){return all.filter(function(a){return new RegExp('/'+n+'/?$').test(a.href)})[0]}).filter(Boolean);if(!cards.length)return;
var items=cards.map(function(a){var b=a.querySelector('b'),sp=a.querySelectorAll('span');
 var ic=a.querySelector('.ri'),lang=a.querySelector('span.mono');
 return{href:a.href,c:a.style.getPropertyValue('--c')||'#3b82f6',ic:ic?ic.textContent:'',name:b?b.textContent.replace(ic?ic.textContent:'','').trim():'',desc:sp[0]?sp[0].textContent:'',lang:lang?lang.textContent:'',go:(a.querySelector('em')||{}).textContent||'Open'}});
var i=0,paused=false,timer=null,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
box.hidden=false;
var body=document.createElement('div');body.className='feat-b';var dots=document.createElement('div');dots.className='feat-d';
box.appendChild(body);box.appendChild(dots);
items.forEach(function(_,k){var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Show featured repo '+(k+1)+' of '+items.length);d.addEventListener('click',function(){show(k);restart()});dots.appendChild(d)});
function esc(t){var e=document.createElement('div');e.textContent=t;return e.innerHTML}
function paint(){var it=items[i];box.style.setProperty('--c',it.c);
 body.innerHTML='<span class="ghp-k mono">Featured repository</span><b class="feat-n"><i aria-hidden="true">'+esc(it.ic)+'</i> '+esc(it.name)+'</b><p>'+esc(it.desc)+'</p><span class="feat-m"><span class="mono">'+esc(it.lang)+'</span><a class="feat-a" href="'+it.href+'" target="_blank" rel="noopener">'+esc(it.go)+'</a></span>';
 [].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===i);d.setAttribute('aria-current',k===i?'true':'false')})}
function show(k){i=(k+items.length)%items.length;if(reduce){paint();return}
 body.classList.add('out');setTimeout(function(){paint();body.classList.remove('out')},220)}
function restart(){clearInterval(timer);timer=setInterval(function(){if(!paused&&!document.hidden)show(i+1)},30000)}
box.addEventListener('mouseenter',function(){paused=true});box.addEventListener('mouseleave',function(){paused=false});
box.addEventListener('focusin',function(){paused=true});box.addEventListener('focusout',function(){paused=false});
paint();restart();
})();

/* All repos and Security tabs start folded */
(function(){[].forEach.call(document.querySelectorAll('#pp3 .demos,#pp4 .demos'),function(list){
 var n=list.querySelectorAll(':scope>.card').length;if(n<=10)return;
 var b=document.createElement('button');b.type='button';b.className='btn sm showall';
 function set(less){list.classList.toggle('less',less);b.textContent=less?'Show all '+n:'Show fewer';b.setAttribute('aria-expanded',String(!less))}
 b.addEventListener('click',function(){var less=!list.classList.contains('less');set(less);if(less)document.getElementById('prt').scrollIntoView({block:'start'})});
 list.after(b);set(true)})})();
