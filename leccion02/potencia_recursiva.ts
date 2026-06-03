function potencia(base: number, exponente: number): number {
  // Caso base: Si el exponente llega a 0, devolvemos 1
  if (exponente === 0) {
    return 1;
  }
  
  // Caso recursivo: Multiplicamos la base por el resultado de bajar el exponente
  return base * potencia(base, exponente - 1);
}

// Probando con tres valores diferentes
console.log("=== PRUEBAS DE POTENCIA ===");
console.log(`2 elevado a 3: ${potencia(2, 3)}`);   // 2 * 2 * 2 = 8
console.log(`5 elevado a 2: ${potencia(5, 2)}`);   // 5 * 5 = 25
console.log(`10 elevado a 4: ${potencia(10, 4)}`); // 10 * 10 * 10 * 10 = 10000