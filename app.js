/*let ListaEmpleados = [];*/
let ListaEmpleados = JSON.parse(localStorage.getItem('empleados')) || [];

let empleadoActual = {
    id: null,
    nombre: '',
    puesto: ''
};

let editando = false;

const formulario = document.querySelector('#formulario');
const nombreInput = document.querySelector('#nombre');
const puestoInput = document.querySelector('#puesto');
const btnSubmit = formulario.querySelector('button[type="submit"]');

formulario.addEventListener('submit', validarFormulario);

function validarFormulario(e) {
    e.preventDefault();

    if (!nombreInput.value.trim() || !puestoInput.value.trim()) {
        alert('Todos los campos son obligatorios');
        return;
    }

    if (editando) {
        editarEmpleado();
    } else {
        agregarEmpleado();
    }
}

function agregarEmpleado() {
    const nuevoEmpleado = {
        id: Date.now(),
        nombre: nombreInput.value,
        puesto: puestoInput.value
    };

    ListaEmpleados.push(nuevoEmpleado);
    guardarEnStorage();
    resetFormulario();
    MostrarEmpleados();
   
}

function MostrarEmpleados() {
    const divEmpleados = document.querySelector('.div-empleados');
    divEmpleados.innerHTML = '';

    ListaEmpleados.forEach(empleado => {
        const { id, nombre, puesto } = empleado;

        const parrafo = document.createElement('p');
        parrafo.textContent = `${nombre} - ${puesto} `;

        const editarBoton = document.createElement('button');
        editarBoton.textContent = 'Editar';
        editarBoton.classList.add('btn', 'btn-editar');
        editarBoton.onclick = () => cargarEmpleado(empleado);

        const eliminarBoton = document.createElement('button');
        eliminarBoton.textContent = 'Eliminar';
        eliminarBoton.classList.add('btn', 'btn-eliminar');
        eliminarBoton.onclick = () => eliminarEmpleado(id);

        parrafo.append(editarBoton, eliminarBoton);
        divEmpleados.append(parrafo, document.createElement('hr'));
    });
}

function cargarEmpleado(empleado) {
    empleadoActual = { ...empleado };

    nombreInput.value = empleado.nombre;
    puestoInput.value = empleado.puesto;

    btnSubmit.textContent = 'Actualizar';
    editando = true;
}

function editarEmpleado() {
    const index = ListaEmpleados.findIndex(
        emp => emp.id === empleadoActual.id
    );

    ListaEmpleados[index] = {
        id: empleadoActual.id,
        nombre: nombreInput.value,
        puesto: puestoInput.value
    };
    guardarEnStorage();
    resetFormulario();
    MostrarEmpleados();
}

function eliminarEmpleado(id) {
    ListaEmpleados = ListaEmpleados.filter(emp => emp.id !== id);
    guardarEnStorage();
    MostrarEmpleados();
}
function guardarEnStorage() {
    localStorage.setItem('empleados', JSON.stringify(ListaEmpleados));
}


function resetFormulario() {
    formulario.reset();
    btnSubmit.textContent = 'Agregar';
    editando = false;
    empleadoActual = { id: null, nombre: '', puesto: '' };
}
MostrarEmpleados();

