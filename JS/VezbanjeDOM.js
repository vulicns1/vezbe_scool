function showName() {
    var nameValue = document.getElementById("nameInput").value;
    alert(`Hello, ${nameValue}!`)
}

var count = 0;
function increaseCount() {
    count++;
    document.getElementById("count").innerHTML = count;
  
}

function toggleShowHidePassword() {
    var input = document.getElementById("password");

    if (input.getAttribute("type") == "password") {
        input.setAttribute("type", "text");
    } else {
        input.setAttribute("type", "password");
    }

}