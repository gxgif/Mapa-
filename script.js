const empresaCoords = { lat: -11.92528020113578, lng: -77.06304227791995 };

function initMap() {

  const map = new google.maps.Map(document.getElementById("map"), {
    center: empresaCoords,
    zoom: 17,  
  });

  const marker = new google.maps.Marker({
    position: empresaCoords,
    map: map,
    title: "Empresa: Av. Micaela Bastidas con Av. República de Israel, Comas",
  });

  const infoWindow = new google.maps.InfoWindow({
    content: "<h3>Mi Empresa</h3><p>Av. Micaela Bastidas con Av. República de Israel, Comas, Lima, Perú</p>",
  });

  marker.addListener("click", () => {
    infoWindow.open(map, marker);
  });

  document.getElementById("latitude").textContent = empresaCoords.lat;
  document.getElementById("longitude").textContent = empresaCoords.lng;
}