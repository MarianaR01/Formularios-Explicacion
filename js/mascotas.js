const tieneMascotas = document.querySelector("#tieneMascotas");
const etiquetaMascotas = document.querySelector("#etiquetaMascotas");
const mascotas = document.querySelector("#mascotas");
const grupoMascotas = document.querySelector("#grupoMascotas");
const description = document.querySelector("#description");
const descriptionMascota = document.querySelector("#descriptionMascota")

tieneMascotas.addEventListener("click", function() {
    if (this.checked) {
        grupoMascotas.style.display = "block";
        description.style.display = "none";
        descriptionMascota.style.display = "none";
    } else {
        grupoMascotas.style.display = "none";
    }
});

// Manejador de evento para la lista de seleccion multiple

mascotas.addEventListener("change", () => {
    const opcionesSeleccionadas = mascotas.selectedOptions;

    let arrayResultante = Array.from(opcionesSeleccionadas)
          .filter(opcionSeleccionada => opcionSeleccionada.value === "otro");

    if (arrayResultante.length !== 0) {
        description.style.display = "block";
        descriptionMascota.style.display = "block";
    } else {
        description.style.display = "none";
        descriptionMascota.style.display = "none";
    }

});