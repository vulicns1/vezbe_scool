// nasumicno generisan broj
var randomNumber = Math.ceil(Math.random() * 100);
    console.log(randomNumber);

var brojPokusaja = 1;

function pogodiBroj() {
    var userInput = parseInt(document.getElementById("broj").value);
    // console.log(userInput);
    // console.log(typeof userInput);

    var poruka = document.getElementById("poruka");

    if (userInput == randomNumber) {
        poruka.innerHTML = "CESTITAMO! Pogodili ste broj iz " + brojPokusaja + ". pokusaja!";
        poruka.style.color = "green";
    } else if (randomNumber < userInput) {
        brojPokusaja++;
        poruka.innerHTML = "Pokusajte sa MANJIM brojem!";
        poruka.style.color = "orange";
    } else {
        brojPokusaja++;
        poruka.innerHTML = "Pokusajte sa VECIM brojem!"
        poruka.style.color = "red";
    }

}