function lengthFunc() {
    var output = document.getElementById("demo");
    var str = "Hello World!";
    var brojKaraktera = str.length;
    output.innerHTML = `Broj karaktera je: ${brojKaraktera}`;
}

function replaceFunc() {
    var output = document.getElementById("demo");
    var str = "Visit Microsoft";
    var res = str.replace("Microsoft", "Smart");
    output.innerHTML = `Originalni string je ${str} <br><br>`;
    // output.innerHTML = output.innerHTML + `Rezultat je ${res}`;
    // Augmenter operator
    output.innerHTML += `Rezultat je ${res}`;
}

function substrFunc() {
    var output = document.getElementById("demo");
    var str = "Visit Microsoft";
    // var res = str.substr(1, 4); // drugi parametar je duzina reci koju zelimo da odsecemo
    var res = str.substring(1, 5);
    output.innerHTML = `Originalni string je ${str} <br><br>`;
    output.innerHTML += `Rezultat je ${res}`;
}

function toLoverFunc() {
    var output = document.getElementById("demo");
    var str = "Visit Microsoft";
    var res = str.toLowerCase();
    output.innerHTML = `Originalni string je ${str} <br><br>`;
    output.innerHTML += `Rezultat je ${res}`;

}

function toUpperFunc() {
    var output = document.getElementById("demo");
    var str = "Visit Microsoft";
    var res = str.toUpperCase();
    output.innerHTML = `Originalni string je ${str} <br><br>`;
    output.innerHTML += `Rezultat je ${res}`;

}

function splitFunc() {
    var output = document.getElementById("demo");
    var str = "Visit Microsoft";
    var res = str.split(" ");
    output.innerHTML = `Originalni string je ${str} <br><br>`;
    output.innerHTML += `Rezultat je ${res}`;
    console.log(str);
    console.log(res);
    console.log(res[1]);
}

function testFunc() {
var str = ('b' + 'a' + + 'a' + 'a');
document.getElementById("demo").innerHTML = str.toLowerCase();
}