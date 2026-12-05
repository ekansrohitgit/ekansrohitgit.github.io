/* Rohit Kumar portfolio · behaviour
   theme switch, glass cursor light, scroll reveal, nav highlight, contact (mailto) */
(function(){
  var root=document.documentElement;
  // theme: circular reveal from the switch, remembers your choice
  var sw=document.getElementById('th');
  function isDark(){return getComputedStyle(root).getPropertyValue('--bg').trim()==='#07080d'}
  function sync(){var d=isDark();sw.classList.toggle('light',!d);sw.setAttribute('aria-pressed',String(!d))}
  try{var sv=localStorage.getItem('rk-theme');if(sv==='light'||sv==='dark')root.setAttribute('data-theme',sv)}catch(e){}
  sync();
  function flip(x,y){
    var t=isDark()?'light':'dark';
    var apply=function(){root.setAttribute('data-theme',t);sync();try{localStorage.setItem('rk-theme',t)}catch(e){}};
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches){apply();return}
    var r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    var vt=document.startViewTransition(apply);
    vt.ready.then(function(){root.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+r+'px at '+x+'px '+y+'px)']},{duration:800,easing:'cubic-bezier(.2,.7,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(function(){});
  }
  sw.onclick=function(){var b=sw.getBoundingClientRect();flip(b.left+b.width/2,b.top+b.height/2)};
  document.addEventListener('keydown',function(e){
    if((e.key==='t'||e.key==='T')&&!e.metaKey&&!e.ctrlKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){flip(innerWidth/2,innerHeight/2)}
  });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',sync);
  // glass highlight follows cursor
  document.addEventListener('pointermove',function(e){
    var els=document.querySelectorAll('.glass');
    for(var i=0;i<els.length;i++){var r=els[i].getBoundingClientRect();
      els[i].style.setProperty('--mx',(e.clientX-r.left)+'px');els[i].style.setProperty('--my',(e.clientY-r.top)+'px');}
    var b=document.querySelectorAll('.bl'),x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    b[0].style.translate=(x*-40)+'px '+(y*-40)+'px';b[2].style.translate=(x*50)+'px '+(y*30)+'px';
  },{passive:true});
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.15});
  document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
  // nav active
  var links=document.querySelectorAll('nav a'),secs=document.querySelectorAll('section');
  var so=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){so.observe(s)});
  // contact: opens mail app, no server needed
  document.getElementById('send').onclick=function(){
    var n=document.getElementById('fn').value,e=document.getElementById('fe').value,m=document.getElementById('fm').value;
    location.href='mailto:rohit.oneplus33@gmail.com?subject='+encodeURIComponent('Hi Rohit, from '+(n||'your portfolio'))+'&body='+encodeURIComponent(m+'\n\n'+n+'\n'+e);
  };
})();
