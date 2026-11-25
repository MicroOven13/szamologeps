let elsoSzamjegySzovege = "" /* Változot letrehoztuk, beallitottuk az erteket 0ra */
let masodikSzamjegySzovege = "" 
let muvelet = ""

const szamok = document.getElementsByClassName("szam") /* eredmenye lista megfogjuk a szam class nevvel ellatott elmeket */
const fosok = document.getElementsByClassName("fos") 
const kiiro = document.getElementById("kiirato")
const egyenlo = document.getElementById("egyenlo")
console.log(szamok[0].textContent)


for (let index = 0; index < szamok.length; index++) {
    szamok[index].addEventListener("click", beir)
}

function beir(event){
    /* az input mezobe irja be a szamokat, amikre kattintunk */
    /* mi jelenti a szamot */
    console.log(event.target)
    console.log(event.target.textContent) /* ha szam akkor id, ha pedig szovegesen van beirva akkor pedig textcontent */
    kiiro.value += event.target.textContent /* input elembe beleirja az annak az elemnek az erteket amire kattintottunk, kiiro egy input elem, value-ja van */
}

/*  ha rakattintunk egy muveleti jelre akkor:
1. mentsuk el az inputelem tartalmat az elsoSzamjegySzoveeóge valtozoba
2. a muveleti jelet mentsuk el muvelet valtozoba
3. toroljuk ki az inputelem tartalmat */

for (let index = 0; index < fosok.length; index++) {
    fosok[index].addEventListener("click",muveletElvegzese)
    
}
function muveletElvegzese(event){
    elsoSzamjegySzovege=kiiro.value
    console.log(elsoSzamjegySzovege)
    console.log(event.target.textContent) /*  ez visszaadja a muveleti jelet */
    muvelet = event.target.textContent
    kiiro.value = ""
}

/* az egyenlosegjel mukodese
1. ha rakattintunk az egyenlosegjelre
2.akkor a masodikSzamjegySzovege ,entsuk el a input mezo tartalmat
3. vegezzuk el a muveletet az elsoSzamjegySzovege es a masodikSzamjegySzovege szamok kozott
4. az eredmenyt irjuk ki az input elembe */

egyenlo.addEventListener("click",szamolas)

function szamolas(){
    masodikSzamjegySzovege = kiiro.value
    /* ide kell egy elagazas a muveleti jel szerint */
    let eredmeny = 0
    if (muvelet == "+"){
        eredmeny = Number(elsoSzamjegySzovege) + Number (masodikSzamjegySzovege)
    }
    if (muvelet == "-"){
        eredmeny = Number(elsoSzamjegySzovege) - Number (masodikSzamjegySzovege)
    }
    if (muvelet == "*"){
        eredmeny = Number(elsoSzamjegySzovege) * Number (masodikSzamjegySzovege)
    }
    if (muvelet == "/" && masodikSzamjegySzovege != "0"){
        eredmeny = Number(elsoSzamjegySzovege) / Number (masodikSzamjegySzovege)
    }
    if (muvelet == "C"){
        eredmeny = Number(elsoSzamjegySzovege) + Number (masodikSzamjegySzovege)
    }
    kiiro.value = eredmeny

    const torles = document.getElementById("torles")

    torles.addEventListener("click", kitorlom)
    function kitorlom(){
        kiiro.value = ""
        elsoSzamjegySzovege = ""
        masodikSzamjegySzovege = ""
    }
}