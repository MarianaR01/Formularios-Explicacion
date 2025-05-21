const arrayEstudiantes = [];

// Si hay algun elemento HTML, es decir, algun control del formulario,
// que no es valido, pues hay que impedir el envio del formulario.

const formulario = document.querySelector("#frm1");


formulario.addEventListener("submit", (event) => {

    document.querySelector("#hTabla").textContent = "Estudiantes dados de alta";

    event.preventDefault();
    event.stopPropagation();

    // Inicializar variable de validez
let esValido = true;

// Validación de la fecha de alta
const fechaAltaInput = document.querySelector("#fechaAlta");
const fechaAlta = new Date(fechaAltaInput.value);
const ahora = new Date();

let fechaErrorSpan = fechaAltaInput.nextElementSibling;

// Comparar la fecha seleccionada con la fecha actual
if (fechaAlta > ahora) {
    esValido = false;
    fechaAltaInput.style.backgroundColor = 'red'; // Si la fecha es inválida
    if (!fechaErrorSpan || fechaErrorSpan.id !== "fechaAltaError") {
        fechaErrorSpan = document.createElement('span');
        fechaErrorSpan.id = "fechaAltaError";
        fechaErrorSpan.style.color = 'red';
        fechaAltaInput.parentNode.appendChild(fechaErrorSpan);
    }
    fechaErrorSpan.textContent = " ❌ La fecha de alta no puede ser posterior a la fecha actual.";
} else {
    fechaAltaInput.style.backgroundColor = 'lightgreen'; // Si la fecha es válida
    if (fechaErrorSpan) {
        fechaErrorSpan.style.display = 'none'; // Ocultar el mensaje de error si la fecha es válida
    }
}

// Validación del salario
const salarioInput = document.querySelector("#beca");
const salario = parseFloat(salarioInput.value);
let salarioErrorSpan = salarioInput.nextElementSibling;

// Validación de salario (entre 2000 y 4000)
if (salario < 2000 || salario > 4000 || isNaN(salario)) {
    esValido = false;
    salarioInput.style.backgroundColor = 'red'; // Si el salario es inválido
    if (!salarioErrorSpan || salarioErrorSpan.id !== "salarioError") {
        salarioErrorSpan = document.createElement('span');
        salarioErrorSpan.id = "salarioError";
        salarioErrorSpan.style.color = 'red';
        salarioInput.parentNode.appendChild(salarioErrorSpan);
    }
    salarioErrorSpan.textContent = " ❌ El salario debe estar entre 2000 y 4000.";
} else {
    salarioInput.style.backgroundColor = 'lightgreen'; // Si el salario es válido
    if (salarioErrorSpan) {
        salarioErrorSpan.style.display = 'none'; // Ocultar el mensaje de error si el salario es válido
    }
}

// Si algún campo es inválido, no continuar con el envío del formulario
if (!esValido) {
    return; // Detener el proceso si hay errores
}

    // Crear un objeto estudiante con los datos de los controles del 
    // formulario
    // alert("Controles del formulario son validos");

    // Objeto estudiante
    const estudiante = new Object();

    // Comprobar si es un estudiante nuevo o si ya existe, comprobando el atributo value del input de type hidden del formulario. 
    // Si es CredentialsContainer, implica que es un nuevo estudiante y generamos idEstudiante para el mismo, de lo contrario el valor del idEstudiante lo recuperamos del atributo value

    const idEstudiante = document.querySelector("#idEstudiante");

    const idEstudianteValue = Number.parseInt(idEstudiante.value);

    let estudianteNuevo = true;

    if (idEstudianteValue !==0){
        estudianteNuevo = false;
    }

    estudiante.id = idEstudianteValue === 0 ?
                        arrayEstudiantes.length + 1 :
                        idEstudianteValue;

    console.log(`Id del Estudiante ${estudiante.id}`);

    estudiante.nombre = document.querySelector("#nombre").value;
    estudiante.primerApellido = document.querySelector("#primerApellido").value;
    estudiante.segundoApellido = document.querySelector("#segundoApellido").value;
    estudiante.email = document.querySelector("#email").value;
    estudiante.fechaNacimiento = document.querySelector("#fechaNacimiento").value;
    estudiante.fechaAlta = document.querySelector("#fechaAlta").value;

    estudiante.genero = document.querySelector("[name='genero']:checked").value;

    estudiante.facultad = document.querySelector("#facultad").value;
    estudiante.salario = document.querySelector("#beca").value;

    // Recuperar las mascotas

    const tieneMascotas = document.querySelector("#tieneMascotas");
    const listadoMascotas = document.querySelector("#mascotas");

    // estudiante.mascotas = new Object();

    if (tieneMascotas.checked) {
        console.log("Tiene mascotas");
        if (listadoMascotas.selectedOptions.length !== 0) {

            const otroTipoSeleccionada = Array.from(listadoMascotas.selectedOptions)
                    .map(op => op.value)
                    .includes("otro");

            estudiante.mascotas = {
                mascotasSeleccionadas: Array.from(listadoMascotas.selectedOptions).map((op) => op.value),
                ...(otroTipoSeleccionada ? {descriptionOtroTipo: document.querySelector("#description").value} :
                {})
            };
        }
    } else {
        console.log("No tiene mascotas");
    }

    // Recuperar el nombre del fichero de imagen (foto)

    const inputFoto = document.querySelector("#imgFile");
    estudiante.foto = inputFoto.files.length > 0 ? `imagenes/${inputFoto.files[0].name}` : "";

    document.querySelector("#imgFile").addEventListener("change", function() {
        const fileName = this.files.length > 0 ? this.files[0].name : "";
        document.querySelector("#nombreDelArchivoFoto").textContent = fileName;
    });    


    // Comprobar si el objeto estudiant se ha creado correctamente
    console.log(estudiante);

    // Limpiar formulario
    formulario.reset();

    const grupoMascotas = document.querySelector("#grupoMascotas");
    grupoMascotas.style.display = "none";

    document.querySelector("#imgEstudiante").src = "";

    // Comprobar si se trata de un nuevo estudiante o estamos modificando uno existente

    if (!estudianteNuevo){
        // Eliminar el estudiante del array de estudiantes
        // Buscar en el array de estudiantes el que tiene el id que estamos modificando y eliminarlo
        const foundIndex = arrayEstudiantes.findIndex(est => est.id === estudiante.id);
        console.log(`Indice encontrado ${foundIndex}`);

        // Mostrar el array de Estudiantes original, sin el estudiante modificado
        console.log("Array de Estudiantes Original");
        console.log(arrayEstudiantes);

        // Sustituir el estudiante encontrado en el array de estudiantes por el estudiante que hemos modificado
        arrayEstudiantes.splice(foundIndex, 1, estudiante);
        // Mostrar en la consola el nuevo array de estudiantes a ver si se ha sustituido el estudiante que se ha modificado
        console.log("Array de Estudiantes con el Estudiante Modificado");
        console.log(arrayEstudiantes);
    } else {
        arrayEstudiantes.push(estudiante);
    }

    

    console.log(arrayEstudiantes);

    pintarTabla(arrayEstudiantes);

    // Establecer a cero el atributo value del campo input, oculto, donde se almacena el id del estudiante.

    document.querySelector("#idEstudiante").value = "0";

    // Agregamos los manejadores de evento click para los botones de modificar estudiante

    const botonesModificar = document.querySelectorAll("button[data-modificar]");

    // Reccorrer la colecccion anterior y agregar un manejador de evento click a cada uno de los botones.

    // Modificar


function pintarTabla(arrayDeLosEstudiantes) {
    const cuerpoTabla = document.querySelector("#bodyTable");
    cuerpoTabla.innerHTML = ""; // Limpiar tabla

    for (let i = 0; i < arrayDeLosEstudiantes.length; i++) {
        const estudiante = arrayDeLosEstudiantes[i];
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td><input type="checkbox" class="chkEliminar" data-index="${i}"></td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.primerApellido}</td>
            <td>${estudiante.segundoApellido}</td>
            <td>${estudiante.email}</td>
            <td>${estudiante.fechaNacimiento}</td>
            <td>${estudiante.fechaAlta}</td>
            <td>${estudiante.genero}</td>
            <td>${estudiante.facultad}</td>
            <td>${estudiante.salario}</td>
            <td>${estudiante.mascotas?.mascotasSeleccionadas?.join(", ") ?? "N/A"}</td>
            <td>${estudiante.mascotas?.descriptionOtroTipo ?? ""}</td>
            <td>
                <button class="btnDetalles btn btn-info btn-sm" data-index="${i}">Detalles</button>
                <button class="btnModificar btn btn-warning btn-sm" data-index="${i}">Modificar</button>
                <button class="btnEliminar btn btn-danger btn-sm" data-index="${i}">Eliminar</button> <!-- Botón Eliminar -->
            </td>
        `;

        cuerpoTabla.appendChild(fila);
    }

    // Agregar el evento a los botones "Eliminar" recién creados
    const botonesEliminar = document.querySelectorAll(".btnEliminar");
    botonesEliminar.forEach(boton => {
        boton.addEventListener("click", (event) => {
            const index = event.target.dataset.index;

            // Preguntar si está seguro de que quiere eliminar el estudiante
            const confirmacion = confirm("¿Está seguro de que quiere eliminar este estudiante?");
            
            if (confirmacion) {
                // Si la respuesta es afirmativa, eliminar el estudiante del array
                arrayEstudiantes.splice(index, 1);

                // Volver a pintar la tabla para reflejar que el estudiante ha sido eliminado
                pintarTabla(arrayEstudiantes);
            }
        });
    });

    // Agregar el evento a los botones modificar recién creados
    const botonesModificar = document.querySelectorAll(".btnModificar");
    botonesModificar.forEach(boton => {
        boton.addEventListener("click", (event) => {
            const index = event.target.dataset.index;
            const estudiante = arrayDeLosEstudiantes[index];

            document.querySelector("#imgEstudiante").src = "";

            // Volcar los datos al formulario
            document.querySelector("#idEstudiante").value = estudiante.id;
            document.querySelector("#nombre").value = estudiante.nombre;
            document.querySelector("#primerApellido").value = estudiante.primerApellido;
            document.querySelector("#segundoApellido").value = estudiante.segundoApellido;
            document.querySelector("#email").value = estudiante.email;
            document.querySelector("#fechaNacimiento").value = estudiante.fechaNacimiento;
            document.querySelector("#fechaAlta").value = estudiante.fechaAlta;
            document.querySelector("#facultad").value = estudiante.facultad;
            document.querySelector("#beca").value = estudiante.salario;

            // Marcar género
            const radiosGenero = document.querySelectorAll("input[name='genero']");
            radiosGenero.forEach(radio => {
                radio.checked = (radio.value === estudiante.genero);
            });

            // Mascotas
            if (estudiante.mascotas !== undefined) {
                document.querySelector("#tieneMascotas").checked = true;
                document.querySelector("#grupoMascotas").style.display = "block";

                const listadoMascotas = document.querySelector("#mascotas");
                for (let opcion of listadoMascotas.options) {
                    opcion.selected = estudiante.mascotas.mascotasSeleccionadas.includes(opcion.value);
                }

                document.querySelector("#description").value = estudiante.mascotas.descriptionOtroTipo ?? "";
            } else {
                document.querySelector("#tieneMascotas").checked = false;
                document.querySelector("#grupoMascotas").style.display = "none";
                document.querySelector("#description").value = "";
                const listadoMascotas = document.querySelector("#mascotas");
                listadoMascotas.selectedIndex = -1;
            }

            // Foto
            if (estudiante.foto) {
                document.querySelector("#imgEstudiante").src = estudiante.foto;
            } else {
                document.querySelector("#imgEstudiante").src = "";
            }
        });
    });
}

document.getElementById("btnEliminarSeleccionados").addEventListener("click", () => {
    const checkboxes = document.querySelectorAll(".chkEliminar");
    const indicesAEliminar = [];

    checkboxes.forEach(chk => {
        if (chk.checked) {
            indicesAEliminar.push(Number(chk.dataset.index));
        }
    });

    // Eliminar en reversa para evitar reindexado
    indicesAEliminar.sort((a, b) => b - a).forEach(i => {
        arrayEstudiantes.splice(i, 1);
    });

    pintarTabla(arrayEstudiantes);
});

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnDetalles")) {
        const index = e.target.dataset.index;
        const estudiante = arrayEstudiantes[index];

        const contenedor = document.getElementById("detalleEstudiante");

        contenedor.innerHTML = `
            <h3>Detalles del estudiante</h3>
            <p><strong>Nombre:</strong> ${estudiante.nombre} ${estudiante.primerApellido} ${estudiante.segundoApellido}</p>
            <p><strong>Mascotas:</strong></p>
            <ul>
                ${(estudiante.mascotas?.mascotasSeleccionadas || []).map(m => `<li>${m}</li>`).join("")}
            </ul>
            ${estudiante.foto ? `<img src="${estudiante.foto}" alt="Foto de ${estudiante.nombre}" style="max-width: 200px;">` : "<p>No hay foto</p>"}
        `;
    }
});

const btnEjercicio1 = document.querySelector("#btnEj1");
const htabla = document.querySelector("#hTabla");


btnEjercicio1.addEventListener("click", (event) => {

    // Cambiar el texto del encabezado
    htabla.textContent = "Estudiantes dados de alta en el 2023 o posterior";

    // Recorrer el array de estudiantes y obtener un nuevo array filtrado, por las condiciones requeridas
    // que cumplan conque han sido dados de alta en el 2023 o posteriormente

    const arrayEstudianteFiltrado = arrayEstudiantes
        .filter(estudiante => new Date(estudiante.fechaAlta).getFullYear() >= 2023);

    pintarTabla(arrayEstudianteFiltrado);

    
});

const btnEjercicio2 = document.querySelector("#btnEj2");

btnEjercicio2.addEventListener("click", (event) => {

    // Cambiar el texto del encabezado
    htabla.textContent = "Estudiantes con salario superior a la media";

    // Recorrer el array de estudiantes y obtener el salario promedio

    let totalEstudiantes = 0;
    let sumatoriaSalarios = 0

    arrayEstudiantes.forEach(estudiante => {
       sumatoriaSalarios +=  Number.parseInt(estudiante.salario);
       totalEstudiantes++;
    });

    const salarioPromedio = sumatoriaSalarios / totalEstudiantes;

    // Recorrer el array de Estudiantes y obtener un nuevo array con los estudiantes con salario superior a 
    // a la medio

    const arrayResultante = arrayEstudiantes.filter(estudiante => estudiante.salario > salarioPromedio);

    pintarTabla(arrayResultante); 
});
});