function unesiVrrednost() {
    var unetaVrednost = prompt("Unesite neku vrednost", "neka vrednost");
    alert("Uneta vrednost je " + unetaVrednost);
}

function stampaj() {
    // window.print();
    print();
}

 var prozor;

 function otvori() {
    prozor = open("", "", "width=400, height=300");

 }

 function promeniVelicinu() {
    prozor.resizeTo(150, 200);
    prozor.focus();
 }

function zatvotiStarnu() {
    var confirmDialog = confirm("Da li ste sigurni da zelite da zatvorite stranu?");
    //alert(confirmDialog);

    // 1. nacin
    //if (confirmDialog == true) {
    //    window.close();
    // }

    // 2.nacin
    if (confirmDialog) {
        close();
    }
}