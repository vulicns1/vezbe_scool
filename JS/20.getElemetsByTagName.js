function prikaziIOfarbaj() {
    var tekstZaPrikaz = document.getElementsByTagName("p")[1];
    alert(tekstZaPrikaz.innerHTML);
    tekstZaPrikaz.style.color = "red";
    tekstZaPrikaz.style.backgroundColor = "blue";
    tekstZaPrikaz.style.textDecoration = "underline";

    // Moze i ovako, ali nije optimalno
    // jer JS u svakoj linijim koda ucitava celo DOM stablo
    // document.getElementsByTagName("p")[1].style.color = "red";
    // document.getElementsByTagName("p")[1].style.backgroundColor = "blue";
    // document.getElementsByTagName("p")[1].style.textDecoration = "underline";

}