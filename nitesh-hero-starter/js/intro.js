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
    <style>
      #portfolio-intro[data-scene="1"] .pi-drawing {
        position: fixed;
        left: 50%;
        bottom: 0;
        width: min(105dvh, 125vw);
        height: auto;
        aspect-ratio: 1280 / 1148;
        max-width: none;
        transform: translateX(-50%);
        margin: 0;
        pointer-events: none;
      }
      #portfolio-intro[data-scene="1"] .pi-drawing svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      #portfolio-intro[data-scene="1"] .pi-bottom {
        position: relative;
        z-index: 3;
      }
      @media (max-width: 640px) {
        #portfolio-intro[data-scene="1"] .pi-drawing {width: min(105dvh, 155vw);}
        #portfolio-intro[data-scene="1"] .pi-bottom {color: #f0f8f8;}
      }
    </style>
    <div class="pi-top"><span class="pi-brand">NITESH<span class="pi-accent">.</span></span><div class="pi-controls"><button class="pi-skip pi-exit" type="button">Skip intro →</button></div></div>
    <div class="pi-stage" aria-live="off">
      <div class="pi-scene pi-active" aria-hidden="true"><div class="pi-center">
        <div class="pi-frame"><div class="pi-big">${[...'HELLO.'].map((l,i)=>`<span class="pi-letter ${l==='.'?'pi-accent':''}" style="--i:${i}">${l}</span>`).join('')}</div><i class="pi-handle"></i><i class="pi-handle"></i><i class="pi-handle"></i><i class="pi-handle"></i></div>
      </div></div>
      <div class="pi-scene" aria-hidden="true"><div class="pi-center">
        <div class="pi-drawing">
          <svg viewBox="0 0 1280 1148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path class="pi-silhouette-fill" style="fill:#087f80;animation-delay:2.02s" d="M 615 25 C 639 19 646 32 660 34 Q 694 34 716 51 Q 722 58 726 62 C 754 72 766 88 787 101 Q 797 106 803 120 Q 826 136 820 154 L 814 170 Q 833 186 826 203 Q 819 226 808 250 L 788 320 Q 806 314 811 336 Q 816 350 811 371 L 804 399 Q 809 420 798 436 Q 793 443 782 444 Q 774 473 751 502 L 774 536 Q 789 556 810 564 Q 829 568 847 567 Q 870 570 884 588 Q 904 601 936 610 Q 986 624 1018 652 Q 1040 678 1059 717 L 1074 741 Q 1086 757 1078 776 Q 1098 789 1098 809 Q 1093 824 1104 836 L 1120 853 Q 1130 870 1117 885 L 1145 947 Q 1163 953 1154 978 L 1175 995 Q 1191 1010 1194 1044 L 1198 1090 Q 1183 1121 1153 1134 Q 1122 1147 1076 1148 L 202 1148 Q 155 1148 118 1134 Q 80 1119 70 1090 L 76 1044 Q 78 1011 99 996 L 112 982 Q 102 964 115 949 L 139 901 L 144 883 Q 133 867 146 847 L 167 828 Q 180 817 171 802 Q 160 783 169 762 L 189 740 Q 213 695 234 666 Q 263 629 315 612 L 360 593 Q 381 568 412 568 Q 442 566 467 551 Q 488 538 516 494 Q 498 470 491 445 Q 469 443 467 422 L 472 399 Q 460 374 465 350 Q 466 324 479 319 Q 482 317 491 322 L 476 256 Q 468 217 471 201 Q 476 182 487 171 Q 473 157 482 135 L 498 105 Q 504 84 525 67 Q 540 43 559 33 Q 567 46 573 45 Q 593 30 615 25 Z"/>
            <path class="pi-draw-path" style="stroke:#087f80;stroke-width:4;animation-duration:1.9s" pathLength="1" d="M 615 25 C 639 19 646 32 660 34 Q 694 34 716 51 Q 722 58 726 62 C 754 72 766 88 787 101 Q 797 106 803 120 Q 826 136 820 154 L 814 170 Q 833 186 826 203 Q 819 226 808 250 L 788 320 Q 806 314 811 336 Q 816 350 811 371 L 804 399 Q 809 420 798 436 Q 793 443 782 444 Q 774 473 751 502 L 774 536 Q 789 556 810 564 Q 829 568 847 567 Q 870 570 884 588 Q 904 601 936 610 Q 986 624 1018 652 Q 1040 678 1059 717 L 1074 741 Q 1086 757 1078 776 Q 1098 789 1098 809 Q 1093 824 1104 836 L 1120 853 Q 1130 870 1117 885 L 1145 947 Q 1163 953 1154 978 L 1175 995 Q 1191 1010 1194 1044 L 1198 1090 Q 1183 1121 1153 1134 Q 1122 1147 1076 1148 L 202 1148 Q 155 1148 118 1134 Q 80 1119 70 1090 L 76 1044 Q 78 1011 99 996 L 112 982 Q 102 964 115 949 L 139 901 L 144 883 Q 133 867 146 847 L 167 828 Q 180 817 171 802 Q 160 783 169 762 L 189 740 Q 213 695 234 666 Q 263 629 315 612 L 360 593 Q 381 568 412 568 Q 442 566 467 551 Q 488 538 516 494 Q 498 470 491 445 Q 469 443 467 422 L 472 399 Q 460 374 465 350 Q 466 324 479 319 Q 482 317 491 322 L 476 256 Q 468 217 471 201 Q 476 182 487 171 Q 473 157 482 135 L 498 105 Q 504 84 525 67 Q 540 43 559 33 Q 567 46 573 45 Q 593 30 615 25 Z"/>
            <g class="pi-anchor-points" fill="#f0f8f8" stroke="#087f80" stroke-width="2.5"><rect x="610" y="20" width="10" height="10" rx="1"/><rect x="711" y="46" width="10" height="10" rx="1"/><rect x="798" y="115" width="10" height="10" rx="1"/><rect x="821" y="198" width="10" height="10" rx="1"/><rect x="783" y="315" width="10" height="10" rx="1"/><rect x="806" y="366" width="10" height="10" rx="1"/><rect x="777" y="439" width="10" height="10" rx="1"/><rect x="746" y="497" width="10" height="10" rx="1"/><rect x="805" y="559" width="10" height="10" rx="1"/><rect x="879" y="583" width="10" height="10" rx="1"/><rect x="1013" y="647" width="10" height="10" rx="1"/><rect x="1069" y="736" width="10" height="10" rx="1"/><rect x="1115" y="848" width="10" height="10" rx="1"/><rect x="1149" y="973" width="10" height="10" rx="1"/><rect x="1193" y="1085" width="10" height="10" rx="1"/><rect x="1071" y="1143" width="10" height="10" rx="1"/><rect x="197" y="1143" width="10" height="10" rx="1"/><rect x="65" y="1085" width="10" height="10" rx="1"/><rect x="107" y="977" width="10" height="10" rx="1"/><rect x="139" y="878" width="10" height="10" rx="1"/><rect x="162" y="823" width="10" height="10" rx="1"/><rect x="184" y="735" width="10" height="10" rx="1"/><rect x="229" y="661" width="10" height="10" rx="1"/><rect x="310" y="607" width="10" height="10" rx="1"/><rect x="407" y="563" width="10" height="10" rx="1"/><rect x="462" y="546" width="10" height="10" rx="1"/><rect x="511" y="489" width="10" height="10" rx="1"/><rect x="486" y="440" width="10" height="10" rx="1"/><rect x="460" y="345" width="10" height="10" rx="1"/><rect x="486" y="317" width="10" height="10" rx="1"/><rect x="471" y="251" width="10" height="10" rx="1"/><rect x="482" y="166" width="10" height="10" rx="1"/><rect x="493" y="100" width="10" height="10" rx="1"/><rect x="554" y="28" width="10" height="10" rx="1"/></g>
            <g class="pi-pen" transform="translate(615 25)"><path d="M0 0 L14 -44 L50 -28 L27 2 Z" fill="#fff" stroke="#087f80" stroke-width="3"/><path d="M0 0 L24 -22" stroke="#087f80" stroke-width="3"/><circle cx="24" cy="-22" r="4" fill="#087f80"/></g>
          </svg>
        </div>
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
  // Try audible autoplay on every reload. Browser policies may require interaction.
  async function enableSound() {
    if (finished || waiting || !music.paused) return;
    waiting = true;
    muted = false;
    try {
      if (music.readyState > 0) {
        music.currentTime = Math.min(19, (performance.now() - startTime) / 1000);
      }
      await music.play();
      if (finished || muted) music.pause();
    } catch (_) {
      // If autoplay was blocked, a real pointer or keyboard interaction can retry.
    } finally {
      waiting = false;
    }
  }
  function trySound(event) {
    if (finished || !music.paused || waiting) return;
    if (event.type === 'keydown' && ['Escape','Tab'].includes(event.key)) return;
    if (event.target && event.target.closest && event.target.closest('.pi-exit')) return;
    enableSound();
  }
  function stopMusic() {
    muted = true;
    music.pause();
    document.removeEventListener('pointerdown', trySound);
    document.removeEventListener('keydown', trySound);
  }
  document.addEventListener('pointerdown', trySound);
  document.addEventListener('keydown', trySound);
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
    if (e.key === 'Tab') { e.preventDefault(); skip.focus(); }
  }
  skip.addEventListener('click',finish);
  document.addEventListener('keydown',onKey);
  startTimeline();
  enableSound();
})();
