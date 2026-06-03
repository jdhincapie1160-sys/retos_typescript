// ============================================================================
// LECCIÓN 06 - RETO 2: PAÍSES VISITADOS ÚNICOS (SET)
// ============================================================================

// 1. Array inicial con países visitados que contiene nombres repetidos
const paisesVisitados: string[] = [
    "Colombia",
    "Estados Unidos",
    "México",
    "Colombia",
    "España",
    "México",
    "Argentina",
    "Estados Unidos"
];

// 2. Crear un Set pasándole el array en el constructor para filtrar duplicados al instante
const conjuntoPaisesUnicos = new Set<string>(paisesVisitados);

console.log("=== RETO 2: PAÍSES VISITADOS ÚNICOS ===");
console.log("🧳 Historial completo de viajes (Original):", paisesVisitados);

// 3. Muestra cuántos países distintos visitó utilizando la propiedad .size
console.log(`\n📊 Cantidad total de países distintos visitados: ${conjuntoPaisesUnicos.size}`);

// 4. Convertir el Set de vuelta a un Array ordinario y ordenarlo alfabéticamente con .sort()
const listaPaisesOrdenada: string[] = Array.from(conjuntoPaisesUnicos).sort();

// 5. Mostrar la lista ordenada final en la consola
console.log("\n🗺️ Lista de países únicos (Ordenados alfabéticamente):");
listaPaisesOrdenada.forEach((pais, indice) => {
    console.log(`  ${indice + 1}. ${pais}`);
});