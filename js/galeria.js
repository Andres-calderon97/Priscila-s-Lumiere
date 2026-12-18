const imagenes = document.querySelectorAll(".galeria-grid img");

const visor = document.getElementById("visor");
const imagenGrande = document.getElementById("imagen-grande");

const cerrar = document.getElementById("cerrar");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");

let indiceActual = 0;

// Abrir imagen
imagenes.forEach((imagen, indice) => {

    imagen.addEventListener("click", () => {

        indiceActual = indice;

        mostrarImagen();

        visor.style.display = "flex";

    });

});

// Mostrar imagen seleccionada
function mostrarImagen() {

    imagenGrande.src = imagenes[indiceActual].src;
    imagenGrande.alt = imagenes[indiceActual].alt;

}

// Imagen anterior
anterior.addEventListener("click", () => {

    indiceActual--;

    if (indiceActual < 0) {
        indiceActual = imagenes.length - 1;
    }

    mostrarImagen();

});

// Imagen siguiente
siguiente.addEventListener("click", () => {

    indiceActual++;

    if (indiceActual >= imagenes.length) {
        indiceActual = 0;
    }

    mostrarImagen();

});

// Cerrar visor
cerrar.addEventListener("click", () => {

    visor.style.display = "none";

});

// Cerrar al pulsar fuera de la imagen
visor.addEventListener("click", (evento) => {

    if (evento.target === visor) {
        visor.style.display = "none";
    }

});