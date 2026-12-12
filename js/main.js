(function () {
  const S = window.SITE;
  const PAGES = [
    { id: 'about', file: 'index.html', label: 'About' },
    { id: 'projects', file: 'projects.html', label: 'Projects' },
    { id: 'skills', file: 'skills.html', label: 'Skills & Toolkit' },
    { id: 'journey', file: 'journey.html', label: 'Journey' },
    { id: 'connect', file: 'connect.html', label: 'Connect' }
  ];
  const page = document.body.dataset.page || 'about';
  const pageIdx = Math.max(0, PAGES.findIndex((p) => p.id === page));

  /* ---------- helpers ---------- */
  function h(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach((c) => { if (c != null && c !== false) n.append(c); });
    return n;
  }
  const P = {
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    mobile: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    design: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-1.4 1-2 2-2h1.5A3.5 3.5 0 0 0 21 13.5C21 7.7 17 3 12 3Z"/><circle cx="7.8" cy="11.5" r=".6"/><circle cx="11" cy="7.6" r=".6"/><circle cx="15.5" cy="8.6" r=".6"/>',
    github: '<path d="M10 20.5c-4.5 1.4-4.5-2.2-6.300-2.700M15.500 21v-3.100c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C7 3.200 5.900 3.500 5.900 3.500a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4.500 9.900c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r=".6"/>',
    linkedin: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.500v6M8 7.500v.1M12 16.500v-6M12 13a2.500 2.500 0 0 1 5 0v3.500"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    pin: '<path d="M12 21s7-5.600 7-11a7 7 0 0 0-14 0c0 5.400 7 11 7 11Z"/><circle cx="12" cy="10" r="2.500"/>',
    out: '<path d="M8 16 16 8M9 8h7v7"/>',
    next: '<path d="m9 6 6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'
  };
  function icon(name, size) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const set = { viewBox: '0 0 24 24', width: size || 18, height: size || 18, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };
    for (const k in set) s.setAttribute(k, set[k]);
    s.innerHTML = P[name] || P.code;
    return s;
  }
  // Big title: last word gets the gradient, closed with an accent dot
  function title(tag, text) {
    const words = text.split(' ');
    const last = words.pop();
    return h(tag, { class: 'title' }, words.join(' ') + ' ', h('span', { class: 'title__fade' }, last), h('span', { class: 'title__dot' }, '.'));
  }
  const eyebrow = (t) => h('p', { class: 'eyebrow' }, t);
  const ext = (url) => (/^(https?:)?\/\//.test(url) ? { target: '_blank', rel: 'noopener' } : {});
  const statRow = (stats, cls) => stats && stats.length
    ? h('div', { class: cls }, stats.map((s) => h('div', {}, h('strong', {}, s.value), h('span', {}, s.label))))
    : null;

  /* ---------- shell ---------- */
  const app = document.getElementById('app');
  const initial = S.nickname[0].toUpperCase();

  const backdrop = h('div', { class: 'backdrop', 'aria-hidden': 'true' },
    S.backdropImage ? h('div', { class: 'backdrop__img', style: `background-image:url("${S.backdropImage}")` }) : null,
    h('div', { class: 'backdrop__glow' }),
    h('div', { class: 'backdrop__grid' }),
    h('canvas', { class: 'backdrop__dust', id: 'dust' })
  );

  const header = h('header', { class: 'top' },
    h('a', { class: 'brand', href: 'index.html', 'aria-label': 'Go to the About page' },
      S.logo ? h('img', { class: 'brand__mark', src: S.logo, alt: '', width: 36, height: 36 }) : h('span', { class: 'brand__mark' }, initial),
      h('span', { class: 'brand__text' }, 'Portfolio', h('b', {}, '.'))
    ),
    h('nav', { class: 'tabs', 'aria-label': 'Main navigation' },
      PAGES.map((p) => h('a', { href: p.file, class: p.id === page ? 'is-active' : '', 'aria-current': p.id === page ? 'page' : null }, p.label))
    )
  );

  const main = h('main', { id: 'main', class: 'wrap' });

  const footer = h('footer', { class: 'foot wrap' },
    h('div', { class: 'foot__id' }, h('strong', {}, S.name), h('span', {}, `${S.major}, ${S.school}`)),
    h('div', { class: 'foot__links' },
      S.contacts.filter((c) => c.url).map((c) => h('a', { href: c.url, ...ext(c.url) }, icon(c.type, 15), c.title)),
      h('a', { href: '#main', class: 'foot__top', onclick: (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); } }, 'Top', icon('up', 14))
    )
  );

  const nextPage = PAGES[pageIdx + 1];
  const nextBtn = nextPage
    ? h('a', { class: 'next', href: nextPage.file }, h('span', {}, h('small', {}, 'Next'), nextPage.label), icon('next', 18))
    : null;

  app.append(h('a', { class: 'skip', href: '#main' }, 'Skip to content'), backdrop, header, main, footer, nextBtn);

  /* ---------- pages ---------- */
  const render = {
    about() {
      const left = h('div', { class: 'hero__text' },
        h('p', { class: 'pill-row reveal' }, h('span', {}, S.major), h('span', {}, S.school)),
        h('h1', { class: 'title title--xl reveal' }, "Hi! I'm ", h('span', { class: 'title__fade' }, S.nickname), h('span', { class: 'title__dot' }, '.')),
        h('p', { class: 'hero__tag reveal' }, S.tagline),
        h('p', { class: 'hero__bio reveal' }, "I'm ", h('strong', {}, S.name), ` (${S.nickname}). ${S.bio}`),
        h('p', { class: 'hero__meta reveal' }, h('span', { class: 'hero__loc' }, icon('pin', 15), S.location), S.focus.map((f) => h('span', {}, f))),
        h('div', { class: 'hero__cta reveal' },
          h('a', { class: 'btn btn--accent', href: 'projects.html' }, 'View Projects', icon('next', 16)),
          S.cv ? h('a', { class: 'btn', href: S.cv, target: '_blank', rel: 'noopener' }, icon('file', 16), 'Download CV') : null
        )
      );
      const card = h('aside', { class: 'card profile reveal' },
        h('div', { class: 'profile__head' },
          S.avatar
            ? h('img', { class: 'profile__avatar', src: S.avatar, alt: `Photo of ${S.name}`, width: 64, height: 64 })
            : h('span', { class: 'profile__avatar profile__avatar--mark' }, initial),
          h('div', {}, h('p', { class: 'eyebrow eyebrow--sm' }, S.profile.label), h('strong', {}, S.name), h('small', {}, S.profile.sub))
        ),
        statRow(S.profile.stats, 'statgrid'),
        h('div', { class: 'chips' }, S.profile.chips.map((c) => h('span', { class: 'chip' }, c)))
      );
      main.append(h('section', { class: 'hero' }, left, card));
    },

    projects() {
      const grid = h('div', { class: 'grid2' });
      const cats = [...new Set(S.projects.map((p) => p.category))];
      const filters = h('div', { class: 'filters reveal', role: 'group', 'aria-label': 'Filter projects' });
      function draw(cat) {
        grid.textContent = '';
        S.projects.filter((p) => cat === 'All' || p.category === cat).forEach((p) => {
          grid.append(h('article', { class: 'card pcard reveal' },
            h('div', { class: 'pcard__top' },
              h('span', { class: 'iconbox' }, icon(p.icon, 20)),
              h('span', { class: 'tag' }, [p.category, p.period].filter(Boolean).join(' · '))
            ),
            h('h3', {}, p.title),
            h('p', { class: 'pcard__role' }, p.role),
            statRow(p.stats, 'pcard__stats'),
            h('p', { class: 'pcard__desc' }, p.description),
            h('button', { class: 'btn btn--block', type: 'button', onclick: () => openModal(p) }, 'View Details', icon('out', 16))
          ));
        });
        observe();
      }
      if (cats.length > 1) {
        ['All', ...cats].forEach((c, i) => {
          const b = h('button', { class: 'fchip' + (i ? '' : ' is-active'), type: 'button', 'aria-pressed': String(!i) }, c);
          b.addEventListener('click', () => {
            filters.querySelectorAll('.fchip').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
            draw(c);
          });
          filters.append(b);
        });
      }
      main.append(h('section', { class: 'sec' },
        h('div', { class: 'reveal' }, eyebrow('Selected Work & Builds'), title('h1', 'Projects & Builds')),
        cats.length > 1 ? filters : null,
        grid
      ));
      draw('All');
    },

    skills() {
      main.append(h('section', { class: 'sec' },
        h('div', { class: 'reveal' }, eyebrow('Capabilities & Stack'), title('h1', 'Skills & Toolkit')),
        h('div', { class: 'grid3' }, S.skills.map((g) => h('article', { class: 'card scard reveal' },
          h('div', { class: 'scard__head' }, h('span', { class: 'iconbox' }, icon(g.icon, 20)), h('div', {}, h('h3', {}, g.group), h('p', {}, g.note))),
          h('div', { class: 'chips' }, g.items.map((it) => h('span', { class: 'chip' + (it.main ? ' chip--main' : '') }, it.name)))
        ))),
        h('p', { class: 'legend reveal' },
          h('span', {}, h('i', { class: 'dot dot--on' }), 'Used most often'),
          h('span', {}, h('i', { class: 'dot' }), 'Used in projects'))
      ));
    },

    journey() {
      main.append(h('section', { class: 'sec' },
        h('div', { class: 'reveal' }, eyebrow('Track Record'), title('h1', 'Journey & Milestones')),
        h('div', { class: 'timeline' }, S.journey.map((j) => h('article', { class: 'card jcard reveal' },
          h('div', { class: 'jcard__head' }, h('div', {}, h('h3', {}, j.title), h('p', {}, j.org)), h('span', { class: 'tag' }, j.date)),
          h('p', { class: 'jcard__text' }, j.text)
        ))),
        S.quote ? h('figure', { class: 'card quote reveal' }, h('blockquote', {}, `“${S.quote}”`), h('figcaption', {}, S.name)) : null
      ));
    },

    connect() {
      const list = S.contacts.filter((c) => c.url);
      const primary = list.find((c) => c.type === 'email') || list[0];
      main.append(h('section', { class: 'sec' },
        h('div', { class: 'reveal' }, eyebrow('Direct Engagement'), title('h1', 'Connect & Collaborate'), h('p', { class: 'lead' }, S.contactText)),
        h('div', { class: 'grid3' }, list.map((c) => h('article', { class: 'card ccard reveal' },
          h('div', { class: 'ccard__head' },
            h('span', { class: 'iconbox' }, icon(c.type, 20)),
            h('div', {}, h('h3', {}, c.title), h('p', {}, c.sub)),
            c.tag ? h('span', { class: 'tag tag--sm' }, c.tag) : null
          ),
          h('a', { class: 'btn btn--block', href: c.url, ...ext(c.url) }, c.action, icon('out', 15))
        ))),
        h('div', { class: 'card base reveal' },
          h('span', { class: 'iconbox' }, icon('pin', 20)),
          h('div', { class: 'base__text' }, h('strong', {}, 'Base & Study'), h('p', {}, `${S.school}, ${S.location}. Open to remote collaboration.`)),
          S.cv ? h('a', { class: 'btn', href: S.cv, target: '_blank', rel: 'noopener' }, icon('file', 16), 'Download CV') : null,
          primary ? h('a', { class: 'btn btn--accent', href: primary.url, ...ext(primary.url) }, icon(primary.type, 16), primary.action) : null
        )
      ));
    }
  };

  /* ---------- project detail modal ---------- */
  function openModal(p) {
    const lastFocus = document.activeElement;
    const close = () => {
      overlay.remove();
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', onKey);
      if (lastFocus) lastFocus.focus();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const f = overlay.querySelectorAll('a[href], button');
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const closeBtn = h('button', { class: 'modal__x', type: 'button', 'aria-label': 'Close', onclick: close }, icon('close', 18));
    const overlay = h('div', { class: 'overlay', onclick: (e) => { if (e.target === overlay) close(); } },
      h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': `${p.title} details` },
        h('div', { class: 'modal__bar' }, h('span', { class: 'eyebrow eyebrow--sm' }, 'Project Details'), closeBtn),
        h('div', { class: 'modal__body' },
          h('span', { class: 'tag' }, [p.category, p.period].filter(Boolean).join(' · ')),
          h('h2', {}, p.title),
          h('p', { class: 'pcard__role' }, p.role),
          p.image ? h('img', { class: 'modal__img', src: p.image, alt: `${p.title} screenshot`, loading: 'lazy' }) : null,
          statRow(p.stats, 'pcard__stats pcard__stats--box'),
          h('div', { class: 'modal__sec' }, h('h3', {}, 'Overview'), h('p', {}, p.description)),
          (p.detail || []).map((d) => h('div', { class: 'modal__sec' }, h('h3', {}, d.title), h('p', {}, d.text))),
          h('div', { class: 'modal__sec' }, h('h3', {}, 'Tech Stack'), h('div', { class: 'chips' }, (p.tags || []).map((t) => h('span', { class: 'chip' }, t))))
        ),
        h('div', { class: 'modal__foot' },
          (p.links || []).map((l, i) => h('a', { class: 'btn' + (i ? '' : ' btn--accent'), href: l.url, target: '_blank', rel: 'noopener' }, l.label, icon('out', 15))),
          h('button', { class: 'btn', type: 'button', onclick: close }, 'Close')
        )
      )
    );
    document.body.append(overlay);
    document.body.classList.add('is-locked');
    document.addEventListener('keydown', onKey);
    closeBtn.focus();
  }

  /* ---------- reveal ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }), { threshold: 0.08 })
    : null;
  function observe() {
    document.querySelectorAll('.reveal:not(.is-in)').forEach((n, i) => {
      n.style.transitionDelay = Math.min(i * 60, 420) + 'ms';
      if (io) io.observe(n); else n.classList.add('is-in');
    });
  }

  (render[page] || render.about)();
  document.title = page === 'about' ? `${S.name} - Portfolio` : `${PAGES[pageIdx].label} | ${S.name}`;
  observe();

  // keep the active tab visible in the scrollable nav (mobile)
  const tabs = header.querySelector('.tabs');
  const active = tabs.querySelector('.is-active');
  if (active) tabs.scrollLeft = active.offsetLeft - (tabs.clientWidth - active.offsetWidth) / 2;

  /* ---------- background particles ---------- */
  const cv = document.getElementById('dust');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (cv && cv.getContext) {
    const ctx = cv.getContext('2d');
    let W, H, dots = [], running = false;
    const init = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      W = cv.width = innerWidth * r;
      H = cv.height = innerHeight * r;
      const n = Math.round(Math.min(46, innerWidth / 28));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        s: (Math.random() * 1.6 + 0.6) * r, v: (Math.random() * 0.25 + 0.06) * r, a: Math.random() * 0.5 + 0.15
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#A5F3FC';
      for (const d of dots) {
        ctx.globalAlpha = d.a;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.s, 0, 6.3); ctx.fill();
        d.y -= d.v;
        if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; }
      }
    };
    const loop = () => {
      if (document.hidden) { running = false; return; }
      draw();
      requestAnimationFrame(loop);
    };
    const start = () => { if (!running && !reduce) { running = true; requestAnimationFrame(loop); } };
    init(); draw(); start();
    addEventListener('resize', () => { init(); draw(); });
    document.addEventListener('visibilitychange', start);
  }
})();
