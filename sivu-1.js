//sivun 1 JavaScript tänne

document.addEventListener("DOMContentLoaded", function () {

    const otsikko = document.querySelector("h1");

    otsikko.textContent = "Luonto Reitti";

    const tervetuloa = document.createElement("p");
    tervetuloa.textContent = "Tervetuloa tutustumaan luontoreitteihin!";

    otsikko.insertAdjacentElement("afterend", tervetuloa);

    const painike = document.createElement("button");
    painike.textContent = "Tutustu reitteihin";

    tervetuloa.insertAdjacentElement("afterend", painike);

    painike.addEventListener("click", function () {
        window.location.href = "sivu-2.html";
    });

});
document.getElementById("reittiLomake").addEventListener("submit", function(event) {

    event.preventDefault();

   
    let paivamaara = document.getElementById("paivamaara").value;
    let pituus = document.getElementById("pituus").value;
    let maasto = document.getElementById("maasto").value;


    localStorage.setItem("paivamaara", paivamaara);
    localStorage.setItem("pituus", pituus);
    localStorage.setItem("maasto", maasto);


     window.location.href = "sivu-2.html"

});