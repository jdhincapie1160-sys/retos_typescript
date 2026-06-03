class Cuenta {
    private _saldo: number = 0;
    private _titular: string;

    constructor(titular: string) {
        this._titular = titular;
    }

    get saldo(): number { return this._saldo; }

    get titular(): string { return this._titular; }
    set titular(valor: string) {
        if (valor.trim() === "") throw new Error("El titular no puede estar vacío");
        this._titular = valor;
    }

    depositar(monto: number): void {
        if (monto <= 0) console.log("❌ El monto debe ser positivo");
        else this._saldo += monto;
    }
}

const miCuenta = new Cuenta("Juan");
miCuenta.depositar(500);
console.log(`Titular: ${miCuenta.titular}, Saldo: $${miCuenta.saldo}`);