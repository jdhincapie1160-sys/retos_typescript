// ============================================================================
// LECCIÓN 07 - RETO 2: ESTUDIANTES DESTACADOS (FILTER)
// ============================================================================

interface EstudianteAcademico {
    nombre: string;
    promedio: number;
    asistencia: number; // Expresado en porcentaje (ej: 95 para 95%)
}

// Arreglo de estudiantes usando el equipo de colaboradores
const listaEstudiantes: EstudianteAcademico[] = [
    { nombre: "Juan Da", promedio: 4.5, asistencia: 95 },    // Cumple ambos
    { nombre: "Montalvo", promedio: 3.8, asistencia: 92 },   // Falla promedio
    { nombre: "Marroquín", promedio: 4.2, asistencia: 88 },  // Falla asistencia
    { nombre: "Orrego", promedio: 4.7, asistencia: 96 },     // Cumple ambos
    { nombre: "Chica", promedio: 4.0, asistencia: 94 }       // Cumple ambos
];

// 1. Filtrar estudiantes con promedio >= 4.0 Y asistencia > 90%
const estudiantesDestacados = listaEstudiantes.filter(e => e.promedio >= 4.0 && e.asistencia > 90);

// 2. Extraer los nombres de los estudiantes aprobados y unirlos por comas
const nombresFormateados: string = estudiantesDestacados.map(e => e.nombre).join(", ");

console.log("=== RETO 2: REPORTE DE EXCELENCIA ACADÉMICA ===");
console.log(`📊 Cantidad de estudiantes destacados que cumplen el criterio: ${estudiantesDestacados.length}`);
console.log(`🏆 Integrantes: ${nombresFormateados}`);