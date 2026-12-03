(function () {
  const DATA = window.PORTFOLIO_DATA;
  let currentLang = localStorage.getItem('lang') || 'en';
  let toastTimer = null;

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  };

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  function updateThemeButton() {
    const theme = document.documentElement.getAttribute('data-theme');
    const btn = document.getElementById('theme-toggle');
    btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
  }

  function initAvatarFallback() {
    const img = document.getElementById('avatar-img');
    const frame = img.closest('.avatar-frame');
    const triggerFallback = () => frame.classList.add('is-fallback');
    img.addEventListener('error', triggerFallback);
    if (img.complete && img.naturalWidth === 0) {
      triggerFallback();
    }
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox-img').alt = caption;
    document.getElementById('lightbox-caption').textContent = caption;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function render() {
    const lang = currentLang;
    const ui = DATA.ui[lang];
    const profile = DATA.profile[lang];

    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('lang-toggle').textContent = lang === 'en' ? '中文' : 'EN';
    document.getElementById('nav-brand-name').textContent = profile.name;

    // Nav links
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n').split('.')[1];
      if (ui.nav[key]) el.textContent = ui.nav[key];
    });

    // Section headers
    Object.keys(ui.sections).forEach((sec) => {
      const titleEl = document.getElementById(`title-${sec}`);
      const kickerEl = document.getElementById(`kicker-${sec}`);
      if (titleEl) titleEl.textContent = ui.sections[sec].title;
      if (kickerEl) kickerEl.textContent = ui.sections[sec].kicker;
    });

    // Hero
    document.getElementById('hero-status').textContent = profile.status;
    document.getElementById('hero-name').textContent = profile.name;
    document.getElementById('hero-alt-name').textContent = profile.altName;
    document.getElementById('hero-affiliation').textContent = profile.affiliation;
    document.getElementById('hero-bio').innerHTML = profile.bio;

    document.getElementById('hero-interests').innerHTML = profile.interests
      .map((item, idx) => `<span class="chip ${idx < 3 ? 'chip-accent' : ''}">${item}</span>`)
      .join('');

    document.getElementById('hero-links').innerHTML = `
      <a class="action-pill primary" href="${DATA.github}" target="_blank" rel="noopener noreferrer">
        ${ICONS.github}<span>${ui.buttons.github}</span>
      </a>
      <button class="action-pill" type="button" id="copy-email-btn">
        ${ICONS.mail}<span>${ui.buttons.copyEmail}</span>
      </button>
      <span class="action-pill disabled" title="Upload assets/cv.pdf to activate">
        ${ICONS.file}<span>${ui.buttons.cv}</span>
      </span>
    `;

    document.getElementById('copy-email-btn').addEventListener('click', () => {
      copyText(DATA.email, `${ui.toast.emailCopied}: ${DATA.email}`);
    });

    // News
    document.getElementById('news-list').innerHTML = DATA.news[lang]
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">[${item.date}]</span>
          <span class="news-text">${item.html}</span>
        </li>`
      )
      .join('');

    // Publications
    document.getElementById('pub-list').innerHTML = DATA.publications
      .map((pub) => {
        const linksHtml = pub.links
          .map((lnk) =>
            lnk.url
              ? `<a class="mini-btn" href="${lnk.url}" target="_blank" rel="noopener noreferrer">${lnk.label} ↗</a>`
              : `<span class="mini-btn muted">${lnk.label}</span>`
          )
          .join('');
        return `
        <article class="card card-interactive pub-card">
          <div class="pub-thumb-wrap" data-lightbox-src="${pub.image}" data-lightbox-caption="${pub.caption[lang]}">
            <img src="${pub.image}" alt="${pub.title[lang]}" loading="lazy" />
            <span class="zoom-badge">${ui.buttons.zoom}</span>
          </div>
          <div class="pub-body">
            <div class="pub-meta-top">
              <span class="venue-badge ${pub.statusType === 'neutral' ? 'neutral' : ''}">${pub.venue[lang]}</span>
            </div>
            <h3 class="pub-title">${pub.title[lang]}</h3>
            <p class="pub-authors">${pub.authors}</p>
            <p class="pub-tldr">${pub.tldr[lang]}</p>
            <div class="pub-actions">
              ${linksHtml}
              <button class="mini-btn" type="button" data-bibtex-toggle="${pub.id}">${ui.buttons.bibtex}</button>
            </div>
            <div class="bibtex-box" id="bib-${pub.id}">
              <button class="mini-btn bibtex-copy" type="button" data-bibtex-copy="${pub.id}">${ui.buttons.copy}</button>
              <pre>${pub.bibtex}</pre>
            </div>
          </div>
        </article>`;
      })
      .join('');

    // Systems
    document.getElementById('systems-grid').innerHTML = DATA.systems
      .map((sys) => {
        const metricsHtml = sys.metrics[lang]
          .map(
            (m) => `
          <div class="metric-cell">
            <span class="metric-val">${m.value}</span>
            <span class="metric-label">${m.label}</span>
          </div>`
          )
          .join('');
        const tagsHtml = sys.tags.map((t) => `<span class="chip">${t}</span>`).join('');
        return `
        <article class="card card-interactive system-card">
          <div class="system-media" data-lightbox-src="${sys.image}" data-lightbox-caption="${sys.caption[lang]}">
            <img src="${sys.image}" alt="${sys.title[lang]}" loading="lazy" />
            <span class="zoom-badge">${ui.buttons.zoom}</span>
          </div>
          <div class="system-body">
            <div class="system-kicker-row">
              <span class="venue-badge">${sys.badge[lang]}</span>
              <span class="mono" style="font-size:11.5px;color:var(--text-muted)">${sys.year}</span>
            </div>
            <h3 class="system-title">${sys.title[lang]}</h3>
            <p class="system-desc">${sys.desc[lang]}</p>
            <div class="metric-strip">${metricsHtml}</div>
            <div class="system-tags">${tagsHtml}</div>
          </div>
        </article>`;
      })
      .join('');

    // Open Source
    document.getElementById('repo-grid').innerHTML = DATA.repos
      .map(
        (repo) => `
        <a class="card card-interactive repo-card" href="${repo.url}" target="_blank" rel="noopener noreferrer">
          <div class="repo-top">
            <span class="repo-name">${repo.name}</span>
            <span class="repo-arrow">↗</span>
          </div>
          <p class="repo-desc">${repo.desc[lang]}</p>
          <div class="repo-meta">
            <span><i class="lang-dot" style="background:${repo.langColor}"></i>${repo.lang}</span>
            <span>·</span>
            <span>${repo.tag}</span>
          </div>
        </a>`
      )
      .join('');

    // Honors
    document.getElementById('honors-list').innerHTML = DATA.honors[lang]
      .map(
        (h) => `
        <li class="honor-item">
          <span class="honor-year">${h.year}</span>
          <span class="honor-name">${h.title}</span>
          <span class="honor-level ${h.highlight ? 'national-first' : ''}">${h.level}</span>
        </li>`
      )
      .join('');

    // Footer
    document.getElementById('footer-copy').textContent = ui.footer;

    // Bind dynamic events
    document.querySelectorAll('[data-bibtex-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bibtex-toggle');
        document.getElementById(`bib-${id}`).classList.toggle('open');
      });
    });

    document.querySelectorAll('[data-bibtex-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bibtex-copy');
        const pub = DATA.publications.find((p) => p.id === id);
        if (pub) copyText(pub.bibtex, ui.toast.bibtexCopied);
      });
    });

    document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
      el.addEventListener('click', () => {
        openLightbox(el.getAttribute('data-lightbox-src'), el.getAttribute('data-lightbox-caption'));
      });
    });
  }

  // Controls
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeButton();
  });

  document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    localStorage.setItem('lang', currentLang);
    render();
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  updateThemeButton();
  initAvatarFallback();
  render();
})();
