var prozor;

function otvori() {
    prozor = open("reklamniProzor.html", "_blank", "width=300, height=400");
    setTimeout("zatvori()", 3000);

}

function zatvori() {
    prozor.close();

}