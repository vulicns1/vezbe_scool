var inventors = [
    { first: "Albert", last: "Einstein", year: 1879, passed: 1955},
    { first: "Isaac", last: "Newton", year: 1643, passed: 1727},
    { first: "Galileo", last: "Galilei", year: 1564, passed: 1642},
    { first: "Marie", last: "Curie", year: 1867, passed: 1934},
    { first: "Johannes", last: "Kepler", year: 1571, passed: 1630},
    { first: "Nicolaus", last: "Copernicus", year: 1473, passed: 1543},
    { first: "Max", last: "Planck", year: 1858, passed: 1947},
    { first: "Ada", last: "ELoverace", year: 1815, passed: 1892},
    { first: "Hanna", last: "Hammarstrom", year: 1829, passed: 1909},
    { first: "Lise", last: "Meitner", year: 1878, passed: 1968},
];

var res = `
    <tr>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Born</th>
        <th>Died</th>
    </tr>
     `;

function showAll() {
    resetTable();
    for (i = 0; i < inventors.length; i++) {
        var inventor = inventors[i];
        // res+= `
        //   <tr>
        //       <td>${inventor.first}</td>
        //       <td>${inventor.last}</td>
        //       <td>${inventor.year}</td>
        //       <td>${inventor.passed}</td>
        //  </tr>   
        //    `;
        setResultForInventor(inventor);
    }
    document.getElementById("inventors").innerHTML = res;
}

function showGalileoInfo() {
    resetTable();
    // 1. nacin - arrow sintaksa
    var galileoInfo = inventors.find(inventor => inventor.first == "Galileo");

    // 2. nacin - anonimna funkcija - stara sintaksa
    // var galileoInfo = inventors.find(function(inventor) {
    //    return inventor.first == "Galileo"
    // });

    
    // console.log(galileoInfo);
    // res += `
    //       <tr>
    //          <td>${galileoInfo.first}</td>
    //           <td>${galileoInfo.last}</td>
    //           <td>${galileoInfo.year}</td>
    //           <td>${galileoInfo.passed}</td>
    //        </tr>   
    //        `;
            setResultForInventor(galileoInfo);
            document.getElementById("inventors").innerHTML = res;
}

function searchByYear() {
    resetTable();
    var fromYear = document.getElementById("fromYear").value;
    var toYear = document.getElementById("toYear").value;
    // console.log(fromYear, toYear);
    var searchData = inventors.filter(inventor => inventor.year >= fromYear && inventor.year <= toYear);
    // console.log(searchData);
    for (i = 0; i < searchData.length; i++) {
        setResultForInventor(searchData[i]);
    }
    document.getElementById("inventors").innerHTML = res;
}

function searchByName() {
    resetTable();
    var searchType = document.getElementById("searchType").value;
    console.log(searchType);
    var searchInput = document.getElementById("search").value;
    var searchData = [];
    if (searchType == "first") {
        searchData = inventors.filter(inventor => inventor.first.toLowerCase().includes(searchInput.toLowerCase()));
    } else {
        searchData = inventors.filter(inventor => inventor.last.toLowerCase().includes(searchInput.toLowerCase()));
    }
    for (i = 0; i < searchData.length; i++) {
        setResultForInventor(searchData[i]);
    }
    document.getElementById("inventors").innerHTML = res;
    
}
// helper funkcija za upisivanje u res varijablu
function setResultForInventor(inventor) {
    res += `
           <tr>
               <td>${inventor.first}</td>
               <td>${inventor.last}</td>
               <td>${inventor.year}</td>
               <td>${inventor.passed}</td>
            </tr>   
            `;
}



// helper - pomocna funkcija - sluzi nam da resetujemo 'res' na prvobitno stanje
function resetTable() {
    res = `
    <tr>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Born</th>
        <th>Died</th>
    </tr>
     `;
}