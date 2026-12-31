/* ==========================================================================
   SITE SCRIPT — builds shared header/footer and renders data-driven sections.
   You normally don't need to edit this file. Edit js/data.js instead.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE_DATA;
  var PAGE = document.body.getAttribute("data-page");
  var FALLBACK_IMG = "images/photo-1.svg";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function mailto(subject) {
    return "mailto:" + S.contactEmail + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  }

  function img(src, alt, cls) {
    return '<img class="' + (cls || "") + '" src="' + esc(src) + '" alt="' + esc(alt) +
      '" loading="lazy" onerror="this.onerror=null;this.src=\'' + FALLBACK_IMG + '\'">';
  }

  /* ---------- Header ---------- */
  function renderHeader() {
    var host = $("#site-header");
    if (!host) return;
    var links = S.nav.map(function (n) {
      var current = n.page === PAGE ? ' aria-current="page"' : "";
      return '<li><a href="' + n.href + '"' + current + ">" + esc(n.label) + "</a></li>";
    }).join("");

    host.className = "site-header";
    host.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(S.name) + ' — home">' +
          '<span class="brand-mark">SDA</span>' +
          '<span class="brand-text">Track &amp; Field<br>Leadership</span>' +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu">' +
          "<span></span><span></span><span></span>" +
        "</button>" +
        '<nav id="primary-nav" class="primary-nav" aria-label="Primary"><ul>' + links + "</ul></nav>" +
      "</div>";

    var toggle = $(".nav-toggle", host);
    var nav = $("#primary-nav", host);
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    $all("a", nav).forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

    function onScroll() { host.classList.toggle("is-scrolled", window.scrollY > 24); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var host = $("#site-footer");
    if (!host) return;
    var links = S.nav.map(function (n) {
      return '<li><a href="' + n.href + '">' + esc(n.label) + "</a></li>";
    }).join("");
    var socials = S.social.filter(function (s) { return s.url; }).map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + "</a></li>";
    }).join("");

    host.className = "site-footer";
    host.innerHTML =
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<p class="footer-wordmark">SDA<br>Track &amp; Field<br>Leadership</p>' +
          "<p>" + esc(S.tagline) + "</p>" +
        "</div>" +
        '<nav aria-label="Footer"><h2 class="footer-title">Explore</h2><ul class="footer-list">' + links + "</ul></nav>" +
        "<div>" +
          '<h2 class="footer-title">Connect</h2><ul class="footer-list">' +
            '<li><a href="' + mailto("") + '">' + esc(S.contactEmail) + "</a></li>" + socials +
            '<li><a href="' + esc(S.donateUrl) + '" target="_blank" rel="noopener noreferrer">Donate</a></li>' +
          "</ul>" +
        "</div>" +
      "</div>" +
      '<div class="container footer-bottom"><p>&copy; ' + new Date().getFullYear() + " " + esc(S.name) + ". All rights reserved.</p></div>";
  }

  /* ---------- Date helpers ---------- */
  function dateParts(ev) {
    if (!ev.date) return { month: "TBD", day: "—", full: "Date to be announced" };
    var d = new Date(ev.date + "T00:00:00");
    if (isNaN(d.getTime())) return { month: "TBD", day: "—", full: "Date to be announced" };
    return {
      month: d.toLocaleString("en-US", { month: "short" }),
      day: d.getDate(),
      full: d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })
    };
  }

  function sortedEvents() {
    var list = (window.EVENTS_DATA || []).map(function (e, i) { e._i = i; return e; });
    return list.sort(function (a, b) {
      if (a.date && b.date) return a.date < b.date ? -1 : a.date > b.date ? 1 : a._i - b._i;
      if (a.date) return -1;
      if (b.date) return 1;
      return a._i - b._i;
    });
  }

  /* ---------- Components ---------- */
  function eventRow(ev) {
    var p = dateParts(ev);
    var link = ev.linkUrl
      ? '<a class="text-link" href="' + esc(ev.linkUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ev.linkLabel || "More info") + " &rarr;</a>"
      : "";
    var placeholder = ev.placeholder ? '<span class="tag tag--outline">Placeholder</span>' : "";
    return (
      '<article class="event-row reveal" data-category="' + esc(ev.category) + '">' +
        '<div class="event-date" aria-label="' + esc(p.full) + '"><span class="event-month">' + esc(p.month) + '</span><span class="event-day">' + esc(p.day) + "</span></div>" +
        '<div class="event-body">' +
          '<div class="event-tags"><span class="tag">' + esc(ev.category) + "</span>" + placeholder + "</div>" +
          '<h3 class="event-title">' + esc(ev.title) + "</h3>" +
          '<p class="event-meta"><span>' + esc(ev.time || "Time TBD") + "</span><span>" + esc(ev.location || "Location TBD") + "</span></p>" +
          "<p>" + esc(ev.description) + "</p>" + link +
        "</div>" +
      "</article>"
    );
  }

  function featuredEvent(ev) {
    var p = dateParts(ev);
    var link = ev.linkUrl
      ? '<a class="btn btn--primary" href="' + esc(ev.linkUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ev.linkLabel || "More info") + "</a>"
      : "";
    var placeholder = ev.placeholder ? '<span class="tag tag--outline">Placeholder</span>' : "";
    return (
      '<article class="featured reveal">' +
        '<div class="featured-media">' + img(ev.image, ev.imageAlt || ev.title) + "</div>" +
        '<div class="featured-body">' +
          '<div class="event-tags"><span class="tag tag--pink">Featured</span><span class="tag">' + esc(ev.category) + "</span>" + placeholder + "</div>" +
          '<h2 class="display featured-title">' + esc(ev.title) + "</h2>" +
          '<dl class="featured-meta">' +
            "<div><dt>Date</dt><dd>" + esc(p.full) + "</dd></div>" +
            "<div><dt>Time</dt><dd>" + esc(ev.time || "Time TBD") + "</dd></div>" +
            "<div><dt>Location</dt><dd>" + esc(ev.location || "Location TBD") + "</dd></div>" +
          "</dl>" +
          "<p>" + esc(ev.description) + "</p>" + link +
        "</div>" +
      "</article>"
    );
  }

  function profileCard(m) {
    var facts = "";
    if (m.event || m.snack) {
      facts = '<dl class="profile-facts">' +
        "<div><dt>Event</dt><dd>" + esc(m.event || "—") + "</dd></div>" +
        "<div><dt>Meet day snack</dt><dd>" + esc(m.snack || "—") + "</dd></div>" +
      "</dl>";
    }
    var bio = m.bio ? "<p class=\"profile-bio\">" + esc(m.bio) + "</p>" : "";
    return (
      '<article class="profile reveal">' +
        '<div class="profile-photo">' + img(m.photo, "Portrait of " + m.name) + "</div>" +
        '<p class="profile-meta"><span>' + esc(m.role) + "</span><span>" + esc(m.grade) + "</span></p>" +
        '<h3 class="profile-name">' + esc(m.name) + "</h3>" + facts + bio +
      "</article>"
    );
  }

  function highlightCard(h) {
    return (
      '<article class="highlight reveal">' +
        '<div class="highlight-media">' + img(h.image, h.imageAlt || h.title) + "</div>" +
        '<div class="highlight-body"><span class="tag tag--pink">' + esc(h.tag) + "</span>" +
        '<h3 class="highlight-title">' + esc(h.title) + "</h3><p>" + esc(h.text) + "</p></div>" +
      "</article>"
    );
  }

  function faqItem(f) {
    var flag = f.confirm ? '<span class="tag tag--outline">Team to confirm</span>' : "";
    return (
      '<details class="faq-item reveal"><summary><span>' + esc(f.q) + '</span><span class="faq-icon" aria-hidden="true"></span></summary>' +
      '<div class="faq-answer"><p>' + esc(f.a) + "</p>" + flag + "</div></details>"
    );
  }

  /* ---------- Page renderers ---------- */
  function fill(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  function renderMarquee() {
    var words = S.marquee.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    fill("marquee-track", '<div class="marquee-set">' + words + '</div><div class="marquee-set" aria-hidden="true">' + words + "</div>");
  }

  function renderMission() {
    fill("mission-list", S.mission.map(function (m, i) {
      return '<li class="reveal"><span class="num">0' + (i + 1) + "</span><h3>" + esc(m.title) + "</h3><p>" + esc(m.text) + "</p></li>";
    }).join(""));
  }

  function renderHighlights() {
    fill("highlights-grid", (window.HIGHLIGHTS_DATA || []).map(highlightCard).join(""));
  }

  function renderHomeEvents() {
    fill("home-events", sortedEvents().slice(0, 3).map(eventRow).join(""));
  }

  function renderEventsPage() {
    var all = sortedEvents();
    if (!all.length) return;
    var feat = all.filter(function (e) { return e.featured; })[0] || all[0];
    fill("featured-event", featuredEvent(feat));

    var rest = all.filter(function (e) { return e !== feat; });
    var cats = ["All"];
    all.forEach(function (e) { if (cats.indexOf(e.category) === -1) cats.push(e.category); });

    fill("event-filters", cats.map(function (c, i) {
      return '<button type="button" class="filter" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
    }).join(""));
    fill("event-list", rest.map(eventRow).join(""));

    var list = document.getElementById("event-list");
    var empty = document.getElementById("event-empty");
    $all(".filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        $all(".filter").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        var shown = 0;
        $all(".event-row", list).forEach(function (row) {
          var match = f === "All" || row.getAttribute("data-category") === f;
          row.hidden = !match;
          if (match) { shown++; row.classList.add("is-visible"); }
        });
        if (empty) empty.hidden = shown > 0;
      });
    });
  }

  function renderTeam() {
    fill("team-grid", (window.TEAM_DATA || []).map(profileCard).join(""));
  }

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function renderFaq() {
    var items = window.FAQ_DATA || [];
    var cats = window.FAQ_CATEGORIES || [];
    // any category used in the data but missing from FAQ_CATEGORIES still shows up
    items.forEach(function (f) { if (f.category && cats.indexOf(f.category) === -1) cats.push(f.category); });

    var groups = cats.filter(function (c) {
      return items.some(function (f) { return f.category === c; });
    });
    var uncategorized = items.filter(function (f) { return !f.category; });

    var html = groups.map(function (c) {
      var id = "faq-" + slug(c);
      return '<section class="faq-group" id="' + id + '" aria-labelledby="' + id + '-title">' +
        '<h3 class="faq-group-title" id="' + id + '-title">' + esc(c) + "</h3>" +
        items.filter(function (f) { return f.category === c; }).map(faqItem).join("") +
        "</section>";
    }).join("");
    if (uncategorized.length) {
      html += '<section class="faq-group"><h3 class="faq-group-title">More</h3>' + uncategorized.map(faqItem).join("") + "</section>";
    }
    fill("faq-list", html);

    fill("faq-nav", groups.map(function (c) {
      return '<a href="#faq-' + slug(c) + '">' + esc(c) + "</a>";
    }).join(""));
  }

  function renderSupport() {
    var D = window.SUPPORT_DATA;
    if (!D) return;
    fill("funds-list", D.funds.map(function (f, i) {
      return '<li class="reveal"><span class="num">0' + (i + 1) + "</span><h3>" + esc(f.title) + "</h3><p>" + esc(f.text) + "</p></li>";
    }).join(""));
    fill("ways-grid", D.ways.map(function (w) {
      return '<article class="way reveal"><h3>' + esc(w.title) + "</h3><p>" + esc(w.text) + '</p><a class="text-link" href="' + mailto(w.subject) + '">' + esc(w.linkLabel) + " &rarr;</a></article>";
    }).join(""));
  }

  /* ---------- Shared link wiring ---------- */
  function wireLinks() {
    $all("[data-donate]").forEach(function (a) {
      a.setAttribute("href", S.donateUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
    $all("[data-mailto]").forEach(function (a) {
      a.setAttribute("href", mailto(a.getAttribute("data-mailto")));
    });
    $all("[data-email-text]").forEach(function (el) { el.textContent = S.contactEmail; });
    var note = document.getElementById("donate-note");
    if (note) note.hidden = S.donateUrl.indexOf("example.com") === -1;
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = $all(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Boot ---------- */
  renderHeader();
  renderFooter();
  renderMarquee();
  renderMission();
  renderHighlights();
  renderHomeEvents();
  renderEventsPage();
  renderTeam();
  renderFaq();
  renderSupport();
  wireLinks();
  initReveal();
})();