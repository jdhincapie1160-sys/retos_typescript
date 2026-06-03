interface ConId { id: number; }

class Repositorio<T extends ConId> {
    private items: T[] = [];
    agregar(item: T) { this.items.push(item); }
    buscarPorId(id: number) { return this.items.find(i => i.id === id); }
    eliminar(id: number) { this.items = this.items.filter(i => i.id !== id); }
    todos() { return this.items; }
}

// Ejemplo de uso:
interface Producto extends ConId { nombre: string; precio: number; }
const repo = new Repositorio<Producto>();
repo.agregar({ id: 1, nombre: "Laptop", precio: 1000 });