"use strict";

// Jalur serangan: memasang satu perbaikan menghentikan semua langkah sesudahnya.
const steps = [...document.querySelectorAll(".stairs li")];
const buttons = [...document.querySelectorAll(".stairs button")];
const attackStatus = document.getElementById("attack-status");
const targetText = document.getElementById("target-text");
const initialStatus = attackStatus.textContent;
const initialTarget = targetText.textContent;

function setCut(index) {
  const active = index >= 0;

  steps.forEach((step, i) => {
    step.classList.toggle("fixed", i === index);
    step.classList.toggle("safe", active && i > index);
  });

  buttons.forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === index));
    button.querySelector(".step-action").textContent =
      i === index ? "Lepas perbaikan" : "Pasang perbaikan";
  });

  attackStatus.textContent = active ? buttons[index].dataset.fix : initialStatus;
  targetText.textContent = active
    ? "Penyerang tidak pernah sampai ke sini."
    : initialTarget;
}

buttons.forEach((button, i) => {
  button.addEventListener("click", () => {
    setCut(button.getAttribute("aria-pressed") === "true" ? -1 : i);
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
