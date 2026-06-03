// ============================================================================
// LECCIÓN 10 - RETO 2: INVENTARIO TOTAL POR BODEGA (REDUCE)
// ============================================================================

interface ArticuloInventario {
    nombre: string;
    bodega: "A" | "B" | "C";
    unidades: number;
}

const registroInventario: ArticuloInventario[] = [
    { nombre: "Portátil M3", bodega: "A", unidades: 15 },
    { nombre: "Teclado RGB", bodega: "B", unidades: 40 },
    { nombre: "Mouse PRO", bodega: "A", unidades: 25 },
    { nombre: "Monitor 24'", bodega: "C", unidades: 10 },
    { nombre: "Cable HDMI", bodega: "B", unidades: 55 },
    { nombre: "Webcam HD", bodega: "C", unidades: 30 }
];

// Creación de la estructura del objeto final (Record agrupa keys tipo string y values tipo number)
const consolidadoBodegas = registroInventario.reduce<Record<string, number>>((acumulador, articulo) => {
    // Si la bodega no existe en el acumulador, se inicializa en 0 y luego se suma
    acumulador[articulo.bodega] = (acumulador[articulo.bodega] || 0) + articulo.unidades;
    return acumulador;
}, {});

console.log("=== RETO 2: AGRUPACIÓN DE INVENTARIOS ===");
console.log("📦 Desglose total de unidades consolidadas por bodega física:");
console.log(consolidadoBodegas);