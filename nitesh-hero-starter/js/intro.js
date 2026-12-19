(() => {
  'use strict';

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  const overlay = document.createElement('div');

  overlay.id = 'portfolio-intro';
  overlay.dataset.scene = '0';

  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute(
    'aria-label',
    'Nitesh portfolio introduction'
  );

  /* =========================
     INTRO HTML
  ========================= */

  overlay.innerHTML = `
    <div class="pi-top">

      <span class="pi-brand">
        NITESH<span class="pi-accent">.</span>
      </span>

      <button class="pi-skip" type="button">
        Skip intro →
      </button>

    </div>

    <div class="pi-stage" aria-live="off">

      <!-- SCENE 01: HELLO -->

      <div class="pi-scene pi-active" aria-hidden="true">

        <div class="pi-center">

          <div class="pi-frame">

            <div class="pi-big">

              ${[...'HELLO.'].map((l, i) => `
                <span 
                  class="pi-letter ${l === '.' ? 'pi-accent' : ''}" 
                  style="--i:${i}">
                  ${l}
                </span>
              `).join('')}

            </div>

            <i class="pi-handle"></i>
            <i class="pi-handle"></i>
            <i class="pi-handle"></i>
            <i class="pi-handle"></i>

          </div>

        </div>

      </div>


      <!-- SCENE 02: PROFILE -->

      <div class="pi-scene" aria-hidden="true">

        <div class="pi-center">

          <div class="pi-portrait">

            N

            <img 
              src="assets/profile.png" 
              alt=""
            >

          </div>

          <div class="pi-big pi-name">

            NITESH<span class="pi-accent">.</span>

          </div>

          <p class="pi-kicker pi-role">
            Product designer · UI/UX
          </p>

        </div>

      </div>


      <!-- SCENE 03: DESIGN SKILLS -->

      <div class="pi-scene" aria-hidden="true">

        <div class="pi-center">

          <p class="pi-kicker">
            What I design
          </p>

          <div class="pi-skill">
            UI/UX<span class="pi-accent">.</span>
          </div>

          <div class="pi-tags">

            <span style="--i:0">
              Mobile apps
            </span>

            <span style="--i:1">
              Websites
            </span>

            <span style="--i:2">
              Dashboards
            </span>

          </div>

        </div>

      </div>


      <!-- SCENE 04: FINAL MESSAGE -->

      <div class="pi-scene" aria-hidden="true">

        <div class="pi-center">

          <p class="pi-final">
            Design with purpose.
          </p>

          <p class="pi-final-sub">
            Not just pixels.
          </p>

        </div>

      </div>

    </div>


    <!-- INTRO FOOTER -->

    <div class="pi-bottom">

      <span>Product designer</span>

      <span>Portfolio</span>

    </div>

    <div class="pi-track"></div>

    <div class="pi-progress"></div>

  `;


  /* =========================
     INITIAL SETTINGS
  ========================= */

  const focusBefore = document.activeElement;

  const originalOverflow =
    document.body.style.overflow;

  const siblings = Array.from(
    document.body.children
  ).filter(
    el => !el.matches('script, style, link')
  );

  const inertBefore = siblings.map(
    el => el.inert
  );

  const timers = [];

  let finished = false;


  /* =========================
     PROFILE IMAGE FALLBACK
  ========================= */

  const photo = overlay.querySelector('img');

  photo.addEventListener('error', () => {
    photo.remove();
  }, { once: true });


  /* =========================
     SHOW INTRO
  ========================= */

  document.body.append(overlay);

  document.body.style.overflow = 'hidden';

  siblings.forEach(el => {
    el.inert = true;
  });

  const skip = overlay.querySelector('.pi-skip');

  skip.focus({
    preventScroll: true
  });


  /* =========================
     CHANGE ANIMATION SCENE
  ========================= */

  function setScene(index) {

    overlay.dataset.scene = String(index);

    overlay
      .querySelectorAll('.pi-scene')
      .forEach((scene, i) => {

        scene.classList.toggle(
          'pi-active',
          i === index
        );

      });

  }


  /* =========================
     FINISH INTRO
  ========================= */

  function finish() {

    if (finished) return;

    finished = true;

    timers.forEach(clearTimeout);

    overlay.classList.add('pi-closing');

    setTimeout(() => {

      overlay.remove();

      document.body.style.overflow =
        originalOverflow;

      siblings.forEach((el, i) => {
        el.inert = inertBefore[i];
      });

      if (
        focusBefore &&
        focusBefore !== document.body
      ) {

        focusBefore.focus({
          preventScroll: true
        });

      }

      document.removeEventListener(
        'keydown',
        onKey
      );

    }, 760);

  }


  /* =========================
     KEYBOARD CONTROLS
  ========================= */

  function onKey(e) {

    if (e.key === 'Escape') {
      finish();
    }

    if (e.key === 'Tab') {

      e.preventDefault();

      skip.focus();

    }

  }


  /* =========================
     SKIP INTRO BUTTON
  ========================= */

  skip.addEventListener('click', finish);

  document.addEventListener(
    'keydown',
    onKey
  );


  /* =========================
     ANIMATION TIMELINE
  ========================= */

  [
    [1500, 1],
    [3500, 2],
    [6000, 3]

  ].forEach(([time, index]) => {

    timers.push(

      setTimeout(() => {

        setScene(index);

      }, time)

    );

  });


  /* =========================
     INTRO END
  ========================= */

  timers.push(
    setTimeout(finish, 7800)
  );

})();