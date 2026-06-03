class Pila<T> {
    private elementos: T[] = [];
    apilar(item: T) { this.elementos.push(item); }
    desapilar(): T | undefined { return this.elementos.pop(); }
    tope(): T | undefined { return this.elementos[this.elementos.length - 1]; }
    vacia(): boolean { return this.elementos.length === 0; }
}

const pilaNumeros = new Pila<number>();
pilaNumeros.apilar(1);