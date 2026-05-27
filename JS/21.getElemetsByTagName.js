function prikaziIOfarbaj() {
    var tekstZaPrikaz = document.getElementsByTagName("p");
    // alert(tekstZaPrikaz);
    var ime = prompt("Unesite Vase ime!");
    tekstZaPrikaz[0].innerHTML = `Zdravo ${ime}!`;


    tekstZaPrikaz[0].style.color = "red";
    tekstZaPrikaz[0].style.backgroundColor = "blue";
    tekstZaPrikaz[1].style.textDecoration = "underline";

}