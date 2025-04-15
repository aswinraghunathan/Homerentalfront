// This file contains the JavaScript code for the home page interactivity.

function flyToLocation() {
    const dropdown = document.getElementById("locationDropdown");
    const selectedValue = dropdown.value;

    if (selectedValue) {
        const coordinates = selectedValue.split(",");
        const lat = parseFloat(coordinates[0]);
        const lng = parseFloat(coordinates[1]);

        // Assuming 'map' is a Leaflet map instance already created
        map.setView([lat, lng], 13); // Zoom level can be adjusted
    } else {
        alert("Please select a location.");
    }
}