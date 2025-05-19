const arrayEstudiantes = [];

// Si hay algun elemento HTML, es decir, algun control del formulario,
// que no es valido, pues hay que impedir el envio del formulario.

const formulario = document.querySelector("#frm1");


formulario.addEventListener("submit", (event) => {

    document.querySelector("#hTabla").textContent = "Estudiantes dados de alta";

    event.preventDefault();
    event.stopPropagation();

    if (!formulario.checkValidity()) {
        return;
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

    estudiante.foto = document.querySelector("#nombreDelArchivoFoto").value;

    // Comprobar si el objeto estudiant se ha creado correctamente
    console.log(estudiante);

    // Limpiar formulario
    formulario.reset();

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

    botonesModificar.forEach((botonModificar) => {
        botonModificar.addEventListener("click", (event) => {
        // alert(El id del Estudiante a Modificar es: ${event.target.getAttribute("value")});
        // Recorrer al array de Estudiantes y filtrar por el idEstudiante que tenemos en el boton
        const estudianteAModificar = arrayEstudiantes
        .find(estudiante => estudiante.id == event.target.getAttribute("value"));
        
        
        // El valor de las propiedades del estudianteAModificar vorcarlas en el formulario
        
        document.querySelector("#idEstudiante").value = estudianteAModificar.id;
        document.querySelector("#nombre").value = estudianteAModificar.nombre;
        document.querySelector("#primerApellido").value = estudianteAModificar.primerApellido;
        document.querySelector("#segundoApellido").value = estudianteAModificar.segundoApellido;
        document.querySelector("#email").value = estudianteAModificar.email;
        document.querySelector("#fechaNacimiento").value = estudianteAModificar.fechaNacimiento;
        document.querySelector("#fechaAlta").value = estudianteAModificar.fechaAlta;
        document.querySelector("#facultad").value = estudianteAModificar.facultad;
        document.querySelector("#beca").value = estudianteAModificar.salario;

        // Se puede pedir obtener una coleccion de todos los elementos input que tienen el atributo name="genero" y recorrer la coleccion resultante para establecer la propiedad checked al input que corresponda con el genero del estudiante a modificar.

        // Ejercicio # 1. Se puede pedir obtener una coleccion de todos los elementos input
        // que tienen el atributo name="genero" y recorrer la coleccion resultante
        // para establecer la propiedad checked al input que corresponda con el genero 
        // del estudiante a modificar.

        const radiosGenero = document.querySelectorAll("input[name='genero']");
            radiosGenero.forEach(radio => {
            radio.checked = radio.value === estudianteAModificar.genero;
        });

        /* Para marcar ek checkbox de tiene mascotas, lo primero que hay que averiguar es si existe el objeto mascotas, como una propiedad del objeto estudiante. */

        if (estudianteAModificar.mascotas !== undefined){
            document.querySelector("#tieneMascotas").checked = true;

            /*Ejercio # 3. Marcar en el deplegable las mascotas que tiene el estudiante*/
        
            const listadoMascotas = document.querySelector("#mascotas");
        
            // Recorremos las opciones del <select multiple>
            for (let opcion of listadoMascotas.options) {
                // Marcamos como seleccionada si el valor está en el array del estudiante
                opcion.selected = estudianteAModificar.mascotas.mascotasSeleccionadas.includes(opcion.value);
            }
        
            // Si tiene "otro", rellenar también la descripción (si existe esa propiedad)
            if (estudianteAModificar.mascotas.descriptionOtroTipo) {
                document.querySelector("#description").value = estudianteAModificar.mascotas.descriptionOtroTipo;
            } else {
                document.querySelector("#description").value = "";
            }
        
        } else {
            document.querySelector("#tieneMascotas").checked = false;
            document.querySelector("#description").value = "";
        }
        
        // Recuperar el nombre de la foto del estudiante
        // Como la foto no es requerida
        if (estudianteAModificar.foto !== undefined){
            document.querySelector("#imgEstudiante").src = `imagenes/${estudianteAModificar.foto}`;
        }

        });
    });

});

function pintarTabla(arrayDeLosEstudiantes) {
    const cuerpoTabla = document.querySelector("#bodyTable");

    // Recorrer al array de Estudiantes y agregarlos a la tabla de estudiantesdocument.querySelector("#bodyTable")
    // Primero eliminar las filas de las tabla
    while (cuerpoTabla.hasChildNodes())
        cuerpoTabla.removeChild(cuerpoTabla.firstChild);


    for (const objEstudiante of arrayDeLosEstudiantes) {
        const fila = document.createElement("tr");

        const tdNombre = document.createElement("td");
        const tdPrimerApellido = document.createElement("td");
        const tdSegundoApellido = document.createElement("td");
        const tdCorreo = document.createElement("td");
        const tdFechaNacimiento = document.createElement("td");
        const tdFechaAlta = document.createElement("td");
        const tdGenero = document.createElement("td");
        const tdFacultad = document.createElement("td");
        const tdSalario = document.createElement("td");
        const tdModificar = document.createElement("td");

        const btnModificar = document.createElement("button");
        btnModificar.setAttribute("type", "button");
        btnModificar.setAttribute("value", objEstudiante.id);
        btnModificar.setAttribute("data-modificar", "modificar");
        btnModificar.textContent = "Modificar";

        tdModificar.appendChild(btnModificar);

        tdNombre.textContent = objEstudiante.nombre;
        tdPrimerApellido.textContent = objEstudiante.primerApellido;
        tdSegundoApellido.textContent = objEstudiante.segundoApellido;
        tdCorreo.textContent = objEstudiante.email;
        tdFechaNacimiento.textContent = objEstudiante.fechaNacimiento;
        tdFechaAlta.textContent = objEstudiante.fechaAlta;
        tdGenero.textContent = objEstudiante.genero;
        tdFacultad.textContent = objEstudiante.facultad;
        tdSalario.textContent = objEstudiante.salario;

        fila.appendChild(tdNombre);
        fila.appendChild(tdPrimerApellido);
        fila.appendChild(tdSegundoApellido);
        fila.appendChild(tdCorreo);
        fila.appendChild(tdFechaNacimiento);
        fila.appendChild(tdFechaAlta);
        fila.appendChild(tdGenero);
        fila.appendChild(tdFacultad);
        fila.appendChild(tdSalario);
        fila.appendChild(tdModificar);

        cuerpoTabla.appendChild(fila);
    }
}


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
