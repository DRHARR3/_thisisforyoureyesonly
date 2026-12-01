(()=>{
  const svg=document.getElementById('peony');if(!svg)return;
  const NS='http://www.w3.org/2000/svg';
  const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
  const shape=(L,W)=>`M0 0C${-W} ${-L*.3} ${-W*.85} ${-L*.92} 0 ${-L}C${W*.85} ${-L*.92} ${W} ${-L*.3} 0 0Z`;
  const ridge=(L,W,s)=>`M0 ${-L*.18}C${s*W*.5} ${-L*.42} ${s*W*.42} ${-L*.68} ${s*W*.1} ${-L*.9}`;
  const layers=[
    {n:9,L:152,W:64,o:0,d:.4,fill:.10,col:'#E9A4BD'},
    {n:8,L:120,W:52,o:22,d:1.3,fill:.16,col:'#E9A4BD'},
    {n:7,L:88,W:40,o:11,d:2.2,fill:.24,col:'#E9A4BD'},
    {n:6,L:58,W:28,o:28,d:3.1,fill:.36,col:'#C65383'}
  ];
  const root=el('g',{class:'flower'},svg);
  el('circle',{class:'ring',r:182},root);
  el('circle',{class:'ring b',r:172},root);
  layers.forEach(({n,L,W,o,d,fill,col})=>{
    for(let i=0;i<n;i++){
      const w=el('g',{transform:`rotate(${(o+i*360/n).toFixed(1)})`},root);
      const p=el('g',{class:'petal',style:`--d:${(d+i*.07).toFixed(2)}s`},w);
      el('path',{class:'pf',d:shape(L,W),fill:col,'fill-opacity':fill},p);
      el('path',{class:'ln',d:shape(L,W),pathLength:1,stroke:col},p);
      [-1,1].forEach(s=>el('path',{class:'ln rd',d:ridge(L,W,s),pathLength:1,stroke:col},p));
    }
  });
  const core=el('g',{},root);
  el('circle',{r:9,fill:'#C65383','fill-opacity':.85,class:'core-dot'},core);
  for(let i=0;i<20;i++){
    const a=i*18*Math.PI/180,r1=10,r2=20+(i%2)*7;
    const x2=Math.cos(a)*r2,y2=Math.sin(a)*r2;
    el('line',{class:'ln core-ln',x1:Math.cos(a)*r1,y1:Math.sin(a)*r1,x2,y2,pathLength:1,stroke:'#FFF0F5','stroke-opacity':.7,'stroke-width':.7},core);
    el('circle',{class:'core-dot',cx:x2,cy:y2,r:1.5,fill:'#FFF0F5','fill-opacity':.85},core);
  }
  const release=(x,y)=>window.Particles&&Particles.burst(x,y);
  svg.addEventListener('click',e=>release(e.clientX,e.clientY));
  svg.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();const r=svg.getBoundingClientRect();release(r.left+r.width/2,r.top+r.height/2);}
  });
})();
