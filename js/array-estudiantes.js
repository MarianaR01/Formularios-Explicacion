const arrayEstudiantes = [];

// Si hay algun elemento HTML, es decir, algun control del formulario,
// que no es valido, pues hay que impedir el envio del formulario.

const formulario = document.querySelector("#frm1");

formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!formulario.checkValidity()) {
        return;
    }

    // Crear un objeto estudiante con los datos de los controles del 
    // formulario
    alert("Controles del formulario son validos");
});