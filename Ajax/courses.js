const COURSES_URL = "https://mrav.rs/smart/ajax/kursevi.json";

var searchEl = document.getElementById("search");
var tbodyEl = document.querySelector("tbody");

async function loadTable(category) {
    console.log("load table...");
    try {
        var response = await fetch(COURSES_URL);
        console.log(response);
        var data = await response.json();
        console.log(data);

        // ispraznimo sadrzaj tabele     
        tbodyEl.innerHTML = "";

        for (var i = 0; i < data.length; i++) {
            var course = data[i];
           if (course.category === category || category === "") {
            var row = `
            <tr>
                <td>${course.id}</td>
                <td><img class="course-img" src="${course.img}" alt="Slika kursa" /></td>
                <td>${course.category}</td>
                <td>${course.title}</td>
            </tr>
            `;

            tbodyEl.innerHTML += row; 
           }
        }
    } catch (err) {
        console.error("Doslo je do greske", err);
    }
}

searchEl.onchange = function(event) {
    // console.log("on change...");
    // 1. nacin
    // console.log(searchEl.value);

    // 2. nacin
    // console.log(event.target.value);
    loadTable(event.target.value);

}

loadTable("");