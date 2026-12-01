//Sivun 2 JavaScript tänne
const themeBtn = document.getElementById("themeP2");
const savedRoute = document.getElementById("savedRoute");
const tiedotLi = localStorage.getItem("tiedotLomakkeesta")

console.log(tiedotLi,tiedotLi[5])







savedRoute.addEventListener("click", ()=>{
  savedRoute.classList.toggle("chosen")
})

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

