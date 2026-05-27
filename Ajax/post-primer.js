const SERVER_URL = "https://192.168.10.33:8443/surveillance/camera/create";

var btnEl = document.getElementById("btn");

btnEl.onclick = async function () {
    try {
        var name = document.getElementById("name").value;
        var latitude = document.getElementById("latitude").value;
        var longitude = document.getElementById("longitude").value;
        var username = document.getElementById("username").value;
        var password = document.getElementById("password").value;
        var cameraLensAngle = document.getElementById("cameraLensAngle").value;
        var cameraRotation = document.getElementById("cameraRotation").value;
        var protocol = document.getElementById("protocol").value;

        var data = {
            name: name,
            latitude: latitude,
            longitude: longitude,
            username: username,
            password: password,
            cameraLensAngle: cameraLensAngle,
            cameraRotation: cameraRotation,
            protocol: protocol,
            url: "https://irena.com",
            sensitivityRatio: 0,
            dirtyThreshold: 0

        };
        console.log(data);

        var response = await fetch(SERVER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)

        });

        var result = await response.json();

        console.log(result);

    } catch (err) {
        console.error(err);
    }

}