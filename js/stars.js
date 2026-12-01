(()=>{
  const sky=document.getElementById('sky');
  if(sky){
    const n=innerWidth<600?45:80;
    for(let i=0;i<n;i++){
      const s=document.createElement('i');s.className='tw';
      s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;--t:${3+Math.random()*4}s;--dl:${-Math.random()*6}s;--sz:${Math.random()>.85?3:2}px`;
      sky.appendChild(s);
    }
  }
  const layer=document.getElementById('star-layer'),note=document.getElementById('star-note');
  if(!layer||!note)return;
  const msgs=[
    'Some people make ordinary days extraordinary.',
    'The world is a little brighter with you in it.',
    'May this year bring you beautiful surprises.',
    'Your light reaches further than you know.',
    'Somewhere, a star is glad you were born.'
  ];
  const pos=[[7,30],[90,26],[12,70],[88,66],[30,90]];
  let timer;
  const hide=()=>note.classList.remove('show');
  pos.forEach(([x,y],i)=>{
    const b=document.createElement('button');
    b.type='button';b.className='star-btn';b.textContent='✦';
    b.setAttribute('aria-label','A hidden star. Press to read its message.');
    b.style.cssText=`left:${x}%;top:${y}%;animation-delay:${-i*1.3}s`;
    b.addEventListener('click',()=>{
      note.textContent=msgs[i];note.classList.add('show');
      clearTimeout(timer);timer=setTimeout(hide,5200);
    });
    layer.appendChild(b);
  });
  addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
})();
