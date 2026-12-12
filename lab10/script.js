function getLocation() {
    if (navigator.geolocation) {
        document.getElementById("result").textContent =
            "Getting your location...";

        navigator.geolocation.getCurrentPosition(
            showLocation, showError
        );
    } else {
        document.getElementById("result").textContent =
            "Geolocation is not supported.";
    }
}

function showLocation(position) {
    document.getElementById("result").textContent =
        "Latitude: " + position.coords.latitude +
        ", Longitude: " + position.coords.longitude;
}

function showError(error) {
    document.getElementById("result").textContent =
        "Error: " + error.message;
}