// Get coordinates from HTML element if available
const mapElement = document.getElementById('map');
const latitude = parseFloat(mapElement?.dataset.latitude) || 20.9333;
const longitude = parseFloat(mapElement?.dataset.longitude) || 77.7500;
const title=mapElement.dataset.title;
console.log(title);

var map = L.map('map').setView([latitude, longitude], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker = L.marker([latitude, longitude]).addTo(map);

marker.bindPopup(`<b>${title}</b><p>Exact Location will be provided after booking</p>`).openPopup();