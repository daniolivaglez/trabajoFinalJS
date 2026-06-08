// Guardamos las coordenadas falsas de la empresa
var empresa = [36.719419, -4.418170];

// Usando Leaflet creamos un mapa dentro del div #mapa y lo centramos en la empresa con nivel 15 de zoom
var mapa = L.map('mapa').setView(empresa, 15);

// Añadimos al mapa las imágenes (tiles) de OpenStreetMaps
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Mi openStreetMap'
}).addTo(mapa);

// Añadimos un marcador en la empresa con un popup que muestra el nombre y la dirección al pulsarlo
L.marker(empresa).addTo(mapa)
    .bindPopup("<b>Danny Sistemas</b><br>Calle Falsa 123, Málaga");

// Guardamos aquí el control de la ruta para poder borrarlo si se vuelve a pulsar el botón
var control = null;

// Inicializamos las opciones de la geolocalización (precisión alta, tiempo máximo de espera y sin usar una posición guardada antes)
var options = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
};

// Pulsando el botón pedimos al navegador la ubicación del usuario
$("#btn-ruta").click(function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error, options);
    } else {
        alert("Los servicios de geolocalización no están disponibles");
    }
});

// Usamos la ubicación del usuario para calcular y dibujar la ruta hasta la empresa con Leaflet Routing Machine
function success(position) {
    var latitude = position.coords.latitude;
    var longitude = position.coords.longitude;

    // Comprobamos si hay una ruta dibujada y la quitamos para dibujar otra antes
    if (control != null) {
        mapa.removeControl(control);
    }

    // Creamos la ruta usando los dos puntos, el usuario y la empresa, mostrándola en español
    control = L.Routing.control({
        waypoints: [
            L.latLng(latitude, longitude),
            L.latLng(empresa[0], empresa[1])
        ],
        language: 'es'
    }).addTo(mapa);
}

// Si no podemos obtener la ubicación, mostramos un alert
function error() {
    alert("No se ha podido obtener tu ubicación.");
}
