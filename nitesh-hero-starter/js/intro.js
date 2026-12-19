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
        <div class="pi-drawing" style="width:min(65vh,84vw,620px);aspect-ratio:900/900">
          <svg viewBox="190 300 930 900" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
            <path class="pi-silhouette-fill" d="M 621 335 C 651 332 677 333 696 345 C 724 358 739 375 741 401 C 742 434 741 463 739 492 L 737 522 C 737 543 741 554 750 562 Q 768 562 778 578 C 796 595 816 604 847 609 C 890 617 921 631 946 657 Q 972 687 985 729 C 996 769 1003 802 1015 850 C 1030 901 1041 953 1056 1000 C 1069 1037 1084 1073 1083 1101 Q 1081 1130 1066 1152 L 1088 1171 L 334 1171 L 363 1148 L 359 1102 Q 355 1085 349 1082 C 334 1080 320 1051 308 1034 L 274 983 Q 250 958 240 927 C 228 903 229 880 236 856 Q 244 832 268 811 C 300 789 331 766 367 741 C 403 713 439 690 475 658 C 499 637 524 625 559 620 L 596 622 Q 607 618 617 608 L 601 596 C 577 596 563 587 556 573 Q 552 563 554 552 L 551 541 Q 543 534 541 525 L 543 516 L 535 509 Q 529 503 535 498 L 540 488 L 533 480 Q 524 476 529 469 L 542 450 Q 534 443 535 435 L 526 437 Q 526 450 522 457 C 507 442 504 422 508 405 Q 512 384 534 368 Q 553 352 578 344 Q 597 335 621 335 Z"/>
            <path class="pi-draw-path" pathLength="1" d="M 621 335 C 651 332 677 333 696 345 C 724 358 739 375 741 401 C 742 434 741 463 739 492 L 737 522 C 737 543 741 554 750 562 Q 768 562 778 578 C 796 595 816 604 847 609 C 890 617 921 631 946 657 Q 972 687 985 729 C 996 769 1003 802 1015 850 C 1030 901 1041 953 1056 1000 C 1069 1037 1084 1073 1083 1101 Q 1081 1130 1066 1152 L 1088 1171 L 334 1171 L 363 1148 L 359 1102 Q 355 1085 349 1082 C 334 1080 320 1051 308 1034 L 274 983 Q 250 958 240 927 C 228 903 229 880 236 856 Q 244 832 268 811 C 300 789 331 766 367 741 C 403 713 439 690 475 658 C 499 637 524 625 559 620 L 596 622 Q 607 618 617 608 L 601 596 C 577 596 563 587 556 573 Q 552 563 554 552 L 551 541 Q 543 534 541 525 L 543 516 L 535 509 Q 529 503 535 498 L 540 488 L 533 480 Q 524 476 529 469 L 542 450 Q 534 443 535 435 L 526 437 Q 526 450 522 457 C 507 442 504 422 508 405 Q 512 384 534 368 Q 553 352 578 344 Q 597 335 621 335 Z"/>
            <path class="pi-draw-detail" pathLength="1" d="M 526 437 Q 535 412 554 403 Q 574 413 596 399 Q 617 386 644 383 Q 661 394 675 407 L 680 445 Q 690 424 706 422 Q 727 428 722 450 Q 717 468 701 476 L 690 506 Q 683 537 659 562 Q 639 588 617 608 M 540 452 Q 554 444 572 451 M 548 465 L 563 466 M 552 495 Q 564 501 575 501 M 554 522 Q 569 526 586 521 M 565 547 Q 584 553 611 539 M 616 609 L 645 638 L 663 671 L 685 634 Q 728 609 753 577 M 663 671 Q 656 793 644 918 Q 642 1008 658 1086 M 475 658 Q 493 704 491 782 L 487 879 M 850 615 Q 828 666 845 739 L 873 855 M 240 927 Q 274 947 310 949 Q 345 955 379 985 L 463 1041 M 349 1082 Q 369 1041 404 1025 Q 436 1016 456 1045 L 473 1090 Q 484 1130 504 1152 M 504 1152 Q 553 1157 597 1171 M 1056 1000 Q 1014 1000 984 1029 Q 931 1080 873 1106 Q 827 1135 774 1158"/>
            <g class="pi-anchor-points" fill="white" stroke="#087f80" stroke-width="3"><rect x="615" y="329" width="12" height="12"/><rect x="735" y="395" width="12" height="12"/><rect x="731" y="516" width="12" height="12"/><rect x="772" y="572" width="12" height="12"/><rect x="940" y="651" width="12" height="12"/><rect x="1009" y="844" width="12" height="12"/><rect x="1077" y="1095" width="12" height="12"/><rect x="1082" y="1165" width="12" height="12"/><rect x="357" y="1142" width="12" height="12"/><rect x="343" y="1076" width="12" height="12"/><rect x="234" y="921" width="12" height="12"/><rect x="262" y="805" width="12" height="12"/><rect x="469" y="652" width="12" height="12"/><rect x="590" y="616" width="12" height="12"/><rect x="550" y="567" width="12" height="12"/><rect x="529" y="503" width="12" height="12"/><rect x="536" y="444" width="12" height="12"/><rect x="502" y="399" width="12" height="12"/><rect x="572" y="338" width="12" height="12"/></g>
            <g class="pi-pen" transform="translate(621 335)"><path d="M0 0 L15 -46 L51 -28 L27 2 Z" fill="#fff" stroke="#087f80" stroke-width="3"/><path d="M0 0 L24 -22" stroke="#087f80" stroke-width="3"/><circle cx="24" cy="-22" r="4" fill="#087f80"/></g>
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
