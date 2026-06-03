// ============================================================================
// LECCIÓN 09 - RETO 2: BITÁCORA DE EVENTOS (FOREACH)
// ============================================================================

interface RegistroEvento {
    descripcion: string;
    prioridad: "alta" | "media" | "baja";
}

// Bitácora simulada de pruebas
const bitacoraSistema: RegistroEvento[] = [
    { descripcion: "Inicio de sesión exitoso (Admin)", prioridad: "baja" },
    { descripcion: "Fallo de conexión a Base de Datos principal", prioridad: "alta" },
    { descripcion: "Actualización de módulos en segundo plano", prioridad: "media" },
    { descripcion: "Intento de acceso denegado (Credenciales inválidas)", prioridad: "alta" },
    { descripcion: "Copia de seguridad semanal completada", prioridad: "baja" }
];

console.log("=== RETO 2: LOGS DE SISTEMA ===");

// Iterar y aplicar lógica visual
bitacoraSistema.forEach((evento) => {
    let emojiPrioridad = "";
    
    // Switch para definir el identificador visual de la prioridad
    switch (evento.prioridad) {
        case "alta":
            emojiPrioridad = "🔴";
            break;
        case "media":
            emojiPrioridad = "🟡";
            break;
        case "baja":
            emojiPrioridad = "🟢";
            break;
    }

    console.log(`${emojiPrioridad} [Prioridad ${evento.prioridad.toUpperCase()}] - ${evento.descripcion}`);
});