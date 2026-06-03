// ============================================================================
// LECCIÓN 12 - RETO 2: RANKING ORDENADO (SORT, SLICE, JOIN)
// ============================================================================

interface JugadorTorneo {
    nombre: string;
    puntaje: number;
}

// Datos iniciales desordenados
const tablaPosiciones: JugadorTorneo[] = [
    { nombre: "JugadorAlpha", puntaje: 4500 },
    { nombre: "SniperPro", puntaje: 7200 },
    { nombre: "MasterChief", puntaje: 3100 },
    { nombre: "NinjaNinja", puntaje: 8500 },
    { nombre: "NoobSaibot", puntaje: 1200 }
];

console.log("=== RETO 2: LEADERBOARD OFICIAL ===");

// 1. Clonar el arreglo con Spread Operator [...] para evitar mutar el original
// y aplicar el algoritmo de ordenamiento descendente numérico
const rankingClonadoOrdenado = [...tablaPosiciones].sort((a, b) => b.puntaje - a.puntaje);

// 2. Extraer únicamente los primeros 3 con .slice()
const podiumFinal = rankingClonadoOrdenado.slice(0, 3);

console.log("\n🏆 TOP 3 MUNDIAL:");
podiumFinal.forEach((jugador, indice) => {
    console.log(`   ${indice + 1}. ${jugador.nombre} - ${jugador.puntaje} pts`);
});

// 3. Colapsar a cadena de texto limpia mediante join
const nombresConsolidados = rankingClonadoOrdenado.map(j => j.nombre).join(", ");
console.log(`\n👥 Todos los participantes en orden: ${nombresConsolidados}`);