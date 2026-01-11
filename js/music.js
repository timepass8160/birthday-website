const music = document.getElementById("bg-music");
const toggle = document.getElementById("music-toggle");

const ALLOWED = "musicAllowed";
const PLAYING = "musicPlaying";
const TIME = "musicTime";

music.src = "assets/music/song1.mp3";
music.loop = true;

// restore time
const savedTime = localStorage.getItem(TIME);
if (savedTime) music.currentTime = parseFloat(savedTime);

// resume after interaction
if (localStorage.getItem(ALLOWED) === "true") {
  document.body.addEventListener("click", () => {
    if (localStorage.getItem(PLAYING) === "true") {
      music.play();
      toggle.textContent = "⏸";
    }
  }, { once: true });
}

// save time
setInterval(() => {
  if (!music.paused) {
    localStorage.setItem(TIME, music.currentTime);
  }
}, 1000);

// toggle play / pause
toggle.addEventListener("click", () => {
  localStorage.setItem(ALLOWED, "true");

  if (music.paused) {
    music.play();
    toggle.textContent = "⏸";
    localStorage.setItem(PLAYING, "true");
  } else {
    music.pause();
    toggle.textContent = "▶";
    localStorage.setItem(PLAYING, "false");
  }

  if (navigator.vibrate) navigator.vibrate(20);
});
