//sivun 1 JavaScript tänne

document.addEventListener("DOMContentLoaded", function () {
    const otsikko = document.querySelector("h1");
    otsikko.textContent = "Luonto Reitti";

    const tervetuloa = document.createElement("p");
    tervetuloa.textContent = "Tervetuloa tutustumaan luontoreitteihin!";
    otsikko.insertAdjacentElement("afterend", tervetuloa);

    const kuva = document.getElementById("frontPhoto");
    const painike = document.createElement("button");
    painike.classList.add("next");
    painike.textContent = "Tutustu reitteihin";
    painike.classList.add("tBtn")
    kuva.insertAdjacentElement("afterend", painike);

    painike.addEventListener("click", function () {
        window.location.href = "sivu-2.html";
    });
});

document.getElementById("reittiLomake").addEventListener("submit", function (event) {
    event.preventDefault();

    const reitti = {
        nimi: document.getElementById("Reitin nimi").value,
        paivamaara: document.getElementById("paivamaara").value,
        pituus: document.getElementById("pituus").value,
        maasto: document.getElementById("maasto").value
    };

    const reitit = JSON.parse(localStorage.getItem("reitit")) || [];

    reitit.push(reitti);

    localStorage.setItem("reitit", JSON.stringify(reitit));

    window.location.href = "sivu-2.html";
});

const themeBtn = document.getElementById("theme");
const frontPhoto = document.getElementById("frontPhoto");

function paivitaKuva() {
    if (!frontPhoto) return;
    if (document.body.classList.contains("dark")) {
        frontPhoto.src = "EtusivuKuvaPieniDark.jpg";
    } else {
        frontPhoto.src = "EtusivuKuvaPieni.jpg";
    }
}

const tallennettu = localStorage.getItem("teema");
if (tallennettu === "dark") {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");
}
paivitaKuva();

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("teema", "dark");
    } else {
        localStorage.setItem("teema", "light");
    }

    paivitaKuva();
});
