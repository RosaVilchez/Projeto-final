const button = document.getElementById("toggle-theme");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  button.textContent = "☀️ Tema claro";
}

button.addEventListener("click", () => {
  body.classList.toggle("dark");

  const isDark = body.classList.contains("dark");
  button.textContent = isDark ? "☀️ Tema claro" : "🌙 Tema escuro";

  localStorage.setItem("theme", isDark ? "dark" : "light");
});