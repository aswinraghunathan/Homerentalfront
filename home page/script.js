// Initialize Leaflet Map
const map = L.map('map').setView([13.0827, 80.2707], 11);

// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Markers
const markers = {
  "T. Nagar": [13.0422, 80.2336],
  "Velachery": [12.9794, 80.2210],
  "Anna Nagar": [13.0878, 80.2124],
  "Adyar": [13.0067, 80.2627],
  "Tambaram": [12.9246, 80.1278],
  "Mylapore": [13.0334, 80.2691],
  "Guindy": [13.0085, 80.2206],
  "Porur": [13.0342, 80.1572],
  "Vadapalani": [13.0507, 80.2125],
  "Thoraipakkam": [12.9634, 80.2447]
};

// Add all markers to map
for (const [name, coords] of Object.entries(markers)) {
  L.marker(coords).addTo(map).bindPopup(`<strong>${name}</strong>`);
}

// Fly to selected location
function flyToLocation() {
  const dropdown = document.getElementById("locationDropdown");
  const value = dropdown.value;
  if (!value) {
    alert("Please select a location");
    return;
  }
  const [lat, lng] = value.split(',').map(Number);
  map.flyTo([lat, lng], 14);
}
