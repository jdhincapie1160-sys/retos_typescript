// RETO 1: Divisor seguro
function dividirSeguro(a: number, b: number): number {
    if (b === 0) {
        throw new Error("No es posible dividir un número entre cero.");
    }
    return a / b;
}

console.log("=== EJECUTANDO PRUEBAS DE DIVISIÓN ===");

// Escenario con éxito
try {
    const res1 = dividirSeguro(15, 3);
    console.log(`✅ Resultado exitoso: 15 / 3 = ${res1}`);
} catch (error: unknown) {
    if (error instanceof Error) console.error(`❌ Error: ${error.message}`);
}

// Escenario con error controlado
try {
    const res2 = dividirSeguro(10, 0);
    console.log(`Resultado: ${res2}`);
} catch (error: unknown) {
    if (error instanceof Error) {
        console.error(`❌ Error capturado correctamente: ${error.message}`);
    }
} finally {
    console.log("🔒 Proceso de división finalizado (Bloque Finally ejecutado).");
}