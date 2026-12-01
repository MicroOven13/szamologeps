let elsoSzamjegySzovege = ""
let masodikSzamjegySzovege = ""
let muvelet = ""

const szamok = document.getElementsByClassName("szam")
const fosok = document.getElementById("fos")
const kiiro = document.getElementById("kiirato")
const egyenloseg = document.getElementById("egyenlo")
console.log(szamok[0].textContent)  

for (let index = 0; index < szamok.length; index++) {
    szamok[index].addEventListener("click", beir)
}

function beir(event) {
    console.log(event.target)
    console.log(event.target.textContent)
    kiiro.value += event.target.textContent
}

