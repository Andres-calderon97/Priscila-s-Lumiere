
// Coordenadas de la Puerta del Sol, Madrid
const ubicacionEmpresa = [40.4169, -3.7035];

// Crear el mapa
const mapa = L.map("mapa").setView(ubicacionEmpresa, 15);

// Añadir el mapa de OpenStreetMap
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

// Marcador de la empresa
L.marker(ubicacionEmpresa)
    .addTo(mapa)
    .bindPopup("<strong>Mi Empresa</strong><br>Puerta del Sol, Madrid")
    .openPopup();

// Elementos HTML
const botonRuta = document.getElementById("boton-ruta");
const mensajeRuta = document.getElementById("mensaje-ruta");

// Calcular la ruta desde la ubicación del cliente
botonRuta.addEventListener("click", function () {

    if (!navigator.geolocation) {
        mensajeRuta.textContent =
            "Tu navegador no permite obtener la ubicación.";
        return;
    }

    mensajeRuta.textContent = "Obteniendo tu ubicación...";

    navigator.geolocation.getCurrentPosition(
        function (posicion) {

            const latitud = posicion.coords.latitude;
            const longitud = posicion.coords.longitude;

            const ubicacionCliente = [latitud, longitud];

            // Marcar la ubicación del cliente
            L.marker(ubicacionCliente)
                .addTo(mapa)
                .bindPopup("Tu ubicación");

            // Solicitar la ruta al servicio OSRM
            const url = `https://router.project-osrm.org/route/v1/driving/${longitud},${latitud};${ubicacionEmpresa[1]},${ubicacionEmpresa[0]}?overview=full&geometries=geojson`;

            mensajeRuta.textContent = "Calculando la ruta...";

            fetch(url)
                .then(respuesta => {
                    if (!respuesta.ok) {
                        throw new Error("No se pudo calcular la ruta.");
                    }
                    return respuesta.json();
                })
                .then(datos => {

                    if (!datos.routes || datos.routes.length === 0) {
                        throw new Error("No se encontró ninguna ruta.");
                    }

                    // Dibujar la ruta en el mapa
                    const ruta = L.geoJSON(datos.routes[0].geometry, {
                        style: {
                            color: "blue",
                            weight: 5
                        }
                    }).addTo(mapa);

                    // Ajustar el mapa para mostrar todo el recorrido
                    mapa.fitBounds(ruta.getBounds());

                    // Calcular distancia y duración
                    const distancia =
                        (datos.routes[0].distance / 1000).toFixed(2);

                    const duracion =
                        Math.round(datos.routes[0].duration / 60);

                    mensajeRuta.textContent =
                        `Distancia aproximada: ${distancia} km. ` +
                        `Duración estimada en coche: ${duracion} minutos.`;
                })
                .catch(error => {
                    mensajeRuta.textContent =
                        "No se pudo calcular la ruta. Inténtalo de nuevo.";
                    console.error(error);
                });
        },

        function (error) {
            if (error.code === 1) {
                mensajeRuta.textContent =
                    "Debes permitir el acceso a tu ubicación para calcular la ruta.";
            } else {
                mensajeRuta.textContent =
                    "No se ha podido obtener tu ubicación.";
            }
        }
    );
});
