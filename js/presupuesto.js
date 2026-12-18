// CAPTURAR LOS ELEMENTOS DEL FORMULARIO

const formulario = document.getElementById("formulario-presupuesto");

const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");
const telefono = document.getElementById("telefono");
const email = document.getElementById("email");

const producto = document.getElementById("producto");
const plazo = document.getElementById("plazo");

const extras = document.querySelectorAll(".extra");

const total = document.getElementById("total");
const desglose = document.getElementById("desglose");


// VALIDAR LOS DATOS DE CONTACTO

function validarContacto() {

    const letras = /^[\p{L} ]+$/u;
    const numeros = /^[0-9]{9}$/;
    const correo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    nombre.setCustomValidity("");

    if (!letras.test(nombre.value) || nombre.value.length > 15) {
        nombre.setCustomValidity("Introduce un nombre válido de máximo 15 letras.");
    }

    apellidos.setCustomValidity("");

    if (!letras.test(apellidos.value) || apellidos.value.length > 40) {
        apellidos.setCustomValidity("Introduce apellidos válidos de máximo 40 caracteres.");
    }

    telefono.setCustomValidity("");

    if (!numeros.test(telefono.value)) {
        telefono.setCustomValidity("El teléfono debe contener exactamente 9 números.");
    }

    email.setCustomValidity("");

    if (!correo.test(email.value)) {
        email.setCustomValidity("Introduce un correo electrónico válido.");
    }
}


// CALCULAR EL PRESUPUESTO

function calcularPresupuesto() {

    let precioProducto = Number(producto.value) || 0;

    let precioExtras = 0;

    extras.forEach(extra => {

        if (extra.checked) {
            precioExtras += Number(extra.value);
        }

    });

    let dias = Number(plazo.value);

    let descuento = 0;

    if (plazo.value !== "" && dias >= 1 && dias <= 7) {

        descuento = 10;

    } else if (plazo.value !== "" && dias >= 8 && dias <= 15) {

        descuento = 5;

    }

    let subtotal = precioProducto + precioExtras;

    let importeDescuento = subtotal * descuento / 100;

    let presupuestoFinal = subtotal - importeDescuento;

    total.textContent = presupuestoFinal.toFixed(2) + " €";

    desglose.textContent =
        "Producto: " + precioProducto + " € | " +
        "Extras: " + precioExtras + " € | " +
        "Descuento: " + descuento + "%";

}


// ACTUALIZAR AUTOMÁTICAMENTE

producto.addEventListener("change", calcularPresupuesto);

plazo.addEventListener("input", calcularPresupuesto);

extras.forEach(extra => {

    extra.addEventListener("change", calcularPresupuesto);

});


// VALIDAR LOS CAMPOS AL ESCRIBIR

[nombre, apellidos, telefono, email].forEach(campo => {

    campo.addEventListener("input", validarContacto);

});


// ENVIAR FORMULARIO

formulario.addEventListener("submit", function(event) {

    validarContacto();

    if (!formulario.checkValidity()) {

        event.preventDefault();

        formulario.reportValidity();

        return;

    }

    event.preventDefault();

    alert("¡Formulario correcto! Tu presupuesto es de " +
        total.textContent);

});


// REINICIAR PRESUPUESTO

formulario.addEventListener("reset", function() {

    setTimeout(() => {

        total.textContent = "0,00 €";

        desglose.textContent = "Selecciona tus opciones.";

        [nombre, apellidos, telefono, email].forEach(campo => {
            campo.setCustomValidity("");
        });

    }, 0);

});