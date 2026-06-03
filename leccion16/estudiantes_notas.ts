// ============================================================================
// LECCIÓN 16 - RETO 2: CLASE ESTUDIANTE CON NOTAS
// ============================================================================

class Estudiante {
    // Propiedad privada inicializada como arreglo vacío
    private notas: number[] = [];

    // Constructor con asignación directa de propiedades (readonly y public)
    constructor(
        public readonly codigo: string,
        public nombre: string
    ) {}

    // Método para agregar una nota al arreglo privado
    agregarNota(n: number): void {
        this.notas.push(n);
    }

    // Método para calcular el promedio de las notas
    promedio(): number {
        // Evitar división por cero si aún no hay notas
        if (this.notas.length === 0) return 0;
        
        // Sumar todas las notas y dividir por la cantidad
        const suma = this.notas.reduce((acumulador, nota) => acumulador + nota, 0);
        return suma / this.notas.length;
    }

    // Método que retorna true si el promedio es 3.0 o más
    aprobado(): boolean {
        return this.promedio() >= 3.0;
    }
}

console.log("=== PRUEBA DEL RETO 2 ===");

// 1. Instanciamos la clase con el código y el nombre
const estudiante1 = new Estudiante("2026-SIS-01", "JuanDa");

// 2. Agregamos exactamente cinco notas usando el método
estudiante1.agregarNota(4.2);
estudiante1.agregarNota(2.5);
estudiante1.agregarNota(3.8);
estudiante1.agregarNota(4.0);
estudiante1.agregarNota(3.1);

// 3. Mostramos los resultados
console.log(`Estudiante: ${estudiante1.nombre} (Cód: ${estudiante1.codigo})`);
console.log(`Promedio final: ${estudiante1.promedio().toFixed(2)}`);
console.log(`¿Está aprobado?: ${estudiante1.aprobado() ? "Sí ✅" : "No ❌"}`);