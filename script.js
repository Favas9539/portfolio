// ---------------- Typing Effect ----------------
const text = "Cyber Security Student • Offenso Hackers Academy";
const subtitle = document.querySelector(".subtitle");
subtitle.textContent = "";
let i = 0;

function type() {
  if (i < text.length) {
    subtitle.textContent += text.charAt(i);
    i++;
    setTimeout(type, 40);
  }
}
type();

// ---------------- Scroll Reveal ----------------
const elements = document.querySelectorAll("section, .card");

function reveal() {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 80) {
      el.classList.add("visible");
    }
  });
}
window.addEventListener("scroll", reveal);

// ---------------- Glow Hover Effect ----------------
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 0 28px rgba(0, 200, 255, 0.35)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "none";
  });
});
