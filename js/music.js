(()=>{
  const btn=document.getElementById('music-toggle');if(!btn)return;
  const KEY='midnight-bloom-music';
  const SRC='assets/audio/les.mp3',VOL=.35;
  const audio=new Audio(SRC);
  audio.loop=true;audio.volume=0;audio.preload='auto';audio.load();
  let on=false,ctx,master,timer,beat=0,usingSynth=false,raf=0,resumeAt=0;

  const chords=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,392]];
  function note(f){
    const t=ctx.currentTime;
    [[f,.5],[f*2,.12]].forEach(([fr,g])=>{
      const o=ctx.createOscillator(),e=ctx.createGain();
      o.type='sine';o.frequency.value=fr;
      e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.02);e.gain.exponentialRampToValueAtTime(.0001,t+3);
      o.connect(e);e.connect(master);o.start(t);o.stop(t+3.1);
    });
  }
  function step(){const c=chords[Math.floor(beat/4)%4];note(c[[0,1,2,3,2,1][beat%6]%4]);beat++;}
  function startSynth(){
    usingSynth=true;
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return ui(false);
    ctx=ctx||new AC();
    master=ctx.createGain();master.gain.value=.16;master.connect(ctx.destination);
    ctx.resume();step();timer=setInterval(step,1100);
  }
  function stopSynth(){clearInterval(timer);if(master){master.disconnect();master=null;}}
  const ui=v=>{on=v;btn.setAttribute('aria-pressed',v);btn.lastChild.textContent=v?' Music on':' Music off';};
  function fadeTo(target,ms){
    cancelAnimationFrame(raf);
    const from=audio.volume,t0=performance.now();
    const step=now=>{
      const k=Math.min(1,(now-t0)/ms),e=k*k*(3-2*k);
      audio.volume=from+(target-from)*e;
      if(k<1)raf=requestAnimationFrame(step);
    };
    raf=requestAnimationFrame(step);
  }
  function play(fromGesture){
    ui(true);
    const go=()=>{
      audio.volume=.12;
      audio.play().then(()=>fadeTo(VOL,320)).catch(err=>{
        if(err&&err.name==='NotAllowedError'&&!fromGesture)return ui(false);
        startSynth();ui(true);
      });
    };
    if(resumeAt>0&&audio.readyState<1){
      audio.addEventListener('loadedmetadata',()=>{try{audio.currentTime=resumeAt;}catch(e){}resumeAt=0;go();},{once:true});
    }else{
      if(resumeAt>0){try{audio.currentTime=resumeAt;}catch(e){}resumeAt=0;}
      go();
    }
  }
  function pause(){cancelAnimationFrame(raf);audio.pause();audio.volume=0;stopSynth();ui(false);}
  btn.addEventListener('click',()=>on?pause():play(true));

  const save=()=>sessionStorage.setItem(KEY,JSON.stringify({on,t:audio.currentTime||0}));
  addEventListener('pagehide',save);
  document.querySelectorAll('a[data-fade]').forEach(a=>a.addEventListener('click',save));

  try{
    const s=JSON.parse(sessionStorage.getItem(KEY)||'null');
    if(s&&s.on){resumeAt=s.t||0;play(false);}
    else ui(false);
  }catch(e){ui(false);}
})();
