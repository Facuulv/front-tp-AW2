// Array que almacena los productos actualmente en el carrito
let productosEnCarrito = [];

// Clave para almacenar el carrito en localStorage
const CARRITO_STORAGE_KEY = 'carritoProductos';

// Función para cargar el carrito desde localStorage al inicio
function cargarCarritoDesdeLocalStorage() {
    const carritoGuardado = localStorage.getItem(CARRITO_STORAGE_KEY);
    if (carritoGuardado) {
        try {
            productosEnCarrito = JSON.parse(carritoGuardado);
        } catch (e) {
            console.error("Error al parsear el carrito desde localStorage:", e);
            productosEnCarrito = []; // Si hay un error, inicializa vacío
        }
    }
}

cargarCarritoDesdeLocalStorage();

// Función para guardar el carrito en localStorage cada vez que cambia
function guardarCarritoEnLocalStorage() {
    localStorage.setItem(CARRITO_STORAGE_KEY, JSON.stringify(productosEnCarrito));
}


export function renderizarCarrito() {
    const contenedorCarro = document.getElementById("contenedor-carro");
    const totalCarrito = document.getElementById("total-carrito");
    const cantidadItems = document.getElementById("carro-cantidad-items");

    if (!contenedorCarro) {
        console.error("Error: Elemento con ID 'contenedor-carro' no encontrado.");
        return;
    }

    let htmlCarrito = "";
    let total = 0;
    let cantidadTotalItems = 0;

    if (productosEnCarrito.length === 0) {
        htmlCarrito = '<p class="carrito-vacio-mensaje">No hay productos en el carrito.</p>';
    } else {
        productosEnCarrito.forEach(item => {
            const producto = item.producto;
            const cantidad = item.cantidad;
            const subtotal = producto.precio * cantidad;

            total += subtotal;
            cantidadTotalItems += cantidad;

            // Formatear precios
            const precioProductoFormateado = producto.precio.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 });
            const subtotalFormateado = subtotal.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 });

            htmlCarrito += `
                <article>
                    <figure class="productos-fig">
                        <img src="${producto.imagen}" alt="${producto.nombre}">
                    </figure>
                    <h4>${producto.nombre}</h4>
                    <div>$${producto.precio * cantidad}</div>
                    <button class="restar-cantidad" data-id="${producto.id}">-</button>
                    <span class="cantidad-valor">${(cantidad)}</span>
                    <button class="sumar-cantidad" data-id="${producto.id}">+</button>
                    <button class="eliminar-item" data-id="${producto.id}">Eliminar</button>
                </article>
            `;
        });
    }

    contenedorCarro.innerHTML = htmlCarrito;

    if (totalCarrito) {
        totalCarrito.textContent = `Total: ${total.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 })}`;
    }
    if (cantidadItems) {
        cantidadItems.textContent = cantidadTotalItems;
        cantidadItems.style.display = cantidadTotalItems > 0 ? 'inline-block' : 'none';
    }

    // Volver a inicializar los listeners de los botones del carrito cada vez que se renderiza
    inicializarListenersBotonesCarrito();
    guardarCarritoEnLocalStorage();
}

/**
 * Añade un producto al carrito o incrementa su cantidad si ya existe.
 * Esta función es llamada desde el módulo principal cuando se hace clic en "Sumar al carrito" en el catálogo.
 * @param {Object} producto - El objeto producto a añadir.
 */
export function agregarProductoAlCarrito(producto) {
    const existente = productosEnCarrito.find(item => item.producto.id === producto.id);
    
    if (existente) {
        existente.cantidad++;
    } else {
        productosEnCarrito.push({ producto, cantidad: 1 });
    }
    renderizarCarrito(); // Vuelve a renderizar el carrito para reflejar los cambios
    console.log("Producto agregado/cantidad actualizada:", producto.nombre, "Cantidad actual:", productosEnCarrito.find(item => item.producto.id === producto.id).cantidad);
}

/**
 * Incrementa la cantidad de un producto específico en el carrito.
 * @param {number} idProducto - ID del producto cuya cantidad se quiere incrementar.
 */
function incrementarCantidad(idProducto) {
    const item = productosEnCarrito.find(i => i.producto.id === idProducto);
    if (item) {
        item.cantidad++;
        renderizarCarrito();
    }
}

/**
 * Decrementa la cantidad de un producto específico en el carrito.
 * Si la cantidad llega a 0, el producto se elimina del carrito.
 * @param {number} idProducto - ID del producto cuya cantidad se quiere decrementar.
 */
function decrementarCantidad(idProducto) {
    const itemIndex = productosEnCarrito.findIndex(i => i.producto.id === idProducto);
    if (itemIndex !== -1) {
        if (productosEnCarrito[itemIndex].cantidad > 1) {
            productosEnCarrito[itemIndex].cantidad--;
        } else {
            // Si la cantidad es 1 y se decreta, se elimina el producto del carrito
            productosEnCarrito.splice(itemIndex, 1);
        }
        renderizarCarrito();
    }
}

/**
 * Elimina completamente un producto del carrito.
 * @param {number} idProducto - ID del producto a eliminar del carrito.
 */
function eliminarProductoDelCarrito(idProducto) {
    productosEnCarrito = productosEnCarrito.filter(item => item.producto.id !== idProducto);
    renderizarCarrito();
}

/**
 * Inicializa los event listeners para los botones de control de cantidad y eliminación
 * que se encuentran dentro del carrito. Se llama cada vez que se renderiza el carrito.
 */
function inicializarListenersBotonesCarrito() {
    const botonesRestar = document.querySelectorAll('.restar-cantidad');
    const botonesSumar = document.querySelectorAll('.sumar-cantidad');
    const botonesEliminar = document.querySelectorAll('.eliminar-item');

    // Es importante remover listeners previos para evitar que se acumulen y se ejecuten múltiples veces
    // Se usa una función con nombre (manejadorBotonesCarrito) para poder referenciarla y eliminarla correctamente
    botonesRestar.forEach(boton => {
        boton.removeEventListener('click', manejadorBotonesCarrito);
        boton.addEventListener('click', manejadorBotonesCarrito);
    });
    botonesSumar.forEach(boton => {
        boton.removeEventListener('click', manejadorBotonesCarrito);
        boton.addEventListener('click', manejadorBotonesCarrito);
    });
    botonesEliminar.forEach(boton => {
        boton.removeEventListener('click', manejadorBotonesCarrito);
        boton.addEventListener('click', manejadorBotonesCarrito);
    });
}

// Callback universal para manejar clics en los botones de control del carrito
function manejadorBotonesCarrito(event) {
    const idProducto = parseInt(event.target.dataset.id);
    if (event.target.classList.contains('sumar-cantidad')) {
        incrementarCantidad(idProducto);
    } else if (event.target.classList.contains('restar-cantidad')) {
        decrementarCantidad(idProducto);
    } else if (event.target.classList.contains('eliminar-item')) {
        eliminarProductoDelCarrito(idProducto);
    }
}
