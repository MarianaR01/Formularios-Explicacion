const nombreCompleto = document.querySelector("#nombreCompleto");

// Se esta poniendo en practica el concepto de Event Bubbling (Propagacion de Evento)
nombreCompleto.addEventListener("focusout", (event) => {
    // console.log("Me ha llegado el evento focusout, que el blur no se propaga");

    const patron = /^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$/;

    // Determinar quien es el target del objeto event
    const quienPerdioElFoco = event.target.getAttribute("id");

    const inputNombre = document.querySelector("#nombre");
    const inputPrimerApellido = document.querySelector("#primerApellido");
    const inputSegundoApellido = document.querySelector("#segundoApellido");

    const badNameInfo = document.querySelector("#badNameInfo");
    const badPrimerApellidoInfo = document.querySelector("#badPrimerApellidoInfo");
    const badSegundoApellidoInfo = document.querySelector("#badSegundoApellidoInfo");


    if(quienPerdioElFoco === "nombre") {
        console.log("El foco lo perdio el campo nombre");
        if(!patron.test(inputNombre.value)) {
            badNameInfo.style.display = "block";
            inputNombre.focus();
        } else {
            badNameInfo.style.display = "none";
        }
        
    } else if(quienPerdioElFoco == "primerApellido") {
        console.log("El foco lo perdio el campo primerApellido");
        if(!patron.test(inputPrimerApellido.value)) {
            badPrimerApellidoInfo.style.display = "block";
            inputPrimerApellido.focus();
        } else {
            badPrimerApellidoInfo.style.display = "none";
        }
    } else {
        console.log("El foco lo perdio el campo segundoApellido");
        if(!patron.test(inputSegundoApellido.value)) {
            badSegundoApellidoInfo.style.display = "block";
            inputSegundoApellido.focus();
        } else {
            badSegundoApellidoInfo.style.display = "none";
        }
    }
});

/* Utilizando los metodos y propiedades de Constraint Validation API para realizar una validacion sencilla de 
un control del formulario a traves del cual se solicita el email. 

Esta API es util, en primer lugar para personalizar los mensajes de error que por defecto se generan cuando
un control del formulario tiene uno o varios valores invalidos */

const email = document.querySelector("#email");

email.addEventListener("input", (event) => {
    if (email.validity.typeMismatch) {
        email.setCustomValidity("El correo introducido no cumple con el formato esperado");
    } else {
        email.setCustomValidity("");
    }
});