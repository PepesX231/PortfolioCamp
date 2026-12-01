
(() => {
  const EVENT={registrationUrl:'https://www.hamsterhub.co/portcamp',contactUrl:'https://page.line.me/jkm4247u?openQrModal=true',price:null,registrationClose:null};
  document.documentElement.classList.add('js');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const analytics=(event,detail={})=>(window.dataLayer=window.dataLayer||[]).push({event,...detail});
  document.querySelectorAll('[data-register-source]').forEach(a=>{a.href=EVENT.registrationUrl;a.addEventListener('click',()=>analytics('register_click',{where:a.dataset.registerSource}));});
  document.querySelectorAll('.footer-links a').forEach(a=>{if(a.href.includes('line.me')){a.href=EVENT.contactUrl;a.addEventListener('click',()=>analytics('line_click'));}});
  if(EVENT.price!==null){document.querySelectorAll('.event-price').forEach(el=>{el.textContent=EVENT.price;el.hidden=false;});}
  const tabs=[...document.querySelectorAll('#day-tabs button')],panels=[...document.querySelectorAll('.day-panel')];
  const selectDay=(n,focus=false)=>{tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===n));tab.tabIndex=i===n?0:-1;panels[i].hidden=i!==n;});if(focus)tabs[n].focus();};
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectDay(i));tab.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();selectDay(n,true);});});selectDay(0);
  document.querySelectorAll('[data-track]').forEach(a=>a.addEventListener('click',()=>{const name=a.dataset.track==='portfolio'?'Portfolio Track':'Project Track';const picked=document.getElementById('picked-track');picked.textContent='สนใจ '+name+' · เลือก Track อีกครั้งในหน้าสมัคร';picked.hidden=false;analytics('select_track',{track:a.dataset.track});}));
  let opener=null;document.querySelectorAll('[data-sheet]').forEach(button=>{const dialog=document.getElementById(button.dataset.sheet);if(!dialog)return;button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',dialog.id);button.addEventListener('click',()=>{opener=button;dialog.showModal();dialog.querySelector('.close').focus();});});
  document.querySelectorAll('dialog.sheet').forEach(dialog=>{dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{opener?.focus();opener=null;});});
  const scrollRail=(rail,dir)=>{const item=rail.firstElementChild;if(item)rail.scrollBy({left:dir*(item.getBoundingClientRect().width+18),behavior:reduce.matches?'instant':'smooth'});};
  document.querySelectorAll('.sarrows .ar').forEach(button=>button.addEventListener('click',()=>scrollRail(document.getElementById('bstore'),Number(button.dataset.d))));
  document.querySelectorAll('[data-rail]').forEach(button=>button.addEventListener('click',()=>scrollRail(document.getElementById('works'),Number(button.dataset.rail))));
  const workVideos=[...document.querySelectorAll('.work video')];
  const visibleWorks=new Set(),userPausedWorks=new WeakSet(),autoPausedWorks=new WeakSet();
  const pauseWork=video=>{if(video.paused)return;autoPausedWorks.add(video);video.pause();};
  const playVisibleWorks=()=>{if(document.hidden||reduce.matches)return;visibleWorks.forEach(video=>{if(!userPausedWorks.has(video))video.play().catch(()=>{});});};
  workVideos.forEach(video=>{video.addEventListener('pause',()=>{if(autoPausedWorks.has(video))autoPausedWorks.delete(video);else userPausedWorks.add(video);});video.addEventListener('play',()=>userPausedWorks.delete(video));});
  const workObserver=new IntersectionObserver(entries=>{entries.forEach(({target,intersectionRatio})=>{if(intersectionRatio>=.55)visibleWorks.add(target);else{visibleWorks.delete(target);pauseWork(target);}});playVisibleWorks();},{threshold:[0,.55]});
  workVideos.forEach(video=>workObserver.observe(video));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)workVideos.forEach(pauseWork);else playVisibleWorks();});
  reduce.addEventListener('change',()=>{if(reduce.matches)workVideos.forEach(pauseWork);else playVisibleWorks();});
  // Highlights carousel (Apple style): the active dot fills as a progress bar, and when it is full the
  // carousel glides to the next card. Click a dot or a neighbouring card to jump; play/pause toggles it.
  const hl=document.getElementById('bstore'),hlDots=document.getElementById('hl-dots'),hlPlay=document.getElementById('hl-play');
  if(hl&&hlDots&&hlPlay){
    const pager=hlPlay.closest('.hl-pager'),cards=[...hl.children],GLIDE_MS=1100;
    let current=0,playing=!reduce.matches,inView=false,gliding=false;
    pager.style.setProperty('--hl-dur','6s');
    const ICON_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.4"/><rect x="14" y="5" width="4" height="14" rx="1.4"/></svg>';
    const ICON_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.6v14.8a1 1 0 0 0 1.5.9l12-7.4a1 1 0 0 0 0-1.8l-12-7.4A1 1 0 0 0 7 4.6z"/></svg>';
    const dots=cards.map((card,i)=>{const d=document.createElement('button');d.type='button';d.setAttribute('aria-label','ไฮไลท์ที่ '+(i+1));d.addEventListener('click',()=>go(i));hlDots.appendChild(d);return d;});
    const paint=()=>{dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===current)));cards.forEach((c,i)=>c.classList.toggle('is-current',i===current));};
    const syncState=()=>{pager.classList.toggle('is-paused',!(playing&&inView&&!document.hidden));pager.classList.toggle('is-static',reduce.matches);};
    const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; // easeInOutCubic: slow start, slow finish
    let raf=0;
    const glideTo=(left)=>{
      cancelAnimationFrame(raf);
      if(reduce.matches){hl.scrollLeft=left;return;}
      const from=hl.scrollLeft,dist=left-from,t0=performance.now();
      gliding=true;hl.style.scrollSnapType='none';
      const step=now=>{const t=Math.min(1,(now-t0)/GLIDE_MS);hl.scrollLeft=from+dist*ease(t);if(t<1)raf=requestAnimationFrame(step);else{gliding=false;hl.style.scrollSnapType='';}};
      raf=requestAnimationFrame(step);
    };
    const centreOf=c=>{const cr=c.getBoundingClientRect(),hr=hl.getBoundingClientRect();return hl.scrollLeft+(cr.left-hr.left)-(hl.clientWidth-cr.width)/2;};
    const go=i=>{current=(i+cards.length)%cards.length;glideTo(centreOf(cards[current]));paint();};
    cards.forEach((card,i)=>card.addEventListener('click',()=>{if(i!==current)go(i);}));
    // when the active dot has filled up, move on (a 0.2s hold lets the full bar register)
    hlDots.addEventListener('animationend',e=>{if(e.animationName==='hl-fill'&&playing)setTimeout(()=>{if(playing)go(current+1);},200);});
    // manual swipe / trackpad scroll: keep the dots in step with the nearest card
    let settle=0;
    hl.addEventListener('scroll',()=>{if(gliding)return;clearTimeout(settle);settle=setTimeout(()=>{const hr=hl.getBoundingClientRect(),mid=hr.left+hl.clientWidth/2;let best=0,gap=Infinity;cards.forEach((c,i)=>{const r=c.getBoundingClientRect(),g=Math.abs(r.left+r.width/2-mid);if(g<gap){gap=g;best=i;}});if(best!==current){current=best;paint();}},90);},{passive:true});
    const setPlay=on=>{playing=on;hlPlay.setAttribute('aria-pressed',String(on));hlPlay.innerHTML=on?ICON_PAUSE:ICON_PLAY;hlPlay.setAttribute('aria-label',on?'หยุดเล่นอัตโนมัติ':'เล่นอัตโนมัติ');syncState();};
    hlPlay.addEventListener('click',()=>setPlay(!playing));
    new IntersectionObserver(es=>{inView=es.some(e=>e.isIntersecting);syncState();},{threshold:.4}).observe(hl);
    document.addEventListener('visibilitychange',syncState);
    setPlay(playing);paint();
  }
  // Portfolio Track hero (see hero-main.css): autoplaying clip, small file on phones.
  const hm=document.querySelector('.hm-media video');
  if(hm){hm.src=matchMedia('(max-width: 600px)').matches?'/vid/command-select-sm.mp4':'/vid/command-select.mp4';if(!reduce.matches)hm.play().catch(()=>{});}
  const hiddenNav=document.querySelector('.site-header.nav-hidden');
  if(hiddenNav){const sync=()=>hiddenNav.classList.toggle('nav-hidden',scrollY<40);sync();addEventListener('scroll',sync,{passive:true});}
  // The remaining hero-video wiring belongs to the original hero; skip it when that hero is replaced.
  if(!document.getElementById('heroVid')||!document.querySelector('.video-toggle'))return;
  const video=document.getElementById('heroVid'),toggle=document.querySelector('.video-toggle');let videoWanted=false,userPaused=false;
  const source=()=>{if(!video.getAttribute('src'))video.src=matchMedia('(max-width: 600px)').matches?'/vid/command-select-sm.mp4':'/vid/command-select.mp4';};
  const setToggle=()=>{toggle.setAttribute('aria-pressed',String(!video.paused));toggle.textContent=video.paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',video.paused?'เล่นวิดีโอผลงาน COMMAND SELECT':'หยุดวิดีโอผลงาน COMMAND SELECT');};
  toggle.addEventListener('click',async()=>{if(video.paused){videoWanted=true;userPaused=false;source();try{await video.play();}catch{}}else{videoWanted=false;userPaused=true;video.pause();}setToggle();});
  video.addEventListener('play',setToggle);video.addEventListener('pause',setToggle);
  new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting){video.pause();}else if(!reduce.matches && !matchMedia('(max-width: 600px)').matches && !userPaused){videoWanted=true;source();video.play().catch(()=>{});}else if(videoWanted){source();video.play().catch(()=>{});}}},{threshold:.3}).observe(video);
  reduce.addEventListener('change',()=>{if(reduce.matches){videoWanted=false;video.pause();}});
})();
