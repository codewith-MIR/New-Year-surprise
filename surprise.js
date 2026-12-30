const envelopeButton = document.getElementById("openEnvelope");
const continueLink = document.getElementById("continueLink");
const hint = document.getElementById("envelopeHint");
let opened = false;

envelopeButton.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelopeButton.classList.add("open");
  envelopeButton.setAttribute("aria-label", "Envelope opened");
  hint.textContent = "A little message is waiting inside...";
  window.setTimeout(() => continueLink.classList.remove("is-hidden"), 650);
});
