// ============================================================================
// LECCIÓN 15 - RETO 2: CLASE CUENTA BANCARIA
// ============================================================================

class CuentaBancaria {
    titular: string;
    saldo: number;
    numero: string;

    constructor(titular: string, numero: string) {
        this.titular = titular;
        this.numero = numero;
        this.saldo = 0; // Inicia en 0
    }

    depositar(monto: number): void {
        this.saldo += monto;
        console.log(`💰 Depósito de $${monto} exitoso.`);
    }

    retirar(monto: number): void {
        if (monto > this.saldo) {
            console.log(`❌ Fondos insuficientes para retirar $${monto}.`);
        } else {
            this.saldo -= monto;
            console.log(`💸 Retiro de $${monto} exitoso.`);
        }
    }

    consultarSaldo(): void {
        console.log(`🏦 Saldo actual de ${this.titular} (Cta: ${this.numero}): $${this.saldo}`);
    }
}

console.log("=== RETO 2: TRANSACCIONES BANCARIAS ===");
const cuentaAhorros = new CuentaBancaria("JuanDa", "001-987654");

cuentaAhorros.consultarSaldo();
cuentaAhorros.depositar(50000);
cuentaAhorros.depositar(25000);
cuentaAhorros.retirar(10000);
cuentaAhorros.consultarSaldo();