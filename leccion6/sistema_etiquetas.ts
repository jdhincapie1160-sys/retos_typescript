// ============================================================================
// LECCIÓN 06 - RETO 1: SISTEMA DE ETIQUETAS (SET)
// ============================================================================

// 1. Crear un Set para las etiquetas del blog con tipo estricto string
const etiquetasBlog = new Set<string>();

// 2. Intentar agregar las etiquetas (algunas de ellas duplicadas)
etiquetasBlog.add('tecnología');
etiquetasBlog.add('IA');
etiquetasBlog.add('tecnología'); // Se ignora automáticamente por el Set
etiquetasBlog.add('desarrollo');
etiquetasBlog.add('IA');         // Se ignora automáticamente por el Set

console.log("=== RETO 1: SISTEMA DE ETIQUETAS ===");

// 3. Imprimir el tamaño total (elementos únicos)
console.log(`📊 Cantidad de etiquetas únicas: ${etiquetasBlog.size}`);

// Imprimir los elementos actuales recorriendo el Set con forEach
console.log("\n📋 Elementos actuales en el Set:");
etiquetasBlog.forEach(etiqueta => console.log(`  ✓ ${etiqueta}`));

// 4. Verificar si tiene la etiqueta 'IA' utilizando .has()
const etiquetaABuscar = 'IA';
console.log(`\n🔍 ¿Existe la etiqueta '${etiquetaABuscar}'?: ${etiquetasBlog.has(etiquetaABuscar)}`);

// 5. Eliminar 'desarrollo' empleando .delete()
const etiquetaAEliminar = 'desarrollo';
etiquetasBlog.delete(etiquetaAEliminar);
console.log(`\n🗑️ Se eliminó la etiqueta: '${etiquetaAEliminar}'`);

// Mostrar el Set final resultante
console.log("\n📋 Set final de etiquetas:");
etiquetasBlog.forEach(etiqueta => console.log(`  ✓ ${etiqueta}`));