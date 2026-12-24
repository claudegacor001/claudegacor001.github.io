"use strict";

// Navigasi: latar muncul setelah digulir, menu ponsel, dan penanda bagian aktif.
const nav = document.getElementById("nav");
const menuButton = document.getElementById("menu-button");
const links = [...document.querySelectorAll("#menu a")];

const onScroll = () => nav.classList.toggle("scrolled", scrollY > 20);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  menuButton.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}
menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
links.forEach((link) => link.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
links.forEach((link) => spy.observe(document.querySelector(link.hash)));

// Cerita proyek dibuka di dialog bawaan browser.
document.querySelectorAll(".open").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.dialog);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= box.left && event.clientX <= box.right &&
      event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) dialog.close();
  });
});

// Percikan warna ala syntax highlighting dari label di sekitar potret.
const sparkColors = ["#f0eaf3", "#c9b0d6", "#9c83a6", "#aaa6dc", "#8f97c9", "#d3a4be"];
const sparkGlyphs = ["{", "}", "<", "/>", ";", "=>", "0", "1", "$", "#"];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function emitSpark(item) {
  const { offsetWidth: width, offsetHeight: height } = item;
  const angle = Math.random() * Math.PI * 2;
  const reach = 30 + Math.random() * 50;
  const x = width / 2 + (Math.cos(angle) * width) / 2;
  const y = height / 2 + (Math.sin(angle) * height) / 2;
  const endX = x + Math.cos(angle) * reach;
  const endY = y + Math.sin(angle) * reach;

  const spark = document.createElement("i");
  spark.className = "spark";
  spark.setAttribute("aria-hidden", "true");
  spark.style.setProperty("--spark", pick(sparkColors));
  const isGlyph = Math.random() < 0.4;
  if (isGlyph) spark.textContent = pick(sparkGlyphs);
  item.append(spark);

  const turn = isGlyph ? 0 : Math.atan2(endY - y, endX - x);
  const at = (px, py, scale) =>
    `translate(${px}px, ${py}px) translate(-50%, -50%) rotate(${turn}rad) scale(${scale})`;
  spark.animate(
    [
      { transform: at(x, y, 0.4), opacity: 0 },
      { transform: at(x + (endX - x) * 0.3, y + (endY - y) * 0.3, 1.1), opacity: 1, offset: 0.15 },
      { transform: at(x + (endX - x) * 0.85, y + (endY - y) * 0.85 + 4, 0.9), opacity: 1, offset: 0.65 },
      { transform: at(endX, endY + 10, 0.5), opacity: 0 },
    ],
    { duration: 1500 + Math.random() * 900, easing: "cubic-bezier(0.2, 0.6, 0.5, 1)" }
  ).finished.finally(() => spark.remove());
}

document.querySelectorAll(".tags li").forEach((item) => {
  let timer;
  const stop = () => clearInterval(timer);
  item.addEventListener("pointerenter", () => {
    stop();
    if (reducedMotion.matches) return;
    for (let i = 0; i < 9; i += 1) emitSpark(item);
    timer = setInterval(() => emitSpark(item), 240);
  });
  item.addEventListener("pointerleave", stop);
  item.addEventListener("pointercancel", stop);
});

// Salin alamat email.
const copyButton = document.getElementById("copy");
const copyStatus = document.getElementById("copy-status");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyStatus.textContent = "Alamat tersalin";
  } catch {
    copyStatus.textContent = "Gagal menyalin. Pilih alamatnya secara manual.";
  }
});
