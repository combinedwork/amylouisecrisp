(() => {
  const { $, $$, data: D, links: L, cat, catUrl, inCat, cardHTML, soonCard, renderRecipe, esc, syncFavs, reveal, favs, toggleFav, onFavs, yieldText } = window.ALC;
  // WordPress tells us which recipe this page is; the static mock-up uses ?r=slug
  const slug = D.current || new URLSearchParams(location.search).get('r');
  const r = D.recipes.find(x => x.slug === slug) || D.recipes[0];
  if (!r) return;
  const c = cat(r.categories[0]) || { slug: '', name: 'Recipes' };
  const tagUrl = t => L.recipes + '#tag=' + encodeURIComponent(t.toLowerCase().replace(/\s+/g, '-'));

  if (!D.current) {
    document.title = r.title + ' · Amy Louise Crisp';
    // this recipe's own description, link and photo for Google and social sharing
    const setMeta = (sel, attr, val) => { const m = document.querySelector(sel); if (m && val) m.setAttribute(attr, val); };
    const here = new URL('recipe.html?r=' + encodeURIComponent(r.slug), (document.querySelector('link[rel=canonical]') || {}).href || location.href).href;
    setMeta('meta[name="description"]', 'content', r.summary);
    setMeta('meta[property="og:description"]', 'content', r.summary);
    setMeta('meta[property="og:title"]', 'content', document.title);
    setMeta('link[rel=canonical]', 'href', here);
    setMeta('meta[property="og:url"]', 'content', here);
    if (r.image) setMeta('meta[property="og:image"]', 'content', new URL(r.image, here).href);
    $('#crumbs').innerHTML = `<a href="${L.home}">Home</a> / <a href="${L.recipes}">Recipes</a> / <a href="${catUrl(c.slug)}">${esc(c.name)}</a> / <span>${esc(r.title)}</span>`;
  }

  /* ---------- title, Amy's introduction, "Jump to recipe" ---------- */
  const intro = r.intro && r.intro.length ? r.intro : [r.summary];
  const head = $('#recHead');
  if (head) {
    head.innerHTML = `<div class="wrap rec-head-inner">
      <span class="eyebrow">${esc(r.categories.map(k => (cat(k) || {}).name).filter(Boolean).join(' · ') || 'Recipe')}</span>
      <h1>${esc(r.title)}</h1>
      <p class="rec-head-meta">${esc(yieldText(r))} · Prep ${esc(r.prepLabel || r.prep + ' mins')} · Cook ${esc(r.cookLabel || r.cook + ' mins')}</p>
      <div class="rec-intro">${intro.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="rec-head-actions">
        <a href="#recipe" class="btn jump-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>Jump to recipe</a>
        ${r.video ? `<a href="#recipe" class="btn line" data-open-tab="video"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>Watch the video</a>` : ''}
        <button type="button" class="btn line head-save">♡ Save</button>
      </div>
      ${r.tags && r.tags.length ? `<ul class="tag-chips" aria-label="Recipe tags">${r.tags.map(t => `<li><a href="${esc(tagUrl(t))}">${esc(t)}</a></li>`).join('')}</ul>` : ''}
    </div>`;
    const hs = head.querySelector('.head-save'); const sync = () => { hs.textContent = favs.has(r.slug) ? '♥ Saved' : '♡ Save'; };
    hs.onclick = () => toggleFav(r.slug); onFavs(sync); sync();
  }

  renderRecipe($('#recipe'), r, { h1: !head, eyebrow: head ? 'The recipe' : '' });
  $$('[data-open-tab]').forEach(a => a.addEventListener('click', () => { const t = $(`#recipe [data-tab="${a.dataset.openTab}"]`); if (t) t.click(); }));

  /* ---------- recipe at a glance + Amy's notes (substitutions, storage, FAQs…) ---------- */
  const glance = $('#glance');
  if (glance) {
    const rows = (r.facts || []).slice();
    if (r.tags && r.tags.length) rows.push(['Good to know', r.tags.join(' · ')]);
    glance.innerHTML = rows.length ? `<h2>Recipe at a glance</h2><dl>${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '';
    glance.hidden = !rows.length;
  }
  const art = $('#article');
  // In WordPress this is Amy's own writing from the recipe editor, already on the page
  if (art && !art.innerHTML.trim() && r.article) art.innerHTML = r.article;
  if (art) art.hidden = !art.innerHTML.trim();

  // More from the same collection, topped up with "coming soon" cards
  const others = D.recipes.filter(x => x !== r && x.categories.some(k => r.categories.includes(k))).slice(0, 4);
  const extra = D.recipes.filter(x => x !== r && !others.includes(x)).slice(0, Math.max(0, 4 - others.length));
  const fill = D.categories.filter(k => k.group === 'main' && !inCat(k.slug).length).slice(0, Math.max(0, 4 - others.length - extra.length));
  $('#moreTitle').textContent = others.length ? 'More ' + c.name : 'More recipes';
  $('#moreLink').href = others.length && c.slug ? catUrl(c.slug) : L.recipes;
  $('#moreGrid').innerHTML = others.concat(extra).map(x => cardHTML(x, 'reveal')).join('') + fill.map(k => soonCard(k, 'reveal')).join('');
  if (!others.length && !extra.length && !fill.length) $('#more').hidden = true;
  syncFavs(); reveal();

  // Recipe details for Google. In WordPress the plugin prints this on the page instead.
  if (D.current) return;
  const iso = m => 'PT' + m + 'M';
  const abs = u => new URL(u, location.href).href;
  const ld = { '@context': 'https://schema.org', '@type': 'Recipe', name: r.title, description: r.summary,
    author: { '@type': 'Person', name: 'Amy Louise Crisp' },
    prepTime: iso(r.prep), cookTime: iso(r.cook), totalTime: iso(r.prep + r.cook), recipeYield: yieldText(r).replace(/^(Serves|Makes) /, ''),
    recipeCategory: (r.facts || []).filter(f => f[0] === 'Meal type').map(f => f[1]).concat(r.categories.map(k => (cat(k) || {}).name)).filter(Boolean),
    recipeIngredient: r.ingredients.flatMap(g => g.items.map(it => (window.ALC.amount(it[0], it[1], r.serves, r.serves, it[3]) + it[2]).trim())),
    recipeInstructions: r.method.map(t => ({ '@type': 'HowToStep', text: t })) };
  const cuisine = (r.facts || []).find(f => f[0] === 'Cuisine'); if (cuisine) ld.recipeCuisine = cuisine[1];
  if (r.tags && r.tags.length) ld.keywords = r.tags.join(', ');
  if (r.image) ld.image = [abs(r.image)];
  if (r.video) ld.video = { '@type': 'VideoObject', name: r.video.title, description: r.summary, embedUrl: 'https://www.youtube.com/embed/' + r.video.youtube,
    thumbnailUrl: r.image ? abs(r.image) : 'https://i.ytimg.com/vi/' + r.video.youtube + '/hqdefault.jpg' };
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
})();
