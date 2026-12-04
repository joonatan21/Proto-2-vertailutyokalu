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

function lisaaVaihtoehto(valitsin, reitti, indeksi) {
  const vaihtoehto = document.createElement("option");
  vaihtoehto.value = indeksi;
  vaihtoehto.textContent = reitti.nimi;
  vaihtoehto.classList.add("reittiValinta");
  valitsin.append(vaihtoehto);
}

const reitit = JSON.parse(localStorage.getItem("reitit")) || [];
const kortit = [];

if (reitit.length === 0) {
  const tyhja = document.createElement("p");
  tyhja.textContent = "Ei vielä tallennettuja reittejä.";
  lista.append(tyhja);
}

reitit.forEach(function (reitti, indeksi) {
  lisaaVaihtoehto(reitti1, reitti, indeksi);
  lisaaVaihtoehto(reitti2, reitti, indeksi);

  const kortti = document.createElement("div");
  kortti.classList.add("savedRoute");

  lisaaRivi(kortti, "Reitin nimi", reitti.nimi);
  lisaaRivi(kortti, "Päivämäärä", reitti.paivamaara);
  lisaaRivi(kortti, "Reitin pituus", reitti.pituus + " km");
  lisaaRivi(kortti, "Maasto", reitti.maasto);

  lista.append(kortti);
  kortit.push(kortti);
});

function haeValittu(valitsin) {
  if (valitsin.value === "") {
    return null;
  }
  return reitit[Number(valitsin.value)];
}

function naytaSlotissa(valitsin, reitti) {
  const slot = valitsin.closest(".routeSlot");
  const tiedot = slot.querySelector(".slotTiedot");
  tiedot.textContent = "";

  if (reitti) {
    slot.classList.remove("empty");
    slot.classList.add("full");
    lisaaRivi(tiedot, "Päivämäärä", reitti.paivamaara);
    lisaaRivi(tiedot, "Reitin pituus", reitti.pituus + " km");
    lisaaRivi(tiedot, "Maasto", reitti.maasto);
  } else {
    slot.classList.remove("full");
    slot.classList.add("empty");
  }
}

function lisaaTieto(teksti) {
  const p = document.createElement("p");
  p.textContent = teksti;
  vertailunTiedot.append(p);
}

function vertaileReitteja() {
  const a = haeValittu(reitti1);
  const b = haeValittu(reitti2);

  naytaSlotissa(reitti1, a);
  naytaSlotissa(reitti2, b);

  kortit.forEach(function (kortti, indeksi) {
    const valittu = reitti1.value === String(indeksi) || reitti2.value === String(indeksi);
    kortti.classList.toggle("chosen", valittu);
  });

  vertailunTiedot.textContent = "";

  if (!a && !b) {
    lisaaTieto("Valitse kaksi reittiä vertailuun.");
    return;
  }
  if (!a || !b) {
    lisaaTieto("Valitse vielä toinen reitti vertailuun.");
    return;
  }
  if (reitti1.value === reitti2.value) {
    lisaaTieto("Valitsit saman reitin molempiin. Valitse kaksi eri reittiä.");
    return;
  }

  const pituusA = parseFloat(a.pituus);
  const pituusB = parseFloat(b.pituus);
  const ero = Math.round(Math.abs(pituusA - pituusB) * 10) / 10;

  lisaaTieto("Pituus: " + a.nimi + " " + a.pituus + " km – " + b.nimi + " " + b.pituus + " km");

  if (ero === 0) {
    lisaaTieto("Reitit ovat yhtä pitkiä.");
  } else {
    const pidempi = pituusA > pituusB ? a : b;
    lisaaTieto(pidempi.nimi + " on " + ero + " km pidempi.");
  }

  if (a.maasto === b.maasto) {
    lisaaTieto("Molemmissa on sama maasto: " + a.maasto + ".");
  } else {
    lisaaTieto("Maasto: " + a.nimi + " " + a.maasto + " – " + b.nimi + " " + b.maasto);
  }

  lisaaTieto("Päivämäärä: " + a.nimi + " " + a.paivamaara + " – " + b.nimi + " " + b.paivamaara);
}

reitti1.addEventListener("change", vertaileReitteja);
reitti2.addEventListener("change", vertaileReitteja);
vertaileReitteja();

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
