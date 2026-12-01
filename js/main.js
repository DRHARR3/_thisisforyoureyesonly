(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[data-fade]').forEach(a=>a.addEventListener('click',e=>{
    if(reduce||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(()=>{location.href=a.href;},420);
  }));
  addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving');});

  const stanzas=document.querySelectorAll('.stanza');
  if(stanzas.length&&!reduce&&'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(en=>{
      if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
    }),{threshold:.35});
    stanzas.forEach(s=>{s.classList.add('hide');io.observe(s);});
  }

  if(document.body.classList.contains('home')&&window.Particles){
    setTimeout(function loop(){Particles.drift();setTimeout(loop,7000+Math.random()*6000);},4000);
  }
})();
