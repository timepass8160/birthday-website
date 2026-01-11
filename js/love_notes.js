const cards = document.querySelectorAll(".note-card");
const secretBtn = document.getElementById("secret-btn");

let openedCount = 0;

// Flip cards
cards.forEach(card => {
  card.addEventListener("click", () => {
    if (!card.classList.contains("flipped")) {
      card.classList.add("flipped");
      openedCount++;

      if (navigator.vibrate) navigator.vibrate(20);

      // Enable secret button after all cards are opened
      if (openedCount === cards.length) {
        secretBtn.classList.add("enabled");
        secretBtn.disabled = false;
        secretBtn.textContent = "One last note 💖";
      }
    }
  });
});

// Go to Forever Us page
secretBtn.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(40);
  window.location.href = "forever_us.html";
});
