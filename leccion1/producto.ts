// Interface Producto
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descuento?: number;    // Opcional
  descripcion?: string;  // Opcional
}

// Producto con todos los campos
const productoFull: Producto = {
  id: 1,
  nombre: "Laptop Gamer Pro",
  precio: 1500,
  descuento: 200,
  descripcion: "Procesador de última generación y 32GB RAM"
};

// Producto solo con obligatorios
const productoBasico: Producto = {
  id: 2,
  nombre: "Mouse Inalámbrico",
  precio: 25
};

// Lógica para imprimir y calcular precio final
function imprimirTicket(p: Producto): void {
  // Calculamos el precio final restando el descuento (si existe, sino restamos 0)
  const precioFinal = p.precio - (p.descuento || 0);

  console.log(`ID: ${p.id} | Producto: ${p.nombre}`);
  
  if (p.descripcion) {
    console.log(`Info: ${p.descripcion}`);
  }

  console.log(`Precio base: $${p.precio}`);
  
  if (p.descuento) {
    console.log(`Descuento aplicado: -$${p.descuento}`);
  }

  console.log(`TOTAL A PAGAR: $${precioFinal}`);
  console.log("-----------------------------------");
}

console.log("=== DETALLE DE VENTA ===");
imprimirTicket(productoFull);
imprimirTicket(productoBasico);