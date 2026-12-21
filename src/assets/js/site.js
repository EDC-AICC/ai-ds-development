/* Theme toggle, activity frames (fullscreen button and reported heights),
   a lightbox for figures, and the small accessibility helpers every page
   shares: the skip link, spoken status messages, and keyboard access to
   anything that scrolls on its own. */
(function () {
  "use strict";

  /* Resolved now: document.currentScript is only set while this file runs. */
  var SCRIPT_SRC = document.currentScript ? document.currentScript.src : "";

  /* The no-flash script in <head> has already set data-theme; wire the button. */
  var THEME_KEY = "aids-theme";

  function currentTheme() {
    var set = document.documentElement.getAttribute("data-theme");
    if (set) return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* The button is named "Dark mode" and says whether it is on. */
  function initTheme() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.setAttribute("aria-pressed", currentTheme() === "dark" ? "true" : "false");
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      btn.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
    });
  }

  /* "Skip to main content": focus goes to the page heading (a lesson page's
     heading is the section title) or to <main>. Handled here rather than left
     to the #main link so the lesson shell does not read it as a section. */
  function initSkip() {
    var skip = document.querySelector("[data-skip]");
    if (!skip) return;
    skip.addEventListener("click", function (e) {
      var to = document.querySelector("[data-heading]") || document.getElementById("main");
      if (!to) return;
      e.preventDefault();
      to.focus();
      to.scrollIntoView({ block: "start" });
    });
  }

  /* One polite live region for the whole page: say("Copied") is spoken by a
     screen reader and shows nothing. It sits outside the lesson text. The
     message is wiped once it has been spoken, or a reader going down the
     page later meets an old "Correct" at the bottom of a new section. */
  var live, liveClear;
  function say(msg) {
    if (!live) return;
    live.textContent = "";
    clearTimeout(liveClear);
    setTimeout(function () { live.textContent = msg; }, 50);
    liveClear = setTimeout(function () { live.textContent = ""; }, 7000);
  }
  function initLive() {
    live = document.createElement("div");
    live.className = "vh";
    live.setAttribute("role", "status");
    live.setAttribute("data-live", "");
    document.body.appendChild(live);
    window.aidsSay = say; /* blocks.js announces sort results through it */
  }

  /* Something that opens or appears below the bottom of the window (a fold's
     contents, the feedback after Check) is scrolled up into view, but never
     so far that what was pressed goes off the top: a keyboard user would
     otherwise not know anything happened. */
  var TOP = 72; /* clear of the sticky top bar */
  function reveal(el) {
    if (!el || !el.getBoundingClientRect) return;
    var r = el.getBoundingClientRect(), h = window.innerHeight;
    if (!r.height || r.bottom <= h) return;
    var by = Math.min(r.bottom - h + 16, r.top - TOP);
    if (by > 0) window.scrollBy({ top: by, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function initReveal() {
    window.aidsReveal = reveal;
    /* Only folds opened after the page has loaded, never those that start open. */
    var ready = false;
    window.addEventListener("load", function () { setTimeout(function () { ready = true; }, 300); });
    document.addEventListener("toggle", function (e) {
      var d = e.target;
      if (ready && d.open && d.tagName === "DETAILS") reveal(d);
    }, true);
  }

  /* A table, code block or transcript wider or taller than its box scrolls
     inside it. A mouse or a finger can do that; a keyboard can only if the
     box takes focus. So a box gets a tab stop while it actually scrolls, and
     loses it when it no longer does (a wider window, a closed block). */
  function initScrollables() {
    var boxes = document.querySelectorAll(".tablescroll, pre, .transcript-body");
    if (!boxes.length || !window.ResizeObserver) return;
    function name(box) {
      if (box.matches(".transcript-body")) return "Transcript";
      if (box.matches("pre")) return "Code";
      var cap = box.querySelector("caption");
      return cap ? cap.textContent.trim() : "Table";
    }
    function check(box) {
      var scrolls = box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1;
      if (scrolls && !box.hasAttribute("tabindex")) {
        box.setAttribute("tabindex", "0");
        box.setAttribute("role", "group");
        box.setAttribute("aria-label", name(box) + ", scrollable");
      } else if (!scrolls && box.hasAttribute("tabindex")) {
        box.removeAttribute("tabindex"); box.removeAttribute("role"); box.removeAttribute("aria-label");
      }
    }
    var ro = new ResizeObserver(function (entries) { entries.forEach(function (en) { check(en.target); }); });
    [].forEach.call(boxes, function (box) { ro.observe(box); });
    /* The observer answers a frame later, and only when the box itself
       changes size. So also look now, once everything has loaded (a late
       font can widen a table inside a box that stays the same size), and
       whenever the page shows something new: another section, an opened
       fold. Otherwise a reader, or a checker, that arrives in that first
       frame finds a scrolling box it cannot reach. */
    function checkAll() { [].forEach.call(boxes, check); }
    checkAll();
    window.addEventListener("load", checkAll);
    window.addEventListener("hashchange", function () { setTimeout(checkAll, 0); });
    document.addEventListener("toggle", checkAll, true);
  }

  /* Re-asking on resize is redundant: an activity watches for that itself.
     A frame left at a stale height shows a scrollbar, which is the one
     failure worth five lines to avoid. */
  function initActivityHeights() {
    var frames = [].slice.call(document.querySelectorAll(".activity-embed iframe"));
    if (!frames.length) return;

    window.addEventListener("message", function (e) {
      var d = e.data;
      if (!d || d.type !== "activity-height" || typeof d.height !== "number") return;
      frames.forEach(function (f) {
        if (f.contentWindow === e.source) f.style.height = d.height + "px";
      });
    });

    function ping(f) {
      try { f.contentWindow.postMessage({ type: "activity-height-request" }, "*"); } catch (err) {}
    }
    function pingAll() { frames.forEach(ping); }

    /* A lazily-loaded frame can finish before the listener above exists, so
       ask each one again once it is there. */
    frames.forEach(function (f) {
      f.addEventListener("load", function () { ping(f); });
      ping(f);
    });

    var t;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(pingAll, 120);
    });
  }

  function initFullscreen() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-fullscreen]");
      if (!btn) return;
      var f = btn.closest(".activity-embed").querySelector("iframe");
      var go = f.requestFullscreen || f.webkitRequestFullscreen;
      if (go) { go.call(f); say("Full screen. Press Escape to leave."); }
    });
  }

  /* Click a figure to see it large; Esc, the X, or a click outside closes it.
     The picture stays a picture to a screen reader (its description is its
     alt text). Keyboard users get a real "Enlarge image" button after it,
     which appears when it has focus. Logos are not enlarged. */
  function initLightbox() {
    var figures = document.querySelectorAll("figure.figure:not(.logos) img");
    if (!figures.length || typeof HTMLDialogElement === "undefined") return;

    var dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Enlarged image");
    dlg.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close enlarged image"><span aria-hidden="true">×</span></button><img alt="">';
    document.body.appendChild(dlg);
    var big = dlg.querySelector("img");

    dlg.querySelector(".lightbox-close").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dlg.open) dlg.close(); });

    [].forEach.call(figures, function (img) {
      function open() { big.src = img.currentSrc || img.src; big.alt = img.alt; dlg.showModal(); }
      img.addEventListener("click", open);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "skip figure-zoom";
      btn.textContent = "Enlarge image";
      btn.addEventListener("click", open);
      img.insertAdjacentElement("afterend", btn);
    });
  }

  /* The recordings have captions burned into the picture, so Vimeo's own
     caption track would print the same words twice. Turn it off once the
     player says it is ready, and again on play in case it comes back. */
  function initVimeoCaptions() {
    var frames = [].slice.call(document.querySelectorAll("iframe[data-vimeo]"));
    if (!frames.length) return;
    var ORIGIN = "https://player.vimeo.com";

    function send(f, method, value) {
      try { f.contentWindow.postMessage(JSON.stringify({ method: method, value: value }), ORIGIN); } catch (e) {}
    }

    window.addEventListener("message", function (e) {
      if (e.origin !== ORIGIN) return;
      var d = e.data;
      if (typeof d === "string") { try { d = JSON.parse(d); } catch (err) { return; } }
      if (!d || (d.event !== "ready" && d.event !== "play")) return;
      frames.forEach(function (f) {
        if (f.contentWindow !== e.source) return;
        if (d.event === "ready") send(f, "addEventListener", "play");
        send(f, "disableTextTrack");
      });
    });

    /* Asking the player to say "ready" covers one that finished loading
       before the listener above existed. */
    frames.forEach(function (f) {
      f.addEventListener("load", function () { send(f, "addEventListener", "ready"); });
    });
  }

  /* Copy buttons: a transcript's paragraphs, or an example code block. */
  function initCopyButtons() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy-transcript], [data-copy-code]");
      if (!btn) return;
      var text;
      if (btn.hasAttribute("data-copy-code")) {
        text = btn.closest("details.excode").querySelector("pre code").textContent;
      } else {
        var body = btn.closest("details.transcript").querySelector(".transcript-body");
        text = [].map.call(body.querySelectorAll("p"), function (p) { return p.textContent; }).join("\n\n");
      }
      var label = btn.textContent;
      function done(msg) { btn.textContent = msg; say(msg); setTimeout(function () { btn.textContent = label; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { done("Copy failed"); });
      } else {
        done("Copy failed");
      }
    });
  }

  /* Review mode for course staff (see /review/). Students never load it: the
     module is requested only after a reviewer turns review mode on, or opens
     a link with ?review, and never inside an LMS embed. A module script tag
     rather than import(), so older browsers can still parse this file. */
  function initReview() {
    if (!SCRIPT_SRC || /(^|[?&])embed(=|&|$)/.test(location.search)) return;
    var on = false;
    try {
      if (/(^|[?&])review(=|&|$)/.test(location.search)) {
        localStorage.setItem("aids-review", '"on"');
        /* Drop ?review once honoured, or Exit (which reloads) would turn
           review mode straight back on. */
        var u = new URL(location.href);
        u.searchParams.delete("review");
        history.replaceState(history.state, "", u.pathname + u.search + u.hash);
      }
      on = localStorage.getItem("aids-review") === '"on"';
    } catch (e) {}
    if (!on) return;
    var s = document.createElement("script");
    s.type = "module";
    s.src = new URL("../review/review.js", SCRIPT_SRC).href;
    document.body.appendChild(s);
  }

  function init() { initLive(); initReveal(); initSkip(); initScrollables(); initTheme(); initActivityHeights(); initFullscreen(); initLightbox(); initVimeoCaptions(); initCopyButtons(); initReview(); }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
