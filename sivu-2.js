//Sivun 2 JavaScript tänne
const themeBtn = document.getElementById("themeP2");



const tallennettu = localStorage.getItem("teema");
if (tallennettu === "dark") {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
}
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("teema", "dark");
  } else {
    localStorage.setItem("teema", "light");
  }
});