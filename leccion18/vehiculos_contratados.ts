interface Conducible {
    velocidadMax: number;
    arrancar(): void;
    detener(): void;
}

class Auto implements Conducible {
    velocidadMax = 200;
    arrancar() { console.log("🚗 Auto arrancando..."); }
    detener() { console.log("🚗 Auto detenido."); }
}