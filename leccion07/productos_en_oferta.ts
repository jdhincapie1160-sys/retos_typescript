// ============================================================================
// LECCIÓN 07 - RETO 1: PRODUCTOS EN OFERTA (FILTER)
// ============================================================================

interface ProductoOferta {
    nombre: string;
    precioBase: number;
    descuento: number; // Expresado en porcentaje (ej: 25 para 25%)
}

// Catálogo de prueba para el reto
const catalogoProductos: ProductoOferta[] = [
    { nombre: "Monitor Gamer 24'", precioBase: 850000, descuento: 25 }, // Pasa
    { nombre: "Teclado Mecánico", precioBase: 240000, descuento: 15 },  // Se excluye (<= 20%)
    { nombre: "Mouse Inalámbrico", precioBase: 120000, descuento: 30 }, // Pasa
    { nombre: "Audífonos Bluetooth", precioBase: 310000, descuento: 20 },// Se excluye (No es estrictamente > 20%)
    { nombre: "Pad Mouse XL", precioBase: 550000, descuento: 40 }       // Pasa
];

// 1. Filtrar los productos con descuento estrictamente mayor a 20%
const productosFiltrados = catalogoProductos.filter(producto => producto.descuento > 20);

console.log("=== RETO 1: PRODUCTOS CON MÁS DEL 20% DE DESCUENTO ===");

// 2. Calcular el precio final aplicando el descuento para cada producto filtrado
productosFiltrados.forEach(producto => {
    const valorDescuento = producto.precioBase * (producto.descuento / 100);
    const precioFinal = producto.precioBase - valorDescuento;
    
    console.log(`🛍️ Artículo: ${producto.nombre}`);
    console.log(`   Descuento: ${producto.descuento}% | Precio Base: $${producto.precioBase} ➔ Precio Final: $${precioFinal}\n`);
});