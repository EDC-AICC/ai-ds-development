/* Practice blocks: {% choice %}, {% answer %} and {% sort %}.
   Each block is plain HTML that can be read and opened with no script (the
   feedback sits in <details>). This file adds the checking: one option open
   at a time, a typed answer compared with the accepted ones, and pile buttons
   with a count at the end. Nothing is saved or sent anywhere.
   {% reflect %} needs no script.
   What a sighted reader sees change (a message appearing, a pile button
   filling in) is also said to a screen reader: messages sit in role="status"
   regions, and each sort pick is spoken through the page's live region. */

(function () {
  "use strict";

  function each(root, sel, fn) { [].forEach.call(root.querySelectorAll(sel), fn); }
  function say(msg) { if (window.aidsSay) window.aidsSay(msg); }
  function reveal(el) { if (window.aidsReveal) window.aidsReveal(el); }

  /* "Show the answer" reads "Hide the answer" while the answer is open, so a
     right answer that opens it by itself does not leave a button that says
     it will show what is already showing (and then hides it). */
  each(document, ".pb-reveal > summary", function (sum) {
    if (sum.textContent.trim() !== "Show the answer") return;
    var d = sum.parentNode;
    d.addEventListener("toggle", function () { sum.textContent = d.open ? "Hide the answer" : "Show the answer"; });
  });

  /* "$1,840.00" and "1840" are the same answer; so are "Completed." and "completed". */
  function norm(s) {
    return String(s).toLowerCase().trim().replace(/\s+/g, " ")
      .replace(/^["'$]+/, "").replace(/["'.]+$/, "").replace(/(\d),(?=\d{3}(\D|$))/g, "$1");
  }
  function same(a, b) {
    a = norm(a); b = norm(b);
    if (a === b) return true;
    return a !== "" && b !== "" && !isNaN(a) && !isNaN(b) && Number(a) === Number(b);
  }

  /* The one number in what was typed, so "3000 dollars", "$3,000 a week",
     "3k" and "two contracts" are graded as 3000, 3000, 3000 and 2. null when
     there is no number, or more than one ("2 of the 6"). */
  var WORDS = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
  var MULT = { k: 1e3, thousand: 1e3, million: 1e6 };
  function theNumber(s) {
    var t = norm(s).replace(/[a-z]+/g, function (w) { return WORDS.hasOwnProperty(w) ? String(WORDS[w]) : w; });
    var re = /(^|[^a-z0-9.])(-?\d+(?:\.\d+)?)(?:\s*(k|thousand|million)(?![a-z]))?/g, m, found = [];
    while ((m = re.exec(t))) {
      var n = Number(m[2]) * (m[3] ? MULT[m[3]] : 1);
      if (found.indexOf(n) < 0) found.push(n);
    }
    return found.length === 1 ? found[0] : null;
  }
  /* Only for an expected answer that is a number: text answers ("Clinic B")
     are still compared whole. */
  function sameNumber(expected, typed) {
    expected = norm(expected);
    if (expected === "" || isNaN(expected)) return false;
    var n = theNumber(typed);
    return n !== null && n === Number(expected);
  }

  /* choice: opening an option closes the others */
  each(document, ".pb-choice", function (root) {
    each(root, ".pb-opt", function (opt) {
      opt.addEventListener("toggle", function () {
        if (!opt.open) return;
        each(root, ".pb-opt", function (other) { if (other !== opt) other.open = false; });
        /* right or wrong shows as green or orange; say it as well */
        say(opt.hasAttribute("data-right") ? "Correct." : "Not the answer.");
      });
    });
  });

  /* answer: check what was typed */
  each(document, ".pb-answer", function (root) {
    var form = root.querySelector(".pb-form"), input = root.querySelector(".pb-input");
    var msg = root.querySelector(".pb-msg"), answer = root.querySelector(".pb-reveal");
    var accept = [];
    try { accept = JSON.parse(root.dataset.accept || "[]"); } catch (e) { return; }
    form.hidden = false;
    /* .pb-form is a div (see the answer shortcode), so Enter is wired here */
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
    form.querySelector(".pb-btn").addEventListener("click", check);
    function check() {
      var typed = input.value;
      if (!norm(typed)) return;
      var was = msg.hidden ? null : msg.innerHTML;
      msg.hidden = false;
      fill();
      /* The same answer checked twice gives the same message, and a status
         region whose text does not change is not spoken again: say it. */
      if (msg.innerHTML === was) say(msg.textContent);
      function fill() {
        /* What was typed is tried as written first, against the answers and
           then the "If N:" lines, so "15%" finds "If 15%:" before "If 15:".
           Then the number in it is tried the same way. */
        var right = false, nudge = null;
        [same, sameNumber].forEach(function (match) {
          if (right || nudge) return;
          right = accept.some(function (a) { return match(a, typed); });
          if (right) return;
          each(root, "[data-when]", function (n) { if (!nudge && match(n.dataset.when, typed)) nudge = n; });
        });
        if (right) {
          msg.className = "pb-msg good";
          msg.textContent = "Correct.";
          if (answer.open) reveal(msg); else answer.open = true; /* opening it scrolls it into view */
          return;
        }
        nudge = nudge || root.querySelector("[data-hint]");
        msg.className = "pb-msg warn";
        if (nudge) msg.innerHTML = nudge.innerHTML;
        else msg.textContent = "Check your work and try again.";
        reveal(msg);
      }
    }
  });

  /* sort: one pick per item, then a count */
  each(document, ".pb-sort", function (root) {
    var msg = root.querySelector(".pb-msg");
    var total = root.querySelectorAll(".pb-item").length, done = 0, right = 0;
    root.classList.add("js");
    each(root, ".pb-item", function (item) {
      var btns = item.querySelector(".pb-btns");
      btns.hidden = false;
      btns.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b || item.dataset.done) return;
        item.dataset.done = "1";
        done++;
        var ok = b.dataset.v === item.dataset.b;
        if (ok) right++;
        b.classList.add("on");
        /* aria-disabled, not disabled: a disabled button drops keyboard focus
           in some browsers, and the reader would lose their place. The
           data-done check above is what stops a second pick. */
        each(btns, "button", function (x) {
          x.setAttribute("aria-disabled", "true");
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
          /* the pick keeps its Tab stop (focus is on it); the others are spent */
          if (x !== b) x.setAttribute("tabindex", "-1");
        });
        item.classList.add(ok ? "right" : "miss");
        var rv = item.querySelector(".pb-reveal");
        rv.open = true;
        /* Right or wrong shows as a color on the pile name; say it too. */
        var why = rv.querySelector(".pb-why");
        var spoken = (ok ? "Correct. " : "Not quite. ") + (why ? why.textContent.trim() : "");
        if (done === total) {
          msg.hidden = false;
          msg.className = "pb-msg" + (right === total ? " good" : "");
          msg.textContent = "You matched " + right + " of " + total + ".";
          /* one announcement: the pick, then the count */
          spoken += " " + msg.textContent;
          setTimeout(function () { reveal(msg); }, 0);
        }
        say(spoken);
      });
    });
  });
})();
