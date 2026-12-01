/* Amy's Kitchen entrance: an opening layer over the homepage, shown once per visit.
   Everything is real HTML and links; GSAP adds the choreography when it's available. */
(() => {
  const root = document.documentElement;
  const E = document.getElementById('alc-entrance');
  if (!E) return;
  if (!root.classList.contains('alc-ent-on')) { E.remove(); const d = document.querySelector('.e-door'); if (d) d.remove(); return; }
  const $ = (s, r = E) => r.querySelector(s), $$ = (s, r = E) => [...r.querySelectorAll(s)];
  const door = document.querySelector('.e-door');
  const reduced = root.classList.contains('alc-ent-reduced');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const phone = () => innerWidth <= 760;
  const G = window.gsap;
  const remember = () => { try { sessionStorage.setItem('alc-entered', '1'); } catch (e) {} };
  E.classList.add(reduced ? 'reduced' : 'motion');

  // the website underneath can't be reached by keyboard or screen reader while the entrance is open
  const behind = [...document.body.children].filter(n => n !== E && n !== door && n.tagName !== 'SCRIPT' && !n.inert);
  behind.forEach(n => { n.inert = true; });

  /* ---------- flour in the sunlight ---------- */
  function flour(canvas, opts = {}) {
    if (!canvas) return { start() {}, stop() {} };
    const ctx = canvas.getContext('2d'); let W = 0, H = 0, parts = [], raf = 0, running = false; const mouse = { x: -9999, y: -9999 };
    const mk = (any) => { const z = Math.random(); return { x: Math.random() * W, y: any ? Math.random() * H : H + 10, z, r: .5 + z * (opts.big || 2.2), vx: (Math.random() - .5) * .15, vy: -(.06 + z * .32), a: .25 + z * .55, t: Math.random() * 6.28 }; };
    const size = () => { const dpr = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round(Math.min(160, (W * H) / (phone() ? 9000 : 11000)) * (opts.density || 1)) }, () => mk(true)); };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.t += .01; p.x += p.vx + Math.sin(p.t) * .12 * (p.z + .3); p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 14400) { const f = (1 - Math.sqrt(d2) / 120) * 1.6 * (p.z + .2); p.x += dx / 60 * f; p.y += dy / 60 * f; }
        if (p.y < -10 || p.x < -20 || p.x > W + 20) Object.assign(p, mk(false), { x: Math.random() * W });
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.4); g.addColorStop(0, `rgba(255,252,244,${p.a})`); g.addColorStop(1, 'rgba(255,252,244,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 2.4, 0, 6.283); ctx.fill();
      }
      if (running) raf = requestAnimationFrame(draw);
    };
    size(); addEventListener('resize', () => { size(); if (!running) draw(); });
    canvas.parentElement.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
    canvas.parentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    return { start() { if (running) return; if (reduced) { draw(); return; } running = true; draw(); }, stop() { running = false; cancelAnimationFrame(raf); } };
  }
  const hero = $('.e-hero');
  const heroFlour = flour($('.e-flour'), { density: phone() ? .6 : 1 });
  const heroIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? heroFlour.start() : heroFlour.stop()), { root: E });
  heroIO.observe(hero);
  const onVis = () => document.hidden ? heroFlour.stop() : heroFlour.start();
  document.addEventListener('visibilitychange', onVis);

  /* ---------- gentle kitchen sounds (made in the browser, off until asked for) ---------- */
  const sound = (() => {
    let ac = null, master = null, on = false, timer = 0;
    const build = () => {
      ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
      const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = last * 3.2; }
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
      const g = ac.createGain(); g.gain.value = .5; const lfo = ac.createOscillator(); lfo.frequency.value = .15; const lg = ac.createGain(); lg.gain.value = .18; lfo.connect(lg).connect(g.gain); lfo.start();
      src.connect(lp).connect(g).connect(master); src.start();
    };
    const tink = (f = 1800, v = .05) => { if (!on || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .9); o.connect(g).connect(master); o.start(t); o.stop(t + 1); };
    const loop = () => { tink(1400 + Math.random() * 1200, .02 + Math.random() * .02); timer = setTimeout(loop, 3500 + Math.random() * 6000); };
    return {
      tink,
      toggle() { try { if (!ac) build(); on = !on; ac.resume(); master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(on ? .55 : 0, ac.currentTime + .6); clearTimeout(timer); if (on) timer = setTimeout(loop, 1200); } catch (e) { on = false; } return on; },
      stop() { clearTimeout(timer); if (ac) { try { master.gain.linearRampToValueAtTime(0, ac.currentTime + .4); setTimeout(() => ac.close(), 600); } catch (e) {} } on = false; }
    };
  })();
  const soundBtn = $('.e-sound');
  soundBtn.addEventListener('click', () => { const on = sound.toggle(); soundBtn.setAttribute('aria-pressed', on); $('.e-sr', soundBtn).textContent = on ? 'Kitchen sounds on' : 'Kitchen sounds'; });

  /* ---------- ingredient messages ---------- */
  const tip = $('.e-tip'); let tipFor = null, lastPointer = 'mouse';
  const showTip = (el) => {
    tipFor = el; $$('a.e-ing.is-on').forEach(b => b !== el && b.classList.remove('is-on')); el.classList.add('is-on');
    tip.textContent = el.dataset.tip;
    const r = el.getBoundingClientRect(), tw = tip.offsetWidth || 200;
    let x = r.left + r.width * .7, y = r.top - 46; if (x + tw > innerWidth - 10) x = innerWidth - tw - 10; if (y < 70) y = r.bottom + 10;
    tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.classList.add('show');
    if (G && !reduced) G.fromTo(el.querySelector('svg, img'), { scale: 1 }, { scale: 1.18, duration: .35, yoyo: true, repeat: 1, ease: 'power2.out' });
    sound.tink(1500 + Math.random() * 600);
  };
  const hideTip = (el) => { if (el && tipFor !== el) return; tip.classList.remove('show'); $$('a.e-ing.is-on').forEach(b => b.classList.remove('is-on')); tipFor = null; };
  E.addEventListener('pointerdown', e => { lastPointer = e.pointerType; if (!e.target.closest('a.e-ing')) hideTip(); }, { capture: true, passive: true });
  $$('a.e-hot').forEach(b => {
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showTip(b); });
    b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hideTip(b); });
    b.addEventListener('focus', () => showTip(b)); b.addEventListener('blur', () => hideTip(b));
    // on touch screens the first tap reveals the message, the second follows the link
    b.addEventListener('click', e => { if (lastPointer !== 'mouse' && !b.classList.contains('is-on')) { e.preventDefault(); e.stopPropagation(); showTip(b); } }, true);
  });
  E.addEventListener('scroll', () => hideTip(), { passive: true });

  /* ---------- leaving: the door opens onto the website ---------- */
  let leaving = false, cursorEl = null;
  const restore = () => { behind.forEach(n => { n.inert = false; }); };
  const cleanUp = () => {
    heroFlour.stop(); heroIO.disconnect(); document.removeEventListener('visibilitychange', onVis); sound.stop();
    root.classList.remove('alc-ent-on', 'alc-ent-reduced'); restore(); E.remove(); if (cursorEl) cursorEl.remove();
    const main = document.getElementById('main') || document.querySelector('main');
    if (main) { if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1'); main.focus({ preventScroll: true }); }
    window.scrollTo(0, 0);
  };
  function leave(url, e) {
    remember(); if (leaving) return; leaving = true; E.classList.add('closing');
    const home = !url;
    if (reduced || !G) { if (home) { cleanUp(); door.remove(); } else location.href = url; return; }
    const x = e && e.clientX ? e.clientX : innerWidth / 2, y = e && e.clientY ? e.clientY : innerHeight / 2;
    door.style.setProperty('--dx', x + 'px'); door.style.setProperty('--dy', y + 'px');
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const tl = G.timeline();
    $$('.e-ing').forEach(el => { const r = el.getBoundingClientRect(); const dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy, m = Math.hypot(dx, dy) || 1;
      tl.to(el, { x: `+=${dx / m * innerWidth * .6}`, y: `+=${dy / m * innerHeight * .6}`, rotation: `+=${dx > 0 ? 60 : -60}`, opacity: 0, duration: .7, ease: 'power3.in' }, 0); });
    tl.to($('.e-amy'), { scale: 1.06, opacity: .25, filter: 'blur(6px)', duration: .7, ease: 'power2.in' }, 0)
      .to($$('.e-copy, .e-m-head, .e-plates, .e-m-ctas, .e-note, .e-stamp'), { opacity: 0, y: -20, duration: .4, ease: 'power2.in' }, 0)
      .set(door, { visibility: 'visible' }, .1)
      .fromTo('.e-door-blob', { scale: 0, rotation: -20 }, { scale: 1, rotation: 0, duration: .75, ease: 'power3.inOut' }, .1)
      .fromTo('.e-door-mark', { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2)' }, .55);
    if (home) {
      // open the door onto the homepage underneath
      tl.add(cleanUp, .9)
        .to('.e-door-mark', { opacity: 0, scale: 1.2, duration: .3 }, .95)
        .to('.e-door-blob', { scale: 1.15, opacity: 0, duration: .6, ease: 'power2.out' }, 1)
        .add(() => door.remove());
    } else tl.add(() => { location.href = url; }, .9);
    sound.tink(1200, .05);
  }
  E.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
    if (a.getAttribute('href').charAt(0) === '#') return;          // in-page jumps (scroll cue)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) { remember(); return; }
    e.preventDefault(); leave(a.hasAttribute('data-home') ? null : a.href, e);
  });
  addEventListener('pageshow', ev => { if (ev.persisted && leaving) location.reload(); });

  /* ---------- without GSAP: everything visible, no choreography ---------- */
  const finishIntro = () => { E.classList.remove('playing'); };
  if (!G) { E.classList.add('no-intro'); return; }

  /* magnetic buttons */
  if (fine && !reduced) $$('.e-magnetic, .e-tool').forEach(b => {
    const lab = b.querySelector('.e-cta-label');
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(), mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
      G.to(b, { x: mx * .28, y: my * .38, duration: .4, ease: 'power3.out' }); if (lab) G.to(lab, { x: mx * .08, y: my * .1, duration: .4 });
      b.style.setProperty('--fx', (e.clientX - r.left) + 'px'); b.style.setProperty('--fy', (e.clientY - r.top) + 'px'); });
    b.addEventListener('pointerleave', () => { G.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1, .4)' }); if (lab) G.to(lab, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1, .4)' }); });
  });
  /* pink cursor accent on interactive things */
  if (fine && !reduced) {
    cursorEl = document.createElement('div'); cursorEl.className = 'e-cursor'; E.appendChild(cursorEl); E.classList.add('has-cursor');
    const qx = G.quickTo(cursorEl, 'x', { duration: .25, ease: 'power3' }), qy = G.quickTo(cursorEl, 'y', { duration: .25, ease: 'power3' });
    E.addEventListener('pointermove', e => { qx(e.clientX); qy(e.clientY); const hot = e.target.closest('.e-hot, .e-plate, .e-cta, .e-cta-line, .e-tool, .e-logo');
      cursorEl.classList.toggle('on', !!hot); cursorEl.classList.toggle('big', !!(hot && hot.matches('.e-plate, .e-hot'))); }, { passive: true });
  }
  /* depth parallax, and ingredients drifting away from the pointer */
  const layers = $$('.e-hero .e-layer').map(el => ({ el, d: +el.dataset.depth || .3, qx: G.quickTo(el, 'x', { duration: 1.1, ease: 'power3' }), qy: G.quickTo(el, 'y', { duration: 1.1, ease: 'power3' }), c: null }));
  const amyImg = $('.e-amy-img'); let px = 0, py = 0, ptr = null;
  const measure = () => layers.forEach(l => { const r = l.el.getBoundingClientRect(); l.c = { x: r.left + r.width / 2 - (G.getProperty(l.el, 'x') || 0), y: r.top + r.height / 2 + E.scrollTop - (G.getProperty(l.el, 'y') || 0) }; });
  const update = () => {
    const amp = phone() ? 14 : 46;
    layers.forEach(l => { let x = -px * l.d * amp, y = -py * l.d * amp * .6;
      if (ptr && l.el.classList.contains('e-ing') && l.c) { const dx = l.c.x + x - ptr.x, dy = l.c.y - E.scrollTop + y - ptr.y, d = Math.hypot(dx, dy) || 1;
        if (d < 170) { const f = (1 - d / 170) * 46 * l.d; x += dx / d * f; y += dy / d * f; } }
      l.qx(x); l.qy(y); });
    if (amyImg) amyImg.style.filter = `drop-shadow(${(-px * 22).toFixed(1)}px ${(40 - py * 10).toFixed(1)}px 50px rgba(63,89,77,.24))`;
  };
  if (!reduced) {
    hero.addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; ptr = { x: e.clientX, y: e.clientY }; update(); }, { passive: true });
    hero.addEventListener('pointerleave', () => { ptr = null; px = py = 0; update(); });
    let mt = 0; addEventListener('resize', () => { clearTimeout(mt); mt = setTimeout(measure, 200); });
  }
  let floating = false;
  const startFloat = () => { if (floating || reduced) return; floating = true;
    $$('.e-ing svg, .e-ing img').forEach((s, i) => G.to(s, { y: G.utils.random(-14, 14), rotation: G.utils.random(-12, 12), duration: G.utils.random(3, 5.5), ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .15 }));
    G.to(amyImg, { y: -6, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 }); };

  /* plates: steam and a shimmer on hover; they rise into view */
  const ripple = $('.e-ripple-map');
  $$('.e-plate').forEach(p => {
    const on = () => { if (reduced) return; p.classList.add('ripple'); G.fromTo(ripple, { attr: { scale: 0 } }, { attr: { scale: 14 }, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut', onComplete: () => p.classList.remove('ripple') }); sound.tink(1700 + Math.random() * 500, .03); };
    p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); }); p.addEventListener('focus', on);
  });
  if (!reduced) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
      G.fromTo($$('.e-plate', e.target), { y: 70, opacity: 0, rotation: (i) => (i % 2 ? 4 : -4) }, { y: 0, opacity: 1, rotation: 0, duration: 1, stagger: .08, ease: 'power3.out' });
      G.fromTo($$('.e-m-head > *', e.target), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .08, ease: 'power3.out' }); }), { root: E, threshold: .12 });
    io.observe($('.e-moods'));
  }

  /* the hero coming to life */
  const heroIn = (fast) => {
    const s = fast ? .55 : 1;
    const tl = G.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => { measure(); startFloat(); } });
    tl.fromTo($('.e-amy'), { y: 90, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: 1.3 * s }, 0)
      .fromTo($('.e-backword span'), { xPercent: 12, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.6 * s }, 0)
      .fromTo($('.e-copy .e-eyebrow'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .7 * s }, .15 * s)
      .fromTo($$('.e-title .w'), { yPercent: 110, rotation: 4 }, { yPercent: 0, rotation: 0, duration: 1 * s, stagger: .08 * s }, .2 * s)
      .fromTo($('.e-title em'), { '--u': 0 }, { '--u': 1, duration: .6 }, .9 * s)
      .fromTo($$('.e-sub, .e-ctas'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8 * s, stagger: .1 }, .6 * s)
      .fromTo($('.e-stamp'), { scale: 0, rotation: -90, opacity: 1 }, { scale: 1, rotation: 0, duration: .9 * s, ease: 'back.out(1.6)' }, .9 * s)
      .fromTo($('.e-note'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5 * s }, 1.1 * s)
      .to($('.e-note path'), { strokeDashoffset: 0, duration: .9 * s, ease: 'power2.inOut' }, 1.2 * s)
      .fromTo($('.e-scroll-cue'), { opacity: 0 }, { opacity: 1, duration: .6 }, 1.4 * s);
    $$('.e-hero .e-ing').forEach((el, i) => { const r = el.getBoundingClientRect(), dx = r.left + r.width / 2 - innerWidth / 2, dy = r.top + r.height / 2 - innerHeight / 2;
      tl.fromTo(el.querySelector('svg, img'), { x: dx * .9, y: dy * .9 - 60, rotation: G.utils.random(-120, 120), opacity: 0, scale: .6 },
        { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1, duration: 1.4 * s, ease: 'expo.out', clearProps: 'x,scale,opacity' }, (.25 + i * .045) * s); });
    return tl;
  };

  if (!reduced) {
    E.classList.add('intro', 'playing');
    const opening = $('.e-opening'); const opFlour = flour($('.e-op-flour'), { density: 1.2, big: 2.8 }); opFlour.start();
    G.set($$('.e-hero .e-ing svg, .e-hero .e-ing img, .e-amy, .e-copy > *, .e-stamp, .e-note'), { opacity: 0 });
    const tl = G.timeline({ onComplete: () => { opFlour.stop(); opening.remove(); finishIntro(); } });
    tl.to($('.e-op-name img'), { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power2.inOut' }, .3)
      .fromTo($('.e-op-name img'), { y: 16, scale: .98 }, { y: 0, scale: 1, duration: 1.6, ease: 'power3.out' }, .3)
      .to($$('.e-op-line span'), { opacity: 1, y: 0, duration: .7, stagger: .32, ease: 'power3.out' }, 1.1)
      .to($('.e-op-centre'), { y: -30, opacity: 0, duration: .6, ease: 'power2.in' }, 2.75)
      .fromTo(opening, { clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 62% 58%)', duration: 1.1, ease: 'power3.inOut' }, 3.05)
      .add(() => { G.set($$('.e-copy > *'), { opacity: 1 }); heroIn(false); }, 3.2);
    const skip = () => { if (!E.classList.contains('playing')) return; tl.progress(1); G.globalTimeline.getChildren(false, true, true).forEach(t => t !== tl && t.repeat() !== -1 && t.progress(1)); };
    $('.e-skip').addEventListener('click', skip);
    opening.addEventListener('click', skip);
    addEventListener('keydown', e => { if (e.key !== 'Escape' || leaving || !document.contains(E)) return; if (E.classList.contains('playing')) skip(); else leave(null); });
  } else {
    E.classList.add('no-intro'); const op = $('.e-opening'); if (op) op.remove(); measure();
    addEventListener('keydown', e => { if (e.key === 'Escape' && !leaving && document.contains(E)) leave(null); });
  }
  remember();
})();
