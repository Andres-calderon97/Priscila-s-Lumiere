//Cargar Más
const loadMoreBtn = 
document.querySelector('#load-more');
let currentItem = 4;

loadMoreBtn.addEventListener('click', () => {
    const boxes = 
     document.querySelectorAll('.box-container .box') ;
    
     console.log('Boton pulsado');
     console.log('Prodcutos encontrados:',boxes.length);
     for (
        let i = currentItem;
        i < currentItem + 4 && i < boxes.length;
        i++
    ) {
        boxes[i].style.display = 'block';
    }

    currentItem += 4;
    if (currentItem >= boxes.length) {
        loadMoreBtn.style.display = 'none';
    }
});

typeof comprarElemento


fetch("noticias.json")
    .then(response => response.json())
    .then(noticias => {

        const contenedor = document.getElementById("lista-noticias");

        contenedor.innerHTML = "";

        noticias.forEach(noticia => {

            const tarjeta = document.createElement("div");
            tarjeta.classList.add("noticia");

            tarjeta.innerHTML = `
                <h3>${noticia.titulo}</h3>
                <p>${noticia.fecha}</p>
                <p>${noticia.descripcion}</p>
            `;

            contenedor.appendChild(tarjeta);

        });

    })
    .catch(error => {
        document.getElementById("lista-noticias").textContent =
            "No se pudieron cargar las noticias.";
        console.error(error);
    });


const enlacesMenu = document.querySelectorAll(".navbar a");

let paginaActual = window.location.pathname.split("/").pop();

if (paginaActual === "") {
    paginaActual = "index.html";
}

enlacesMenu.forEach(enlace => {
    const destino = enlace.getAttribute("href");

    if (destino === paginaActual) {
        enlace.classList.add("activo");
    }
});