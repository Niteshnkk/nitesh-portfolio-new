(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.getElementById('portfolio-intro')) return;
  const overlay = document.createElement('div');
  overlay.id = 'portfolio-intro';
  overlay.dataset.scene = '0';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Nitesh portfolio introduction');
  overlay.innerHTML = `
    <div class="pi-top"><span class="pi-brand">NITESH<span class="pi-accent">.</span></span><div class="pi-controls"><button class="pi-sound pi-skip" type="button" aria-pressed="false">Play with sound</button><button class="pi-skip pi-exit" type="button">Skip intro →</button></div></div>
    <div class="pi-stage" aria-live="off">
      <div class="pi-scene pi-active" aria-hidden="true"><div class="pi-center">
        <div class="pi-frame"><div class="pi-big">${[...'HELLO.'].map((l,i)=>`<span class="pi-letter ${l==='.'?'pi-accent':''}" style="--i:${i}">${l}</span>`).join('')}</div><i class="pi-handle"></i><i class="pi-handle"></i><i class="pi-handle"></i><i class="pi-handle"></i></div>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <div class="pi-drawing">
          <svg viewBox="0 0 480 480" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
            <path class="pi-silhouette-fill" d="M 90 444 C 96 410 120 383 156 365 L 192 348 Q 207 337 208 309 Q 180 287 174 250 Q 154 249 151 222 Q 147 198 158 188 L 155 146 Q 159 115 178 99 L 170 86 Q 184 62 211 62 L 222 43 Q 246 51 265 42 Q 290 49 309 65 L 321 83 Q 341 98 342 130 L 334 188 Q 348 199 340 226 Q 335 247 324 253 Q 315 287 288 309 Q 289 337 305 348 L 344 365 Q 385 387 394 444 Z"/>
            <path class="pi-draw-path" pathLength="1" d="M 90 444 C 96 410 120 383 156 365 L 192 348 Q 207 337 208 309 Q 180 287 174 250 Q 154 249 151 222 Q 147 198 158 188 L 155 146 Q 159 115 178 99 L 170 86 Q 184 62 211 62 L 222 43 Q 246 51 265 42 Q 290 49 309 65 L 321 83 Q 341 98 342 130 L 334 188 Q 348 199 340 226 Q 335 247 324 253 Q 315 287 288 309 Q 289 337 305 348 L 344 365 Q 385 387 394 444 Z"/>
            <path class="pi-draw-detail" pathLength="1" d="M 176 144 Q 191 104 241 103 Q 273 106 318 89 M 180 192 Q 201 183 225 192 L 228 207 Q 217 228 192 217 Q 179 208 180 192 M 260 192 Q 285 181 311 192 L 308 211 Q 292 226 269 218 Z M 228 198 L 260 198 M 242 211 L 237 246 L 252 250 M 218 272 Q 245 285 268 271"/>
            <g class="pi-anchor-points" fill="white" stroke="#087f80" stroke-width="2"><rect x="152" y="141" width="8" height="8"/><rect x="207" y="58" width="8" height="8"/><rect x="261" y="38" width="8" height="8"/><rect x="338" y="125" width="8" height="8"/><rect x="320" y="249" width="8" height="8"/><rect x="284" y="305" width="8" height="8"/><rect x="188" y="344" width="8" height="8"/></g>
            <g class="pi-pen" transform="translate(90 444)"><path d="M0 0 L8 -25 L28 -15 L15 1 Z" fill="#fff" stroke="#087f80" stroke-width="2"/><path d="M0 0 L13 -12" stroke="#087f80" stroke-width="2"/><circle cx="13" cy="-12" r="2" fill="#087f80"/></g>
          </svg>
        </div>
        <p class="pi-kicker pi-role">Sketching an identity</p>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <div class="pi-avatar-frame"><div class="pi-avatar-mask"><span>N</span><img alt="" src="assets/profile.png"></div></div>
        <div class="pi-big pi-name">${[...'NITESH.'].map((l,i)=>`<span class="pi-letter ${l==='.'?'pi-accent':''}" style="--i:${i}">${l}</span>`).join('')}</div>
        <p class="pi-kicker pi-role">Product designer</p>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <p class="pi-kicker">Where creativity meets usability</p><div class="pi-skill">UI<span class="pi-accent">/</span>UX</div>
        <p class="pi-kicker pi-role">User interface · User experience</p>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <div class="pi-toggle"><div class="pi-knob"></div></div><p class="pi-kicker pi-role">Make ideas work</p>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <p class="pi-kicker">I design</p><div class="pi-skill-window"><div class="pi-skill-stack"><div>Mobile apps.</div><div>Websites.</div><div>Dashboards.</div></div></div>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <p class="pi-kicker">My design process</p><div class="pi-process"><span style="--i:0">Research</span><b>→</b><span style="--i:1">Wireframe</span><b>→</b><span style="--i:2">Design</span><b>→</b><span style="--i:3">Prototype</span></div>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center"><div class="pi-big pi-name">NITESH<span class="pi-accent">.</span></div><p class="pi-kicker pi-role">Product Designer · UI/UX</p><p class="pi-final-sub">Design with purpose. Not just pixels.</p></div></div>
    </div>
    <div class="pi-bottom"><span>Product designer</span><span>Portfolio</span></div><div class="pi-track"></div><div class="pi-progress"></div>`;
  const focusBefore = document.activeElement;
  const originalOverflow = document.body.style.overflow;
  const siblings = Array.from(document.body.children).filter(el => !el.matches('script,style,link'));
  const inertBefore = siblings.map(el => el.inert);
  const timers = [];
  let finished = false;
  const photo = overlay.querySelector('img');
  photo.addEventListener('error', () => photo.remove(), {once:true});
  if (photo.complete && !photo.naturalWidth) photo.remove();
  document.body.append(overlay);
  document.body.style.overflow = 'hidden';
  siblings.forEach(el => el.inert = true);
  const skip = overlay.querySelector('.pi-exit');
  const soundButton = overlay.querySelector('.pi-sound');
  const music = new Audio('assets/intro-theme.mp3');
  music.preload = 'auto';
  music.volume = 0.55;
  let muted = false;
  let waiting = false;
  let startTime = performance.now();
  const sequence = [[2000,1],[5000,2],[7400,3],[9400,4],[11300,5],[14300,6],[17300,7]];
  function startTimeline() {
    timers.forEach(clearTimeout);
    timers.length = 0;
    startTime = performance.now();
    const scenes=overlay.querySelectorAll('.pi-scene');
    scenes.forEach(scene=>scene.classList.remove('pi-active'));
    void overlay.offsetWidth;
    setScene(0);
    const progress = overlay.querySelector('.pi-progress');
    progress.style.animation = 'none';
    void progress.offsetWidth;
    progress.style.animation = '';
    sequence.forEach(([time,index])=>timers.push(setTimeout(()=>setScene(index),time)));
    timers.push(setTimeout(finish,19400));
  }
  function updateSound() {
    soundButton.textContent = waiting ? 'Starting sound…' : !music.paused ? 'Mute sound' : 'Play with sound';
    soundButton.setAttribute('aria-pressed',String(!music.paused));
  }
  async function enableSound(restart=false) {
    if(finished || waiting) return;
    waiting=true;
    muted=false;
    updateSound();
    try {
      if(restart) music.currentTime=0;
      else if(music.readyState>0) music.currentTime=Math.min(19, (performance.now()-startTime)/1000);
      await music.play();
      if(finished || muted){music.pause();return;}
      if(restart) startTimeline();
    } catch (_) {
      music.pause();
    } finally {waiting=false;updateSound();}
  }
  function stopMusic() {muted=true;music.pause();updateSound();}
  music.addEventListener('error',()=>{soundButton.textContent='Audio unavailable';soundButton.disabled=true;});
  soundButton.addEventListener('click',()=>{
    if(!music.paused || waiting){stopMusic();}else enableSound(true);
  });
  // Do not focus a button on pointer-only page loads; avoid a distracting focus ring.
  overlay.tabIndex=-1;
  overlay.focus({preventScroll:true});
  function setScene(index) {
    overlay.dataset.scene = String(index);
    if (index === 1) {
      const path=overlay.querySelector('.pi-draw-path');
      const pen=overlay.querySelector('.pi-pen');
      if(path && pen && typeof path.getTotalLength==='function'){
        const length=path.getTotalLength();
        const began=performance.now();
        const tick=now=>{
          if(finished || overlay.dataset.scene!=='1')return;
          const t=Math.min(1,(now-began)/1900);
          const pt=path.getPointAtLength(length*t);
          pen.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
          if(t<1)requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }
    overlay.querySelectorAll('.pi-scene').forEach((scene,i)=> scene.classList.toggle('pi-active',i===index));
  }
  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    overlay.classList.add('pi-closing');
    stopMusic();
    setTimeout(() => {
      overlay.remove();
      document.body.style.overflow = originalOverflow;
      siblings.forEach((el,i)=>el.inert=inertBefore[i]);
      if (focusBefore && focusBefore !== document.body) focusBefore.focus({preventScroll:true});
      document.removeEventListener('keydown', onKey);
    }, 760);
  }
  function onKey(e) {
    if (e.key === 'Escape') finish();
    if (e.key === 'Tab') { e.preventDefault(); (document.activeElement === skip ? soundButton : skip).focus(); }
  }
  skip.addEventListener('click',finish);
  document.addEventListener('keydown',onKey);
  startTimeline();
  enableSound(false);
})();
