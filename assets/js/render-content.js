/*
 * render-content.js
 * Builds the data-driven parts of the page from window.SITE_DATA (assets/data/site-data.js).
 *
 * Rules:
 *  - Text from the data file is always inserted with textContent (never as raw HTML).
 *  - Links are checked: only http(s), mailto, tel and relative paths are allowed.
 *  - Empty strings and empty lists are skipped, so a feature without data stays hidden.
 *
 * This file runs BEFORE main.js, so the template's fade-ins (.ftco-animate) and the hero
 * carousel see the finished content.
 */
(function () {
  'use strict';

  var D = window.SITE_DATA;

  /* ---------- small helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function has(v) {
    if (Array.isArray(v)) return v.length > 0;
    if (v && typeof v === 'object') return Object.keys(v).length > 0;
    return v !== undefined && v !== null && String(v).trim() !== '';
  }

  // Only allow safe link types. Anything else (for example "javascript:") becomes "".
  function safeUrl(url) {
    if (!has(url)) return '';
    var u = String(url).trim();
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';   // some other scheme: refuse
    return u;                                        // relative path such as assets/...
  }

  // el('a', { class: 'btn', href: '...' }, ['text', childNode])
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === undefined || v === null || v === false) return;
        if (k === 'text') node.textContent = v;
        else if (k === 'href' || k === 'src') { var s = safeUrl(v); if (s) node.setAttribute(k, s); }
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function externalLink(href, text, cls) {
    return el('a', { href: href, target: '_blank', rel: 'noopener', class: cls, text: text });
  }

  function show(node) { if (node) node.hidden = false; }
  function hide(node) { if (node) node.hidden = true; }

  // "assets/images/x.png" -> "assets/images/x.webp"
  function webpOf(path) { return String(path).replace(/\.(png|jpe?g)$/i, '.webp'); }
  function typeOf(path) { return /\.png$/i.test(path) ? 'image/png' : 'image/jpeg'; }

  function setLink(selector, url) {
    var href = safeUrl(url);
    $all(selector).forEach(function (a) {
      if (href) { a.setAttribute('href', href); }
      else {
        // No link in the data: hide the element (or its list item in the social row).
        var li = a.closest('li');
        hide(li && li.parentNode.classList.contains('ftco-footer-social') ? li : a);
      }
    });
  }

  /* ---------- failure: data file missing or broken ---------- */

  if (!D || typeof D !== 'object') {
    var msg = $('#content-error');
    if (msg) {
      msg.textContent = 'Content failed to load: check assets/data/site-data.js';
      show(msg);
    }
    if (window.console) console.error('[render-content] window.SITE_DATA is missing. assets/data/site-data.js did not load or has a syntax error.');
    return;
  }

  var site = D.site || {};
  var P = D.profile || {};
  var links = P.links || {};

  /* ---------- profile: hero, about image, links ---------- */

  function renderProfile() {
    if (has(P.name)) $all('[data-bind="name"]').forEach(function (n) { n.textContent = P.name; });
    if (has(P.role)) $all('[data-bind="role"]').forEach(function (n) { n.textContent = P.role; });

    var status = $('.hero-status');
    if (has(P.status)) $all('[data-bind="status"]').forEach(function (n) { n.textContent = P.status; });
    else hide(status);

    if (has(P.heroImage)) {
      var hero = safeUrl(P.heroImage);
      $all('.js-hero-image').forEach(function (n) {
        n.style.backgroundImage = "url('" + hero + "')";
        n.style.backgroundImage = "image-set(url('" + webpOf(hero) + "') type('image/webp'), url('" + hero + "') type('" + typeOf(hero) + "'))";
      });
    }

    if (has(P.aboutImage)) {
      var img = $('.js-about-image');
      if (img) {
        img.setAttribute('src', safeUrl(P.aboutImage));
        var source = img.parentNode.querySelector('source');
        if (source) source.setAttribute('srcset', webpOf(safeUrl(P.aboutImage)));
      }
    }

    // Resume
    var R = D.resume || {};
    if (has(R.file)) {
      $all('.js-resume-link').forEach(function (a) {
        a.setAttribute('href', safeUrl(R.file));
        if (has(R.downloadName)) a.setAttribute('download', R.downloadName);
      });
      $all('.js-resume-view').forEach(function (a) { a.setAttribute('href', safeUrl(R.file)); });
    }

    // Email
    if (has(P.email)) {
      $all('.js-email-link').forEach(function (a) {
        a.setAttribute('href', 'mailto:' + P.email);
        a.textContent = P.email;
      });
    }

    setLink('.js-link-linkedin', links.linkedin);
    setLink('.js-link-github', links.github);
    setLink('.js-link-medium', links.medium);
    setLink('.js-link-newsletter', links.newsletter);

    // "Have a question?" (Google Form) is shown only when the link exists.
    var gf = $('#google-form-cta');
    if (has(links.googleForm)) setLink('.js-link-googleForm', links.googleForm);
    else hide(gf);

    // On-page contact form only when a Formspree ID is set.
    if (has(site.formspreeId)) show($('#contact-form-wrap'));
  }

  /* ---------- looking-for band (full width, under the hero) ---------- */

  function renderLookingFor() {
    var box = $('#looking-for');
    if (!box || !has(P.lookingFor)) return;
    var pills = el('ul', { class: 'lf-pills', 'aria-label': 'Roles I am looking for' },
      P.lookingFor.filter(has).map(function (r, i) {
        return el('li', { class: 'lf-pill', style: '--i:' + i, text: r });
      }));
    box.appendChild(el('div', { class: 'container' }, [
      el('div', { class: 'looking-for' }, [
        el('span', { class: 'lf-label' }, [el('span', { class: 'icon-briefcase', 'aria-hidden': 'true' }), ' Looking for']),
        pills,
        el('span', { class: 'lf-note' }, [
          el('span', { class: 'status-dot', 'aria-hidden': 'true' }),
          el('span', { class: 'lf-note-text' }, [
            el('span', { text: 'Immediate joiner' }),
            el('span', { class: 'lf-note-sep', text: ' · ' }),
            el('span', { text: 'Open to relocate anywhere in India' })
          ])
        ])
      ])
    ]));
    show(box);
  }

  /* ---------- journey timeline ---------- */

  function renderJourney() {
    var list = $('#journey-timeline');
    if (!list) return;
    if (!has(D.journey)) { hide($('#journey-section')); hideNavLink('#journey-section'); return; }
    D.journey.forEach(function (j) {
      if (!has(j.title) && !has(j.when)) return;
      list.appendChild(el('li', { class: 'journey-item ftco-animate' + (j.current ? ' is-current' : '') }, [
        el('span', { class: 'journey-dot', 'aria-hidden': 'true' }),
        has(j.when) ? el('span', { class: 'journey-when', text: j.when }) : null,
        has(j.title) ? el('h3', { class: 'journey-title', text: j.title }) : null,
        has(j.text) ? el('p', { class: 'journey-text', text: j.text }) : null,
        j.current ? el('span', { class: 'sr-only', text: '(current)' }) : null
      ]));
    });
  }

  function hideNavLink(hash) {
    $all('#ftco-nav a[href="' + hash + '"]').forEach(function (a) { hide(a.closest('li')); });
  }

  /* ---------- skills: "stack timeline" ---------- */

  function renderSkills() {
    var box = $('#skills-stack');
    if (!box) return;
    var layers = (D.skillLayers || []).filter(function (l) { return has(l.layer) && has(l.items); });
    if (layers.length) {
      box.appendChild(el('ol', { class: 'stack-list' }, layers.map(function (l, i) {
        return el('li', { class: 'stack-row' + (l.current ? ' is-current' : ''), style: '--i:' + i }, [
          el('span', { class: 'stack-dot', 'aria-hidden': 'true' }),
          el('div', { class: 'stack-layer' }, [
            el('h3', { class: 'stack-name', text: l.layer }),
            has(l.hint) ? el('span', { class: 'stack-hint', text: l.hint }) : null
          ]),
          el('ul', { class: 'stack-chips', 'aria-label': l.layer + ' skills' }, l.items.filter(function (it) { return has(it.name); }).map(function (it) {
            return el('li', { class: 'stack-chip' }, [
              it.name,
              it.learning ? el('span', { class: 'stack-learning', text: 'Learning' }) : null
            ]);
          }))
        ]);
      })));
    }
    var extra = [];
    if (has(D.languages)) extra.push(el('span', null, [el('strong', { text: 'Languages: ' }), D.languages.filter(has).join(' · ')]));
    if (has(D.fundamentals)) extra.push(el('span', null, [el('strong', { text: 'Fundamentals: ' }), D.fundamentals.filter(has).join(' · ')]));
    if (extra.length) {
      var line = el('p', { class: 'stack-extra mb-0' });
      extra.forEach(function (part, i) {
        if (i) line.appendChild(el('span', { class: 'stack-sep', 'aria-hidden': 'true', text: '|' }));
        line.appendChild(part);
      });
      box.appendChild(line);
    }
    if (layers.length || extra.length) show(box);
  }

  /* ---------- "currently learning" card (under the projects) ---------- */

  function renderLearning() {
    var box = $('#learning-row');
    var L = D.currentlyLearning || {};
    if (!box || !has(L.title)) return;
    var pct = Math.max(0, Math.min(100, parseInt(L.progress, 10) || 0));
    box.appendChild(el('div', { class: 'resume-wrap learning-card ftco-animate' }, [
      el('div', { class: 'learning-head' }, [
        el('span', { class: 'learning-label', text: 'Currently learning' }),
        el('h2', { class: 'learning-title', text: L.title }),
        has(L.tech) ? el('ul', { class: 'pill-list' }, L.tech.filter(has).map(function (t) { return el('li', { class: 'pill pill-small', text: t }); })) : null
      ]),
      has(L.progress) ? el('div', { class: 'learning-progress' }, [
        el('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Progress on ' + L.title, 'aria-valuenow': String(pct), 'aria-valuemin': '0', 'aria-valuemax': '100' }, [
          el('div', { class: 'progress-bar', style: 'width:' + pct + '%' })
        ]),
        el('span', { class: 'learning-pct', text: pct + '%' })
      ]) : null,
      has(L.note) ? el('p', { class: 'learning-note mb-0', text: L.note }) : null
    ]));
    show(box);
  }

  /* ---------- education ---------- */

  function renderEducation() {
    var row = $('#education-row');
    if (!row || !has(D.education)) return;
    D.education.forEach(function (e) {
      row.appendChild(el('div', { class: 'col-md-4 d-flex' }, [
        el('div', { class: 'resume-wrap ftco-animate w-100' }, [
          has(e.years) ? el('span', { class: 'date', text: e.years }) : null,
          has(e.title) ? el('h2', { text: e.title }) : null,
          has(e.place) ? el('span', { class: 'position', text: e.place }) : null
        ])
      ]));
    });
  }

  /* ---------- projects ---------- */

  var TAG_LABELS = { mern: 'MERN', ai: 'AI' };

  function renderProjects() {
    var row = $('#projects-row');
    if (!row || !has(D.projects)) return;

    var tagsInUse = [];
    D.projects.forEach(function (p, index) {
      if (!has(p.title)) return;
      var n = index + 1;
      var id = 'project-' + n + '-details';
      var tags = (p.tags || []).filter(has).map(function (t) { return String(t).toLowerCase(); });
      tags.forEach(function (t) { if (tagsInUse.indexOf(t) === -1) tagsInUse.push(t); });

      // Always visible: architecture diagram and action buttons
      var arch = null;
      if (has(p.architecture)) {
        var flow = [];
        // Each step keeps its arrow, so a wrapped line never ends with a dangling arrow.
        p.architecture.filter(has).forEach(function (step, i) {
          flow.push(el('li', { class: 'arch-step' }, [
            i > 0 ? el('span', { class: 'arch-arrow', 'aria-hidden': 'true', text: '→' }) : null,
            el('span', { class: 'arch-box' + (/\bAI\b|gemini|llm/i.test(step) ? ' is-ai' : ''), text: step })
          ]));
        });
        arch = el('div', { class: 'arch' }, [
          el('h3', { class: 'detail-label', text: 'Architecture' }),
          el('ol', { class: 'arch-flow', 'aria-label': 'How the parts connect, in order' }, flow)
        ]);
      }

      var buttons = [];
      if (has(p.live)) buttons.push(externalLink(p.live, 'Live demo ↗', 'btn btn-primary py-2 px-3'));
      if (has(p.demoVideo)) buttons.push(externalLink(p.demoVideo, 'Watch demo ▶', 'btn btn-outline-yellow py-2 px-3'));
      if (has(p.github)) buttons.push(externalLink(p.github, 'GitHub →', 'btn btn-outline-yellow py-2 px-3'));

      // Details inside the collapse
      var details = [];
      if (has(p.summary)) details.push(el('p', { class: 'mt-4', text: p.summary }));
      if (has(p.points)) details.push(el('ul', null, p.points.filter(has).map(function (pt) { return el('li', { text: pt }); })));

      var cs = p.caseStudy || {};
      var csRows = [['Problem', cs.problem], ['Hardest part', cs.challenge], ['Learned', cs.learned]].filter(function (r) { return has(r[1]); });
      if (csRows.length) {
        details.push(el('dl', { class: 'case-study' }, csRows.reduce(function (acc, r) {
          return acc.concat([el('dt', { text: r[0] }), el('dd', { text: r[1] })]);
        }, [])));
      }
      if (has(p.note)) details.push(el('p', { class: 'project-note mb-0', text: p.note }));

      var card = el('article', { class: 'resume-wrap project-card w-100' }, [
        has(p.screenshot) ? el('img', { class: 'project-shot', src: p.screenshot, alt: p.title + ' screenshot', loading: 'lazy', width: '800', height: '500' }) : null,
        has(p.status) ? el('span', { class: 'date', text: p.status }) : null,
        el('h2', { text: p.title }),
        has(p.tech) ? el('span', { class: 'position', text: p.tech.filter(has).join(' · ') }) : null,
        arch,
        buttons.length ? el('p', { class: 'project-buttons mb-0' }, buttons) : null,
        details.length ? el('div', { class: 'collapse', id: id }, details) : null,
        details.length ? el('p', { class: 'mt-3 mb-0' }, [
          el('button', {
            type: 'button', class: 'btn btn-white btn-outline-white py-2 px-3 project-toggle',
            'data-toggle': 'collapse', 'data-target': '#' + id,
            'aria-expanded': 'false', 'aria-controls': id, text: 'Read more ↓'
          })
        ]) : null
      ]);

      row.appendChild(el('div', { class: 'col-lg-4 d-flex ftco-animate project-col', 'data-tags': tags.join(' ') }, [card]));
    });

    // Filter pills: All + one per tag that has at least one project.
    var bar = $('#project-filters');
    if (bar && tagsInUse.length) {
      var pills = [{ key: 'all', label: 'All' }].concat(tagsInUse.map(function (t) {
        return { key: t, label: TAG_LABELS[t] || t.toUpperCase() };
      }));
      pills.forEach(function (f, i) {
        bar.appendChild(el('button', {
          type: 'button', class: 'filter-pill' + (i === 0 ? ' is-active' : ''),
          'data-filter': f.key, 'aria-pressed': i === 0 ? 'true' : 'false', text: f.label
        }));
      });
      show(bar);
    }
  }

  /* ---------- blogs ---------- */

  function renderBlogs() {
    var row = $('#blogs-row');
    if (!row) return;
    if (!has(D.blogs)) { hide(row); return; }
    D.blogs.forEach(function (b) {
      if (!has(b.title)) return;
      var platformLine = [b.platform].concat(b.topics || []).filter(has).join(' · ');
      row.appendChild(el('div', { class: 'col-lg-4 d-flex ftco-animate' }, [
        el('article', { class: 'resume-wrap blog-card w-100 d-flex flex-column' }, [
          has(b.date) ? el('span', { class: 'date', text: b.date }) : null,
          el('h2', { text: b.title }),
          platformLine ? el('span', { class: 'position', text: platformLine }) : null,
          has(b.summary) ? el('p', { class: 'mt-4', text: b.summary }) : null,
          has(b.url) ? el('p', { class: 'mt-auto mb-0' }, [externalLink(b.url, 'Read Full Blog →', 'btn btn-primary py-2 px-3')]) : null
        ])
      ]));
    });
  }

  /* ---------- credentials ---------- */

  function renderCredentials() {
    var certs = (D.certifications || []).filter(function (c) { return has(c.name); });
    var recs = (D.recommendations || []).filter(function (r) { return has(r.quote) && has(r.name); });
    if (!certs.length && !recs.length) return;
    var row = $('#credentials-row');
    var colClass = certs.length && recs.length ? 'col-lg-6 d-flex' : 'col-lg-8 offset-lg-2 d-flex';

    if (certs.length) {
      row.appendChild(el('div', { class: colClass }, [
        el('div', { class: 'resume-wrap ftco-animate w-100' }, [
          el('h2', { class: 'skill-group-title', text: 'Certifications' }),
          el('ul', { class: 'cert-list' }, certs.map(function (c) {
            var meta = [c.issuer, c.year].filter(has).join(' · ');
            return el('li', null, [
              el('span', { class: 'icon-certificate', 'aria-hidden': 'true' }),
              el('div', null, [
                has(c.url) ? externalLink(c.url, c.name, 'cert-name') : el('span', { class: 'cert-name', text: c.name }),
                meta ? el('span', { class: 'cert-meta', text: meta }) : null
              ])
            ]);
          }))
        ])
      ]));
    }
    if (recs.length) {
      row.appendChild(el('div', { class: colClass }, [
        el('div', { class: 'resume-wrap ftco-animate w-100' }, [
          el('h2', { class: 'skill-group-title', text: 'Recommendations' })
        ].concat(recs.map(function (r) {
          var who = [r.name, r.role].filter(has).join(' · ');
          return el('figure', { class: 'recommendation' }, [
            el('blockquote', null, [el('p', { text: '“' + r.quote + '”' })]),
            el('figcaption', null, [who + ' · ', has(r.url) ? externalLink(r.url, 'via LinkedIn', null) : 'via LinkedIn'])
          ]);
        })))
      ]));
    }
    show($('#credentials-section'));
  }

  /* ---------- activity: GitHub graph + coding profile ---------- */

  function renderActivity() {
    var showGraph = site.showGithubGraph === true && has(site.githubUser);
    var showCoding = has(P.codingSolved);
    if (!showGraph && !showCoding) return;
    var row = $('#activity-row');
    var colClass = showGraph && showCoding ? 'd-flex' : 'd-flex offset-lg-1';

    if (showGraph) {
      var img = el('img', {
        src: 'https://ghchart.rshah.org/ffbd39/' + encodeURIComponent(site.githubUser),
        alt: P.name ? P.name + "'s GitHub contributions" : 'GitHub contributions',
        loading: 'lazy', class: 'gh-graph', width: '663', height: '104'
      });
      var col = el('div', { class: 'col-lg-' + (showCoding ? '8' : '10') + ' ' + colClass }, [
        el('div', { class: 'resume-wrap ftco-animate w-100' }, [
          el('h2', { class: 'skill-group-title', text: 'GitHub contributions' }),
          img,
          has(links.github) ? el('p', { class: 'mt-3 mb-0' }, [externalLink(links.github, 'See my GitHub →', 'btn btn-white btn-outline-white py-2 px-3')]) : null
        ])
      ]);
      img.addEventListener('error', function () {
        hide(col);
        if (!showCoding) hide($('#activity-section'));
      });
      row.appendChild(col);
    }
    if (showCoding) {
      row.appendChild(el('div', { class: 'col-lg-' + (showGraph ? '4' : '10') + ' ' + colClass }, [
        el('div', { class: 'resume-wrap coding-card ftco-animate w-100 text-center' }, [
          el('span', { class: 'coding-number', text: String(P.codingSolved) }),
          el('p', { class: 'coding-label', text: 'problems solved in Java' }),
          has(links.codingProfile) ? externalLink(links.codingProfile, 'View coding profile →', 'btn btn-primary py-2 px-3') : null
        ])
      ]));
    }
    show($('#activity-section'));
  }

  /* ---------- footer: Lighthouse badges (only real scores) ---------- */

  function renderLighthouse() {
    var L = D.lighthouse || {};
    var names = [['performance', 'Performance'], ['accessibility', 'Accessibility'], ['bestPractices', 'Best practices'], ['seo', 'SEO']];
    var items = names.filter(function (n) { return typeof L[n[0]] === 'number'; });
    if (!items.length) return;
    var box = $('#lighthouse-badges');
    box.appendChild(el('span', { class: 'lh-title', text: 'Lighthouse (mobile):' }));
    items.forEach(function (n) {
      box.appendChild(el('span', { class: 'lh-badge', title: n[1] + ' score' }, [
        el('span', { class: 'lh-score', text: String(L[n[0]]) }), ' ' + n[1]
      ]));
    });
    show(box);
  }

  /* ---------- run every part on its own, so one bad entry cannot blank the page ---------- */

  [renderProfile, renderLookingFor, renderJourney, renderProjects, renderLearning,
   renderSkills, renderEducation, renderBlogs, renderCredentials, renderActivity, renderLighthouse].forEach(function (fn) {
    try { fn(); }
    catch (err) { if (window.console) console.error('[render-content] ' + fn.name + ' failed:', err); }
  });
})();
