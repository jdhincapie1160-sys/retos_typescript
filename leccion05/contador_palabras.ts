// ============================================================================
// LECCIÓN 05 - RETO 2: CONTADOR DE PALABRAS (MAP)
// ============================================================================

// 1. Definir la frase de prueba para el reto
const fraseObjetivo: string = "typescript es un lenguaje genial y typescript es muy potente";

// 2. Crear el Map con tipado seguro: Clave (string para la palabra) y Valor (number para el conteo)
const contadorPalabras = new Map<string, number>();

// 3. Separar la frase por espacios mediante .split() y pasar todo a minúsculas
const listadoPalabras: string[] = fraseObjetivo.toLowerCase().split(" ");

// 4. Recorrer el arreglo de palabras y calcular las frecuencias en el Map
listadoPalabras.forEach((palabra) => {
    // Eliminamos caracteres especiales o comas por si acaso, dejando solo texto puro
    const palabraLimpia = palabra.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, "");
    
    // Si la palabra quedó vacía tras la limpieza, la ignoramos
    if (palabraLimpia === "") return;

    // Verificar si la palabra ya existe en nuestro Map con .has()
    if (contadorPalabras.has(palabraLimpia)) {
        // Si existe, recuperamos su valor actual y le sumamos 1
        const conteoActual = contadorPalabras.get(palabraLimpia)!;
        contadorPalabras.set(palabraLimpia, conteoActual + 1);
    } else {
        // Si no existe, se añade por primera vez con el valor inicial de 1
        contadorPalabras.set(palabraLimpia, 1);
    }
});

// 5. Mostrar el Map completo en consola con cada palabra y su respectiva frecuencia
console.log("=== RETO 2: FRECUENCIA DE PALABRAS ===");
console.log(`Frase analizada: "${fraseObjetivo}"\n`);

contadorPalabras.forEach((frecuencia, palabra) => {
    console.log(`🔤 Palabra: "${palabra}" ➔ Aparece: ${frecuencia} ${frecuencia === 1 ? 'vez' : 'veces'}`);
});