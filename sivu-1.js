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