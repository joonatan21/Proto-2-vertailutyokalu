//Sivun 2 JavaScript tänne

const themeBtn = document.getElementById("themeP2");
const lista = document.getElementById("savedRoutes");

const nimi = document.getElementById("n");
const pvm = document.getElementById("pa");
const pituus = document.getElementById("pi");
const maasto = document.getElementById("ma");

function tyhjennaTiedot() {
  nimi.textContent = "Reitti 1";
  pvm.textContent = "Valitse tallennettu reitti";
  pituus.textContent = "";
  maasto.textContent = "";
}

function lisaaRivi(kortti, otsikko, arvo) {
  const p = document.createElement("p");
  p.textContent = otsikko + ": " + arvo;
  kortti.append(p);
}

const reitit = JSON.parse(localStorage.getItem("reitit")) || [];

if (reitit.length === 0) {
  const tyhja = document.createElement("p");
  tyhja.textContent = "Ei vielä tallennettuja reittejä.";
  lista.append(tyhja);
}

reitit.forEach(function (reitti) {
  const kortti = document.createElement("div");
  kortti.classList.add("savedRoute");

  lisaaRivi(kortti, "Reitin nimi", reitti.nimi);
  lisaaRivi(kortti, "Päivämäärä", reitti.paivamaara);
  lisaaRivi(kortti, "Reitin pituus", reitti.pituus + " km");
  lisaaRivi(kortti, "Maasto", reitti.maasto);

  kortti.addEventListener("click", function () {
    const oliValittu = kortti.classList.contains("chosen");

    document.querySelectorAll(".savedRoute").forEach(function (k) {
      k.classList.remove("chosen");
    });

    if (oliValittu) {
      tyhjennaTiedot();
    } else {
      kortti.classList.add("chosen");
      nimi.textContent = reitti.nimi;
      pvm.textContent = reitti.paivamaara;
      pituus.textContent = reitti.pituus + " km";
      maasto.textContent = reitti.maasto;
    }
  });

  lista.append(kortti);
});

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
