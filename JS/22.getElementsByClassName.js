function prikazi() {
    var tekstZaPrikaz = document.getElementsByClassName("prvi")[0];
    // alert(tekstZaPrikaz.innerHTML);
    // alert(tekstZaPrikaz.getAttribute("title"));

    document.getElementsByClassName("drugi")[0].innerHTML = tekstZaPrikaz.innerHTML;
    document.getElementsByClassName("drugi")[1].innerHTML = ""; // moze i null;

}