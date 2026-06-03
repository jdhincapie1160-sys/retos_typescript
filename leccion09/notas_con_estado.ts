// ============================================================================
// LECCIÓN 09 - RETO 1: NOTAS CON ESTADO (FOREACH)
// ============================================================================

// Array inicial de notas de los estudiantes
const notasFinales: number[] = [4.2, 2.8, 3.5, 5.0, 1.5, 3.0];

console.log("=== RETO 1: REPORTE DE ESTADO ACADÉMICO ===");

// Recorrido de los elementos generando efectos secundarios (impresión)
notasFinales.forEach((nota, indice) => {
    const estado = nota >= 3.0 ? "✅ APROBADO" : "❌ REPROBADO";
    // El índice base es 0, sumamos 1 para mostrar el estudiante del 1 al 6
    console.log(`Estudiante #${indice + 1} | Nota: ${nota.toFixed(1)} -> ${estado}`);
});