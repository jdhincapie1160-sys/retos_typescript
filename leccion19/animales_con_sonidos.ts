abstract class Animal {
    constructor(public nombre: string) {}
    abstract hacerSonido(): void;
    comer(): void { console.log(`${this.nombre} está comiendo.`); }
}

class Perro extends Animal {
    hacerSonido() { console.log("Guau!"); }
}