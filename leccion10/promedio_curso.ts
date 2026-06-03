// ============================================================================
// LECCIÓN 10 - RETO 1: PROMEDIO DE UN CURSO (REDUCE)
// ============================================================================

const notasCurso: number[] = [4.5, 3.2, 4.8, 2.5, 5.0, 3.8, 1.7, 4.1, 3.9, 4.3];

// Uso de reduce con valor inicial 0
const sumatoriaTotal: number = notasCurso.reduce((acumulador, notaActual) => {
    return acumulador + notaActual;
}, 0);

// Cálculo y formateo a dos decimales
const promedioCurso: number = sumatoriaTotal / notasCurso.length;

console.log("=== RETO 1: ANÁLISIS DE CALIFICACIONES ===");
console.log(`📈 Sumatoria total de las 10 notas: ${sumatoriaTotal.toFixed(2)}`);
console.log(`🎯 Promedio ponderado del curso: ${promedioCurso.toFixed(2)}`);