function prikazi() {
    var tekstZaPrikaz = document.querySelector(".prvi");
    alert(tekstZaPrikaz.innerHTML);
    // alert(tekstZaPrikaz.getAttribute("class"));

    document.querySelectorAll(".drugi")[0].innerHTML = tekstZaPrikaz.innerHTML;
    document.querySelectorAll(".drugi")[1].innerHTML = "";

    // tekstZaPrikaz.style.color = "red";
    // --> nece raditi kada je element dovucen preko query selektora
    
    tekstZaPrikaz.setAttribute("style", "color: red; background-color: blue;");
    tekstZaPrikaz.setAttribute("title", "Nova vrednost za title tooltip");

    // brisanje atributa
    tekstZaPrikaz.removeAttribute("title");

    // brisanje HTML elementa iz DOM stabla
    // tekstZaPrikaz.remove();

    // kreiranje novih HTML elemenata
    // primer za <button>
    // var novoDugme = document.createElement("button");
    // document.body.appendChild(novoDugme);
    // novoDugme.innerHTML = "Novo dugme";
    // novoDugme.setAttribute("onclick", "prikazi();");

    // primer za <input type="button">
    var inputDugme = document.createElement("input");
    inputDugme.setAttribute("type", "button");
    inputDugme.setAttribute("value", "Novo input dugme");
    inputDugme.setAttribute("onclick", "prikazi();");
    document.body.appendChild(inputDugme);
}