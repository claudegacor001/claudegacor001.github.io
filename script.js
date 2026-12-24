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
