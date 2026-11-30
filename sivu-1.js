//sivun 1 JavaScript tänne
const themeBtn = document.getElementById("theme")




themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
    
    if (document.getElementById("frontPhoto").src === "EtusivuKuvaPieni.jpg"){
        document.getElementById("frontPhoto").src = "EtusivuKuvaPieniDark.jpg"
      }else{
        document.getElementById("frontPhoto").src = "EtusivuKuvaPieni.jpg";
      }
})