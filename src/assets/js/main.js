/* Every page loads this one file. It starts each behavior; each one lives
   in its own file and can be read without the others.

     sections.js      a lesson shows one section at a time, with Back/Continue
     menu.js          the sidebar as a slide-in menu on a phone
     lms-embed.js     ?embed: one section, or one page, inside an LMS frame
     theme.js         the dark mode button
     skip-link.js     "Skip to main content"
     announce.js      short messages spoken by a screen reader
     reveal.js        scrolls a newly opened block into view
     scroll-boxes.js  keyboard access to tables and code that scroll sideways
     practice.js      the practice blocks (grading.js compares the answers)
     activities.js    activity frames: their height and the fullscreen button
     lightbox.js      click a figure to see it large
     video.js         Vimeo's caption track, off
     copy.js          the Copy buttons on transcripts and example code
     review-mode.js   loads review mode for course staff who turned it on

   Nothing here needs a build step: the browser loads these files as they are. */
import { findLesson, startSections } from "./sections.js";
import { startMenu } from "./menu.js";
import { isEmbed, startEmbed } from "./lms-embed.js";
import { startTheme } from "./theme.js";
import { startSkipLink } from "./skip-link.js";
import { startReveal } from "./reveal.js";
import { startScrollBoxes } from "./scroll-boxes.js";
import { startPractice } from "./practice.js";
import { startActivities } from "./activities.js";
import { startLightbox } from "./lightbox.js";
import { startVideo } from "./video.js";
import { startCopyButtons } from "./copy.js";
import { startReviewMode } from "./review-mode.js";

/* Only a lesson page has sections; the home page and /review/ do not. */
const lesson = findLesson();
if (lesson && isEmbed()) {
  startEmbed(lesson);
} else if (lesson) {
  startSections(lesson);
  startMenu(lesson);
}

startReveal();
startSkipLink();
startScrollBoxes();
startTheme();
startPractice();
startActivities();
startLightbox();
startVideo();
startCopyButtons();
startReviewMode();
