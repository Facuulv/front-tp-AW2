// Esta funcion es para cargar los productos en la pagina
// Renderiza los productos en el catalogo
/**
 * Renderiza una lista de productos en el contenedor del catálogo.
 * @param {Array} productos - Array de objetos producto a renderizar.
 * @param {Function} onAddToCart - Callback que se ejecuta al hacer clic en 'Sumar al carrito'.
 */

export function renderizarProductos(productos, onAddToCart) {
    let html = "";

    // Si no hay productos, mostrar un mensaje
    if (productos.length === 0) {
        html = '<p class="no-productos-mensaje">Seleccione una categoría</p>';
    } else {
        productos.forEach(producto => {
            // Formatear precio a moneda argentina (ej: $10.000)
            // const precioFormateado = producto.precio.toLocaleString('es-AR', {
            //     style: 'currency',
            //     currency: 'ARS',
            //     minimumFractionDigits: 0
            // });

            html += `
                <article class="producto-tarjeta">
                    <figure class="productos-fig">
                        <img src="${producto.imagen}" alt="${producto.nombre}">
                    </figure>
                    <h3>${producto.nombre}</h3>
                    <p>${producto.descripcion}</p>
                    <div>$${producto.precio}</div>
                    <button class="btn-sumar-carrito" data-id="${producto.id}">Sumar al carrito</button>
                </article>
            `;
        });
    }

    const contenedorProductos = document.getElementById("productos-catalogo");
    if (contenedorProductos) {
        contenedorProductos.innerHTML = html;

        if (productos.length > 0) {
            const botonesSumar = contenedorProductos.querySelectorAll('.btn-sumar-carrito');
            botonesSumar.forEach(boton => {
                boton.addEventListener('click', (event) => {
                    const idProducto = parseInt(event.target.dataset.id);
                    // Llama al callback proporcionado por el módulo principal (app.js)
                    onAddToCart(idProducto);
                });
            });
        }
    } else {
        console.error("Error: Elemento con ID 'productos-catalogo' no encontrado en el DOM.");
    }
}