window.Particles=(()=>{
  const MAX=70,reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let live=0;
  const layer=document.createElement('div');
  layer.className='petal-layer';layer.setAttribute('aria-hidden','true');
  document.body.appendChild(layer);
  const make=(x,y,s,c)=>{
    const p=document.createElement('i');p.className='fp';
    p.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s*1.4}px;background:${c}`;
    layer.appendChild(p);live++;return p;
  };
  const done=(a,p)=>{a.onfinish=()=>{p.remove();live--;};};
  const colour=()=>Math.random()>.35?'#E9A4BD':'#C65383';
  function burst(x,y,count=18){
    if(reduce.matches)return;
    for(let i=0;i<count&&live<MAX;i++){
      const p=make(x,y,8+Math.random()*8,colour());
      const ang=Math.random()*Math.PI*2,dist=60+Math.random()*150;
      const dx=Math.cos(ang)*dist,dy=Math.sin(ang)*dist*.6-40;
      const rot=(Math.random()-.5)*720;
      done(p.animate([
        {transform:'translate(0,0) rotate(0deg)',opacity:1},
        {transform:`translate(${dx*.7}px,${dy}px) rotate(${rot*.4}deg)`,opacity:1,offset:.3},
        {transform:`translate(${dx+(Math.random()-.5)*60}px,${dy+140+Math.random()*220}px) rotate(${rot}deg)`,opacity:0}
      ],{duration:2600+Math.random()*1800,easing:'cubic-bezier(.2,.6,.4,1)',fill:'forwards'}),p);
    }
  }
  function drift(){
    if(reduce.matches||live>=MAX||document.hidden)return;
    const p=make(Math.random()*innerWidth,-20,8+Math.random()*6,'#E9A4BD');
    const sway=(Math.random()-.5)*160;
    done(p.animate([
      {transform:'translate(0,0) rotate(0deg)',opacity:0},
      {opacity:.65,offset:.15},
      {transform:`translate(${sway}px,${innerHeight+40}px) rotate(${(Math.random()-.5)*540}deg)`,opacity:0}
    ],{duration:9000+Math.random()*5000,easing:'ease-in-out',fill:'forwards'}),p);
  }
  return{burst,drift};
})();
