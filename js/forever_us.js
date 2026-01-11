document.getElementById("restart-btn").addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(40);
  window.location.href = "index.html";
});
