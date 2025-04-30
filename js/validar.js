/* Comprobar que el nombre escrito cumple con un patron, justamente al abandonar
el campo, es decir, cuando el campo donde se escribe el nombre pierde el foco, 
y este evento se llama blur */

const inputNombre = document.querySelector("#nombre");
const inputPrimerApellido = document.querySelector("#primerApellido");
const inputSegundoApellido = document.querySelector("#segundoApellido");

const badNameInfo = document.querySelector("#badNameInfo");
const badPrimerApellidoInfo = document.querySelector("#badPrimerApellidoInfo");
const badSegundoApellidoInfo = document.querySelector("#badSegundoApellidoInfo");

inputNombre.addEventListener("blur", () => {

    // alert("Ha abandonado el campo nombre");

    // La expresion regular siguiente comprueba que el nombre escrito cumpla
    // con un patron especificado
    const patron = /^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$/ ;
    
    // const patron = new RegExp("^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$");
    
    // Comprobar si el nombre escrito cumple con el patron anterior
    const nombreEscrito = inputNombre.value;

    if(!patron.test(nombreEscrito)) {
        // Mostrar el mensaje
        badNameInfo.style.display = "block";

        // Regresar el foco el input para que vuelva a escribir el nombre
        inputNombre.focus();
    } else { 
        
        badNameInfo.style.display = "none";
    }

});

inputPrimerApellido.addEventListener("blur", () => {

    // alert("Ha abandonado el campo nombre");

    // La expresion regular siguiente comprueba que el nombre escrito cumpla
    // con un patron especificado
    const patron = /^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$/ ;
    
    // const patron = new RegExp("^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$");
    
    // Comprobar si el nombre escrito cumple con el patron anterior
    const nombreEscrito = inputPrimerApellido.value;

    if(!patron.test(nombreEscrito)) {
        // Mostrar el mensaje
        badPrimerApellidoInfo.style.display = "block";

        // Regresar el foco el input para que vuelva a escribir el nombre
        inputPrimerApellido.focus();
    } else { 
        
        badPrimerApellidoInfo.style.display = "none";
    }

});

inputSegundoApellido.addEventListener("blur", () => {

    // alert("Ha abandonado el campo nombre");

    // La expresion regular siguiente comprueba que el nombre escrito cumpla
    // con un patron especificado
    const patron = /^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$/ ;
    
    // const patron = new RegExp("^([A-ZÁÉÍÓÚ]{1}[a-zñáéíóú]+[\s]?)+$");
    
    // Comprobar si el nombre escrito cumple con el patron anterior
    const nombreEscrito = inputSegundoApellido.value;

    if(!patron.test(nombreEscrito)) {
        // Mostrar el mensaje
        badSegundoApellidoInfo.style.display = "block";

    } else { 
        
        badSegundoApellidoInfo.style.display = "none";
    }

});