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

/* Gestion de la foto del estudiante */

const imgFile = document.querySelector("#imgFile");
const imgEstudiante = document.querySelector("#imgEstudiante");

imgFile.addEventListener("change", (event) => {
    // La API FileReader, maneja los archivos de forma asincrona.

    const file = event.target.files[0];
    const fileReader = new FileReader();

    // Hay que crear un manejador de evento que escuche el evento load, que tiene lugar cuando el fichero se ha cargado completamente, es decir, que esta listo para utilizarse.
    // Este evento load, como tiene lugar asincronicamente, es decir, que no sabes cuando va a tener lugar,hay que implementarlo antes de proceder a solicitar que suba el archivo.

    fileReader.onload = () => {
        // En este punto ya tenemos el fichero, foto del estudiante, para mostrarlo en el elemento img
        imgEstudiante.src = fileReader.result;

        // Nombre del archivo de imagen

        console.log("Nombre del archivo de foto: ", file.name);
        document.querySelector("#nombreDelArchivoFoto").textContent = file.name;
    };

    fileReader.readAsDataURL(file);
});