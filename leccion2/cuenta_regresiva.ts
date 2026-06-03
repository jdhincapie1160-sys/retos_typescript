function cuentaRegresiva(n: number): void {
  // Caso base: Cuando llegamos a 0, lanzamos el mensaje y nos detenemos
  if (n === 0) {
    console.log("🚀 ¡Despegue!");
    return; // El return vacío detiene la ejecución
  }

  // Acción: Imprimimos el número actual
  console.log(n);

  // Caso recursivo: Volvemos a llamar a la función con n - 1
  cuentaRegresiva(n - 1);
}

console.log("=== INICIANDO CONTEO ===");
cuentaRegresiva(10);