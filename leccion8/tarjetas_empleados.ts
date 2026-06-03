// ============================================================================
// LECCIÓN 08 - RETO 2: TARJETAS DE EMPLEADOS (MAP)
// ============================================================================

interface Empleado {
    nombre: string;
    cargo: string;
    salario: number;
}

// Arreglo inicial de objetos tipo Empleado
const listaNomina: Empleado[] = [
    { nombre: "Juan Da", cargo: "Sistemas Core Developer", salario: 3800000 },
    { nombre: "Montalvo", cargo: "QA Automation Engineer", salario: 3100000 },
    { nombre: "Marroquín", cargo: "Backend Lead", salario: 4200000 },
    { nombre: "Orrego", cargo: "Cloud Architect", salario: 4900000 },
    { nombre: "Chica", cargo: "UI/UX Designer", salario: 3300000 }
];

// 1. Usar .map() para generar un nuevo array de strings con el formato indicado
const tarjetasGeneradas: string[] = listaNomina.map(emp => {
    return `🏷️ ${emp.nombre} - ${emp.cargo} - $${emp.salario}`;
});

// 2. Recorrer e imprimir en consola cada tarjeta resultante del mapeo
console.log("=== RETO 2: IMPRESIÓN DE TARJETEROS OPERATIVOS ===");
tarjetasGeneradas.forEach(tarjeta => {
    console.log(tarjeta);
});