/* Click a figure to see it large; Escape, the X, or a click outside closes
   it. The picture stays a picture to a screen reader (its description is
   its alt text). Keyboard users get a real "Enlarge image" button after it,
   which appears when it has focus. Logos are not enlarged. */

export function startLightbox() {
  const images = document.querySelectorAll("figure.figure:not(.logos) img");
  if (!images.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Enlarged image");
  dialog.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close enlarged image"><span aria-hidden="true">×</span></button><img alt="">';
  document.body.appendChild(dialog);
  const large = dialog.querySelector("img");

  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && dialog.open) dialog.close(); });

  images.forEach((img) => {
    const open = () => {
      large.src = img.currentSrc || img.src;
      large.alt = img.alt;
      dialog.showModal();
    };
    img.addEventListener("click", open);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "skip figure-zoom";
    button.textContent = "Enlarge image";
    button.addEventListener("click", open);
    img.insertAdjacentElement("afterend", button);
  });
}
