// Initialize Leaflet Map
const map = L.map('map').setView([13.0827, 80.2707], 11);

// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Location markers (basic markers without house info)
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

// Add basic location markers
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

// House listings with details and images
const houseListings = [
  {
    lat: 13.0422,
    lng: 80.2336,
    title: "2BHK near T Nagar",
    price: "₹12,000/month",
    image: "images/house1.jpg",
    description: "Fully furnished, 2BHK with WiFi, close to shops."
  },
  {
    lat: 13.067439,
    lng: 80.237617,
    title: "Single room in Nungambakkam",
    price: "₹7,500/month",
    image: "images/house2.jpg",
    description: "Ideal for bachelors. Calm area with all amenities nearby."
  },
  {
    lat: 13.0334,
    lng: 80.2691,
    title: "1RK in Mylapore",
    price: "₹8,000/month",
    image: "images/house3.jpg",
    description: "Compact and cozy room in heritage-rich area."
  }
];

// Add house listings with photos in popups
houseListings.forEach(house => {
  const popupContent = `
    <div style="width: 200px;">
      <h3>${house.title}</h3>
      <img src="${house.image}" alt="House" style="width:100%; height:auto; border-radius: 8px; margin: 5px 0;">
      <p><strong>Price:</strong> ${house.price}</p>
      <p>${house.description}</p>
    </div>
  `;

  L.marker([house.lat, house.lng], {
    icon: L.icon({
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/69/69524.png',
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30]
    })
  }).addTo(map)
    .bindPopup(popupContent);
});
