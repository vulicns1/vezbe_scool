var prviBroj = document.querySelector("#prvi>img");
var drugiBroj = document.querySelector("#drugi>img");
var treciBroj = document.querySelector("#treci>img");
// console.log(prviBroj, drugiBroj, treciBroj);

var kredit = parseInt(prompt("Unesite iznos kredita."));
// console.log(kredit);
var preostaliKredit = document.querySelector("#kredit>b");
preostaliKredit.innerHTML = kredit;

var slike = ["img/ananas.png", "img/banana.png", "img/jabuka.png", "img/jackpot.png", "img/malina.png"];

var rand1;
var rand2;
var rand3;

function generisiNasumicneBrojeve() {
    rand1 = Math.floor(Math.random() * slike.length);
    rand2 = Math.floor(Math.random() * slike.length);
    rand3 = Math.floor(Math.random() * slike.length);

    // console.log(rand1, rand2, rand3);

    prviBroj.setAttribute("src", slike[rand1]);
    drugiBroj.setAttribute("src", slike[rand2]); 
    treciBroj.setAttribute("src", slike[rand3]);


}

// generisiNasumicneBrojeve();

// tri ista broja -> dobitak 150 eur
// dva ista broja -> dobitak 50 eur
// svi razliciti -> gubitak 100 eur
function zavrti() {
    var poruka = document.getElementById("poruka");
    poruka.innerHTML = "";

    var interval = setInterval(generisiNasumicneBrojeve, 100);
    
    //unutar setTimeout metode koristimo anonimnu funkciju
    setTimeout(function () {

        clearInterval(interval);

        if (rand1 == rand2 && rand2 == rand3) {
            poruka.innerHTML = "CESTITAMO! Osvojili ste DZEKPOT od 150 eura.";
            kredit += 150;
        } else if (rand1 == rand2 || rand2 == rand3 || rand1 == rand3) {
            poruka.innerHTML = "Cestitamo! Osvojili ste 50 eura.";
            kredit +=50;
        } else {
            poruka.innerHTML ="Izgubili ste 100 eura.";
            kredit -= 100;
        }
        preostaliKredit.innerHTML = kredit;

        if (kredit <= 0) {
            poruka.innerHTML = "KRAJ IGRE!"
            preostaliKredit.innerHTML = 0;
            document.getElementsByTagName("input")[0].setAttribute("disabled", "disabled");
        }
    }, 2000);

    // generisiNasumicneBrojeve();

}

function novaIgra() {
    location.reload();
}
