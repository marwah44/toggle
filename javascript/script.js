const toggleBtn = document.getElementById("mode-toggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
const panelBtn = document.getElementById("color-panel-btn");
const panel = document.getElementById("color-panel");
const colorPicker = document.getElementById("primaryColor");
const resetBtn = document.getElementById("resetColor");


const defaultColor = "#f9c265";


panelBtn.addEventListener("click", () => {
  panel.style.display = panel.style.display === "none" ? "block" : "none";
});


colorPicker.addEventListener("input", (e) => {
  const newColor = e.target.value;
  document.documentElement.style.setProperty("--primary-color", newColor);
});


resetBtn.addEventListener("click", () => {
  document.documentElement.style.setProperty("--primary-color", defaultColor);
  colorPicker.value = defaultColor; 
});





