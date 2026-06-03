// Array original con 8 puntajes desordenados
const puntajesOriginales = [150, 420, 80, 230, 540, 310, 95, 410];

// 1. Ordenar de mayor a menor sin modificar el original
// [...array] crea una copia exacta para no alterar la fuente
const puntajesOrdenados = [...puntajesOriginales].sort((a, b) => b - a);

// 2. Obtener los 3 mejores con slice (índices del 0 al 2)
const top3 = puntajesOrdenados.slice(0, 3);

// 3. Calcular la suma de esos 3 usando reduce
const sumaTop3 = top3.reduce((acumulador, puntaje) => acumulador + puntaje, 0);

// 4. Calcular el promedio
const promedioTop3 = sumaTop3 / top3.length;

// --- Resultados en consola ---
console.log("Puntajes Originales:", puntajesOriginales); // Intacto
console.log("Top 3 Jugadores:", top3);                   // [540, 420, 410]
console.log("Suma del Top 3:", sumaTop3);                // 1370
console.log("Promedio del Top 3:", promedioTop3.toFixed(2)); // 456.67