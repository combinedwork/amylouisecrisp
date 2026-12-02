/* About Me page: flip cards, recipe picker, social cards, photo viewer and contact form.
   Used by the static mock-up and the WordPress theme (which builds the page from Amy's editable blocks). */
(() => {
  const { $, $$, data: D, toast, swipe, esc, cardHTML, catUrl, inCat, syncFavs, reveal } = window.ALC;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- "Get to know me" flip cards ----------
     Amy writes these as a list: **Question** then the answer, e.g. "**🍪 My signature bake?** My cookies!" */
  $$('ul.about-facts').forEach(list => {
    const cards = [...list.children].map(li => {
      const strong = li.querySelector('strong, b');
      if (!strong) return '';
      let q = strong.textContent.trim();
      const a = li.innerHTML.replace(strong.outerHTML, '').trim();
      const m = q.match(/^(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*)\s*/u);
      const emoji = m ? m[1] : '✨'; if (m) q = q.slice(m[0].length);
      return `<li><button type="button" class="fact-card" aria-pressed="false">
        <span class="fc-inner">
          <span class="fc-face fc-front"><span class="fc-emoji" aria-hidden="true">${emoji}</span><span class="fc-q">${esc(q)}</span><span class="fc-hint">Tap to find out</span></span>
          <span class="fc-face fc-back"><span class="fc-a">${a}</span><span class="fc-hint">Tap to flip back</span></span>
        </span></button></li>`;
    }).join('');
    if (!cards) return;
    const ul = document.createElement('ul'); ul.className = 'facts-grid'; ul.innerHTML = cards;
    list.replaceWith(ul);
    if (!$('[data-flip-all]')) ul.insertAdjacentHTML('afterend', '<p class="flip-all-wrap"><button type="button" class="btn line" data-flip-all>Reveal them all</button></p>');
    ul.addEventListener('click', e => { const b = e.target.closest('.fact-card'); if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.classList.toggle('flipped', on); });
  });
  $$('[data-flip-all]').forEach(b => b.addEventListener('click', () => {
    const cards = $$('.fact-card'); const on = cards.some(c => c.getAttribute('aria-pressed') !== 'true');
    cards.forEach((c, i) => setTimeout(() => { c.setAttribute('aria-pressed', on); c.classList.toggle('flipped', on); }, reduce ? 0 : i * 90));
    b.textContent = on ? 'Flip them all back' : 'Reveal them all';
  }));

  /* ---------- "Where should I start?" recipe picker ---------- */
  $$('[data-about-picker]').forEach(box => {
    // data-about-picker="Name|Name|…" chooses the collections (in that order); empty = every collection with recipes
    const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '');
    const wanted = (box.dataset.aboutPicker || '').split('|').map(s => s.trim()).filter(Boolean);
    const cats = wanted.length
      ? wanted.map(w => D.categories.find(c => norm(c.name) === norm(w) || norm(c.slug) === norm(w))).filter(Boolean)
      : D.categories.filter(c => inCat(c.slug).length);
    if (!cats.length) { box.closest('.about-picker, section')?.setAttribute('hidden', ''); return; }
    box.innerHTML = `<div class="ap-top">
        <div class="ap-chips" role="group" aria-label="Pick a collection">${cats.map((c, i) => `<button type="button" class="pchip" data-slug="${esc(c.slug)}" aria-pressed="${i === 0}">${esc(c.name)}${inCat(c.slug).length ? `<span class="n">${inCat(c.slug).length}</span>` : ""}</button>`).join('')}</div>
        <button type="button" class="btn line surprise" data-surprise><span aria-hidden="true">🎲</span> Surprise me</button>
      </div>
      <div class="ap-out" aria-live="polite"></div>`;
    // WordPress pages don't have the "All recipes" link in the heading, so add it by the buttons
    if (!box.closest('section')?.querySelector('.sec-head .more')) box.querySelector('.ap-top').insertAdjacentHTML('beforeend', `<a class="more ap-all" href="${esc(window.ALC.links.recipes)}">All recipes →</a>`);
    const out = box.querySelector('.ap-out');
    const showCat = slug => {
      const c = cats.find(x => x.slug === slug); const list = inCat(slug).slice(0, 3);
      box.querySelectorAll('.pchip').forEach(b => b.setAttribute('aria-pressed', b.dataset.slug === slug));
      out.innerHTML = list.length
        ? `<div class="grid ap-grid">${list.map(r => cardHTML(r)).join('')}</div>
        <a class="more ap-more" href="${esc(catUrl(slug))}">See all ${esc(c.name)} →</a>`
        : `<div class="ap-soon"><span class="ap-soon-ico" aria-hidden="true">🍳</span><p><strong>${esc(c.name)} recipes are coming soon!</strong> ${esc(c.blurb || '')}</p>
        <a class="more ap-more" href="${esc(window.ALC.links.recipes)}">Browse all recipes →</a></div>`;
      syncFavs(); reveal(out);
    };
    box.addEventListener('click', e => {
      const chip = e.target.closest('.pchip'); if (chip) return showCat(chip.dataset.slug);
      if (!e.target.closest('[data-surprise]')) return;
      const r = D.recipes[Math.floor(Math.random() * D.recipes.length)];
      box.querySelectorAll('.pchip').forEach(b => b.setAttribute('aria-pressed', 'false'));
      out.innerHTML = `<div class="surprise-pick"><p class="surprise-label">Tonight, why not try…</p><div class="grid ap-grid">${cardHTML(r)}</div></div>`;
      syncFavs(); reveal(out);
    });
    showCat((cats.find(c => inCat(c.slug).length) || cats[0]).slug);
  });

  /* ---------- "Come and say hi" social cards (built from the footer's social links) ---------- */
  const social = {
    Instagram: { cta: 'Follow', note: 'Recipe reels & everyday family life' },
    TikTok: { cta: 'Follow', note: 'Quick recipe videos' },
    Facebook: { cta: 'Follow', note: 'Recipes & chat with the community' },
    YouTube: { cta: 'Subscribe', note: 'Full recipe videos' },
    Pinterest: { cta: 'Follow', note: 'Save recipes for later' },
    'My Amazon Storefront': { cta: 'Shop', note: 'My kitchen favourites', label: 'Amazon Storefront' },
  };
  const handle = (name, href) => { try { const u = new URL(href); const p = u.pathname.split('/').filter(Boolean)[0] || '';
    if (/instagram|tiktok|pinterest/.test(u.hostname) && p) return '@' + p.replace(/^@/, '');
  } catch (e) {} return name === 'My Amazon Storefront' ? 'amzn.to' : 'Amy Louise Crisp'; };
  $$('[data-about-socials]').forEach(box => {
    const links = $$('footer .socials a');
    if (!links.length) { box.closest('section, .about-social')?.setAttribute('hidden', ''); return; }
    box.innerHTML = `<ul class="social-cards">${links.map(a => { const name = a.getAttribute('aria-label') || ''; const s = social[name] || { cta: 'Visit', note: '' };
      return `<li><a class="social-card sc-${esc(name.split(' ').pop().toLowerCase())}" href="${esc(a.href)}" target="_blank" rel="${esc(a.rel)}">
        <span class="sc-icon">${a.innerHTML}</span>
        <span class="sc-text"><strong>${esc(s.label || name)}</strong><span>${esc(handle(name, a.href))}</span>${s.note ? `<em>${esc(s.note)}</em>` : ''}</span>
        <span class="sc-cta">${s.cta} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></span></a></li>`; }).join('')}</ul>`;
  });

  /* ---------- photo viewer for the "In my kitchen" gallery ---------- */
  const galleryImgs = $$('#gallery img, .about-gallery img');
  if (galleryImgs.length) {
    // WordPress gallery photos become buttons so they open with a keyboard too
    galleryImgs.forEach((img, i) => {
      let b = img.closest('button');
      if (!b) { b = document.createElement('button'); b.type = 'button'; img.parentNode.insertBefore(b, img); b.appendChild(img); }
      b.dataset.i = i; b.setAttribute('aria-label', 'View photo: ' + (img.alt || 'photo ' + (i + 1)));
    });
    let lb = $('#lightbox');
    if (!lb) {
      lb = document.createElement('div'); lb.className = 'lightbox'; lb.id = 'lightbox';
      lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
      lb.innerHTML = '<button class="close" id="lbClose" aria-label="Close">✕</button><button class="nav pv" id="lbPrev" aria-label="Previous photo">‹</button><img id="lbImg" src="' + galleryImgs[0].src + '" alt="' + esc(galleryImgs[0].alt) + '"><button class="nav nx" id="lbNext" aria-label="Next photo">›</button><p class="lb-count" id="lbCount" aria-live="polite"></p>';
      document.body.appendChild(lb);
    }
    if (!$('#lbCount')) lb.insertAdjacentHTML('beforeend', '<p class="lb-count" id="lbCount" aria-live="polite"></p>');
    let gi = 0, opener = null;
    const show = i => { gi = (i + galleryImgs.length) % galleryImgs.length; const im = galleryImgs[gi];
      $('#lbImg').src = im.currentSrc || im.src; $('#lbImg').alt = im.alt; $('#lbCount').textContent = (gi + 1) + ' / ' + galleryImgs.length; };
    const open = i => { opener = document.activeElement; show(i); lb.classList.add('open'); document.body.classList.add('lock'); $('#lbClose').focus(); };
    const close = () => { lb.classList.remove('open'); document.body.classList.remove('lock'); if (opener) opener.focus(); };
    galleryImgs.forEach(img => img.closest('button').addEventListener('click', e => open(+e.currentTarget.dataset.i)));
    $('#lbClose').onclick = close; $('#lbPrev').onclick = () => show(gi - 1); $('#lbNext').onclick = () => show(gi + 1);
    swipe(lb, () => show(gi + 1), () => show(gi - 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(gi - 1); if (e.key === 'ArrowRight') show(gi + 1);
      if (e.key === 'Tab') { const f = [...lb.querySelectorAll('button')]; const i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } });
  }

  /* ---------- "Say hello!" contact form ----------
     In WordPress the form is built here and sent to the website (saved in Messages and emailed to Amy).
     The static mock-up has the form in its HTML and just says thank you. */
  const CT = D.contact || {};
  $$('[data-contact-form]').forEach(box => {
    const reasons = CT.reasons || ['A question about a recipe', 'I made one of your recipes!', 'Recipe request', 'Just saying hi'];
    const privacy = (document.querySelector('footer a[href*="privacy"]') || {}).href || '';
    box.id = 'contactWrap';
    box.innerHTML = `<form id="contactForm" class="contact-form" novalidate>
      <div class="row">
        <label>Your name<input id="cName" name="name" autocomplete="name" maxlength="80" required></label>
        <label>Email<input id="cEmail" name="email" type="email" autocomplete="email" required></label>
      </div>
      <label>What’s it about?<select id="cReason" name="reason">${reasons.map(r => `<option>${esc(r)}</option>`).join('')}</select></label>
      <label>Message<textarea id="cMsg" name="message" maxlength="600" placeholder="Write your message…" required></textarea><span class="cnt" id="cCnt" aria-live="polite">0 / 600</span></label>
      <label class="hp" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label>
      <div class="err" id="cErr" role="alert"></div>
      <button class="btn dark" type="submit">Send message</button>
      ${privacy ? `<p class="form-note">I’ll only use your details to reply to you. <a href="${esc(privacy)}">Privacy policy</a></p>` : ''}
    </form>`;
  });
  const form = $('#contactForm');
  if (form) {
    const started = Date.now();
    $('#cMsg').oninput = e => { $('#cCnt').textContent = e.target.value.length + ' / 600'; e.target.classList.remove('bad'); };
    ['#cName', '#cEmail'].forEach(s => $(s).addEventListener('input', e => e.target.classList.remove('bad')));
    const thanks = first => {
      $('#contactWrap').innerHTML = `<div class="contact-form sent" tabindex="-1"><div class="big" aria-hidden="true">💌</div><h3 style="font-size:26px;margin:8px 0">Thanks, ${esc(first)}!</h3><p style="color:var(--muted);margin:0">Your message is on its way. I’ll get back to you as soon as I can.</p></div>`;
      $('#contactWrap .sent').focus(); toast('Message sent');
    };
    form.onsubmit = async e => {
      e.preventDefault();
      const n = $('#cName'), em = $('#cEmail'), m = $('#cMsg'); const bad = [];
      if (!n.value.trim()) bad.push([n, 'your name']);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) bad.push([em, 'a valid email']);
      if (m.value.trim().length < 5) bad.push([m, 'a message']);
      bad.forEach(([el]) => el.classList.add('bad'));
      if (bad.length) { $('#cErr').textContent = 'Please add ' + bad.map(b => b[1]).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'; bad[0][0].focus(); return; }
      $('#cErr').textContent = '';
      const first = n.value.trim().split(' ')[0];
      if (!CT.endpoint) { thanks(first); return; } // mock-up: nothing is sent anywhere
      const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const res = await fetch(CT.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: n.value.trim(), email: em.value.trim(), reason: $('#cReason').value, message: m.value.trim(),
            website: form.elements.website ? form.elements.website.value : '', t: Date.now() - started }) });
        const j = await res.json().catch(() => ({}));
        if (res.ok && j.ok) { thanks(first); return; }
        $('#cErr').textContent = j.message || 'Sorry, something went wrong. Please try again.';
      } catch (err) {
        $('#cErr').textContent = 'Sorry, your message couldn’t be sent. Please check your connection and try again.';
      }
      btn.disabled = false; btn.textContent = 'Send message';
    };
  }
  reveal();
})();
