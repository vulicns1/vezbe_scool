function roundFunc() {
    var answer = prompt("Unesite broj", 4.8735);
    document.getElementById("demo").innerHTML = Math.round(answer);
}

function sqrtFunc() {
    var answer = prompt("Unesite broj", 64);
    document.getElementById("demo").innerHTML = Math.sqrt(answer);
}

function absFunc() {
    var answer = prompt("Unesite broj", -6.4);
    document.getElementById("demo").innerHTML = Math.abs(answer);
}

function ceilFunc() {
    var answer = prompt("Unesite broj", 4.8735);
    document.getElementById("demo").innerHTML = Math.ceil(answer);
}

function floorFunc() {
    var answer = prompt("Unesite broj", 4.8735);
    document.getElementById("demo").innerHTML = Math.floor(answer);
}

function randomFunc() {
    document.getElementById("demo").innerHTML = Math.ceil(Math.random() * 100); 
}

function piFunc() {
    document.getElementById("demo").innerHTML = Math.PI;
}