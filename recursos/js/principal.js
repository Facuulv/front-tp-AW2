import { traerProductos } from './api.js'; // Función para cargar productos desde el JSON
import { renderizarProductos } from './funcionesProductos.js'; // Función para mostrar productos en el catálogo
import { agregarProductoAlCarrito, renderizarCarrito } from './funcionesCarrito.js'; // Funciones para la lógica del carrito

let todosLosProductos = [];

// Se ejecuta cuando todo el contenido del DOM ha sido cargado
document.addEventListener('DOMContentLoaded', async () => {
    console.log("DOM completamente cargado. Iniciando aplicación...");

    // 1. Cargar productos usando la API Fetch
    todosLosProductos = await traerProductos();
    console.log("Productos cargados:", todosLosProductos);

    // 2. Inicializar la vista del catálogo
    // Por defecto, renderizamos todos los productos al cargar la página
    renderizarProductos([], manejadorAgregarCarrito);

    // 3. Configurar los filtros por categoría
    inicializarFiltrosCategorias();

    // 4. Configurar la funcionalidad del popup del carrito
    inicializarPopupCarrito();

    // 5. Renderizar el carrito al inicio (estará vacío si no hay nada guardado o si es la primera carga)
    renderizarCarrito();
});

/**
 * Función callback que se ejecuta cuando un usuario hace clic en "Sumar al carrito" en el catálogo.
 * Busca el producto por ID en el array de todosLosProductos y lo envía a la función del carrito.
 * @param {number} idProducto - ID del producto que se desea agregar al carrito.
 */
function manejadorAgregarCarrito(idProducto) {
    const productoAñadir = todosLosProductos.find(p => p.id === idProducto);
    if (productoAñadir) {
        agregarProductoAlCarrito(productoAñadir); // Llama a la función del módulo funcionesCarrito.js
    } else {
        console.warn(`Producto con ID ${idProducto} no encontrado para añadir al carrito.`);
    }
}

function inicializarFiltrosCategorias() {
    const botonesCategorias = document.querySelectorAll('.categoria-btn');

    botonesCategorias.forEach(boton => {
        boton.addEventListener('click', () => {
            const categoriaSeleccionada = boton.dataset.categoria;
            let productosFiltrados = [];

            if (categoriaSeleccionada === 'todos') {
                productosFiltrados = todosLosProductos; // Muestra todos los productos
            } else {
                productosFiltrados = todosLosProductos.filter(producto => producto.categoria === categoriaSeleccionada);
            }

            // Vuelve a renderizar los productos en el catálogo con los filtrados
            renderizarProductos(productosFiltrados, manejadorAgregarCarrito);
        });
    });
}

function inicializarPopupCarrito() {
    const botonAbrirPopup = document.getElementById('abrir-popup-carro');
    const botonCerrarPopup = document.getElementById('cerrar-popup-carro'); // Nuevo ID para el botón de cerrar
    const popupDialogo = document.getElementById('popup-carrito');

    if (botonAbrirPopup && popupDialogo) {
        botonAbrirPopup.addEventListener('click', () => {
            popupDialogo.showModal(); // Usa showModal() para un diálogo que bloquea la interacción exterior
        });
    } else {
        console.error("Error: Botón 'abrir-popup-carro' o 'popup-carrito' no encontrado.");
    }

    if (botonCerrarPopup && popupDialogo) {
        botonCerrarPopup.addEventListener('click', () => {
            popupDialogo.close();
        });
    }

    // Opcional: Cerrar el diálogo si se hace clic fuera de él (solo funciona con showModal)
    if (popupDialogo) {
        popupDialogo.addEventListener('click', (event) => {
            if (event.target === popupDialogo) { // Solo cierra si el clic es directamente en el fondo del diálogo
                popupDialogo.close();
            }
        });
    }
}


