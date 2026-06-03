// ============================================================================
// LECCIÓN 15 - RETO 1: CLASE LIBRO
// ============================================================================

class LibroFisico {
    titulo: string;
    autor: string;
    paginas: number;
    prestado: boolean;

    // Constructor que inicializa prestado en false 
    constructor(titulo: string, autor: string, paginas: number) {
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
        this.prestado = false;
    }

    prestar(): void {
        if (this.prestado) {
            console.log(`❌ El libro "${this.titulo}" ya se encuentra prestado.`);
        } else {
            this.prestado = true;
            console.log(`✅ Has pedido prestado "${this.titulo}".`);
        }
    }

    devolver(): void {
        if (!this.prestado) {
            console.log(`⚠️ El libro "${this.titulo}" ya estaba en la biblioteca.`);
        } else {
            this.prestado = false;
            console.log(`📥 Has devuelto "${this.titulo}".`);
        }
    }

    estado(): void {
        console.log(`📖 Libro: ${this.titulo} | Autor: ${this.autor} | Estado: ${this.prestado ? '🔴 No Disponible' : '🟢 Disponible'}`);
    }
}

console.log("=== RETO 1: SISTEMA DE BIBLIOTECA ===");
const libro1 = new LibroFisico("Fundamentos de TypeScript", "John Doe", 250);
const libro2 = new LibroFisico("Estructuras de Datos", "Jane Smith", 400);

libro1.estado();
libro1.prestar();
libro1.estado();
libro1.devolver();