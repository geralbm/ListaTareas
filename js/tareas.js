const input = document.getElementById('ingresarTarea');
const boton = document.querySelector('button');
const listaTarea = document.getElementById ('listaTareas');


function agregarTarea (){
    if (input.value) {
        //Crear tarea
        let tareaNueva = document.createElement ('div');
        tareaNueva.classList.add('tarea');

        //Texto ingresado por el usurio
        let texto = document.createElement ('p');
        texto.innerText = input.value;
        tareaNueva.appendChild (texto);

        //Crear y agregar iconos
        let iconos = document.createElement ('div');
        iconos.classList.add ('iconos');
        tareaNueva.appendChild(iconos);

        let completar = document.createElement ('i');
        completar.classList.add ('bi', 'bi-check-circle-fill', 'iconoCompletar');

        let eliminar = document.createElement ('i');
        eliminar.classList.add ( 'bi', 'bi-trash3-fill', 'iconoEliminar');

        iconos.append (completar, eliminar);

        //Agregar tarea a la lista
        listaTareas.appendChild(tareaNueva);
    } else {
        alert ('Debe ingresar una tarea.')
    }
}

boton.addEventListener('click', agregarTarea);