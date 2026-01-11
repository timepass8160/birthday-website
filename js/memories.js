const cards = document.querySelectorAll(".memory-card");

// Slower, emotional staggered reveal
cards.forEach((card, index) => {
  setTimeout(() => {
    card.classList.add("show");
  }, index * 450);
});

// Navigate to Love Notes page
document.getElementById("next-btn").addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(40);
  window.location.href = "love_notes.html";
});
