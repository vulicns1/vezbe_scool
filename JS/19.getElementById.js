function prikaziTekst() {
    var tekstZaPrikaz = document.getElementById("tekst"); // ne treba #tekst
    alert(tekstZaPrikaz.innerHTML);
    tekstZaPrikaz.innerHTML = "Dobro dosli!";

}