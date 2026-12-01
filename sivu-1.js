//sivun 1 JavaScript tänne


document.addEventListener("DOMContentLoaded", function () {

    const otsikko = document.querySelector("h1");

    otsikko.textContent = "Luonto Reitti";

    const tervetuloa = document.createElement("p");
    tervetuloa.textContent = "Tervetuloa tutustumaan luontoreitteihin!";

    otsikko.insertAdjacentElement("afterend", tervetuloa);

    const painike = document.createElement("button");
    painike.classList.add("next")
    painike.textContent = "Tutustu reitteihin";

    tervetuloa.insertAdjacentElement("afterend", painike);

    painike.addEventListener("click", function () {
        window.location.href = "sivu-2.html";
    });

});
document.getElementById("reittiLomake").addEventListener("submit", function(event) {

    event.preventDefault();
    let num=1
    let reitinNimi = document.getElementById("Reitin nimi").value;
    let paivamaara = document.getElementById("paivamaara").value;
    let pituus = document.getElementById("pituus").value;
    let maasto = document.getElementById("maasto").value;
    let lomakeTiedot=[reitinNimi,paivamaara,pituus,maasto,num]
    num+=1

    localStorage.setItem("tiedotLomakkeesta", lomakeTiedot)
    localStorage.setItem("Reitin nimi", reitinNimi);
    localStorage.setItem("paivamaara", paivamaara);
    localStorage.setItem("pituus", pituus);
    localStorage.setItem("maasto", maasto);


     window.location.href = "sivu-2.html"

});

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

