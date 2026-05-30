const modal = document.getElementById('reportModal');

// Initialize map layer canvas focusing explicitly on the PAO 58 GTC area [25.5535, 91.9162]
const map = L.map('map', { zoomControl: true }).setView([25.5535, 91.9162], 16);

// Load graphic tile imagery profiles from OpenStreetMap CDN
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors',
  maxZoom: 19
}).addTo(map);

// Vector Icon Drop Renderer (Avoids looking up broken external image link paths)
function createVectorMarker() {
  return L.divIcon({
    html: `<span style="font-size:32px; display:block; filter:drop-shadow(0 3px 5px rgba(0,0,0,0.3)); margin-top:-16px; margin-left:-8px;">📍</span>`,
    className: 'custom-vector-marker-pin',
    iconSize: [0, 0],
    popupAnchor: [8, -16]
  });
}

// Drop active pre-loaded marker directly at PAO 58 GTC HQ Sector location
L.marker([25.5535, 91.9162], {icon: createVectorMarker()}).addTo(map)
  .bindPopup(`
    <div class="popup-card">
      <h4>📍 PAO 58 GTC Hub</h4>
      <p><b>Type:</b> Cantonment Station Center</p>
      <p><b>Status Log:</b> Monitoring Active</p>
      <span class="status-badge status-critical" style="background:#065f46;">Verified Spot</span>
    </div>
  `).openPopup();

// Form Display Controls
function openModal() { modal.style.display = 'flex'; }
function closeModal() { modal.style.display = 'none'; document.getElementById('garbageForm').reset(); }
function closeModalOutside(event) { if (event.target === modal) { closeModal(); } }

// Custom Pin Spawning Mechanism
function submitForm(event) {
  event.preventDefault();
  const wasteType = document.getElementById('wasteType').value;
  const comments = document.getElementById('comments').value || "No secondary comments registered.";
  
  // Grab current viewport center point to position the user's fresh drop token pin
  const currentLoc = map.getCenter();
  const offsetLat = currentLoc.lat + (Math.random() - 0.5) * 0.001;
  const offsetLng = currentLoc.lng + (Math.random() - 0.5) * 0.001;

  L.marker([offsetLat, offsetLng], {icon: createVectorMarker()}).addTo(map)
    .bindPopup(`
      <div class="popup-card">
        <h4>📍 User Incident Entry</h4>
        <p><b>Classification:</b> ${wasteType}</p>
        <p><b>Details:</b> ${comments}</p>
        <span class="status-badge status-critical">Fresh Report</span>
      </div>
    `).openPopup();

  map.flyTo([offsetLat, offsetLng], 17);
  closeModal();
}
