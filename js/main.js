document.getElementById("begin-btn").addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(40);
  window.location.href = "birthday.html";
});
