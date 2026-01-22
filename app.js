/*let ListaProductos = [];*/
let ListaProductos = JSON.parse(localStorage.getItem('productos')) || [];

let productoActual = {
    id: null,
    codigo: '',
    descripcion: '',
    precio: '',
    categoria: '',
    stock: ''
};


let editando = false;

const formulario = document.querySelector('#formulario');
const codigoInput = document.querySelector('#codigo');
const descripcionInput = document.querySelector('#descripcion');
const precioInput = document.querySelector('#precio');
const categoriaInput = document.querySelector('#categoria');
const stockInput = document.querySelector('#stock');
const btnSubmit = formulario.querySelector('button[type="submit"]');
const btnMostrarForm = document.getElementById("btnMostrarForm");
const buscarInput = document.querySelector('#buscarProducto');
const ordenPrecio = document.querySelector("#ordenPrecio");

btnMostrarForm.addEventListener("click", () => {
    const visible = formulario.classList.contains("form-visible");

    formulario.classList.toggle("form-visible");


    btnMostrarForm.textContent = visible
        ? "➕ Agregar producto"
        : "✖ Cancelar";
});
ordenPrecio.addEventListener("change", ordenarPorPrecio);


formulario.addEventListener('submit', validarFormulario);
if (buscarInput) {
    buscarInput.addEventListener('input', buscarProducto);
}

function actualizarHeader() {
    const header = document.querySelector(".grid-header");

    if (ListaProductos.length > 0) {
        header.classList.add("visible");
    } else {
        header.classList.remove("visible");
    }
}


function validarFormulario(e) {
    e.preventDefault();

    if (!codigoInput.value.trim() || !descripcionInput.value.trim() || !precioInput.value.trim() || !categoriaInput.value.trim() ||!stockInput.value.trim() ) {
        alert('Todos los campos son obligatorios');
        return;
    }

    if (editando) {
        editarProduto();
    } else {
        agregarProducto();
    }
}

function agregarProducto() {
    const nuevoProducto = {
        id: Date.now(),
        codigo: codigoInput.value,
        descripcion: descripcionInput.value,
        precio: precioInput.value,
        categoria: categoriaInput.value,
        stock: stockInput.value
    };

    ListaProductos.push(nuevoProducto);
    guardarEnStorage();
    resetFormulario();
    MostrarProducto();
    actualizarHeader();
   
}

function MostrarProducto(lista = ListaProductos) {
    const divProducto = document.querySelector('.div-producto');
    divProducto.innerHTML = '';

    lista.forEach(producto => {
        const { id, codigo, descripcion, precio, categoria, stock } = producto;

        const fila = document.createElement('div');
        fila.classList.add('producto-item');

        const editarBoton = document.createElement('button');
        editarBoton.textContent = 'Editar';
        editarBoton.classList.add('btn', 'btn-editar');
        editarBoton.onclick = () => cargarProducto(producto);

        const eliminarBoton = document.createElement('button');
        eliminarBoton.textContent = 'Eliminar';
        eliminarBoton.classList.add('btn', 'btn-eliminar');
        eliminarBoton.onclick = () => eliminarProducto(id);

        const acciones = document.createElement('div');
        acciones.append(editarBoton, eliminarBoton);

        fila.innerHTML = `
            <span>${codigo}</span>
            <span>${descripcion}</span>
            <span>${precio}</span>
            <span>${categoria}</span>
            <span>${stock}</span>
        `;

        fila.appendChild(acciones);
        divProducto.appendChild(fila);
    });
}



function cargarProducto(producto) {
    productoActual = { ...producto };

    codigoInput.value = producto.codigo;
    descripcionInput.value = producto.descripcion;
    precioInput.value = producto.precio;
    categoriaInput.value = producto.categoria;
    stockInput.value = producto.stock;

    formulario.classList.remove("form-oculto");
    formulario.classList.add("form-visible");

    btnMostrarForm.textContent = "✖ Cancelar";
    btnSubmit.textContent = "Actualizar";
    editando = true;
}
function editarProduto() {
    const index = ListaProductos.findIndex(
        producto => producto.id === productoActual.id
    );

    ListaProductos[index] = {
        id: productoActual.id,
        codigo: codigoInput.value,
        descripcion: descripcionInput.value,
        precio: precioInput.value,
        categoria: categoriaInput.value,
        stock: stockInput.value
    };
    guardarEnStorage();
    resetFormulario();
    MostrarProducto();
    actualizarHeader();
}

function eliminarProducto(id) {
    ListaProductos = ListaProductos.filter(emp => emp.id !== id);
    guardarEnStorage();
    MostrarProducto();
    actualizarHeader();
}
function guardarEnStorage() {
    localStorage.setItem('productos', JSON.stringify(ListaProductos));
}


function resetFormulario() {
    formulario.reset();
   formulario.classList.remove("form-visible");

    btnSubmit.textContent = "Guardar";
    btnMostrarForm.textContent = "➕ Agregar producto";

    editando = false;
    productoActual = {
        id: null,
        codigo: '',
        descripcion: '',
        precio: '',
        categoria: '',
        stock: ''
    };
}

function buscarProducto() {
    const texto = buscarInput.value.toLowerCase();

    const productosFiltrados = ListaProductos.filter(producto =>
        producto.descripcion.toLowerCase().includes(texto)
    );

    MostrarProducto(productosFiltrados);
}
function ordenarPorPrecio() {
    let productosOrdenados = [...ListaProductos];

    if (ordenPrecio.value === "asc") {
        productosOrdenados.sort(
            (a, b) => parseFloat(a.precio) - parseFloat(b.precio)
        );
    } 
    else if (ordenPrecio.value === "desc") {
        productosOrdenados.sort(
            (a, b) => parseFloat(b.precio) - parseFloat(a.precio)
        );
    }

    MostrarProducto(productosOrdenados);
}



MostrarProducto();
actualizarHeader();

