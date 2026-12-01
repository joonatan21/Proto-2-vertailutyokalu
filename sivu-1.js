//sivun 1 JavaScript tänne
const themeBtn = document.getElementById("theme")
const savedRoute = document.getElementById("savedRoute")






const tallennettu = localStorage.getItem("teema");
if (tallennettu === "dark") {
      document.body.classList.toggle("light");
      document.body.classList.toggle("dark");
}


themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
      if (document.body.classList.contains("dark")) {
        localStorage.setItem("teema", "dark");
      } else {
        localStorage.setItem("teema", "light");
      }
    
    if (document.getElementById("frontPhoto").src === "EtusivuKuvaPieni.jpg"){
        document.getElementById("frontPhoto").src = "EtusivuKuvaPieniDark.jpg"
      }else{
        document.getElementById("frontPhoto").src = "EtusivuKuvaPieni.jpg";
      }
})