/* Course shell behavior.
   The layout renders the sidebar and breadcrumb; the page content arrives as
   one flow with {% section "Title", "id" %} markers (rendered as .sectionbar).
   This script wraps each marker's content into a <section>, shows one at a
   time, fills the sidebar's section list, and wires Back/Continue, with
   prev/next pages read from data attributes the layout computed at build
   time. No content knowledge lives here. */

(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var main = document.querySelector("main");
  var body = document.querySelector("[data-content]");
  if (!main || !body) return;

  /* ---- split content at .sectionbar markers ---- */
  var sections = [];
  var bucket = null;
  function startSection(id, title) {
    var sec = document.createElement("section");
    sec.dataset.sec = id;
    sec.dataset.title = title;
    sections.push(sec);
    body.appendChild(sec);
    return sec;
  }
  [].slice.call(body.children).forEach(function (el) {
    if (el.classList && el.classList.contains("sectionbar")) {
      var t = el.querySelector(".sectiontitle");
      bucket = startSection(el.dataset.sec, t ? t.textContent.trim() : "Section");
      bucket.appendChild(el); /* keep the marker inside; CSS hides it */
    } else {
      /* content before the first marker: authors open with a section, but
         don't lose anything if one is missing */
      if (!bucket) bucket = startSection("introduction", "Introduction");
      bucket.appendChild(el);
    }
  });
  if (!sections.length) return;
  var secIds = sections.map(function (s) { return s.dataset.sec; });
  var heading = document.querySelector("[data-heading]");

  /* ---- embed mode ----
     ?embed on the URL drops the sidebar, breadcrumb and Continue buttons and
     shows just the section named in the hash (or the whole page when there is
     no hash), so a course management system can iframe one piece of a lesson.
     The frame reports its height to the host page so the iframe can be sized. */
  if (/(^|[?&])embed(=|&|$)/.test(location.search)) {
    document.documentElement.classList.add("embed");
    var theme = /[?&]theme=(light|dark)\b/.exec(location.search);
    if (theme) document.documentElement.setAttribute("data-theme", theme[1]);
    var only = secIds.indexOf(location.hash.replace("#", ""));
    if (only >= 0) {
      sections[only].classList.add("current");
      heading.textContent = sections[only].dataset.title;
    } else {
      document.documentElement.classList.add("embed-all");
      sections.forEach(function (s) { s.classList.add("current"); });
    }
    var report = function () {
      try { parent.postMessage({ type: "embed-height", height: document.documentElement.scrollHeight }, "*"); } catch (e) {}
    };
    report();
    window.addEventListener("load", report);
    if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
    return;
  }

  /* ---- targets for the #section links ----
     The sidebar and the Back/Continue links are real links to #section-id,
     and this script shows the section when the hash changes. A link to an id
     that is on no element is a broken link to an accessibility checker, so
     each section gets a target. The targets are hidden and sit at the very
     top of the page on purpose: a browser neither scrolls to a hidden target
     nor shows it, and it starts keyboard navigation from wherever the target
     is, so Tab on a freshly opened lesson still begins at the skip link. */
  var anchors = document.createElement("div");
  anchors.hidden = true;
  secIds.forEach(function (id) {
    if (document.getElementById(id)) return;
    var a = document.createElement("span");
    a.id = id;
    anchors.appendChild(a);
  });
  document.body.insertBefore(anchors, document.body.firstChild);

  /* ---- sidebar section list ---- */
  var secList = document.querySelector("[data-secs]");
  if (secList) {
    secList.innerHTML = sections.map(function (s) {
      return '<li><a href="#' + s.dataset.sec + '">' + s.dataset.title + "</a></li>";
    }).join("");
  }
  var sideSecs = secList ? [].slice.call(secList.children) : [];

  /* ---- section nav ---- */
  var d = main.dataset;
  var nav = document.querySelector("[data-secnav]");
  nav.hidden = false;
  var backBtn = nav.querySelector("[data-back]"), fwdBtn = nav.querySelector("[data-fwd]"),
      pos = nav.querySelector("[data-pos]");

  function idxFromHash() {
    var i = secIds.indexOf(location.hash.replace("#", ""));
    return i >= 0 ? i : 0;
  }
  /* The arrows are decoration: a screen reader would read "leftwards arrow".
     aria-label gives the link its name without them. */
  function label(btn, before, text, after) {
    btn.textContent = (before ? before + " " : "") + text + (after ? " " + after : "");
    btn.setAttribute("aria-label", text);
  }
  function show(i, scroll) {

    sections.forEach(function (s, j) { s.classList.toggle("current", j === i); });
    sideSecs.forEach(function (li, j) {
      li.classList.toggle("active", j === i);
      /* the same "you are here" for a screen reader as the highlight is for
         the eye. "step", not "true": the part above it is already the
         "current page", and on an overview both are called "Overview". */
      if (j === i) li.firstChild.setAttribute("aria-current", "step"); else li.firstChild.removeAttribute("aria-current");
    });
    heading.textContent = sections[i].dataset.title;
    pos.innerHTML = '<span class="vh">Section ' + (i + 1) + " of " + sections.length + "</span>" +
      '<span aria-hidden="true">' + (i + 1) + " / " + sections.length + "</span>";

    if (i > 0) {
      label(backBtn, "←", "Back"); backBtn.href = "#" + secIds[i - 1];
    } else if (d.prevUrl) {
      label(backBtn, "←", d.prevLabel); backBtn.href = d.prevUrl;
    } else {
      label(backBtn, "←", "All modules"); backBtn.href = d.homeUrl;
    }
    /* the last section of a unit's last page has nothing to continue to */
    fwdBtn.hidden = false;
    if (i < sections.length - 1) {
      label(fwdBtn, "", "Continue", "→"); fwdBtn.href = "#" + secIds[i + 1];
    } else if (d.nextUrl) {
      label(fwdBtn, "", "Next: " + d.nextLabel, "→"); fwdBtn.href = d.nextUrl;
    } else {
      fwdBtn.hidden = true;
    }
    if (scroll !== false) window.scrollTo({ top: 0 });
  }

  /* Changing section swaps the page under the reader without a page load, so
     nothing tells a screen reader it happened and keyboard focus is left on
     the link at the bottom. Moving focus to the heading announces the new
     section and puts the next Tab at its top. Not on first load, where the
     browser's own start-of-page focus is right. */
  window.addEventListener("hashchange", function () {
    show(idxFromHash());
    heading.focus({ preventScroll: true });
  });
  if (!location.hash) history.replaceState(null, "", "#" + secIds[0]);
  show(idxFromHash(), false);

  var side = document.getElementById("sidebar");
  document.addEventListener("keydown", function (e) {
    /* Arrow keys belong to whatever has focus: a text box, a slider, a
       scrolling table, or a button or link, where a stray press should do
       nothing rather than leave the section. So they change section only
       when nothing in particular has focus (the page itself, or the section
       heading, where focus lands after Continue). */
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    var t = e.target;
    if (t !== document.body && t !== document.documentElement && t !== heading && t !== main) return;
    if (document.querySelector("dialog[open]") || side.classList.contains("open")) return;
    if (e.key === "ArrowRight") fwdBtn.click();
    if (e.key === "ArrowLeft") backBtn.click();
  });

  /* ---- mobile drawer ----
     Also what a desktop browser shows when zoomed in far enough. Open, it
     behaves like a dialog: focus moves into it, the page behind is inert (not
     reachable by Tab or by a screen reader), Escape or the Close button shuts
     it and hands focus back to the Menu button. Closed, CSS takes it out of
     the tab order (see shell.css). */
  var menu = document.querySelector("[data-menu]");
  var scrim = document.querySelector("[data-scrim]");
  var closeBtn = side.querySelector("[data-menu-close]");
  var behind = [document.querySelector(".topbar"), main, document.querySelector("[data-skip]")];
  function setDrawer(open, refocus) {
    if (open) side.classList.add("was-open"); /* see shell.css: lets it slide shut before it is hidden */
    side.classList.toggle("open", open);
    document.body.classList.toggle("drawer-open", open);
    if (menu) menu.setAttribute("aria-expanded", open ? "true" : "false");
    behind.forEach(function (el) { if (el) el.inert = open; });
    if (open) {
      /* start where the reader is: the current section, else the current part */
      var first = side.querySelector(".side-secs li.active a") || side.querySelector("li.current > a") || side.querySelector("a");
      if (first) first.focus();
    } else if (refocus && menu) {
      menu.focus();
    }
  }
  function closeDrawer(refocus) { if (side.classList.contains("open")) setDrawer(false, refocus); }
  if (menu) menu.addEventListener("click", function () { setDrawer(true); });
  if (scrim) scrim.addEventListener("click", function () { closeDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { closeDrawer(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeDrawer(true); });
  /* a window widened past the phone layout while the drawer is open */
  window.addEventListener("resize", function () { if (window.innerWidth > 900) closeDrawer(false); });
  side.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a || !side.classList.contains("open")) return;
    closeDrawer(false);
    /* The section already on screen: no hashchange will come to move focus,
       and the link that had it has just been hidden. */
    if (a.getAttribute("href") === location.hash) heading.focus({ preventScroll: true });
  });
})();
