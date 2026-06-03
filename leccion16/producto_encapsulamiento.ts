// ============================================================================
// LECCIÓN 16 - RETO 1: PRODUCTO CON ENCAPSULAMIENTO
// ============================================================================

class ProductoComercial {
    // Declaración y asignación directa en el constructor con modificadores [cite: 626, 627]
    constructor(
        public readonly id: string,
        public nombre: string,
        private precio: number,
        private stock: number
    ) {}

    aumentarPrecio(porcentaje: number): void {
        const aumento = this.precio * (porcentaje / 100);
        this.precio += aumento;
        console.log(`📈 Precio de ${this.nombre} aumentado un ${porcentaje}%.`);
    }

    reducirStock(cantidad: number): void {
        if (cantidad <= this.stock) {
            this.stock -= cantidad;
            console.log(`📦 Se redujo el stock en ${cantidad} unidades.`);
        } else {
            console.log(`❌ Error: Solo hay ${this.stock} unidades disponibles.`);
        }
    }

    mostrarFicha(): void {
        console.log(`📋 [${this.id}] ${this.nombre} | Precio: $${this.precio} | Stock: ${this.stock} unds`);
    }
}

console.log("=== RETO 1: GESTIÓN DE PRODUCTO ===");
const headset = new ProductoComercial("PROD-01", "Audífonos Inalámbricos", 150000, 10);

headset.mostrarFicha();
headset.aumentarPrecio(10); // Aumento del 10%
headset.reducirStock(3);    // Venta de 3 unidades
headset.mostrarFicha();