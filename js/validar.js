const nombreCompleto = document.querySelector("#nombreCompleto");

// Se esta poniendo en practica el concepto de Event Bubbling (Propagacion de Evento)
nombreCompleto.addEventListener("focusout", (event) => {
    // console.log("Me ha llegado el evento focusout, que el blur no se propaga");

    const patron;
    // Determinar quien es el target del objeto event
    const quienPerdioElFoco = event.target.getAttribute("id");

    if(quienPerdioElFoco === "nombre") {
        console.log("El foco lo perdio el campo nombre");
    } else if(quienPerdioElFoco == "primerApellido") {
        console.log("El foco lo perdio el campo primerApellido");
    } else {
        console.log("El foco lo perdio el campo segundoApellido");
    }
});