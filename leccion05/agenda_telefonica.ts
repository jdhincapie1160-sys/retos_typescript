// ============================================================================
// LECCIÓN 05 - RETO 1: AGENDA TELEFÓNICA (MAP)
// ============================================================================

// 1. Crear el Map con tipado estricto: Clave (string) y Valor (string)
// Usamos string para el teléfono para mantener ceros a la izquierda o formatos.
const agendaTelefonica = new Map<string, string>();

// 2. Agregar cinco contactos utilizando el método .set()
agendaTelefonica.set("Juan Da", "3101234567");
agendaTelefonica.set("Montalvo", "3209876543");
agendaTelefonica.set("Marroquín", "3154567890");
agendaTelefonica.set("Orrego", "3001112223");
agendaTelefonica.set("Chica", "3123334445");

console.log("=== RETO 1: BÚSQUEDA DE CONTACTOS ===");

// 3. Buscar y mostrar el teléfono de dos contactos específicos con .get()
const contactoA = "Montalvo";
const contactoB = "Orrego";

if (agendaTelefonica.has(contactoA)) {
    console.log(`📞 Teléfono de ${contactoA}: ${agendaTelefonica.get(contactoA)}`);
} else {
    console.log(`❌ El contacto ${contactoA} no existe.`);
}

if (agendaTelefonica.has(contactoB)) {
    console.log(`📞 Teléfono de ${contactoB}: ${agendaTelefonica.get(contactoB)}`);
} else {
    console.log(`❌ El contacto ${contactoB} no existe.`);
}

// 4. Eliminar un contacto utilizando .delete()
const contactoEliminar = "Chica";
agendaTelefonica.delete(contactoEliminar);
console.log(`\n🗑️ Se ha eliminado de la agenda a: ${contactoEliminar}\n`);

// 5. Recorrer y mostrar todos los contactos restantes con .forEach()
console.log("=== LISTA DE CONTACTOS RESTANTES ===");
agendaTelefonica.forEach((telefono, nombre) => {
    console.log(`👤 Nombre: ${nombre} → 📱 Teléfono: ${telefono}`);
});