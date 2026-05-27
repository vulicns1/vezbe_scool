function prikaziVelicinuEkrana() {
    var unutrasnjaVisina = innerHeight;
    var unutrasnjaSirina = innerWidth;
    var spoljasnjaVisina = outerHeight;
    var spoljasnjasirina = outerWidth;

    // ECMA Script 6 - backtick
    alert(`Unutrasnja visina je: ${unutrasnjaVisina}.
    \nUnutrasnja sirina je: ${unutrasnjaSirina}.
    \nSpoljasnja visina je: ${spoljasnjaVisina}.
    \nSpoljasnja sirina je: ${spoljasnjaSirina}.`);

}


function otvoriProzor() {
    var prozor = open("", "Moj Novi Prozor", "width=400, height=300");
    //Pisemo html tekst u novom prozoru

    prozor.document.writeln(`<p style="color: red;">Ime ovog prozora je ${prozor.name}</p>`);
    // Pisemo html tekst u roditeljskom elementu
    prozor.opener.document.writeln(`<p style="color: green;">Ovo je originalni prozor.</p>`); // originalni html ce biti pregazen ovim stringom
}

var mojProzor;

function otvoriMojProzor() {
    mojProzor = open("", "Moj Prozor", "width=400, height=400");
}

function zatvoriMojProzor() {
    // mojProzor.close(); => bice undefined ako prozor nije otvoren
    if (mojProzor) {
        mojProzor.close();
    }

}

function proveriStatus() {
    if (!mojProzor) {
        alert("mojProzor nikada nije bio otvoren");
    } else if (mojProzor.closed) {
        alert("mojProzor je zatvoren.");
    } else {
        alert("mojProzor je otvoren.");
    }
}