/* =====================================================================
   FONCTIONNEMENT DU SITE
   Ce fichier n'a normalement pas besoin d'être modifié :
   le contenu se change dans data.js.
   ===================================================================== */
{
  const S = window.SITE;
  const P = S.profile;
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const fmt = d => { const [y, m] = String(d).split('-'); return m ? `${MONTHS[+m - 1]} ${y}` : y; };
  const key = d => { const [y, m] = String(d).split('-'); return +y * 100 + (m ? +m : 13); };
  const items = [...S.contributions].sort((a, b) => key(b.date) - key(a.date));
  const paged = items.filter(c => !c.direct);           // contributions qui ont leur propre page
  const typeName = (t, plural) => (S.types[t] || [t, t])[plural ? 1 : 0];
  const order = Object.keys(S.types);
  const count = t => items.filter(c => c.type === t).length;
  const present = order.filter(count);
  const ext = u => String(u).startsWith('#') ? '' : ' rel="noopener"';
  const state = { type: 'all', lang: 'all', tag: null, kind: 'all' };

  /* ---------- pièces communes ---------- */
  const shortVenue = v => String(v).split(/[(,/]/)[0].trim();
  // boutons : site de la revue ou du média d'abord (bleu), puis HAL (blanc), puis liens internes
  const isHal = u => /hal\.science|hal-lara|archives-ouvertes/.test(u);
  const rank = l => l.url[0] === '#' ? 2 : isHal(l.url) ? 1 : 0;
  const orderLinks = ls => [...ls].sort((a, b) => rank(a) - rank(b));
  const href = c => c.direct ? c.links[0].url : '#p-' + c.id;
  const pic = c => c.img
    ? `<div class="ph"><img src="${esc(c.img)}" alt="" loading="lazy"></div>`
    : `<div class="ph gen"><span>${esc(typeName(c.type))}</span><b>${esc(shortVenue(c.venue))}</b></div>`;
  const langTag = c => c.lang === 'FR'
    ? '<span class="lang fr" title="Full text in French">In French</span>'
    : '<span class="lang" title="Language">EN</span>';
  const meta = c => `<span class="type">${esc(typeName(c.type))}</span>${langTag(c)}<span>${esc(fmt(c.date))}</span>${c.status ? `<span class="soon">${esc(c.status)}</span>` : ''}`;
  const card = c => `<a class="card" href="${esc(href(c))}"${c.direct ? ' rel="noopener"' : ''}>${pic(c)}
      <div class="bd"><div class="meta">${meta(c)}</div><h3>${esc(c.title)}</h3>
      <p class="venue">${esc(c.venue)}${c.direct ? '<span class="out"> · Opens on HAL ↗</span>' : ''}</p></div></a>`;
  const profileList = () => S.links.map(l =>
    `<li><a href="${esc(l.url)}" rel="noopener"><img src="${esc(l.logo)}" alt="">${esc(l.name)}</a></li>`).join('');

  /* ---------- textes du profil ---------- */
  $('#h-name').innerHTML = P.name.split(' ').map(w => `<span>${esc(w)}</span>`).join('');
  $('#h-role').innerHTML = `${esc(P.role)}<span>${esc(P.role2)} · ${esc(P.place)}</span>`;
  $('#h-pitch').textContent = P.pitch;
  if (P.avatar) $('#h-avatar').src = P.avatar; else $('#h-avatar').remove();
  $('#f-profiles').innerHTML = profileList();
  $('#f-role').textContent = `${P.role} · ${P.place}`;
  $('#f-mail').textContent = P.email;
  $('#a-portrait').src = P.portrait;
  $('#a-cap').textContent = `${P.name} · ${P.place}`;
  $('#a-btns').innerHTML =
    (P.cv ? `<a class="btn main" href="${esc(P.cv)}">Download my CV (PDF)</a>` : '') +
    `<a class="btn line" href="#writing">Read my work</a><a class="btn line" href="#contact">Get in touch!</a>`;

  /* ---------- about ---------- */
  $('#a-field').innerHTML = S.fieldwork.map(f => `<div class="box"><span class="when">${esc(f.when)}</span><h3>${esc(f.title)}</h3><p class="where">${esc(f.place)}</p><p>${esc(f.text)}</p></div>`).join('');
  $('#a-edu').innerHTML = S.education.map(e => `<li><span class="when">${esc(e.when)}</span>${esc(e.what)}<span class="where">${esc(e.where)}</span></li>`).join('');
  $('#a-fund').innerHTML = S.funding.map(f => `<li><b>${esc(f.amount)}</b><span>${esc(f.year)} · ${esc(f.what)}</span></li>`).join('');
  $('#a-lang').innerHTML = S.languages.map(l => `<li>${esc(l)}</li>`).join('');

  /* ---------- contact ---------- */
  $('#c-mail').textContent = P.email;
  $('#c-mailto').href = 'mailto:' + P.email;
  $('#c-links').innerHTML = S.links.map(l =>
    `<li><a href="${esc(l.url)}" rel="noopener"><img src="${esc(l.logo)}" alt=""><div><b>${esc(l.name)}</b><span>${esc(l.note)}</span></div></a></li>`).join('');
  $('#c-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(P.email); $('#c-note').textContent = 'Address copied.'; }
    catch { $('#c-note').textContent = 'Copy failed: please select the address above.'; }
  });

  /* ---------- accueil ---------- */
  const feats = items.filter(c => c.featured);
  if (!feats.length) feats.push(items[0]);
  $('#h-feat').innerHTML = `<p class="feats-k">Featured articles</p>` + feats.map(f =>
    `<a class="feat" href="${esc(href(f))}">${pic(f)}<div class="bd"><span class="flag">${esc(typeName(f.type))} · ${esc(fmt(f.date))}</span><h3>${esc(f.title)}</h3><p>${esc(f.venue)}</p></div></a>`).join('');

  const countries = [...new Set(S.talks.map(t => t.place.split(',').pop().trim()))];
  $('#h-beyond').innerHTML = [
    ['#talks', S.talks.length, 'Talks', `Conferences, colloquia and seminars in ${countries.length} countries, from Accra to Edinburgh.`, 'See all talks'],
    ['#teaching', S.teaching[0].total.replace(' hours', ' h'), 'Teaching', `Economics courses at Université Paris-Saclay (UVSQ) in ${S.teaching[0].period}, from first year to Master’s level.`, 'See my teaching'],
    ['#service', S.service.length, 'Service', 'Responsibilities for doctoral students, early-career researchers and fairer research between the Global North and South.', 'See my commitments']
  ].map(([h, n, t, p, go]) => `<a href="${h}"><b>${esc(n)}</b><h3>${esc(t)}</h3><p>${esc(p)}</p><span class="go">${esc(go)} →</span></a>`).join('');

  function renderGrid() {
    const types = ['all', ...present];
    $('#f-type').innerHTML = types.map(t =>
      `<button class="chip" type="button" data-t="${esc(t)}" aria-pressed="${state.type === t}">${t === 'all' ? 'All' : esc(typeName(t, true))}<span class="n">${t === 'all' ? items.length : count(t)}</span></button>`).join('');
    $('#f-lang').innerHTML = [['all', 'All languages'], ['EN', 'In English'], ['FR', 'In French']].map(([v, l]) =>
      `<button class="chip" type="button" data-l="${v}" aria-pressed="${state.lang === v}">${l}</button>`).join('');
    const tl = $('#f-tag');
    tl.hidden = !state.tag;
    if (state.tag) tl.innerHTML = `<span>Showing contributions tagged <b>${esc(state.tag)}</b></span><button class="chip" type="button" id="f-untag">Clear</button>`;
    const list = items.filter(c =>
      (state.type === 'all' || c.type === state.type) &&
      (state.lang === 'all' || c.lang === state.lang) &&
      (!state.tag || (c.tags || []).includes(state.tag)));
    $('#h-grid').innerHTML = list.length ? list.map(card).join('') : '<p class="empty">No contribution matches these filters yet.</p>';
  }
  $('#work').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.t) state.type = b.dataset.t;
    if (b.dataset.l) state.lang = b.dataset.l;
    if (b.id === 'f-untag') state.tag = null;
    renderGrid();
  });

  /* ---------- writing ---------- */
  $('#w-jump').innerHTML = present.map(t => `<a href="#w-${esc(t)}">${esc(typeName(t, true))}</a>`).join('');
  $('#w-list').innerHTML = present.map(t => `
    <details class="cat" id="w-${esc(t)}" open>
      <summary><h2>${esc(typeName(t, true))}</h2><span class="count">${count(t)}</span><span class="pm" aria-hidden="true"></span></summary>
      <ul class="rows">${items.filter(c => c.type === t).map(c => `
        <li class="row"><a href="${esc(href(c))}"${c.direct ? ' rel="noopener"' : ''}>${pic(c)}
          <div><h3>${esc(c.title)}</h3><div class="meta">${langTag(c)}<span>${esc(c.venue)}</span>${c.status ? `<span class="soon">${esc(c.status)}</span>` : ''}${c.direct ? '<span class="out">Opens on HAL ↗</span>' : ''}</div></div>
          <span class="when">${esc(fmt(c.date))}</span></a></li>`).join('')}</ul>
    </details>`).join('');

  /* ---------- talks ---------- */
  const talks = [...S.talks].sort((a, b) => key(b.date) - key(a.date));
  function renderTalks() {
    const kinds = ['all', ...Object.keys(S.talkKinds).filter(k => talks.some(t => t.kind === k))];
    $('#t-kind').innerHTML = kinds.map(k => {
      const n = k === 'all' ? talks.length : talks.filter(t => t.kind === k).length;
      return `<button class="chip" type="button" data-k="${esc(k)}" aria-pressed="${state.kind === k}">${k === 'all' ? 'All' : esc(S.talkKinds[k])}<span class="n">${n}</span></button>`;
    }).join('');
    const list = talks.filter(t => state.kind === 'all' || t.kind === state.kind);
    const years = [...new Set(list.map(t => t.date.slice(0, 4)))];
    $('#t-list').innerHTML = years.map(y => {
      const ts = list.filter(t => t.date.startsWith(y));
      return `<section class="year"><h2>${esc(y)}<small>${ts.length} ${ts.length > 1 ? 'talks' : 'talk'}</small></h2><div>${ts.map(t => `
        <article class="talk">
          <div class="side2"><span class="mo">${esc(MONTHS[+t.date.slice(5) - 1])}</span><span class="place">${esc(t.place)}</span></div>
          <span class="kind">${esc(S.talkKinds[t.kind])}</span>
          <h3>${esc(t.title)}</h3>
          <p class="ev">${esc(t.event)}</p>
        </article>`).join('')}</div></section>`;
    }).join('');
  }
  $('#t-kind').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.kind = b.dataset.k; renderTalks();
  });
  renderTalks();

  /* ---------- teaching ---------- */
  const maxH = Math.max(...S.teaching.flatMap(p => p.courses.map(c => c.hours)));
  $('#te-list').innerHTML = S.teaching.map(p => `
    <section class="pos">
      <div><span class="when">${esc(p.period)}</span><h2>${esc(p.position)}</h2><p class="inst">${esc(p.institution)}</p>${p.total ? `<b class="tot">${esc(p.total.replace(' hours', ' h'))}</b>` : ''}</div>
      <div>${p.courses.map(c => `
        <div class="course">
          <div class="top2"><h3>${esc(c.name)}</h3><span class="h">${esc(c.label || c.hours + ' h')}</span></div>
          <p class="lv">${esc(c.level)} · ${esc(c.format)}</p>
          <div class="bar"><i style="width:${(c.hours / maxH * 100).toFixed(1)}%"></i></div>
        </div>`).join('')}</div>
    </section>`).join('');
  $('#te-sup').innerHTML = S.supervision.map(s => `<div class="box"><span class="when">${esc(s.period)}</span><h3>${esc(s.what)}</h3><p class="where">${esc(s.level)}</p></div>`).join('');

  /* ---------- service ---------- */
  $('#s-list').innerHTML = S.service.map(s => `
    <article class="svc">
      <div class="per">${esc(s.start)}${s.end ? ' – ' + esc(s.end) : ''}<small>${s.end ? 'Completed' : 'Ongoing'}</small></div>
      <div><h3>${esc(s.title)}</h3><p class="org">${esc(s.org)}</p><p>${esc(s.text)}</p>${s.url ? `<a class="btn line" href="${esc(s.url)}" rel="noopener">Learn more</a>` : ''}</div>
    </article>`).join('');

  /* ---------- page d'une contribution ---------- */
  function renderPub(c) {
    const i = paged.indexOf(c), prev = paged[i + 1], next = paged[i - 1];
    const fr = c.lang === 'FR';
    const venue = c.venueUrl ? `<a href="${esc(c.venueUrl)}" rel="noopener">${esc(c.venue)}</a>` : esc(c.venue);
    $('#p-body').innerHTML = `
      <header class="pub-head band">
        <div class="wrap">
          <a class="back" href="#writing">← All writing</a>
          <div class="meta">${meta(c)}</div>
          <h1>${esc(c.title)}</h1>
          <p class="by">${esc(c.authors)} · ${venue}</p>
        </div>
      </header>
      <div class="band">
        ${fr ? `<p class="frnote"><b>Published in French.</b></p>` : ''}
        <div class="pub-body">
          <div class="prose">
            ${c.img ? `<figure class="pub-fig"><img class="pub-img" src="${esc(c.img)}" alt="">${c.credit ? `<figcaption>${c.credit.url ? `<a href="${esc(c.credit.url)}" rel="noopener">${esc(c.credit.text)}</a>` : esc(c.credit.text)}</figcaption>` : ''}</figure>` : ''}
            ${c.intro ? `<p>${esc(c.intro)}</p>` : ''}
            ${c.keyMessages ? `<div class="keys"><h2>Key messages</h2><ul>${c.keyMessages.map(k => `<li>${esc(k)}</li>`).join('')}</ul></div>` : ''}
            ${c.abstract ? `<div class="abs"><h2>${esc(c.abstractLabel || 'Abstract')}</h2><p${fr && /é|è|à|ç|ù/.test(c.abstract) ? ' lang="fr"' : ''}>${esc(c.abstract)}</p></div>` : ''}
          </div>
          <aside class="side">
            <div><h2>${c.status ? esc(c.status) + ' · ' + esc(fmt(c.date)) : fr ? 'Read (in French)' : 'Read'}</h2>
              <div class="btns">${(c.links || []).length
                ? orderLinks(c.links).map((l, k, all) => `<a class="btn ${all.length > 1 && (isHal(l.url) || l.url[0] === '#') ? 'line' : 'main'}" href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a>`).join('')
                : '<p class="pending">Link coming soon.</p>'}</div></div>
            ${(c.tags || []).length ? `<div><h2>Tags</h2><div class="tags">${c.tags.map(t => `<button class="tag" type="button" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>` : ''}
          </aside>
        </div>
        <nav class="pager" aria-label="More contributions">
          ${prev ? `<a href="#p-${esc(prev.id)}"><span>← Earlier</span><b>${esc(prev.title)}</b></a>` : ''}
          ${next ? `<a class="nx" href="#p-${esc(next.id)}"><span>More recent →</span><b>${esc(next.title)}</b></a>` : ''}
        </nav>
      </div>`;
    document.title = `${c.title} · ${P.name}`;
  }
  $('#p-body').addEventListener('click', e => {
    const b = e.target.closest('.tag'); if (!b) return;
    Object.assign(state, { tag: b.dataset.tag, type: 'all', lang: 'all' });
    location.hash = 'work';
  });

  /* ---------- navigation entre les pages ---------- */
  const pages = ['about', 'writing', 'talks', 'teaching', 'service', 'contact'];
  const views = ['home', ...pages, 'pub'];
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    let v = 'home', scrollTo = null;
    if (pages.includes(h)) v = h;
    else if (h === 'work') scrollTo = '#work';
    else if (h.startsWith('w-')) { v = 'writing'; scrollTo = '#' + h; }
    else if (h.startsWith('p-')) {
      const c = paged.find(x => x.id === h.slice(2));
      if (c) { v = 'pub'; renderPub(c); }
    }
    views.forEach(x => { $('#v-' + x).hidden = x !== v; });
    document.querySelectorAll('.top nav a').forEach(a => {
      const on = a.dataset.r === v || (v === 'pub' && a.dataset.r === 'writing');
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
    if (v !== 'pub') document.title = v === 'home' ? P.name : `${v[0].toUpperCase() + v.slice(1)} · ${P.name}`;
    if (v === 'home') renderGrid();
    const el = scrollTo && $(scrollTo);
    if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView(); }
    else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
}
