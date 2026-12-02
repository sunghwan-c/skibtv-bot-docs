const rail = document.querySelector("#rail");
const menu = document.querySelector("#menubtn");
function toggleMenu(open) {
  rail.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () =>
  toggleMenu(!rail.classList.contains("open")),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && rail.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (
    rail.classList.contains("open") &&
    !menu.contains(event.target) &&
    (!rail.contains(event.target) || event.target.closest("a"))
  )
    toggleMenu(false);
});
document.querySelector("nav .selected")?.setAttribute("aria-current", "page");
for (const slot of document.querySelectorAll("[data-media]")) {
  for (const item of window.guideMedia[slot.dataset.media] || []) {
    const figure = document.createElement("figure");
    const element = document.createElement(
      item.type === "video" ? "video" : "img",
    );
    if (item.type === "video") {
      element.controls = true;
      element.playsInline = true;
      element.preload = "metadata";
      element.setAttribute("aria-label", item.description);
    } else {
      element.alt = item.description;
      element.loading = "lazy";
    }
    element.src = item.url;
    figure.append(element);
    if (item.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption;
      figure.append(caption);
    }
    slot.append(figure);
  }
}
