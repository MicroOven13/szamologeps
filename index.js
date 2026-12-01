let elsoSzamjegySzovege = "";
let masodikSzamjegySzovege = "";
let muvelet = "";

const szamok = document.getElementsByClassName("szam");
const fosok = document.getElementsByClassName("fos");
const kiiro = document.getElementById("kiirato");
const egyenlo = document.getElementById("egyenlo");
console.log(szamok[0].textContent);

for (let index = 0; index < szamok.length; index++) {
  szamok[index].addEventListener("click", beir);
}

function beir(event) {
  console.log(event.target)
  console.log(event.target.textContent)
  kiiro.value += event.target.textContent
}

for (let index = 0; index < fosok.length; index++) {
  fosok[index].addEventListener("click", muveletElvegzese);
}

function muveletElvegzese(event) {
  elsoSzamjegySzovege = kiiro.value;
  console.log(elsoSzamjegySzovege);
  console.log(event.target.textContent);
  muvelet = event.target.textContent;
  kiiro.value = "";
}

egyenlo.addEventListener("click", szamolas);

function szamolas() {
  masodikSzamjegySzovege = kiiro.value;
  let eredmeny = 0;
  if (muvelet == "+")
    eredmeny = Number(elsoSzamjegySzovege) + Number(masodikSzamjegySzovege);
  if (muvelet == "-")
    eredmeny = Number(elsoSzamjegySzovege) - Number(masodikSzamjegySzovege);
  if (muvelet == "*")
    eredmeny = Number(elsoSzamjegySzovege) * Number(masodikSzamjegySzovege);
  if (muvelet == "/")
    eredmeny = Number(elsoSzamjegySzovege) / Number(masodikSzamjegySzovege);
  if (muvelet == "C")
    eredmeny = Number(elsoSzamjegySzovege) + Number(masodikSzamjegySzovege);

  kiiro.value = eredmeny;

  const torles = document.getElementById("torles");

  torles.addEventListener("click", kitorles);
  function kitorles() {
    kiiro.value = "";
    elsoSzamjegySzovege = "";
    masodikSzamjegySzovege = "";
  }
}
