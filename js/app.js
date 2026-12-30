/**
 * 个人主页 & 简历渲染与交互逻辑
 * 特点：纯原生 JS，使用安全 DOM API（防 XSS），支持中英切换、深浅主题、项目筛选、复制邮箱与 PDF 打印
 */
(function () {
  'use strict';

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const ICONS = {
    location:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    work:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    lang:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.7 16h4.3L8.3 4H4z"/><path d="M20 4L4 20"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  let currentLang = getInitialLang();
  let activeProjectCategory = 'ALL';
  let toastTimer = null;

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang');
    if (fromQuery === 'zh' || fromQuery === 'en') return fromQuery;
    try {
      const saved = localStorage.getItem('site-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return DATA.defaultLang === 'en' ? 'en' : 'zh';
  }

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function setText(id, text) {
    const node = $(id);
    if (node) node.textContent = text || '';
  }

  function clear(node) {
    while (node && node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function render() {
    const t = DATA[currentLang];
    const common = DATA.common;

    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = t.pageTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t.pageDescription);

    setText('skip-link', t.skipLink);
    setText('brand-name', common.brand);
    setText('lang-toggle', currentLang === 'zh' ? 'EN' : '中文');
    setText('print-btn-label', t.ui.printBtn);
    setText('hero-print-btn', t.ui.printBtn);

    // 导航链接（桌面 + 移动）
    document.querySelectorAll('[data-nav]').forEach(function (link) {
      const key = link.getAttribute('data-nav');
      if (t.nav[key]) link.textContent = t.nav[key];
    });

    // Hero
    const statusPill = $('hero-status');
    if (t.hero.status) {
      statusPill.hidden = false;
      setText('hero-status-text', t.hero.status);
    } else {
      statusPill.hidden = true;
    }

    setText('hero-name', t.hero.name);
    setText('hero-role', t.hero.role);
    setText('hero-tagline', t.hero.tagline);
    setText('hero-cta-primary', t.ui.contactCta);
    setText('hero-copy-email', t.ui.copyEmail + ' · ' + common.email);

    const avatarImg = $('hero-avatar');
    if (avatarImg) {
      avatarImg.src = common.avatar;
      avatarImg.alt = t.hero.name;
    }

    // Hero Meta
    const metaWrap = $('hero-meta');
    clear(metaWrap);
    t.hero.meta.forEach(function (item) {
      const span = el('span', 'meta-item');
      span.innerHTML = ICONS[item.icon] || ICONS.location;
      span.appendChild(document.createTextNode(item.text));
      metaWrap.appendChild(span);
    });

    // Hero Socials
    const socialWrap = $('hero-socials');
    clear(socialWrap);
    common.socials.forEach(function (s) {
      const a = el('a', 'social-pill');
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = ICONS[s.id] || ICONS.external;
      a.appendChild(document.createTextNode(s.label));
      socialWrap.appendChild(a);
    });

    // Hero Stats
    const statsWrap = $('hero-stats');
    clear(statsWrap);
    t.hero.stats.forEach(function (st) {
      const card = el('div', 'stat-card');
      card.appendChild(el('span', 'stat-value', st.value));
      card.appendChild(el('span', 'stat-label', st.label));
      statsWrap.appendChild(card);
    });

    // Print Contact Bar
    const printBar = $('print-contact-bar');
    clear(printBar);
    const printItems = [common.email, common.website].concat(
      t.hero.meta.map(function (m) {
        return m.text;
      }),
      common.socials.map(function (s) {
        return s.label + ': ' + s.url;
      })
    );
    printItems.filter(Boolean).forEach(function (txt) {
      printBar.appendChild(el('span', '', txt));
    });

    // About
    setText('eyebrow-about', t.about.eyebrow);
    setText('title-about', t.about.title);
    const bioWrap = $('about-bio');
    clear(bioWrap);
    t.about.paragraphs.forEach(function (p) {
      bioWrap.appendChild(el('p', '', p));
    });

    setText('about-highlights-title', t.about.highlightsTitle);
    const hlWrap = $('about-highlights');
    clear(hlWrap);
    t.about.highlights.forEach(function (h) {
      hlWrap.appendChild(el('li', '', h));
    });

    // Experience
    setText('eyebrow-experience', t.experience.eyebrow);
    setText('title-experience', t.experience.title);
    const expWrap = $('experience-list');
    clear(expWrap);
    t.experience.items.forEach(function (job) {
      const card = el('article', 'timeline-item');
      const head = el('div', 'timeline-head');

      const left = el('div');
      left.appendChild(el('h3', 'timeline-role', job.role));
      left.appendChild(el('div', 'timeline-company', job.company));

      const right = el('div', 'timeline-meta');
      right.appendChild(el('span', 'timeline-period', job.period));
      right.appendChild(el('span', '', job.location));

      head.appendChild(left);
      head.appendChild(right);
      card.appendChild(head);

      if (job.summary) {
        card.appendChild(el('p', 'timeline-summary', job.summary));
      }

      if (job.bullets && job.bullets.length) {
        const ul = el('ul', 'bullet-list');
        job.bullets.forEach(function (b) {
          ul.appendChild(el('li', '', b));
        });
        card.appendChild(ul);
      }

      if (job.tags && job.tags.length) {
        const tags = el('div', 'tag-row');
        job.tags.forEach(function (tag) {
          tags.appendChild(el('span', 'tag', tag));
        });
        card.appendChild(tags);
      }

      expWrap.appendChild(card);
    });

    // Projects & Category Filter
    setText('eyebrow-projects', t.projects.eyebrow);
    setText('title-projects', t.projects.title);
    renderProjectFilters(t);
    renderProjects(t);

    // Skills & Languages
    setText('eyebrow-skills', t.skills.eyebrow);
    setText('title-skills', t.skills.title);
    const skillsWrap = $('skills-list');
    clear(skillsWrap);
    t.skills.groups.forEach(function (grp) {
      const box = el('div', 'skill-group');
      box.appendChild(el('h3', '', grp.title));
      const row = el('div', 'tag-row');
      grp.items.forEach(function (skill) {
        row.appendChild(el('span', 'tag tag-neutral', skill));
      });
      box.appendChild(row);
      skillsWrap.appendChild(box);
    });

    setText('languages-title', t.skills.languagesTitle);
    const langWrap = $('languages-list');
    clear(langWrap);
    t.skills.languages.forEach(function (lg) {
      const item = el('div', 'lang-item');
      const head = el('div', 'lang-row-head');
      head.appendChild(el('span', 'lang-name', lg.name));
      head.appendChild(el('span', 'lang-level', lg.level));
      const bar = el('div', 'lang-bar');
      const fill = el('div', 'lang-bar-fill');
      fill.style.width = Math.max(0, Math.min(100, lg.percent)) + '%';
      bar.appendChild(fill);
      item.appendChild(head);
      item.appendChild(bar);
      langWrap.appendChild(item);
    });

    // Education & Certs
    setText('eyebrow-education', t.education.eyebrow);
    setText('title-education', t.education.title);
    const eduWrap = $('education-list');
    clear(eduWrap);
    t.education.items.forEach(function (edu) {
      const card = el('article', 'edu-card');
      card.appendChild(el('div', 'edu-period', edu.period));
      card.appendChild(el('h3', 'edu-degree', edu.degree));
      card.appendChild(el('p', 'edu-school', edu.school));
      if (edu.detail) card.appendChild(el('p', 'edu-detail', edu.detail));
      eduWrap.appendChild(card);
    });

    const certsBlock = $('certs-block');
    if (t.education.certs && t.education.certs.length) {
      certsBlock.hidden = false;
      setText('certs-title', t.education.certsTitle);
      const certsWrap = $('certs-list');
      clear(certsWrap);
      t.education.certs.forEach(function (c) {
        const pill = el('div', 'cert-pill');
        pill.appendChild(el('span', '', c.name));
        pill.appendChild(el('span', 'cert-year', c.year));
        certsWrap.appendChild(pill);
      });
    } else {
      certsBlock.hidden = true;
    }

    // Contact
    setText('eyebrow-contact', t.contact.eyebrow);
    setText('title-contact', t.contact.title);
    setText('contact-desc', t.contact.description);
    const mailto = $('contact-mailto');
    if (mailto) {
      mailto.href = 'mailto:' + common.email;
      mailto.textContent = t.ui.sendEmail + ' (' + common.email + ')';
    }
    setText('contact-copy-btn', t.ui.copyEmail);

    const contactLinks = $('contact-links');
    clear(contactLinks);
    common.socials.forEach(function (s) {
      const a = el('a', '', s.label + ' ↗');
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      contactLinks.appendChild(a);
    });

    // Footer
    setText('footer-copy', t.ui.copyright);
    setText('open-impressum', t.ui.impressum);
    setText('open-privacy', t.ui.privacy);
  }

  function renderProjectFilters(t) {
    const filterWrap = $('project-filters');
    clear(filterWrap);

    const categories = ['ALL'];
    t.projects.items.forEach(function (p) {
      if (categories.indexOf(p.category) === -1) categories.push(p.category);
    });

    if (categories.indexOf(activeProjectCategory) === -1) {
      activeProjectCategory = 'ALL';
    }

    categories.forEach(function (cat) {
      const label = cat === 'ALL' ? t.ui.allProjects : cat;
      const btn = el('button', 'filter-btn' + (cat === activeProjectCategory ? ' active' : ''), label);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat === activeProjectCategory ? 'true' : 'false');
      btn.addEventListener('click', function () {
        activeProjectCategory = cat;
        renderProjectFilters(DATA[currentLang]);
        renderProjects(DATA[currentLang]);
      });
      filterWrap.appendChild(btn);
    });
  }

  function renderProjects(t) {
    const wrap = $('projects-list');
    clear(wrap);

    const filtered = t.projects.items.filter(function (p) {
      return activeProjectCategory === 'ALL' || p.category === activeProjectCategory;
    });

    filtered.forEach(function (p) {
      const card = el('article', 'project-card');
      const body = el('div');

      const top = el('div', 'project-top');
      top.appendChild(el('span', 'project-category', p.category));
      top.appendChild(el('span', 'project-year', p.year));
      body.appendChild(top);

      body.appendChild(el('h3', 'project-title', p.title));
      body.appendChild(el('p', 'project-desc', p.description));

      if (p.impact) {
        body.appendChild(el('p', 'project-impact', p.impact));
      }

      const tags = el('div', 'tag-row');
      p.tags.forEach(function (tg) {
        tags.appendChild(el('span', 'tag', tg));
      });
      body.appendChild(tags);
      card.appendChild(body);

      if (p.demoUrl || p.repoUrl) {
        const footer = el('div', 'project-footer');
        const links = el('div', 'project-links');

        if (p.demoUrl) {
          const demo = el('a', 'project-link');
          demo.href = p.demoUrl;
          demo.target = '_blank';
          demo.rel = 'noopener noreferrer';
          demo.textContent = t.ui.liveDemo;
          demo.insertAdjacentHTML('beforeend', ICONS.external);
          links.appendChild(demo);
        }

        if (p.repoUrl) {
          const repo = el('a', 'project-link');
          repo.href = p.repoUrl;
          repo.target = '_blank';
          repo.rel = 'noopener noreferrer';
          repo.textContent = t.ui.sourceCode;
          repo.insertAdjacentHTML('beforeend', ICONS.github);
          links.appendChild(repo);
        }

        footer.appendChild(links);
        card.appendChild(footer);
      }

      wrap.appendChild(card);
    });
  }

  function showToast(message) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  function copyEmail() {
    const email = DATA.common.email;
    const msg = DATA[currentLang].ui.emailCopied + ': ' + email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showToast(msg);
        },
        function () {
          fallbackCopy(email, msg);
        }
      );
    } else {
      fallbackCopy(email, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const input = document.createElement('textarea');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'absolute';
    input.style.left = '-9999px';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(input);
  }

  function openLegalModal(type) {
    const legal = DATA[currentLang].legal;
    const title = type === 'impressum' ? legal.impressumTitle : legal.privacyTitle;
    const paragraphs = type === 'impressum' ? legal.impressumParagraphs : legal.privacyParagraphs;

    setText('modal-title', title);
    const body = $('modal-body');
    clear(body);
    paragraphs.forEach(function (p) {
      body.appendChild(el('p', '', p));
    });

    const modal = $('legal-modal');
    modal.hidden = false;
    $('modal-close').focus();
  }

  function closeLegalModal() {
    $('legal-modal').hidden = true;
  }

  function bindEvents() {
    // 中英切换
    $('lang-toggle').addEventListener('click', function () {
      currentLang = currentLang === 'zh' ? 'en' : 'zh';
      activeProjectCategory = 'ALL';
      try {
        localStorage.setItem('site-lang', currentLang);
      } catch (e) {}
      render();
    });

    // 深浅主题切换
    $('theme-toggle').addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('site-theme', next);
      } catch (e) {}
    });

    // 打印 / 导出 PDF
    function triggerPrint() {
      // 打印前确保展示全部项目
      if (activeProjectCategory !== 'ALL') {
        activeProjectCategory = 'ALL';
        renderProjectFilters(DATA[currentLang]);
        renderProjects(DATA[currentLang]);
      }
      window.print();
    }
    $('print-btn').addEventListener('click', triggerPrint);
    $('hero-print-btn').addEventListener('click', triggerPrint);

    // 复制邮箱
    $('hero-copy-email').addEventListener('click', copyEmail);
    $('contact-copy-btn').addEventListener('click', copyEmail);

    // 移动端导航折叠
    const menuBtn = $('menu-toggle');
    const mobileNav = $('mobile-nav');
    menuBtn.addEventListener('click', function () {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });

    // 合规弹窗
    $('open-impressum').addEventListener('click', function () {
      openLegalModal('impressum');
    });
    $('open-privacy').addEventListener('click', function () {
      openLegalModal('privacy');
    });
    $('modal-close').addEventListener('click', closeLegalModal);
    $('legal-modal').addEventListener('click', function (e) {
      if (e.target === $('legal-modal')) closeLegalModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('legal-modal').hidden) {
        closeLegalModal();
      }
    });

    // 滚动高亮当前导航项
    const sections = Array.from(document.querySelectorAll('main section[id]')).filter(function (s) {
      return s.id !== 'top';
    });
    const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              navAnchors.forEach(function (a) {
                a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  render();
  bindEvents();
})();
