# Writing an activity

An activity is a small interactive page. Each one is a single self-contained HTML file in this folder, carrying its own markup, styles and script, and making no external requests.

A lesson page embeds it in an iframe:

```
{% activity "analysts-toolkit.html", "The analyst's toolkit", "660px" %}
```

That draws a card with a title bar linking to the activity on its own, a fullscreen button, and the iframe beneath. The third argument is the frame's height before any JavaScript runs. The activity finds its height on load, so it only has to be approximate.

## The two shared files

Include both, with relative paths so they resolve from the dev server, the deployed site and the file system alike:

```html
<link rel="stylesheet" href="../assets/activity/base.css">  <!-- before your <style> -->
<script src="../assets/activity/embed.js"></script>         <!-- before </body> -->
```

**base.css** gives you the color variables, `box-sizing`, and the transparent `html,body` reset that lets the activity sit flush in its frame. Activities are light-themed no matter what the page around them is doing. It also has `.vh` (text only a screen reader gets), `--edge` (a border color with 3:1 contrast, for a control whose border is the only thing showing where it is; `--line` is for decoration), and a rule that stills animation for readers who ask for reduced motion.

**embed.js** measures the activity and tells the page how tall to make the frame, so there is never a scrollbar inside it and never dead space under it. It needs `class="activity"` on your outer element. Nothing to configure, and no height handling of your own.

The frame follows your content, which means it grows and shrinks as a student clicks. That is the accepted trade: content below the activity shifts a little, and in exchange nothing scrolls and nothing is padded out.

The rest is yours.

## Before it ships

- Reads well at 571px, the real width of the embed on a lesson page
- Still works at 335px, a small phone
- No sideways scrollbar, and no scrollbar inside the frame, in any state at either width
- No title inside the activity, since the card's title bar already shows it
- Anything clickable is a real `<button>` with a visible focus state

## Accessibility

Every activity meets WCAG 2.2 AA. The ones in this folder are worked examples.

- The card is a `<main class="activity">` and starts with the activity's name in `<h1 class="vh">`: no visible title, but a screen reader and a checker both need one.
- The whole activity can be done from the keyboard, start to finish, including Start over.
- A control says what it is and what state it is in: `aria-pressed` on a toggle, `disabled` on a spent button, the full tabs or radio pattern if it looks like tabs or radios.
- Redrawing with `innerHTML` destroys the focused element. After a redraw, put focus back on the same control, always with `focus({preventScroll:true})` so the lesson page around the frame does not jump.
- Feedback that appears after an action goes in a small `role="status"` element that is on the page from the start. Never make a large area live: it would be read out whole on every change.
- Color is never the only signal. Right, wrong, chosen and done each have a mark or words as well, and `.vh` text says the same to a screen reader.
- Text has 4.5:1 contrast with what is behind it, including text dimmed with opacity. A chart or diagram has its numbers in text next to it.
- Nothing scrolls sideways or is cut off at 320px wide.
