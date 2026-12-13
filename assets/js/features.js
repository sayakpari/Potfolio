/*
 * features.js
 * Interactive extras, all driven by window.SITE_DATA (assets/data/site-data.js):
 *   typing animation, scroll progress bar, staggered reveals, smooth scrolling, project filter + "Read more",
 *   copy email, 60-second recruiter summary, QR dialog, command menu (Ctrl+K), share,
 *   quick answers, live GitHub status, contact form (Formspree), Google Analytics,
 *   "last updated" date.
 * Loaded after main.js. No AI is used anywhere: "Quick answers" match keywords against the data file.
 */
(function () {
  'use strict';

  var D = window.SITE_DATA || {};
  var site = D.site || {};
  var P = D.profile || {};
  var links = P.links || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function has(v) {
    if (Array.isArray(v)) return v.length > 0;
    return v !== undefined && v !== null && String(v).trim() !== '';
  }
  function safeUrl(url) {
    if (!has(url)) return '';
    var u = String(url).trim();
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
    return u;
  }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === undefined || v === null || v === false) return;
      if (k === 'text') node.textContent = v;
      else if (k === 'href' || k === 'src') { var s = safeUrl(v); if (s) node.setAttribute(k, s); }
      else node.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }
  function firstName() { return has(P.name) ? String(P.name).split(' ')[0] : 'He'; }
  function safe(fn, name) {
    try { fn(); } catch (err) { if (window.console) console.error('[features] ' + name + ' failed:', err); }
  }

  var toastTimer;
  function toast(message) {
    var t = $('#sp-toast');
    if (!t) return;
    t.textContent = message;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2200);
  }

  // Copy text to the clipboard (with a fallback for older browsers and file://).
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function flashLabel(button, labelSelector, text) {
    var label = labelSelector ? button.querySelector(labelSelector) : button;
    if (!label) return;
    if (!button.dataset.label) button.dataset.label = label.textContent;
    label.textContent = text;
    clearTimeout(button._flash);
    button._flash = setTimeout(function () { label.textContent = button.dataset.label; }, 2000);
  }

  function copyEmail(button) {
    if (!has(P.email)) return;
    copyText(P.email).then(function () {
      if (button) flashLabel(button, '.btn-copy-label', 'Copied');
      toast('Email copied: ' + P.email);
    }, function () {
      toast('Could not copy. The email is ' + P.email);
    });
  }

  function refreshWaypoints() {
    if (window.Waypoint && Waypoint.refreshAll) Waypoint.refreshAll();
  }

  // Smooth scroll to a section, below the fixed navbar. Closes the phone menu first.
  function scrollToSection(hash) {
    var target = hash && document.querySelector(hash);
    if (!target) return;
    var menu = $('#ftco-nav');
    if (menu && menu.classList.contains('show')) {
      menu.classList.remove('show');
      $all('.js-fh5co-nav-toggle').forEach(function (b) { b.classList.remove('active'); b.classList.add('collapsed'); b.setAttribute('aria-expanded', 'false'); });
    }
    var where = function () { return Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 70); };
    window.scrollTo({ top: where(), behavior: reduceMotion ? 'auto' : 'smooth' });
    // The template's navbar switches to "fixed" part-way down, which moves everything
    // up by its height while we are scrolling. Correct the position once at the end.
    var fixed = false;
    var fix = function () {
      if (fixed) return; fixed = true;
      if (Math.abs(target.getBoundingClientRect().top - 70) > 4) window.scrollTo({ top: where(), behavior: 'auto' });
    };
    if ('onscrollend' in window) window.addEventListener('scrollend', fix, { once: true });
    setTimeout(fix, 1600);
  }

  window.spScrollToSection = scrollToSection;   // used by main.js for the navbar links

  /* ---------- 1. typing animation (runs once, also in the carousel's copies) ---------- */

  function typing() {
    if (window.typingStarted) return;   // never start twice
    window.typingStarted = true;
    var phrases = (P.typing || []).filter(has);
    if (!phrases.length) { $all('.typing-animation').forEach(function (n) { n.hidden = true; }); return; }

    function write(text) { $all('.typing-animation').forEach(function (n) { n.textContent = text; }); }
    if (reduceMotion) { write(phrases[0]); return; }

    var p = 0, i = 0, deleting = false;
    function tick() {
      var word = phrases[p];
      i += deleting ? -1 : 1;
      write(word.slice(0, i));
      var delay = deleting ? 40 : 90;
      if (!deleting && i === word.length) { deleting = true; delay = 1600; }
      else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
      setTimeout(tick, delay);
    }
    tick();
  }

  /* ---------- 2. scroll progress bar ---------- */

  function scrollProgress() {
    var bar = $('#scroll-progress');
    if (!bar) return;
    var ticking = false;
    function update() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.pageYOffset / h) : 0) + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 2b. staggered reveal: looking-for pills, skill rows ---------- */

  function staggeredReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;   // content simply shows
    $all('#looking-for, #skills-stack').forEach(function (box) {
      if (box.hidden) return;
      box.classList.add('reveal-ready');
      var io = new IntersectionObserver(function (entries) {
        if (!entries.some(function (en) { return en.isIntersecting; })) return;
        io.disconnect();
        // next frame, so the hidden state is painted first and the transition runs
        window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { box.classList.add('is-in'); }); });
      }, { threshold: 0.2 });
      io.observe(box);
    });
  }

  /* ---------- 3. links that scroll inside the page ---------- */

  function inPageLinks() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a.js-scroll, .navbar-brand');
      if (!a) return;
      var hash = a.getAttribute('href');
      if (!hash || hash.charAt(0) !== '#') return;
      e.preventDefault();
      scrollToSection(hash);
    });
  }

  /* ---------- 4. project filter and "Read more" ---------- */

  function projects() {
    var bar = $('#project-filters');
    if (bar) bar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-pill');
      if (!btn) return;
      var key = btn.getAttribute('data-filter');
      $all('.filter-pill', bar).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      $all('#projects-row .project-col').forEach(function (col) {
        var tags = (col.getAttribute('data-tags') || '').split(' ');
        var visible = key === 'all' || tags.indexOf(key) !== -1;
        col.classList.toggle('d-none', !visible);
        // A card that was hidden never got its fade-in: show it now.
        if (visible && !col.classList.contains('ftco-animated')) col.classList.add('fadeInUp', 'ftco-animated');
      });
      refreshWaypoints();
    });

    // Bootstrap fires these as jQuery events.
    if (window.jQuery) {
      jQuery(document).on('show.bs.collapse hide.bs.collapse', '#projects-row .collapse', function (e) {
        if (e.target !== this) return;
        var open = e.type === 'show';
        jQuery('.project-toggle[data-target="#' + this.id + '"]')
          .attr('aria-expanded', open ? 'true' : 'false')
          .text(open ? 'Show less ↑' : 'Read more ↓');
      });
      jQuery(document).on('shown.bs.collapse hidden.bs.collapse', '#projects-row .collapse', refreshWaypoints);
    }
  }

  /* ---------- 5. dialogs (focus trap, Escape, click outside) ---------- */

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

  function openDialog(dialog, opener) {
    if (!dialog) return;
    dialog._opener = opener || document.activeElement;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');   // very old browsers
    }
    var first = dialog.querySelector('[autofocus]') || dialog.querySelector(FOCUSABLE);
    if (first) first.focus();
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  function setupDialog(dialog) {
    if (!dialog || dialog._ready) return;
    dialog._ready = true;
    dialog.addEventListener('close', function () {
      var o = dialog._opener;
      if (o && typeof o.focus === 'function' && document.contains(o)) o.focus({ preventScroll: true });
    });
    // Click on the dark backdrop closes the dialog.
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeDialog(dialog);
      if (e.target.closest('[data-close]')) closeDialog(dialog);
    });
    // Keep Tab inside the dialog.
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDialog(dialog); return; }
      if (e.key !== 'Tab') return;
      var items = $all(FOCUSABLE, dialog).filter(function (n) { return n.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- 6. 60-second recruiter summary ---------- */

  function oneLine(text, max) {
    if (!has(text)) return '';
    text = String(text);
    if (text.length <= max) return text;
    return text.slice(0, text.lastIndexOf(' ', max)).replace(/[,:;]$/, '') + '…';
  }

  // One line per skill layer: "Frontend: React · Vite · ..."
  function skillLines() {
    return (D.skillLayers || []).filter(function (l) { return has(l.layer) && has(l.items); }).map(function (l) {
      return { layer: l.layer, items: l.items.filter(function (i) { return has(i.name); }).map(function (i) { return i.name + (i.learning ? ' (learning)' : ''); }) };
    });
  }

  function buildSummary() {
    var body = $('#summary-body');
    if (!body || body.childNodes.length) return;
    var R = D.resume || {};
    var projectsTop = (D.projects || []).filter(function (p) { return has(p.title); }).slice(0, 3);

    var actions = [];
    if (has(R.file)) actions.push(el('a', { class: 'btn btn-primary', href: R.file, download: R.downloadName || '' }, [el('span', { class: 'icon-download', 'aria-hidden': 'true' }), ' Download resume']));
    if (has(P.email)) actions.push(el('button', { type: 'button', class: 'btn btn-outline-yellow', 'data-action': 'copy-email' }, [el('span', { class: 'icon-copy', 'aria-hidden': 'true' }), ' ', el('span', { class: 'btn-copy-label', text: 'Copy email' })]));
    actions.push(el('a', { class: 'btn btn-outline-yellow', href: 'assets/docs/sayak-pari.vcf', download: 'Sayak-Pari.vcf' }, [el('span', { class: 'icon-user-plus', 'aria-hidden': 'true' }), ' Save contact']));
    actions.push(el('button', { type: 'button', class: 'btn btn-outline-yellow d-none d-md-inline-block', 'data-action': 'qr' }, [el('span', { class: 'icon-qrcode', 'aria-hidden': 'true' }), ' Show QR']));
    if (has(links.linkedin)) actions.push(el('a', { class: 'btn btn-outline-yellow', href: links.linkedin, target: '_blank', rel: 'noopener' }, [el('span', { class: 'icon-linkedin', 'aria-hidden': 'true' }), ' LinkedIn']));

    body.appendChild(el('button', { type: 'button', class: 'sp-dialog-close', 'data-close': true, 'aria-label': 'Close summary' }, [el('span', { class: 'icon-close', 'aria-hidden': 'true' })]));
    body.appendChild(el('p', { class: 'summary-kicker', text: '60-second summary' }));
    body.appendChild(el('h2', { class: 'sp-dialog-title', id: 'summary-title', text: P.name || '' }));
    if (has(P.role)) body.appendChild(el('p', { class: 'summary-role', text: P.role }));
    if (has(P.status)) body.appendChild(el('p', { class: 'summary-status' }, [el('span', { class: 'status-dot', 'aria-hidden': 'true' }), P.status]));

    var grid = el('div', { class: 'summary-grid' });
    if (has(P.highlights)) grid.appendChild(el('div', null, [
      el('h3', { class: 'detail-label', text: 'Highlights' }),
      el('ul', { class: 'summary-list' }, P.highlights.filter(has).map(function (h) { return el('li', { text: h }); }))
    ]));
    if (projectsTop.length) grid.appendChild(el('div', null, [
      el('h3', { class: 'detail-label', text: 'Top projects' }),
      el('ul', { class: 'summary-projects' }, projectsTop.map(function (p) {
        return el('li', null, [
          el('strong', { text: p.title }),
          has(p.status) ? el('span', { class: 'summary-badge', text: p.status }) : null,
          has(p.summary) ? el('span', { class: 'summary-oneline', text: oneLine(p.summary, 90) }) : null
        ]);
      }))
    ]));
    body.appendChild(grid);

    var skills = skillLines();
    if (skills.length) body.appendChild(el('div', { class: 'summary-skills' }, [
      el('h3', { class: 'detail-label', text: 'Skills' }),
      el('ul', { class: 'summary-stack' }, skills.map(function (l) {
        return el('li', null, [el('strong', { text: l.layer + ': ' }), l.items.join(' · ')]);
      }))
    ]));
    if (has(P.location)) body.appendChild(el('p', { class: 'summary-location' }, [el('span', { class: 'icon-map-signs', 'aria-hidden': 'true' }), ' ' + P.location]));
    body.appendChild(el('div', { class: 'summary-actions' }, actions));
  }

  function openSummary(opener) {
    buildSummary();
    var dlg = $('#summary-dialog');
    setupDialog(dlg);
    openDialog(dlg, opener);
  }

  function openQr(opener) {
    var dlg = $('#qr-dialog');
    if (has(site.url)) {
      var label = $('#qr-url', dlg);
      if (label) label.textContent = String(site.url).replace(/^https?:\/\//, '').replace(/\/$/, '');
    }
    closeDialog($('#summary-dialog'));
    closeDialog($('#cmd-dialog'));
    setupDialog(dlg);
    openDialog(dlg, opener);
  }

  /* ---------- 7. share ---------- */

  function share(button) {
    var url = has(site.url) ? site.url : window.location.href;
    var title = (P.name || document.title) + (has(P.role) ? ' | ' + P.role : '');
    var touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (navigator.share && touch) {
      navigator.share({ title: title, url: url }).catch(function () { /* user closed the share sheet */ });
      return;
    }
    copyText(url).then(function () {
      if (button) flashLabel(button, '.footer-share-label', 'Link copied');
      toast('Link copied');
    }, function () { toast(url); });
  }

  /* ---------- 8. command menu (Ctrl+K / Cmd+K, "/") ---------- */

  var commands = [];
  var activeIndex = 0;

  function buildCommands() {
    var list = [];
    // Every section, including the ones that are not in the navbar. Hidden sections are skipped.
    [['About', '#about-section', 'profile bio'], ['Journey', '#journey-section', 'timeline history'],
     ['Projects', '#project-section', 'work portfolio apps'], ['Skills', '#skills-section', 'stack tech'],
     ['Education', '#education-section', 'degree college school'], ['Blogs', '#blogs-section', 'articles writing medium'],
     ['Credentials', '#credentials-section', 'certifications recommendations'], ['Activity', '#activity-section', 'github coding'],
     ['Contact', '#contact-section', 'email reach hire']].forEach(function (s) {
      var node = document.querySelector(s[1]);
      if (!node || node.hidden || node.closest('[hidden]')) return;
      list.push({ label: 'Go to ' + s[0], hint: 'Section', keywords: s[2], run: function () { scrollToSection(s[1]); } });
    });
    var R = D.resume || {};
    if (has(R.file)) list.push({ label: 'Download resume', hint: 'PDF', keywords: 'cv pdf', run: function () {
      var a = el('a', { href: R.file, download: R.downloadName || '' });
      document.body.appendChild(a); a.click(); a.remove();
    } });
    if (has(P.email)) list.push({ label: 'Copy email', hint: P.email, keywords: 'mail contact', run: function () { copyEmail(null); } });
    if (has(links.linkedin)) list.push({ label: 'Open LinkedIn', hint: 'New tab', keywords: 'profile social', run: function () { window.open(links.linkedin, '_blank', 'noopener'); } });
    if (has(links.github)) list.push({ label: 'Open GitHub', hint: 'New tab', keywords: 'code repositories source', run: function () { window.open(links.github, '_blank', 'noopener'); } });
    list.push({ label: '60-second summary', hint: '?', keywords: 'recruiter overview quick', run: function () { openSummary(); } });
    list.push({ label: 'Show QR code', hint: 'Open on phone', keywords: 'qr phone scan mobile', run: function () { openQr(); } });
    return list;
  }

  function renderCommands(query) {
    var ul = $('#cmd-list');
    var q = (query || '').toLowerCase().trim();
    commands = buildCommands().filter(function (c) {
      return !q || (c.label + ' ' + c.keywords).toLowerCase().indexOf(q) !== -1;
    });
    activeIndex = 0;
    ul.textContent = '';
    if (!commands.length) {
      ul.appendChild(el('li', { class: 'cmdk-empty', text: 'No matches. Try "projects" or "resume".' }));
      $('#cmd-input').removeAttribute('aria-activedescendant');
      return;
    }
    commands.forEach(function (c, i) {
      var li = el('li', { id: 'cmd-item-' + i, role: 'option', class: 'cmdk-item', 'aria-selected': i === 0 ? 'true' : 'false' }, [
        el('span', { text: c.label }), el('span', { class: 'cmdk-hint', text: c.hint })
      ]);
      li.addEventListener('mousemove', function () { setActive(i); });
      li.addEventListener('click', function () { runCommand(i); });
      ul.appendChild(li);
    });
    setActive(0);
  }

  function setActive(i) {
    if (!commands.length) return;
    activeIndex = (i + commands.length) % commands.length;
    $all('#cmd-list .cmdk-item').forEach(function (li, n) { li.setAttribute('aria-selected', n === activeIndex ? 'true' : 'false'); });
    var current = $('#cmd-item-' + activeIndex);
    $('#cmd-input').setAttribute('aria-activedescendant', 'cmd-item-' + activeIndex);
    if (current && current.scrollIntoView) current.scrollIntoView({ block: 'nearest' });
  }

  function runCommand(i) {
    var c = commands[i];
    if (!c) return;
    var dlg = $('#cmd-dialog');
    dlg._opener = null;          // the action decides where focus goes
    closeDialog(dlg);
    c.run();
  }

  function openCommandMenu(opener) {
    var dlg = $('#cmd-dialog');
    setupDialog(dlg);
    var input = $('#cmd-input');
    input.value = '';
    renderCommands('');
    openDialog(dlg, opener);
    input.focus();
  }

  function commandMenu() {
    var input = $('#cmd-input');
    if (!input) return;
    input.addEventListener('input', function () { renderCommands(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIndex - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); runCommand(activeIndex); }
    });

    var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    if (isMac) $all('.js-mod-key').forEach(function (k) { k.textContent = '⌘'; });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName) || '';
      var typingInField = /INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        var dlg = $('#cmd-dialog');
        if (dlg.open) closeDialog(dlg); else openCommandMenu();
        return;
      }
      if (typingInField || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      if (e.key === '/') { e.preventDefault(); openCommandMenu(); }
      else if (e.key === '?') { e.preventDefault(); openSummary(); }
    });
  }

  /* ---------- 9. quick answers (keyword matching on site-data.js, not AI) ---------- */

  function linkPart(href, text) { return { href: href, text: text }; }

  function answerFor(question) {
    var q = ' ' + String(question || '').toLowerCase() + ' ';
    var name = firstName();
    var projects = (D.projects || []).filter(function (p) { return has(p.title); });

    if (/(contact|e-?mail|reach|phone|call|message|connect|get in touch)/.test(q)) {
      var parts = ['Email ' + name + ' at ', linkPart('mailto:' + P.email, P.email)];
      if (has(links.linkedin)) parts.push(' or message him on ', linkPart(links.linkedin, 'LinkedIn'));
      parts.push('.');
      return parts;
    }
    if (/(availab|join|notice|relocat|start|open to|hire|hiring|when can|free)/.test(q)) {
      var a = [has(P.status) ? P.status + '.' : name + ' is open to work.'];
      if (has(P.lookingFor)) a.push(' Roles: ' + P.lookingFor.join(', ') + '.');
      return a;
    }
    if (/(stack|skill|tech|language|framework|tool|know)/.test(q)) {
      var lines = skillLines().map(function (l) { return l.layer + ': ' + l.items.join(', ') + '. '; });
      if (has(D.languages)) lines.push('Languages: ' + D.languages.join(', ') + '.');
      return lines;
    }
    if (/(built|build|project|made|make|portfolio|app|work)/.test(q)) {
      var out = [name + ' has built ' + projects.length + ' project' + (projects.length === 1 ? '' : 's') + ': '];
      projects.forEach(function (p, i) {
        out.push((i ? '; ' : '') + p.title + (has(p.status) ? ' (' + p.status.toLowerCase() + ')' : '') + (has(p.summary) ? ', ' + oneLine(p.summary, 80).replace(/\.$/, '') : ''));
      });
      out.push('. ', linkPart('#project-section', 'See the projects'));
      return out;
    }
    if (/(educat|degree|college|universit|study|studied|graduat|b\.?tech|school|cgpa)/.test(q)) {
      return (D.education || []).map(function (e, i) { return (i ? ' ' : '') + e.title + ', ' + e.place + ' (' + e.years + ').'; });
    }
    if (/(resume|cv|biodata)/.test(q)) {
      var R = D.resume || {};
      return ['You can ', linkPart(R.file, 'download the resume (PDF)'), ' or press "Download Resume" at the top of the page.'];
    }
    if (/(blog|write|writing|article|newsletter|medium|post)/.test(q)) {
      var b = (D.blogs || [])[0];
      var res = [name + ' writes about AI and what he learns.'];
      if (b) res.push(' Latest: ', linkPart(b.url, b.title), '.');
      if (has(links.newsletter)) res.push(' Newsletter: ', linkPart(links.newsletter, '"Attention to AI" on LinkedIn'), '.');
      return res;
    }
    if (/(where|location|based|live|city|located)/.test(q)) {
      return [name + ' lives in ' + P.location + ' and is open to relocating anywhere in India.'];
    }
    if (/(learn|currently|right now|ai |machine learning|llm|gemini|rag)/.test(q)) {
      var L = D.currentlyLearning || {};
      return [name + ' is currently building ' + L.title + (has(L.tech) ? ' (' + L.tech.join(', ') + ')' : '') + (has(L.note) ? ': ' + L.note : '') + '.'];
    }
    if (/(github|source|code|repo)/.test(q)) {
      return ['His code is on ', linkPart(links.github, 'GitHub'), '.'];
    }
    if (/(test)/.test(q)) {
      return [(P.highlights || []).filter(function (h) { return /test/i.test(h); }).join(' ') || 'He writes automated tests with Jest and Supertest.'];
    }
    return ['I can answer questions about projects, skills, availability and contact. For anything else, email ', linkPart('mailto:' + P.email, P.email), '.'];
  }

  function chat() {
    var fab = $('#chat-fab'), panel = $('#chat-panel'), log = $('#chat-log'), form = $('#chat-form'), input = $('#chat-input');
    if (!fab || !panel) return;

    function addMessage(parts, who) {
      var msg = el('div', { class: 'chat-msg chat-' + who });
      (Array.isArray(parts) ? parts : [parts]).forEach(function (p) {
        if (typeof p === 'string') msg.appendChild(document.createTextNode(p));
        else if (p && p.href) {
          var internal = p.href.charAt(0) === '#';
          var a = el('a', { href: p.href, text: p.text });
          if (!internal && !/^mailto:/.test(p.href)) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
          if (internal) a.addEventListener('click', function (e) { e.preventDefault(); closePanel(false); scrollToSection(p.href); });
          msg.appendChild(a);
        }
      });
      log.appendChild(msg);
      log.scrollTop = log.scrollHeight;
    }

    function ask(question) {
      if (!has(question)) return;
      addMessage(question, 'user');
      addMessage(answerFor(question), 'bot');
    }

    var name = firstName();
    ['What has he built?', 'Is he available?', "What's his tech stack?", 'How do I contact him?'].forEach(function (c) {
      var chip = el('button', { type: 'button', class: 'chat-chip', text: c });
      chip.addEventListener('click', function () { ask(c); });
      $('#chat-chips').appendChild(chip);
    });

    function openPanel() {
      panel.hidden = false;
      fab.setAttribute('aria-expanded', 'true');
      if (!log.childNodes.length) addMessage('Hi! Ask me about ' + name + "'s projects, skills, availability or how to contact him.", 'bot');
      input.focus();
    }
    function closePanel(returnFocus) {
      panel.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      if (returnFocus !== false) fab.focus({ preventScroll: true });
    }

    fab.addEventListener('click', function () { if (panel.hidden) openPanel(); else closePanel(); });
    $('#chat-close').addEventListener('click', function () { closePanel(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]')) closePanel();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value;
      input.value = '';
      ask(q);
    });
  }

  /* ---------- 10. live GitHub status ---------- */

  function githubStatus() {
    var line = $('#github-status');
    var user = site.githubUser;
    if (!line || !has(user) || !window.fetch) return;
    var KEY = 'gh-status-v1-' + user;
    var HOUR = 3600 * 1000;

    function render(data) {
      if (!data || !data.pushedAt) { line.hidden = true; return; }
      var days = Math.floor((Date.now() - new Date(data.pushedAt).getTime()) / 86400000);
      if (isNaN(days) || days > 30 || days < 0) { line.hidden = true; return; }
      var ago = days === 0 ? 'today' : days === 1 ? 'yesterday' : days + ' days ago';
      line.textContent = '';
      line.appendChild(el('span', { class: 'status-dot', 'aria-hidden': 'true' }));
      line.appendChild(document.createTextNode(
        data.repos + ' public ' + (data.repos === 1 ? 'repository' : 'repositories') +
        ' · Last pushed code ' + ago + ' to ' + data.repo));
      line.hidden = false;
    }

    try {
      var cached = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (cached && Date.now() - cached.t < HOUR) { render(cached.data); return; }
    } catch (e) { /* storage blocked: just fetch */ }

    // Ask GitHub only when the banner is about to scroll into view: visitors who never get
    // that far cost no API calls (GitHub allows 60 an hour per visitor) and page load stays light.
    var banner = line.closest('section') || line;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); load(); }
      }, { rootMargin: '800px 0px' });
      io.observe(banner);
    } else {
      load();
    }

    function load() {
    var api = 'https://api.github.com/users/' + encodeURIComponent(user);
    function getJson(url) {
      return fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(function (r) {
        if (!r.ok) throw new Error('GitHub API ' + r.status);
        return r.json();
      });
    }
    Promise.all([getJson(api), getJson(api + '/events/public?per_page=100')]).then(function (res) {
      var profile = res[0], events = res[1] || [];
      var push = null;
      for (var i = 0; i < events.length; i++) { if (events[i].type === 'PushEvent') { push = events[i]; break; } }
      var data = push ? {
        repos: profile.public_repos,
        pushedAt: push.created_at,
        repo: String(push.repo && push.repo.name || '').replace(new RegExp('^' + user + '/', 'i'), '')
      } : null;
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), data: data })); } catch (e) { /* ignore */ }
      render(data);
    }).catch(function () {
      // Offline, blocked or rate-limited: hide the line quietly (and do not ask again for an hour).
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), data: null })); } catch (e) { /* ignore */ }
      line.hidden = true;
    });
    }
  }

  /* ---------- 11. contact form (Formspree) ---------- */

  function contactForm() {
    var form = $('#contact-form');
    if (!form || !has(site.formspreeId)) return;
    var status = $('#cf-status');
    var button = form.querySelector('button[type="submit"]');
    var fields = {
      name: { input: $('#cf-name'), error: $('#cf-name-error'), check: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; } },
      email: { input: $('#cf-email'), error: $('#cf-email-error'), check: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'; } },
      message: { input: $('#cf-message'), error: $('#cf-message-error'), check: function (v) { return v.trim().length >= 10 ? '' : 'Please write at least 10 characters.'; } }
    };

    function validate(key) {
      var f = fields[key];
      var msg = f.check(f.input.value);
      f.error.textContent = msg;
      f.input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) f.input.setAttribute('aria-describedby', f.error.id); else f.input.removeAttribute('aria-describedby');
      return !msg;
    }
    Object.keys(fields).forEach(function (k) {
      fields[k].input.addEventListener('blur', function () { if (fields[k].input.value) validate(k); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = Object.keys(fields).map(validate).every(Boolean);
      if (!ok) {
        status.className = 'form-status is-error';
        status.textContent = 'Please fix the highlighted fields.';
        var bad = form.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
        return;
      }
      button.disabled = true;
      var label = button.textContent;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';
      fetch('https://formspree.io/f/' + encodeURIComponent(site.formspreeId), {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
      }).then(function (r) {
        if (!r.ok) throw new Error('Formspree ' + r.status);
        form.reset();
        status.className = 'form-status is-success';
        status.textContent = "Message sent. I'll reply soon.";
      }).catch(function () {
        status.className = 'form-status is-error';
        status.textContent = 'Sorry, your message could not be sent. Please email me at ' + P.email + '.';
      }).then(function () {
        button.disabled = false;
        button.textContent = label;
      });
    });
  }

  /* ---------- 12. Google Analytics 4 (only when an ID is set) ---------- */

  function analytics() {
    var id = site.googleAnalyticsId;
    if (!has(id) || !/^G-[A-Z0-9]+$/i.test(id)) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }

  /* ---------- 13. footer: last updated ---------- */

  function lastUpdated() {
    var span = $('#last-updated');
    if (!span) return;
    var d = new Date(document.lastModified);
    // Without a Last-Modified header the browser reports "now": treat that as unknown.
    if (isNaN(d.getTime()) || Math.abs(Date.now() - d.getTime()) < 10000) return;
    span.textContent = 'Last updated ' + d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    span.hidden = false;
  }

  /* ---------- buttons with data-action ---------- */

  function actions() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      if (action === 'summary') openSummary(btn);
      else if (action === 'qr') openQr(btn);
      else if (action === 'copy-email') copyEmail(btn);
      else if (action === 'share') share(btn);
      else if (action === 'command-menu') openCommandMenu(btn);
    });
  }

  [[typing, 'typing'], [scrollProgress, 'scrollProgress'], [staggeredReveal, 'staggeredReveal'], [inPageLinks, 'inPageLinks'], [projects, 'projects'],
   [actions, 'actions'], [commandMenu, 'commandMenu'], [chat, 'chat'], [githubStatus, 'githubStatus'],
   [contactForm, 'contactForm'], [analytics, 'analytics'], [lastUpdated, 'lastUpdated']].forEach(function (f) { safe(f[0], f[1]); });
})();
