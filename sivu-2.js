//Sivun 2 JavaScript tänne

const themeBtn = document.getElementById("themeP2");
const lista = document.getElementById("savedRoutes");
const reitti1 = document.getElementById("reitti1");
const reitti2 = document.getElementById("reitti2");
const vertailunTiedot = document.getElementById("vertailunTiedot");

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
  const vaihtoehto1 = document.createElement("option");
vaihtoehto1.value = reitti.nimi;
vaihtoehto1.textContent = reitti.nimi;
vaihtoehto1.classList.add("reittiValinta")
reitti1.append(vaihtoehto1);

const vaihtoehto2 = document.createElement("option");
vaihtoehto2.value = reitti.nimi;
vaihtoehto2.textContent = reitti.nimi;
vaihtoehto2.classList.add("reittiValinta");
reitti2.append(vaihtoehto2);

  const kortti = document.createElement("div");
  kortti.classList.add("savedRoute");

  lisaaRivi(kortti, "Reitin nimi", reitti.nimi);
  lisaaRivi(kortti, "Päivämäärä", reitti.paivamaara);
  lisaaRivi(kortti, "Reitin pituus", reitti.pituus + " km");
  lisaaRivi(kortti, "Maasto", reitti.maasto);


  lista.append(kortti);
});
 function vertaileReitteja() {
  vertailunTiedot.textContent = "";
}
reitti1.addEventListener("change", vertaileReitteja);
reitti2.addEventListener("change", vertaileReitteja);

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
