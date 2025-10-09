export async function traerProductos() {
    try {
        const response = await fetch('./recursos/data/productos.json');
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }
        const productos = await response.json();
        return productos;
    } catch (error) {
        console.error('Error al cargar los productos:', error);
        return [];
    }
}