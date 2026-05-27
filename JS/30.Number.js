function isNaNFunc() {
    var rezultat = "";

    rezultat = rezultat + isNaN(123) + ": 123<br>";
    rezultat = rezultat + isNaN(-1.23) + ": -1.23<br>";
    rezultat = rezultat + isNaN(5 - 2) + ": 5 - 2<br>";
    rezultat = rezultat + isNaN(0) + ": 0<br>";
    rezultat = rezultat + isNaN("123") + ": `123`<br>";
    rezultat = rezultat + isNaN("Hello") + ": `Hello`<br>";
    rezultat = rezultat + isNaN(true) + ": true<br>";
    rezultat = rezultat + isNaN(undefined) + ": undefined<br>";
    rezultat = rezultat + isNaN(NaN) + ": NaN<br>";
    rezultat = rezultat + isNaN("NaN") + ": `NaN`<br>";

    document.getElementById("demo1").innerHTML = rezultat;
}

function toFixedFunc() {
    var x = 9.754;
    document.getElementById("demo2").innerHTML = 
    x.toFixed(0) + "<br>" +
    x.toFixed(2) + "<br>" +
    x.toFixed(4) + "<br>" +
    x.toFixed(6);
  }

  function toPrecisionFunc() {
    var x = 9.754;
    document.getElementById("demo3").innerHTML = 
    x.toPrecision() + "<br>" +
    x.toPrecision(2) + "<br>" +
    x.toPrecision(4) + "<br>" +
    x.toPrecision(6);

  }