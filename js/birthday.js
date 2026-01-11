// Confetti on load
confetti({
  particleCount: 160,
  spread: 90,
  origin: { y: 0.6 }
});

const msg = `Today is all about you.
Your smile.
Your kindness.
Your beautiful heart.`;

let i = 0;
const el = document.getElementById("message");

// Slower typing for handwritten feel
function type() {
  if (i < msg.length) {
    el.textContent += msg.charAt(i);
    i++;
    setTimeout(type, 45);
  }
}

type();

// Next button
document.getElementById("next-btn").addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(40);
  window.location.href = "memories.html";
});
