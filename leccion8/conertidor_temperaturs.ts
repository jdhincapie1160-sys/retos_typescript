// ============================================================================
// LECCIÓN 08 - RETO 1: CONVERTIDOR DE TEMPERATURAS (MAP)
// ============================================================================

// Arreglo inicial con temperaturas en grados Celsius
const temperaturasCelsius: number[] = [0, 18, 25, 32, 40, -5];

// 1. Utilizar .map() para transformar cada elemento usando la fórmula: F = C × 9/5 + 32
const temperaturasFahrenheit: number[] = temperaturasCelsius.map(celsius => {
    const fahrenheit = (celsius * 9) / 5 + 32;
    return parseFloat(fahrenheit.toFixed(1)); // Redondeo limpio a un decimal
});

// 2. Mostrar simultáneamente ambos arreglos en la consola
console.log("=== RETO 1: CONVERSIÓN VECTORIAL DE TEMPERATURA ===");
console.log("🌡️ Escala Original (Celsius):   ", temperaturasCelsius);
console.log("🔥 Escala Transformada (Fahrenheit):", temperaturasFahrenheit);