// ============================================================================
// LECCIÓN 14 - RETO 2: ESTADÍSTICAS DE VENTAS
// ============================================================================

interface VentaConsolidada {
    id: number;
    vendedor: string;
    monto: number;
    region: "Norte" | "Sur" | "Centro";
}

const registroVentas: VentaConsolidada[] = [
    { id: 1, vendedor: "Orrego", monto: 1500000, region: "Norte" },
    { id: 2, vendedor: "Chica", monto: 3200000, region: "Centro" },
    { id: 3, vendedor: "Marroquín", monto: 850000, region: "Sur" },
    { id: 4, vendedor: "Orrego", monto: 2100000, region: "Centro" },
    { id: 5, vendedor: "JuanDa", monto: 4100000, region: "Norte" },
    { id: 6, vendedor: "Chica", monto: 1100000, region: "Sur" }
];

// Venta de mayor monto usando reduce 
const ventaMaxima = registroVentas.reduce((max, actual) => actual.monto > max.monto ? actual : max);

// Total por región usando reduce 
const totalPorRegion = registroVentas.reduce<Record<string, number>>((acc, venta) => {
    acc[venta.region] = (acc[venta.region] || 0) + venta.monto;
    return acc;
}, {});

// Vendedores únicos 
const vendedoresUnicos = [...new Set(registroVentas.map(v => v.vendedor))];

console.log("=== RETO 2: DASHBOARD DE VENTAS ===");
console.log(`🏆 Venta Máxima: $${ventaMaxima.monto} (Realizada por ${ventaMaxima.vendedor})`);
console.log("\n📈 Total por Región:");
console.log(totalPorRegion);
console.log("\n👥 Equipo de Ventas Activo:");
console.log(vendedoresUnicos.join(", "));