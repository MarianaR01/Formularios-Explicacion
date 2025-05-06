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


    if (quienPerdioElFoco === "nombre") {
        console.log("El foco lo perdio el campo nombre");
        if (!patron.test(inputNombre.value)) {
            badNameInfo.style.display = "block";
            inputNombre.focus();
        } else {
            badNameInfo.style.display = "none";
        }

    } else if (quienPerdioElFoco == "primerApellido") {
        console.log("El foco lo perdio el campo primerApellido");
        if (!patron.test(inputPrimerApellido.value)) {
            badPrimerApellidoInfo.style.display = "block";
            inputPrimerApellido.focus();
        } else {
            badPrimerApellidoInfo.style.display = "none";
        }
    } else {
        console.log("El foco lo perdio el campo segundoApellido");
        if (!patron.test(inputSegundoApellido.value)) {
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
const emailValidationError = document.querySelector("#emailValidationError");

// Queremos validar que: 
// 
// 1. Que la direccion de correos haya sido suministrada, es decir, que no este vacio.
// 2. El dominio del correo se corresponda con @gmail.com
// 3. Que la sintaxis sea la correcta
// 4. La cantidad de caracteres no sea menor que 8

let valid = true;

email.addEventListener("input", (event) => {

    email.setCustomValidity("");

    emailValidationError.textContent = "";

    if (email.validity.valueMissing) {
        emailValidationError.textContent = "Se espera que ingrese una direccion de correos";
        return ;
    }

    // Si la sintaxis no es la esperada
    if (email.validity.typeMismatch) {
        emailValidationError.textContent = "Sintanxis incorrecta, falta @, o caracteres despues de la @";
        return;
    } 

    // Si la cantidad de caracteres es menor que 8
    if (email.validity.tooShort) {
        emailValidationError.textContent = `Ha suministrado ${email.value.length} caracteres 
                                            y como minimo tiene que tener ${email.minLength}`;
        return;
    } 

    // Valido que el correo sea del dominio de @gmail.com

    if (!email.value.endsWith("@gmail.com")) {
        emailValidationError.textContent = "No es del dominio @gmail.com";
        email.setCustomValidity("No es del dominio @gmail");
        valid = false;
    } else {
        valid = true;
    }

});

// Si hay algun elemento HTML, es decir, algun control del formulario,
// que no es valido, pues hay que impedir el envio del formulario.

const formulario = document.querySelector("#frm1");

formulario.addEventListener("submit", (event) => {
    if (!valid) {
        event.preventDefault();
        event.stopPropagation();
    }
});
