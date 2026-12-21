const button = document.getElementById("theme-btn");

button.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  button.textContent = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
});